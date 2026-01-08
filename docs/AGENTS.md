# Agents.md — How to use AI agents in this repo

This file is for Cursor/Gemini (or any coding assistant) so it understands the project constraints.

## Guardrails
- Do not hallucinate data sources.
- Do not add paid APIs without approval.
- Never put secrets in client code.
- Keep UI minimalist (don’t add 10 widgets because you can).

## Working style
1. Start from `DATA_CONTRACTS.md`.
2. When adding a provider:
   - create `provider.ts`
   - add `normalize.ts`
   - add tests with a recorded fixture payload
3. When changing UI:
   - confirm contracts don’t change
   - keep components small and reusable

## Preferred stack
- Next.js + TypeScript
- Mantine UI
- TanStack Query for data fetching & caching
- Zod for runtime validation (recommended)

## Definition of done for a task
- Works locally
- Has at least one test or fixture if it touches provider data
- Updates docs if it changes contracts/config

## Provider fallback rule
If IMD request fails (timeout, 401, 5xx):
- fall back to secondary provider
- attach `source` in response
- log the failure (server-side)
