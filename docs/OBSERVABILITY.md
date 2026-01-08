# Observability

## Metrics to track
- Provider latency (p50/p95)
- Provider error rates
- Cache hit ratio
- Requests per minute
- Time-to-first-byte (TTFB) for web

## Logging
- Assign a request ID to each inbound API request
- Log provider name + endpoint + latency + status
- Never log secrets or full personal location history

## Alerts (ops)
- “Provider down” alert (IMD unreachable for > N minutes)
- “Error spike” alert
