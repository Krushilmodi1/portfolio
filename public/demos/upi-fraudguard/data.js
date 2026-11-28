window.UPI_FRAUDGUARD_DATA = {
  meta: {
    title: "UPI FraudGuard — Public ML & Risk Explorer",
    totalRows: 26393,
    rawColumns: 61,
    engineeredFeaturesCount: 18,
    trainRows: 21114,
    testRows: 5279,
    fraudRatePct: 17.22,
    liveAppUrl: "https://upi-frauddetection.netlify.app/",
    repoUrl: "https://github.com/Krushilmodi1/upi-fraud-detection",
    bestModel: "XGBoost (scale_pos_weight = 4.81)",
  },
  featuresList: [
    "amount",
    "transaction_type",
    "device_id",
    "location",
    "session_duration",
    "pin_entry_method",
    "authentication_attempt_count",
    "hour_of_day",
    "day_of_week",
    "is_weekend",
    "is_night",
    "month",
    "amount_log",
    "is_high_value",
    "amount_zscore",
    "user_tx_count",
    "user_tx_mean_amount",
    "amount_vs_user_mean"
  ],
  models: [
    { name: "XGBoost", accuracy: 97.04, precision: 95.42, recall: 87.02, f1: 91.02, auc: 0.9591 },
    { name: "Random Forest", accuracy: 97.12, precision: 95.22, recall: 87.68, f1: 91.29, auc: 0.9570 },
    { name: "Decision Tree", accuracy: 96.55, precision: 91.45, recall: 88.23, f1: 89.81, auc: 0.9438 },
    { name: "Logistic Regression", accuracy: 95.81, precision: 90.09, recall: 85.04, f1: 87.49, auc: 0.9491 }
  ],
  isolationForest: {
    anomaliesDetected: 653,
    actualFraudTest: 909,
    f1: 0.7554,
    auc: 0.8173,
    confusionOverlap: {
      tn: 4307,
      fp: 63,
      fn: 319,
      tp: 590
    }
  },
  featureImportanceTop10: [
    { feature: "amount_zscore", importance: 44.75 },
    { feature: "authentication_attempt_count", importance: 18.90 },
    { feature: "transaction_type", importance: 8.83 },
    { feature: "pin_entry_method", importance: 5.35 },
    { feature: "session_duration", importance: 4.68 },
    { feature: "amount_log", importance: 2.93 },
    { feature: "amount", importance: 2.48 },
    { feature: "amount_vs_user_mean", importance: 1.88 },
    { feature: "user_tx_count", importance: 1.13 },
    { feature: "is_weekend", importance: 1.08 }
  ],
  topTargetCorrelations: [
    { feature: "pin_entry_method", r: 0.5238 },
    { feature: "authentication_attempt_count", r: 0.5186 },
    { feature: "is_high_value", r: 0.4998 },
    { feature: "amount_zscore", r: 0.4772 },
    { feature: "input_timing_consistency", r: 0.4655 },
    { feature: "amount_vs_user_mean", r: 0.4355 },
    { feature: "receiver_account_age", r: 0.4250 },
    { feature: "amount_log", r: 0.4044 },
    { feature: "input_pause_patterns", r: 0.3985 },
    { feature: "session_source", r: 0.3768 }
  ],
  syntheticPresets: [
    {
      id: "routine",
      label: "Routine Merchant Transfer",
      description: "Low-value daytime P2M payment matching normal user spend history.",
      params: { amount: 640, userMean: 750, authAttempts: 1, sessionSec: 38, pinMethod: "normal", txType: "merchant", isNight: false, isWeekend: false }
    },
    {
      id: "unusual",
      label: "Moderate Anomaly (Review)",
      description: "Elevated spend 4.2x above baseline with a retry during late hours.",
      params: { amount: 6800, userMean: 1600, authAttempts: 2, sessionSec: 18, pinMethod: "assisted", txType: "p2p", isNight: true, isWeekend: false }
    },
    {
      id: "highrisk",
      label: "High-Risk Pattern (Synthetic)",
      description: "High-value burst (14x baseline), 4 failed/retried auth checks & rushed session.",
      params: { amount: 34500, userMean: 2400, authAttempts: 4, sessionSec: 7, pinMethod: "flagged", txType: "collect", isNight: true, isWeekend: true }
    }
  ]
};
