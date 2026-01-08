# Localization (India)

## v0.1 approach
- UI strings via a simple i18n dictionary (`en`, `hi`).
- Date/time formatting via Intl APIs.
- Units: °C, km/h, mm, hPa.

## Later improvements
- Support Indian languages beyond Hindi:
  - Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu
- Font strategy:
  - choose high-legibility Devanagari + regional fonts
- Language fallback:
  - If a string is missing, fall back to English

## LLM translation (later)
- Always keep a “human readable” fallback string
- Never translate hazard severity labels incorrectly; prefer fixed glossary
