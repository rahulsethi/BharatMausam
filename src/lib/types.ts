export type Location = {
  name: string;
  lat: number;
  lon: number;
  country?: string;
  admin1?: string; // state
  admin2?: string; // district
  timezone?: string;
};

export type CurrentWeather = {
  tempC: number;
  feelsLikeC?: number;
  conditionText?: string;
  windKph?: number;
  windDirDeg?: number;
  humidityPct?: number;
  pressureHpa?: number;
  updatedAtISO: string;
  source: string;
};

export type DailyForecastDay = {
  dateISO: string; // YYYY-MM-DD
  tMaxC: number;
  tMinC: number;
  precipMm?: number;
  precipProbPct?: number;
  conditionText?: string;
};

export type DailyForecast = {
  days: DailyForecastDay[];
  source: string;
  issuedAtISO?: string;
};

export type WeatherResponse = {
  location: Location;
  current: CurrentWeather;
  daily: DailyForecast;
  meta?: {
    providerAttempted?: string[];
    debugRaw?: unknown;
  };
};


export type Alert = {
  id: string;
  title: string;
  severity?: 'Minor' | 'Moderate' | 'Severe' | 'Extreme';
  certainty?: 'Observed' | 'Likely' | 'Possible' | 'Unlikely';
  effectiveAtISO?: string;
  expiresAtISO?: string;
  areas?: string[];
  description?: string;
  instruction?: string;
  source: string;
  url?: string;
};

export type AlertFeed = {
  alerts: Alert[];
  updatedAtISO: string;
  source: string;
};
