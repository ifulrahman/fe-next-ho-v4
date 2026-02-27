'use client';

import {
  Select,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import {
  IconInfoCircle,
} from '@tabler/icons-react';

interface PesanTerjadwalProps {
  consultationId: string;
}

export default function PesanTerjadwal({ consultationId }: PesanTerjadwalProps) {
  return (
    <Stack gap="md">
      {/* Nomor Telepon */}
      <TextInput
        label="Nomor Telepon"
        placeholder="628xxxxxxxxxx"
        description="Gunakan format HP. Contoh: 628xxxxxxxxxx"
        rightSection={<IconInfoCircle size={16} />}
        size="sm"
      />

      {/* Pilih Pesan */}
      <div>
        <Text size="sm" fw={500} mb="xs">
          Pilih Pesan
        </Text>
        <Select
          placeholder="Pilih Pesan"
          data={['Pilih Pesan']}
          size="sm"
        />
      </div>
    </Stack>
  );
}