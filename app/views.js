// HTML for each page, built from the figures in data.js. Every value is escaped
// before it goes into the page, and every number carries its source and year.

import { KPIS, SERIES, GDP_QUARTERS_2024, GDP_PER_CAPITA, POPULATION, PROVINCES, LABOUR, UPDATES_2025, SOURCES } from './data.js';
import { lineChart, barChart, fmt } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const NAV = [
  ['#/', 'Beranda'],
  ['#/ekonomi', 'Ekonomi'],
  ['#/penduduk', 'Penduduk'],
  ['#/kesejahteraan', 'Kesejahteraan'],
  ['#/tren', 'Tren 2020–2024'],
  ['#/sumber', 'Sumber'],
];

export function nav(current) {
  return `<nav aria-label="Bagian">${NAV.map(
    ([href, label]) => `<a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`,
  ).join('')}</nav>`;
}

function kpiCard(k) {
  return `<article class="kpi">
    <p class="kpi-label">${esc(k.label)}</p>
    <p class="kpi-value">${esc(k.value)}</p>
    <p class="kpi-delta">${esc(k.delta)}</p>
    <p class="kpi-note">${esc(k.note)}</p>
  </article>`;
}

function sourceLine(text) {
  return `<p class="src">Sumber: ${esc(text)}</p>`;
}

export function home() {
  const top8 = [...PROVINCES].slice(0, 8).map((p) => ({ label: p.name, value: p.pop }));
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `
<section class="hero">
  <p class="hero-kicker">Portal statistik nasional &middot; Indonesia</p>
  <h1>Indonesia dalam angka, 2024</h1>
  <p class="hero-sub">Enam angka utama, lima tahun tren, dan dua belas provinsi — semuanya dari Badan Pusat Statistik, masing-masing dengan sumber dan tahunnya.</p>
</section>
<section class="kpis" aria-label="Angka utama 2024">${KPIS.map(kpiCard).join('')}</section>
<section class="update" aria-label="Pembaruan 2025">
  <h2>Sudah ada angka 2025</h2>
  <p>BPS sudah merilis sebagian angka 2025. Tahun 2024 di bawah ini tetap tahun acuan situs ini karena datanya lengkap.</p>
  <ul>${UPDATES_2025.map((u) => `<li><strong>${esc(u.value)}</strong> — ${esc(u.label)}</li>`).join('')}</ul>
</section>
<section class="grid2">
  <article class="card">
    <h2>Pertumbuhan ekonomi, 2020–2024</h2>
    <p class="card-sub">PDB tumbuh 5,03% pada 2024, setelah −2,07% pada 2020 dan 5,31% pada 2022.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.gdpGrowth, unit: '%' })}
    ${sourceLine('BPS, Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia 2024 (5 Feb 2025).')}
  </article>
  <article class="card">
    <h2>Inflasi, 2020–2024</h2>
    <p class="card-sub">Inflasi Desember (y-on-y) jatuh ke 1,57% pada 2024, dari puncak 5,51% pada 2022.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.inflation, unit: '%', color: '#b3402e' })}
    ${sourceLine('BPS, rilis inflasi (2 Jan 2025 untuk angka 2024).')}
  </article>
</section>
<section class="card">
  <h2>Provinsi dengan penduduk terbanyak, 2024</h2>
  <p class="card-sub">Delapan provinsi teratas menampung ${fmt((top8.reduce((s, d) => s + d.value, 0) / 281603.8) * 100, 1)}% penduduk Indonesia. Jawa Barat sendiri 17,88%.</p>
  ${barChart({ items: top8, unit: ' rb' })}
  ${sourceLine('BPS, Hasil Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun/Juni 2024). Angka dalam ribu jiwa.')}
  <p><a href="#/penduduk">Lihat semua provinsi dan tabelnya</a></p>
</section>
<section class="card">
  <h2>Jelajahi situs ini</h2>
  <ul class="explore">
    <li><a href="#/ekonomi">Ekonomi</a> — PDB, PDB per kapita, inflasi, dan triwulan 2024.</li>
    <li><a href="#/penduduk">Penduduk</a> — 281,6 juta jiwa, provinsi, kepadatan, dan angkatan kerja.</li>
    <li><a href="#/kesejahteraan">Kesejahteraan</a> — kemiskinan, IPM, pengangguran, dan pekerjaan informal.</li>
    <li><a href="#/tren">Tren 2020–2024</a> — semua indikator dalam satu tabel dan grafik.</li>
    <li><a href="#/sumber">Sumber</a> — rilis BPS di balik setiap angka.</li>
  </ul>
</section>`;
}

