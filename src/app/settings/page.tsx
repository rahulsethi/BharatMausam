import { Container, Text, Title } from '@mantine/core';
import { AppFrame } from '@/src/components/AppFrame';

export default function SettingsPage() {
  return (
    <AppFrame title="Settings">
      <Container size="sm">
        <Title order={2} mb="sm">
          Settings
        </Title>
        <Text c="dimmed">
          v0.1 placeholder. Planned: language selection, units, alert preferences, privacy controls.
        </Text>
      </Container>
    </AppFrame>
  );
}
