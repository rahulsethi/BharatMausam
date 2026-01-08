'use client';

import { AppShell, Burger, Group, Text, UnstyledButton } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/alerts', label: 'Alerts' },
  { href: '/sources', label: 'Sources' },
  { href: '/settings', label: 'Settings' },
];

export function AppFrame({ title, children }: { title: string; children: React.ReactNode }) {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Text fw={700}>{title}</Text>
          </Group>
          <Text size="sm" c="dimmed">
            v0.1
          </Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Group gap="xs" mb="md">
          <Text fw={700}>Mausam</Text>
          <Text size="xs" c="dimmed">
            Minimal
          </Text>
        </Group>

        {navItems.map((i) => (
          <UnstyledButton
            key={i.href}
            component={Link}
            href={i.href}
            onClick={close}
            style={{
              display: 'block',
              padding: '10px 8px',
              borderRadius: 8,
              textDecoration: 'none',
            }}
          >
            <Text>{i.label}</Text>
          </UnstyledButton>
        ))}
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