export function economy() {
  const q = GDP_QUARTERS_2024.map((d) => ({ label: d.q, value: d.value }));
  return `
<h1>Ekonomi</h1>
<p class="lede">Perekonomian Indonesia 2024 yang diukur dari PDB atas dasar harga berlaku mencapai Rp22.139,0 triliun, dan tumbuh 5,03 persen — melambat tipis dari 5,05 persen pada 2023.</p>
<section class="kpis" aria-label="Angka ekonomi 2024">
  ${kpiCard({ label: 'PDB (harga berlaku)', value: 'Rp22.139 T', delta: 'Tumbuh 5,03%', note: '2024, BPS' })}
  ${kpiCard({ label: 'PDB per kapita', value: GDP_PER_CAPITA.rupiah, delta: GDP_PER_CAPITA.usd, note: '2024, BPS' })}
  ${kpiCard({ label: 'Inflasi (Des, y-on-y)', value: '1,57%', delta: 'Turun dari 2,61% (2023)', note: 'BPS, rilis 2 Jan 2025' })}
</section>
<section class="grid2">
  <article class="card">
    <h2>Pertumbuhan PDB, 2020–2024</h2>
    <p class="card-sub">Kontraksi −2,07% pada 2020, pulih ke 3,70% (2021), lalu stabil di kisaran 5% selama tiga tahun.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.gdpGrowth, unit: '%' })}
    ${sourceLine('BPS, Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia 2024 (5 Feb 2025).')}
  </article>
  <article class="card">
    <h2>Pertumbuhan per triwulan, 2024</h2>
    <p class="card-sub">Empat triwulan 2024 semuanya tumbuh di atas 4,9% (y-on-y).</p>
    ${barChart({ items: q, unit: '%' })}
    ${sourceLine('BPS, Berita Resmi Statistik triwulanan 2024.')}
  </article>
</section>
<section class="card">
  <h2>Inflasi tahunan, 2020–2024</h2>
  <p class="card-sub">Inflasi Desember (y-on-y): 1,68% (2020), 1,87% (2021), 5,51% (2022), 2,61% (2023), 1,57% (2024).</p>
  ${lineChart({ labels: SERIES.years.map(String), values: SERIES.inflation, unit: '%', color: '#b3402e' })}
  ${sourceLine('BPS, rilis inflasi tahunan.')}
  <p>Angkatan kerja berjumlah 152,11 juta jiwa pada Agustus 2024, dengan tingkat partisipasi 70,63% dari 215,37 juta penduduk usia kerja. <a href="#/penduduk">Selengkapnya di halaman Penduduk</a>.</p>
</section>`;
}

