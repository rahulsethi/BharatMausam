# Implementation tracker (project-level)

Use this as a lightweight “board” (update status as you go).

Legend: ✅ done | 🟡 in progress | ⬜ planned | 🔴 blocked

## Platform foundations
- ⬜ Repo setup + CI (lint/test/build)
- ⬜ Env + config patterns
- ⬜ Caching utilities
- ⬜ Observability hooks (logging, request IDs)

## Data sources
- ⬜ IMD connector (forecast by lat/lon)
- ⬜ IMD connector (warnings/nowcast)
- ⬜ Alerts CAP connector (NDMA/IMD CAP)
- ⬜ CPCB AQI connector
- ⬜ MOSDAC imagery connector

## Product features
- ⬜ Minimal UI shell + nav
- ⬜ Location: GPS + search + recents
- ⬜ Home: current + 7-day
- ⬜ Alerts screen
- ⬜ Sources screen
- ⬜ Settings (units + language)

## “AI” features (guardrailed)
- ⬜ Bulletin ingestion
- ⬜ Summarization + translation
- ⬜ Evaluation harness (regression tests for summaries)
