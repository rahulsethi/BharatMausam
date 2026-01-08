'use client';

import { Card, Group, Text } from '@mantine/core';

export function AlertsPreview() {
  return (
    <Card withBorder radius="lg" p="md">
      <Group justify="space-between" mb="xs">
        <Text fw={700}>Alerts</Text>
        <Text size="sm" c="dimmed">
          v0.1 placeholder
        </Text>
      </Group>
      <Text size="sm" c="dimmed">
        Alerts ingestion (CAP-based) is planned for v0.2+. This section will show warnings relevant to your district.
      </Text>
    </Card>
  );
}
