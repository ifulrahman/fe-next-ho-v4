'use client';

import { useState } from 'react';
import {
    ActionIcon,
    Box,
    Button,
    Card,
    Group,
    Select,
    Stack,
    Text,
    TextInput,
} from '@mantine/core';
import {
    IconSearch,
    IconInfoCircle,
    IconChevronDown,
} from '@tabler/icons-react';

interface RekamMedisProps {
    consultationId: string;
}

export default function RekamMedis({ consultationId }: RekamMedisProps) {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(12);
    const [tableFontSize, setTableFontSize] = useState(14);
    const [viewMode, setViewMode] = useState('Table View');

    // Dummy data - 50+ entries untuk testing pagination
    const tableData = [
        { id: 1, namaLayanan: 'Konsultasi Umum', tanggalLayanan: '2026-02-26', peran: 'Dokter', namaKonsultan: 'dr. Sarah Wijaya, Sp.PD', poliKategori: 'Penyakit Dalam', keluhan: 'Nyeri perut sebelah kanan, mual, demam ringan', tempat: 'Poli Penyakit Dalam Lt.2' },
        { id: 2, namaLayanan: 'Pemeriksaan Jantung', tanggalLayanan: '2026-02-25', peran: 'Dokter', namaKonsultan: 'dr. Ahmad Fauzi, Sp.JP', poliKategori: 'Jantung', keluhan: 'Nyeri dada, sesak napas saat beraktivitas', tempat: 'Poli Jantung Lt.3' },
        { id: 3, namaLayanan: 'Scaling Gigi', tanggalLayanan: '2026-02-24', peran: 'Dokter Gigi', namaKonsultan: 'drg. Maya Sari, Sp.KG', poliKategori: 'Gigi dan Mulut', keluhan: 'Gusi berdarah, karang gigi banyak', tempat: 'Poli Gigi Lt.1' },
        { id: 4, namaLayanan: 'Terapi Fisik', tanggalLayanan: '2026-02-23', peran: 'Fisioterapis', namaKonsultan: 'Andi Prasetyo, S.Ft', poliKategori: 'Fisioterapi', keluhan: 'Nyeri punggung bawah kronis', tempat: 'Ruang Fisioterapi Lt.1' },
        { id: 5, namaLayanan: 'USG Abdomen', tanggalLayanan: '2026-02-22', peran: 'Radiolog', namaKonsultan: 'dr. Linda Kusuma, Sp.Rad', poliKategori: 'Radiologi', keluhan: 'Pemeriksaan rutin organ dalam', tempat: 'Ruang Radiologi Lt.2' },
        { id: 6, namaLayanan: 'Cek Mata', tanggalLayanan: '2026-02-21', peran: 'Dokter', namaKonsultan: 'dr. Budi Santoso, Sp.M', poliKategori: 'Mata', keluhan: 'Penglihatan kabur, mata berair', tempat: 'Poli Mata Lt.2' },
        { id: 7, namaLayanan: 'Konsultasi Diabetes', tanggalLayanan: '2026-02-20', peran: 'Dokter', namaKonsultan: 'dr. Ratna Dewi, Sp.PD-KEMD', poliKategori: 'Endokrin', keluhan: 'Kontrol gula darah rutin', tempat: 'Poli Endokrin Lt.3' },
        { id: 8, namaLayanan: 'Imunisasi Anak', tanggalLayanan: '2026-02-19', peran: 'Dokter', namaKonsultan: 'dr. Siti Aminah, Sp.A', poliKategori: 'Anak', keluhan: 'Imunisasi MMR', tempat: 'Poli Anak Lt.2' },
        { id: 9, namaLayanan: 'Pemeriksaan Kehamilan', tanggalLayanan: '2026-02-18', peran: 'Bidan', namaKonsultan: 'Bd. Nur Azizah, S.ST', poliKategori: 'Kebidanan', keluhan: 'ANC trimester kedua', tempat: 'Poli KIA Lt.1' },
        { id: 10, namaLayanan: 'CT Scan Kepala', tanggalLayanan: '2026-02-17', peran: 'Radiolog', namaKonsultan: 'dr. Hendra Gunawan, Sp.Rad', poliKategori: 'CT Scan', keluhan: 'Sakit kepala berkepanjangan', tempat: 'Ruang CT Scan Lt.2' },
        { id: 11, namaLayanan: 'Operasi Amandel', tanggalLayanan: '2026-02-16', peran: 'Dokter', namaKonsultan: 'dr. Eko Prasetyo, Sp.THT-KL', poliKategori: 'THT', keluhan: 'Tonsilitis kronis, sering demam', tempat: 'Ruang Operasi Lt.3' },
        { id: 12, namaLayanan: 'Konsultasi Kulit', tanggalLayanan: '2026-02-15', peran: 'Dokter', namaKonsultan: 'dr. Fitri Handayani, Sp.KK', poliKategori: 'Kulit dan Kelamin', keluhan: 'Gatal-gatal, ruam merah di lengan', tempat: 'Poli Kulit Lt.2' },
        { id: 13, namaLayanan: 'Tes Laboratorium', tanggalLayanan: '2026-02-14', peran: 'Analis', namaKonsultan: 'dr. Bambang Irawan, Sp.PK', poliKategori: 'Laboratorium', keluhan: 'Cek darah lengkap, fungsi hati', tempat: 'Lab Klinik Lt.1' },
        { id: 14, namaLayanan: 'Konsultasi Psikiatri', tanggalLayanan: '2026-02-13', peran: 'Dokter', namaKonsultan: 'dr. Dina Mariana, Sp.KJ', poliKategori: 'Psikiatri', keluhan: 'Gangguan kecemasan, sulit tidur', tempat: 'Poli Jiwa Lt.3' },
        { id: 15, namaLayanan: 'Rehabilitasi Medik', tanggalLayanan: '2026-02-12', peran: 'Dokter', namaKonsultan: 'dr. Agus Salim, Sp.KFR', poliKategori: 'Rehab Medik', keluhan: 'Pasca stroke, latihan motorik', tempat: 'Ruang Rehab Lt.1' },
        { id: 16, namaLayanan: 'Pemeriksaan Paru', tanggalLayanan: '2026-02-11', peran: 'Dokter', namaKonsultan: 'dr. Tri Wahyuni, Sp.P', poliKategori: 'Paru', keluhan: 'Batuk berdahak >2 minggu, sesak', tempat: 'Poli Paru Lt.2' },
        { id: 17, namaLayanan: 'Cuci Darah', tanggalLayanan: '2026-02-10', peran: 'Perawat HD', namaKonsultan: 'Ns. Rina Wati, S.Kep', poliKategori: 'Hemodialisa', keluhan: 'HD rutin 3x seminggu', tempat: 'Unit Hemodialisa Lt.1' },
        { id: 18, namaLayanan: 'Bedah Hernia', tanggalLayanan: '2026-02-09', peran: 'Dokter', namaKonsultan: 'dr. Yudi Pratama, Sp.B', poliKategori: 'Bedah', keluhan: 'Hernia inguinalis kanan', tempat: 'Ruang Operasi Lt.3' },
        { id: 19, namaLayanan: 'Konsultasi Gizi', tanggalLayanan: '2026-02-08', peran: 'Ahli Gizi', namaKonsultan: 'Wulan Sari, S.Gz, RD', poliKategori: 'Gizi', keluhan: 'Diet untuk diabetes dan obesitas', tempat: 'Poli Gizi Lt.2' },
        { id: 20, namaLayanan: 'Endoskopi', tanggalLayanan: '2026-02-07', peran: 'Dokter', namaKonsultan: 'dr. Hadi Susanto, Sp.PD-KGEH', poliKategori: 'Gastroenterologi', keluhan: 'Nyeri ulu hati, GERD', tempat: 'Ruang Endoskopi Lt.2' },
        { id: 21, namaLayanan: 'MRI Tulang Belakang', tanggalLayanan: '2026-02-06', peran: 'Radiolog', namaKonsultan: 'dr. Siska Amelia, Sp.Rad', poliKategori: 'MRI', keluhan: 'HNP lumbal, nyeri menjalar', tempat: 'Ruang MRI Lt.2' },
        { id: 22, namaLayanan: 'Kemoterapi', tanggalLayanan: '2026-02-05', peran: 'Dokter', namaKonsultan: 'dr. Made Wirawan, Sp.PD-KHOM', poliKategori: 'Onkologi', keluhan: 'Kanker payudara stadium 3, siklus ke-4', tempat: 'Ruang Kemoterapi Lt.3' },
        { id: 23, namaLayanan: 'Konsultasi Ortopedi', tanggalLayanan: '2026-02-04', peran: 'Dokter', namaKonsultan: 'dr. Joni Setiawan, Sp.OT', poliKategori: 'Ortopedi', keluhan: 'Nyeri lutut, kesulitan berjalan', tempat: 'Poli Ortopedi Lt.2' },
        { id: 24, namaLayanan: 'Tes Audiometri', tanggalLayanan: '2026-02-03', peran: 'Audiolog', namaKonsultan: 'dr. Putri Handoko, Sp.THT', poliKategori: 'THT', keluhan: 'Gangguan pendengaran telinga kiri', tempat: 'Ruang Audiometri Lt.2' },
        { id: 25, namaLayanan: 'Vaksinasi Lansia', tanggalLayanan: '2026-02-02', peran: 'Dokter', namaKonsultan: 'dr. Hartono Wijaya, Sp.PD', poliKategori: 'Geriatri', keluhan: 'Vaksin influenza dan pneumonia', tempat: 'Poli Geriatri Lt.1' },
        { id: 26, namaLayanan: 'Pemeriksaan Neurologi', tanggalLayanan: '2026-02-01', peran: 'Dokter', namaKonsultan: 'dr. Indah Permata, Sp.S', poliKategori: 'Saraf', keluhan: 'Tremor tangan, vertigo berulang', tempat: 'Poli Saraf Lt.3' },
        { id: 27, namaLayanan: 'Terapi Okupasi', tanggalLayanan: '2026-01-31', peran: 'Okupasi Terapis', namaKonsultan: 'Rina Marlina, S.TO', poliKategori: 'Okupasi Terapi', keluhan: 'Latihan motorik halus pasca stroke', tempat: 'Ruang Terapi Lt.1' },
        { id: 28, namaLayanan: 'Cabut Gigi Bungsu', tanggalLayanan: '2026-01-30', peran: 'Dokter Gigi', namaKonsultan: 'drg. Adi Nugroho, Sp.BM', poliKategori: 'Bedah Mulut', keluhan: 'Impaksi gigi M3 kanan bawah', tempat: 'Ruang Bedah Mulut Lt.1' },
        { id: 29, namaLayanan: 'EKG Jantung', tanggalLayanan: '2026-01-29', peran: 'Perawat', namaKonsultan: 'Ns. Dewi Kartika, S.Kep', poliKategori: 'Jantung', keluhan: 'Skrining kesehatan jantung', tempat: 'Ruang EKG Lt.3' },
        { id: 30, namaLayanan: 'Konsultasi Alergi', tanggalLayanan: '2026-01-28', peran: 'Dokter', namaKonsultan: 'dr. Nina Andriani, Sp.PD-KAI', poliKategori: 'Alergi Imunologi', keluhan: 'Alergi makanan, biduran berulang', tempat: 'Poli Alergi Lt.2' },
        { id: 31, namaLayanan: 'Terapi Wicara', tanggalLayanan: '2026-01-27', peran: 'Terapis Wicara', namaKonsultan: 'Lina Susanti, S.Tw', poliKategori: 'Terapi Wicara', keluhan: 'Keterlambatan bicara anak usia 3 tahun', tempat: 'Ruang Terapi Wicara Lt.1' },
        { id: 32, namaLayanan: 'Rontgen Thorax', tanggalLayanan: '2026-01-26', peran: 'Radiografer', namaKonsultan: 'dr. Yanti Setiawan, Sp.Rad', poliKategori: 'Radiologi', keluhan: 'Batuk lama, curiga TB paru', tempat: 'Ruang Rontgen Lt.2' },
        { id: 33, namaLayanan: 'Konsultasi Urologi', tanggalLayanan: '2026-01-25', peran: 'Dokter', namaKonsultan: 'dr. Fahmi Rahman, Sp.U', poliKategori: 'Urologi', keluhan: 'Batu ginjal, nyeri pinggang kiri', tempat: 'Poli Urologi Lt.3' },
        { id: 34, namaLayanan: 'Pemeriksaan Kandungan', tanggalLayanan: '2026-01-24', peran: 'Dokter', namaKonsultan: 'dr. Melati Kusuma, Sp.OG', poliKategori: 'Kebidanan', keluhan: 'USG kehamilan 28 minggu', tempat: 'Poli Obgyn Lt.2' },
        { id: 35, namaLayanan: 'Spirometri', tanggalLayanan: '2026-01-23', peran: 'Perawat', namaKonsultan: 'Ns. Andi Wijaya, S.Kep', poliKategori: 'Paru', keluhan: 'Tes fungsi paru untuk asma', tempat: 'Ruang Spirometri Lt.2' },
        { id: 36, namaLayanan: 'Pasang Infus', tanggalLayanan: '2026-01-22', peran: 'Perawat', namaKonsultan: 'Ns. Ratih Purnama, S.Kep', poliKategori: 'IGD', keluhan: 'Dehidrasi berat, muntaber', tempat: 'IGD Lt.1' },
        { id: 37, namaLayanan: 'Konsultasi Reumatologi', tanggalLayanan: '2026-01-21', peran: 'Dokter', namaKonsultan: 'dr. Hendra Budiman, Sp.PD-KR', poliKategori: 'Reumatologi', keluhan: 'Nyeri sendi multipel, kaku pagi hari', tempat: 'Poli Reumatologi Lt.3' },
        { id: 38, namaLayanan: 'Periksa Mata Anak', tanggalLayanan: '2026-01-20', peran: 'Dokter', namaKonsultan: 'dr. Santi Lestari, Sp.M(K)', poliKategori: 'Mata', keluhan: 'Mata juling pada anak 5 tahun', tempat: 'Poli Mata Anak Lt.2' },
        { id: 39, namaLayanan: 'Medical Check Up', tanggalLayanan: '2026-01-19', peran: 'Dokter', namaKonsultan: 'dr. Tommy Kusuma, Sp.OK', poliKategori: 'MCU', keluhan: 'MCU rutin tahunan', tempat: 'Unit MCU Lt.1' },
        { id: 40, namaLayanan: 'Ekokardiografi', tanggalLayanan: '2026-01-18', peran: 'Dokter', namaKonsultan: 'dr. Rina Suryani, Sp.JP(K)', poliKategori: 'Jantung', keluhan: 'Evaluasi fungsi jantung post-infark', tempat: 'Ruang Echo Lt.3' },
        { id: 41, namaLayanan: 'Konsultasi Hepatologi', tanggalLayanan: '2026-01-17', peran: 'Dokter', namaKonsultan: 'dr. Bima Sakti, Sp.PD-KGEH', poliKategori: 'Hepatologi', keluhan: 'Sirosis hati, asites', tempat: 'Poli Hepatologi Lt.3' },
        { id: 42, namaLayanan: 'Treadmill Test', tanggalLayanan: '2026-01-16', peran: 'Kardiografer', namaKonsultan: 'dr. Dian Pratiwi, Sp.JP', poliKategori: 'Jantung', keluhan: 'Tes beban jantung', tempat: 'Ruang Treadmill Lt.3' },
        { id: 43, namaLayanan: 'Pemeriksaan Darah Lengkap', tanggalLayanan: '2026-01-15', peran: 'Analis', namaKonsultan: 'dr. Ari Wibowo, Sp.PK', poliKategori: 'Laboratorium', keluhan: 'Anemia, mudah lelah', tempat: 'Lab Patologi Klinik Lt.1' },
        { id: 44, namaLayanan: 'Tambal Gigi', tanggalLayanan: '2026-01-14', peran: 'Dokter Gigi', namaKonsultan: 'drg. Fitria Dewi', poliKategori: 'Gigi', keluhan: 'Gigi berlubang M1 kanan atas', tempat: 'Poli Gigi Lt.1' },
        { id: 45, namaLayanan: 'Kolonoskopi', tanggalLayanan: '2026-01-13', peran: 'Dokter', namaKonsultan: 'dr. Eko Budiyanto, Sp.B-KBD', poliKategori: 'Bedah Digestif', keluhan: 'BAB berdarah, curiga polip', tempat: 'Ruang Endoskopi Lt.2' },
        { id: 46, namaLayanan: 'Tes Gula Darah', tanggalLayanan: '2026-01-12', peran: 'Analis', namaKonsultan: 'dr. Mega Utami, Sp.PK', poliKategori: 'Laboratorium', keluhan: 'Cek HbA1c, GDP, GD2PP', tempat: 'Lab Lt.1' },
        { id: 47, namaLayanan: 'Konsultasi Bedah Plastik', tanggalLayanan: '2026-01-11', peran: 'Dokter', namaKonsultan: 'dr. Rudi Hermawan, Sp.BP-RE', poliKategori: 'Bedah Plastik', keluhan: 'Luka bakar derajat 2, tangan kanan', tempat: 'Poli Bedah Plastik Lt.3' },
        { id: 48, namaLayanan: 'Pemeriksaan Payudara', tanggalLayanan: '2026-01-10', peran: 'Dokter', namaKonsultan: 'dr. Laras Wulandari, Sp.B(K)Onk', poliKategori: 'Bedah Onkologi', keluhan: 'Benjolan payudara kiri', tempat: 'Poli Bedah Onkologi Lt.3' },
        { id: 49, namaLayanan: 'Pemasangan KB', tanggalLayanan: '2026-01-09', peran: 'Bidan', namaKonsultan: 'Bd. Ani Suryani, S.ST', poliKategori: 'KB', keluhan: 'Pasang IUD', tempat: 'Poli KB Lt.1' },
        { id: 50, namaLayanan: 'Konsultasi Geriatri', tanggalLayanan: '2026-01-08', peran: 'Dokter', namaKonsultan: 'dr. Soemarno, Sp.PD-KGer', poliKategori: 'Geriatri', keluhan: 'Demensia ringan, hipertensi', tempat: 'Poli Geriatri Lt.2' },
        { id: 51, namaLayanan: 'Pasang Gigi Palsu', tanggalLayanan: '2026-01-07', peran: 'Dokter Gigi', namaKonsultan: 'drg. Tono Sugiarto, Sp.Pros', poliKategori: 'Prostodonsia', keluhan: 'Gigi atas depan hilang', tempat: 'Poli Prostodonsia Lt.1' },
        { id: 52, namaLayanan: 'Tes HIV', tanggalLayanan: '2026-01-06', peran: 'Konselor VCT', namaKonsultan: 'dr. Yuli Rahayu, Sp.KK', poliKategori: 'VCT', keluhan: 'Skrining HIV', tempat: 'Klinik VCT Lt.1' },
    ];

    const totalPages = Math.ceil(tableData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = tableData.slice(startIndex, endIndex);

    return (
        <Stack gap="md">
            {/* Filter & Controls */}
            <Group justify="space-between" align="flex-start" wrap="nowrap">
                <Select
                    placeholder="Pilih"
                    data={['Riwayat Konsultasi']}
                    defaultValue="Riwayat Konsultasi"
                    rightSection={<IconChevronDown size={14} />}
                    size="sm"
                    style={{ minWidth: 220 }}
                />
            </Group>

            {/* Info & View Controls */}
            <Group justify="space-between" align="center" wrap="nowrap">
                <Text size="sm" c="dimmed">
                    Data tampil {tableData.length} dari {tableData.length} data
                </Text>
                <Group gap="xs" wrap="nowrap">
                    <ActionIcon
                        variant="subtle"
                        size="lg"
                        onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}
                    >
                        <Text size="sm" fw={500}>
                            A-
                        </Text>
                    </ActionIcon>
                    <ActionIcon
                        variant="subtle"
                        size="lg"
                        onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}
                    >
                        <Text size="sm" fw={500}>
                            A+
                        </Text>
                    </ActionIcon>
                    <Select
                        value={viewMode}
                        onChange={(value) => setViewMode(value || 'Table View')}
                        data={['Table View', 'Card View']}
                        size="sm"
                        rightSection={<IconChevronDown size={14} />}
                        style={{ minWidth: 150 }}
                    />
                    <Select
                        defaultValue="Atur Kolom"
                        data={['Atur Kolom']}
                        size="sm"
                        rightSection={<IconChevronDown size={14} />}
                        style={{ minWidth: 150 }}
                    />
                </Group>
            </Group>

            {/* Search */}
            <TextInput
                placeholder="Cari..."
                leftSection={<IconSearch size={16} />}
                size="sm"
                rightSection={
                    <ActionIcon variant="subtle" size="sm">
                        <IconInfoCircle size={16} />
                    </ActionIcon>
                }
            />

            {/* Table View */}
            {viewMode === 'Table View' ? (
                <Box style={{ overflowX: 'auto' }}>
                    <table
                        style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            fontSize: `${tableFontSize}px`,
                        }}
                    >
                        <thead>
                            <tr
                                style={{
                                    backgroundColor: '#f8f9fa',
                                    borderBottom: '2px solid #dee2e6',
                                }}
                            >
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Nama Layanan
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Tanggal Layanan
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Peran
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Nama Konsultan Medis
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Poli/Kategori
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Keluhan
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Tempat
                                </th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                                    Rincian
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((row, index) => (
                                <tr
                                    key={row.id}
                                    style={{
                                        borderBottom: '1px solid #e9ecef',
                                        backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                                    }}
                                >
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.namaLayanan}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.tanggalLayanan}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.peran}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.namaKonsultan}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.poliKategori}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.keluhan}</td>
                                    <td style={{ padding: '12px 16px', color: '#495057' }}>{row.tempat}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <Button variant="outline" color="#02626b" size="xs" radius="md">
                                            Detail Konsultasi
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Box>
            ) : (
                /* Card View */
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '16px',
                    }}
                >
                    {currentData.map((row) => (
                        <Card key={row.id} withBorder radius="md" p="md">
                            <Stack gap="xs">
                                <Group justify="space-between">
                                    <Text size="xs" c="dimmed">
                                        {row.tanggalLayanan}
                                    </Text>
                                </Group>
                                <Text fw={600} size="sm" c="#02626b">
                                    {row.namaLayanan}
                                </Text>
                                <div>
                                    <Text size="xs" c="dimmed">
                                        Nama Konsultan Medis
                                    </Text>
                                    <Text size="sm">{row.namaKonsultan}</Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed">
                                        Poli/Kategori
                                    </Text>
                                    <Text size="sm">{row.poliKategori}</Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed">
                                        Keluhan
                                    </Text>
                                    <Text size="sm">{row.keluhan}</Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed">
                                        Tempat
                                    </Text>
                                    <Text size="sm">{row.tempat}</Text>
                                </div>
                                <Button variant="outline" color="#02626b" size="xs" radius="md" fullWidth mt="xs">
                                    Detail Konsultasi
                                </Button>
                            </Stack>
                        </Card>
                    ))}
                </div>
            )}

            {/* Pagination */}
            <Group justify="space-between" align="center" mt="md">
                <Group gap="xs" align="center">
                    <Text size="sm" c="dimmed">
                        Hasil per halaman
                    </Text>
                    <Select
                        value={itemsPerPage.toString()}
                        onChange={(value) => {
                            setItemsPerPage(Number(value));
                            setCurrentPage(1);
                        }}
                        data={['12', '24', '50']}
                        size="xs"
                        style={{ width: 80 }}
                    />
                </Group>

                <Group gap="md" align="center">
                    <Text size="sm" c="dimmed">
                        Data ditemukan {tableData.length}
                    </Text>

                    <Group gap="xs">
                        <ActionIcon
                            variant="subtle"
                            color="gray"
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                        >
                            <Text size="sm">‹</Text>
                        </ActionIcon>

                        {[1, 2, 3].map((page) => (
                            <ActionIcon
                                key={page}
                                variant={currentPage === page ? 'filled' : 'subtle'}
                                color={currentPage === page ? '#02626b' : 'gray'}
                                onClick={() => setCurrentPage(page)}
                                style={{
                                    backgroundColor: currentPage === page ? '#02626b' : 'transparent',
                                    color: currentPage === page ? 'white' : '#495057',
                                }}
                            >
                                <Text size="sm" fw={currentPage === page ? 600 : 400}>
                                    {page}
                                </Text>
                            </ActionIcon>
                        ))}

                        <ActionIcon
                            variant="subtle"
                            color="gray"
                            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                        >
                            <Text size="sm">›</Text>
                        </ActionIcon>
                    </Group>
                </Group>
            </Group>
        </Stack>
    );
}