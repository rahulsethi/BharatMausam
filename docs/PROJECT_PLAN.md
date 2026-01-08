# Project plan — Mausam Minimal — India-first Weather (IMD baseline)

## 1) Product goal

Build a **minimalist, high-trust, India-first weather product** that:

- Uses **IMD as the authoritative baseline** where possible
- Improves usefulness in remote/complex terrain (e.g., Himalayas) via **multi-source blending + terrain-aware correction**
- Presents weather as:
  - **“Now”**
  - **“Next”**
  - **“What matters (alerts/hazards)”**
  - **“Why (short narrative, sources linked)”**
- Works in **Indian languages** with graceful typography, units, and date/time formatting

## 2) Principles

- **Minimal UI, maximal clarity:** fewer screens, fewer numbers, more meaning.
- **Always show sources:** every chart/card should indicate where it came from.
- **Don’t pretend certainty:** show confidence/coverage indicators in sparse-data regions.
- **Avoid paywalls early:** prefer open/public APIs; add paid providers only if needed later.
- **Web-first architecture:** everything designed to be reused by mobile clients later.

## 3) Phases

### Phase A — v0.1 (MVP)
- Responsive web app (Mantine UI)
- Location: current GPS + search
- Weather: current + daily forecast (IMD connector; fallback provider for development)
- “Sources” page explaining what data is being used
- Basic alert plumbing (UI placeholders + data contract; optional real feed integration if feasible)

### Phase B — v0.2–v0.4 (India-first usefulness)
- CAP alerts ingestion & normalization (NDMA/IMD CAP where available)
- Air quality (CPCB)
- Rainfall tiles (district/state)
- “Weather story” card (LLM summarization **with citations**; non-hallucination guardrails)
- Caching + reliability work

### Phase C — v0.5–v0.8 (Himalayas + hazards)
- Himalayas module: snowfall risk, freezing level, ridge winds, avalanche bulletin summaries
- Satellite layers (MOSDAC)
- Flood/forest-fire hazard overlays where practical
- User notification preferences (web push)

### Phase D — v1.0 (polish + mobile)
- PWA hardened (offline basics, installability)
- Mobile apps (React Native or native shells) using the same backend APIs
- Observability, SLOs, cost controls

## 4) Team roles (even if you’re solo)

- **Product/UX:** screens, information hierarchy, language/typography choices
- **Data/Backend:** connectors, caching, normalization
- **Frontend:** Mantine components, state/query, maps
- **AI:** summarization/translation guardrails, prompt design, eval harness
- **Ops:** deployment, IP whitelisting, monitoring

## 5) “Definition of done” for major milestones

### v0.1 done means
- Home screen loads in < 2s on decent mobile network
- Location works (GPS + search)
- Weather shows current + 7 days
- Each card shows **Source** + **Last updated**
- Clear fallback behavior when IMD APIs are unreachable
- A basic test suite runs in CI (lint + unit tests)

## 6) Key risks & mitigations

- **IMD access gated (IP whitelist):**
  - Mitigation: backend broker with fixed egress IP; mock provider for dev.
- **Mountain accuracy:**
  - Mitigation: elevation-aware correction + multi-source blend + uncertainty UI.
- **API reliability / rate limits:**
  - Mitigation: caching, retries, backoff, stale-while-revalidate.
- **LLM hallucinations:**
  - Mitigation: retrieval-first prompts, quotes/snippets, structured output, refusal policies.
