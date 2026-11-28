// views.js — one renderer per page of the site. Each returns nothing; it fills
// the #view element it is handed and wires that page's own controls.
import {
  headline2025, gdpLevel, gdpGrowth, gdpPerHead, sectors2024, gdpQuarters2024,
  growthDrivers2024, population, birthsDeaths, ageStructure2024, sexSplit2024,
  urbanRural2024, urbanisation, lifeExpectancy, incomeLevel, incomeQuintiles2024,
  incomeFacts2024, workFacts2024, cpiCategories2024, industryFacts2024,
  demandFacts2024, trade2024, tradeFacts2024, newEconomy2024, landFacts2024,
  macroRegions2024, cityClusters2024, provinceGdp2024, provincePerHead2024,
  indicatorIndex, SOURCE_NBS, SOURCE_NBS_SERIES, SOURCE_NHC,
} from './data.js';
import { esc, lineChart, barChart, hBarChart, divergingBars, groupedBars, donutChart, donutLegend } from './charts.js';

const bn = (v) => '¥' + Math.round(v).toLocaleString('en-US') + ' bn';
const num = (v) => v.toLocaleString('en-US');

function kpiGrid(items) {
  return `<div class="kpis">${items.map((k) =>
    `<article class="kpi"><p class="kpi-label">${esc(k.label)}</p><p class="kpi-value">${esc(k.value)}</p><p class="kpi-note">${esc(k.note)}</p></article>`).join('')}</div>`;
}

function card(title, source, body, wide = false) {
  return `<section class="card${wide ? ' card-wide' : ''}"><header class="card-head"><h3>${esc(title)}</h3>${source ? `<p class="card-source">${esc(source)}</p>` : ''}</header>${body}</section>`;
}

function factList(facts) {
  return `<dl class="facts">${facts.map((f) =>
    `<div class="fact"><dt>${esc(f.label)}</dt><dd class="fact-value">${esc(f.value)}</dd><dd class="fact-note">${esc(f.note)}</dd></div>`).join('')}</dl>`;
}

function shareBars(rows, unit) {
  return `<div class="sharebars">${rows.map((r) =>
    `<div class="sharebar"><span class="sharebar-name">${esc(r.name)}</span><span class="sharebar-track"><span class="sharebar-fill" style="width:${r.share}%"></span></span><span class="sharebar-val">${r.millions.toLocaleString('en-US')} m · ${r.share}%</span></div>`).join('')}</div>`;
}

function sourceFooter() {
  return `<footer class="sources"><h3>Sources</h3><p>National Bureau of Statistics of China (NBS), <em>Statistical Communiqué of the People's Republic of China on the 2024 National Economic and Social Development</em>, 28 February 2025 — the source of every 2024 figure not otherwise marked. Historical series: NBS annual data as revised after the Fifth National Economic Census (2024), republished in the IMF's International Financial Statistics. Life expectancy: National Health Commission. Trade: General Administration of Customs figures as published in the communiqué. All figures are as published; nothing here is estimated by the site.</p></footer>`;
}

function gdpChartHtml(mode) {
  if (mode === 'growth') {
    return barChart({ items: gdpGrowth.map((d) => ({ label: String(d.year), value: d.value })), color: '#2456a6', formatV: (v) => v.toFixed(1) + '%' });
  }
  return lineChart({ points: gdpLevel.map((d) => ({ x: String(d.year), y: d.value / 1000 })), color: '#bf3b26', formatY: (v) => '¥' + v.toFixed(0) + ' tn' });
}

