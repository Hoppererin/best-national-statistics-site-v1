// NusaData: a statistics site on hash routes. The data lives in data.js, so the
// site needs no network.
//
//   #/                 Beranda
//   #/ekonomi          Ekonomi
//   #/penduduk         Penduduk
//   #/kesejahteraan    Kesejahteraan
//   #/tren             Tren 2020-2024
//   #/sumber           Sumber & metodologi
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES } from './data.js';
import { nav, home, economy, people, welfare, trends, sources, missing } from './views.js';
import { fmt } from './charts.js';

const app = document.getElementById('app');
const headerNav = document.getElementById('nav');

const ROUTES = {
  '/': home,
  '/ekonomi': economy,
  '/penduduk': people,
  '/kesejahteraan': welfare,
  '/tren': trends,
  '/sumber': sources,
};

const TITLES = {
  '/': 'NusaData — Angka Indonesia, dalam satu tempat',
  '/ekonomi': 'Ekonomi | NusaData',
  '/penduduk': 'Penduduk | NusaData',
  '/kesejahteraan': 'Kesejahteraan | NusaData',
  '/tren': 'Tren 2020–2024 | NusaData',
  '/sumber': 'Sumber & metodologi | NusaData',
};

// Province table: sort state lives here so a re-render keeps the chosen order.
let provSort = { key: 'pop', dir: -1 };

function provRows(list) {
  const total = 281603.8;
  return list
    .map((p, i) => {
      const rank = PROVINCES.indexOf(p) + 1;
      return `<tr><td>${rank}</td><td>${p.name}</td><td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt((p.pop / total) * 100, 2)}%</td><td class="num">${p.density === null ? '—' : fmt(p.density, 0)}</td></tr>`;
    })
    .join('');
}

function sortProvinces(key) {
  if (provSort.key === key) provSort.dir *= -1;
  else provSort = { key, dir: key === 'name' ? 1 : -1 };
  const list = [...PROVINCES].sort((a, b) => {
    if (key === 'name') return provSort.dir * a.name.localeCompare(b.name, 'id');
    if (key === 'share') return provSort.dir * (a.pop - b.pop);
    if (key === 'density') return provSort.dir * ((a.density ?? -1) - (b.density ?? -1));
    if (key === 'rank') return provSort.dir * (PROVINCES.indexOf(a) - PROVINCES.indexOf(b));
    return provSort.dir * (a.pop - b.pop);
  });
  const tbody = document.querySelector('#prov-table tbody');
  if (tbody) tbody.innerHTML = provRows(list);
}

function filterProvinces(q) {
  const needle = q.trim().toLowerCase();
  const list = PROVINCES.filter((p) => p.name.toLowerCase().includes(needle));
  const tbody = document.querySelector('#prov-table tbody');
  if (tbody) tbody.innerHTML = provRows(list);
}

// Trends page: highlight one year's column across the table.
function pickYear(year) {
  document.querySelectorAll('#trend-table [data-year]').forEach((el) => {
    el.classList.toggle('hot', el.dataset.year === String(year));
  });
  document.querySelectorAll('.yearpicker button').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.year === String(year) ? 'true' : 'false');
  });
}

function wirePage(path) {
  const search = document.getElementById('prov-search');
  if (search) search.addEventListener('input', (e) => filterProvinces(e.target.value));
  document.querySelectorAll('#prov-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => sortProvinces(th.dataset.sort));
  });
  document.querySelectorAll('.yearpicker button').forEach((b) => {
    b.addEventListener('click', () => pickYear(Number(b.dataset.year)));
  });
  if (path === '/tren') pickYear(2024);
}

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[path] || missing;
  headerNav.innerHTML = nav(path);
  document.title = TITLES[path] || 'Tidak ditemukan | NusaData';
  app.innerHTML = view();
  wirePage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
