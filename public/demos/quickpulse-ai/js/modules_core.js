/* global QP */
(function () {
  "use strict";

  var D = QP.D;
  var esc = QP.esc;
  var inr = QP.inr;
  var pct = QP.pct;

  function sortRows(rows, col, dir) {
    var factor = dir === "asc" ? 1 : -1;
    return rows.slice().sort(function (a, b) {
      var av = a[col];
      var bv = b[col];
      if (typeof av === "string") return av.localeCompare(String(bv)) * factor;
      return (Number(av || 0) - Number(bv || 0)) * factor;
    });
  }

  function renderEmptyState(el, msg) {
    el.innerHTML =
      "<div class='empty-state'>" +
      "<h3 style='margin:0 0 6px;font-size:15px;'>No operational records match this selection</h3>" +
      "<p style='margin:0 0 14px;color:var(--text-muted);font-size:13px;'>" + esc(msg) + "</p>" +
      "<button type='button' class='btn-primary' id='emptyResetBtn'>Reset All Filters</button>" +
      "</div>";
    var btn = document.getElementById("emptyResetBtn");
    if (btn) btn.addEventListener("click", QP.resetAllFilters);
  }

  // =========================================================================
  // MODULE 1: EXECUTIVE OVERVIEW
  // =========================================================================
  function renderOverview() {
    var host = document.getElementById("view-overview");
    var rows = QP.getFilteredDailyOrders();
    var wRows = QP.getFilteredDailyWeather();

    if (!rows.length) {
      renderEmptyState(host, "Try widening the date range or resetting territory and store filters.");
      return;
    }

    var tot = {
      orders: 0, delivered: 0, cancelled: 0, breached: 0,
      gmv: 0, gm: 0, rider: 0, contrib: 0,
      packSum: 0, waitSum: 0, transitSum: 0, fulfillSum: 0, subCount: 0,
    };
    var byDate = {};
    var byStore = {};

    rows.forEach(function (r) {
      tot.orders += r.total_orders;
      tot.delivered += r.delivered_orders;
      tot.cancelled += r.cancelled_orders;
      tot.breached += r.sla_breach_count;
      tot.gmv += r.gmv_inr;
      tot.gm += r.gross_margin_inr;
      tot.rider += r.rider_cost_inr;
      tot.contrib += r.net_contribution_inr;
      tot.packSum += r.sum_pack_min;
      tot.waitSum += r.sum_dispatch_min;
      tot.transitSum += r.sum_transit_min;
      tot.fulfillSum += r.sum_fulfill_min;
      tot.subCount += r.stockout_sub_count;

      if (!byDate[r.date_ist]) byDate[r.date_ist] = { orders: 0, delivered: 0, breached: 0 };
      byDate[r.date_ist].orders += r.total_orders;
      byDate[r.date_ist].delivered += r.delivered_orders;
      byDate[r.date_ist].breached += r.sla_breach_count;

      if (!byStore[r.store_id]) {
        byStore[r.store_id] = {
          store_id: r.store_id, zone_id: r.zone_id, name: QP.storeName(r.store_id),
          orders: 0, delivered: 0, cancelled: 0, breached: 0, gmv: 0, gm: 0, contrib: 0, fulfillSum: 0,
        };
      }
      var bs = byStore[r.store_id];
      bs.orders += r.total_orders;
      bs.delivered += r.delivered_orders;
      bs.cancelled += r.cancelled_orders;
      bs.breached += r.sla_breach_count;
      bs.gmv += r.gmv_inr;
      bs.gm += r.gross_margin_inr;
      bs.contrib += r.net_contribution_inr;
      bs.fulfillSum += r.sum_fulfill_min;
    });

    var delivDen = Math.max(1, tot.delivered);
    var onTimeRate = 100 * (1 - tot.breached / delivDen);
    var cancelRate = 100 * (tot.cancelled / Math.max(1, tot.orders));
    var avgFulfill = tot.fulfillSum / delivDen;
    var avgPack = tot.packSum / delivDen;
    var avgWait = tot.waitSum / delivDen;
    var avgTransit = tot.transitSum / delivDen;

    var wMap = {};
    wRows.forEach(function (w) {
      if (!wMap[w.weather]) wMap[w.weather] = { deliv: 0, breach: 0, fulfill: 0 };
      wMap[w.weather].deliv += w.delivered_orders;
      wMap[w.weather].breach += w.sla_breach_count;
      wMap[w.weather].fulfill += w.sum_fulfill_min;
    });

    var dates = Object.keys(byDate).sort();
    var onTimeBadge = onTimeRate >= 68 ? "ok" : onTimeRate >= 58 ? "warn" : "risk";

    var kpis = [
      {
        name: "Total Orders Placed",
        hint: "Placed orders (completed deliveries + cancellations) inside the active filters.",
        val: tot.orders.toLocaleString("en-IN"),
        foot: tot.delivered.toLocaleString("en-IN") + " completed \u00B7 " + tot.cancelled + " cancelled",
      },
      {
        name: "Total Order Value (GMV)",
        hint: "Total value placed in INR before product margins and variable delivery costs (distinct from recognized net revenue).",
        val: inr(tot.gmv, 0),
        foot: "Est. Gross Margin: " + inr(tot.gm, 0),
      },
      {
        name: "Est. Net Contribution",
        hint: "Estimated gross margin minus variable delivery payouts and cancellation costs (excludes fixed store rent and overhead; not net profit).",
        val: inr(tot.contrib, 0),
        foot: "After " + inr(tot.rider, 0) + " payouts (not net profit)",
      },
      {
        name: "On-Time Delivery Rate (\u226415m)",
        hint: "Completed deliveries arriving within 15 minutes divided by all completed deliveries.",
        val: pct(onTimeRate, 1),
        foot: (tot.delivered - tot.breached).toLocaleString("en-IN") + " of " + tot.delivered.toLocaleString("en-IN") + " within 15m",
        pill: { cls: onTimeBadge, text: onTimeBadge === "ok" ? "On Track" : onTimeBadge === "warn" ? "Needs Attention" : "Below Target" },
      },
      {
        name: "Average Delivery Time",
        hint: "Average minutes from order placement to customer doorstep for completed deliveries.",
        val: avgFulfill.toFixed(1) + " min",
        foot: "Packing " + avgPack.toFixed(1) + "m \u00B7 Waiting " + avgWait.toFixed(1) + "m \u00B7 Travel " + avgTransit.toFixed(1) + "m",
      },
      {
        name: "Cancellation Rate",
        hint: "Cancelled orders divided by all placed orders (" + tot.cancelled + " / " + tot.orders + ").",
        val: pct(cancelRate, 2),
        foot: tot.cancelled + " cancelled out of " + tot.orders.toLocaleString("en-IN") + " placed",
      },
    ];

    var totalStage = Math.max(0.1, avgPack + avgWait + avgTransit);
    var pPct = ((avgPack / totalStage) * 100).toFixed(1);
    var wPct = ((avgWait / totalStage) * 100).toFixed(1);
    var tPct = Math.max(0, 100 - Number(pPct) - Number(wPct)).toFixed(1);

    var storeRows = Object.values(byStore).map(function (s) {
      var d = Math.max(1, s.delivered);
      s.on_time_pct = 100 * (1 - s.breached / d);
      s.avg_fulfill = s.fulfillSum / d;
      s.cancel_pct = 100 * (s.cancelled / Math.max(1, s.orders));
      return s;
    });
    var worstBySla = storeRows.slice().sort(function (a, b) { return a.on_time_pct - b.on_time_pct; })[0];
    var sortedStores = sortRows(storeRows, QP.state.storeSortCol, QP.state.storeSortDir);

    var rainStat = wMap.RAIN;
    var clearStat = wMap.CLEAR;
    var alertsHtml = [];
    if (worstBySla) {
      alertsHtml.push(
        "<div class='alert-item " + (worstBySla.on_time_pct < 60 ? "risk" : "warn") + "'>" +
        "<strong>Store Needing Attention: " + esc(worstBySla.name) + " (" + pct(worstBySla.on_time_pct, 1) + " on-time)</strong>" +
        "<span>Averaging " + worstBySla.avg_fulfill.toFixed(1) + " min across " + worstBySla.delivered + " completed deliveries (" + esc(QP.shortTerritoryName(worstBySla.zone_id)) + ").</span></div>"
      );
    }
    if (rainStat && clearStat && rainStat.deliv > 0 && clearStat.deliv > 0) {
      var rainBr = (100 * rainStat.breach) / rainStat.deliv;
      var clearBr = (100 * clearStat.breach) / clearStat.deliv;
      alertsHtml.push(
        "<div class='alert-item warn'>" +
        "<strong>Rain Hours Slow Down Deliveries (" + pct(rainBr, 1) + " late)</strong>" +
        "<span>Rain hours average " + (rainStat.fulfill / rainStat.deliv).toFixed(1) + " min vs " + (clearStat.fulfill / clearStat.deliv).toFixed(1) + " min in clear weather (" + pct(clearBr, 1) + " late).</span></div>"
      );
    }
    var subPct = (100 * tot.subCount) / Math.max(1, tot.orders);
    alertsHtml.push(
      "<div class='alert-item " + (subPct > 25 ? "warn" : "ok") + "'>" +
      "<strong>Product Replacements Affect " + tot.subCount.toLocaleString("en-IN") + " Orders (" + pct(subPct, 1) + ")</strong>" +
      "<span>Orders needing item swaps appear alongside slower handoffs and tighter margins, though not strictly causal.</span></div>"
    );

    var crnBase = D.v3_holdout.policy_crn["1_zero_goodwill_primary"].policies;

    host.innerHTML =
      "<div class='view-toolbar'>" +
      "<span class='view-scope-line'>Showing: " + esc(QP.describeCurrentScope()) + "</span>" +
      "<span class='scope-chip'>Ahmedabad Dark-Store Network</span>" +
      "</div>" +

      "<div class='kpi-grid-3'>" +
      kpis.map(function (k) {
        return (
          "<div class='kpi-card'>" +
          "<div class='kpi-top'><span class='kpi-name'>" + esc(k.name) + "</span>" +
          (k.pill ? "<span class='status-pill " + k.pill.cls + "'>" + esc(k.pill.text) + "</span>" : "<span class='info-hint' title='" + esc(k.hint) + "' aria-label='" + esc(k.hint) + "' tabindex='0'>?</span>") +
          "</div><div class='kpi-val'>" + esc(k.val) + "</div><div class='kpi-foot'>" + esc(k.foot) + "</div></div>"
        );
      }).join("") +
      "</div>" +

      "<div class='grid-7-5'>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Orders by Day</h3><p class='panel-desc'>Daily customer order volume for active filters</p></div></div>" +
      "<div class='chart-box'><canvas id='ovDemandChart' aria-label='Orders by day bar chart'></canvas></div></div>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>On-Time Delivery Trend</h3><p class='panel-desc'>Share of completed deliveries arriving within 15 minutes</p></div></div>" +
      "<div class='chart-box'><canvas id='ovSlaChart' aria-label='Daily on-time rate line chart'></canvas></div></div>" +
      "</div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Where Delivery Time Is Spent &amp; What Needs Attention</h3><p class='panel-desc'>Average fulfillment mix per completed delivery and key operational callouts</p></div></div>" +
      "<div class='stage-bar' role='img' aria-label='Packing, waiting, and travel duration share'>" +
      "<div class='seg-pack' style='width:" + pPct + "%'></div>" +
      "<div class='seg-wait' style='width:" + wPct + "%'></div>" +
      "<div class='seg-transit' style='width:" + tPct + "%'></div></div>" +
      "<div class='stage-legend'>" +
      "<span><span class='swatch' style='background:#3b82f6'></span>Packing " + avgPack.toFixed(1) + "m (" + pPct + "%)</span>" +
      "<span><span class='swatch' style='background:#f59e0b'></span>Waiting for a Rider " + avgWait.toFixed(1) + "m (" + wPct + "%)</span>" +
      "<span><span class='swatch' style='background:#10b981'></span>Travel to Customer " + avgTransit.toFixed(1) + "m (" + tPct + "%)</span>" +
      "</div><div class='alert-stack'>" + alertsHtml.join("") + "</div></div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Store Performance</h3><p class='panel-desc'>Sort by metric or click a store row to focus dashboard filters</p></div></div>" +
      "<div class='store-table-wrap desktop-store-table'><table><thead><tr>" +
      "<th><button type='button' class='sort-th' data-sort='name'>Store</button></th>" +
      "<th>Territory</th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='orders'>Orders</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='on_time_pct'>On-Time</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='avg_fulfill'>Avg Time</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='cancel_pct'>Cancel %</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='gmv'>Order Value</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-sort='contrib'>Est. Net Contrib.</button></th>" +
      "</tr></thead><tbody>" +
      sortedStores.map(function (s) {
        var b = s.on_time_pct >= 66 ? "ok" : s.on_time_pct >= 58 ? "warn" : "risk";
        var activeCls = QP.state.storeId === s.store_id ? " row-active" : "";
        return (
          "<tr class='row-btn" + activeCls + "' data-ov-store='" + esc(s.store_id) + "'>" +
          "<td><strong>" + esc(s.name) + "</strong></td>" +
          "<td>" + esc(QP.shortTerritoryName(s.zone_id)) + "</td>" +
          "<td class='num'>" + s.orders.toLocaleString("en-IN") + "</td>" +
          "<td class='num'><span class='status-pill " + b + "'>" + pct(s.on_time_pct, 1) + "</span></td>" +
          "<td class='num'>" + s.avg_fulfill.toFixed(1) + "m</td>" +
          "<td class='num'>" + pct(s.cancel_pct, 1) + "</td>" +
          "<td class='num'>" + inr(s.gmv, 0) + "</td>" +
          "<td class='num'><strong>" + inr(s.contrib, 0) + "</strong></td>" +
          "</tr>"
        );
      }).join("") +
      "</tbody></table></div>" +
      "<div class='mobile-store-cards'>" +
      sortedStores.map(function (s, idx) {
        var b = s.on_time_pct >= 66 ? "ok" : s.on_time_pct >= 58 ? "warn" : "risk";
        return (
          "<details class='mobile-store-card'" + (idx === 0 ? " open" : "") + ">" +
          "<summary>" +
          "<div class='mobile-store-top'><strong>" + esc(s.name) + "</strong><span style='font-size:11.5px;color:var(--text-muted);'>" + esc(QP.shortTerritoryName(s.zone_id)) + "</span></div>" +
          "<div style='display:flex;align-items:center;gap:8px;'><span class='status-pill " + b + "'>" + pct(s.on_time_pct, 1) + " on-time</span><strong>" + inr(s.contrib, 0) + "</strong></div>" +
          "</summary>" +
          "<div class='mobile-store-meta'>" +
          "<div class='mobile-store-stat'><span>Orders / Delivered</span><strong>" + s.orders + " / " + s.delivered + "</strong></div>" +
          "<div class='mobile-store-stat'><span>Avg Delivery Time</span><strong>" + s.avg_fulfill.toFixed(1) + " min</strong></div>" +
          "<div class='mobile-store-stat'><span>Order Value</span><strong>" + inr(s.gmv, 0) + "</strong></div>" +
          "<div class='mobile-store-stat'><span>Cancellation Rate</span><strong>" + pct(s.cancel_pct, 1) + "</strong></div>" +
          "</div>" +
          "<div style='margin-top:10px;'><button type='button' class='btn-ghost' data-ov-store='" + esc(s.store_id) + "'>" + (QP.state.storeId === s.store_id ? "Show All Stores" : "Focus This Store") + "</button></div>" +
          "</details>"
        );
      }).join("") +
      "</div></div>" +

      "<div class='panel' style='border-left:3px solid var(--brand);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;'>" +
      "<div><span class='status-pill info'>Modeled Decision Impact \u00B7 1,114 Completed Orders</span>" +
      "<h3 class='panel-title' style='margin-top:8px;'>Actionable Improvements Protecting Order Margin</h3>" +
      "<p class='panel-desc' style='font-size:12.5px;color:var(--text-secondary);'>" +
      "Across 1,114 previously unseen orders, QuickPulse recommendations lowered late deliveries from " +
      pct(crnBase.always_no_action.original_sla_breach_pct, 1) + " to " +
      pct(crnBase.quickpulse_ml_guardrail.original_sla_breach_pct, 1) +
      " and raised estimated net contribution from " +
      inr(crnBase.always_no_action.total_net_contribution_inr, 0) + " to " +
      inr(crnBase.quickpulse_ml_guardrail.total_net_contribution_inr, 0) + " (+" + inr(crnBase.quickpulse_ml_guardrail.total_net_contribution_inr - crnBase.always_no_action.total_net_contribution_inr, 0) + "). When stores have enough rider capacity, it recommends taking no unnecessary action.</p></div>" +
      "<div style='display:flex;gap:8px;flex-wrap:wrap;'>" +
      "<button type='button' class='btn-ghost' id='ovGoOps'>Explore Operations</button>" +
      "<button type='button' class='btn-primary' id='ovGoDs'>Open Decision Studio</button>" +
      "</div></div>";

    var col = QP.chartColors();
    QP.mountChart("ovDemand", "ovDemandChart", {
      type: "bar",
      data: {
        labels: dates.map(QP.formatShortDate),
        datasets: [{ label: "Orders Placed", data: dates.map(function (d) { return byDate[d].orders; }), backgroundColor: col.brand, borderRadius: { topLeft: 5, topRight: 5 } }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { border: { display: false }, ticks: { color: col.muted, font: { size: 11 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 9 }, grid: { display: false } },
          y: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted, font: { size: 11 } }, grid: { color: col.grid } },
        },
      },
    });

    QP.mountChart("ovSla", "ovSlaChart", {
      type: "line",
      data: {
        labels: dates.map(QP.formatShortDate),
        datasets: [{
          label: "On-Time Rate (%)",
          data: dates.map(function (d) { return Number((100 * (1 - byDate[d].breached / Math.max(1, byDate[d].delivered))).toFixed(1)); }),
          borderColor: col.ok, backgroundColor: col.okArea, fill: true, borderWidth: 2.2, pointRadius: 1.5, pointHoverRadius: 5, tension: 0.28,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { border: { display: false }, ticks: { color: col.muted, font: { size: 11 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 7 }, grid: { display: false } },
          y: { min: 0, max: 100, border: { display: false }, ticks: { color: col.muted, font: { size: 11 }, callback: function (v) { return v + "%"; } }, grid: { color: col.grid } },
        },
      },
    });

    document.getElementById("ovGoOps").addEventListener("click", function () { QP.navigateTo("operations", true); });
    document.getElementById("ovGoDs").addEventListener("click", function () { QP.navigateTo("decision-studio", true); });
    host.querySelectorAll("[data-sort]").forEach(function (sb) {
      sb.addEventListener("click", function () {
        var cName = sb.dataset.sort;
        if (QP.state.storeSortCol === cName) QP.state.storeSortDir = QP.state.storeSortDir === "asc" ? "desc" : "asc";
        else { QP.state.storeSortCol = cName; QP.state.storeSortDir = "desc"; }
        renderOverview();
      });
    });
    host.querySelectorAll("[data-ov-store]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var sid = tr.dataset.ovStore;
        QP.state.storeId = QP.state.storeId === sid ? "ALL" : sid;
        QP.syncFilterPills();
        renderOverview();
      });
    });
  }

  // =========================================================================
  // MODULE 2: OPERATIONS ANALYTICS
  // =========================================================================
  function renderOperations() {
    var host = document.getElementById("view-operations");
    var dailyRows = QP.getFilteredDailyOrders();
    var wRows = QP.getFilteredDailyWeather();
    var hrRows = QP.getFilteredStoreItems(D.hourly_store_metrics);
    var histRows = QP.getFilteredStoreItems(D.delivery_time_histogram);
    var riderRows = QP.getFilteredStoreItems(D.ahm_v2_rider_telemetry);
    var liveRows = QP.getFilteredStoreItems(D.live_stores);

    if (!dailyRows.length && QP.state.opsMode === "historical") {
      renderEmptyState(host, "No operations records fall inside the chosen period and store filter.");
      return;
    }

    var tot = { orders: 0, delivered: 0, cancelled: 0, breached: 0, pack: 0, wait: 0, transit: 0, fulfill: 0 };
    var byStore = {};
    dailyRows.forEach(function (r) {
      tot.orders += r.total_orders; tot.delivered += r.delivered_orders; tot.cancelled += r.cancelled_orders;
      tot.breached += r.sla_breach_count; tot.pack += r.sum_pack_min; tot.wait += r.sum_dispatch_min;
      tot.transit += r.sum_transit_min; tot.fulfill += r.sum_fulfill_min;
      if (!byStore[r.store_id]) {
        byStore[r.store_id] = { store_id: r.store_id, zone_id: r.zone_id, name: QP.storeName(r.store_id), orders: 0, delivered: 0, cancelled: 0, breached: 0, pack: 0, wait: 0, transit: 0, fulfill: 0 };
      }
      var s = byStore[r.store_id];
      s.orders += r.total_orders; s.delivered += r.delivered_orders; s.cancelled += r.cancelled_orders;
      s.breached += r.sla_breach_count; s.pack += r.sum_pack_min; s.wait += r.sum_dispatch_min;
      s.transit += r.sum_transit_min; s.fulfill += r.sum_fulfill_min;
    });

    var delivDen = Math.max(1, tot.delivered);
    var breachRate = 100 * (tot.breached / delivDen);
    var storeList = Object.values(byStore).map(function (s) {
      var d = Math.max(1, s.delivered);
      s.breach_pct = 100 * (s.breached / d);
      s.avg_pack = s.pack / d; s.avg_wait = s.wait / d; s.avg_transit = s.transit / d; s.avg_fulfill = s.fulfill / d;
      return s;
    }).sort(function (a, b) { return b.breach_pct - a.breach_pct; });

    var modeTabs =
      "<div class='seg-tabs' role='tablist' aria-label='Operations dataset source'>" +
      "<button type='button' class='seg-tab' role='tab' aria-selected='" + (QP.state.opsMode === "historical") + "' data-om='historical'>Daily Store Operations (Jun 10 \u2013 Jul 4)</button>" +
      "<button type='button' class='seg-tab' role='tab' aria-selected='" + (QP.state.opsMode === "live_demo") + "' data-om='live_demo'>Recorded Operations Evaluation (600 Orders)</button>" +
      "</div>";

    if (QP.state.opsMode === "live_demo") {
      var lk = D.live_kafka.consume;
      var closingWait = liveRows.reduce(function (a, r) { return a + r.wip_orders; }, 0);
      var noActionShare = lk.orders_scored ? (100 * lk.guardrail_actions.NO_ACTION) / lk.orders_scored : 0;
      host.innerHTML =
        "<div class='view-toolbar'>" +
        modeTabs +
        "<span class='view-scope-line'>Recorded evaluation window (Jul 5 \u2013 Jul 7) \u00B7 Separate from main 25-day history</span>" +
        "</div>" +

        "<div class='kpi-grid-4'>" +
        "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Orders Evaluated</span><span class='status-pill info'>Recorded Window</span></div><div class='kpi-val'>" + lk.orders_scored + "</div><div class='kpi-foot'>" + liveRows.length + " stores monitored across Jul 5 \u2013 Jul 7</div></div>" +
        "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Temporary Order Limits Applied</span></div><div class='kpi-val'>" + lk.guardrail_actions.CAPACITY_THROTTLE + "</div><div class='kpi-foot'>Applied only when pressure outweighed limits</div></div>" +
        "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Continued Normally</span></div><div class='kpi-val'>" + lk.guardrail_actions.NO_ACTION + "</div><div class='kpi-foot'>" + pct(noActionShare, 1) + " stayed normal \u00B7 " + lk.guardrail_actions.RIDER_REALLOCATION + " rider moves</div></div>" +
        "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Waiting Orders at Close</span></div><div class='kpi-val'>" + closingWait + "</div><div class='kpi-foot'>All evaluated orders cleared by period close</div></div>" +
        "</div>" +

        "<div class='grid-7-5'>" +
        "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Active Riders vs Waiting Orders at Snapshot Close</h3><p class='panel-desc'>End-of-period snapshot: all " + liveRows.length + " stores cleared down to 0 waiting orders</p></div></div>" +
        "<div class='chart-box'><canvas id='opsLiveCapChart'></canvas></div></div>" +
        "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Store Readiness &amp; Rider Availability</h3><p class='panel-desc'>Outdated rider updates (&gt;45 min) hold rider transfers to protect reliability</p></div></div>" +
        "<div class='table-wrap'><table><thead><tr><th>Store</th><th class='num'>Riders</th><th class='num'>Waiting</th><th class='num'>Recent Late %</th><th class='num'>Battery</th><th>Rider Feed</th></tr></thead><tbody>" +
        liveRows.map(function (ls) {
          return "<tr><td><strong>" + esc(QP.storeName(ls.store_id)) + "</strong></td><td class='num'>" + ls.active_riders + "</td><td class='num'>" + ls.wip_orders + "</td><td class='num'>" + pct(ls.trailing_breach_pct, 1) + "</td><td class='num'>" + ls.avg_battery_pct + "%</td><td><span class='status-pill " + (ls.rider_telemetry_fresh ? "info" : "warn") + "'>" + (ls.rider_telemetry_fresh ? "Updated Feed" : "Outdated (&gt;45m)") + "</span></td></tr>";
        }).join("") +
        "</tbody></table></div></div></div>";

      var colL = QP.chartColors();
      QP.mountChart("opsLiveCap", "opsLiveCapChart", {
        type: "bar",
        data: {
          labels: liveRows.map(function (ls) { return QP.storeName(ls.store_id).split(" "); }),
          datasets: [
            { label: "Active Riders", data: liveRows.map(function (ls) { return ls.active_riders; }), backgroundColor: colL.brand, borderRadius: { topLeft: 4, topRight: 4 } },
            { label: "Waiting Orders", data: liveRows.map(function (ls) { return ls.wip_orders; }), backgroundColor: colL.warn, borderRadius: { topLeft: 4, topRight: 4 } },
          ],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: colL.text, boxWidth: 11 } } },
          scales: {
            x: { border: { display: false }, ticks: { color: colL.text, font: { size: 11 }, maxRotation: 0, autoSkip: false }, grid: { display: false } },
            y: { beginAtZero: true, suggestedMax: 8, border: { display: false }, ticks: { color: colL.muted, stepSize: 1, precision: 0 }, grid: { color: colL.grid } },
          },
        },
      });

      host.querySelectorAll("[data-om]").forEach(function (b) {
        b.addEventListener("click", function () { QP.state.opsMode = b.dataset.om; renderOperations(); });
      });
      return;
    }

    // Historical Aggregations
    var hrMap = {};
    for (var h = 0; h < 24; h++) hrMap[h] = { h: h, peak: false, orders: 0, deliv: 0, breach: 0, cancel: 0 };
    hrRows.forEach(function (r) {
      var slot = hrMap[r.hour_ist];
      slot.peak = r.is_peak;
      slot.orders += r.total_orders;
      slot.deliv += r.delivered_orders;
      slot.breach += r.sla_breach_count;
      slot.cancel += r.cancelled_orders;
    });
    var hoursArr = Object.values(hrMap);

    var bucketMap = {};
    histRows.forEach(function (b) {
      if (!bucketMap[b.bucket_label]) bucketMap[b.bucket_label] = { label: b.bucket_label, order: b.bucket_order, deliv: 0, breach: 0 };
      bucketMap[b.bucket_label].deliv += b.delivered_orders;
      bucketMap[b.bucket_label].breach += b.breached_orders;
    });
    var bucketsArr = Object.values(bucketMap).sort(function (a, b) { return a.order - b.order; });

    var wAgg = {};
    wRows.forEach(function (w) {
      if (!wAgg[w.weather]) wAgg[w.weather] = { w: w.weather, deliv: 0, breach: 0, pack: 0, wait: 0, transit: 0, fulfill: 0 };
      var a = wAgg[w.weather];
      a.deliv += w.delivered_orders; a.breach += w.sla_breach_count;
      a.pack += w.sum_pack_min; a.wait += w.sum_dispatch_min; a.transit += w.sum_transit_min; a.fulfill += w.sum_fulfill_min;
    });
    var weatherArr = Object.values(wAgg).sort(function (a, b) { return (b.breach / Math.max(1, b.deliv)) - (a.breach / Math.max(1, a.deliv)); });

    var riderTotalPings = riderRows.reduce(function (acc, r) { return acc + r.pings; }, 0);
    var riderMeanBatt = riderRows.length ? riderRows.reduce(function (a, r) { return a + r.avg_battery_pct; }, 0) / riderRows.length : 0;

    host.innerHTML =
      "<div class='view-toolbar'>" +
      modeTabs +
      "<span class='view-scope-line'>" + esc(QP.describeCurrentScope()) + "</span>" +
      "</div>" +

      "<div class='kpi-grid-4'>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>On-Time vs Late (&gt;15m)</span></div><div class='kpi-val'>" + (tot.delivered - tot.breached).toLocaleString("en-IN") + " / " + tot.breached.toLocaleString("en-IN") + "</div><div class='kpi-foot'>" + pct(breachRate, 1) + " late deliveries \u00B7 " + tot.cancelled + " cancelled</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Travel Stage (Main Delay)</span></div><div class='kpi-val'>" + (tot.transit / delivDen).toFixed(1) + " min</div><div class='kpi-foot'>Packing " + (tot.pack / delivDen).toFixed(1) + "m \u00B7 Waiting for rider " + (tot.wait / delivDen).toFixed(1) + "m</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Busy Hours Volume (IST)</span></div><div class='kpi-val'>" + hoursArr.filter(function (x) { return x.peak; }).reduce(function (a, x) { return a + x.orders; }, 0).toLocaleString("en-IN") + " orders</div><div class='kpi-foot'>Orders placed during 11\u201314 &amp; 18\u201322 rush</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Rider Status Updates</span></div><div class='kpi-val'>" + riderTotalPings.toLocaleString("en-IN") + " updates</div><div class='kpi-foot'>Mean battery " + riderMeanBatt.toFixed(1) + "% across stores</div></div>" +
      "</div>" +

      "<div class='grid-7-5'>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Delivery Time Distribution</h3><p class='panel-desc'>On-time buckets (\u226415m) vs delayed deliveries</p></div></div>" +
      "<div class='chart-box'><canvas id='opsHistChart'></canvas></div></div>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Stage Breakdown by Store</h3><p class='panel-desc'>Average Packing, Waiting, and Travel minutes</p></div></div>" +
      "<div class='chart-box'><canvas id='opsStageChart'></canvas></div></div>" +
      "</div>" +

      "<div class='grid-7-5'>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Orders by Hour (IST)</h3><p class='panel-desc'>Hourly demand across filtered stores</p></div></div>" +
      "<div class='chart-box'><canvas id='opsHourDemandChart'></canvas></div></div>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Late Rate by Hour (IST)</h3><p class='panel-desc'>Delays jump during midday and evening rush</p></div></div>" +
      "<div class='chart-box'><canvas id='opsHourSlaChart'></canvas></div></div>" +
      "</div>" +

      "<div class='grid-5-7'>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Weather Patterns</h3><p class='panel-desc'>Observed delivery differences across weather conditions</p></div></div>" +
      "<div class='table-wrap'><table><thead><tr><th>Weather</th><th class='num'>Delivered</th><th class='num'>Late %</th><th class='num'>Packing</th><th class='num'>Waiting</th><th class='num'>Travel</th><th class='num'>Total</th></tr></thead><tbody>" +
      weatherArr.map(function (w) {
        var d = Math.max(1, w.deliv);
        var bPct = (100 * w.breach) / d;
        return "<tr><td><strong>" + esc(QP.toTitleCase(w.w)) + "</strong></td><td class='num'>" + w.deliv.toLocaleString("en-IN") + "</td><td class='num'><span class='status-pill " + (bPct > 55 ? "risk" : bPct > 35 ? "warn" : "ok") + "'>" + pct(bPct, 1) + "</span></td><td class='num'>" + (w.pack / d).toFixed(1) + "m</td><td class='num'>" + (w.wait / d).toFixed(1) + "m</td><td class='num'>" + (w.transit / d).toFixed(1) + "m</td><td class='num'><strong>" + (w.fulfill / d).toFixed(1) + "m</strong></td></tr>";
      }).join("") +
      "</tbody></table></div></div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Store Rider Coverage</h3><p class='panel-desc'>Store summary; click any row to filter view</p></div></div>" +
      "<div class='table-wrap'><table><thead><tr><th>Store</th><th class='num'>Riders</th><th class='num'>Updates</th><th class='num'>Battery</th><th class='num'>Avg Trip</th><th class='num'>Late %</th></tr></thead><tbody>" +
      storeList.map(function (s) {
        var rInfo = riderRows.find(function (r) { return r.store_id === s.store_id; }) || { distinct_riders: 7, pings: 0, avg_battery_pct: 0, avg_dist_km: 0 };
        var activeCls = QP.state.storeId === s.store_id ? " row-active" : "";
        return "<tr class='row-btn" + activeCls + "' data-ops-store='" + esc(s.store_id) + "'><td><strong>" + esc(s.name) + "</strong></td><td class='num'>" + rInfo.distinct_riders + " riders</td><td class='num'>" + rInfo.pings.toLocaleString("en-IN") + "</td><td class='num'>" + rInfo.avg_battery_pct + "%</td><td class='num'>" + rInfo.avg_dist_km + " km</td><td class='num'><span class='status-pill " + (s.breach_pct > 38 ? "risk" : s.breach_pct > 32 ? "warn" : "ok") + "'>" + pct(s.breach_pct, 1) + "</span></td></tr>";
      }).join("") +
      "</tbody></table></div></div></div>";

    var col = QP.chartColors();
    QP.mountChart("opsHist", "opsHistChart", {
      type: "bar",
      data: {
        labels: bucketsArr.map(function (b) { return b.label; }),
        datasets: [{
          label: "Delivered Orders",
          data: bucketsArr.map(function (b) { return b.deliv; }),
          backgroundColor: bucketsArr.map(function (b) { return b.order <= 4 ? col.ok : b.order === 5 ? col.warn : col.risk; }),
          borderRadius: { topLeft: 5, topRight: 5 },
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { border: { display: false }, ticks: { color: col.muted, font: { size: 11 } }, grid: { display: false } }, y: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted }, grid: { color: col.grid } } },
      },
    });

    QP.mountChart("opsStage", "opsStageChart", {
      type: "bar",
      data: {
        labels: storeList.map(function (s) { return s.name; }),
        datasets: [
          { label: "Packing (min)", data: storeList.map(function (s) { return Number(s.avg_pack.toFixed(2)); }), backgroundColor: "#3b82f6" },
          { label: "Waiting (min)", data: storeList.map(function (s) { return Number(s.avg_wait.toFixed(2)); }), backgroundColor: "#f59e0b" },
          { label: "Travel (min)", data: storeList.map(function (s) { return Number(s.avg_transit.toFixed(2)); }), backgroundColor: "#10b981", borderRadius: { topRight: 4, bottomRight: 4 } },
        ],
      },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: col.text, boxWidth: 10, font: { size: 11 } } } },
        scales: { x: { beginAtZero: true, stacked: true, border: { display: false }, title: { display: true, text: "Minutes", color: col.muted }, ticks: { color: col.muted }, grid: { color: col.grid } }, y: { stacked: true, border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
      },
    });

    QP.mountChart("opsHrDem", "opsHourDemandChart", {
      type: "bar",
      data: {
        labels: hoursArr.map(function (x) { return String(x.h).padStart(2, "0") + ":00"; }),
        datasets: [{ label: "Orders", data: hoursArr.map(function (x) { return x.orders; }), backgroundColor: hoursArr.map(function (x) { return x.peak ? col.brand : col.brandSoft; }), borderRadius: { topLeft: 4, topRight: 4 } }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { border: { display: false }, ticks: { color: col.muted, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, grid: { display: false } }, y: { beginAtZero: true, border: { display: false }, ticks: { color: col.muted }, grid: { color: col.grid } } },
      },
    });

    QP.mountChart("opsHrSla", "opsHourSlaChart", {
      type: "line",
      data: {
        labels: hoursArr.map(function (x) { return String(x.h).padStart(2, "0") + ":00"; }),
        datasets: [{
          label: "Late Rate (>15m) %",
          data: hoursArr.map(function (x) { return x.deliv ? Number(((100 * x.breach) / x.deliv).toFixed(1)) : 0; }),
          borderColor: col.risk, backgroundColor: col.riskArea, fill: true, borderWidth: 2.2, pointRadius: 1.5, pointHoverRadius: 5, tension: 0.28,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { border: { display: false }, ticks: { color: col.muted, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, grid: { display: false } }, y: { beginAtZero: true, max: 100, border: { display: false }, ticks: { color: col.muted, callback: function (v) { return v + "%"; } }, grid: { color: col.grid } } },
      },
    });

    host.querySelectorAll("[data-om]").forEach(function (b) {
      b.addEventListener("click", function () { QP.state.opsMode = b.dataset.om; renderOperations(); });
    });
    host.querySelectorAll("[data-ops-store]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var sid = tr.dataset.opsStore;
        QP.state.storeId = QP.state.storeId === sid ? "ALL" : sid;
        QP.syncFilterPills();
        renderOperations();
      });
    });
  }

  // =========================================================================
  // MODULE 3: INVENTORY INTELLIGENCE (48 Calibrated SKUs, Jun 10 - Jul 4)
  // =========================================================================
  function renderInventory() {
    var host = document.getElementById("view-inventory");
    var invRows = QP.getFilteredInventoryDaily();
    var invHrRows = QP.getFilteredStoreItems(D.inventory_hourly_metrics);
    var subRows = QP.getFilteredStoreItems(D.ahm_v2_sub_impact);

    var categories = Array.from(new Set((D.inventory_daily_store_category || []).map(function (r) { return r.category; }))).sort();
    var filteredInv = invRows.filter(function (r) {
      return QP.state.invCategory === "ALL" || r.category === QP.state.invCategory;
    });

    if (!filteredInv.length) {
      renderEmptyState(host, "No inventory telemetry snapshots match this period, store, and category.");
      return;
    }

    var tot = { snap: 0, stockouts: 0, below: 0, revRisk: 0, marginRisk: 0 };
    var byCat = {};
    var byStore = {};
    filteredInv.forEach(function (r) {
      tot.snap += r.snapshots; tot.stockouts += r.stockouts; tot.below += r.below_reorder;
      tot.revRisk += r.rev_risk_inr; tot.marginRisk += r.margin_risk_inr;

      if (!byCat[r.category]) byCat[r.category] = { category: r.category, snap: 0, stockouts: 0, below: 0, revRisk: 0, marginRisk: 0 };
      byCat[r.category].snap += r.snapshots; byCat[r.category].stockouts += r.stockouts;
      byCat[r.category].below += r.below_reorder; byCat[r.category].revRisk += r.rev_risk_inr; byCat[r.category].marginRisk += r.margin_risk_inr;

      if (!byStore[r.store_id]) byStore[r.store_id] = { store_id: r.store_id, zone_id: r.zone_id, name: QP.storeName(r.store_id), snap: 0, stockouts: 0, below: 0, revRisk: 0 };
      byStore[r.store_id].snap += r.snapshots; byStore[r.store_id].stockouts += r.stockouts;
      byStore[r.store_id].below += r.below_reorder; byStore[r.store_id].revRisk += r.rev_risk_inr;
    });

    var stockRate = 100 * (tot.stockouts / Math.max(1, tot.snap));
    var lowRate = 100 * (tot.below / Math.max(1, tot.snap));

    // Order substitution fulfillment impact (from filtered Store/Territory scope)
    var subYes = { deliv: 0, breach: 0, fulfill: 0 };
    var subNo = { deliv: 0, breach: 0, fulfill: 0 };
    subRows.forEach(function (r) {
      var target = r.has_sub ? subYes : subNo;
      target.deliv += r.delivered_orders; target.breach += r.sla_breach_count; target.fulfill += r.sum_fulfill_min;
    });
    var subDelayDelta = (subYes.fulfill / Math.max(1, subYes.deliv)) - (subNo.fulfill / Math.max(1, subNo.deliv));

    var catList = Object.values(byCat).sort(function (a, b) { return b.revRisk - a.revRisk; });
    var storeInvList = Object.values(byStore).sort(function (a, b) { return b.revRisk - a.revRisk; });

    var hrMap = {};
    for (var h = 0; h < 24; h++) hrMap[h] = { h: h, snap: 0, stockouts: 0, below: 0 };
    invHrRows.forEach(function (r) {
      hrMap[r.hour_ist].snap += r.snapshots; hrMap[r.hour_ist].stockouts += r.stockouts; hrMap[r.hour_ist].below += r.below_reorder;
    });
    var hrArr = Object.values(hrMap);

    var skuRows = (D.inventory_sku_summary || []).filter(function (s) {
      if (QP.state.invCategory !== "ALL" && s.category !== QP.state.invCategory) return false;
      if (QP.state.invSkuSearch && !(s.sku_name.toLowerCase().includes(QP.state.invSkuSearch) || s.category.toLowerCase().includes(QP.state.invSkuSearch))) return false;
      return true;
    });
    var sortedSkus = sortRows(skuRows, QP.state.invSortCol, QP.state.invSortDir);

    host.innerHTML =
      "<div class='view-toolbar'>" +
      "<div class='seg-tabs' role='tablist' aria-label='Filter by product category'>" +
      "<button type='button' class='seg-tab' role='tab' aria-selected='" + (QP.state.invCategory === "ALL") + "' data-cat='ALL'>All Categories</button>" +
      categories.map(function (ct) {
        return "<button type='button' class='seg-tab' role='tab' aria-selected='" + (QP.state.invCategory === ct) + "' data-cat='" + esc(ct) + "'>" + esc(QP.toTitleCase(ct)) + "</button>";
      }).join("") +
      "</div>" +
      "<span class='view-scope-line'>" + tot.snap.toLocaleString("en-IN") + " stock checks \u00B7 48 tracked grocery products</span>" +
      "</div>" +

      "<div class='kpi-grid-4'>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Out-of-Stock Rate</span><span class='status-pill " + (stockRate > 9 ? "risk" : "warn") + "'>" + tot.stockouts + " stockouts</span></div><div class='kpi-val'>" + pct(stockRate, 2) + "</div><div class='kpi-foot'>" + tot.below + " checks below restock level (" + pct(lowRate, 1) + ")</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Est. Order Value at Risk</span></div><div class='kpi-val'>" + inr(tot.revRisk, 0) + "</div><div class='kpi-foot'>Est. Gross Margin at Risk: " + inr(tot.marginRisk, 0) + "</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Delays on Replaced Orders</span><span class='status-pill warn'>+" + subDelayDelta.toFixed(1) + "m avg</span></div><div class='kpi-val'>" + pct((100 * subYes.breach) / Math.max(1, subYes.deliv), 1) + " late</div><div class='kpi-foot'>Replaced (" + (subYes.fulfill / Math.max(1, subYes.deliv)).toFixed(1) + "m) vs " + pct((100 * subNo.breach) / Math.max(1, subNo.deliv), 1) + " clean</div></div>" +
      "<div class='kpi-card'><div class='kpi-top'><span class='kpi-name'>Highest-Risk Category</span></div><div class='kpi-val'>" + esc(QP.toTitleCase(catList[0].category)) + "</div><div class='kpi-foot'>" + inr(catList[0].revRisk, 0) + " at risk \u00B7 " + catList[0].stockouts + " stockouts</div></div>" +
      "</div>" +

      "<div class='grid-5-7'>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Order Value at Risk by Category</h3><p class='panel-desc'>Estimated INR order value exposed to stock shortages</p></div></div>" +
      "<div class='chart-box'><canvas id='invCatChart'></canvas></div></div>" +
      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Low-Stock &amp; Stockout Hours (IST)</h3><p class='panel-desc'>Hourly count of low-stock and out-of-stock checks</p></div></div>" +
      "<div class='chart-box'><canvas id='invHourChart'></canvas></div></div>" +
      "</div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Store Inventory Pressure</h3><p class='panel-desc'>Stock deficits and sales exposure by store (" + esc(QP.describeCurrentScope()) + ")</p></div></div>" +
      "<div class='table-wrap'><table><thead><tr><th>Store</th><th>Territory</th><th class='num'>Checks</th><th class='num'>Out of Stock</th><th class='num'>Stockout %</th><th class='num'>Below Threshold</th><th class='num'>Order Value at Risk</th></tr></thead><tbody>" +
      storeInvList.map(function (s) {
        var rPct = (100 * s.stockouts) / Math.max(1, s.snap);
        return "<tr><td><strong>" + esc(s.name) + "</strong></td><td>" + esc(QP.shortTerritoryName(s.zone_id)) + "</td><td class='num'>" + s.snap + "</td><td class='num'>" + s.stockouts + "</td><td class='num'><span class='status-pill " + (rPct > 9 ? "risk" : "warn") + "'>" + pct(rPct, 1) + "</span></td><td class='num'>" + s.below + "</td><td class='num'><strong>" + inr(s.revRisk, 0) + "</strong></td></tr>";
      }).join("") +
      "</tbody></table></div></div>" +

      "<div class='panel'><div class='panel-head'><div><h3 class='panel-title'>Product Restock Priorities</h3><p class='panel-desc'>Ranked by observed stockouts and safety thresholds</p></div>" +
      "<input type='search' class='select-search' id='skuSearchInput' style='max-width:260px;' placeholder='Filter product or category...' aria-label='Filter SKU table' value='" + esc(QP.state.invSkuSearch) + "' /></div>" +
      "<div class='table-wrap'><table><thead><tr>" +
      "<th><button type='button' class='sort-th' data-isort='sku_name'>Product</button></th>" +
      "<th>Category</th>" +
      "<th class='num'><button type='button' class='sort-th' data-isort='unit_price_inr'>Price</button></th>" +
      "<th class='num'>Reorder Min</th>" +
      "<th class='num'><button type='button' class='sort-th' data-isort='avg_stock_on_hand'>Avg On-Hand</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-isort='stockouts'>Stockouts</button></th>" +
      "<th class='num'><button type='button' class='sort-th' data-isort='rev_risk_inr'>Value at Risk</button></th>" +
      "<th>Recommended Action</th></tr></thead><tbody>" +
      sortedSkus.slice(0, 20).map(function (sk) {
        var sRate = (100 * sk.stockouts) / Math.max(1, sk.snapshots);
        var rec = sRate >= 12 ? { cls: "risk", txt: "Raise Safety Buffer" } : sRate >= 6 ? { cls: "warn", txt: "Prioritize Rush Restock" } : { cls: "ok", txt: "Current Buffer Healthy" };
        return "<tr><td><strong>" + esc(sk.sku_name) + "</strong> <span class='opt-sub'>" + esc(sk.pack_size) + " \u00B7 " + esc(QP.toTitleCase(sk.perishability_tier)) + " perishability</span></td><td>" + esc(QP.toTitleCase(sk.category)) + "</td><td class='num'>" + inr(sk.unit_price_inr, 0) + "</td><td class='num'>" + sk.reorder_threshold + "</td><td class='num'>" + sk.avg_stock_on_hand + "</td><td class='num'>" + sk.stockouts + " (" + pct(sRate, 1) + ")</td><td class='num'><strong>" + inr(sk.rev_risk_inr, 0) + "</strong></td><td><span class='status-pill " + rec.cls + "'>" + esc(rec.txt) + "</span></td></tr>";
      }).join("") +
      "</tbody></table></div></div>";

    var col = QP.chartColors();
    QP.mountChart("invCat", "invCatChart", {
      type: "bar",
      data: {
        labels: catList.map(function (c) { return QP.toTitleCase(c.category); }),
        datasets: [{ label: "Order Value at Risk (\u20B9)", data: catList.map(function (c) { return c.revRisk; }), backgroundColor: col.brand, borderRadius: { topRight: 5, bottomRight: 5 } }],
      },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { border: { display: false }, ticks: { color: col.muted, callback: function (v) { return inr(v, 0); } }, grid: { color: col.grid } }, y: { border: { display: false }, ticks: { color: col.text, font: { size: 11 } }, grid: { display: false } } },
      },
    });

    QP.mountChart("invHr", "invHourChart", {
      type: "bar",
      data: {
        labels: hrArr.map(function (x) { return String(x.h).padStart(2, "0") + ":00"; }),
        datasets: [
          { label: "Below Reorder", data: hrArr.map(function (x) { return x.below; }), backgroundColor: col.warn, borderRadius: { topLeft: 4, topRight: 4 } },
          { label: "Out of Stock", data: hrArr.map(function (x) { return x.stockouts; }), backgroundColor: col.risk, borderRadius: { topLeft: 4, topRight: 4 } },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: col.text, boxWidth: 10 } } },
        scales: { x: { border: { display: false }, ticks: { color: col.muted, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, grid: { display: false } }, y: { beginAtZero: true, border: { display: false }, title: { display: true, text: "Check Count", color: col.muted, font: { size: 11 } }, ticks: { color: col.muted }, grid: { color: col.grid } } },
      },
    });

    host.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { QP.state.invCategory = b.dataset.cat; renderInventory(); });
    });
    var searchInput = document.getElementById("skuSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        QP.state.invSkuSearch = (searchInput.value || "").toLowerCase().trim();
        renderInventory();
        var el = document.getElementById("skuSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    host.querySelectorAll("[data-isort]").forEach(function (sb) {
      sb.addEventListener("click", function () {
        var colName = sb.dataset.isort;
        if (QP.state.invSortCol === colName) QP.state.invSortDir = QP.state.invSortDir === "asc" ? "desc" : "asc";
        else { QP.state.invSortCol = colName; QP.state.invSortDir = "desc"; }
        renderInventory();
      });
    });
  }

  QP.registerRouteRenderer("overview", renderOverview);
  QP.registerRouteRenderer("operations", renderOperations);
  QP.registerRouteRenderer("inventory", renderInventory);
})();
