# NusaData — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hoppererin/best-national-statistics-site-v1/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hoppererin/best-national-statistics-site-v1/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**NusaData** adalah portal statistik Indonesia: penduduk, ekonomi, kesejahteraan,
dan tren 2020–2024 — semuanya dari Badan Pusat Statistik (BPS), masing-masing
dengan sumber dan tahunnya.

## Yang ada di situs ini

- **Beranda** — enam angka utama 2024 (penduduk 281,6 juta; PDB Rp22.139 T;
  inflasi 1,57%; pengangguran 4,91%; kemiskinan 9,03%; IPM 75,02), grafik
  pertumbuhan ekonomi dan inflasi, serta provinsi terpadat.
- **Ekonomi** — PDB, PDB per kapita (Rp78,6 juta), pertumbuhan per triwulan 2024.
- **Penduduk** — 281,6 juta jiwa, tabel 12 provinsi yang bisa diurutkan dan dicari,
  kepadatan, dan angkatan kerja (152,11 juta jiwa, TPAK 70,63%).
- **Kesejahteraan** — kemiskinan, IPM, pengangguran, dan pekerjaan informal.
- **Tren 2020–2024** — lima indikator dalam satu tabel dan grafik, dengan pemilih tahun.
- **Sumber** — rilis BPS di balik setiap angka, plus metodologi.

## Cara menjalankan

Situs ini file statis di bawah `app/`, tanpa build step dan tanpa permintaan
jaringan. Jalankan `node serve.ts`, lalu buka http://localhost:8080.

## Entri make.fun

Entri untuk kompetisi `best-national-statistics-site-20261126-0539` di make.fun.
`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis
`dossier.json` dengan pustaka `vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat `LICENSE`.
