/* global Chart */
(function () {
  "use strict";

  var D = window.QUICKPULSE_SHOWCASE_DATA;
  if (!D) {
    document.body.innerHTML =
      "<div style='padding:32px;font-family:sans-serif'><h2>Dashboard data unavailable</h2><p>Ensure data.js is loaded cleanly.</p></div>";
    return;
  }

  var allDates = Array.from(new Set((D.daily_store_metrics || []).map(function (r) { return r.date_ist; }))).sort();
  var MIN_DATE = allDates[0] || "2025-06-10";
  var MAX_DATE = allDates[allDates.length - 1] || "2025-07-04";

  var territoryMap = {};
  (D.territory_directory || []).forEach(function (t) { territoryMap[t.zone_id] = t; });
  var storeMap = {};
  (D.store_directory || []).forEach(function (s) { storeMap[s.store_id] = s; });

  var state = {
    route: "overview",
    startDate: MIN_DATE,
    endDate: MAX_DATE,
    draftStart: MIN_DATE,
    draftEnd: MAX_DATE,
    pickingEdge: "start",
    zoneId: "ALL",
    storeId: "ALL",
    themePref: document.documentElement.dataset.themePref || "system",
    opsMode: "historical",
    opsSortCol: "breach_pct",
    opsSortDir: "desc",
    invCategory: "ALL",
    invSkuSearch: "",
    invSortCol: "stockouts",
    invSortDir: "desc",
    storeSortCol: "on_time_pct",
    storeSortDir: "asc",
    scenarioIdx: 0,
    policyMode: "1_zero_goodwill_primary",
    aiHistory: [],
    aiContext: { topic: null, storeId: null, zoneId: null, scenarioIdx: 0 },
    aiPending: false,
    charts: {},
  };

  var ROUTES = {
    overview: {
      title: "Executive Overview",
      sub: "Track delivery performance, store pressure, stock shortages, and estimated net contribution across Ahmedabad",
      showFilters: true,
    },
    operations: {
      title: "Operations Analytics",
      sub: "Inspect packing and rider handoff bottlenecks, busy hours, weather effects, and store staffing",
      showFilters: true,
    },
    inventory: {
      title: "Inventory Intelligence",
      sub: "Monitor product shortages, substitution risks, category exposure, and store stock priorities",
      showFilters: true,
    },
    "decision-studio": {
      title: "Decision Studio",
      sub: "Compare operational actions, service capacity trade-offs, and estimated net contribution before acting",
      showFilters: false,
    },
    "ai-insights": {
      title: "QuickPulse AI Assistant",
      sub: "Ask about delivery speed, store health, product shortages, contribution margin, and actions",
      showFilters: false,
    },
  };

  function esc(v) {
    return String(v === null || v === undefined ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inr(v, decimals) {
    var d = decimals === undefined ? 0 : decimals;
    var n = Number(v || 0);
    var sign = n < 0 ? "-" : "";
    return sign + "\u20B9" + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function pct(v, digits) {
    return Number(v || 0).toFixed(digits === undefined ? 1 : digits) + "%";
  }

  function formatDateDisplay(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[Number(p[1]) - 1] + " " + Number(p[2]) + ", " + p[0];
  }

  function formatShortDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[Number(p[1]) - 1] + " " + Number(p[2]);
  }

  function storeName(sid) {
    return storeMap[sid] ? storeMap[sid].display_name : sid;
  }

  function territoryName(zid) {
    return territoryMap[zid] ? territoryMap[zid].display_name : zid;
  }

  function shortTerritoryName(zid) {
    return territoryName(zid).replace(/\s+Cluster$/i, "");
  }

  function toTitleCase(raw) {
    return String(raw || "")
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, function (ch) { return ch.toUpperCase(); });
  }

  function territoryLocality(zid) {
    return territoryMap[zid] ? territoryMap[zid].locality_scope : "";
  }

  function chartColors() {
    var dark = document.documentElement.classList.contains("dark");
    return {
      text: dark ? "#cbd5e1" : "#334155",
      muted: dark ? "#8b9bb4" : "#5a6a80",
      grid: dark ? "rgba(148,163,184,0.08)" : "rgba(15,23,42,0.06)",
      brand: dark ? "#5eb3f7" : "#134e8e",
      brandSoft: dark ? "rgba(94,179,247,0.34)" : "rgba(19,78,142,0.18)",
      ok: dark ? "#34d399" : "#047857",
      okArea: dark ? "rgba(52,211,153,0.12)" : "rgba(4,120,87,0.08)",
      riskArea: dark ? "rgba(248,113,113,0.12)" : "rgba(185,28,28,0.08)",
      warn: dark ? "#fbbf24" : "#b45309",
      risk: dark ? "#f87171" : "#b91c1c",
      slate: dark ? "#64748b" : "#94a3b8",
      tooltipBg: dark ? "#161f2f" : "#0f172a",
      tooltipText: "#f1f5f9",
    };
  }

  function destroyChart(id) {
    if (state.charts[id]) {
      state.charts[id].destroy();
      delete state.charts[id];
    }
  }

  function destroyAllCharts() {
    Object.keys(state.charts).forEach(destroyChart);
  }

  function mountChart(id, canvasId, config) {
    destroyChart(id);
    var el = document.getElementById(canvasId);
    if (!el || typeof Chart === "undefined") return null;
    var c = chartColors();
    Chart.defaults.color = c.text;
    Chart.defaults.borderColor = c.grid;
    if (config && config.options) {
      if (config.options.animation === undefined) config.options.animation = { duration: 180 };
      if (!config.options.plugins) config.options.plugins = {};
      if (!config.options.plugins.tooltip) {
        config.options.plugins.tooltip = {
          backgroundColor: c.tooltipBg,
          titleColor: c.tooltipText,
          bodyColor: c.tooltipText,
          padding: 10,
          cornerRadius: 8,
          displayColors: true,
        };
      }
      if (config.type === "bar" && config.data && Array.isArray(config.data.datasets)) {
        config.data.datasets.forEach(function (ds) {
          if (ds.borderSkipped === undefined) ds.borderSkipped = false;
          if (ds.barPercentage === undefined) ds.barPercentage = 0.68;
          if (ds.categoryPercentage === undefined) ds.categoryPercentage = 0.78;
        });
      }
    }
    state.charts[id] = new Chart(el, config);
    return state.charts[id];
  }

  // Shared Filtered Selectors (Single Source of Truth)
  function getActiveStoreIds() {
    return (D.store_directory || [])
      .filter(function (s) {
        if (state.zoneId !== "ALL" && s.zone_id !== state.zoneId) return false;
        if (state.storeId !== "ALL" && s.store_id !== state.storeId) return false;
        return true;
      })
      .map(function (s) { return s.store_id; });
  }

  function matchesFilters(row, withDate) {
    if (withDate && (row.date_ist < state.startDate || row.date_ist > state.endDate)) return false;
    if (state.zoneId !== "ALL" && row.zone_id !== state.zoneId) return false;
    if (state.storeId !== "ALL" && row.store_id !== state.storeId) return false;
    return true;
  }

  function getFilteredDailyOrders() {
    return (D.daily_store_metrics || []).filter(function (r) { return matchesFilters(r, true); });
  }

  function getFilteredDailyWeather() {
    return (D.daily_weather_metrics || []).filter(function (r) { return matchesFilters(r, true); });
  }

  function getFilteredInventoryDaily() {
    return (D.inventory_daily_store_category || []).filter(function (r) { return matchesFilters(r, true); });
  }

  function getFilteredStoreItems(arr) {
    return (arr || []).filter(function (r) { return matchesFilters(r, false); });
  }

  function isDefaultFilterScope() {
    return state.startDate === MIN_DATE && state.endDate === MAX_DATE && state.zoneId === "ALL" && state.storeId === "ALL";
  }

  function describeCurrentScope() {
    var dateTxt = state.startDate === state.endDate
      ? formatDateDisplay(state.startDate)
      : formatShortDate(state.startDate) + " \u2013 " + formatDateDisplay(state.endDate);
    var locTxt = state.storeId !== "ALL"
      ? storeName(state.storeId) + " (" + territoryName(storeMap[state.storeId].zone_id) + ")"
      : state.zoneId !== "ALL"
      ? territoryName(state.zoneId)
      : "All 8 Dark Stores (5 Territories)";
    return locTxt + " \u00B7 " + dateTxt;
  }

  // Popover Management with Keyboard + Focus Restoration
  var activePopover = null;
  var activeTrigger = null;

  function positionPopover(popId, btnId) {
    var pop = document.getElementById(popId);
    var btn = document.getElementById(btnId);
    if (!pop || !btn) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var rect = btn.getBoundingClientRect();

    if (vw <= 767 && popId !== "themePopover") {
      pop.style.left = "12px";
      pop.style.right = "12px";
      pop.style.width = "auto";
      var mobTop = Math.max(12, Math.min(rect.bottom + 6, Math.max(12, vh - 220)));
      pop.style.top = mobTop + "px";
      pop.style.maxHeight = Math.max(200, vh - mobTop - 12) + "px";
      return;
    }

    pop.style.right = "";
    pop.style.width = "";
    var popW = pop.offsetWidth || (popId === "dateCalendarPopover" ? 560 : popId === "themePopover" ? 190 : 300);
    var sidebarVisible = vw > 960;
    var sidebarEl = document.getElementById("sidebar");
    var sidebarW = sidebarVisible && sidebarEl ? sidebarEl.getBoundingClientRect().width : 0;
    var minLeft = sidebarVisible ? sidebarW + 12 : 12;
    var maxLeft = Math.max(minLeft, vw - popW - 12);

    var desiredLeft = popId === "themePopover" ? rect.right - popW : rect.left;
    var clampedLeft = Math.max(popId === "themePopover" ? 12 : minLeft, Math.min(desiredLeft, maxLeft));

    var estH = Math.min(pop.scrollHeight || 380, vh - 24);
    var desiredTop = rect.bottom + 6;
    if (desiredTop + estH > vh - 12 && rect.top - estH - 6 >= 12) {
      desiredTop = rect.top - estH - 6;
    } else {
      desiredTop = Math.max(12, Math.min(desiredTop, vh - 140));
    }

    pop.style.left = Math.round(clampedLeft) + "px";
    pop.style.top = Math.round(desiredTop) + "px";
    pop.style.maxHeight = Math.max(160, vh - desiredTop - 12) + "px";
  }

  function closeAllPopovers(restoreFocus) {
    ["dateCalendarPopover", "zonePopover", "storePopover", "themePopover"].forEach(function (pid) {
      var el = document.getElementById(pid);
      if (el) el.hidden = true;
    });
    ["dateFilterBtn", "zoneFilterBtn", "storeFilterBtn", "themeMenuBtn"].forEach(function (bid) {
      var btn = document.getElementById(bid);
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (restoreFocus && activeTrigger) activeTrigger.focus();
    activePopover = null;
    activeTrigger = null;
  }

  function openPopover(popId, btnId) {
    var wasSame = activePopover === popId;
    closeAllPopovers(false);
    if (wasSame) return;
    var pop = document.getElementById(popId);
    var btn = document.getElementById(btnId);
    if (!pop || !btn) return;
    pop.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    activePopover = popId;
    activeTrigger = btn;
    positionPopover(popId, btnId);
  }

  document.addEventListener("click", function (ev) {
    if (!activePopover) return;
    var pop = document.getElementById(activePopover);
    if (ev.target && ev.target.isConnected === false) return;
    var path = typeof ev.composedPath === "function" ? ev.composedPath() : [];
    var inPop = pop && (pop.contains(ev.target) || path.indexOf(pop) !== -1);
    var inTrigger = activeTrigger && (activeTrigger.contains(ev.target) || path.indexOf(activeTrigger) !== -1);
    if (pop && !inPop && activeTrigger && !inTrigger) {
      closeAllPopovers(false);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      var methModal = document.getElementById("methodologyModal");
      if (methModal && !methModal.hidden) {
        methModal.hidden = true;
        document.getElementById("openMethodologyBtn").focus();
        return;
      }
      if (activePopover) {
        closeAllPopovers(true);
        return;
      }
      if (appShell && appShell.classList.contains("mobile-open")) {
        setMobileNav(false);
        document.getElementById("mobileNavBtn").focus();
      }
    }
  });

  // Custom Date Range Calendar Renderer (Jun & Jul 2025)
  function renderCalendarGrid() {
    var draftBox = document.getElementById("calDraftSummary");
    var daysCount = allDates.filter(function (dt) { return dt >= state.draftStart && dt <= state.draftEnd; }).length;
    draftBox.textContent = "Draft Selection: " + formatDateDisplay(state.draftStart) + " \u2192 " + formatDateDisplay(state.draftEnd) + " (" + daysCount + (daysCount === 1 ? " day" : " days") + ")";

    var months = [
      { year: 2025, monthIdx: 5, label: "June 2025", totalDays: 30, firstDow: new Date(2025, 5, 1).getDay() },
      { year: 2025, monthIdx: 6, label: "July 2025", totalDays: 31, firstDow: new Date(2025, 6, 1).getDay() },
    ];

    document.getElementById("calMonthsGrid").innerHTML = months
      .map(function (m) {
        var cells = [];
        for (var b = 0; b < m.firstDow; b++) cells.push("<span></span>");
        for (var d = 1; d <= m.totalDays; d++) {
          var iso = m.year + "-" + String(m.monthIdx + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
          var disabled = iso < MIN_DATE || iso > MAX_DATE;
          var inRange = !disabled && iso >= state.draftStart && iso <= state.draftEnd;
          var isEdge = !disabled && (iso === state.draftStart || iso === state.draftEnd);
          var cls = "cal-day" + (inRange ? " in-range" : "") + (isEdge ? " range-edge" : "");
          cells.push(
            "<button type='button' class='" + cls + "' data-iso='" + iso + "'" +
            (disabled ? " disabled aria-disabled='true'" : "") +
            " aria-label='" + formatDateDisplay(iso) + (disabled ? " (outside dataset)" : "") + "'" +
            " aria-pressed='" + inRange + "'>" + d + "</button>"
          );
        }
        return (
          "<div class='cal-month'>" +
          "<div class='cal-month-title'>" + esc(m.label) + "</div>" +
          "<div class='cal-weekdays'><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span></div>" +
          "<div class='cal-days'>" + cells.join("") + "</div>" +
          "</div>"
        );
      })
      .join("");

    document.querySelectorAll("#calMonthsGrid .cal-day:not(:disabled)").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var clicked = btn.dataset.iso;
        if (state.pickingEdge === "start") {
          state.draftStart = clicked;
          state.draftEnd = clicked;
          state.pickingEdge = "end";
        } else {
          if (clicked < state.draftStart) {
            state.draftEnd = state.draftStart;
            state.draftStart = clicked;
          } else {
            state.draftEnd = clicked;
          }
          state.pickingEdge = "start";
        }
        renderCalendarGrid();
        var nextBtn = document.querySelector("#calMonthsGrid .cal-day[data-iso='" + clicked + "']");
        if (nextBtn) nextBtn.focus();
      });
    });
  }

  document.getElementById("dateFilterBtn").addEventListener("click", function () {
    state.draftStart = state.startDate;
    state.draftEnd = state.endDate;
    state.pickingEdge = "start";
    renderCalendarGrid();
    openPopover("dateCalendarPopover", "dateFilterBtn");
  });

  document.getElementById("closeDateBtn").addEventListener("click", function () { closeAllPopovers(true); });
  document.getElementById("calCancelBtn").addEventListener("click", function () { closeAllPopovers(true); });
  document.getElementById("calResetBtn").addEventListener("click", function (ev) {
    ev.stopPropagation();
    state.draftStart = MIN_DATE;
    state.draftEnd = MAX_DATE;
    state.pickingEdge = "start";
    renderCalendarGrid();
  });
  document.getElementById("calApplyBtn").addEventListener("click", function () {
    state.startDate = state.draftStart;
    state.endDate = state.draftEnd;
    syncFilterPills();
    closeAllPopovers(true);
    renderCurrentRoute();
  });

  document.querySelectorAll(".preset-btn").forEach(function (pb) {
    pb.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var k = pb.dataset.preset;
      if (k === "all") { state.draftStart = MIN_DATE; state.draftEnd = MAX_DATE; }
      else if (k === "first_12") { state.draftStart = allDates[0]; state.draftEnd = allDates[11] || MAX_DATE; }
      else if (k === "last_13") { state.draftStart = allDates[12] || MIN_DATE; state.draftEnd = MAX_DATE; }
      else if (k === "last_7") { state.draftStart = allDates[Math.max(0, allDates.length - 7)]; state.draftEnd = MAX_DATE; }
      else if (k === "single_peak") { state.draftStart = "2025-07-02"; state.draftEnd = "2025-07-02"; }
      state.pickingEdge = "start";
      renderCalendarGrid();
    });
  });

  // Searchable Accessible Territory & Store Popovers
  function renderZoneOptions() {
    var q = (document.getElementById("zoneSearchInput").value || "").toLowerCase().trim();
    var opts = [{ zone_id: "ALL", display_name: "All 5 Territories", locality_scope: "All 8 Ahmedabad dark stores" }].concat(D.territory_directory || []);
    var filtered = opts.filter(function (o) {
      return !q || o.display_name.toLowerCase().includes(q) || (o.locality_scope || "").toLowerCase().includes(q);
    });
    var listEl = document.getElementById("zoneOptionsList");
    listEl.innerHTML = filtered.length
      ? filtered.map(function (o) {
          var sel = state.zoneId === o.zone_id;
          return (
            "<button type='button' class='select-option' role='option' aria-selected='" + sel + "' data-zone='" + esc(o.zone_id) + "'>" +
            "<span>" + esc(o.display_name) + "<span class='opt-sub'>" + esc(o.locality_scope) + "</span></span>" +
            (sel ? "<span>\u2713</span>" : "") +
            "</button>"
          );
        }).join("")
      : "<div class='opt-sub' style='padding:10px;'>No territories match your search.</div>";

    listEl.querySelectorAll("[data-zone]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.zoneId = b.dataset.zone;
        // Predictably clear incompatible store selection when changing territory
        if (state.storeId !== "ALL" && storeMap[state.storeId] && state.zoneId !== "ALL" && storeMap[state.storeId].zone_id !== state.zoneId) {
          state.storeId = "ALL";
        }
        syncFilterPills();
        closeAllPopovers(true);
        renderCurrentRoute();
      });
    });
  }

  function renderStoreOptions() {
    var q = (document.getElementById("storeSearchInput").value || "").toLowerCase().trim();
    var allowed = (D.store_directory || []).filter(function (s) {
      return state.zoneId === "ALL" || s.zone_id === state.zoneId;
    });
    var opts = [{ store_id: "ALL", display_name: "All " + allowed.length + " Stores", zone_id: state.zoneId }].concat(allowed);
    var filtered = opts.filter(function (o) {
      return !q || o.display_name.toLowerCase().includes(q) || territoryName(o.zone_id).toLowerCase().includes(q);
    });
    var listEl = document.getElementById("storeOptionsList");
    listEl.innerHTML = filtered.length
      ? filtered.map(function (o) {
          var sel = state.storeId === o.store_id;
          var sub = o.store_id === "ALL" ? "Includes all stores in current territory" : territoryName(o.zone_id);
          return (
            "<button type='button' class='select-option' role='option' aria-selected='" + sel + "' data-store='" + esc(o.store_id) + "'>" +
            "<span>" + esc(o.display_name) + "<span class='opt-sub'>" + esc(sub) + "</span></span>" +
            (sel ? "<span>\u2713</span>" : "") +
            "</button>"
          );
        }).join("")
      : "<div class='opt-sub' style='padding:10px;'>No stores match your search.</div>";

    listEl.querySelectorAll("[data-store]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.storeId = b.dataset.store;
        syncFilterPills();
        closeAllPopovers(true);
        renderCurrentRoute();
      });
    });
  }

  document.getElementById("zoneFilterBtn").addEventListener("click", function () {
    document.getElementById("zoneSearchInput").value = "";
    renderZoneOptions();
    openPopover("zonePopover", "zoneFilterBtn");
    document.getElementById("zoneSearchInput").focus();
  });
  document.getElementById("zoneSearchInput").addEventListener("input", renderZoneOptions);

  document.getElementById("storeFilterBtn").addEventListener("click", function () {
    document.getElementById("storeSearchInput").value = "";
    renderStoreOptions();
    openPopover("storePopover", "storeFilterBtn");
    document.getElementById("storeSearchInput").focus();
  });
  document.getElementById("storeSearchInput").addEventListener("input", renderStoreOptions);

  function resetAllFilters() {
    state.startDate = MIN_DATE;
    state.endDate = MAX_DATE;
    state.zoneId = "ALL";
    state.storeId = "ALL";
    syncFilterPills();
    renderCurrentRoute();
  }
  document.getElementById("globalResetBtn").addEventListener("click", resetAllFilters);

  function syncFilterPills() {
    document.getElementById("dateFilterValue").textContent =
      state.startDate === state.endDate
        ? formatDateDisplay(state.startDate)
        : formatShortDate(state.startDate) + " \u2013 " + formatDateDisplay(state.endDate);
    document.getElementById("zoneFilterValue").textContent =
      state.zoneId === "ALL" ? "All 5 Clusters" : territoryName(state.zoneId);
    var countAllowed = (D.store_directory || []).filter(function (s) {
      return state.zoneId === "ALL" || s.zone_id === state.zoneId;
    }).length;
    document.getElementById("storeFilterValue").textContent =
      state.storeId === "ALL" ? "All " + countAllowed + " Stores" : storeName(state.storeId);
    document.getElementById("globalResetBtn").hidden = isDefaultFilterScope();
  }

  // Theme Manager (Light / Dark / System)
  function applyTheme(pref) {
    state.themePref = pref;
    var sysDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var resolved = pref === "system" ? (sysDark ? "dark" : "light") : pref;
    document.documentElement.classList.add("theme-switching");
    document.documentElement.classList.toggle("dark", resolved === "dark");
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePref = pref;
    void document.documentElement.offsetHeight;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        document.documentElement.classList.remove("theme-switching");
      });
    });
    try { localStorage.setItem("quickpulse_ui_theme", pref); } catch (e) { void e; }

    var lbl = pref === "light" ? "Theme: Light" : pref === "dark" ? "Theme: Dark" : "Theme: System (" + (resolved === "dark" ? "Dark" : "Light") + ")";
    document.getElementById("themeTriggerLabel").textContent = lbl;
    document.getElementById("themeTriggerIcon").innerHTML = resolved === "dark"
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

    document.querySelectorAll("[data-theme-choice]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(btn.dataset.themeChoice === pref));
    });
  }

  document.getElementById("themeMenuBtn").addEventListener("click", function () {
    openPopover("themePopover", "themeMenuBtn");
  });
  document.querySelectorAll("[data-theme-choice]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.dataset.themeChoice);
      closeAllPopovers(true);
      renderCurrentRoute();
    });
  });
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (state.themePref === "system") {
        applyTheme("system");
        renderCurrentRoute();
      }
    });
  }

  // Sidebar & Mobile Navigation
  var appShell = document.getElementById("appShell");
  var backdrop = document.getElementById("mobileBackdrop");
  var collapseBtn = document.getElementById("collapseSidebarBtn");
  collapseBtn.addEventListener("click", function () {
    var col = appShell.classList.toggle("sidebar-collapsed");
    collapseBtn.setAttribute("aria-expanded", String(!col));
    collapseBtn.setAttribute("aria-label", col ? "Expand navigation sidebar" : "Collapse navigation sidebar");
    if (activePopover && activeTrigger) positionPopover(activePopover, activeTrigger.id);
  });
  function setMobileNav(open) {
    appShell.classList.toggle("mobile-open", open);
    backdrop.hidden = !open;
    document.getElementById("mobileNavBtn").setAttribute("aria-expanded", String(open));
  }
  document.getElementById("mobileNavBtn").addEventListener("click", function () {
    setMobileNav(!appShell.classList.contains("mobile-open"));
  });
  var mobileCloseBtn = document.getElementById("mobileCloseBtn");
  function syncMobileCloseVisibility() {
    if (!mobileCloseBtn) return;
    var isDesktop = window.innerWidth > 960;
    mobileCloseBtn.hidden = isDesktop;
    mobileCloseBtn.style.display = isDesktop ? "none" : "grid";
  }
  syncMobileCloseVisibility();
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", function () {
      setMobileNav(false);
      document.getElementById("mobileNavBtn").focus();
    });
  }
  backdrop.addEventListener("click", function () { setMobileNav(false); });
  window.addEventListener("resize", function () {
    syncMobileCloseVisibility();
    if (window.innerWidth > 960 && appShell.classList.contains("mobile-open")) {
      setMobileNav(false);
    }
    if (activePopover && activeTrigger) {
      positionPopover(activePopover, activeTrigger.id);
    }
    Object.keys(state.charts).forEach(function (cid) {
      if (state.charts[cid] && typeof state.charts[cid].resize === "function") {
        state.charts[cid].resize();
      }
    });
  });

  // Routing & Browser Back/Forward Sync
  var routeRenderers = {};

  function registerRouteRenderer(routeKey, fn) {
    routeRenderers[routeKey] = fn;
  }

  function renderCurrentRoute() {
    destroyAllCharts();
    var fn = routeRenderers[state.route];
    if (fn) fn();
  }

  function navigateTo(routeKey, pushHash) {
    if (routeKey === "assistant") routeKey = "ai-insights";
    if (!ROUTES[routeKey]) routeKey = "overview";
    state.route = routeKey;
    if (pushHash !== false && window.location.hash !== "#" + routeKey) {
      try {
        window.history.pushState({ route: routeKey }, "", "#" + routeKey);
      } catch {
        window.location.hash = routeKey;
      }
    }

    document.querySelectorAll(".nav-link[data-route]").forEach(function (btn) {
      var active = btn.dataset.route === routeKey;
      btn.classList.toggle("active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    var meta = ROUTES[routeKey];
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.sub;
    document.getElementById("filterCluster").style.display = meta.showFilters ? "flex" : "none";
    var mainWs = document.getElementById("mainWorkspace");
    if (mainWs) mainWs.classList.toggle("assistant-mode", routeKey === "ai-insights");
    if (appShell) appShell.classList.toggle("assistant-open", routeKey === "ai-insights");
    var newChatBtn = document.getElementById("headerNewChatBtn");
    if (newChatBtn) newChatBtn.hidden = routeKey !== "ai-insights";

    Object.keys(ROUTES).forEach(function (rk) {
      var sec = document.getElementById("view-" + rk);
      if (sec) sec.hidden = rk !== routeKey;
    });

    setMobileNav(false);
    closeAllPopovers(false);
    renderCurrentRoute();
  }

  document.querySelectorAll(".nav-link[data-route]").forEach(function (btn) {
    btn.addEventListener("click", function () { navigateTo(btn.dataset.route, true); });
  });
  document.getElementById("brandHomeLink").addEventListener("click", function (ev) {
    ev.preventDefault();
    navigateTo("overview", true);
  });

  function syncRouteFromUrl() {
    var h = (window.location.hash || "").replace(/^#/, "") || "overview";
    if (h === "assistant") h = "ai-insights";
    if (!ROUTES[h]) h = "overview";
    if (h !== state.route) navigateTo(h, false);
  }
  window.addEventListener("hashchange", syncRouteFromUrl);
  window.addEventListener("popstate", syncRouteFromUrl);

  window.QP = {
    D: D,
    state: state,
    MIN_DATE: MIN_DATE,
    MAX_DATE: MAX_DATE,
    esc: esc,
    inr: inr,
    pct: pct,
    formatDateDisplay: formatDateDisplay,
    formatShortDate: formatShortDate,
    storeName: storeName,
    territoryName: territoryName,
    shortTerritoryName: shortTerritoryName,
    toTitleCase: toTitleCase,
    territoryLocality: territoryLocality,
    storeMap: storeMap,
    chartColors: chartColors,
    mountChart: mountChart,
    getActiveStoreIds: getActiveStoreIds,
    getFilteredDailyOrders: getFilteredDailyOrders,
    getFilteredDailyWeather: getFilteredDailyWeather,
    getFilteredInventoryDaily: getFilteredInventoryDaily,
    getFilteredStoreItems: getFilteredStoreItems,
    isDefaultFilterScope: isDefaultFilterScope,
    describeCurrentScope: describeCurrentScope,
    resetAllFilters: resetAllFilters,
    registerRouteRenderer: registerRouteRenderer,
    renderCurrentRoute: renderCurrentRoute,
    navigateTo: navigateTo,
    applyTheme: applyTheme,
    syncFilterPills: syncFilterPills,
  };
})();
