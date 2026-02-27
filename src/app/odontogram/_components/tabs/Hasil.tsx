'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Drawer,
  Group,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core';

interface HasilProps {
  consultationId: string;
}

export default function Hasil({ consultationId }: HasilProps) {
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [activeTab, setActiveTab] = useState('singkatan');

  // ✅ UPDATED - Permukaan Gigi (sesuai foto)
  const permukaanGigi = [
    { singkatan: 'M', arti: 'MESIAL' },
    { singkatan: 'O', arti: 'OCCLUSAL' },
    { singkatan: 'D', arti: 'DISTAL' },
    { singkatan: 'V', arti: 'VESTIBULAR/BUKAL/LABIAL' },
    { singkatan: 'L', arti: 'LINGUAL/PALATAL' },
  ];

  // ✅ UPDATED - Keadaan Gigi (sesuai foto)
  const keadaanGigi = [
    { singkatan: 'sou', arti: 'Gigi sehat, normal, tanpa kelainan', keterangan: '' },
    { singkatan: 'non', arti: 'Gigi tidak ada/tidak diketahui', keterangan: '' },
    { singkatan: 'une', arti: 'Un-erupted', keterangan: 'Perlu dukungan Ro photo (usia dewasa)' },
    { singkatan: 'pre', arti: 'Partial erupted', keterangan: '' },
    { singkatan: 'imv', arti: 'Impacted visible', keterangan: 'impaksi' },
    { singkatan: 'ano', arti: 'Anomali', keterangan: 'Peg shape, rudimeter, supernumerary DLL' },
    { singkatan: 'dia', arti: 'Diastema', keterangan: 'Ada jarak antar gigi' },
    { singkatan: 'att', arti: 'Atrisi', keterangan: '' },
    { singkatan: 'abr', arti: 'Abrasi', keterangan: '' },
    { singkatan: 'car', arti: 'Caries / karies', keterangan: 'Harus diikuti pemukaan giginya (MODIVL), misal: O Car, OM car' },
    { singkatan: 'cfr', arti: 'Crown Fracture/ Fraktur Mahkota', keterangan: "Bisa di tambahkan informasi frakturnya, misal: cfr '1/2 insisal'" },
    { singkatan: 'nvt', arti: 'Gigi Non Vital', keterangan: 'Biasanya diikuti kondisi karies/ tumpatan, misal: O Car-nvt' },
    { singkatan: 'rrx', arti: 'Sisa Akar', keterangan: '' },
    { singkatan: 'mis', arti: 'Gigi Hilang', keterangan: '' },
  ];

  // ✅ UPDATED - Bahan Restorasi (sesuai foto)
  const bahanRestorasi = [
    { singkatan: 'amf', arti: 'Amalgam Filling', keterangan: 'Harus di ikuti permukaan gigi (MODVL) misal O amf' },
    { singkatan: 'gif', arti: 'GIC/Silika', keterangan: 'Misal : O gif' },
    { singkatan: 'cof', arti: 'Composite filling', keterangan: 'Misal: MO cof' },
    { singkatan: 'fis', arti: 'Fissure Sealant', keterangan: 'Misal : O fis' },
    { singkatan: 'inl', arti: 'Inlay', keterangan: '' },
    { singkatan: 'onl', arti: 'Onlay', keterangan: '' },
  ];

  // ✅ UPDATED - Restorasi (sesuai foto)
  const restorasi = [
    { singkatan: 'fmc', arti: 'Full Metal Crown', keterangan: 'Mahkota Logam' },
    { singkatan: 'poc', arti: 'Porcelain Crown', keterangan: 'Mahkota Porcelain' },
    { singkatan: 'mpc', arti: 'Metal Porcelain Crown', keterangan: '' },
    { singkatan: 'gmc', arti: 'Gold Metal Crown', keterangan: '' },
    { singkatan: 'rct', arti: 'Root Canal Treatment/Perawatan Saluran Akar', keterangan: 'Biasanya diikuti kondisi tumpatan/restorasi, misal: O amf-rct; poc-rct' },
    { singkatan: 'ipx', arti: 'Implan', keterangan: '' },
    { singkatan: 'meb', arti: 'Metal Bridge', keterangan: 'Jembatan Logam' },
    { singkatan: 'pob', arti: 'Porcelain Bridge', keterangan: 'Jembatan Porcelain' },
    { singkatan: 'pon', arti: 'Pontic', keterangan: 'Bisa di tambah kondisi missing Misal: mis-pon' },
    { singkatan: 'abu', arti: 'Gigi abutment', keterangan: 'Gigi Penyangga' },
  ];

  // ✅ UPDATED - Protesa (sesuai foto)
  const protesa = [
    { singkatan: 'prd', arti: 'Partial Denture', keterangan: 'Gigi Tiruan Sebagian' },
    { singkatan: 'fld', arti: 'Full Denture', keterangan: 'Gigi Tiruan Lengkap' },
    { singkatan: 'acr', arti: 'Acrilic', keterangan: 'Misal: prd-acr (Gigi tiruan sebagian akrilik)' },
  ];

  // ✅ UPDATED - Simbol (sesuai foto - pakai text placeholder)
  const daftarSimbol = [
    { simbol: '☐', text: 'amf', keterangan: 'Tambalan Amalgam = amf' },
    { simbol: '☐+⬚', text: 'cof', keterangan: 'Tambalan Composite (di arsir) (cof)\n⬚ = di arsir' },
    { simbol: '☐', text: 'fis', keterangan: 'pit dan fissure sealant = (fis)' },
    { simbol: '☐ + ▼', text: 'nvt', keterangan: 'gigi non-vital (nvt)' },
    { simbol: '☐ + ▼', text: 'rct', keterangan: 'Perawatan Saluran Akar (rct)' },
    { simbol: '☐ NON', text: 'non', keterangan: 'gigi tidak ada, tidak diketahui ada atau tidak ada. (non)' },
    { simbol: '☐ UNE', text: 'une', keterangan: 'Un-Erupted (une)' },
    { simbol: '☐ PRE', text: 'pre', keterangan: 'Partial Erupt (pre)' },
    { simbol: '☐', text: 'sou', keterangan: 'Normal/ baik (sou)' },
    { simbol: '☐ ANO', text: 'ano', keterangan: 'Anomali (ano)\nPegshaped, micro, fusi, etc' },
    { simbol: '☐', text: 'car', keterangan: 'Caries = Tambalan sementara (car)\n(garis batas caries dibuat sesuai posisi caries, dan di posisi caries ditulis di tabel, misal O-car)' },
    { simbol: '☐ #', text: 'cfr', keterangan: 'fracture (cfr)' },
    { simbol: '☐ + ▼', text: 'amf-rct', keterangan: 'Tambalan Amalgam pada gigi non vital = Root Canal Filling ( ..... amf - rct)' },
    { simbol: '☐+⬚ + ▼', text: 'cof-rct', keterangan: 'Tambalan Composite pada gigi non-vital = Root Canal Filling ( ..... cof - rct)' },
    { simbol: '■', text: 'fmc', keterangan: 'Full metal crown pada gigi vital (fmc)' },
    { simbol: '■ + ▼', text: 'fmc-rct', keterangan: 'Full metal crown pada gigi non-vital (fmc-rct)' },
    { simbol: '▦', text: 'poc', keterangan: 'Porcelain crown pada gigi vital (poc)' },
    { simbol: '▦ + ▼', text: 'poc-rct', keterangan: 'Porcelain crown pada gigi non vital (poc-rct)' },
    { simbol: '☐ / \\', text: 'rrx', keterangan: 'Sisa Akar (rrx)' },
    { simbol: '☐ X', text: 'mis', keterangan: 'Gigi hilang (mis)' },
    { simbol: '▦ IPX', text: 'ipx-poc', keterangan: 'Implant + Porcelain crown (ipx - poc)' },
    { simbol: '[☐][X][☐]', text: 'meb', keterangan: 'Full metal bridge 3 units. (meb) (masing-masing gigi dijelaskan, Pontic =PON)' },
    { simbol: '[▦][X][X][▦]', text: 'pob', keterangan: 'Porcelain bridge 4 units (pob)' },
    { simbol: '[▦][▦][X]▀', text: 'meb', keterangan: 'full metal cantilever bridge (meb)' },
    { simbol: '☐ X PRD/FLD', text: 'frm/acr', keterangan: 'Partial Denture/ Full Denture (frm =Frame; acr = Acrylic)' },
    { simbol: '→ [☐][☐][☐][☐]', text: 'Missing Movement', keterangan: 'Missing Movement (Rotasi dll, arah gerakan diikuti kondisi penyebab gerakan, misal : diastema, erupsi dll)' },
  ];

  return (
    <Box>
      {/* Assessment (Kesimpulan) Section */}
      <Stack gap="lg">
        <div>
          <Title order={5} mb="md" fw={700}>
            Assessment (Kesimpulan)
          </Title>

          {/* Button */}
          <Button
            variant="outline"
            color="#02626b"
            size="sm"
            fullWidth
            onClick={() => setDrawerOpened(true)}
            styles={{
              root: {
                borderWidth: 2,
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: '#e6f7f5',
                },
              },
            }}
          >
            Buka Daftar Singkatan dan Simbol
          </Button>

          {/* Input Fields */}
          <Stack gap="md" mt="xl">
            {[
              { left: '11 [51]', right: '[61] 21' },
              { left: '12 [52]', right: '[62] 22' },
              { left: '13 [53]', right: '[63] 23' },
              { left: '14 [54]', right: '[64] 24' },
              { left: '15 [55]', right: '[65] 25' },
              { left: '16', right: '26' },
              { left: '17', right: '27' },
              { left: '18', right: '28' },
            ].map((row, index) => (
              <Group key={index} gap="md" align="center" wrap="nowrap">
                <Text size="sm" fw={500} style={{ minWidth: 60 }}>
                  {row.left}
                </Text>
                <TextInput
                  placeholder=""
                  size="sm"
                  styles={{ root: { flex: 1 } }}
                />
                <TextInput
                  placeholder=""
                  size="sm"
                  styles={{ root: { flex: 1 } }}
                />
                <Text size="sm" fw={500} style={{ minWidth: 60, textAlign: 'right' }}>
                  {row.right}
                </Text>
              </Group>
            ))}
          </Stack>
        </div>
      </Stack>

      {/* Drawer */}
      <Drawer
        opened={drawerOpened}
        onClose={() => setDrawerOpened(false)}
        position="right"
        size="60%"
        padding="xl"
        title={
          <Title order={4} c="#02626b" fw={700}>
            Daftar Singkatan dan Simbol
          </Title>
        }
      >
        <Stack gap="lg">
          {/* Toggle Buttons */}
          <Group gap="md" grow>
            <Button
              variant={activeTab === 'singkatan' ? 'filled' : 'outline'}
              color="#02626b"
              size="sm"
              onClick={() => setActiveTab('singkatan')}
            >
              Daftar Singkatan
            </Button>
            <Button
              variant={activeTab === 'simbol' ? 'filled' : 'outline'}
              color="#02626b"
              size="sm"
              onClick={() => setActiveTab('simbol')}
            >
              Simbol
            </Button>
          </Group>

          {/* Content */}
          {activeTab === 'singkatan' ? (
            <Stack gap="xl">
              {/* PERMUKAAN GIGI */}
              <Box>
                <Title order={5} mb="md" fw={700} c="#02626b">
                  PERMUKAAN GIGI
                </Title>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                    <Table.Tr>
                      <Table.Th>SINGKATAN</Table.Th>
                      <Table.Th>ARTI</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {permukaanGigi.map((item, i) => (
                      <Table.Tr key={i}>
                        <Table.Td><Text fw={600}>{item.singkatan}</Text></Table.Td>
                        <Table.Td>{item.arti}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Box>

              {/* KEADAAN GIGI */}
              <Box>
                <Title order={5} mb="md" fw={700} c="#02626b">
                  KEADAAN GIGI
                </Title>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                    <Table.Tr>
                      <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                      <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                      <Table.Th>KETERANGAN</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {keadaanGigi.map((item, i) => (
                      <Table.Tr key={i}>
                        <Table.Td><Text fw={600}>{item.singkatan}</Text></Table.Td>
                        <Table.Td><Text fs="italic">{item.arti}</Text></Table.Td>
                        <Table.Td>{item.keterangan || '-'}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Box>

              {/* BAHAN RESTORASI */}
              <Box>
                <Title order={5} mb="md" fw={700} c="#02626b">
                  BAHAN RESTORASI
                </Title>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                    <Table.Tr>
                      <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                      <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                      <Table.Th>KETERANGAN</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {bahanRestorasi.map((item, i) => (
                      <Table.Tr key={i}>
                        <Table.Td><Text fw={600}>{item.singkatan}</Text></Table.Td>
                        <Table.Td>{item.arti}</Table.Td>
                        <Table.Td>{item.keterangan || '-'}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Box>

              {/* RESTORASI */}
              <Box>
                <Title order={5} mb="md" fw={700} c="#02626b">
                  RESTORASI
                </Title>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                    <Table.Tr>
                      <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                      <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                      <Table.Th>KETERANGAN</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {restorasi.map((item, i) => (
                      <Table.Tr key={i}>
                        <Table.Td><Text fw={600}>{item.singkatan}</Text></Table.Td>
                        <Table.Td>{item.arti}</Table.Td>
                        <Table.Td>{item.keterangan || '-'}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Box>

              {/* PROTESA */}
              <Box>
                <Title order={5} mb="md" fw={700} c="#02626b">
                  PROTESA
                </Title>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                    <Table.Tr>
                      <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                      <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                      <Table.Th>KETERANGAN</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {protesa.map((item, i) => (
                      <Table.Tr key={i}>
                        <Table.Td><Text fw={600}>{item.singkatan}</Text></Table.Td>
                        <Table.Td>{item.arti}</Table.Td>
                        <Table.Td>{item.keterangan || '-'}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Box>
            </Stack>
          ) : (
            /* SIMBOL TAB */
            <Stack gap="md">
              {daftarSimbol.map((item, i) => (
                <Box
                  key={i}
                  p="md"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#f8f9fa' : 'white',
                    borderRadius: 8,
                    border: '1px solid #dee2e6',
                  }}
                >
                  <Group gap="lg" align="flex-start" wrap="nowrap">
                    <Box
                      style={{
                        minWidth: 80,
                        padding: 12,
                        border: '2px solid #dee2e6',
                        borderRadius: 8,
                        backgroundColor: 'white',
                        textAlign: 'center',
                      }}
                    >
                      <Text size="xl" fw={700}>
                        {item.simbol}
                      </Text>
                      <Text size="xs" c="dimmed" mt={4}>
                        {item.text}
                      </Text>
                    </Box>
                    <Box style={{ flex: 1 }}>
                      <Text size="sm" style={{ whiteSpace: 'pre-line' }}>
                        {item.keterangan}
                      </Text>
                    </Box>
                  </Group>
                </Box>
              ))}
            </Stack>
          )}
        </Stack>
      </Drawer>
    </Box>
  );
}