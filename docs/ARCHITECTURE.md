# Architecture

## High-level
Web app first, but designed like a platform:

- **Frontend:** Next.js (React) + Mantine UI
- **Backend broker:** Next.js route handlers (API endpoints) — can later be extracted into a dedicated service
- **Provider layer:** plug-in modules for IMD, CPCB, CAP alerts, MOSDAC, etc.
- **Normalization layer:** converts provider-specific payloads into stable internal contracts
- **Caching:** in-memory (v0.1), Redis later
- **Storage:** none in v0.1; later Postgres for cached alerts/stations/bulletins

## Why a backend broker?
Some government APIs require **IP whitelisting** or need API keys you don’t want in the browser.
So: browser → your backend → IMD/CPCB/etc.

## Module layout (recommended)

- `src/app/*` UI routes
- `src/app/api/*` Backend API routes (server)
- `src/server/providers/*` Provider connectors (IMD, fallback, etc.)
- `src/server/normalizers/*` Provider → internal schema conversion
- `src/server/cache/*` caching primitives
- `src/lib/*` shared types/utils used by both client & server

## Internal contracts
See `DATA_CONTRACTS.md`.

## Future extraction
When you later build mobile apps:
- Keep backend endpoints stable.
- Mobile clients call the same `/api/*` endpoints.
- Optionally move backend to a separate domain/service once scaling demands it.

## Reliability patterns
- Timeouts + retry/backoff
- Cache: stale-while-revalidate
- Circuit breaker: if provider errors spike, fall back automatically
- Observability: request IDs, provider latency metrics

## Security patterns
- Never expose provider keys to client
- Strict CORS for API routes
- Rate limit endpoints (basic in v0.1; robust later)
