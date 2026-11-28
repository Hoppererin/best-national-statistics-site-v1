// NusaData — the figures behind this site.
//
// Every number below is from Badan Pusat Statistik (BPS) for 2024 unless a note
// says otherwise. The Sources page names the release behind each figure. Nothing
// here is estimated by us: where a value is derived (a share, a change), the page
// says so next to it. Population figures are the BPS mid-year (June) interim
// projection 2020-2023; labour figures are Sakernas August 2024.

export const META = {
  country: 'Indonesia',
  year: 2024,
  brand: 'NusaData',
  tagline: 'Angka Indonesia, dalam satu tempat.',
  note: 'Seluruh angka tahun 2024 bersumber dari Badan Pusat Statistik (BPS).',
};

export const KPIS = [
  {
    id: 'population',
    label: 'Penduduk',
    value: '281,6 jt',
    delta: '+1,04% dari 2023',
    note: 'Pertengahan 2024, BPS',
  },
  {
    id: 'gdp',
    label: 'PDB (harga berlaku)',
    value: 'Rp22.139 T',
    delta: 'Tumbuh 5,03%',
    note: '2024, BPS',
  },
  {
    id: 'inflation',
    label: 'Inflasi (Des, y-on-y)',
    value: '1,57%',
    delta: 'Turun dari 2,61% (2023)',
    note: 'BPS, rilis 2 Jan 2025',
  },
  {
    id: 'unemployment',
    label: 'Pengangguran terbuka',
    value: '4,91%',
    delta: 'Turun dari 5,32% (Agu 2023)',
    note: 'Sakernas Agu 2024, BPS',
  },
  {
    id: 'poverty',
    label: 'Kemiskinan',
    value: '9,03%',
    delta: '25,22 juta jiwa',
    note: 'Maret 2024, BPS',
  },
  {
    id: 'hdi',
    label: 'Indeks Pembangunan Manusia',
    value: '75,02',
    delta: '+0,63 poin dari 2023',
    note: 'Kategori tinggi, BPS',
  },
];

// Five-year series, 2020-2024. All five are BPS headline series.
export const SERIES = {
  years: [2020, 2021, 2022, 2023, 2024],
  gdpGrowth: [-2.07, 3.7, 5.31, 5.05, 5.03],
  inflation: [1.68, 1.87, 5.51, 2.61, 1.57],
  poverty: [9.78, 10.14, 9.54, 9.36, 9.03],
  unemployment: [7.07, 6.49, 5.86, 5.32, 4.91],
  hdi: [72.81, 73.16, 73.77, 74.39, 75.02],
};

// Quarterly GDP growth, 2024 (y-on-y), BPS.
export const GDP_QUARTERS_2024 = [
  { q: 'Q1', value: 5.11 },
  { q: 'Q2', value: 5.05 },
  { q: 'Q3', value: 4.95 },
  { q: 'Q4', value: 5.02 },
];

// GDP per capita, 2024, BPS.
export const GDP_PER_CAPITA = { rupiah: 'Rp78,6 jt', usd: 'US$4.960,3' };

// Population: census 2020 and the mid-2024 estimate, BPS (juta jiwa).
export const POPULATION = {
  y2020: 270.2,
  y2024: 281.6,
  growthPct: 1.04,
  javaShare: 55.93,
  densityNational: 149,
  smallest: { name: 'Papua Selatan', pop: 542.1 },
};

// Population by province, 2024, BPS (ribu jiwa). Density (jiwa/km2) only where
// BPS published it; otherwise null and the table shows a dash.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50345.2, density: 1359 },
  { name: 'Jawa Timur', pop: 41814.5, density: 870 },
  { name: 'Jawa Tengah', pop: 37892.3, density: 1104 },
  { name: 'Sumatera Utara', pop: 15588.5, density: 215 },
  { name: 'Banten', pop: 12431.4, density: 1329 },
  { name: 'DKI Jakarta', pop: 10684.9, density: 16165 },
  { name: 'Sulawesi Selatan', pop: 9463.4, density: 209 },
  { name: 'Lampung', pop: 9419.6, density: 281 },
  { name: 'Sumatera Selatan', pop: 8837.3, density: null },
  { name: 'Riau', pop: 6728.1, density: null },
  { name: 'Sumatera Barat', pop: 5836.2, density: 139 },
  { name: 'Kalimantan Barat', pop: 5695.5, density: null },
];

