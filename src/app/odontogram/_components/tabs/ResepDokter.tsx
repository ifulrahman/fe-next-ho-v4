'use client';

import { useState } from 'react';
import {
    ActionIcon,
    Alert,
    Box,
    Button,
    Card,
    Group,
    Select,
    Stack,
    Text,
    Textarea,
    TextInput,
    Title,
} from '@mantine/core';
import {
    IconInfoCircle,
    IconChevronDown,
} from '@tabler/icons-react';

interface ResepDokterProps {
    consultationId: string;
}

// Dummy data untuk obat
const dummyObatList = [
    { value: 'Paracetamol 500mg', label: 'Paracetamol 500mg', stok: '500 tablet', produkFaskes: 'Ya', manufacture: 'Kimia Farma' },
    { value: 'Amoxicillin 500mg', label: 'Amoxicillin 500mg', stok: '300 kapsul', produkFaskes: 'Ya', manufacture: 'Indofarma' },
    { value: 'Omeprazole 20mg', label: 'Omeprazole 20mg', stok: '200 kapsul', produkFaskes: 'Tidak', manufacture: 'Kalbe Farma' },
    { value: 'Cetirizine 10mg', label: 'Cetirizine 10mg', stok: '150 tablet', produkFaskes: 'Ya', manufacture: 'Dexa Medica' },
    { value: 'Metformin 500mg', label: 'Metformin 500mg', stok: '400 tablet', produkFaskes: 'Ya', manufacture: 'Sanbe Farma' },
    { value: 'Captopril 25mg', label: 'Captopril 25mg', stok: '350 tablet', produkFaskes: 'Ya', manufacture: 'Kimia Farma' },
    { value: 'Simvastatin 20mg', label: 'Simvastatin 20mg', stok: '250 tablet', produkFaskes: 'Tidak', manufacture: 'Kalbe Farma' },
    { value: 'Amlodipine 5mg', label: 'Amlodipine 5mg', stok: '300 tablet', produkFaskes: 'Ya', manufacture: 'Dexa Medica' },
];

const dummySediaanList = [
    { value: 'Tablet', label: 'Tablet' },
    { value: 'Kapsul', label: 'Kapsul' },
    { value: 'Sirup', label: 'Sirup' },
    { value: 'Salep', label: 'Salep' },
    { value: 'Injeksi', label: 'Injeksi' },
    { value: 'Drops', label: 'Drops' },
];

const dummyFrekuensiWaktuList = [
    { value: 'Sebelum Makan', label: 'Sebelum Makan' },
    { value: 'Sesudah Makan', label: 'Sesudah Makan' },
    { value: 'Saat Makan', label: 'Saat Makan' },
    { value: 'Pagi Hari', label: 'Pagi Hari' },
    { value: 'Malam Hari', label: 'Malam Hari' },
    { value: 'Setiap 8 Jam', label: 'Setiap 8 Jam' },
    { value: 'Setiap 12 Jam', label: 'Setiap 12 Jam' },
];

