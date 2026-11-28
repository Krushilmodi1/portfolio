"""Automated unit tests verifying the reproducible Python + SQLite ETL pipeline."""
from __future__ import annotations

import sqlite3
import tempfile
import unittest
from pathlib import Path

from etl_warehouse_demo import WAREHOUSE_DB, run_pipeline


class TestUrbanThermalEtlPipeline(unittest.TestCase):
    def test_end_to_end_warehouse_and_integrity(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_db = Path(tmp) / "test_warehouse.sqlite"
            tmp_js = Path(tmp) / "data.js"
            report = run_pipeline(db_path=tmp_db, export_js_path=tmp_js)

            meta = report["pipelineMeta"]
            self.assertEqual(meta["recordsIngested"], 1661)
            self.assertEqual(meta["recordsLoaded"], 1661)
            self.assertEqual(meta["duplicatesDropped"], 0)
            self.assertTrue(tmp_db.exists())
            self.assertTrue(tmp_js.exists())

            conn = sqlite3.connect(tmp_db)
            cell_count = conn.execute("SELECT COUNT(*) FROM dim_grid_cells").fetchone()[0]
            thermal_count = conn.execute("SELECT COUNT(*) FROM fact_thermal_observations").fetchone()[0]
            scenario_count = conn.execute("SELECT COUNT(*) FROM fact_cooling_scenarios").fetchone()[0]
            tier_rows = conn.execute("SELECT SUM(cell_count) FROM vw_priority_tier_summary").fetchone()[0]
            conn.close()

            self.assertEqual(cell_count, 1661)
            self.assertEqual(thermal_count, 1661)
            self.assertEqual(scenario_count, 1661)
            self.assertEqual(tier_rows, 1661)


if __name__ == "__main__":
    unittest.main()