export function people() {
  const total = 281603.8;
  const rows = [...PROVINCES]
    .map((p, i) => ({ ...p, rank: i + 1, share: (p.pop / total) * 100 }))
    .sort((a, b) => b.pop - a.pop);
  const body = rows
    .map(
      (p) => `<tr><td>${p.rank}</td><td>${esc(p.name)}</td><td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(p.share, 2)}%</td><td class="num">${p.density === null ? '—' : fmt(p.density, 0)}</td></tr>`,
    )
    .join('');
  return `
<h1>Penduduk</h1>
<p class="lede">Jumlah penduduk Indonesia mencapai 281,6 juta jiwa pada pertengahan 2024 — naik dari 270,2 juta pada sensus 2020. Sebanyak 55,93% tinggal di Pulau Jawa.</p>
<section class="kpis" aria-label="Angka penduduk 2024">
  ${kpiCard({ label: 'Penduduk', value: '281,6 jt', delta: '+1,04% dari 2023', note: 'Pertengahan 2024, BPS' })}
  ${kpiCard({ label: 'Di Pulau Jawa', value: '55,93%', delta: 'Sekitar 157,5 juta jiwa', note: '2024, BPS' })}
  ${kpiCard({ label: 'Kepadatan nasional', value: '149', delta: 'Jiwa per km²', note: 'DKI Jakarta: 16.165' })}
</section>
<section class="card">
  <h2>Penduduk menurut provinsi, 2024</h2>
  <p class="card-sub">Dua belas provinsi teratas. Klik judul kolom untuk mengurutkan; ketik di kotak cari untuk menyaring. Jawa Barat (50,35 juta) adalah yang terbanyak; yang terkecil adalah Papua Selatan (542,1 ribu jiwa).</p>
  <p><label class="filter">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa" autocomplete="off"></label></p>
  <div class="tablewrap"><table id="prov-table">
    <thead><tr>
      <th data-sort="rank">#</th>
      <th data-sort="name">Provinsi</th>
      <th data-sort="pop" class="num">Penduduk (ribu jiwa)</th>
      <th data-sort="share" class="num">Pangsa nasional</th>
      <th data-sort="density" class="num">Kepadatan (jiwa/km²)</th>
    </tr></thead>
    <tbody>${body}</tbody>
  </table></div>
  ${sourceLine('BPS, Hasil Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun/Juni 2024). Pangsa dihitung dari angka di tabel ini.')}
</section>
<section class="grid2">
  <article class="card">
    <h2>Sepuluh provinsi teratas</h2>
    ${barChart({ items: PROVINCES.slice(0, 10).map((p) => ({ label: p.name, value: p.pop })), unit: ' rb' })}
    ${sourceLine('BPS, 2024. Angka dalam ribu jiwa.')}
  </article>
  <article class="card">
    <h2>Angkatan kerja, Agustus 2024</h2>
    <dl class="facts">
      <dt>Penduduk usia kerja</dt><dd>${fmt(LABOUR.workingAge)} juta jiwa</dd>
      <dt>Angkatan kerja</dt><dd>${fmt(LABOUR.labourForce)} juta jiwa</dd>
      <dt>Tingkat partisipasi (TPAK)</dt><dd>${fmt(LABOUR.lfpr)}%</dd>
      <dt>Pengangguran terbuka</dt><dd>4,91% — sekitar 5 dari 100 orang angkatan kerja</dd>
      <dt>Pekerja informal</dt><dd>${LABOUR.informalShare}% dari pekerja</dd>
    </dl>
    ${sourceLine('BPS, Sakernas Agustus 2024; pangsa informal dari studi IZA World of Labour (Nov 2026) atas data BPS.')}
  </article>
</section>`;
}