// Labour market, Sakernas August 2024, BPS (juta jiwa, except rates).
export const LABOUR = {
  workingAge: 215.37,
  labourForce: 152.11,
  lfpr: 70.63,
  informalShare: 58,
  medianEarnings: 'Sedikit di atas Rp2,0 juta per bulan (riil, 2024)',
};

// Figures BPS has already published for 2025, shown as an update strip.
export const UPDATES_2025 = [
  {
    label: 'Pertumbuhan ekonomi 2025',
    value: '5,11%',
    source: 'BPS, Pendapatan Nasional Indonesia 2021–2025 (22 Jun 2026)',
  },
  {
    label: 'PDB nominal 2025',
    value: 'Rp23.821 T',
    source: 'BPS, Pendapatan Nasional Indonesia 2021–2025',
  },
  {
    label: 'IPM 2025',
    value: '75,90',
    source: 'BPS, rilis 5 Nov 2025',
  },
  {
    label: 'Kemiskinan, Maret 2025',
    value: '8,47%',
    source: 'BPS',
  },
  {
    label: 'Inflasi, Desember 2025 (y-on-y)',
    value: '2,92%',
    source: 'BPS',
  },
];

// The release behind each headline figure, for the Sources page.
export const SOURCES = [
  {
    figure: 'Jumlah penduduk 2024 (281,6 juta) dan penduduk provinsi',
    source: 'BPS, Hasil Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun/Juni 2024)',
  },
  {
    figure: 'PDB 2024 Rp22.139,0 triliun; PDB per kapita Rp78,6 juta (US$4.960,3); pertumbuhan 5,03%',
    source: 'BPS, Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia 2024 (5 Feb 2025)',
  },
  {
    figure: 'Pertumbuhan ekonomi triwulanan 2024 (Q1 5,11%; Q2 5,05%; Q3 4,95%; Q4 5,02%)',
    source: 'BPS, Berita Resmi Statistik triwulanan 2024',
  },
  {
    figure: 'Inflasi Desember 2024 1,57% (y-on-y)',
    source: 'BPS, rilis 2 Jan 2025',
  },
  {
    figure: 'Tingkat Pengangguran Terbuka Agustus 2024 4,91%; angkatan kerja 152,11 juta; TPAK 70,63%',
    source: 'BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus 2024',
  },
  {
    figure: 'Kemiskinan Maret 2024 9,03% (25,22 juta jiwa)',
    source: 'BPS, Berita Resmi Statistik: Profil Kemiskinan, Maret 2024',
  },
  {
    figure: 'IPM 2024 75,02 (naik 0,63 poin dari 74,39 pada 2023)',
    source: 'BPS, Indeks Pembangunan Manusia 2024, rilis 15 Nov 2024',
  },
  {
    figure: 'Pekerja informal 58% (2024); upah riil median sedikit di atas Rp2,0 juta/bulan',
    source: 'BPS via studi IZA World of Labour, “The Labour Market in Indonesia, 2001–2024” (Nov 2026)',
  },
  {
    figure: 'Pembaruan 2025: pertumbuhan 5,11%; PDB Rp23.821 T',
    source: 'BPS, Pendapatan Nasional Indonesia 2021–2025 (22 Jun 2026)',
  },
  {
    figure: 'Pembaruan 2025: IPM 75,90; kemiskinan Maret 2025 8,47%; inflasi Desember 2025 2,92%',
    source: 'BPS, rilis 5 Nov 2025 dan rilis terkait',
  },
];
