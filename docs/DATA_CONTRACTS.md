# Data contracts (internal)

These are the **stable shapes** the UI depends on. Providers can change; these contracts should not.

## 1) Location
```ts
type Location = {
  name: string;           // display name (e.g., "Kalgha, Himachal Pradesh")
  lat: number;
  lon: number;
  country?: string;       // "IN"
  admin1?: string;        // state
  admin2?: string;        // district
  timezone?: string;      // IANA if known
}
```

## 2) Current weather
```ts
type CurrentWeather = {
  tempC: number;
  feelsLikeC?: number;
  conditionText?: string;   // "Clear"
  windKph?: number;
  windDirDeg?: number;
  humidityPct?: number;
  pressureHpa?: number;
  updatedAtISO: string;     // ISO timestamp
  source: string;           // "IMD" | "OpenMeteo" | etc.
}
```

## 3) Daily forecast
```ts
type DailyForecastDay = {
  dateISO: string;          // YYYY-MM-DD
  tMaxC: number;
  tMinC: number;
  precipMm?: number;
  precipProbPct?: number;
  conditionText?: string;
}
type DailyForecast = {
  days: DailyForecastDay[];
  source: string;
  issuedAtISO?: string;
}
```

## 4) Alerts
CAP-based normalization for later:
```ts
type Alert = {
  id: string;
  title: string;
  severity?: "Minor"|"Moderate"|"Severe"|"Extreme";
  certainty?: "Observed"|"Likely"|"Possible"|"Unlikely";
  effectiveAtISO?: string;
  expiresAtISO?: string;
  areas?: string[];         // districts/states
  description?: string;
  instruction?: string;
  source: string;           // "SACHET" | "IMD CAP" | etc.
  url?: string;
}
type AlertFeed = {
  alerts: Alert[];
  updatedAtISO: string;
  source: string;
}
```

## 5) Air quality (later)
```ts
type AirQuality = {
  aqi: number;
  category?: string;
  pm25?: number;
  pm10?: number;
  o3?: number;
  no2?: number;
  so2?: number;
  co?: number;
  observedAtISO?: string;
  source: string;           // "CPCB"
}
```
