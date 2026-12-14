# QuickPulse AI — Interactive Quick-Commerce Operational Intelligence Console

Credential-free static interactive web application (`index.html`, `styles.css`, `js/state.js`, `js/modules_core.js`, `js/modules_intelligence.js`, `data.js`) backed exclusively by reconciled warehouse, ML, streaming, and counterfactual records (generated via `python -m quickpulse.bi.powerbi_exporter`).

## Modules & Capabilities
1. **Executive Overview:** Headline KPIs, daily order volume & on-time delivery trend charts, responsive dark-store leaderboard (table on desktop, expandable accordion cards on mobile), delivery stage mix, key callouts, and modeled decision impact summary.
2. **Operations Analytics:** Daily Store Operations (`Jun 10 – Jul 4`) vs. Recorded Operations Evaluation (`600` orders), delivery time distribution, stage breakdown by store, busy-hour demand/delays (`IST`), observed weather patterns, and store rider coverage.
3. **Inventory Intelligence:** Strictly isolated `2,200` calibrated stockout snapshots (`Jun 10 – Jul 4`) across `48` Indian grocery SKUs (`CC0`), title-cased category exposure, substitution delay impact, and searchable product restock priorities.
4. **Decision Studio:** QuickPulse Guardrail counterfactual comparison across `6` store situations (`Ahmedabad Monsoon Surge`, `Evening Rider Shortage`, `High Product Shortages`, etc.) and `1,114` unseen holdout orders (including extra-capacity `99.9%` no-action abstention).
5. **QuickPulse AI Assistant:** Conversational business advisor answering delivery, store health (including `53.6%` on-time / `46.4%` late for Gota across completed deliveries), inventory shortage, order contribution vs. margin, and decision strategy questions with follow-up continuity and explicit out-of-scope handling.

- Zero API keys, database URLs, local paths, or internal development labels included.
- Accessible custom date-range calendar popover (`Jun 10 – Jul 4, 2025`), searchable territory/dark-store filters, and Light / Dark / System appearance selector.
- To run local FastAPI + live Gemini tool orchestration alongside the backend:
  ```powershell
  D:\quickpulse-ai\.venv\Scripts\python.exe -m uvicorn quickpulse.api.app:app --host 127.0.0.1 --port 8000
  ```
