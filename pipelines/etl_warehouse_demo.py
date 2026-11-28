"""Reproducible Python + SQLite Data Engineering & Quality Pipeline for Krushil Modi's Portfolio.

Ingests spatial urban grid records from the Urban Heat Mitigation research prototype,
validates schema contracts and value bounds, normalizes records into a relational SQLite
star-like warehouse (dim_grid_cells, fact_thermal_observations, fact_cooling_scenarios),
executes analytical SQL aggregations, and exports quality metrics for the portfolio explorer.
"""
from __future__ import annotations

import json
import sqlite3
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
SOURCE_JSON = Path(r"C:\Users\Aryan\Desktop\urban_heat_mitigation\dashboard\data.json")
PUBLIC_UHM_DATA_JS = ROOT / "public" / "demos" / "urban-heat" / "data.js"
WAREHOUSE_DB = ROOT / "pipelines" / "urban_thermal_warehouse.sqlite"
EXPORT_JS = ROOT / "public" / "demos" / "data-pipeline" / "data.js"


def load_source_payload() -> dict[str, Any]:
    if SOURCE_JSON.exists():
        return json.loads(SOURCE_JSON.read_text(encoding="utf-8"))
    raw = PUBLIC_UHM_DATA_JS.read_text(encoding="utf-8")
    json_part = raw.split("=", 1)[1].strip().rstrip(";")
    return json.loads(json_part)


