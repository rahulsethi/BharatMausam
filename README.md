# Mausam Minimal — India-first Weather (IMD baseline) — Web app scaffold (v0.1)

This is a Next.js + TypeScript + Mantine scaffold for the **v0.1 MVP**.

## Tech
- Next.js (App Router)
- TypeScript
- Mantine UI
- TanStack Query (data fetching)
- Minimal server-side API broker under `src/app/api/*`

## Quick start

```bash
# choose one: npm / pnpm / yarn
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000

## Environment variables

See `.env.example`.

## Provider behavior

- The app calls **your backend** endpoint: `GET /api/weather?lat=...&lon=...`
- The backend tries the primary provider first:
  - `WEATHER_PRIMARY_PROVIDER=IMD` (default)
- If IMD is unavailable (401/timeout/etc.), it falls back to Open-Meteo (dev-friendly).

## Where to implement IMD specifics
- `src/server/providers/imd.ts` (fetch raw)
- `src/server/normalizers/imdWeather.ts` (map raw → internal contract)
- `src/server/providers/index.ts` (fallback logic)

## Routes
- `/` Home (Now + 7-day)
- `/alerts` Alerts (placeholder)
- `/sources` Sources/status
- `/settings` Settings (placeholder)

_Last updated: 2026-01-07_
