import { Container, List, Text, Title } from '@mantine/core';
import { AppFrame } from '@/src/components/AppFrame';

export default function SourcesPage() {
  return (
    <AppFrame title="Sources">
      <Container size="sm">
        <Title order={2} mb="sm">
          Data sources
        </Title>

        <Text c="dimmed" mb="md">
          This app is designed to be India-first. IMD is the baseline; additional sources are added only when they improve
          local usefulness.
        </Text>

        <List spacing="xs">
          <List.Item>IMD (primary forecast/observations where accessible; may require IP whitelisting)</List.Item>
          <List.Item>Open-Meteo (development fallback)</List.Item>
          <List.Item>CAP alerts (planned)</List.Item>
          <List.Item>CPCB AQI (planned)</List.Item>
          <List.Item>MOSDAC satellite (planned)</List.Item>
        </List>
      </Container>
    </AppFrame>
  );
}
