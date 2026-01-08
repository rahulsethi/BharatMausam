'use client';

import React from 'react';
import { Container, Stack, Text } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import type { WeatherResponse } from '@/src/lib/types';
import { getJson } from '@/src/lib/apiClient';
import { AppFrame } from '@/src/components/AppFrame';
import { LocationPicker, type PickedLocation } from '@/src/components/LocationPicker';
import { NowCard } from '@/src/components/NowCard';
import { DailyForecastList } from '@/src/components/DailyForecastList';
import { AlertsPreview } from '@/src/components/AlertsPreview';

const DEFAULT_LOC: PickedLocation = { name: 'New Delhi, India', lat: 28.6139, lon: 77.209 };

export default function HomePage() {
  const [loc, setLoc] = React.useState<PickedLocation>(() => {
    if (typeof window === 'undefined') return DEFAULT_LOC;
    try {
      const raw = localStorage.getItem('lastLocation');
      if (!raw) return DEFAULT_LOC;
      return JSON.parse(raw) as PickedLocation;
    } catch {
      return DEFAULT_LOC;
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('lastLocation', JSON.stringify(loc));
    } catch {}
  }, [loc]);

  const q = useQuery({
    queryKey: ['weather', loc.lat, loc.lon, loc.name],
    queryFn: () => getJson<WeatherResponse>(`/api/weather?lat=${loc.lat}&lon=${loc.lon}&name=${encodeURIComponent(loc.name)}`),
  });

  return (
    <AppFrame title="Mausam Minimal">
      <Container size="sm">
        <Stack gap="md">
          <LocationPicker value={loc} onChange={setLoc} />

          {q.isLoading ? (
            <Text c="dimmed">Loading…</Text>
          ) : q.isError ? (
            <Text c="red">Failed to load weather: {(q.error as Error).message}</Text>
          ) : q.data ? (
            <>
              <NowCard current={q.data.current} />
              <DailyForecastList daily={q.data.daily} />
              <AlertsPreview />
              <Text size="xs" c="dimmed">
                Provider attempts: {q.data.meta?.providerAttempted?.join(' → ') ?? '—'}
              </Text>
            </>
          ) : null}
        </Stack>
      </Container>
    </AppFrame>
  );
}
