window.UPI_FRAUDGUARD_DATA = {
  meta: {
    title: "UPI FraudGuard — Public ML & Risk Explorer",
    totalRows: 26393,
    uniqueUsers: 4818,
    engineeredFeaturesCount: 13,
    trainRows: 21019,
    testRows: 5374,
    fraudRatePct: 17.22,
    liveAppUrl: "https://upi-frauddetection.netlify.app/login",
    repoUrl: "https://github.com/Krushilmodi1/upi-fraud-detection",
    bestModel: "XGBoost (GroupShuffleSplit, threshold = 0.78)",
  },
  featuresList: [
    "amount",
    "amount_log",
    "is_high_value",
    "amount_zscore",
    "session_duration",
    "authentication_attempt_count",
    "hour_of_day",
    "is_night",
    "is_collection_request",
    "is_pin_pasted",
    "transaction_velocity",
    "failed_transaction_count",
    "amount_vs_sender_history"
  ],
  models: [
    { name: "XGBoost (thresh=0.78)", accuracy: 97.64, precision: 99.06, recall: 87.59, f1: 92.97, auc: 0.9738, prAuc: 0.9526 },
    { name: "Random Forest", accuracy: 97.47, precision: 97.46, recall: 88.11, f1: 92.55, auc: 0.9729, prAuc: 0.9517 },
    { name: "Logistic Regression", accuracy: 96.06, precision: 92.01, recall: 85.30, f1: 88.53, auc: 0.9529, prAuc: 0.9242 }
  ],
  isolationForest: {
    rocAuc: 0.9428,
    prAuc: 0.8957,
    contamination: 0.1706,
    xgbConfusionMatrix: {
      tn: 4407,
      fp: 8,
      fn: 119,
      tp: 840
    }
  },
  featureImportanceTop10: [
    { feature: "authentication_attempt_count", importance: 37.45 },
    { feature: "transaction_velocity", importance: 29.47 },
    { feature: "is_collection_request", importance: 12.04 },
    { feature: "is_pin_pasted", importance: 10.68 },
    { feature: "amount", importance: 2.65 },
    { feature: "amount_log", importance: 2.15 },
    { feature: "session_duration", importance: 1.35 },
    { feature: "is_high_value", importance: 1.30 },
    { feature: "hour_of_day", importance: 0.80 },
    { feature: "is_night", importance: 0.79 }
  ],
  topTargetCorrelations: [
    { feature: "is_pin_pasted", r: 0.5238 },
    { feature: "authentication_attempt_count", r: 0.5186 },
    { feature: "amount", r: 0.4772 },
    { feature: "amount_log", r: 0.4044 },
    { feature: "is_collection_request", r: 0.3703 },
    { feature: "transaction_velocity", r: 0.3530 },
    { feature: "failed_transaction_count", r: 0.3426 }
  ],
  syntheticPresets: [
    {
      id: "routine",
      label: "Routine Direct Payment",
      description: "Low-value daytime direct payment matching normal user spend history.",
      params: { amount: 1250, userMean: 1500, authAttempts: 1, sessionSec: 42, pinMethod: "normal", txType: "merchant", isNight: false, isWeekend: false }
    },
    {
      id: "unusual",
      label: "Moderate Anomaly (Review)",
      description: "Elevated spend 4.2x above baseline with a retry during late hours.",
      params: { amount: 6800, userMean: 1600, authAttempts: 2, sessionSec: 18, pinMethod: "assisted", txType: "p2p", isNight: true, isWeekend: false }
    },
    {
      id: "highrisk",
      label: "High-Risk Collect Request",
      description: "High-value spike (₹42,000), collection request, pasted PIN & 4 auth attempts.",
      params: { amount: 42000, userMean: 4400, authAttempts: 4, sessionSec: 12, pinMethod: "flagged", txType: "collect", isNight: true, isWeekend: true }
    }
  ]
};
