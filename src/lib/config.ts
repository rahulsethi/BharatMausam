import { z } from 'zod';

const EnvSchema = z.object({
  WEATHER_PRIMARY_PROVIDER: z.string().optional().default('IMD'),
  IMD_BASE_URL: z.string().optional().default('https://mausam.imd.gov.in'),
  DEBUG_INCLUDE_RAW: z.string().optional().default('0'),
  ENABLE_ALERTS: z.string().optional().default('0'),
  ENABLE_AQI: z.string().optional().default('0'),
});

export const env = EnvSchema.parse({
  WEATHER_PRIMARY_PROVIDER: process.env.WEATHER_PRIMARY_PROVIDER,
  IMD_BASE_URL: process.env.IMD_BASE_URL,
  DEBUG_INCLUDE_RAW: process.env.DEBUG_INCLUDE_RAW,
  ENABLE_ALERTS: process.env.ENABLE_ALERTS,
  ENABLE_AQI: process.env.ENABLE_AQI,
});

export const flags = {
  debugIncludeRaw: env.DEBUG_INCLUDE_RAW === '1',
  enableAlerts: env.ENABLE_ALERTS === '1',
  enableAqi: env.ENABLE_AQI === '1',
};

export type PrimaryProvider = 'IMD' | 'OPEN_METEO';
export function getPrimaryProvider(): PrimaryProvider {
  const p = env.WEATHER_PRIMARY_PROVIDER.toUpperCase();
  return p === 'OPEN_METEO' ? 'OPEN_METEO' : 'IMD';
}