export default function ResepDokter({ consultationId }: ResepDokterProps) {
    // Expansion states
    const [obatNonRacikExpanded, setObatNonRacikExpanded] = useState(false);
    const [produkLainnyaExpanded, setProdukLainnyaExpanded] = useState(false);
    const [obatRacikExpanded, setObatRacikExpanded] = useState(false);
    const [paketExpanded, setPaketExpanded] = useState(false);
    const [bmhpExpanded, setBmhpExpanded] = useState(false);

    // List states
    const [obatNonRacikList, setObatNonRacikList] = useState<any[]>([]);
    const [produkLainnyaList, setProdukLainnyaList] = useState<any[]>([]);
    const [obatRacikList, setObatRacikList] = useState<any[]>([]);
    const [paketList, setPaketList] = useState<any[]>([]);
    const [bmhpList, setBmhpList] = useState<any[]>([]);

    // ✅ NEW: Font size and view mode states
    const [tableFontSize, setTableFontSize] = useState(14);
    const [obatNonRacikViewMode, setObatNonRacikViewMode] = useState('Table View');
    const [produkLainnyaViewMode, setProdukLainnyaViewMode] = useState('Table View');
    const [obatRacikViewMode, setObatRacikViewMode] = useState('Table View');
    const [paketViewMode, setPaketViewMode] = useState('Table View');
    const [bmhpViewMode, setBmhpViewMode] = useState('Table View');

    return (
        <Stack gap="md">
            {/* Alert Info */}
            <Alert
                color="cyan"
                icon={<IconInfoCircle size={18} />}
                radius="md"
                styles={{
                    root: {
                        backgroundColor: '#e0f2fe',
                        borderColor: '#0ea5e9',
                    },
                }}
            >
                Tidak terdapat rekomendasi obat berdasarkan diagnosis dokter
            </Alert>

            {/* Obat Non-Racik */}
            <Box>
                <Box
                    onClick={() => setObatNonRacikExpanded(!obatNonRacikExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">
                            Obat Non-Racik
                        </Text>
                        <IconChevronDown
                            size={16}
                            style={{
                                transform: obatNonRacikExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s',
                            }}
                        />
                    </Group>
                </Box>

                {obatNonRacikExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            <ActionIcon
                                variant="subtle"
                                size="lg"
                                onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}
                            >
                                <Text size="sm" fw={500}>A-</Text>
                            </ActionIcon>
                            <ActionIcon
                                variant="subtle"
                                size="lg"
                                onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}
                            >
                                <Text size="sm" fw={500}>A+</Text>
                            </ActionIcon>
                            <Select
                                value={obatNonRacikViewMode}
                                onChange={(value) => setObatNonRacikViewMode(value || 'Table View')}
                                data={['Table View', 'Card View']}
                                size="sm"
                                rightSection={<IconChevronDown size={14} />}
                                style={{ minWidth: 150 }}
                            />
                        </Group>

                        {obatNonRacikList.length === 0 ? (
                            <Box ta="center" py="lg" c="dimmed">
                                <Text size="sm">Tidak ada data</Text>
                            </Box>
                        ) : obatNonRacikViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${tableFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Obat *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Produk Faskes</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Manufacture</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sediaan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi Waktu *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sekali Minum *</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {obatNonRacikList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder="-"
                                                        value={item.namaObat || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            const selectedObat = dummyObatList.find(obat => obat.value === value);
                                                            if (selectedObat) {
                                                                newList[index] = {
                                                                    ...newList[index],
                                                                    namaObat: selectedObat.value,
                                                                    stok: selectedObat.stok,
                                                                    produkFaskes: selectedObat.produkFaskes,
                                                                    manufacture: selectedObat.manufacture,
                                                                };
                                                                setObatNonRacikList(newList);
                                                            }
                                                        }}
                                                        data={dummyObatList}
                                                        size="xs"
                                                        style={{ minWidth: 200 }}
                                                        searchable
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.stok || '-'}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.produkFaskes || '-'}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.manufacture || '-'}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.jumlah || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.sediaan || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            newList[index].sediaan = value;
                                                            setObatNonRacikList(newList);
                                                        }}
                                                        data={dummySediaanList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].frekuensi = Math.max(1, (newList[index].frekuensi || 1) - 1);
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.frekuensi || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].frekuensi = (newList[index].frekuensi || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.frekuensiWaktu || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            newList[index].frekuensiWaktu = value;
                                                            setObatNonRacikList(newList);
                                                        }}
                                                        data={dummyFrekuensiWaktuList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].sekaliMinum = Math.max(1, (newList[index].sekaliMinum || 1) - 1);
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.sekaliMinum || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].sekaliMinum = (newList[index].sekaliMinum || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            /* Card View */
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
                                {obatNonRacikList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <Select placeholder="Nama Obat" data={['-']} size="xs" />
                                            <Group grow>
                                                <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">-</Text></div>
                                                <div><Text size="xs" c="dimmed">Produk Faskes</Text><Text size="sm">-</Text></div>
                                            </Group>
                                            <div><Text size="xs" c="dimmed">Manufacture</Text><Text size="sm">-</Text></div>
                                            <Group grow>
                                                <div>
                                                    <Text size="xs" c="dimmed">Jumlah</Text>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </div>
                                                <div><Text size="xs" c="dimmed">Sediaan</Text><Select placeholder="" data={[]} size="xs" /></div>
                                            </Group>
                                            <Group grow>
                                                <div>
                                                    <Text size="xs" c="dimmed">Frekuensi</Text>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </div>
                                                <div><Text size="xs" c="dimmed">Frekuensi Waktu</Text><Select placeholder="" data={[]} size="xs" /></div>
                                            </Group>
                                            <div>
                                                <Text size="xs" c="dimmed">Sekali Minum</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="sm"
                                onClick={() => setObatNonRacikList([...obatNonRacikList, {
                                    jumlah: 1,
                                    frekuensi: 1,
                                    sekaliMinum: 1
                                }])}
                            >
                                Tambah
                            </Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setObatNonRacikList([])}>
                                Batal
                            </Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Produk Lainnya */}
            <Box>
                <Box
                    onClick={() => setProdukLainnyaExpanded(!produkLainnyaExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Produk Lainnya</Text>
                        <IconChevronDown size={16} style={{ transform: produkLainnyaExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {produkLainnyaExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}>
                                <Text size="sm" fw={500}>A-</Text>
                            </ActionIcon>
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}>
                                <Text size="sm" fw={500}>A+</Text>
                            </ActionIcon>
                            <Select value={produkLainnyaViewMode} onChange={(value) => setProdukLainnyaViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {produkLainnyaList.length === 0 ? (
                            <Box ta="center" py="lg" c="dimmed"><Text size="sm">Tidak ada data</Text></Box>
                        ) : produkLainnyaViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${tableFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Produk *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {produkLainnyaList.map((_item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}><Select placeholder="-" data={['-']} size="xs" style={{ minWidth: 150 }} /></td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp0</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {produkLainnyaList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <Select placeholder="Nama Produk" data={['-']} size="xs" />
                                            <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">-</Text></div>
                                            <div>
                                                <Text size="xs" c="dimmed">Jumlah</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                            <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm" fw={600}>Rp0</Text></div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setProdukLainnyaList([...produkLainnyaList, {}])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setProdukLainnyaList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Obat Racik */}
            <Box>
                <Box
                    onClick={() => setObatRacikExpanded(!obatRacikExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Obat Racik</Text>
                        <IconChevronDown size={16} style={{ transform: obatRacikExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {obatRacikExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}>
                                <Text size="sm" fw={500}>A-</Text>
                            </ActionIcon>
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}>
                                <Text size="sm" fw={500}>A+</Text>
                            </ActionIcon>
                            <Select value={obatRacikViewMode} onChange={(value) => setObatRacikViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {obatRacikList.length === 0 ? (
                            <Box ta="center" py="lg" c="dimmed"><Text size="sm">Tidak ada data</Text></Box>
                        ) : obatRacikViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${tableFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Racikan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sediaan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi Waktu *</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {obatRacikList.map((_item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}><TextInput placeholder="Nama racikan" size="xs" style={{ minWidth: 150 }} /></td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}><Select placeholder="" data={[]} size="xs" style={{ minWidth: 120 }} /></td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}><Select placeholder="" data={[]} size="xs" style={{ minWidth: 120 }} /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {obatRacikList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <TextInput placeholder="Nama racikan" size="xs" />
                                            <div>
                                                <Text size="xs" c="dimmed">Jumlah</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                            <div><Text size="xs" c="dimmed">Sediaan</Text><Select placeholder="" data={[]} size="xs" /></div>
                                            <div>
                                                <Text size="xs" c="dimmed">Frekuensi</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                            <div><Text size="xs" c="dimmed">Frekuensi Waktu</Text><Select placeholder="" data={[]} size="xs" /></div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setObatRacikList([...obatRacikList, {}])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setObatRacikList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Paket */}
            <Box>
                <Box
                    onClick={() => setPaketExpanded(!paketExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Paket</Text>
                        <IconChevronDown size={16} style={{ transform: paketExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {paketExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}>
                                <Text size="sm" fw={500}>A-</Text>
                            </ActionIcon>
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}>
                                <Text size="sm" fw={500}>A+</Text>
                            </ActionIcon>
                            <Select value={paketViewMode} onChange={(value) => setPaketViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {paketList.length === 0 ? (
                            <Box ta="center" py="lg" c="dimmed"><Text size="sm">Tidak ada data</Text></Box>
                        ) : paketViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${tableFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Paket *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paketList.map((_item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}><Select placeholder="-" data={['-']} size="xs" style={{ minWidth: 150 }} /></td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp0</td>
                                                <td style={{ padding: '12px 16px', color: '#495057', fontWeight: 600 }}>Rp0</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {paketList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <Select placeholder="Nama Paket" data={['-']} size="xs" />
                                            <div>
                                                <Text size="xs" c="dimmed">Jumlah</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                            <Group justify="space-between">
                                                <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm">Rp0</Text></div>
                                                <div><Text size="xs" c="dimmed">Total</Text><Text size="sm" fw={600}>Rp0</Text></div>
                                            </Group>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setPaketList([...paketList, {}])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setPaketList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Barang Medis Habis Pakai (BMHP) */}
            <Box>
                <Box
                    onClick={() => setBmhpExpanded(!bmhpExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Barang Medis Habis Pakai (BMHP)</Text>
                        <IconChevronDown size={16} style={{ transform: bmhpExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {bmhpExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}>
                                <Text size="sm" fw={500}>A-</Text>
                            </ActionIcon>
                            <ActionIcon variant="subtle" size="lg" onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}>
                                <Text size="sm" fw={500}>A+</Text>
                            </ActionIcon>
                            <Select value={bmhpViewMode} onChange={(value) => setBmhpViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {bmhpList.length === 0 ? (
                            <Box ta="center" py="lg" c="dimmed"><Text size="sm">Tidak ada data</Text></Box>
                        ) : bmhpViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${tableFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama BMHP *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bmhpList.map((_item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}><Select placeholder="-" data={['-']} size="xs" style={{ minWidth: 150 }} /></td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                        <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp0</td>
                                                <td style={{ padding: '12px 16px', color: '#495057', fontWeight: 600 }}>Rp0</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {bmhpList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <Select placeholder="Nama BMHP" data={['-']} size="xs" />
                                            <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">-</Text></div>
                                            <div>
                                                <Text size="xs" c="dimmed">Jumlah</Text>
                                                <Group gap="xs" wrap="nowrap">
                                                    <ActionIcon size="sm" variant="default">−</ActionIcon>
                                                    <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>0</Text>
                                                    <ActionIcon size="sm" variant="default">+</ActionIcon>
                                                </Group>
                                            </div>
                                            <Group justify="space-between">
                                                <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm">Rp0</Text></div>
                                                <div><Text size="xs" c="dimmed">Total</Text><Text size="sm" fw={600}>Rp0</Text></div>
                                            </Group>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setBmhpList([...bmhpList, {}])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setBmhpList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Catatan Dokter */}
            <div>
                <Title order={5} mb="sm">Catatan Dokter</Title>
                <Textarea placeholder="" minRows={3} autosize />
            </div>
        </Stack>
    );
}