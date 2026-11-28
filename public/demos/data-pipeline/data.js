window.DATA_PIPELINE_REPORT = {
  "pipelineMeta": {
    "name": "Urban Spatial Grid ETL & SQLite Quality Warehouse",
    "recordsIngested": 1661,
    "recordsLoaded": 1661,
    "duplicatesDropped": 0,
    "nullKeysDropped": 0,
    "rangeClamped": 0,
    "requiredSchemaColumns": [
      "id",
      "lat",
      "lon",
      "zone",
      "lst",
      "ndvi",
      "ndbi",
      "dens",
      "uhvi",
      "tier"
    ],
    "warehouseTables": [
      "dim_grid_cells",
      "fact_thermal_observations",
      "fact_cooling_scenarios"
    ],
    "sqlViews": [
      "vw_priority_tier_summary",
      "vw_city_vs_buffer"
    ]
  },
  "qualityChecks": [
    {
      "check": "Primary Key Uniqueness (cell_id)",
      "status": "PASS",
      "detail": "1661 / 1661 distinct spatial IDs"
    },
    {
      "check": "Foreign Key Referential Integrity",
      "status": "PASS",
      "detail": "PRAGMA foreign_keys = ON enforced across all 3 tables"
    },
    {
      "check": "Domain Coordinate Bounds (Ahmedabad)",
      "status": "PASS",
      "detail": "Latitude [22, 24], Longitude [71.5, 73.5] CHECK constraint"
    },
    {
      "check": "Spectral NDVI Bounds",
      "status": "PASS",
      "detail": "All rows satisfy -1.0 <= ndvi <= 1.0"
    },
    {
      "check": "Non-Negative Building Density",
      "status": "PASS",
      "detail": "All rows satisfy bld_density_pct >= 0.0"
    }
  ],
  "tierSummary": [
    {
      "priority_tier": "Tier 1: Critical Heat Hotspot",
      "cell_count": 167,
      "mean_lst_c": 32.192,
      "max_lst_c": 32.41,
      "mean_ndvi": 0.3559,
      "mean_density_pct": 0.2506,
      "mean_combined_dlst": 0.427
    },
    {
      "priority_tier": "Tier 2: High Priority Action",
      "cell_count": 249,
      "mean_lst_c": 32.149,
      "max_lst_c": 32.33,
      "mean_ndvi": 0.3667,
      "mean_density_pct": 0.1154,
      "mean_combined_dlst": 0.4089
    },
    {
      "priority_tier": "Tier 3: Moderate Priority",
      "cell_count": 415,
      "mean_lst_c": 32.113,
      "max_lst_c": 32.28,
      "mean_ndvi": 0.3751,
      "mean_density_pct": 0.0777,
      "mean_combined_dlst": 0.4057
    },
    {
      "priority_tier": "Tier 4: Monitoring Zone",
      "cell_count": 830,
      "mean_lst_c": 32.025,
      "max_lst_c": 32.17,
      "mean_ndvi": 0.3917,
      "mean_density_pct": 0.0357,
      "mean_combined_dlst": 0.3967
    }
  ],
  "zoneSummary": [
    {
      "zone": "Surrounding 10km Buffer",
      "cell_count": 1661,
      "mean_lst_c": 32.082,
      "mean_uhvi": 0.5003,
      "peak_simulated_cooling": 0.3
    }
  ],
  "densityBins": [
    {
      "density_bucket": "1.50%+ (Dense Core)",
      "cells": 4,
      "avg_lst": 32.325,
      "avg_ndvi": 0.37
    },
    {
      "density_bucket": "0.50\u20131.50% (Moderate Density)",
      "cells": 27,
      "avg_lst": 32.119,
      "avg_ndvi": 0.3736
    },
    {
      "density_bucket": "0.01\u20130.50% (Low Built-Up)",
      "cells": 1154,
      "avg_lst": 32.089,
      "avg_ndvi": 0.38
    },
    {
      "density_bucket": "0% (Open / Vegetated)",
      "cells": 476,
      "avg_lst": 32.062,
      "avg_ndvi": 0.3811
    }
  ],
  "modelBenchmarks": [
    {
      "Model": "Mean Baseline",
      "Train_R2": 0.0,
      "Train_RMSE": 0.4118,
      "Test_R2": -0.0,
      "Test_RMSE": 0.4074,
      "Test_MAE": 0.3271
    },
    {
      "Model": "Ridge Regression",
      "Train_R2": 0.0432,
      "Train_RMSE": 0.4028,
      "Test_R2": 0.0555,
      "Test_RMSE": 0.3959,
      "Test_MAE": 0.316
    },
    {
      "Model": "Random Forest",
      "Train_R2": 0.4156,
      "Train_RMSE": 0.3148,
      "Test_R2": 0.0336,
      "Test_RMSE": 0.4005,
      "Test_MAE": 0.3184
    },
    {
      "Model": "Deep MLP (No PDE)",
      "Train_R2": 0.0384,
      "Train_RMSE": 0.4038,
      "Test_R2": 0.041,
      "Test_RMSE": 0.399,
      "Test_MAE": 0.3188
    },
    {
      "Model": "Urban Heat PINN",
      "Train_R2": 0.0136,
      "Train_RMSE": 0.409,
      "Test_R2": 0.0144,
      "Test_RMSE": 0.4045,
      "Test_MAE": 0.3234
    }
  ],
  "sampleSql": "SELECT priority_tier, COUNT(*) AS cell_count,\n       ROUND(AVG(lst_c), 3) AS mean_lst_c,\n       ROUND(AVG(ndvi), 4) AS mean_ndvi\nFROM dim_grid_cells d\nJOIN fact_thermal_observations t ON d.cell_id = t.cell_id\nGROUP BY priority_tier\nORDER BY mean_lst_c DESC;"
};
