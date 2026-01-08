'use client';

import { Card, Group, Text } from '@mantine/core';
import type { DailyForecast } from '@/src/lib/types';
import { formatDateHuman } from '@/src/lib/date';

export function DailyForecastList({ daily }: { daily: DailyForecast }) {
  return (
    <Card withBorder radius="lg" p="md">
      <Group justify="space-between" mb="sm">
        <Text fw={700}>7-day forecast</Text>
        <Text size="sm" c="dimmed">
          {daily.source}
        </Text>
      </Group>

      <div style={{ display: 'grid', gap: 10 }}>
        {daily.days.length === 0 ? (
          <Text c="dimmed" size="sm">
            Daily forecast not available from the current source.
          </Text>
        ) : (
          daily.days.slice(0, 7).map((d) => (
            <Group key={d.dateISO} justify="space-between">
              <Text>{formatDateHuman(d.dateISO)}</Text>
              <Text c="dimmed">{d.conditionText ?? ''}</Text>
              <Text fw={600}>
                {d.tMaxC.toFixed(0)}° / {d.tMinC.toFixed(0)}°
              </Text>
            </Group>
          ))
        )}
      </div>
    </Card>
  );
}
