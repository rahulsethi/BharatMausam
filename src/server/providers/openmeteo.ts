import { fetchJson } from '@/src/server/http';

export type OpenMeteoRaw = {
  latitude: number;
  longitude: number;
  timezone: string;
  current?: {
    time: string;
    temperature_2m?: number;
    wind_speed_10m?: number;
    wind_direction_10m?: number;
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum?: number[];
  };
};

/**
 * Open-Meteo is used as a dev-friendly fallback.
 * Docs: https://open-meteo.com/ (no key needed for basic use)
 */
export async function fetchOpenMeteo(lat: number, lon: number): Promise<OpenMeteoRaw> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    timezone: 'auto',
    current: 'temperature_2m,wind_speed_10m,wind_direction_10m',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const res = await fetchJson(url, { timeoutMs: 8000 });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`OpenMeteo error ${res.status}: ${body.slice(0, 200)}`);
  }
  return (await res.json()) as OpenMeteoRaw;
}
