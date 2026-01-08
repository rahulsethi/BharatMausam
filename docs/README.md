# Mausam Minimal — India-first Weather (IMD baseline) — Docs Pack

This zip contains the planning + engineering documents for building an **India-first, minimalist weather app** with **IMD as the baseline** and a plug-in architecture to add more India-specific sources over time.

**Scope:** Web app first (responsive + PWA-friendly), then later reuse the same data/logic to ship Android/iOS clients.

## What’s inside

- **Project plan & roadmap:** `ROADMAP.md`, `PROJECT_PLAN.md`
- **MVP (v0.1) plan:** `V0.1_MVP_PLAN.md`, `V0.1_TRACKER.md`
- **Architecture & data contracts:** `ARCHITECTURE.md`, `DATA_CONTRACTS.md`
- **Data sources & integration guide:** `DATA_SOURCES_INDIA.md`, `API_INTEGRATION_GUIDE.md`
- **Backlog:** `BACKLOG.md` (+ a Himalayas-focused backlog section)
- **Testing:** `TESTING_STRATEGY.md`
- **Ops/quality:** `OBSERVABILITY.md`, `SECURITY_PRIVACY.md`, `LOCALIZATION.md`
- **Agent instructions:** `AGENTS.md`

## How to use this with the code scaffold

1. Unzip the scaffolding zip into a repo (or use your own repo).
2. Copy the docs folder into the repo root (or keep separate).
3. Start with:
   - `V0.1_MVP_PLAN.md`
   - `ARCHITECTURE.md`
   - `API_INTEGRATION_GUIDE.md`
   - `V0.1_TRACKER.md`

## Versioning

- **v0.1** = MVP web app (clean UI + baseline weather via IMD connector + fallbacks, minimal alerts plumbing).
- Later versions add CAP alerts ingestion, richer India-specific hazard layers, and Himalayas module.

_Last updated: 2026-01-07_
