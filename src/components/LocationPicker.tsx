'use client';

import { ActionIcon, Group, TextInput, Tooltip } from '@mantine/core';
import { IconCrosshair, IconSearch, IconX } from '@tabler/icons-react';
import React from 'react';
import { notifications } from '@mantine/notifications';

export type PickedLocation = { name: string; lat: number; lon: number };

export function LocationPicker({
  value,
  onChange,
}: {
  value: PickedLocation;
  onChange: (loc: PickedLocation) => void;
}) {
  const [query, setQuery] = React.useState(value.name);

  async function useGps() {
    if (!navigator.geolocation) {
      notifications.show({ title: 'GPS unavailable', message: 'Geolocation not supported in this browser.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        onChange({ name: 'My location', lat, lon });
      },
      (err) => {
        notifications.show({ title: 'GPS error', message: err.message });
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }

  async function search() {
    const q = query.trim();
    if (!q) return;

    // Minimal search via Nominatim (OpenStreetMap). For production, consider proxying or a paid geocoder.
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) {
      notifications.show({ title: 'Search failed', message: `HTTP ${res.status}` });
      return;
    }
    const results = (await res.json()) as any[];
    if (!results.length) {
      notifications.show({ title: 'No results', message: 'Try a more specific query.' });
      return;
    }
    const r = results[0];
    onChange({ name: r.display_name, lat: Number(r.lat), lon: Number(r.lon) });
  }

  return (
    <Group gap="xs" align="end" wrap="nowrap">
      <TextInput
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        label="Location"
        placeholder="Search place (e.g., Kalgha, Himachal Pradesh)"
        style={{ flex: 1 }}
        rightSection={
          query ? (
            <ActionIcon variant="subtle" onClick={() => setQuery('')} aria-label="Clear">
              <IconX size={16} />
            </ActionIcon>
          ) : null
        }
      />
      <Tooltip label="Search">
        <ActionIcon variant="light" onClick={search} aria-label="Search">
          <IconSearch size={18} />
        </ActionIcon>
      </Tooltip>
      <Tooltip label="Use GPS">
        <ActionIcon variant="light" onClick={useGps} aria-label="Use GPS">
          <IconCrosshair size={18} />
        </ActionIcon>
      </Tooltip>
    </Group>
  );
}
