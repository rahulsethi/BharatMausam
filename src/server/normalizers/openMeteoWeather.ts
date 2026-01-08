import type { WeatherResponse } from '@/src/lib/types';
import type { OpenMeteoRaw } from '@/src/server/providers/openmeteo';

export function normalizeOpenMeteo(raw: OpenMeteoRaw, locationName: string): WeatherResponse {
  const updatedAtISO = raw.current?.time ?? new Date().toISOString();

  const days = (raw.daily?.time ?? []).map((d, i) => ({
    dateISO: d,
    tMaxC: raw.daily?.temperature_2m_max?.[i] ?? NaN,
    tMinC: raw.daily?.temperature_2m_min?.[i] ?? NaN,
    precipMm: raw.daily?.precipitation_sum?.[i],
  }));

  return {
    location: {
      name: locationName,
      lat: raw.latitude,
      lon: raw.longitude,
      timezone: raw.timezone,
      country: 'IN',
    },
    current: {
      tempC: raw.current?.temperature_2m ?? NaN,
      windKph: raw.current?.wind_speed_10m,
      windDirDeg: raw.current?.wind_direction_10m,
      updatedAtISO,
      source: 'OpenMeteo',
    },
    daily: {
      days,
      source: 'OpenMeteo',
      issuedAtISO: updatedAtISO,
    },
  };
}
