// charts.js — small dependency-free SVG charts. Every function returns an SVG
// string the views drop into a card. All charts carry axis labels and value
// labels so a screenshot of one still reads on its own.

export function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceCeil(v) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return step * pow;
}

function ticks(min, max, count = 4) {
  const out = [];
  for (let i = 0; i <= count; i++) out.push(min + ((max - min) * i) / count);
  return out;
}

const AXIS = '#8a8f98';
const GRID = '#e6e0d4';
const INK = '#1c2430';

// A single-series line/area chart. points: [{x: '2018', y: 12.3}].
export function lineChart({ points, width = 640, height = 260, color = '#bf3b26', formatY = (v) => v, labelEvery = 1, yMin = null }) {
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const ys = points.map((p) => p.y);
  let lo = yMin !== null ? yMin : Math.min(...ys);
  let hi = niceCeil(Math.max(...ys) * 1.02);
  if (yMin === null) {
    // Round the baseline down to a clean magnitude so the tick labels stay round.
    const mag = Math.pow(10, Math.floor(Math.log10(hi - lo)));
    lo = Math.floor(lo / mag) * mag;
  }
  const iw = width - padL - padR, ih = height - padT - padB;
  const X = (i) => padL + (iw * i) / (points.length - 1);
  const Y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const grid = ticks(lo, hi).map((t) =>
    `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${GRID}"/>` +
    `<text x="${padL - 7}" y="${Y(t) + 4}" text-anchor="end" class="tick">${formatY(t)}</text>`).join('');
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${X(points.length - 1).toFixed(1)},${Y(lo)} L${X(0).toFixed(1)},${Y(lo)} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.2" fill="${color}"><title>${esc(p.x)}: ${formatY(p.y)}</title></circle>`).join('');
  const labels = points.map((p, i) => i % labelEvery === 0 || i === points.length - 1
    ? `<text x="${X(i)}" y="${height - 8}" text-anchor="middle" class="tick">${esc(p.x)}</text>` : '').join('');
  const peak = points.reduce((a, b) => (b.y > a.y ? b : a));
  const peakIdx = points.indexOf(peak);
  const peakAnchor = peakIdx === 0 ? 'start' : peakIdx === points.length - 1 ? 'end' : 'middle';
  const peakLabel = `<text x="${X(peakIdx)}" y="${Y(peak.y) - 9}" text-anchor="${peakAnchor}" class="peak">${formatY(peak.y)}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img"><style>.tick{font:11px system-ui,sans-serif;fill:${AXIS}}.peak{font:600 12px system-ui,sans-serif;fill:${INK}}</style>${grid}<path d="${area}" fill="${color}" opacity="0.10"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/>${dots}${peakLabel}${labels}</svg>`;
}

