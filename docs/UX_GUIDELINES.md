# UX guidelines (minimalist)

## Core layout
- One primary screen: **Now + Next + Alerts**
- Use whitespace, not borders
- Prefer a small number of visual tokens:
  - temperature
  - condition
  - wind
  - precipitation chance
  - alert severity

## Trust UI
- Always show:
  - Updated time
  - Source (IMD / fallback)
- If remote / sparse:
  - show “Coverage: low” with a tooltip: “Nearest station far away / terrain complex”.

## Motion
- Subtle transitions only (fade/slide)
- Avoid heavy animated gauges/dials

## Accessibility
- Color contrast must pass WCAG AA
- Don’t rely on color alone for severity (use icons/labels)