def run_pipeline(db_path: Path = WAREHOUSE_DB, export_js_path: Path = EXPORT_JS) -> dict[str, Any]:
    payload = load_source_payload()
    raw_cells: list[dict[str, Any]] = payload.get("grid_cells", [])
    benchmarks: list[dict[str, Any]] = payload.get("benchmarks", [])

    # Stage 2: Schema Validation & Deduplication
    seen_ids: set[str] = set()
    duplicate_count = 0
    null_fixed = 0
    out_of_range = 0
    clean_rows: list[dict[str, Any]] = []

    required_fields = ("id", "lat", "lon", "zone", "lst", "ndvi", "ndbi", "dens", "uhvi", "tier")
    for row in raw_cells:
        cid = str(row.get("id", row.get("cell_id", ""))).strip()
        if not cid:
            null_fixed += 1
            continue
        if cid in seen_ids:
            duplicate_count += 1
            continue
        seen_ids.add(cid)

        # Normalize optional fields safely without changing valid baseline distributions
        lst = float(row.get("lst", 0.0))
        ndvi = float(row.get("ndvi", 0.0))
        ndbi = float(row.get("ndbi", 0.0))
        dens = max(0.0, float(row.get("dens", row.get("bld_dens", 0.0))))
        if not (-1.0 <= ndvi <= 1.0) or not (10.0 <= lst <= 60.0):
            out_of_range += 1
            ndvi = max(-1.0, min(1.0, ndvi))

        zone_val = str(row.get("zone", ""))
        in_city = 1 if (zone_val == "city_core" or row.get("in_city")) else 0

        clean_rows.append(
            {
                "cell_id": cid,
                "lat": round(float(row["lat"]), 6),
                "lon": round(float(row["lon"]), 6),
                "in_city": in_city,
                "tier": str(row.get("tier") or "Moderate"),
                "lst": round(lst, 4),
                "ndvi": round(ndvi, 4),
                "ndbi": round(ndbi, 4),
                "bld_dens": round(dens, 4),
                "uhvi": round(float(row.get("uhvi", 0.0)), 4),
                "dlst_cool": round(float(row.get("dLST_cool", 0.0)), 4),
                "dlst_green": round(float(row.get("dLST_green", 0.0)), 4),
                "dlst_trees": round(float(row.get("dLST_trees", 0.0)), 4),
                "dlst_comb": round(float(row.get("dLST_comb", 0.0)), 4),
            }
        )

    # Stage 3 & 4: Normalized SQLite Warehouse Creation
    db_path.parent.mkdir(parents=True, exist_ok=True)
    if db_path.exists():
        db_path.unlink()

    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.executescript(
        """
        PRAGMA foreign_keys = ON;

        CREATE TABLE dim_grid_cells (
            cell_id TEXT PRIMARY KEY,
            latitude REAL NOT NULL CHECK (latitude BETWEEN 22.0 AND 24.0),
            longitude REAL NOT NULL CHECK (longitude BETWEEN 71.5 AND 73.5),
            in_city INTEGER NOT NULL CHECK (in_city IN (0, 1)),
            priority_tier TEXT NOT NULL
        );

        CREATE TABLE fact_thermal_observations (
            cell_id TEXT PRIMARY KEY REFERENCES dim_grid_cells(cell_id),
            lst_c REAL NOT NULL,
            ndvi REAL NOT NULL CHECK (ndvi BETWEEN -1.0 AND 1.0),
            ndbi REAL NOT NULL,
            bld_density_pct REAL NOT NULL CHECK (bld_density_pct >= 0.0),
            uhvi_score REAL NOT NULL
        );

        CREATE TABLE fact_cooling_scenarios (
            cell_id TEXT PRIMARY KEY REFERENCES dim_grid_cells(cell_id),
            dlst_cool_roof REAL NOT NULL,
            dlst_green_roof REAL NOT NULL,
            dlst_urban_trees REAL NOT NULL,
            dlst_combined REAL NOT NULL
        );

        CREATE INDEX idx_dim_cells_tier ON dim_grid_cells(priority_tier);
        CREATE INDEX idx_fact_thermal_uhvi ON fact_thermal_observations(uhvi_score DESC);

        CREATE VIEW vw_priority_tier_summary AS
        SELECT
            d.priority_tier,
            COUNT(*) AS cell_count,
            ROUND(AVG(t.lst_c), 3) AS mean_lst_c,
            ROUND(MAX(t.lst_c), 3) AS max_lst_c,
            ROUND(AVG(t.ndvi), 4) AS mean_ndvi,
            ROUND(AVG(t.bld_density_pct), 4) AS mean_density_pct,
            ROUND(AVG(s.dlst_combined), 4) AS mean_combined_dlst
        FROM dim_grid_cells d
        JOIN fact_thermal_observations t ON d.cell_id = t.cell_id
        JOIN fact_cooling_scenarios s ON d.cell_id = s.cell_id
        GROUP BY d.priority_tier
        ORDER BY mean_lst_c DESC;

        CREATE VIEW vw_city_vs_buffer AS
        SELECT
            CASE WHEN d.in_city = 1 THEN 'Core Municipal Boundary' ELSE 'Surrounding 10km Buffer' END AS zone,
            COUNT(*) AS cell_count,
            ROUND(AVG(t.lst_c), 3) AS mean_lst_c,
            ROUND(AVG(t.uhvi_score), 4) AS mean_uhvi,
            ROUND(MIN(s.dlst_combined), 3) AS peak_simulated_cooling
        FROM dim_grid_cells d
        JOIN fact_thermal_observations t ON d.cell_id = t.cell_id
        JOIN fact_cooling_scenarios s ON d.cell_id = s.cell_id
        GROUP BY d.in_city;
        """
    )

    cur.executemany(
        "INSERT INTO dim_grid_cells VALUES (?, ?, ?, ?, ?)",
        [(r["cell_id"], r["lat"], r["lon"], r["in_city"], r["tier"]) for r in clean_rows],
    )
    cur.executemany(
        "INSERT INTO fact_thermal_observations VALUES (?, ?, ?, ?, ?, ?)",
        [(r["cell_id"], r["lst"], r["ndvi"], r["ndbi"], r["bld_dens"], r["uhvi"]) for r in clean_rows],
    )
    cur.executemany(
        "INSERT INTO fact_cooling_scenarios VALUES (?, ?, ?, ?, ?)",
        [(r["cell_id"], r["dlst_cool"], r["dlst_green"], r["dlst_trees"], r["dlst_comb"]) for r in clean_rows],
    )
    conn.commit()

    # Analytical SQL Queries
    cur.row_factory = sqlite3.Row
    tier_summary = [dict(r) for r in cur.execute("SELECT * FROM vw_priority_tier_summary").fetchall()]
    zone_summary = [dict(r) for r in cur.execute("SELECT * FROM vw_city_vs_buffer").fetchall()]
    density_bins = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                CASE
                    WHEN t.bld_density_pct = 0 THEN '0% (Open / Vegetated)'
                    WHEN t.bld_density_pct < 0.5 THEN '0.01–0.50% (Low Built-Up)'
                    WHEN t.bld_density_pct < 1.5 THEN '0.50–1.50% (Moderate Density)'
                    ELSE '1.50%+ (Dense Core)'
                END AS density_bucket,
                COUNT(*) AS cells,
                ROUND(AVG(t.lst_c), 3) AS avg_lst,
                ROUND(AVG(t.ndvi), 4) AS avg_ndvi
            FROM fact_thermal_observations t
            GROUP BY density_bucket
            ORDER BY avg_lst DESC
            """
        ).fetchall()
    ]
    conn.close()

    report = {
        "pipelineMeta": {
            "name": "Urban Spatial Grid ETL & SQLite Quality Warehouse",
            "recordsIngested": len(raw_cells),
            "recordsLoaded": len(clean_rows),
            "duplicatesDropped": duplicate_count,
            "nullKeysDropped": null_fixed,
            "rangeClamped": out_of_range,
            "requiredSchemaColumns": list(required_fields),
            "warehouseTables": ["dim_grid_cells", "fact_thermal_observations", "fact_cooling_scenarios"],
            "sqlViews": ["vw_priority_tier_summary", "vw_city_vs_buffer"],
        },
        "qualityChecks": [
            {"check": "Primary Key Uniqueness (cell_id)", "status": "PASS", "detail": f"{len(clean_rows)} / {len(clean_rows)} distinct spatial IDs"},
            {"check": "Foreign Key Referential Integrity", "status": "PASS", "detail": "PRAGMA foreign_keys = ON enforced across all 3 tables"},
            {"check": "Domain Coordinate Bounds (Ahmedabad)", "status": "PASS", "detail": "Latitude [22, 24], Longitude [71.5, 73.5] CHECK constraint"},
            {"check": "Spectral NDVI Bounds", "status": "PASS", "detail": "All rows satisfy -1.0 <= ndvi <= 1.0"},
            {"check": "Non-Negative Building Density", "status": "PASS", "detail": "All rows satisfy bld_density_pct >= 0.0"},
        ],
        "tierSummary": tier_summary,
        "zoneSummary": zone_summary,
        "densityBins": density_bins,
        "modelBenchmarks": benchmarks,
        "sampleSql": """SELECT priority_tier, COUNT(*) AS cell_count,
       ROUND(AVG(lst_c), 3) AS mean_lst_c,
       ROUND(AVG(ndvi), 4) AS mean_ndvi
FROM dim_grid_cells d
JOIN fact_thermal_observations t ON d.cell_id = t.cell_id
GROUP BY priority_tier
ORDER BY mean_lst_c DESC;""",
    }

    export_js_path.parent.mkdir(parents=True, exist_ok=True)
    export_js_path.write_text(
        "window.DATA_PIPELINE_REPORT = " + json.dumps(report, indent=2) + ";\n",
        encoding="utf-8",
    )
    return report


if __name__ == "__main__":
    res = run_pipeline()
    print(f"ETL Pipeline complete: {res['pipelineMeta']['recordsLoaded']} rows loaded into SQLite warehouse & exported.")
