# Roadmap (living document)

## v0.1 — MVP web app (2–4 weeks of focused work)
- Minimal UI shell (Mantine + routing)
- Location: GPS + search
- Weather: current + daily (IMD connector + fallback)
- Sources page
- Basic alerts plumbing (data model + placeholder UI)
- Basic QA + tests

## v0.2 — India-first alerts (2–3 weeks)
- CAP ingestion (NDMA/IMD where accessible)
- Alert subscription preferences (location-based)
- Alert feed UI (filter by severity, time, district)

## v0.3 — AQI + rainfall (2–3 weeks)
- CPCB AQI integration
- District/state rainfall tiles
- “Today’s risk” summary card

## v0.4 — Weather story (2–4 weeks)
- Bulletin ingestion pipeline
- LLM summarizer + translation
- A/B test: “story” card vs no story

## v0.5 — Satellite view (2–4 weeks)
- MOSDAC imagery layers
- Lightweight map with time slider (optional)

## v0.6 — Himalayas v1 (3–6 weeks)
- Snow/freezing level + ridge wind views
- Avalanche bulletin summaries
- Mountain-specific confidence display

## v0.7 — Hazards expansions (3–6 weeks)
- Flood advisories/forecasts overlays
- Forest fire alerts overlays
- Heat/cold-wave special mode

## v0.8–v1.0 — PWA + mobile readiness (6–10 weeks)
- Offline basics
- Web push notifications
- Mobile clients (RN/native) using same backend
