'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import {
  IconSearch,
  IconPlus,
} from '@tabler/icons-react';

interface DokumenProps {
  consultationId: string;
}

export default function Dokumen({ consultationId }: DokumenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Stack gap="md">
      {/* Search & View Controls */}
      <Group justify="space-between">
        <TextInput
          placeholder="Cari..."
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          style={{ flex: 1 }}
          size="sm"
        />
        <Select
          defaultValue="Card View"
          data={['Card View', 'List View']}
          size="sm"
          style={{ minWidth: 150 }}
        />
      </Group>

      {/* Empty State */}
      <Box ta="center" py="xl" c="dimmed">
        <Text size="md" fw={500}>
          No Data Found.
        </Text>
        <Text size="sm" c="dimmed" mt="xs">
          Belum ada dokumen yang diunggah
        </Text>
      </Box>

      {/* Add Document Button */}
      <Button
        variant="outline"
        color="teal"
        leftSection={<IconPlus size={16} />}
        fullWidth
        size="sm"
      >
        Tambah Dokumen
      </Button>
    </Stack>
  );
}