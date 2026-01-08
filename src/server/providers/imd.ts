import { env } from '@/src/lib/config';
import { fetchJson } from '@/src/server/http';

export type ImdRawCityWeatherLoc = unknown;

/**
 * IMD endpoint (documented publicly): /api/cityweather_loc.php?lat=...&lon=...
 *
 * NOTE:
 * - IMD APIs may require IP whitelisting. If your server's IP isn't whitelisted,
 *   this will likely return 401 Unauthorized.
 * - Keep this connector server-side only.
 */
export async function fetchImdCityWeatherByLatLon(lat: number, lon: number): Promise<ImdRawCityWeatherLoc> {
  const base = env.IMD_BASE_URL.replace(/\/$/, '');
  const url = `${base}/api/cityweather_loc.php?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;

  const res = await fetchJson(url, { timeoutMs: 8000 });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`IMD error ${res.status}: ${body.slice(0, 200)}`);
  }

  // IMD usually returns JSON for this endpoint.
  return (await res.json()) as ImdRawCityWeatherLoc;
}
