# Security & privacy

## Data minimization
- No user accounts in v0.1
- Store only:
  - last location(s) locally in browser (localStorage)
  - no server-side personal location logs unless required for debugging (and even then, anonymize)

## Secrets
- Provider keys in server env only
- Never ship secrets to client bundles

## Abuse prevention (later)
- Rate limit `/api/*`
- Basic bot protection for expensive endpoints (e.g., satellite tile proxy)