// Vertical bars. items: [{label, value}]; formatV formats values.
export function barChart({ items, width = 640, height = 260, color = '#2456a6', formatV = (v) => v, yMin = 0 }) {
  const padL = 46, padR = 10, padT = 22, padB = 30;
  const hi = niceCeil(Math.max(...items.map((d) => d.value)) * 1.05);
  const iw = width - padL - padR, ih = height - padT - padB;
  const bw = iw / items.length;
  const Y = (v) => padT + ih - ((v - yMin) / (hi - yMin)) * ih;
  const grid = ticks(yMin, hi).map((t) =>
    `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${GRID}"/>` +
    `<text x="${padL - 7}" y="${Y(t) + 4}" text-anchor="end" class="tick">${formatV(t)}</text>`).join('');
  const bars = items.map((d, i) => {
    const x = padL + i * bw + bw * 0.18, w = bw * 0.64;
    return `<rect x="${x.toFixed(1)}" y="${Y(d.value)}" width="${w.toFixed(1)}" height="${(Y(yMin) - Y(d.value)).toFixed(1)}" rx="3" fill="${d.color || color}"><title>${esc(d.label)}: ${formatV(d.value)}</title></rect>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${Y(d.value) - 6}" text-anchor="middle" class="val">${formatV(d.value)}</text>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="tick">${esc(d.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img"><style>.tick{font:11px system-ui,sans-serif;fill:${AXIS}}.val{font:600 11.5px system-ui,sans-serif;fill:${INK}}</style>${grid}${bars}</svg>`;
}

// Horizontal bars, longest bar scaled to the row width. items: [{label, value, display}].
export function hBarChart({ items, width = 640, color = '#bf3b26', formatV = (v) => v, labelWidth = 150 }) {
  const rowH = 30, gap = 8, padR = 74;
  const height = items.length * (rowH + gap) + 4;
  const max = Math.max(...items.map((d) => Math.abs(d.value)));
  const bw = width - labelWidth - padR;
  const rows = items.map((d, i) => {
    const y = i * (rowH + gap) + 2;
    const w = Math.max(3, (Math.abs(d.value) / max) * bw);
    const text = d.display || formatV(d.value);
    // A near-full bar leaves no room outside it: set the value inside, in white.
    const inside = labelWidth + w + 10 + text.length * 7.4 > width;
    const valueText = inside
      ? `<text x="${labelWidth + w - 9}" y="${y + rowH / 2 + 4}" text-anchor="end" class="val-in">${text}</text>`
      : `<text x="${labelWidth + w + 8}" y="${y + rowH / 2 + 4}" class="val">${text}</text>`;
    return `<text x="${labelWidth - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" class="lab">${esc(d.label)}</text>` +
      `<rect x="${labelWidth}" y="${y + 3}" width="${w.toFixed(1)}" height="${rowH - 6}" rx="4" fill="${d.color || color}"><title>${esc(d.label)}: ${formatV(d.value)}</title></rect>` +
      valueText;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img"><style>.lab{font:12.5px system-ui,sans-serif;fill:${INK}}.val{font:600 12.5px system-ui,sans-serif;fill:${INK}}.val-in{font:600 12.5px system-ui,sans-serif;fill:#ffffff}</style>${rows}</svg>`;
}

// Diverging horizontal bars around zero, for changes that can be negative.
export function divergingBars({ items, width = 640, formatV = (v) => v, labelWidth = 178 }) {
  const rowH = 27, gap = 7, padR = 56;
  const height = items.length * (rowH + gap) + 4;
  const max = Math.max(...items.map((d) => Math.abs(d.value)));
  const mid = labelWidth + (width - labelWidth - padR) / 2;
  const half = (width - labelWidth - padR) / 2;
  const rows = items.map((d, i) => {
    const y = i * (rowH + gap) + 2;
    const w = Math.max(2, (Math.abs(d.value) / max) * half);
    const x = d.value >= 0 ? mid : mid - w;
    const fill = d.value >= 0 ? '#bf3b26' : '#2456a6';
    const tx = d.value >= 0 ? mid + w + 7 : mid - w - 7;
    const anchor = d.value >= 0 ? 'start' : 'end';
    return `<text x="${labelWidth - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" class="lab">${esc(d.label)}</text>` +
      `<rect x="${x.toFixed(1)}" y="${y + 3}" width="${w.toFixed(1)}" height="${rowH - 6}" rx="4" fill="${fill}"><title>${esc(d.label)}: ${formatV(d.value)}</title></rect>` +
      `<text x="${tx.toFixed(1)}" y="${y + rowH / 2 + 4}" text-anchor="${anchor}" class="val">${formatV(d.value)}</text>`;
  }).join('');
  const zero = `<line x1="${mid}" y1="0" x2="${mid}" y2="${height}" stroke="${AXIS}" stroke-dasharray="3 3"/>`;
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img"><style>.lab{font:12.5px system-ui,sans-serif;fill:${INK}}.val{font:600 12.5px system-ui,sans-serif;fill:${INK}}</style>${zero}${rows}</svg>`;
}

// Two-series grouped bars (e.g. births vs deaths). items: [{label, a, b}].
export function groupedBars({ items, width = 660, height = 270, colorA = '#bf3b26', colorB = '#2456a6', formatV = (v) => v }) {
  const padL = 40, padR = 10, padT = 22, padB = 30;
  const hi = niceCeil(Math.max(...items.flatMap((d) => [d.a, d.b])) * 1.05);
  const iw = width - padL - padR, ih = height - padT - padB;
  const gw = iw / items.length, bw = gw * 0.32;
  const Y = (v) => padT + ih - (v / hi) * ih;
  const grid = ticks(0, hi).map((t) =>
    `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${GRID}"/>` +
    `<text x="${padL - 7}" y="${Y(t) + 4}" text-anchor="end" class="tick">${formatV(t)}</text>`).join('');
  const bars = items.map((d, i) => {
    const gx = padL + i * gw + gw * 0.14;
    return `<rect x="${gx.toFixed(1)}" y="${Y(d.a)}" width="${bw}" height="${(Y(0) - Y(d.a)).toFixed(1)}" rx="2.5" fill="${colorA}"><title>${esc(d.label)} births: ${formatV(d.a)}</title></rect>` +
      `<rect x="${(gx + bw + 2).toFixed(1)}" y="${Y(d.b)}" width="${bw}" height="${(Y(0) - Y(d.b)).toFixed(1)}" rx="2.5" fill="${colorB}"><title>${esc(d.label)} deaths: ${formatV(d.b)}</title></rect>` +
      `<text x="${(gx + bw).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="tick">${esc(d.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img"><style>.tick{font:11px system-ui,sans-serif;fill:${AXIS}}</style>${grid}${bars}</svg>`;
}

// A donut of parts: [{name, value, color}]. Centre shows the total label.
export function donutChart({ parts, size = 230, centerTop = '', centerBottom = '' }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = size / 2 - 6, cx = size / 2, cy = size / 2, inner = r * 0.62;
  let a0 = -Math.PI / 2;
  const arcs = parts.map((p) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    a0 = a1;
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${p.color}"><title>${esc(p.name)}: ${((p.value / total) * 100).toFixed(1)}%</title></path>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img">${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-top">${esc(centerTop)}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-bottom">${esc(centerBottom)}</text>` +
    `<style>.donut-top{font:700 19px system-ui,sans-serif;fill:${INK}}.donut-bottom{font:11.5px system-ui,sans-serif;fill:${AXIS}}</style></svg>`;
}

// A legend row for donut parts.
export function donutLegend(parts, formatV) {
  return `<ul class="legend">${parts.map((p) =>
    `<li><span class="swatch" style="background:${p.color}"></span><span class="legend-name">${esc(p.name)}</span><span class="legend-value">${formatV(p)}</span></li>`).join('')}</ul>`;
}
