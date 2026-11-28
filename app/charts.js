// Small SVG charts, drawn by hand from the data — no chart library, no network.
// Every chart labels its own values, so it reads without a legend.

// Format a number the Indonesian way (comma decimal, dot thousands).
export function fmt(n, decimals = 2) {
  return n.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A line chart. labels: year strings; values: numbers; unit: suffix for labels.
export function lineChart({ labels, values, unit = '%', color = '#0e6b5c', height = 220, ymin = null, ymax = null }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padR = 16;
  const padT = 26;
  const padB = 30;
  const lo = ymin ?? Math.min(0, ...values);
  const hi = ymax ?? Math.max(...values);
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (W - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((hi - v) / span) * (H - padT - padB);
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + (span * t) / ticks;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" class="grid"/>`;
    grid += `<text x="${padL - 8}" y="${gy + 4}" class="axis" text-anchor="end">${fmt(v, 1)}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values
    .map(
      (v, i) =>
        `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${color}"/>` +
        `<text x="${x(i)}" y="${y(v) - 10}" class="val" text-anchor="middle">${fmt(v)}${unit}</text>`,
    )
    .join('');
  const xlabels = labels
    .map((l) => `<text x="${x(labels.indexOf(l))}" y="${H - 8}" class="axis" text-anchor="middle">${esc(l)}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis" preserveAspectRatio="xMidYMid meet">${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${xlabels}</svg>`;
}

// A horizontal bar chart. items: [{label, value}]; unit: suffix for labels.
// Shows the largest value first; each bar carries its own value label.
export function barChart({ items, unit = '', color = '#0e6b5c', height = 300 }) {
  const W = 640;
  const rowH = Math.min(34, Math.floor(height / items.length));
  const H = rowH * items.length + 14;
  const padL = 132;
  const padR = 76;
  const max = Math.max(...items.map((d) => d.value));
  const bars = items
    .map((d, i) => {
      const bw = ((W - padL - padR) * d.value) / max;
      const y = 7 + i * rowH;
      return `<text x="${padL - 8}" y="${y + rowH / 2 + 4}" class="barlabel" text-anchor="end">${esc(d.label)}</text>` +
        `<rect x="${padL}" y="${y + 4}" width="${Math.max(2, bw).toFixed(1)}" height="${rowH - 9}" rx="3" fill="${color}"/>` +
        `<text x="${padL + Math.max(2, bw) + 8}" y="${y + rowH / 2 + 4}" class="val">${fmt(d.value, d.value < 100 ? 1 : 0)}${unit}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang" preserveAspectRatio="xMidYMid meet">${bars}</svg>`;
}