export function welfare() {
  return `
<h1>Kesejahteraan</h1>
<p class="lede">Kemiskinan turun ke 9,03% pada Maret 2024 dan IPM naik ke 75,02 — dua arah yang sama-sama membaik, sementara pengangguran jatuh ke titik terendah sejak pandemi.</p>
<section class="grid2">
  <article class="card">
    <h2>Kemiskinan, 2020–2024</h2>
    <p class="card-sub">Persentase penduduk miskin (Maret tiap tahun). Pada Maret 2024: 9,03%, atau 25,22 juta jiwa — turun dari 9,36% pada 2023.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.poverty, unit: '%', color: '#0e6b5c', ymin: 8 })}
    ${sourceLine('BPS, Berita Resmi Statistik: Profil Kemiskinan, Maret 2024.')}
  </article>
  <article class="card">
    <h2>IPM, 2020–2024</h2>
    <p class="card-sub">Indeks Pembangunan Manusia naik setiap tahun: 72,81 (2020) → 75,02 (2024), kategori tinggi. DKI Jakarta tertinggi di antara provinsi: 84,15.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.hdi, unit: '', color: '#d9a441', ymin: 70 })}
    ${sourceLine('BPS, Indeks Pembangunan Manusia 2024, rilis 15 Nov 2024.')}
  </article>
</section>
<section class="grid2">
  <article class="card">
    <h2>Pengangguran terbuka, 2020–2024</h2>
    <p class="card-sub">Tingkat pengangguran (Agustus tiap tahun) memuncak 7,07% pada 2020 dan turun tiap tahun hingga 4,91% pada 2024.</p>
    ${lineChart({ labels: SERIES.years.map(String), values: SERIES.unemployment, unit: '%', color: '#b3402e', ymin: 4 })}
    ${sourceLine('BPS, Sakernas Agustus 2024.')}
  </article>
  <article class="card">
    <h2>Di balik angka pengangguran</h2>
    <dl class="facts">
      <dt>Pekerja informal</dt><dd>${LABOUR.informalShare}% dari seluruh pekerja (2024)</dd>
      <dt>Upah riil median</dt><dd>${esc(LABOUR.medianEarnings)}</dd>
      <dt>Upah minimum rata-rata nasional</dt><dd>Sekitar Rp3,2 juta per bulan (2024)</dd>
      <dt>Partisipasi perempuan</dt><dd>56,4% (2024), naik dari 51,8% (2001)</dd>
    </dl>
    ${sourceLine('BPS via studi IZA World of Labour, “The Labour Market in Indonesia, 2001–2024” (Nov 2026).')}
    <p>Artinya: pengangguran rendah bukan berarti pekerjaan sudah berkualitas — lebih dari separuh pekerja masih informal.</p>
  </article>
</section>`;
}