export function renderOverview(el) {
  const donut = donutChart({ parts: sectors2024, centerTop: '¥134.9 tn', centerBottom: 'GDP, 2024' });
  const legend = donutLegend(sectors2024, (p) => `${bn(p.value)} · ${p.share}% · +${p.growth}%`);
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">National statistics of China · 中国国家统计</p>
    <h2>One country, told in its official numbers</h2>
    <p class="hero-lede">The headline figures of the world's second-largest economy and most populous nation — its output, its people, its provinces and its prices — drawn from China's own statistical releases, each with its source and year.</p>
  </section>
  <h3 class="section-title">2025 at a glance — the newest complete year</h3>
  ${kpiGrid(headline2025)}
  <div class="grid">
    ${card('Gross domestic product, 2018–2025', SOURCE_NBS_SERIES, `
      <div class="toggle" role="group" aria-label="GDP chart mode">
        <button class="toggle-btn is-on" data-gdp-mode="level">Level, ¥ trillion</button>
        <button class="toggle-btn" data-gdp-mode="growth">Real growth, %</button>
      </div>
      <div id="gdpChart">${gdpChartHtml('level')}</div>
      <p class="card-note">GDP passed ¥100 trillion in 2020 and ¥140 trillion in 2025. Growth held at 5.0% in both 2024 and 2025.</p>`)}
    ${card('What the economy is made of, 2024', SOURCE_NBS, `
      <div class="donut-wrap">${donut}${legend}</div>
      <p class="card-note">Services now produce 56.7 cents of every yuan of GDP; agriculture, which employed the majority two generations ago, produces 6.8.</p>`)}
    ${card('The people, end-2024', SOURCE_NBS, `
      <h4 class="mini-title">By age</h4>${shareBars(ageStructure2024.slice(0, 3))}
      <h4 class="mini-title">Where they live</h4>${shareBars(urbanRural2024)}
      <h4 class="mini-title">Women and men</h4>${shareBars(sexSplit2024)}
      <p class="card-note">Population peaked at 1,412.60 million at the end of 2021 and has eased since: 1,408.28 million at end-2024, 1,404.89 million at end-2025.</p>`)}
    ${card('New forces, 2024', SOURCE_NBS, factList(newEconomy2024))}
  </div>
  ${card('Ten numbers that frame the country', 'NBS releases, 2024–2025', `
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Indicator</th><th>Figure</th><th>Year</th><th>Change / detail</th></tr></thead><tbody>
    ${indicatorIndex.filter((r) => [0, 2, 4, 16, 18, 22, 27, 31, 35, 37].includes(indicatorIndex.indexOf(r))).map((r) =>
      `<tr><td>${esc(r.name)}</td><td class="num">${esc(r.value)}</td><td>${r.year}</td><td>${esc(r.change)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="card-note">The full index — ${indicatorIndex.length} indicators with sources — is on the <a href="#/data">Data page</a>.</p>`, true)}
  ${sourceFooter()}`;
  el.querySelectorAll('[data-gdp-mode]').forEach((btn) => btn.addEventListener('click', () => {
    el.querySelectorAll('[data-gdp-mode]').forEach((b) => b.classList.toggle('is-on', b === btn));
    el.querySelector('#gdpChart').innerHTML = gdpChartHtml(btn.dataset.gdpMode);
  }));
}

export function renderEconomy(el) {
  el.innerHTML = `
  <section class="page-head"><h2>The economy</h2><p>Output, industry, spending and trade — the machinery behind the headline growth rate.</p></section>
  <div class="grid">
    ${card('GDP and GDP per head, 2018–2025', SOURCE_NBS_SERIES, `
      ${lineChart({ points: gdpLevel.map((d) => ({ x: String(d.year), y: d.value / 1000 })), color: '#bf3b26', formatY: (v) => '¥' + v.toFixed(0) + ' tn' })}
      <p class="card-note">Per head of population, GDP rose from ¥66,726 in 2018 to ¥99,665 in 2025 — within sight of the ¥100,000 line.</p>`)}
    ${card('Real growth through 2024, by quarter', SOURCE_NBS, `
      ${barChart({ items: gdpQuarters2024.map((d) => ({ label: d.q, value: d.value })), color: '#2456a6', formatV: (v) => v.toFixed(1) + '%' })}
      <h4 class="mini-title">What drove the 5.0% of 2024 (percentage points)</h4>
      ${hBarChart({ items: growthDrivers2024.map((d) => ({ label: d.name, value: d.points })), color: '#4d7c5f', formatV: (v) => v.toFixed(1) + ' pts', labelWidth: 208 })}
      <p class="card-note">Consumption remains the largest engine, contributing 2.2 of the 5.0 points; net exports added an unusually large 1.5.</p>`)}
    ${card('Industry, 2024', SOURCE_NBS, factList(industryFacts2024))}
    ${card('Spending and investment, 2024', SOURCE_NBS, factList(demandFacts2024))}
    ${card('Trade in goods, 2024', SOURCE_NBS, `
      ${hBarChart({ items: trade2024.map((d) => ({ label: d.name, value: d.value, display: bn(d.value) + ' · +' + d.growth + '%' })), color: '#2456a6', formatV: (v) => bn(v), labelWidth: 70 })}
      <dl class="facts">
        <div class="fact"><dt>Total trade</dt><dd class="fact-value">¥43,847 bn</dd><dd class="fact-note">+5.0%, a record high</dd></div>
        <div class="fact"><dt>Trade surplus</dt><dd class="fact-value">¥7,062 bn</dd><dd class="fact-note">exports over imports of goods</dd></div>
        <div class="fact"><dt>FX reserves</dt><dd class="fact-value">${esc(tradeFacts2024.reserves)}</dd><dd class="fact-note">year-end 2024; ${esc(tradeFacts2024.rate)}</dd></div>
      </dl>`)}
    ${card('Prices, 2024 — where inflation lived', SOURCE_NBS, `
      ${divergingBars({ items: cpiCategories2024.map((d) => ({ label: d.name, value: d.value })), formatV: (v) => (v > 0 ? '+' : '') + v.toFixed(1) + '%' })}
      <p class="card-note">All-items CPI rose just 0.2% in 2024. Services and clothing pushed up; cheaper transport and communication pulled down. Producer prices fell 2.2%.</p>`)}
  </div>
  ${sourceFooter()}`;
}

export function renderPeople(el) {
  el.innerHTML = `
  <section class="page-head"><h2>People &amp; society</h2><p>1.41 billion lives in numbers: how many, how old, where they live, what they earn and how long they live.</p></section>
  <div class="grid">
    ${card('Population, year-end, 2015–2025', SOURCE_NBS_SERIES, `
      ${lineChart({ points: population.map((d) => ({ x: String(d.year), y: d.value })), color: '#2456a6', formatY: (v) => v.toFixed(0) + ' m', labelEvery: 2 })}
      <p class="card-note">The total crested in 2021. Deaths have exceeded births since 2022, so the count now falls each year — by 3.39 million in 2025.</p>`)}
    ${card('Births and deaths, millions a year', SOURCE_NBS_SERIES, `
      ${groupedBars({ items: birthsDeaths.map((d) => ({ label: String(d.year), a: d.births, b: d.deaths })), formatV: (v) => v.toFixed(1) })}
      <p class="legend-inline"><span class="swatch" style="background:#bf3b26"></span> Births <span class="swatch" style="background:#2456a6"></span> Deaths</p>
      <p class="card-note">Births halved in under a decade, from 17.86 million in 2016 to 7.92 million in 2025 — with a small dragon-year uptick to 9.54 million in 2024.</p>`)}
    ${card('An ageing country, end-2024', SOURCE_NBS, `
      ${shareBars(ageStructure2024)}
      <p class="card-note">One resident in five is over 60; one in seven is a child under 16. The 16–59 working-age group numbers 857.98 million.</p>`)}
    ${card('Cities keep filling, lives keep lengthening', SOURCE_NBS + '; ' + SOURCE_NHC, `
      ${lineChart({ points: urbanisation.map((d) => ({ x: String(d.year), y: d.value })), color: '#4d7c5f', formatY: (v) => v.toFixed(0) + '%', labelEvery: 2 })}
      <dl class="facts">
        <div class="fact"><dt>Life expectancy, 2024</dt><dd class="fact-value">79.0 years</dd><dd class="fact-note">up from 77.9 in 2020 and 74.8 in 2010 (${esc(SOURCE_NHC)})</dd></div>
        <div class="fact"><dt>Urban residents, end-2024</dt><dd class="fact-value">943.50 m</dd><dd class="fact-note">67.0% of the population; 464.78 m rural</dd></div>
      </dl>`)}
    ${card('What people earn, per head', SOURCE_NBS, `
      ${lineChart({ points: incomeLevel.map((d) => ({ x: String(d.year), y: d.value })), color: '#bf3b26', formatY: (v) => '¥' + (v / 1000).toFixed(0) + 'k', labelEvery: 2 })}
      <p class="card-note">Disposable income per head reached ¥${num(incomeFacts2024.mean)} in 2024 (+${incomeFacts2024.realGrowth}% after prices); the median was ¥${num(incomeFacts2024.median)}. Urban incomes (¥${num(incomeFacts2024.urban)}) stand ${incomeFacts2024.ratio}× rural ones (¥${num(incomeFacts2024.rural)}), a gap that narrowed again in 2024.</p>`)}
    ${card('Income by fifths of the population, 2024', SOURCE_NBS, `
      ${hBarChart({ items: incomeQuintiles2024.map((d) => ({ label: d.name, value: d.value, display: '¥' + num(d.value) })), color: '#d9a441', formatV: (v) => '¥' + num(v), labelWidth: 128 })}
      <p class="card-note">The highest-earning fifth averages ¥98,809 a year; the lowest fifth, ¥9,542.</p>`)}
    ${card('Work, 2024', SOURCE_NBS, factList(workFacts2024), true)}
    ${card('Food and the environment, 2024', SOURCE_NBS, factList(landFacts2024), true)}
  </div>
  ${sourceFooter()}`;
}

function provinceChartHtml(mode) {
  if (mode === 'perhead') {
    return hBarChart({ items: provincePerHead2024.map((d) => ({ label: d.name, value: d.value, display: '¥' + num(d.value), color: d.name === 'All-China average' ? '#8a8f98' : '#2456a6' })), formatV: (v) => '¥' + num(v), labelWidth: 118 });
  }
  return hBarChart({ items: provinceGdp2024.map((d) => ({ label: d.name, value: d.value, display: bn(d.value) })), formatV: (v) => bn(v), labelWidth: 88 });
}

export function renderRegions(el) {
  el.innerHTML = `
  <section class="page-head"><h2>Regions &amp; provinces</h2><p>China's economy is continental in scale: its largest province alone would rank among the world's ten biggest economies.</p></section>
  <div class="grid">
    ${card('The four macro-regions, GDP 2024', SOURCE_NBS, `
      ${hBarChart({ items: macroRegions2024.map((d) => ({ label: d.name, value: d.value, display: bn(d.value) + ' · +' + d.growth + '%', color: d.color })), formatV: (v) => bn(v), labelWidth: 128 })}
      <p class="card-note">The east still produces more than half the national output. Regional figures are compiled separately and sum to slightly less than the national total.</p>`)}
    ${card('Great city clusters, GDP 2024', SOURCE_NBS, factList(cityClusters2024.map((c) => ({ label: c.name, value: bn(c.value), note: '+' + c.growth + '% in 2024' }))))}
    ${card('Provinces ranked', SOURCE_NBS, `
      <div class="toggle" role="group" aria-label="Province ranking mode">
        <button class="toggle-btn is-on" data-prov-mode="gdp">By total GDP</button>
        <button class="toggle-btn" data-prov-mode="perhead">By GDP per head</button>
      </div>
      <div id="provinceChart">${provinceChartHtml('gdp')}</div>
      <p class="card-note">Guangdong (¥14.16 tn) and Jiangsu (¥13.70 tn) together make a fifth of national GDP. Per head, Beijing and Shanghai lead at more than twice the national average of ¥95,749.</p>`, true)}
    ${card('Province table, 2024', SOURCE_NBS, `
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Province</th><th>GDP</th><th>Growth</th><th>Share</th><th>GDP per head</th><th>Population</th></tr></thead><tbody>
      ${provinceGdp2024.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${bn(p.value)}</td><td>${p.growth === null ? '—' : '+' + p.growth + '%'}</td><td>${p.share === null ? '—' : p.share.toFixed(1) + '%'}</td><td class="num">${p.perHead === null ? '—' : '¥' + num(p.perHead)}</td><td>${p.population === null ? '—' : p.population.toFixed(2) + ' m'}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="card-note">Preliminary provincial figures as published by the NBS and provincial bureaus; "—" marks a cell the releases behind this page did not state.</p>`, true)}
  </div>
  ${sourceFooter()}`;
  el.querySelectorAll('[data-prov-mode]').forEach((btn) => btn.addEventListener('click', () => {
    el.querySelectorAll('[data-prov-mode]').forEach((b) => b.classList.toggle('is-on', b === btn));
    el.querySelector('#provinceChart').innerHTML = provinceChartHtml(btn.dataset.provMode);
  }));
}

const CATEGORIES = ['All', ...new Set(indicatorIndex.map((r) => r.cat))];

function dataRowsHtml(rows) {
  if (!rows.length) return `<p class="empty-note">No indicator matches that search. Try a shorter word — "income", "trade", "births".</p>`;
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Indicator</th><th>Figure</th><th>Year</th><th>Change / detail</th><th>Source</th></tr></thead><tbody>
    ${rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${esc(r.value)}</td><td>${r.year}</td><td>${esc(r.change)}</td><td class="src">${esc(r.source)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

export function renderData(el) {
  el.innerHTML = `
  <section class="page-head"><h2>Data explorer</h2><p>Every headline indicator on the site, in one searchable table. Filter it, then take it with you as a CSV file.</p></section>
  ${card('Indicator index', 'NBS and NHC releases', `
    <div class="controls">
      <label class="control"><span>Search</span><input id="q" type="search" placeholder="Try “income” or “trade”…" autocomplete="off"></label>
      <label class="control"><span>Category</span><select id="cat">${CATEGORIES.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
      <button id="csv" class="action-btn" type="button">Download CSV</button>
      <p class="count" id="count"></p>
    </div>
    <div id="rows"></div>`, true)}
  ${sourceFooter()}`;
  const q = el.querySelector('#q'), cat = el.querySelector('#cat'), rowsBox = el.querySelector('#rows'), count = el.querySelector('#count');
  const current = () => indicatorIndex.filter((r) =>
    (cat.value === 'All' || r.cat === cat.value) &&
    (r.name + ' ' + r.value + ' ' + r.change).toLowerCase().includes(q.value.trim().toLowerCase()));
  const draw = () => {
    const rows = current();
    rowsBox.innerHTML = dataRowsHtml(rows);
    count.textContent = rows.length + ' of ' + indicatorIndex.length + ' indicators';
  };
  q.addEventListener('input', draw);
  cat.addEventListener('change', draw);
  el.querySelector('#csv').addEventListener('click', () => {
    const lines = ['indicator,figure,year,change_or_detail,source'];
    for (const r of current()) {
      lines.push([r.name, r.value, r.year, r.change, r.source].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(','));
    }
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'china-indicators.csv'; a.click();
    URL.revokeObjectURL(url);
  });
  draw();
}
