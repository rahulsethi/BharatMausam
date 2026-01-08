# Testing strategy

## Goals
- Prevent breaking the UI when upstream providers change.
- Ensure “fallback mode” works (IMD unreachable).
- Keep data contracts stable.

## Test layers

### 1) Unit tests (fast)
- Normalizers: raw payload → internal contract
- Provider selection logic
- Cache behavior (stale-while-revalidate)

Suggested tooling:
- Vitest / Jest (choose one)
- Zod schema validation for provider outputs (optional but recommended)

### 2) Integration tests
- Mock provider HTTP responses (MSW or fetch-mock)
- Verify `/api/weather` response shape

### 3) E2E tests (minimal)
- Playwright smoke tests:
  - Home loads
  - Search a location
  - Forecast renders

## Regression tests for “AI” (later)
- Golden set of bulletins + expected structured outputs
- Language quality checks (length, forbidden hallucinations, must cite sources)
