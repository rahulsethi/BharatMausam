# API integration guide

This is written for development in VS Code (Cursor/Gemini) with a web-first architecture.

## 1) Philosophy: provider connectors + normalizers

Every upstream source gets:
- `provider.ts` — fetches raw data
- `normalize.ts` — converts raw → internal contract
- `index.ts` — exposes a clean function like `getWeatherByLatLon()`

The UI never imports raw provider payload types.

## 2) IMD integration (baseline)

### What you need
- A backend that can call IMD endpoints (some require **IP whitelisting**).
- A fixed public egress IP for production (VM, container with static egress, etc.).

### Suggested integration steps
1. Deploy a small backend (or your Next.js server) with a stable public IP.
2. Request whitelisting from IMD (use their official API list / API Setu entry as reference).
3. Store the chosen endpoints in `src/server/providers/imd.ts`.
4. Normalize the payload into `CurrentWeather` + `DailyForecast`.

### Implementation notes
- Use timeouts (5–8s) and retries (1–2 retries).
- Cache responses per (lat,lon) for 5–10 minutes.
- If IMD fails, fall back to a secondary provider (dev-friendly).

## 3) Alerts integration (CAP-first, later)
- CAP (Common Alerting Protocol) is XML; parse and normalize into the `Alert` contract.
- Start by implementing a “CAP fetch + parse + normalize” pipeline and show it in `/alerts`.

## 4) AQI integration (later)
- CPCB/data.gov APIs may require keys.
- Keep AQI behind a feature flag until credentials are stable.

## 5) Satellite integration (later)
- MOSDAC API access typically requires login/auth; treat as an optional module.

## 6) Environment variables
Define in `.env.local` (never commit secrets):
- `WEATHER_PRIMARY_PROVIDER=IMD|OPEN_METEO`
- `IMD_BASE_URL=...`
- `CPCB_API_KEY=...` (later)
- `ENABLE_ALERTS=0|1`

## 7) Common failure handling UX
- Show “Data unavailable” with:
  - last successful time
  - which provider failed
  - hint: “remote area / sparse stations”
