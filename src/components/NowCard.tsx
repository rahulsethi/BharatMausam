'use client';

import { Card, Group, Text } from '@mantine/core';
import type { CurrentWeather } from '@/src/lib/types';
import { formatTimeHHmm } from '@/src/lib/date';

export function NowCard({ current }: { current: CurrentWeather }) {
  return (
    <Card withBorder radius="lg" p="md">
      <Group justify="space-between" align="flex-start">
        <div>
          <Text size="sm" c="dimmed">
            Now
          </Text>
          <Text fw={800} style={{ fontSize: 48, lineHeight: 1 }}>
            {Number.isFinite(current.tempC) ? `${current.tempC.toFixed(1)}°C` : '—'}
          </Text>
          <Text c="dimmed">{current.conditionText ?? '—'}</Text>
        </div>
        <div style={{ textAlign: 'right' }}>
          <Text size="sm" c="dimmed">
            Updated
          </Text>
          <Text fw={600}>{formatTimeHHmm(current.updatedAtISO)}</Text>
          <Text size="sm" c="dimmed">
            Source: {current.source}
          </Text>
        </div>
      </Group>

      <Group mt="md" gap="xl">
        <Stat label="Wind" value={current.windKph != null ? `${current.windKph.toFixed(1)} km/h` : '—'} />
        <Stat label="Humidity" value={current.humidityPct != null ? `${Math.round(current.humidityPct)}%` : '—'} />
        <Stat label="Feels" value={current.feelsLikeC != null ? `${current.feelsLikeC.toFixed(1)}°C` : '—'} />
      </Group>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <Text size="xs" c="dimmed">
        {label}
      </Text>
      <Text fw={600}>{value}</Text>
    </div>
  );
}