export function trends() {
  const rows = [
    ['Pertumbuhan PDB (%)', SERIES.gdpGrowth],
    ['Inflasi, Desember y-on-y (%)', SERIES.inflation],
    ['Kemiskinan, Maret (%)', SERIES.poverty],
    ['Pengangguran, Agustus (%)', SERIES.unemployment],
    ['IPM', SERIES.hdi],
  ];
  const cells = rows
    .map(
      ([label, vals]) =>
        `<tr><th scope="row">${esc(label)}</th>${vals
          .map((v, i) => `<td class="num" data-year="${SERIES.years[i]}">${fmt(v)}</td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `
<h1>Tren 2020–2024</h1>
<p class="lede">Lima indikator utama, lima tahun. Pilih satu tahun untuk menyorot kolomnya.</p>
<p class="yearpicker" role="group" aria-label="Pilih tahun">${SERIES.years
    .map((y) => `<button type="button" data-year="${y}"${y === 2024 ? ' aria-pressed="true"' : ''}>${y}</button>`)
    .join('')}</p>
<div class="tablewrap"><table id="trend-table">
  <thead><tr><th scope="col">Indikator</th>${SERIES.years
    .map((y) => `<th scope="col" class="num" data-year="${y}">${y}</th>`)
    .join('')}</tr></thead>
  <tbody>${cells}</tbody>
</table></div>
<p class="src">Sumber: BPS — pertumbuhan ekonomi (BRS 5 Feb 2025), inflasi (rilis tahunan), kemiskinan (BRS Maret), pengangguran (Sakernas Agustus), IPM (rilis 15 Nov 2024).</p>
<section class="grid2">
  <article class="card"><h2>Pertumbuhan PDB (%)</h2>${lineChart({ labels: SERIES.years.map(String), values: SERIES.gdpGrowth, unit: '%' })}</article>
  <article class="card"><h2>Inflasi Desember (%)</h2>${lineChart({ labels: SERIES.years.map(String), values: SERIES.inflation, unit: '%', color: '#b3402e' })}</article>
  <article class="card"><h2>Kemiskinan, Maret (%)</h2>${lineChart({ labels: SERIES.years.map(String), values: SERIES.poverty, unit: '%', ymin: 8 })}</article>
  <article class="card"><h2>Pengangguran, Agustus (%)</h2>${lineChart({ labels: SERIES.years.map(String), values: SERIES.unemployment, unit: '%', color: '#b3402e', ymin: 4 })}</article>
</section>
<section class="card">
  <h2>Apa yang berubah dalam lima tahun</h2>
  <ul class="notes">
    <li><strong>Ekonomi pulih dari kontraksi.</strong> PDB jatuh −2,07% pada 2020, lalu tumbuh 3,70% (2021) dan stabil di kisaran 5% pada 2022–2024.</li>
    <li><strong>Inflasi sempat melonjak.</strong> Dari 1,87% (2021) ke 5,51% (2022), lalu turun dua tahun berturut-turut ke 1,57% (2024).</li>
    <li><strong>Kemiskinan kembali turun.</strong> Sempat naik ke 10,14% pada 2021, lalu turun tiap tahun ke 9,03% (2024).</li>
    <li><strong>Pengangguran membaik tiap tahun.</strong> Dari 7,07% (2020) ke 4,91% (2024).</li>
    <li><strong>IPM naik tanpa putus.</strong> Dari 72,81 (2020) ke 75,02 (2024).</li>
  </ul>
</section>`;
}

export function sources() {
  return `
<h1>Sumber &amp; metodologi</h1>
<p class="lede">Setiap angka di situs ini berasal dari Badan Pusat Statistik (BPS). Di bawah ini rilis di balik tiap angka utama, supaya siapa pun bisa memeriksa ulang.</p>
<section class="card">
  <h2>Rilis di balik angka-angka</h2>
  <dl class="sources">${SOURCES.map(
    (s) => `<dt>${esc(s.figure)}</dt><dd>${esc(s.source)}</dd>`,
  ).join('')}</dl>
</section>
<section class="card">
  <h2>Cara data disusun</h2>
  <ul class="notes">
    <li><strong>Tahun acuan 2024.</strong> Semua angka utama memakai tahun 2024 karena datanya lengkap; angka 2025 ditampilkan terpisah sebagai pembaruan.</li>
    <li><strong>Penduduk</strong> memakai proyeksi interim BPS (pertengahan tahun/Juni 2024), bukan sensus — sensus terakhir 2020 mencatat 270,2 juta jiwa.</li>
    <li><strong>Pangsa provinsi</strong> dihitung dari angka penduduk di tabel (penduduk provinsi dibagi 281.603,8 ribu jiwa).</li>
    <li><strong>Kepadatan</strong> hanya ditampilkan bila BPS mempublikasikannya; bila tidak ada, tabel memakai tanda —.</li>
    <li><strong>Inflasi</strong> adalah inflasi Desember year-on-year; <strong>kemiskinan</strong> diukur tiap Maret; <strong>pengangguran</strong> diukur tiap Agustus (Sakernas).</li>
  </ul>
</section>
<section class="card">
  <h2>Tentang situs ini</h2>
  <p>NusaData adalah situs independen yang menyusun angka-angka BPS untuk dibaca publik. Situs ini bukan situs resmi BPS dan tidak memakai merek, logo, atau tampilan BPS. Angka-angka di sini dikutip dari rilis BPS yang tercantum di atas; kesalahan penyalinan menjadi tanggung jawab penyusun situs ini.</p>
  <p>Semua grafik digambar dari data di halaman ini; tidak ada angka yang diambil dari sumber lain tanpa dicantumkan.</p>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke Beranda</a>.</p>`;
}
