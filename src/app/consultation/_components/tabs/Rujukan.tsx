'use client';

import { useState } from 'react';
import {
  Button,
  Group,
  Stack,
  Textarea,
} from '@mantine/core';

interface RujukanProps {
  consultationId: string;
}

export default function Rujukan({ consultationId }: RujukanProps) {
  const [rujukanType, setRujukanType] = useState<'internal' | 'eksternal'>('internal');

  return (
    <Stack gap="md">
      {/* Tab Toggle */}
      <Group grow>
        <Button
          variant={rujukanType === 'internal' ? 'filled' : 'outline'}
          color="teal"
          onClick={() => setRujukanType('internal')}
          size="sm"
        >
          Rujukan Internal
        </Button>
        <Button
          variant={rujukanType === 'eksternal' ? 'filled' : 'outline'}
          color="teal"
          onClick={() => setRujukanType('eksternal')}
          size="sm"
        >
          Rujukan Eksternal
        </Button>
      </Group>

      {/* Konsultasi Textarea */}
      <Textarea
        placeholder="Konsultasi"
        minRows={3}
        autosize
        size="sm"
      />

      {/* Add Konsultasi Rujukan Button */}
      <Button variant="outline" color="teal" fullWidth size="sm">
        Tambah Konsultasi Rujukan
      </Button>
    </Stack>
  );
}