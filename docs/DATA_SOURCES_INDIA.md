# Data sources (India-first)

This document is a curated list of high-impact sources to prioritize.

## Baseline: IMD
- Forecast and observation APIs exist but may require **IP whitelisting**.
- Plan: integrate via backend broker; provide fallback provider for development.

### IMD feature buckets
- City/location forecast (lat/lon)
- District warnings / nowcast
- AWS station observations

## Alerts: CAP ecosystem (priority)
- NDMA SACHET aggregates multi-hazard alerts and supports multi-language dissemination.
- IMD CAP feeds exist and can be aggregated by standards-based alert hubs.

## Air quality
- CPCB national AQI dashboards and (where accessible) real-time feeds.

## Rainfall
- IMD rainfall endpoints (district/state-wise).
- State disaster management / monitoring centers (often denser AWS networks).

## Satellite
- MOSDAC / ISRO for satellite imagery & derived products (API-based access, auth required).

## Himalayas / mountains (target for later versions)
- Avalanche bulletins (DRDO)
- Snow cover (satellite snow products)
- Ridge winds + freezing level derived from models & terrain

## State-level candidates to explore (backlog research)
- KSNDMC (Karnataka)
- TGDPS (Telangana)
- KSDMA (Kerala)
- OSDMA (Odisha)
- Others: Maharashtra, Gujarat, Rajasthan monitoring centers (verify access patterns)
