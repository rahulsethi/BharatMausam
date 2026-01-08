import type { WeatherResponse } from '@/src/lib/types';
import { flags, getPrimaryProvider } from '@/src/lib/config';
import { MemoryCache } from '@/src/server/cache/memoryCache';
import { fetchImdCityWeatherByLatLon } from '@/src/server/providers/imd';
import { fetchOpenMeteo } from '@/src/server/providers/openmeteo';
import { normalizeImd } from '@/src/server/normalizers/imdWeather';
import { normalizeOpenMeteo } from '@/src/server/normalizers/openMeteoWeather';

const cache = new MemoryCache<WeatherResponse>();
const TTL_MS = 5 * 60 * 1000;

export async function getWeatherByLatLon(lat: number, lon: number, locationName: string): Promise<WeatherResponse> {
  const key = `wx:${lat.toFixed(4)},${lon.toFixed(4)}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const attempted: string[] = [];
  const primary = getPrimaryProvider();

  async function tryImd(): Promise<WeatherResponse> {
    attempted.push('IMD');
    const raw = await fetchImdCityWeatherByLatLon(lat, lon);
    const normalized = normalizeImd(raw, lat, lon, locationName);
    if (flags.debugIncludeRaw) {
      normalized.meta = { ...(normalized.meta ?? {}), debugRaw: raw };
    }
    return normalized;
  }

  async function tryOpenMeteo(): Promise<WeatherResponse> {
    attempted.push('OpenMeteo');
    const raw = await fetchOpenMeteo(lat, lon);
    const normalized = normalizeOpenMeteo(raw, locationName);
    if (flags.debugIncludeRaw) {
      normalized.meta = { ...(normalized.meta ?? {}), debugRaw: raw };
    }
    return normalized;
  }

  let result: WeatherResponse;
  try {
    result = primary === 'IMD' ? await tryImd() : await tryOpenMeteo();
  } catch (e) {
    // Fallback to the other provider
    result = primary === 'IMD' ? await tryOpenMeteo() : await tryImd();
  }

  result.meta = { ...(result.meta ?? {}), providerAttempted: attempted };
  cache.set(key, result, TTL_MS);
  return result;
}
