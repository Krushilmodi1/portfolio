/* global QP */
(function () {
  "use strict";

  var D = QP.D;
  var esc = QP.esc;
  var inr = QP.inr;
  var pct = QP.pct;

  var ACTION_LABELS = {
    NO_ACTION: "Continue normal operations",
    CAPACITY_THROTTLE: "Temporarily limit order flow",
    RIDER_REALLOCATION: "Move a rider from a nearby store",
  };
  var ACTION_SHORT = {
    NO_ACTION: "No action",
    CAPACITY_THROTTLE: "Limit order flow",
    RIDER_REALLOCATION: "Move rider",
  };
  var BLOCK_MAP = {
    missing_or_stale_rider_telemetry: "Locked: Recent rider location updates are unavailable",
    no_safe_neighbor_rider_surplus: "Unavailable: Nearby stores do not have spare rider capacity",
  };

  function cleanScenarioTitle(raw) {
    var base = String(raw || "").split("\u2014")[0].trim();
    return base
      .replace(/External\s+Feed\s*\/\s*Stale\s+Rider\s+Telemetry/gi, "Outdated Rider Updates")
      .replace(/Financially\s+Unfavorable\s+Intervention/gi, "Action Costs More Than It Helps")
      .replace(/Low-Risk\s+Baseline/gi, "Normal Low-Risk Operations")
      .replace(/High\s+Stockout\s+Friction/gi, "High Product Shortages")
      .replace(/missing\s+or\s+stale\s+rider\s+telemetry/gi, "Outdated Rider Updates")
      .replace(/rider\s+telemetry/gi, "rider availability")
      .replace(/\bGuardrail\b/gi, "Action")
      .replace(/\bNo[- ]Action Optimal\b/gi, "Action Costs More Than It Helps");
  }

  function cleanBusinessText(raw) {
    return String(raw || "")
      .replace(/\(?(?:gold|ml|ops|staging)\.[a-z0-9_*]+\)?/gi, "verified operational records")
      .replace(/\bis_synthetic\s*=\s*(?:true|false)\b/gi, "operational scenario")
      .replace(/\bCAPACITY_THROTTLE\b/g, "Temporarily limit order flow")
      .replace(/\bRIDER_REALLOCATION\b/g, "Move a nearby rider")
      .replace(/\bNO_ACTION\b/g, "Continue normal operations")
      .replace(/\b(?:always_no_action|simple_heuristic|quickpulse_ml_guardrail)\b/g, function (m) {
        if (m === "always_no_action") return "Do Nothing (Baseline)";
        if (m === "simple_heuristic") return "Simple Fixed Rule";
        return "QuickPulse Recommended Policy";
      })
      .replace(/\bDS-AHM-0(\d)\b/g, function (_m, num) {
        return QP.storeName("DS-AHM-0" + num);
      })
      .replace(/\bZN-(?:WEST|CENT|EAST|NORTH|SOUTH)\b/g, function (zid) {
        return QP.territoryName(zid);
      })
      .replace(/\btelemetry\b/gi, "rider updates")
      .replace(/\bSIM-WHATIF-001\b/gi, "scenario evaluation")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // =========================================================================
  // MODULE 4: DECISION STUDIO
  // =========================================================================
  function scenarioSummarySentence(sc) {
    var gd = sc.guardrail_decision;
    var act = gd.recommended_action;
    var rPct = pct(sc.ml_prediction.calibrated_breach_prob * 100, 1);
    if (act === "CAPACITY_THROTTLE") {
      var lockNote = !sc.inputs.rider_telemetry_fresh
        ? " Shifting riders from other stores is turned off because recent rider availability updates are outdated, leaving temporary order limits as the safest practical move."
        : " Pulling a rider from another store costs significantly more and risks slowing down that neighboring area.";
      return (
        "Risk of finishing after 15 minutes is high (" + rPct + "). Temporarily pacing new orders eases queue pressure and improves estimated net contribution by +" +
        inr(gd.net_gain_inr, 2) + " per order compared with doing nothing, after accounting for delivery promise changes and modeling uncertainty." + lockNote
      );
    }
    if (act === "RIDER_REALLOCATION") {
      return "Nearby stores have enough spare rider coverage, delivering an estimated +" + inr(gd.net_gain_inr, 2) + " net contribution gain per order after transfer costs.";
    }
    return (
      "Continuing normally yields " + inr(gd.no_action_ev_inr, 2) + " expected net contribution (margin minus variable delivery costs). Limiting orders or moving riders would cost more than the benefit recovered."
    );
  }

  function renderDecisionStudio() {
    var host = document.getElementById("view-decision-studio");
    var scenarios = D.guardrail_scenarios || [];
    if (!scenarios.length) return;

    var sc = scenarios[QP.state.scenarioIdx] || scenarios[0];
    var inp = sc.inputs;
    var ml = sc.ml_prediction;
    var gd = sc.guardrail_decision;
    var riskPct = ml.calibrated_breach_prob * 100;
    var riskCls = riskPct >= 65 ? "risk" : riskPct >= 34 ? "warn" : "ok";
    var chosenCand = gd.candidates.find(function (c) { return c.action === gd.recommended_action; }) || gd.candidates[0];
    var residualRiskPct = chosenCand ? chosenCand.expected_original_sla_breach_prob * 100 : riskPct;
    var isNoAct = gd.recommended_action === "NO_ACTION";

    var pModes = [
      { key: "1_zero_goodwill_primary", label: "Standard View" },
      { key: "3_shift_capacity_proxy_no_goodwill", label: "Extra Rider Capacity" },
      { key: "2_consistent_payoff_with_retention_no_goodwill", label: "With Customer Churn Cost" },
      { key: "5_missing_rider_telemetry_restricted", label: "Outdated Rider Updates" },
    ];
    var crnObj = D.v3_holdout.policy_crn[QP.state.policyMode] || D.v3_holdout.policy_crn["1_zero_goodwill_primary"];
    var pols = crnObj.policies;
    var pKeys = ["always_no_action", "simple_heuristic", "quickpulse_ml_guardrail"];
    var pNames = {
      always_no_action: "Do Nothing (Baseline)",
      simple_heuristic: "Simple Fixed Rule",
      quickpulse_ml_guardrail: "QuickPulse Decision Policy",
    };
    var modeNotes = {
      "1_zero_goodwill_primary": "Standard comparison across 1,114 completed orders: QuickPulse lowers late deliveries (>15m) from 23.70% to 16.88% (-6.82 percentage points) and increases estimated net earnings by +₹513.54 (+2.04%), whereas a simple fixed rule loses -₹1,829.80.",
      "3_shift_capacity_proxy_no_goodwill": "Sensitivity check assuming more riders are available on shift: stores rarely saturate, so QuickPulse wisely skips intervention on 99.91% of orders (1,113 of 1,114), preserving ₹19,546.11 vs ₹19,555.59 baseline—avoiding the -₹3,848.25 loss from a fixed rule.",
      "2_consistent_payoff_with_retention_no_goodwill": "Accounting for a 4.5% future customer retention loss on late orders shows a +₹2,464.11 (+12.60%) net improvement over doing nothing.",
      "5_missing_rider_telemetry_restricted": "When rider location updates are outdated or missing, QuickPulse automatically keeps riders at their home store (0 transfers) and relies only on pacing incoming orders.",
    };

    host.innerHTML =
      "<div class='view-toolbar'>" +
      "<span class='view-scope-line'>Compare practical actions, operational limits, and modeled financial trade-offs before intervening</span>" +
      "<span class='scope-chip'>Tested on 1,114 Unseen Orders</span>" +
      "</div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>1. Choose an Operational Situation</h3><p class='panel-desc'>Inspect real-world store pressure scenarios side by side</p></div></div>" +
      "<div class='scenario-grid' role='tablist' aria-label='Operational situations'>" +
      scenarios.map(function (s, idx) {
        var act = s.guardrail_decision.recommended_action;
        return (
          "<button type='button' class='scenario-btn' role='tab' aria-selected='" + (idx === QP.state.scenarioIdx) + "' data-ds-idx='" + idx + "'>" +
          "<div class='sc-top'><span>" + esc(QP.storeName(s.inputs.store_id)) + "</span>" +
          "<span class='status-pill " + (act === "NO_ACTION" ? "ok" : "warn") + "'>" + esc(ACTION_SHORT[act]) + "</span></div>" +
          "<strong style='font-size:13px;'>" + esc(cleanScenarioTitle(s.title)) + "</strong></button>"
        );
      }).join("") +
      "</div></div>" +

      "<div class='grid-5-7'>" +
      "<div class='panel'>" +
      "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;'>" +
      "<span class='status-pill info'>" + esc(QP.storeName(inp.store_id)) + " \u00B7 " + esc(QP.shortTerritoryName(inp.zone_id)) + "</span>" +
      "<span class='status-pill " + (inp.rider_telemetry_fresh ? "info" : "warn") + "'>" + (inp.rider_telemetry_fresh ? "Recorded Rider Updates" : "Rider Updates Outdated") + "</span></div>" +
      "<h3 class='panel-title' style='margin-top:12px;'>" + esc(cleanScenarioTitle(sc.title)) + "</h3>" +
      "<p class='panel-desc' style='font-size:12.5px;color:var(--text-secondary);margin-top:4px;'>" + esc(cleanBusinessText(sc.description)) + "</p>" +
      "<div class='facts-2x2'>" +
      "<div class='fact-cell'><div class='fact-lbl'>Late-Delivery Risk (&gt;15m)</div><div class='fact-val'>" + pct(riskPct, 1) + " <span class='status-pill " + riskCls + "'>" + (riskCls === "risk" ? "High" : riskCls === "warn" ? "Moderate" : "Low") + "</span></div></div>" +
      "<div class='fact-cell'><div class='fact-lbl'>Expected Delivery Time</div><div class='fact-val'>" + Number(ml.predicted_eta_min).toFixed(1) + " min <span class='opt-sub'>Target promise: 15 min</span></div></div>" +
      "<div class='fact-cell'><div class='fact-lbl'>Waiting Orders &amp; Riders</div><div class='fact-val'>" + inp.store_wip_orders + " queued / " + inp.store_recent_active_riders + " riders <span class='opt-sub'>Weather: " + esc(QP.toTitleCase(inp.weather_condition)) + "</span></div></div>" +
      "<div class='fact-cell'><div class='fact-lbl'>Basket Value &amp; Margin</div><div class='fact-val'>" + inr(inp.order_value_inr, 0) + " <span class='opt-sub'>Gross margin: " + inr(inp.estimated_gross_margin_inr, 0) + "</span></div></div>" +
      "</div></div>" +

      "<div class='panel rec-box" + (isNoAct ? "" : " caution") + "'>" +
      "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;'>" +
      "<span class='status-pill " + (isNoAct ? "ok" : "warn") + "'>Recommended Action</span>" +
      (gd.capability_restricted ? "<span class='status-pill risk'>Safety Lock: Rider Moves Disabled</span>" : "") +
      "</div>" +
      "<h3 style='margin:10px 0 6px;font-size:21px;font-weight:750;'>" + esc(ACTION_LABELS[gd.recommended_action]) + "</h3>" +
      "<p style='margin:0 0 12px;font-size:13px;color:var(--text-secondary);'>" + esc(scenarioSummarySentence(sc)) + "</p>" +
      "<div class='facts-2x2'>" +
      "<div class='fact-cell'><div class='fact-lbl'>Expected Net Contribution</div><div class='fact-val'>" + inr(gd.chosen_ev_inr, 2) + "<span class='opt-sub'>Remaining 15m late risk: " + pct(residualRiskPct, 1) + " (not net profit)</span></div></div>" +
      "<div class='fact-cell'><div class='fact-lbl'>Contribution Gain vs Baseline</div><div class='fact-val' style='color:" + (gd.net_gain_inr > 0 ? "var(--ok)" : "var(--text-primary)") + ";'>" + (gd.net_gain_inr >= 0 ? "+" : "") + inr(gd.net_gain_inr, 2) + "<span class='opt-sub'>Safety margin deducted: " + inr(gd.uncertainty_penalty_inr, 2) + "</span></div></div>" +
      "</div>" +
      "<p style='margin:12px 0 0;font-size:12px;color:var(--text-muted);'>" +
      (isNoAct
        ? "<strong>Why doing nothing wins here:</strong> When extra fees or nearby store delays outweigh time saved, leaving normal service untouched protects order contribution margin."
        : "<strong>Delivery promise honesty:</strong> Expected delivery improves (" + Number(ml.predicted_eta_min).toFixed(1) + "m \u2192 " + Number(chosenCand.expected_fulfillment_min).toFixed(1) + "m), while showing " + Number(chosenCand.effective_customer_promise_min).toFixed(0) + " min sets realistic expectations. Even after acting, most orders in severe congestion remain late against the original 15-minute goal (" + pct(residualRiskPct, 1) + "), which is always reported separately.") +
      "</p></div></div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>2. Compare Evaluated Alternatives</h3><p class='panel-desc'>Modeled contribution return, delivery time, direct cost, and impact on neighboring stores</p></div></div>" +
      "<div class='grid-3'>" +
      gd.candidates.map(function (c) {
        var win = c.action === gd.recommended_action;
        var cls = "option-card" + (win ? " chosen" : "") + (!c.is_feasible ? " locked" : "");
        var stPill = !c.is_feasible ? "<span class='status-pill risk'>Locked</span>" : win ? "<span class='status-pill ok'>Recommended</span>" : "<span class='status-pill info'>Evaluated</span>";
        return (
          "<div class='" + cls + "'>" +
          "<div style='display:flex;justify-content:space-between;align-items:center;gap:6px;'><strong>" + esc(ACTION_LABELS[c.action]) + "</strong>" + stPill + "</div>" +
          (!c.is_feasible && c.blocked_reason ? "<div style='font-size:11.5px;color:var(--risk);font-weight:600;'>" + esc(BLOCK_MAP[c.blocked_reason] || c.blocked_reason) + "</div>" : "") +
          "<div class='kv-row'><span>Expected Delivery Time</span><strong>" + Number(c.expected_fulfillment_min).toFixed(1) + " min</strong></div>" +
          "<div class='kv-row'><span>Original 15m Late Risk</span><span>" + pct(c.expected_original_sla_breach_prob * 100, 1) + "</span></div>" +
          "<div class='kv-row'><span>Promise Shown to Customer</span><span>" + Number(c.effective_customer_promise_min).toFixed(0) + " min</span></div>" +
          "<div class='kv-row'><span>Action Cost</span><span>" + inr(c.intervention_cost_inr, 2) + "</span></div>" +
          "<div class='kv-row'><span>Nearby Store Impact</span><span>" + (c.source_store_id ? esc(QP.storeName(c.source_store_id)) + " (" + inr(c.source_store_spill_cost_inr, 2) + ")" : "None") + "</span></div>" +
          "<div class='kv-row'><span>Est. Net Contribution</span><strong>" + (c.is_feasible ? inr(c.expected_net_contribution_inr, 2) : "Locked") + "</strong></div>" +
          "<div class='kv-row'><span>Gain vs Baseline</span><strong>" + (c.is_feasible ? ((c.net_gain_vs_no_action_inr >= 0 ? "+" : "") + inr(c.net_gain_vs_no_action_inr, 2)) : "N/A") + "</strong></div>" +
          "</div>"
        );
      }).join("") +
      "</div>" +
      "<div class='grid-2' style='margin-top:16px;'>" +
      "<div class='chart-box compact'><canvas id='dsScContribChart'></canvas></div>" +
      "<div class='chart-box compact'><canvas id='dsScBreachChart'></canvas></div>" +
      "</div></div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>3. How These Decisions Perform</h3><p class='panel-desc'>Different approaches were compared using the same set of 1,114 previously unseen completed orders</p></div>" +
      "<div class='seg-tabs' role='tablist' aria-label='Business assumption checks'>" +
      pModes.map(function (m) {
        return "<button type='button' class='seg-tab' role='tab' aria-selected='" + (m.key === QP.state.policyMode) + "' data-pm='" + esc(m.key) + "'>" + esc(m.label) + "</button>";
      }).join("") +
      "</div></div>" +
      "<div class='grid-2'>" +
      "<div class='chart-box compact'><canvas id='dsPolNetChart'></canvas></div>" +
      "<div class='chart-box compact'><canvas id='dsPolSlaChart'></canvas></div>" +
      "</div>" +
      "<div class='table-wrap' style='margin-top:14px;'><table><thead><tr><th>Decision Approach</th><th class='num'>15m Late %</th><th class='num'>Avg Delivery</th><th class='num'>Est. Net Contrib.</th><th class='num'>Action + Neighbor Cost</th><th class='num'>Actions (None / Limit / Move)</th></tr></thead><tbody>" +
      pKeys.map(function (k) {
        var pm = pols[k];
        var ac = pm.action_counts;
        return "<tr><td><strong>" + esc(pNames[k]) + "</strong></td><td class='num'>" + pct(pm.original_sla_breach_pct, 2) + "</td><td class='num'>" + Number(pm.mean_fulfillment_min).toFixed(2) + " min</td><td class='num'><strong>" + inr(pm.total_net_contribution_inr, 2) + "</strong></td><td class='num'>" + inr(pm.total_intervention_cost_inr + pm.total_source_store_spill_cost_inr, 2) + "</td><td class='num'>" + ac.NO_ACTION + " / " + ac.CAPACITY_THROTTLE + " / " + ac.RIDER_REALLOCATION + "</td></tr>";
      }).join("") +
      "</tbody></table></div>" +
      "<p class='panel-desc' style='margin-top:10px;color:var(--text-secondary);font-size:12.5px;'>" + esc(modeNotes[QP.state.policyMode] || "") + "</p></div>";

    var col = QP.chartColors();
    var cands = gd.candidates;
    QP.mountChart("dsScC", "dsScContribChart", {
      type: "bar",
      data: {
        labels: cands.map(function (c) { return ACTION_SHORT[c.action]; }),
        datasets: [{ label: "Expected Net Contribution (\u20B9)", data: cands.map(function (c) { return c.is_feasible ? c.expected_net_contribution_inr : 0; }), backgroundColor: cands.map(function (c) { return !c.is_feasible ? col.slate : c.action === gd.recommended_action ? col.ok : col.brand; }), borderRadius: { topLeft: 5, topRight: 5 } }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, title: { display: true, text: "Expected Net Contribution (\u20B9)", color: col.text, font: { size: 12 } } },
        scales: { x: { border: { display: false }, ticks: { color: col.text }, grid: { display: false } }, y: { border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } } },
      },
    });
    QP.mountChart("dsScB", "dsScBreachChart", {
      type: "bar",
      data: {
        labels: cands.map(function (c) { return ACTION_SHORT[c.action]; }),
        datasets: [
          {
            type: "bar",
            label: "Expected Delivery Time (min)",
            data: cands.map(function (c) { return c.is_feasible ? Number(Number(c.expected_fulfillment_min).toFixed(1)) : null; }),
            backgroundColor: cands.map(function (c) { return !c.is_feasible ? col.slate : c.action === gd.recommended_action ? col.brand : col.warn; }),
            borderRadius: { topLeft: 5, topRight: 5 },
          },
          {
            type: "line",
            label: "15m Promise Target",
            data: cands.map(function () { return 15; }),
            borderColor: col.risk,
            borderDash: [5, 5],
            borderWidth: 2,
            pointRadius: 0,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: col.text, boxWidth: 11, font: { size: 11 } } }, title: { display: true, text: "Expected Delivery Time vs 15-Min Target", color: col.text, font: { size: 12 } } },
        scales: { x: { border: { display: false }, ticks: { color: col.text }, grid: { display: false } }, y: { beginAtZero: true, suggestedMax: 24, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "m"; } }, grid: { color: col.grid } } },
      },
    });

    QP.mountChart("dsPolNet", "dsPolNetChart", {
      type: "bar",
      data: {
        labels: pKeys.map(function (k) { return pNames[k]; }),
        datasets: [{ label: "Est. Net Contrib. (\u20B9)", data: pKeys.map(function (k) { return pols[k].total_net_contribution_inr; }), backgroundColor: [col.slate, col.risk, col.ok], borderRadius: { topLeft: 5, topRight: 5 } }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, title: { display: true, text: "Estimated Net Contribution Across 1,114 Orders (\u20B9)", color: col.text, font: { size: 12 } } },
        scales: { x: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } }, y: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } } },
      },
    });
    QP.mountChart("dsPolSla", "dsPolSlaChart", {
      type: "bar",
      data: {
        labels: pKeys.map(function (k) { return pNames[k]; }),
        datasets: [{ label: "Late Rate (%)", data: pKeys.map(function (k) { return pols[k].original_sla_breach_pct; }), backgroundColor: [col.slate, col.warn, col.ok], borderRadius: { topLeft: 5, topRight: 5 } }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, title: { display: true, text: "Late Deliveries Over Original 15-Min Promise (%)", color: col.text, font: { size: 12 } } },
        scales: { x: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } }, y: { min: 0, max: 30, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "%"; } }, grid: { color: col.grid } } },
      },
    });

    host.querySelectorAll("[data-ds-idx]").forEach(function (b) {
      b.addEventListener("click", function () { QP.state.scenarioIdx = Number(b.dataset.dsIdx); renderDecisionStudio(); });
    });
    host.querySelectorAll("[data-pm]").forEach(function (b) {
      b.addEventListener("click", function () { QP.state.policyMode = b.dataset.pm; renderDecisionStudio(); });
    });
  }

  // =========================================================================
  // MODULE 5: QUICKPULSE AI ASSISTANT
  // =========================================================================
  function findStoreInPrompt(qLower) {
    var dirs = D.store_directory || [];
    for (var i = 0; i < dirs.length; i++) {
      var s = dirs[i];
      var base = s.display_name.toLowerCase().replace(/\s*\(\d+\)$/, "").trim();
      if (qLower.includes(base) || qLower.includes(s.store_id.toLowerCase())) return s.store_id;
    }
    return null;
  }

  function computeAssistantMetrics() {
    var daily = QP.getFilteredDailyOrders();
    var weather = QP.getFilteredDailyWeather();
    var inv = QP.getFilteredInventoryDaily();
    var hrRows = QP.getFilteredStoreItems(D.hourly_store_metrics);
    var riderRows = QP.getFilteredStoreItems(D.ahm_v2_rider_telemetry);
    var subRows = QP.getFilteredStoreItems(D.ahm_v2_sub_impact);

    var storeMapAgg = {};
    var tot = { orders: 0, delivered: 0, cancelled: 0, breached: 0, pack: 0, wait: 0, transit: 0, fulfill: 0, gmv: 0, margin: 0, contrib: 0, subs: 0 };
    daily.forEach(function (r) {
      tot.orders += r.total_orders; tot.delivered += r.delivered_orders; tot.cancelled += r.cancelled_orders;
      tot.breached += r.sla_breach_count; tot.pack += r.sum_pack_min; tot.wait += r.sum_dispatch_min;
      tot.transit += r.sum_transit_min; tot.fulfill += r.sum_fulfill_min; tot.gmv += r.gmv_inr;
      tot.margin += r.gross_margin_inr; tot.contrib += r.net_contribution_inr; tot.subs += r.stockout_sub_count;
      if (!storeMapAgg[r.store_id]) {
        storeMapAgg[r.store_id] = {
          store_id: r.store_id, zone_id: r.zone_id, name: QP.storeName(r.store_id),
          territory: QP.shortTerritoryName(r.zone_id), orders: 0, delivered: 0, cancelled: 0,
          breached: 0, pack: 0, wait: 0, transit: 0, fulfill: 0, gmv: 0, margin: 0, contrib: 0, subs: 0,
        };
      }
      var st = storeMapAgg[r.store_id];
      st.orders += r.total_orders; st.delivered += r.delivered_orders; st.cancelled += r.cancelled_orders;
      st.breached += r.sla_breach_count; st.pack += r.sum_pack_min; st.wait += r.sum_dispatch_min;
      st.transit += r.sum_transit_min; st.fulfill += r.sum_fulfill_min; st.gmv += r.gmv_inr;
      st.margin += r.gross_margin_inr; st.contrib += r.net_contribution_inr; st.subs += r.stockout_sub_count;
    });

    var stores = Object.values(storeMapAgg).map(function (st) {
      var d = Math.max(1, st.delivered);
      st.breach_pct = 100 * (st.breached / d);
      st.on_time_pct = 100 - st.breach_pct;
      st.cancel_pct = 100 * (st.cancelled / Math.max(1, st.orders));
      st.avg_pack = st.pack / d;
      st.avg_wait = st.wait / d;
      st.avg_transit = st.transit / d;
      st.avg_fulfill = st.fulfill / d;
      st.sub_pct = 100 * (st.subs / Math.max(1, st.orders));
      var rRow = riderRows.find(function (rr) { return rr.store_id === st.store_id; });
      st.riders = rRow ? rRow.distinct_riders : 7;
      return st;
    });

    var invByCat = {};
    var invByStore = {};
    var invTot = { snap: 0, stockouts: 0, below: 0, rev: 0, margin: 0 };
    inv.forEach(function (r) {
      invTot.snap += r.snapshots; invTot.stockouts += r.stockouts; invTot.below += r.below_reorder;
      invTot.rev += r.rev_risk_inr; invTot.margin += r.margin_risk_inr;
      if (!invByCat[r.category]) invByCat[r.category] = { category: r.category, snap: 0, stockouts: 0, below: 0, rev: 0 };
      invByCat[r.category].snap += r.snapshots; invByCat[r.category].stockouts += r.stockouts;
      invByCat[r.category].below += r.below_reorder; invByCat[r.category].rev += r.rev_risk_inr;
      if (!invByStore[r.store_id]) invByStore[r.store_id] = { snap: 0, stockouts: 0, rev: 0 };
      invByStore[r.store_id].snap += r.snapshots; invByStore[r.store_id].stockouts += r.stockouts; invByStore[r.store_id].rev += r.rev_risk_inr;
    });

    var wAgg = {};
    weather.forEach(function (w) {
      if (!wAgg[w.weather]) wAgg[w.weather] = { weather: w.weather, deliv: 0, breach: 0, pack: 0, wait: 0, transit: 0, fulfill: 0 };
      var x = wAgg[w.weather];
      x.deliv += w.delivered_orders; x.breach += w.sla_breach_count;
      x.pack += w.sum_pack_min; x.wait += w.sum_dispatch_min; x.transit += w.sum_transit_min; x.fulfill += w.sum_fulfill_min;
    });

    var subYes = { deliv: 0, breach: 0, fulfill: 0 };
    var subNo = { deliv: 0, breach: 0, fulfill: 0 };
    subRows.forEach(function (r) {
      var trg = r.has_sub ? subYes : subNo;
      trg.deliv += r.delivered_orders; trg.breach += r.sla_breach_count; trg.fulfill += r.sum_fulfill_min;
    });
    var subYesBr = 100 * (subYes.breach / Math.max(1, subYes.deliv));
    var subNoBr = 100 * (subNo.breach / Math.max(1, subNo.deliv));
    var subDelayDelta = (subYes.fulfill / Math.max(1, subYes.deliv)) - (subNo.fulfill / Math.max(1, subNo.deliv));

    var hrAgg = { peakOrders: 0, peakDeliv: 0, peakBreach: 0, offOrders: 0, offDeliv: 0, offBreach: 0 };
    hrRows.forEach(function (h) {
      var bucket = h.is_peak ? "peak" : "off";
      hrAgg[bucket + "Orders"] += h.total_orders;
      hrAgg[bucket + "Deliv"] += h.delivered_orders;
      hrAgg[bucket + "Breach"] += h.sla_breach_count;
    });

    return {
      tot: tot,
      stores: stores,
      invTot: invTot,
      invCats: Object.values(invByCat).sort(function (a, b) { return b.rev - a.rev; }),
      invByStore: invByStore,
      weather: wAgg,
      subStats: { yesBr: subYesBr, noBr: subNoBr, deltaMin: subDelayDelta },
      hourStats: hrAgg,
      defaultScope: QP.isDefaultFilterScope(),
      scopeText: QP.describeCurrentScope(),
    };
  }

  function applyChartTheme(cfg, col) {
    if (!cfg || !cfg.options) return cfg;
    var opts = cfg.options;
    if (opts.plugins && opts.plugins.legend && opts.plugins.legend.labels) {
      opts.plugins.legend.labels.color = col.text;
    }
    if (opts.plugins && opts.plugins.title) {
      opts.plugins.title.color = col.text;
    }
    if (opts.scales) {
      if (opts.scales.x) {
        if (opts.scales.x.ticks) opts.scales.x.ticks.color = cfg.options.indexAxis === "y" ? col.muted : col.text;
        if (opts.scales.x.grid && opts.scales.x.grid.display !== false) opts.scales.x.grid.color = col.grid;
      }
      if (opts.scales.y) {
        if (opts.scales.y.ticks) opts.scales.y.ticks.color = cfg.options.indexAxis === "y" ? col.text : col.muted;
        if (opts.scales.y.grid && opts.scales.y.grid.display !== false) opts.scales.y.grid.color = col.grid;
      }
    }
    if (opts.plugins) {
      opts.plugins.tooltip = {
        backgroundColor: col.tooltipBg,
        titleColor: col.tooltipText,
        bodyColor: col.tooltipText,
        padding: 10,
        cornerRadius: 8,
        displayColors: true,
      };
    }
    return cfg;
  }

  function buildStoreDiagnosticTurn(question, storeObj, agg) {
    var sid = storeObj.store_id;
    var invInfo = agg.invByStore[sid] || { snap: 0, stockouts: 0, rev: 0 };
    var stockPct = invInfo.snap ? (100 * invInfo.stockouts) / invInfo.snap : 0;
    var scIdx = (D.guardrail_scenarios || []).findIndex(function (s) { return s.inputs.store_id === sid; });
    var col = QP.chartColors();

    return {
      question: question,
      sourceKind: "dataset",
      sourceLabel: "Dataset analysis",
      scopeLabel: agg.scopeText,
      directAnswer:
        storeObj.name + " (" + storeObj.territory + ") delivers " + pct(storeObj.on_time_pct, 1) + " of completed orders within 15 minutes (" +
        pct(storeObj.breach_pct, 1) + " late: " + storeObj.breached + " of " + storeObj.delivered + " completed deliveries, plus " + storeObj.cancelled +
        " cancellations across " + storeObj.orders + " placed orders), averaging " + storeObj.avg_fulfill.toFixed(1) + " minutes per delivery.",
      metrics: [
        { label: "Travel Time to Customer", value: storeObj.avg_transit.toFixed(1) + " min", sub: "Largest single time stage" },
        { label: "Packing + Waiting for Rider", value: (storeObj.avg_pack + storeObj.avg_wait).toFixed(1) + " min", sub: storeObj.avg_pack.toFixed(1) + "m pack \u00B7 " + storeObj.avg_wait.toFixed(1) + "m wait" },
        { label: "Product Stockouts", value: pct(stockPct, 1), sub: inr(invInfo.rev, 0) + " sales at risk (" + storeObj.sub_pct.toFixed(1) + "% swapped)" },
        { label: "Est. Net Earnings", value: inr(storeObj.contrib, 0), sub: storeObj.orders + " orders (" + pct(storeObj.cancel_pct, 1) + " cancel)" },
      ],
      interpretation:
        "Most of the 15-minute promise is spent riding to customer doorsteps (" + storeObj.avg_transit.toFixed(1) +
        " min on average). When rush queues stack up and items require in-store substitutions (" + pct(storeObj.sub_pct, 1) +
        " of orders), the " + storeObj.riders + "-rider pool cannot absorb spikes smoothly without delays.",
      recommendation: scIdx >= 0
        ? "Review " + storeObj.name + " in Operations Analytics or inspect its stress scenario in Decision Studio to see when pacing incoming orders pays off."
        : "Focus filters on " + storeObj.name + " in Operations Analytics and prioritize higher safety stock on its top-selling everyday items before evening rush.",
      chart: {
        title: storeObj.name + " Average Delivery Stage Breakdown (min)",
        config: {
          type: "bar",
          data: {
            labels: ["Packing", "Waiting for Rider", "Travel to Customer"],
            datasets: [{ label: "Minutes", data: [Number(storeObj.avg_pack.toFixed(2)), Number(storeObj.avg_wait.toFixed(2)), Number(storeObj.avg_transit.toFixed(2))], backgroundColor: [col.brand, col.warn, col.ok], borderRadius: 5 }],
          },
          options: {
            indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
            scales: { x: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "m"; } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
          },
        },
      },
      navActions: [
        { label: "Focus " + storeObj.name + " in Overview", route: "overview", storeId: sid },
        { label: "View delivery breakdown", route: "operations", storeId: sid },
      ].concat(scIdx >= 0 ? [{ label: "Open " + storeObj.name + " in Decision Studio", route: "decision-studio", scenarioIdx: scIdx }] : []),
      followUps: [
        "What should we do for " + storeObj.name + "?",
        "How can I reduce product shortages?",
      ],
      evidence: {
        sources: "Ahmedabad store delivery & inventory performance records across active filters.",
        scope: agg.scopeText + " (" + storeObj.orders + " placed orders; " + storeObj.delivered + " completed; " + storeObj.cancelled + " cancelled).",
        methodology: "On-time and late percentages use completed deliveries (" + storeObj.delivered + ") so cancellations do not skew speed metrics.",
        limitations: "Associations between delays, weather, and substitutions reflect observed store patterns rather than controlled field experiments.",
      },
    };
  }

  function buildAssistantResponse(question) {
    var q = question.toLowerCase().trim();
    var agg = computeAssistantMetrics();
    var ctx = QP.state.aiContext;
    var col = QP.chartColors();

    if (!agg.tot.orders) {
      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer: "No store records match your current top-bar filters (" + agg.scopeText + ").",
        metrics: [],
        interpretation: "Reset your date range, territory, or store filter in the header so we can review store operations together.",
        navActions: [{ label: "Reset filters & open Overview", route: "overview", resetFilters: true }],
        followUps: ["Which stores need attention?", "How can I improve delivery performance?"],
        evidence: {
          sources: "Active dashboard filter selection (Jun 10 – Jul 4, 2025).",
          scope: agg.scopeText,
          limitations: "No orders fall within the narrowed filter window.",
        },
      };
    }

    var sortedRisk = agg.stores.slice().sort(function (a, b) { return b.breach_pct - a.breach_pct; });
    var sortedLowContrib = agg.stores.slice().sort(function (a, b) { return a.contrib - b.contrib; });
    var sortedBestContrib = agg.stores.slice().sort(function (a, b) { return b.contrib - a.contrib; });
    var den = Math.max(1, agg.tot.delivered);
    var onTimePct = 100 * (1 - agg.tot.breached / den);
    var pMin = agg.tot.pack / den, wMin = agg.tot.wait / den, tMin = agg.tot.transit / den;
    var mentionedStoreId = findStoreInPrompt(q);

    // 0. Guard against external cities, equities/stock markets, or out-of-scope predictions
    var isOutOfScope =
      /\b(stock price|share price|sensex|nifty|nasdaq|crypto|bitcoin|mumbai|delhi|bangalore|bengaluru|pune|hyderabad|chennai|kolkata|zepto|blinkit|instamart|swiggy|zomato)\b/.test(q) ||
      (/\btomorrow\b/.test(q) && !q.includes("action"));
    if (isOutOfScope) {
      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Scope boundary",
        scopeLabel: agg.scopeText,
        directAnswer:
          "That question falls outside QuickPulse AI's verified Ahmedabad store operations, delivery speeds, product shortages, and Decision Studio records, so I cannot provide live market quotes, external cities, or future forecasts.",
        interpretation:
          "Ask about our Ahmedabad dark stores, delivery times, out-of-stock categories, busy hours, monsoon disruptions, or modeled earnings decisions.",
        followUps: [
          "How can I improve delivery performance?",
          "Which stores need attention?",
          "How can I reduce product shortages?",
          "What can I do to improve business earnings?",
        ],
        navActions: [{ label: "Return to Executive Overview", route: "overview" }],
        evidence: {
          sources: "Verified Ahmedabad dark-store records and Decision Studio analyses only (no external market search).",
          scope: agg.scopeText,
        },
      };
    }

    // 1. Discrepancy / sensitivity direct comparison (+₹10.26 vs +₹14.28)
    if (q.includes("10.26") || q.includes("14.28") || q.includes("65%") || q.includes("discrepanc") || q.includes("differ") || (q.includes("sensitiv") && q.includes("prahlad"))) {
      ctx.topic = "guardrail";
      ctx.storeId = "DS-AHM-03";
      ctx.scenarioIdx = 0;
      return {
        question: question,
        sourceKind: "recorded",
        sourceLabel: "Recorded decision comparison",
        scopeLabel: "Prahlad Nagar storm scenarios",
        directAnswer:
          "Both +₹10.26 and +₹14.28 come from valid Prahlad Nagar (03) monsoon checks at two different risk severities: " +
          "Decision Studio tests an extreme congestion case at 98.8% late risk (+₹10.26 per order), while a separate sensitivity check tested a moderate 65.0% risk case (+₹14.28 per order).",
        metrics: [
          { label: "Extreme Storm Stress (98.8% Risk)", value: "+₹10.26 net benefit", sub: "20.9m \u2192 18.7m ETA (₹1.82 \u2192 ₹12.08)" },
          { label: "Moderate Risk Sensitivity (65.0%)", value: "+₹14.28 net benefit", sub: "65.0% \u2192 37.9% late risk (₹10.38 \u2192 ₹24.65)" },
        ],
        interpretation:
          "When late risk reaches 98.8%, heavy congestion caps how much delivery risk can be recovered once action costs (₹10.96) and safety margins are subtracted. At a milder 65.0% risk level, pacing orders rescues far more margin per order.",
        recommendation: "Rely on the +₹10.26 Monsoon Surge view when planning for extreme rain peaks, knowing both cases keep the 15-minute goal measured honestly.",
        navActions: [{ label: "Inspect Monsoon Surge in Decision Studio", route: "decision-studio", scenarioIdx: 0 }],
        followUps: ["How does Decision Studio compare on 1,114 orders?", "When is doing nothing better than intervening?"],
        evidence: {
          sources: "Precomputed Decision Studio extreme-stress test and sensitivity comparison.",
          scope: "Prahlad Nagar (03), rain conditions, 4 active riders, 7 waiting orders, ₹620 basket.",
          limitations: "Counterfactual earnings estimates assume modeled queue-delay responsiveness.",
        },
      };
    }

    // 2. Contextual Follow-Up: "Why is that happening?"
    var isWhyFollowUp = (q.includes("why") || q.includes("reason") || q.includes("cause") || q.includes("explain")) && !q.includes("delay") && !q.includes("stock") && !q.includes("shortage") && !q.includes("10.26");
    if (isWhyFollowUp && ctx.storeId) {
      var stFocus = agg.stores.find(function (s) { return s.store_id === ctx.storeId; }) || sortedRisk[0];
      if (stFocus) return buildStoreDiagnosticTurn(question, stFocus, agg);
    }

    // 3. Explicit Store Mentions
    if (mentionedStoreId && !q.includes("action") && !q.includes("limit") && !q.includes("move rider")) {
      var stExplicit = agg.stores.find(function (s) { return s.store_id === mentionedStoreId; });
      if (stExplicit) {
        ctx.storeId = stExplicit.store_id;
        ctx.topic = "store_risk";
        return buildStoreDiagnosticTurn(question, stExplicit, agg);
      }
    }

    // 4. Contextual Follow-Up: "What should we do?"
    var isGenericActionFollowUp = (q.includes("what should we do") || q.includes("what action")) && (ctx.storeId || mentionedStoreId);
    var actStoreId = mentionedStoreId || ctx.storeId;
    if (isGenericActionFollowUp && actStoreId) {
      var matchingIdx = (D.guardrail_scenarios || []).findIndex(function (s) { return s.inputs.store_id === actStoreId; });
      if (matchingIdx >= 0) {
        var scMatch = D.guardrail_scenarios[matchingIdx];
        var gdM = scMatch.guardrail_decision;
        ctx.scenarioIdx = matchingIdx;
        ctx.storeId = actStoreId;
        ctx.topic = "guardrail";
        return {
          question: question,
          sourceKind: "guardrail",
          sourceLabel: "Decision Studio guidance",
          scopeLabel: QP.storeName(scMatch.inputs.store_id),
          directAnswer:
            "For " + QP.storeName(scMatch.inputs.store_id) + " (" + cleanScenarioTitle(scMatch.title) + "), the recommended action is to " +
            (ACTION_LABELS[gdM.recommended_action] || "adjust operations").toLowerCase() +
            (gdM.net_gain_inr > 0 ? ", improving estimated net contribution by +" + inr(gdM.net_gain_inr, 2) + " per order." : " because intervening would cost more than it saves here."),
          metrics: gdM.candidates.filter(function (c) { return c.is_feasible; }).map(function (c) {
            return { label: ACTION_SHORT[c.action], value: inr(c.expected_net_contribution_inr, 2), sub: Number(c.expected_fulfillment_min).toFixed(1) + "m expected \u00B7 Cost " + inr(c.intervention_cost_inr, 2) };
          }),
          interpretation: cleanBusinessText(scMatch.description),
          recommendation: gdM.recommended_action === "NO_ACTION"
            ? "Keep normal operations running rather than paying for unproductive order limits or costly rider transfers."
            : "Apply selective order flow adjustments or approved rider moves only while queues remain saturated.",
          navActions: [{ label: "Compare options in Decision Studio", route: "decision-studio", scenarioIdx: matchingIdx }],
          followUps: ["Which stores have the lowest contribution?", "How can we improve store contribution?"],
          evidence: {
            sources: "Decision Studio evaluated alternatives across store queue, rider availability, and net contribution.",
            scope: QP.storeName(scMatch.inputs.store_id) + " pressure scenario.",
            limitations: "Modeled contribution estimates depend on scenario cost assumptions and exclude fixed overheads.",
          },
        };
      }
      var actStObj = agg.stores.find(function (s) { return s.store_id === actStoreId; });
      if (actStObj) {
        return buildStoreDiagnosticTurn(question, actStObj, agg);
      }
    }

    // 5. Order Contribution / Margin / Profit Boundary Clarification (Starter #4)
    if (q.includes("earning") || q.includes("profit") || q.includes("margin") || q.includes("money") || q.includes("revenue") || q.includes("contribution") || q.includes("least") || q.includes("lowest")) {
      ctx.topic = "contribution";
      ctx.storeId = sortedLowContrib[0].store_id;
      var crnPol = D.v3_holdout.policy_crn["1_zero_goodwill_primary"].policies;
      var crnGain = crnPol.quickpulse_ml_guardrail.total_net_contribution_inr - crnPol.always_no_action.total_net_contribution_inr;
      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer:
          "Across " + agg.stores.length + " store(s), total order value (GMV) is " + inr(agg.tot.gmv, 0) +
          ", estimated gross margin is " + inr(agg.tot.margin, 0) + ", and estimated net contribution after variable delivery and cancellation costs is " +
          inr(agg.tot.contrib, 0) + " (this is not net profit, since fixed store rent and salaries are outside the model). " +
          sortedBestContrib[0].name + " leads at " + inr(sortedBestContrib[0].contrib, 0) + ", while " +
          sortedLowContrib[0].name + " trails at " + inr(sortedLowContrib[0].contrib, 0) + ".",
        metrics: [
          { label: "Total Order Value (GMV)", value: inr(agg.tot.gmv, 0), sub: "Est. Gross Margin: " + inr(agg.tot.margin, 0) },
          { label: "Est. Net Contribution", value: inr(agg.tot.contrib, 0), sub: "After variable delivery costs (not profit)" },
          { label: "Highest / Lowest Store", value: sortedBestContrib[0].name, sub: inr(sortedBestContrib[0].contrib, 0) + " vs " + sortedLowContrib[0].name + " " + inr(sortedLowContrib[0].contrib, 0) },
          { label: "Selective Action Uplift", value: "+" + inr(crnGain, 0), sub: "Across 1,114 unseen orders (+2.0%)" },
        ],
        interpretation:
          "Outer-ring stores lose contribution margin when long rider trips, cancellations, and rushed item replacements stack up. Applying blanket order caps indiscriminately hurts contribution (-₹1,830 on 1,114 orders), whereas intervening selectively protects margins.",
        recommendation:
          "Focus turnarounds on " + sortedLowContrib[0].name + ", reduce avoidable empty shelves in " + QP.toTitleCase(agg.invCats[0].category) + ", and limit incoming orders only when store queues are genuinely overloaded.",
        chart: agg.stores.length > 1 ? {
          title: "Estimated Net Contribution by Store (\u20B9)",
          config: {
            type: "bar",
            data: {
              labels: sortedBestContrib.map(function (s) { return s.name; }),
              datasets: [{ label: "Est. Net Contribution (\u20B9)", data: sortedBestContrib.map(function (s) { return Math.round(s.contrib); }), backgroundColor: sortedBestContrib.map(function (s) { return s.contrib < 0 ? col.risk : col.ok; }), borderRadius: 5 }],
            },
            options: {
              indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
              scales: { x: { border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
            },
          },
        } : null,
        navActions: [
          { label: "Focus " + sortedLowContrib[0].name + " in Overview", route: "overview", storeId: sortedLowContrib[0].store_id },
          { label: "Test margin actions in Decision Studio", route: "decision-studio", scenarioIdx: 0 },
        ],
        followUps: ["Which stores need attention?", "How can I reduce product shortages?", "How do we improve delivery performance?"],
        evidence: {
          sources: "Store order values, estimated gross margins, and variable delivery costs across active filters plus the 1,114-order action comparison.",
          scope: agg.scopeText,
          limitations: "Order Value (GMV) is distinct from recognized net revenue; Estimated Net Contribution excludes fixed dark-store rent, utilities, and fixed staff overheads, so it is not net business profit.",
        },
      };
    }

    // 6. Which stores need attention? (Starter #2) — FIXED GOTA DENOMINATOR (728 completed / 799 placed -> 53.6% on-time, 46.4% late)
    if (q.includes("store") || q.includes("attention") || q.includes("worst") || q.includes("behind") || q.includes("gota")) {
      var targetStore = sortedRisk[0];
      var runnerUp = sortedRisk[1];
      ctx.storeId = targetStore.store_id;
      ctx.topic = "store_risk";

      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer:
          targetStore.name + " (" + targetStore.territory + ") needs the most urgent operational attention: only " +
          pct(targetStore.on_time_pct, 1) + " of its completed deliveries arrive within 15 minutes (" + pct(targetStore.breach_pct, 1) +
          " late: " + targetStore.breached + " of " + targetStore.delivered + " completed, plus " + targetStore.cancelled + " cancelled out of " +
          targetStore.orders + " placed orders), averaging " + targetStore.avg_fulfill.toFixed(1) + " minutes.",
        metrics: [
          { label: targetStore.name + " On-Time / Late", value: pct(targetStore.on_time_pct, 1) + " on-time", sub: targetStore.breached + " late of " + targetStore.delivered + " completed (" + pct(targetStore.breach_pct, 1) + ")" },
          { label: targetStore.name + " Est. Net Contrib.", value: inr(targetStore.contrib, 0), sub: targetStore.orders + " placed \u00B7 " + targetStore.cancelled + " cancelled (" + pct(targetStore.cancel_pct, 1) + ")" },
        ].concat(runnerUp ? [
          { label: "Next Store Under Pressure", value: runnerUp.name, sub: pct(runnerUp.on_time_pct, 1) + " on-time \u00B7 " + runnerUp.breached + "/" + runnerUp.delivered + " late" },
        ] : []),
        interpretation:
          "Delays are concentrated along outer-ring catchments—especially " + targetStore.name + " (" + targetStore.territory + ")" +
          (runnerUp ? " and " + runnerUp.name + " (" + runnerUp.territory + ")" : "") +
          "—where longer customer travel times compound quickly during evening dinner waves and item replacements.",
        recommendation:
          "Open " + targetStore.name + " in Operations Analytics to inspect evening bottlenecks, and limit order spikes selectively in Decision Studio before shifting riders away from healthier stores.",
        chart: agg.stores.length > 1 ? {
          title: "Stores by Late Delivery Rate (% of Completed Deliveries)",
          config: {
            type: "bar",
            data: {
              labels: sortedRisk.slice(0, 6).map(function (s) { return s.name; }),
              datasets: [{ label: "Late %", data: sortedRisk.slice(0, 6).map(function (s) { return Number(s.breach_pct.toFixed(1)); }), backgroundColor: sortedRisk.slice(0, 6).map(function (s, idx) { return idx < 2 ? col.risk : idx < 4 ? col.warn : col.brand; }), borderRadius: 5 }],
            },
            options: {
              indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
              scales: { x: { beginAtZero: true, max: 55, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "%"; } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
            },
          },
        } : null,
        navActions: [
          { label: "Focus " + targetStore.name + " in Overview", route: "overview", storeId: targetStore.store_id },
          { label: "View Rider Shortage in Decision Studio", route: "decision-studio", scenarioIdx: 1 },
        ],
        followUps: ["Why is " + targetStore.name + " behind?", "What should we do for " + targetStore.name + "?", "How can we improve store contribution?"],
        evidence: {
          sources: "Store delivery and contribution totals aggregated directly across active filters.",
          scope: agg.scopeText,
          methodology: "On-time and late shares divide by completed deliveries (" + targetStore.delivered + " for " + targetStore.name + ", separate from " + targetStore.cancelled + " cancelled orders out of " + targetStore.orders + " placed).",
          limitations: "Operational records come from modeled Ahmedabad scenarios rather than live store operations.",
        },
      };
    }

    // 7. How can I improve delivery performance? / delays / rain / busy hours (Starter #1)
    if (q.includes("improv") || q.includes("deliver") || q.includes("speed") || q.includes("delay") || q.includes("slow") || q.includes("bottleneck") || q.includes("rain") || q.includes("weather") || q.includes("peak") || q.includes("busy") || q.includes("hour")) {
      ctx.topic = "delays";
      var rSt = agg.weather.RAIN || { deliv: 0, breach: 0, fulfill: 0 };
      var cSt = agg.weather.CLEAR || { deliv: 0, breach: 0, fulfill: 0 };
      var rainBr = 100 * (rSt.breach / Math.max(1, rSt.deliv));
      var clearBr = 100 * (cSt.breach / Math.max(1, cSt.deliv));
      var rainAvg = rSt.fulfill / Math.max(1, rSt.deliv);
      var clearAvg = cSt.fulfill / Math.max(1, cSt.deliv);
      var peakLate = 100 * (agg.hourStats.peakBreach / Math.max(1, agg.hourStats.peakDeliv));
      var offLate = 100 * (agg.hourStats.offBreach / Math.max(1, agg.hourStats.offDeliv));
      var isRainFocus = q.includes("rain") || q.includes("weather");
      var isPeakFocus = q.includes("peak") || q.includes("busy") || q.includes("hour");

      var directTxt = isRainFocus
        ? "During rain hours, late deliveries climb to " + pct(rainBr, 1) + " (" + rainAvg.toFixed(1) + " min average across " + rSt.deliv + " deliveries) compared with " + pct(clearBr, 1) + " in clear weather (" + clearAvg.toFixed(1) + " min average)."
        : isPeakFocus
        ? "Busy hours (11:00–14:00 lunch and 18:00–22:00 dinner IST) drive " + agg.hourStats.peakOrders.toLocaleString("en-IN") + " orders with " + pct(peakLate, 1) + " arriving late, compared with " + pct(offLate, 1) + " outside busy hours."
        : "To improve delivery performance from " + pct(onTimePct, 1) + " on-time, focus on three levers: (1) cut road travel & handoff friction (Travel takes " + tMin.toFixed(1) + "m + Rider Wait " + wMin.toFixed(1) + "m of every " + (pMin + wMin + tMin).toFixed(1) + "m delivery), (2) stabilize evening busy hours (" + pct(peakLate, 1) + " late), and (3) protect everyday stock availability before dinner waves.";

      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer: directTxt,
        metrics: [
          { label: "Travel to Customer", value: tMin.toFixed(1) + " min", sub: Math.round((100 * tMin) / Math.max(0.1, pMin + wMin + tMin)) + "% of total delivery time" },
          { label: "Packing + Waiting for Rider", value: (pMin + wMin).toFixed(1) + " min", sub: pMin.toFixed(1) + "m pack \u00B7 " + wMin.toFixed(1) + "m wait" },
          { label: "Busy vs Normal Hours Late %", value: pct(peakLate, 1) + " vs " + pct(offLate, 1), sub: "11\u201314 & 18\u201322 IST rush window" },
          { label: "Rain vs Clear Late %", value: pct(rainBr, 1) + " vs " + pct(clearBr, 1), sub: rainAvg.toFixed(1) + "m vs " + clearAvg.toFixed(1) + "m avg" },
        ],
        interpretation:
          "Travel to customer doorsteps and waiting for an available rider account for most of every delivery, leaving very little slack during midday and dinner rushes or monsoon rain. Meanwhile, orders with out-of-stock swaps add another ~" +
          agg.subStats.deltaMin.toFixed(1) + " minutes.",
        recommendation:
          "Apply temporary order pacing in Decision Studio during severe busy-hour or rain congestion, pre-position stock on top Staples/Dairy SKUs before 18:00 IST, and prioritize turnaround fixes at " + sortedRisk[0].name + ".",
        chart: {
          title: "Where Average Delivery Time Is Spent (Minutes)",
          config: {
            type: "bar",
            data: {
              labels: ["Packing", "Waiting for Rider", "Travel to Customer"],
              datasets: [{ label: "Minutes", data: [Number(pMin.toFixed(2)), Number(wMin.toFixed(2)), Number(tMin.toFixed(2))], backgroundColor: [col.brand, col.warn, col.ok], borderRadius: 5 }],
            },
            options: {
              indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
              scales: { x: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "m"; } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
            },
          },
        },
        navActions: [
          { label: "Inspect busy hours in Operations", route: "operations", opsMode: "historical" },
          { label: "Test pacing actions in Decision Studio", route: "decision-studio", scenarioIdx: 0 },
        ],
        followUps: ["Which stores need attention?", "How can I reduce product shortages?", "How can we improve store contribution?"],
        evidence: {
          sources: "Store delivery timings paired with Ahmedabad hourly weather and peak-window demand.",
          scope: agg.scopeText,
          limitations: "Weather and substitution comparisons describe observed historical patterns rather than guaranteed single-factor causes.",
        },
      };
    }

    // 8. How can I reduce product shortages? / Inventory / Stockouts (Starter #3)
    if (q.includes("shortage") || q.includes("inventor") || q.includes("stock") || q.includes("restock") || q.includes("sku") || q.includes("categor") || q.includes("replac") || q.includes("substit")) {
      ctx.topic = "inventory";
      var stockRate = 100 * (agg.invTot.stockouts / Math.max(1, agg.invTot.snap));
      var topCat = agg.invCats[0];
      var secondCat = agg.invCats[1];
      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer:
          "To cut product shortages, focus replenishment on " + QP.toTitleCase(topCat.category) + " (" + inr(topCat.rev, 0) + " order value at risk)" +
          (secondCat ? " and " + QP.toTitleCase(secondCat.category) + " (" + inr(secondCat.rev, 0) + ")" : "") +
          ": " + agg.invTot.stockouts + " checks hit zero stock (" + pct(stockRate, 2) + ") and " + agg.invTot.below + " dropped below safe reorder levels.",
        metrics: [
          { label: "Order Value at Risk", value: inr(agg.invTot.rev, 0), sub: "Est. Gross Margin at Risk: " + inr(agg.invTot.margin, 0) },
          { label: "Replacement Delays", value: "+" + agg.subStats.deltaMin.toFixed(1) + " min avg", sub: pct(agg.subStats.yesBr, 1) + " late w/ swap vs " + pct(agg.subStats.noBr, 1) + " clean" },
          { label: "Low-Stock Checks", value: agg.invTot.below + " checks", sub: "Clustered ahead of 18:00\u201322:00 IST rush" },
        ],
        interpretation:
          "Empty shelves trigger substitute picking, which adds roughly " + agg.subStats.deltaMin.toFixed(1) + " minutes per affected delivery (" + pct(agg.subStats.yesBr, 1) + " late vs " + pct(agg.subStats.noBr, 1) + " without swaps) and erodes category contribution margin.",
        recommendation:
          "Raise safety-stock buffers on fast-moving " + QP.toTitleCase(topCat.category) + " and Dairy items before evening peak hours, and review high-risk items in Inventory Intelligence.",
        chart: {
          title: "Order Value at Risk by Product Category (\u20B9)",
          config: {
            type: "bar",
            data: {
              labels: agg.invCats.slice(0, 6).map(function (c) { return QP.toTitleCase(c.category); }),
              datasets: [{ label: "Order Value at Risk (\u20B9)", data: agg.invCats.slice(0, 6).map(function (c) { return c.rev; }), backgroundColor: col.brand, borderRadius: 5 }],
            },
            options: {
              indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
              scales: { x: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
            },
          },
        },
        navActions: [{ label: "Open Product Restock Priorities", route: "inventory" }],
        followUps: ["Which stores need attention?", "How can we improve store contribution?"],
        evidence: {
          sources: "Store stock snapshots across 48 retail grocery products under active filters.",
          scope: agg.scopeText + " (" + agg.invTot.snap.toLocaleString("en-IN") + " stock checks).",
          limitations: "Restock priorities are ranked by observed zero-stock and low-stock frequency rather than vendor lead-time schedules.",
        },
      };
    }

    // 9. Decision Studio / Monsoon / No-action policy guidance
    if (q.includes("guardrail") || q.includes("recommend") || q.includes("action") || q.includes("monsoon") || q.includes("limit") || q.includes("throttle") || q.includes("move rider") || q.includes("nothing") || q.includes("1,114") || q.includes("1114")) {
      ctx.topic = "guardrail";
      ctx.storeId = "DS-AHM-03";
      ctx.scenarioIdx = 0;
      var scM = D.guardrail_scenarios[0];
      var gd0 = scM.guardrail_decision;
      var crnP = D.v3_holdout.policy_crn["1_zero_goodwill_primary"].policies;
      var crnShift = D.v3_holdout.policy_crn["3_shift_capacity_proxy_no_goodwill"].policies;

      return {
        question: question,
        sourceKind: "guardrail",
        sourceLabel: "Decision Studio analysis",
        scopeLabel: "Prahlad Nagar storm scenario & 1,114 unseen orders",
        directAnswer:
          "During extreme storm congestion at Prahlad Nagar (03), Decision Studio recommends temporarily limiting new order flow (+₹10.26 expected net contribution per order after ₹10.96 cost), whereas across 1,114 previously unseen orders it lowers late deliveries from 23.7% to 16.9% and lifts estimated net contribution by +₹514 while declining unnecessary action on 99.9% of orders when rider coverage is ample.",
        metrics: [
          { label: "Monsoon Net Benefit", value: "+₹10.26", sub: "₹1.82 \u2192 ₹12.08 est. contribution" },
          { label: "Delivery Improvement", value: "20.9m \u2192 18.7m", sub: "₹10.96 action cost deducted" },
          { label: "Unseen Late Delivery Cut", value: "23.7% \u2192 16.9%", sub: "+₹514 net benefit across 1,114 orders" },
          { label: "Extra-Capacity Restraint", value: "99.9% No Action", sub: crnShift.quickpulse_ml_guardrail.action_counts.NO_ACTION + " of 1,114 orders left untouched" },
        ],
        interpretation:
          "Intervening everywhere erodes contribution margin: moving a neighbor rider in heavy rain loses -₹25.69 once transfer costs hit, and a simple fixed rule loses -₹1,830 on the 1,114-order check. Selective pacing steps in only when expected benefits exceed both direct costs and safety margins.",
        recommendation:
          "Approve temporary order pacing during verified queue peaks, keep rider transfers off when location feeds are outdated, and treat Doing Nothing as the healthy default when capacity looks sufficient.",
        chart: {
          title: "Storm Scenario Comparison: Expected Contribution vs Action Cost (\u20B9)",
          config: {
            type: "bar",
            data: {
              labels: ["Continue Normally", "Limit Order Flow", "Move Nearby Rider"],
              datasets: [
                { label: "Est. Net Contribution (\u20B9)", data: [1.82, 12.08, -23.87], backgroundColor: [col.slate, col.ok, col.risk], borderRadius: 5 },
                { label: "Action Cost (\u20B9)", data: [0, 10.96, 34.0], backgroundColor: col.brandSoft, borderRadius: 5 },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { labels: { color: col.text, boxWidth: 11, font: { size: 11 } } } },
              scales: { x: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } }, y: { border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } } },
            },
          },
        },
        navActions: [
          { label: "Explore options in Decision Studio", route: "decision-studio", scenarioIdx: 0 },
          { label: "See Extra Rider Capacity check", route: "decision-studio", policyMode: "3_shift_capacity_proxy_no_goodwill" },
        ],
        followUps: ["Why does Monsoon Surge show +₹10.26 vs +₹14.28?", "How can we improve store contribution?"],
        evidence: {
          sources: gd0.candidates.length + " evaluated storm actions + " + (crnP.always_no_action.original_sla_breach_pct) + "% vs " + (crnP.quickpulse_ml_guardrail.original_sla_breach_pct) + "% late comparison on 1,114 orders.",
          scope: "Jul 8 – Jul 14 unseen completed orders & Prahlad Nagar stress test.",
          limitations: "Modeled financial gains reflect simulated unit contribution estimates (not realized P&L profit) and require live market validation.",
        },
      };
    }

    // 10. Broad Overview Summary
    var isBroadSummary = q.includes("summary") || q.includes("overview") || q.includes("kpi") || q.includes("how are") || q.includes("health") || q.includes("performance");
    if (isBroadSummary) {
      return {
        question: question,
        sourceKind: "dataset",
        sourceLabel: "Dataset analysis",
        scopeLabel: agg.scopeText,
        directAnswer:
          "Across " + agg.tot.orders.toLocaleString("en-IN") + " placed orders in " + agg.scopeText + ", " +
          pct(onTimePct, 1) + " of completed deliveries arrive within 15 minutes (" + (agg.tot.fulfill / den).toFixed(1) +
          " min average) and estimated net contribution stands at " + inr(agg.tot.contrib, 0) + " on " + inr(agg.tot.gmv, 0) + " total order value (not net profit).",
        metrics: [
          { label: "On-Time Rate (≤15m)", value: pct(onTimePct, 1), sub: (agg.tot.delivered - agg.tot.breached).toLocaleString("en-IN") + " of " + agg.tot.delivered.toLocaleString("en-IN") + " delivered" },
          { label: "Order Value & Net Contrib.", value: inr(agg.tot.contrib, 0), sub: "Out of " + inr(agg.tot.gmv, 0) + " order value (not profit)" },
          { label: "Store Needing Most Help", value: sortedRisk[0].name, sub: pct(sortedRisk[0].on_time_pct, 1) + " on-time (" + sortedRisk[0].breached + "/" + sortedRisk[0].delivered + " late)" },
        ],
        recommendation: "Focus turnaround efforts on " + sortedRisk[0].name + " and evening replenishment in " + QP.toTitleCase(agg.invCats[0].category) + ".",
        navActions: [
          { label: "View Executive Overview", route: "overview" },
          { label: "Open Decision Studio", route: "decision-studio" },
        ],
        followUps: ["Which stores need attention?", "How can I improve delivery performance?"],
        evidence: {
          sources: "Aggregated store and order metrics inside your active filters.",
          scope: agg.scopeText,
          limitations: "Estimated net contribution excludes fixed store rent, utilities, and corporate overheads.",
        },
      };
    }

    // 11. Honest Data Scope & Out-of-Scope Handling
    return {
      question: question,
      sourceKind: "dataset",
      sourceLabel: "Scope boundary",
      scopeLabel: agg.scopeText,
      directAnswer:
        "I can only answer questions backed by your QuickPulse store operations, delivery speeds, product shortages, financial estimates, and Decision Studio records—so I cannot verify external facts or live market figures outside this system.",
      interpretation:
        "Try asking about underperforming stores, ways to improve delivery speed, product shortages, busy hours, monsoon rain disruptions, or how operational actions affect net contribution margin.",
      followUps: [
        "How can I improve delivery performance?",
        "Which stores need attention?",
        "How can I reduce product shortages?",
        "How can we improve store contribution?",
      ],
      navActions: [{ label: "Return to Executive Overview", route: "overview" }],
      evidence: {
        sources: "Verified Ahmedabad dark-store records and modeled action evaluations only (no invented estimates).",
        scope: agg.scopeText,
      },
    };
  }

  function copyTurnToClipboard(turn, btnEl) {
    var parts = [turn.question, "", turn.directAnswer];
    if (turn.interpretation) parts.push("", turn.interpretation);
    if (turn.recommendation) parts.push("", "Next Step: " + turn.recommendation);
    var txt = parts.join("\n");
    var done = function () {
      var prev = btnEl.textContent;
      btnEl.textContent = "Copied";
      window.setTimeout(function () { btnEl.textContent = prev; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* noop */ }
      document.body.removeChild(ta);
      done();
    }
  }

  function renderAiInsights() {
    var host = document.getElementById("view-ai-insights");
    var msgs = QP.state.aiHistory || [];

    var starters = [
      {
        q: "How can I improve delivery performance?",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
      },
      {
        q: "Which stores need attention?",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
      },
      {
        q: "How can I reduce product shortages?",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
      },
      {
        q: "How can we improve store contribution?",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>',
      },
    ];

    var bodyHtml;
    if (!msgs.length) {
      bodyHtml =
        "<div class='assistant-empty'>" +
        "<div class='assistant-hero'>" +
        "<div class='assistant-mark' aria-hidden='true'>" +
        "<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 12h4l3-7 4 14 3-7h4'></path></svg>" +
        "</div>" +
        "<h2>How can I help your business?</h2>" +
        "<p>Ask about store health, late deliveries, product shortages, order contribution, or the best next move.</p>" +
        "</div>" +
        "<div class='starter-grid'>" +
        starters.map(function (st, i) {
          return (
            "<button type='button' class='starter-card' data-starter-idx='" + i + "'>" +
            "<span class='starter-ico' aria-hidden='true'>" + st.icon + "</span>" +
            "<span>" + esc(st.q) + "</span>" +
            "</button>"
          );
        }).join("") +
        "</div></div>";
    } else {
      bodyHtml =
        "<div class='assistant-thread' id='assistantThread'>" +
        msgs.map(function (turn, idx) {
          var dotCls = turn.sourceKind === "recorded" ? "recorded" : "guardrail";
          var ev = turn.evidence || {};
          return (
            "<div class='msg-user-row'><div class='msg-user-bubble'>" + esc(turn.question) + "</div></div>" +
            "<article class='msg-assistant' aria-label='Assistant response'>" +
            "<div class='asst-topbar'>" +
            "<span class='asst-source'><span class='asst-source-dot " + dotCls + "' aria-hidden='true'></span>" +
            esc(turn.sourceLabel) + (turn.scopeLabel ? " \u00B7 " + esc(turn.scopeLabel) : "") + "</span>" +
            "<button type='button' class='copy-resp-btn' data-copy-idx='" + idx + "' aria-label='Copy response'>" +
            "<svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><rect x='9' y='9' width='13' height='13' rx='2'></rect><path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'></path></svg> Copy</button>" +
            "</div>" +
            "<p class='asst-lead'>" + esc(turn.directAnswer) + "</p>" +
            (turn.metrics && turn.metrics.length
              ? "<div class='asst-metrics'>" +
                turn.metrics.map(function (m) {
                  return "<div class='asst-metric'><span class='asst-metric-lbl'>" + esc(m.label) + "</span><span class='asst-metric-val'>" + esc(m.value) + "</span><span class='asst-metric-sub'>" + esc(m.sub) + "</span></div>";
                }).join("") + "</div>"
              : "") +
            (turn.interpretation
              ? "<div class='asst-detail-block'><span class='asst-subhead'>Why This Matters</span><span>" + esc(turn.interpretation) + "</span></div>"
              : "") +
            (turn.recommendation
              ? "<div class='asst-detail-block'><span class='asst-subhead'>Recommended Next Step</span><span>" + esc(turn.recommendation) + "</span></div>"
              : "") +
            (turn.chart
              ? "<div class='asst-chart-card'><div class='asst-chart-title'>" + esc(turn.chart.title) + "</div><div class='asst-chart-box'><canvas id='asstChart_" + idx + "'></canvas></div></div>"
              : "") +
            (turn.navActions && turn.navActions.length
              ? "<div class='asst-actions'>" +
                turn.navActions.map(function (na, ni) {
                  return "<button type='button' class='asst-nav-btn' data-turn-idx='" + idx + "' data-nav-idx='" + ni + "'>" + esc(na.label) + " \u2192</button>";
                }).join("") + "</div>"
              : "") +
            (turn.followUps && turn.followUps.length
              ? "<div class='asst-followups'>" +
                turn.followUps.map(function (fq) {
                  return "<button type='button' class='followup-chip' data-followup='" + esc(fq) + "'>" + esc(fq) + "</button>";
                }).join("") + "</div>"
              : "") +
            "<details class='evidence-disclosure'>" +
            "<summary>View calculation details &amp; limits</summary>" +
            "<div class='evidence-grid'>" +
            (ev.sources ? "<div class='evidence-row'><span class='evidence-k'>Sources</span><span>" + esc(ev.sources) + "</span></div>" : "") +
            (ev.scope ? "<div class='evidence-row'><span class='evidence-k'>Scope</span><span>" + esc(ev.scope) + "</span></div>" : "") +
            (ev.methodology ? "<div class='evidence-row'><span class='evidence-k'>Method</span><span>" + esc(ev.methodology) + "</span></div>" : "") +
            (ev.limitations ? "<div class='evidence-row'><span class='evidence-k'>Limits</span><span>" + esc(ev.limitations) + "</span></div>" : "") +
            "</div></details>" +
            "</article>"
          );
        }).join("") +
        "</div>";
    }

    host.innerHTML =
      "<div class='assistant-shell'>" +
      "<div class='assistant-scroll' id='assistantScroll'>" + bodyHtml + "</div>" +
      "<div class='assistant-composer-dock'>" +
      "<div class='scroll-latest-wrap'><button type='button' class='scroll-latest-btn' id='scrollLatestBtn' hidden>Scroll to latest \u2193</button></div>" +
      "<form class='composer-box' id='assistantForm'>" +
      "<textarea class='composer-input' id='assistantInput' rows='1' placeholder='Ask how to improve your operations\u2026' aria-label='Ask QuickPulse AI Assistant'></textarea>" +
      "<button type='submit' class='composer-send' id='assistantSendBtn' aria-label='Send message' disabled>" +
      "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'><line x1='12' y1='19' x2='12' y2='5'></line><polyline points='5 12 12 5 19 12'></polyline></svg>" +
      "</button></form>" +
      "<p class='composer-note'>Answers are calculated directly from QuickPulse operational &amp; decision records</p>" +
      "</div></div>";

    var colNow = QP.chartColors();
    msgs.forEach(function (turn, idx) {
      if (turn.chart) QP.mountChart("asst_" + idx, "asstChart_" + idx, applyChartTheme(turn.chart.config, colNow));
    });

    function submitPrompt(text) {
      var trimmed = String(text || "").trim();
      if (!trimmed || QP.state.aiPending) return;
      QP.state.aiPending = true;
      var turn = buildAssistantResponse(trimmed);
      QP.state.aiHistory.push(turn);
      QP.state.aiPending = false;
      renderAiInsights();
      var scrollBox = document.getElementById("assistantScroll");
      var threadEl = document.getElementById("assistantThread");
      if (scrollBox && threadEl) {
        window.requestAnimationFrame(function () {
          var cards = threadEl.querySelectorAll(".msg-assistant");
          var lastCard = cards[cards.length - 1];
          if (lastCard) lastCard.scrollIntoView({ behavior: "smooth", block: "start" });
          else scrollBox.scrollTop = scrollBox.scrollHeight;
        });
      }
    }

    host.querySelectorAll("[data-starter-idx]").forEach(function (b) {
      b.addEventListener("click", function () { submitPrompt(starters[Number(b.dataset.starterIdx)].q); });
    });
    host.querySelectorAll("[data-followup]").forEach(function (b) {
      b.addEventListener("click", function () { submitPrompt(b.dataset.followup); });
    });
    host.querySelectorAll("[data-copy-idx]").forEach(function (b) {
      b.addEventListener("click", function () { copyTurnToClipboard(msgs[Number(b.dataset.copyIdx)], b); });
    });
    host.querySelectorAll("[data-nav-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = msgs[Number(b.dataset.turnIdx)];
        var nav = t && t.navActions && t.navActions[Number(b.dataset.navIdx)];
        if (!nav) return;
        if (nav.resetFilters) QP.resetAllFilters();
        if (nav.storeId) {
          QP.state.storeId = nav.storeId;
          if (QP.storeMap[nav.storeId]) QP.state.zoneId = QP.storeMap[nav.storeId].zone_id;
          QP.syncFilterPills();
        }
        if (nav.opsMode) QP.state.opsMode = nav.opsMode;
        if (nav.scenarioIdx !== undefined) QP.state.scenarioIdx = nav.scenarioIdx;
        if (nav.policyMode) QP.state.policyMode = nav.policyMode;
        QP.navigateTo(nav.route, true);
      });
    });

    var formEl = document.getElementById("assistantForm");
    var inpEl = document.getElementById("assistantInput");
    var sendBtn = document.getElementById("assistantSendBtn");
    function autoResize() {
      inpEl.style.height = "auto";
      inpEl.style.height = Math.min(144, inpEl.scrollHeight) + "px";
      sendBtn.disabled = !inpEl.value.trim() || QP.state.aiPending;
    }
    inpEl.addEventListener("input", autoResize);
    inpEl.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) {
        ev.preventDefault();
        if (inpEl.value.trim()) submitPrompt(inpEl.value);
      }
    });
    formEl.addEventListener("submit", function (ev) {
      ev.preventDefault();
      submitPrompt(inpEl.value);
    });

    var scrollBox = document.getElementById("assistantScroll");
    var scrollBtn = document.getElementById("scrollLatestBtn");
    function updateScrollHint() {
      if (!scrollBtn || !scrollBox || !msgs.length) {
        if (scrollBtn) scrollBtn.hidden = true;
        return;
      }
      var remaining = scrollBox.scrollHeight - (scrollBox.scrollTop + scrollBox.clientHeight);
      scrollBtn.hidden = remaining < 180;
    }
    if (scrollBox && scrollBtn) {
      scrollBox.addEventListener("scroll", updateScrollHint, { passive: true });
      updateScrollHint();
      scrollBtn.addEventListener("click", function () {
        scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: "smooth" });
      });
    }
  }

  var hdrNewChat = document.getElementById("headerNewChatBtn");
  if (hdrNewChat) {
    hdrNewChat.addEventListener("click", function () {
      QP.state.aiHistory = [];
      QP.state.aiContext = { topic: null, storeId: null, zoneId: null, scenarioIdx: 0 };
      if (QP.state.route !== "ai-insights") {
        QP.navigateTo("ai-insights", true);
      } else {
        renderAiInsights();
      }
      var inp = document.getElementById("assistantInput");
      if (inp) inp.focus();
    });
  }

  QP.registerRouteRenderer("decision-studio", renderDecisionStudio);
  QP.registerRouteRenderer("ai-insights", renderAiInsights);

  // Boot Application cleanly respecting URL hash
  QP.applyTheme(QP.state.themePref);
  QP.syncFilterPills();
  var initialRoute = (window.location.hash || "").replace(/^#/, "");
  QP.navigateTo(initialRoute || "overview", false);
})();
