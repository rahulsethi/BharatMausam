import type { WeatherResponse } from '@/src/lib/types';
import type { ImdRawCityWeatherLoc } from '@/src/server/providers/imd';

/**
 * IMD payload schema can vary over time. This normalizer is intentionally defensive.
 * The first time you get access, log the raw payload (server-side) and map the fields here.
 */
function pickNumber(obj: any, keys: string[]): number | undefined {
  for (const k of keys) {
    const v = obj?.[k];
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string') {
      const n = Number(v);
      if (Number.isFinite(n)) return n;
    }
  }
  return undefined;
}

function pickString(obj: any, keys: string[]): string | undefined {
  for (const k of keys) {
    const v = obj?.[k];
    if (typeof v === 'string' && v.trim()) return v;
  }
  return undefined;
}

/**
 * Best-effort normalizer:
 * - attempts common field names like temp/temperature, maxtemp/max_temp, etc.
 * - if daily forecast array exists, map it
 */
export function normalizeImd(raw: ImdRawCityWeatherLoc, lat: number, lon: number, locationName: string): WeatherResponse {
  const r: any = raw as any;

  const updatedAtISO =
    pickString(r, ['updatedAt', 'updated_at', 'time', 'timestamp', 'date_time']) ?? new Date().toISOString();

  const tempC = pickNumber(r, ['temp', 'temperature', 't', 'tempC']) ?? NaN;
  const feelsLikeC = pickNumber(r, ['feels_like', 'feelsLike', 'apparent_temperature']);
  const windKph = pickNumber(r, ['wind', 'wind_kph', 'wind_speed', 'windSpeed']);
  const humidityPct = pickNumber(r, ['humidity', 'rh', 'relative_humidity']);

  // Daily forecast is highly schema-dependent; try common patterns.
  const dailyArr: any[] =
    (Array.isArray(r?.forecast) && r.forecast) ||
    (Array.isArray(r?.daily) && r.daily) ||
    (Array.isArray(r?.data) && r.data) ||
    [];

  const days = dailyArr
    .map((d: any) => {
      const dateISO = pickString(d, ['date', 'dt', 'day', 'valid_date']);
      const tMaxC = pickNumber(d, ['tmax', 'max', 'maxtemp', 'max_temp', 'temp_max']);
      const tMinC = pickNumber(d, ['tmin', 'min', 'mintemp', 'min_temp', 'temp_min']);
      if (!dateISO || tMaxC == null || tMinC == null) return null;

      return {
        dateISO: dateISO.length > 10 ? dateISO.slice(0, 10) : dateISO,
        tMaxC,
        tMinC,
        precipMm: pickNumber(d, ['rain', 'rain_mm', 'precip', 'precip_mm']),
        precipProbPct: pickNumber(d, ['pop', 'precip_prob', 'precipProbability']),
        conditionText: pickString(d, ['condition', 'wx', 'weather', 'desc']),
      };
    })
    .filter(Boolean) as any[];

  // If IMD doesn't provide a daily array, at least return current + empty days.
  return {
    location: {
      name: locationName,
      lat,
      lon,
      country: 'IN',
    },
    current: {
      tempC,
      feelsLikeC,
      windKph,
      humidityPct,
      conditionText: pickString(r, ['condition', 'wx', 'weather', 'description', 'sky']),
      updatedAtISO,
      source: 'IMD',
    },
    daily: {
      days,
      source: 'IMD',
      issuedAtISO: updatedAtISO,
    },
  };
}
