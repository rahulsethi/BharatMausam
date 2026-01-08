import { describe, expect, it } from 'vitest';
import { normalizeOpenMeteo } from '@/src/server/normalizers/openMeteoWeather';

describe('normalizeOpenMeteo', () => {
  it('maps basic fields', () => {
    const raw: any = {
      latitude: 10,
      longitude: 20,
      timezone: 'Asia/Kolkata',
      current: { time: '2025-01-01T00:00', temperature_2m: 12.3, wind_speed_10m: 3.2, wind_direction_10m: 120 },
      daily: {
        time: ['2025-01-01', '2025-01-02'],
        temperature_2m_max: [20, 21],
        temperature_2m_min: [10, 11],
        precipitation_sum: [0.5, 0],
      },
    };
    const out = normalizeOpenMeteo(raw, 'Test');
    expect(out.current.tempC).toBeCloseTo(12.3);
    expect(out.daily.days.length).toBe(2);
    expect(out.daily.days[0].tMaxC).toBe(20);
  });
});
