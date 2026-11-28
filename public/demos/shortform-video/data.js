window.SHORTFORM_RESEARCH_DATA = {
  "meta": {
    "title": "Digital Habits & Academic Performance \u2014 Research Explorer",
    "officialTitle": "Impact of Short-Form Video Usage on Academic Performance",
    "respondents": 207,
    "rawColumns": 29,
    "subscaleCount": 5,
    "gpaMean": 6.92,
    "gpaStd": 0.97,
    "trainSamples": 165,
    "testSamples": 42
  },
  "subscaleStats": [
    {
      "key": "Usage_Behaviour_Mean",
      "label": "Usage Behaviour (Q1\u2013Q4)",
      "mean": 2.92,
      "std": 1.168,
      "median": 3.0,
      "corrWithGpa": -0.622,
      "cronbachAlpha": 0.902
    },
    {
      "key": "Attention_Fragmentation_Mean",
      "label": "Attention Fragmentation (Q5\u2013Q10r)",
      "mean": 2.904,
      "std": 0.833,
      "median": 3.0,
      "corrWithGpa": -0.669,
      "cronbachAlpha": 0.734
    },
    {
      "key": "Cognitive_Load_Mean",
      "label": "Cognitive Load (Q11\u2013Q13)",
      "mean": 2.966,
      "std": 1.155,
      "median": 3.0,
      "corrWithGpa": -0.681,
      "cronbachAlpha": 0.872
    },
    {
      "key": "Academic_Impact_Mean",
      "label": "Academic Impact (Q14\u2013Q16)",
      "mean": 2.939,
      "std": 1.093,
      "median": 3.0,
      "corrWithGpa": -0.72,
      "cronbachAlpha": 0.816
    },
    {
      "key": "Sleep_SelfRegulation_Mean",
      "label": "Sleep & Self-Regulation (Q17, Q18r, Q19r)",
      "mean": 2.903,
      "std": 0.767,
      "median": 3.0,
      "corrWithGpa": -0.096,
      "cronbachAlpha": -0.003
    }
  ],
  "videoExposureGroups": [
    {
      "label": "Less than 30 minutes",
      "count": 61,
      "meanGpa": 7.27,
      "medianGpa": 7.32,
      "stdGpa": 0.94,
      "meanUsage": 2.1,
      "meanFrag": 2.57,
      "meanCog": 2.73,
      "meanAcad": 2.54
    },
    {
      "label": "30\u201360 minutes",
      "count": 68,
      "meanGpa": 7.04,
      "medianGpa": 7.2,
      "stdGpa": 0.87,
      "meanUsage": 2.74,
      "meanFrag": 2.86,
      "meanCog": 2.95,
      "meanAcad": 2.84
    },
    {
      "label": "1\u20132 hours",
      "count": 48,
      "meanGpa": 6.82,
      "medianGpa": 6.98,
      "stdGpa": 0.93,
      "meanUsage": 3.4,
      "meanFrag": 3.04,
      "meanCog": 2.88,
      "meanAcad": 3.09
    },
    {
      "label": "More than 2 hours",
      "count": 30,
      "meanGpa": 6.11,
      "medianGpa": 5.88,
      "stdGpa": 0.83,
      "meanUsage": 4.22,
      "meanFrag": 3.47,
      "meanCog": 3.62,
      "meanAcad": 3.73
    }
  ],
  "gpaHistogram": {
    "labels": [
      "4.0\u20134.5",
      "4.5\u20135.0",
      "5.0\u20135.5",
      "5.5\u20136.0",
      "6.0\u20136.5",
      "6.5\u20137.0",
      "7.0\u20137.5",
      "7.5\u20138.0",
      "8.0\u20138.5",
      "8.5\u20139.0",
      "9.0\u20139.5",
      "9.5\u201310.0"
    ],
    "counts": [
      0,
      0,
      17,
      34,
      17,
      31,
      47,
      29,
      23,
      9,
      0,
      0
    ]
  },
  "gpaBands": [
    {
      "label": "Low (< 7.0)",
      "count": 99
    },
    {
      "label": "Mid (7.0 \u2013 7.6)",
      "count": 53
    },
    {
      "label": "High (> 7.6)",
      "count": 55
    }
  ],
  "correlation": {
    "labels": [
      "Usage Behaviour",
      "Attention Frag.",
      "Cognitive Load",
      "Academic Impact",
      "Sleep & Reg.",
      "GPA (0-10)"
    ],
    "matrix": [
      [
        1.0,
        0.51,
        0.44,
        0.586,
        -0.012,
        -0.622
      ],
      [
        0.51,
        1.0,
        0.579,
        0.623,
        0.101,
        -0.669
      ],
      [
        0.44,
        0.579,
        1.0,
        0.659,
        -0.063,
        -0.681
      ],
      [
        0.586,
        0.623,
        0.659,
        1.0,
        0.044,
        -0.72
      ],
      [
        -0.012,
        0.101,
        -0.063,
        0.044,
        1.0,
        -0.096
      ],
      [
        -0.622,
        -0.669,
        -0.681,
        -0.72,
        -0.096,
        1.0
      ]
    ]
  },
  "cohorts": [
    {
      "name": "Low Usage",
      "clusterId": 2,
      "count": 41,
      "sharePct": 19.8,
      "gpaMean": 8.17,
      "gpaMedian": 8.23,
      "gpaStd": 0.34,
      "subscales": {
        "usage": 1.54,
        "attention": 1.9,
        "cognitive": 1.71,
        "academic": 1.43,
        "sleep": 2.86
      },
      "ldaPoints": [
        {
          "x": 2.05,
          "y": 0.56
        },
        {
          "x": 2.55,
          "y": 0.15
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 4.35,
          "y": 0.32
        },
        {
          "x": 2.63,
          "y": 1.07
        },
        {
          "x": 2.94,
          "y": 0.37
        },
        {
          "x": 2.95,
          "y": -0.56
        },
        {
          "x": 5.07,
          "y": 0.43
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 4.43,
          "y": -0.08
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 4.62,
          "y": 1.52
        },
        {
          "x": 2.5,
          "y": -0.18
        },
        {
          "x": 4.23,
          "y": 0.26
        },
        {
          "x": 4.33,
          "y": -0.61
        },
        {
          "x": 4.77,
          "y": 0.41
        },
        {
          "x": 2.71,
          "y": -1.72
        },
        {
          "x": 2.18,
          "y": 0.15
        },
        {
          "x": 2.66,
          "y": -0.54
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 3.52,
          "y": -2.43
        },
        {
          "x": 3.41,
          "y": 1.75
        },
        {
          "x": 3.06,
          "y": -0.73
        },
        {
          "x": 3.39,
          "y": 0.03
        },
        {
          "x": 4.04,
          "y": -0.57
        },
        {
          "x": 4.77,
          "y": 0.41
        },
        {
          "x": 2.35,
          "y": -0.6
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 3.68,
          "y": -0.64
        },
        {
          "x": 4.82,
          "y": 0.2
        },
        {
          "x": 3.55,
          "y": 0.16
        },
        {
          "x": 3.76,
          "y": 0.14
        },
        {
          "x": 3.09,
          "y": 0.14
        },
        {
          "x": 2.76,
          "y": 2.64
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 2.41,
          "y": 4.16
        },
        {
          "x": 4.95,
          "y": 0.37
        },
        {
          "x": 3.98,
          "y": -0.89
        },
        {
          "x": 5.02,
          "y": 0.16
        },
        {
          "x": 3.45,
          "y": 0.03
        },
        {
          "x": 3.55,
          "y": 0.58
        }
      ]
    },
    {
      "name": "Moderate Usage",
      "clusterId": 1,
      "count": 102,
      "sharePct": 49.3,
      "gpaMean": 7.17,
      "gpaMedian": 7.17,
      "gpaStd": 0.45,
      "subscales": {
        "usage": 2.82,
        "attention": 2.84,
        "cognitive": 2.77,
        "academic": 2.88,
        "sleep": 2.85
      },
      "ldaPoints": [
        {
          "x": 0.18,
          "y": 0.46
        },
        {
          "x": -0.19,
          "y": -2.75
        },
        {
          "x": 1.54,
          "y": -0.95
        },
        {
          "x": 0.06,
          "y": -0.59
        },
        {
          "x": 0.35,
          "y": -0.42
        },
        {
          "x": -0.89,
          "y": 1.25
        },
        {
          "x": 0.35,
          "y": 0.75
        },
        {
          "x": 0.87,
          "y": 0.75
        },
        {
          "x": -0.14,
          "y": 0.88
        },
        {
          "x": -0.3,
          "y": 1.22
        },
        {
          "x": -0.79,
          "y": -0.44
        },
        {
          "x": -0.43,
          "y": -1.53
        },
        {
          "x": -0.33,
          "y": 1.66
        },
        {
          "x": 1.4,
          "y": -0.06
        },
        {
          "x": -0.22,
          "y": 0.02
        },
        {
          "x": 0.14,
          "y": -0.93
        },
        {
          "x": -0.22,
          "y": 0.02
        },
        {
          "x": 1.23,
          "y": -0.97
        },
        {
          "x": 0.8,
          "y": -1.29
        },
        {
          "x": -0.35,
          "y": -1.47
        },
        {
          "x": 1.36,
          "y": 0.96
        },
        {
          "x": 1.28,
          "y": 1.89
        },
        {
          "x": -0.12,
          "y": 0.48
        },
        {
          "x": -0.0,
          "y": 1.44
        },
        {
          "x": 0.08,
          "y": 0.94
        },
        {
          "x": -0.43,
          "y": 0.35
        },
        {
          "x": -0.09,
          "y": -1.16
        },
        {
          "x": 0.32,
          "y": 0.16
        },
        {
          "x": 1.75,
          "y": -0.64
        },
        {
          "x": -0.08,
          "y": -0.25
        },
        {
          "x": -0.62,
          "y": -1.44
        },
        {
          "x": 0.38,
          "y": -1.07
        },
        {
          "x": 0.4,
          "y": -0.27
        },
        {
          "x": -0.52,
          "y": -1.69
        },
        {
          "x": 1.13,
          "y": -1.33
        },
        {
          "x": -1.06,
          "y": -0.92
        },
        {
          "x": -0.39,
          "y": -0.01
        },
        {
          "x": -1.07,
          "y": 0.09
        },
        {
          "x": -0.33,
          "y": -1.25
        },
        {
          "x": -0.3,
          "y": 2.18
        },
        {
          "x": 0.58,
          "y": -2.01
        },
        {
          "x": 1.71,
          "y": -1.07
        },
        {
          "x": 1.76,
          "y": 0.15
        },
        {
          "x": -0.72,
          "y": 0.21
        },
        {
          "x": 1.09,
          "y": -0.72
        },
        {
          "x": 0.05,
          "y": 0.78
        },
        {
          "x": 0.55,
          "y": 1.24
        },
        {
          "x": -0.23,
          "y": -2.9
        },
        {
          "x": -0.13,
          "y": -0.41
        },
        {
          "x": 0.59,
          "y": -0.27
        },
        {
          "x": 1.33,
          "y": -1.59
        },
        {
          "x": 0.64,
          "y": -0.34
        },
        {
          "x": -0.74,
          "y": 1.49
        },
        {
          "x": 1.23,
          "y": -0.03
        },
        {
          "x": 1.9,
          "y": -0.12
        },
        {
          "x": 0.81,
          "y": -0.12
        },
        {
          "x": 0.23,
          "y": -0.6
        },
        {
          "x": 1.29,
          "y": 0.15
        },
        {
          "x": 1.18,
          "y": -0.2
        },
        {
          "x": 0.16,
          "y": -0.3
        },
        {
          "x": 0.31,
          "y": 0.2
        },
        {
          "x": -0.61,
          "y": -1.15
        },
        {
          "x": -0.33,
          "y": 1.03
        },
        {
          "x": -0.68,
          "y": -1.13
        },
        {
          "x": 0.27,
          "y": 1.68
        },
        {
          "x": -0.13,
          "y": 0.32
        },
        {
          "x": 1.62,
          "y": 0.43
        },
        {
          "x": 0.64,
          "y": 0.37
        },
        {
          "x": 1.21,
          "y": -0.76
        },
        {
          "x": -0.22,
          "y": 0.02
        },
        {
          "x": -0.03,
          "y": -0.3
        },
        {
          "x": 1.06,
          "y": 0.74
        },
        {
          "x": -0.22,
          "y": 0.02
        },
        {
          "x": 1.13,
          "y": 0.53
        },
        {
          "x": 0.51,
          "y": -0.14
        },
        {
          "x": -1.28,
          "y": -1.49
        },
        {
          "x": -0.77,
          "y": 0.5
        },
        {
          "x": 1.24,
          "y": -0.29
        },
        {
          "x": -1.31,
          "y": -1.58
        },
        {
          "x": -0.64,
          "y": 0.12
        },
        {
          "x": 0.46,
          "y": 0.72
        },
        {
          "x": -0.79,
          "y": 0.54
        },
        {
          "x": -0.82,
          "y": -0.03
        },
        {
          "x": -1.09,
          "y": 0.3
        },
        {
          "x": -0.25,
          "y": -1.58
        },
        {
          "x": 0.97,
          "y": 0.32
        },
        {
          "x": -0.21,
          "y": 1.8
        },
        {
          "x": 1.93,
          "y": 0.46
        },
        {
          "x": 0.37,
          "y": -1.7
        },
        {
          "x": 0.29,
          "y": 1.41
        },
        {
          "x": 1.14,
          "y": -0.55
        },
        {
          "x": 2.06,
          "y": -1.0
        },
        {
          "x": 0.19,
          "y": -1.82
        },
        {
          "x": 0.65,
          "y": 0.47
        },
        {
          "x": 0.44,
          "y": -0.85
        },
        {
          "x": 0.22,
          "y": -0.99
        },
        {
          "x": -0.55,
          "y": -0.26
        },
        {
          "x": 1.44,
          "y": -1.45
        },
        {
          "x": -0.58,
          "y": 0.83
        },
        {
          "x": 1.92,
          "y": -1.39
        },
        {
          "x": 1.16,
          "y": 1.12
        },
        {
          "x": 1.59,
          "y": -0.97
        }
      ]
    },
    {
      "name": "High Usage",
      "clusterId": 0,
      "count": 64,
      "sharePct": 30.9,
      "gpaMean": 5.74,
      "gpaMedian": 5.71,
      "gpaStd": 0.35,
      "subscales": {
        "usage": 3.96,
        "attention": 3.65,
        "cognitive": 4.08,
        "academic": 4.0,
        "sleep": 3.01
      },
      "ldaPoints": [
        {
          "x": -1.49,
          "y": 1.07
        },
        {
          "x": -2.51,
          "y": -0.82
        },
        {
          "x": -3.93,
          "y": 0.77
        },
        {
          "x": -6.01,
          "y": 0.37
        },
        {
          "x": -3.07,
          "y": 0.35
        },
        {
          "x": -1.55,
          "y": 1.18
        },
        {
          "x": -2.8,
          "y": -0.16
        },
        {
          "x": -4.12,
          "y": 1.71
        },
        {
          "x": -1.47,
          "y": -0.53
        },
        {
          "x": -1.66,
          "y": 1.08
        },
        {
          "x": -3.2,
          "y": -0.57
        },
        {
          "x": -3.83,
          "y": -0.06
        },
        {
          "x": -1.84,
          "y": 2.01
        },
        {
          "x": -5.39,
          "y": -0.34
        },
        {
          "x": -5.39,
          "y": -0.34
        },
        {
          "x": -3.02,
          "y": 0.42
        },
        {
          "x": -2.78,
          "y": 0.59
        },
        {
          "x": -2.42,
          "y": 1.52
        },
        {
          "x": -2.61,
          "y": 1.65
        },
        {
          "x": -3.81,
          "y": -0.58
        },
        {
          "x": -3.54,
          "y": 1.84
        },
        {
          "x": -2.17,
          "y": 1.27
        },
        {
          "x": -4.44,
          "y": -0.04
        },
        {
          "x": -2.29,
          "y": 0.23
        },
        {
          "x": -1.45,
          "y": 0.38
        },
        {
          "x": -6.42,
          "y": 1.1
        },
        {
          "x": -1.94,
          "y": -0.31
        },
        {
          "x": -2.05,
          "y": -0.66
        },
        {
          "x": -2.89,
          "y": 0.24
        },
        {
          "x": -2.92,
          "y": -2.03
        },
        {
          "x": -3.69,
          "y": -0.55
        },
        {
          "x": -1.65,
          "y": -0.21
        },
        {
          "x": -3.61,
          "y": -0.69
        },
        {
          "x": -2.85,
          "y": -1.27
        },
        {
          "x": -2.43,
          "y": 1.68
        },
        {
          "x": -1.33,
          "y": 1.3
        },
        {
          "x": -3.44,
          "y": 1.52
        },
        {
          "x": -3.57,
          "y": -0.35
        },
        {
          "x": -2.67,
          "y": -0.34
        },
        {
          "x": -1.72,
          "y": -0.16
        },
        {
          "x": -2.62,
          "y": 1.67
        },
        {
          "x": -2.15,
          "y": -1.02
        },
        {
          "x": -1.93,
          "y": 0.66
        },
        {
          "x": -1.7,
          "y": -1.24
        },
        {
          "x": -2.26,
          "y": 0.72
        },
        {
          "x": -1.65,
          "y": -0.05
        },
        {
          "x": -1.84,
          "y": -0.24
        },
        {
          "x": -3.85,
          "y": -1.46
        },
        {
          "x": -2.18,
          "y": -0.17
        },
        {
          "x": -1.56,
          "y": 0.37
        },
        {
          "x": -4.15,
          "y": 0.25
        },
        {
          "x": -1.48,
          "y": 0.78
        },
        {
          "x": -1.53,
          "y": -1.19
        },
        {
          "x": -2.14,
          "y": -0.97
        },
        {
          "x": -1.75,
          "y": 0.41
        },
        {
          "x": -2.16,
          "y": 0.27
        },
        {
          "x": -3.11,
          "y": -0.05
        },
        {
          "x": -4.13,
          "y": -0.08
        },
        {
          "x": -2.83,
          "y": -0.88
        },
        {
          "x": -3.08,
          "y": -0.74
        },
        {
          "x": -2.38,
          "y": -0.18
        },
        {
          "x": -5.39,
          "y": -0.34
        },
        {
          "x": -5.39,
          "y": -0.34
        },
        {
          "x": -3.39,
          "y": 0.99
        }
      ]
    }
  ],
  "anova": {
    "byCohort": {
      "fStat": 500.23,
      "pValueLabel": "< 0.001 (2.20e-79)",
      "leveneP": 0.1812,
      "etaSquared": 0.831
    },
    "byDailyExposure": {
      "fStat": 11.75,
      "pValueLabel": "< 0.001 (3.95e-07)",
      "leveneP": 0.4361,
      "etaSquared": 0.148
    }
  },
  "regressionModels": [
    {
      "name": "Random Forest Regressor",
      "params": "max_depth=5, n_estimators=100 (5-fold GridSearchCV)",
      "r2": 0.7942,
      "rmse": 0.4348,
      "mae": 0.3562
    },
    {
      "name": "Linear Regression",
      "params": "Ordinary Least Squares (6 scaled features)",
      "r2": 0.7841,
      "rmse": 0.4453,
      "mae": 0.3883
    },
    {
      "name": "Support Vector Regressor",
      "params": "RBF kernel (default C=1.0)",
      "r2": 0.7529,
      "rmse": 0.4763,
      "mae": 0.3898
    }
  ],
  "classificationModels": [
    {
      "name": "Random Forest Classifier",
      "params": "max_depth=5, n_estimators=100 (5-fold CV)",
      "accuracy": 69.05,
      "confusionMatrix": [
        [
          14,
          4,
          2
        ],
        [
          2,
          7,
          2
        ],
        [
          0,
          3,
          8
        ]
      ]
    },
    {
      "name": "Logistic Regression",
      "params": "C=0.1, lbfgs (5-fold CV)",
      "accuracy": 66.67,
      "confusionMatrix": [
        [
          15,
          4,
          1
        ],
        [
          5,
          4,
          2
        ],
        [
          2,
          0,
          9
        ]
      ]
    }
  ],
  "rfClfFeatureImportance": [
    {
      "feature": "Usage Behaviour (Q1\u2013Q4)",
      "importance": 20.8
    },
    {
      "feature": "Attention Fragmentation (Q5\u2013Q10r)",
      "importance": 28.4
    },
    {
      "feature": "Cognitive Load (Q11\u2013Q13)",
      "importance": 20.4
    },
    {
      "feature": "Academic Impact (Q14\u2013Q16)",
      "importance": 23.1
    },
    {
      "feature": "Sleep & Self-Regulation (Q17, Q18r, Q19r)",
      "importance": 7.3
    }
  ],
  "leakageAblation": [
    {
      "featureSet": "Full Notebook Features (5 Subscales + K-Means Cluster)",
      "rfR2": 0.7942,
      "rfRmse": 0.4348,
      "lrR2": 0.7841,
      "lrRmse": 0.4453
    },
    {
      "featureSet": "Without Unsupervised Cluster Label (5 Subscales Only)",
      "rfR2": 0.7166,
      "rfRmse": 0.5102,
      "lrR2": 0.7015,
      "lrRmse": 0.5236
    },
    {
      "featureSet": "Excluding Academic-Impact Self-Report (Leakage Check: 4 Behavioural Subscales)",
      "rfR2": 0.7192,
      "rfRmse": 0.5078,
      "lrR2": 0.7079,
      "lrRmse": 0.5179
    }
  ],
  "predVsObserved": [
    {
      "actual": 7.41,
      "predicted": 7.24,
      "residual": 0.17
    },
    {
      "actual": 5.58,
      "predicted": 5.64,
      "residual": -0.06
    },
    {
      "actual": 6.43,
      "predicted": 5.67,
      "residual": 0.76
    },
    {
      "actual": 8.32,
      "predicted": 8.2,
      "residual": 0.12
    },
    {
      "actual": 7.43,
      "predicted": 7.21,
      "residual": 0.22
    },
    {
      "actual": 7.32,
      "predicted": 7.14,
      "residual": 0.18
    },
    {
      "actual": 6.53,
      "predicted": 7.18,
      "residual": -0.65
    },
    {
      "actual": 7.72,
      "predicted": 7.11,
      "residual": 0.61
    },
    {
      "actual": 6.74,
      "predicted": 7.29,
      "residual": -0.55
    },
    {
      "actual": 7.31,
      "predicted": 6.99,
      "residual": 0.32
    },
    {
      "actual": 7.87,
      "predicted": 8.34,
      "residual": -0.47
    },
    {
      "actual": 6.86,
      "predicted": 7.12,
      "residual": -0.26
    },
    {
      "actual": 6.81,
      "predicted": 7.12,
      "residual": -0.31
    },
    {
      "actual": 6.72,
      "predicted": 7.0,
      "residual": -0.28
    },
    {
      "actual": 7.98,
      "predicted": 7.2,
      "residual": 0.78
    },
    {
      "actual": 5.45,
      "predicted": 5.62,
      "residual": -0.17
    },
    {
      "actual": 7.49,
      "predicted": 6.98,
      "residual": 0.51
    },
    {
      "actual": 7.59,
      "predicted": 8.24,
      "residual": -0.65
    },
    {
      "actual": 7.88,
      "predicted": 8.3,
      "residual": -0.42
    },
    {
      "actual": 8.53,
      "predicted": 8.22,
      "residual": 0.31
    },
    {
      "actual": 6.03,
      "predicted": 5.74,
      "residual": 0.29
    },
    {
      "actual": 5.44,
      "predicted": 5.5,
      "residual": -0.06
    },
    {
      "actual": 8.14,
      "predicted": 8.21,
      "residual": -0.07
    },
    {
      "actual": 6.93,
      "predicted": 7.16,
      "residual": -0.23
    },
    {
      "actual": 5.54,
      "predicted": 5.74,
      "residual": -0.2
    },
    {
      "actual": 7.14,
      "predicted": 7.12,
      "residual": 0.02
    },
    {
      "actual": 5.21,
      "predicted": 5.44,
      "residual": -0.23
    },
    {
      "actual": 6.69,
      "predicted": 7.06,
      "residual": -0.37
    },
    {
      "actual": 6.32,
      "predicted": 5.65,
      "residual": 0.67
    },
    {
      "actual": 5.71,
      "predicted": 5.58,
      "residual": 0.13
    },
    {
      "actual": 7.22,
      "predicted": 7.05,
      "residual": 0.17
    },
    {
      "actual": 5.94,
      "predicted": 5.79,
      "residual": 0.15
    },
    {
      "actual": 5.77,
      "predicted": 5.6,
      "residual": 0.17
    },
    {
      "actual": 6.12,
      "predicted": 5.66,
      "residual": 0.46
    },
    {
      "actual": 5.27,
      "predicted": 5.86,
      "residual": -0.59
    },
    {
      "actual": 7.1,
      "predicted": 7.05,
      "residual": 0.05
    },
    {
      "actual": 7.43,
      "predicted": 7.25,
      "residual": 0.18
    },
    {
      "actual": 8.96,
      "predicted": 8.07,
      "residual": 0.89
    },
    {
      "actual": 5.51,
      "predicted": 5.77,
      "residual": -0.26
    },
    {
      "actual": 6.79,
      "predicted": 5.69,
      "residual": 1.1
    },
    {
      "actual": 7.64,
      "predicted": 7.26,
      "residual": 0.38
    },
    {
      "actual": 7.68,
      "predicted": 7.2,
      "residual": 0.48
    }
  ]
};
