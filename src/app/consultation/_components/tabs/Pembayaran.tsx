'use client';

import {
    Alert,
    Button,
    Card,
    Group,
    Stack,
    Text,
    TextInput,
} from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface PembayaranProps {
    consultationId: string;
}

export default function Pembayaran({ consultationId }: PembayaranProps) {
    return (
        <Stack gap="md">
            {/* Alert Info */}
            <Alert
                color="blue"
                icon={<IconInfoCircle />}
                title="Informasi"
                radius="md"
            >
                Simpan terlebih dahulu untuk mengetahui total pembayaran terbaru
            </Alert>

            {/* Total Pembayaran */}
            <TextInput
                label="Total Pembayaran"
                placeholder="Rp150.000,00"
                rightSection={
                    <Button size="xs" variant="subtle">
                        Ubah Diskon
                    </Button>
                }
                size="sm"
                readOnly
            />

            {/* Rincian Pembayaran Card */}
            <Card withBorder radius="md">
                <Stack gap="xs">
                    <Group justify="space-between">
                        <Text size="sm">Layanan Buang Kaki</Text>
                        <Text size="sm">Rp150.000,00</Text>
                    </Group>
                    <Group justify="space-between">
                        <Text fw={600} size="sm">
                            Subtotal
                        </Text>
                        <Text fw={600} size="sm">
                            Rp150.000,00
                        </Text>
                    </Group>
                    <Group justify="space-between">
                        <Text size="sm">Diskon Dokter</Text>
                        <Text c="green" size="sm">
                            - Rp0,00
                        </Text>
                    </Group>
                    <Group justify="space-between" pt="xs" style={{ borderTop: '1px solid #dee2e6' }}>
                        <Text fw={700} size="sm">
                            Total
                        </Text>
                        <Text fw={700} size="sm">
                            Rp150.000,00
                        </Text>
                    </Group>
                </Stack>
            </Card>
        </Stack>
    );
}