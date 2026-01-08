'use client';

import { Container, Stack, Text, Title, Badge, Card } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import type { AlertFeed } from '@/src/lib/types';
import { getJson } from '@/src/lib/apiClient';
import { AppFrame } from '@/src/components/AppFrame';

export default function AlertsPage() {
  const q = useQuery({
    queryKey: ['alerts'],
    queryFn: () => getJson<AlertFeed>('/api/alerts'),
  });

  return (
    <AppFrame title="Alerts">
      <Container size="sm">
        <Stack gap="md">
          <Title order={2}>Alerts</Title>

          {q.isLoading ? (
            <Text c="dimmed">Loading…</Text>
          ) : q.isError ? (
            <Text c="red">Failed to load alerts: {(q.error as Error).message}</Text>
          ) : q.data?.alerts?.length ? (
            q.data.alerts.map((a) => (
              <Card key={a.id} withBorder radius="lg" p="md">
                <Stack gap={6}>
                  <Text fw={700}>{a.title}</Text>
                  <Badge variant="light">{a.severity ?? 'Unknown severity'}</Badge>
                  {a.description ? (
                    <Text size="sm" c="dimmed">
                      {a.description}
                    </Text>
                  ) : null}
                </Stack>
              </Card>
            ))
          ) : (
            <Text c="dimmed">
              No alerts found (or alerts are disabled in v0.1). In v0.2+ this will show CAP-normalized alerts from
              India-first sources.
            </Text>
          )}

          <Text size="xs" c="dimmed">
            Source: {q.data?.source ?? '—'} · Updated: {q.data?.updatedAtISO ?? '—'}
          </Text>
        </Stack>
      </Container>
    </AppFrame>
  );
}
