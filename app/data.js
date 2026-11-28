// data.js — every figure the site shows, each with its source and year.
// Sources, gathered from the publishers' own releases:
//   NBS  = National Bureau of Statistics of China, "Statistical Communiqué of the
//          People's Republic of China on the 2024 National Economic and Social
//          Development", 28 Feb 2025 (stats.gov.cn).
//   NBS-R = NBS annual series as revised after the Fifth National Economic Census
//          (Dec 2024), republished by the IMF IFS / FRED (series NGDPXDCCNA).
//   NHC  = National Health Commission of China.
//   GAC  = General Administration of Customs figures as carried in the NBS communiqué.
// Yuan figures are current-price. "bn" = billion yuan unless a unit says otherwise.

export const SOURCE_NBS = 'NBS, Statistical Communiqué 2024';
export const SOURCE_NBS_SERIES = 'NBS annual data, revised after the Fifth National Economic Census';
export const SOURCE_NHC = 'National Health Commission';

// The newest complete year, 2025, at a glance (NBS releases of Jan 2026,
// population series via NBS annual data).
export const headline2025 = [
  { label: 'GDP, 2025', value: '¥140.19 tn', note: '+5.0% on 2024', source: SOURCE_NBS_SERIES },
  { label: 'GDP per head, 2025', value: '¥99,665', note: '≈ US$13,950', source: SOURCE_NBS_SERIES },
  { label: 'Population, end-2025', value: '1,404.89 m', note: '−3.39 m in the year', source: SOURCE_NBS_SERIES },
  { label: 'Births, 2025', value: '7.92 m', note: 'birth rate 5.63‰', source: SOURCE_NBS_SERIES },
  { label: 'Urbanisation, 2025', value: '67.9%', note: 'of permanent residents', source: SOURCE_NBS_SERIES },
  { label: 'Deaths, 2025', value: '11.31 m', note: 'death rate 8.04‰', source: SOURCE_NBS_SERIES },
];

// GDP at current prices, billion yuan (NBS-R; 2025 preliminary).
export const gdpLevel = [
  { year: 2018, value: 93601.0 }, { year: 2019, value: 100587.2 },
  { year: 2020, value: 103486.8 }, { year: 2021, value: 117382.3 },
  { year: 2022, value: 123402.9 }, { year: 2023, value: 129427.2 },
  { year: 2024, value: 134806.6 }, { year: 2025, value: 140187.9 },
];

// Real GDP growth, percent year on year (NBS-R; 2025 preliminary).
export const gdpGrowth = [
  { year: 2018, value: 6.8 }, { year: 2019, value: 6.1 },
  { year: 2020, value: 2.3 }, { year: 2021, value: 8.6 },
  { year: 2022, value: 3.1 }, { year: 2023, value: 5.4 },
  { year: 2024, value: 5.0 }, { year: 2025, value: 5.0 },
];

// GDP per head, yuan (NBS-R; 2025 preliminary).
export const gdpPerHead = [
  { year: 2018, value: 66726 }, { year: 2019, value: 71453 },
  { year: 2020, value: 73338 }, { year: 2021, value: 83111 },
  { year: 2022, value: 87385 }, { year: 2023, value: 91746 },
  { year: 2024, value: 95677 }, { year: 2025, value: 99665 },
];

// 2024 GDP by industry, billion yuan, preliminary communiqué figures (NBS).
export const sectors2024 = [
  { name: 'Services (tertiary)', value: 76558.3, share: 56.7, growth: 5.0, color: '#2456a6' },
  { name: 'Industry & construction (secondary)', value: 49208.7, share: 36.5, growth: 5.3, color: '#bf3b26' },
  { name: 'Agriculture (primary)', value: 9141.4, share: 6.8, growth: 3.5, color: '#d9a441' },
];

// Quarterly real GDP growth through 2024, percent (NBS).
export const gdpQuarters2024 = [
  { q: 'Q1 2024', value: 5.3 }, { q: 'Q2 2024', value: 4.7 },
  { q: 'Q3 2024', value: 4.6 }, { q: 'Q4 2024', value: 5.4 },
];

// What drove 2024 growth: contribution to the 5.0% rise, percentage points (NBS).
export const growthDrivers2024 = [
  { name: 'Final consumption', points: 2.2 },
  { name: 'Net exports of goods & services', points: 1.5 },
  { name: 'Gross capital formation', points: 1.3 },
];

// Year-end population, millions (NBS annual data).
export const population = [
  { year: 2015, value: 1383.26 }, { year: 2016, value: 1392.32 },
  { year: 2017, value: 1400.11 }, { year: 2018, value: 1405.41 },
  { year: 2019, value: 1410.08 }, { year: 2020, value: 1412.12 },
  { year: 2021, value: 1412.60 }, { year: 2022, value: 1411.75 },
  { year: 2023, value: 1409.67 }, { year: 2024, value: 1408.28 },
  { year: 2025, value: 1404.89 },
];

// Births and deaths, millions (NBS annual data).
export const birthsDeaths = [
  { year: 2015, births: 16.55, deaths: 9.75 }, { year: 2016, births: 17.86, deaths: 9.77 },
  { year: 2017, births: 17.23, deaths: 9.86 }, { year: 2018, births: 15.23, deaths: 9.93 },
  { year: 2019, births: 14.65, deaths: 9.98 }, { year: 2020, births: 12.00, deaths: 9.97 },
  { year: 2021, births: 10.62, deaths: 10.14 }, { year: 2022, births: 9.56, deaths: 10.41 },
  { year: 2023, births: 9.02, deaths: 11.10 }, { year: 2024, births: 9.54, deaths: 10.93 },
  { year: 2025, births: 7.92, deaths: 11.31 },
];

// Population composition at end-2024 (NBS, Communiqué Table 1).
export const ageStructure2024 = [
  { name: 'Aged 0–15', millions: 239.99, share: 17.1 },
  { name: 'Aged 16–59', millions: 857.98, share: 60.9 },
  { name: 'Aged 60 and over', millions: 310.31, share: 22.0 },
  { name: 'of which: aged 65 and over', millions: 220.23, share: 15.6 },
];

export const sexSplit2024 = [
  { name: 'Male', millions: 719.09, share: 51.1 },
  { name: 'Female', millions: 689.19, share: 48.9 },
];

export const urbanRural2024 = [
  { name: 'Urban residents', millions: 943.50, share: 67.0 },
  { name: 'Rural residents', millions: 464.78, share: 33.0 },
];

// Urbanisation rate of permanent residents, percent (NBS).
export const urbanisation = [
  { year: 2015, value: 56.1 }, { year: 2016, value: 57.4 },
  { year: 2017, value: 58.5 }, { year: 2018, value: 59.6 },
  { year: 2019, value: 60.6 }, { year: 2020, value: 63.9 },
  { year: 2021, value: 64.7 }, { year: 2022, value: 65.2 },
  { year: 2023, value: 66.2 }, { year: 2024, value: 67.0 },
  { year: 2025, value: 67.9 },
];

// Life expectancy at birth, years (NHC / NBS census releases).
export const lifeExpectancy = [
  { year: 2010, value: 74.8 }, { year: 2015, value: 76.3 },
  { year: 2020, value: 77.9 }, { year: 2024, value: 79.0 },
];

// Per-head disposable income, yuan (NBS household survey).
export const incomeLevel = [
  { year: 2015, value: 21966 }, { year: 2016, value: 23821 },
  { year: 2017, value: 25974 }, { year: 2018, value: 28228 },
  { year: 2019, value: 30733 }, { year: 2020, value: 32189 },
  { year: 2021, value: 35128 }, { year: 2022, value: 36883 },
  { year: 2023, value: 39218 }, { year: 2024, value: 41314 },
];

// 2024 income by quintile of the population, yuan per head (NBS).
export const incomeQuintiles2024 = [
  { name: 'Lowest fifth', value: 9542 }, { name: 'Lower-middle fifth', value: 21608 },
  { name: 'Middle fifth', value: 33925 }, { name: 'Upper-middle fifth', value: 53359 },
  { name: 'Highest fifth', value: 98809 },
];

export const incomeFacts2024 = {
  mean: 41314, meanGrowth: 5.3, realGrowth: 5.1, median: 34707,
  urban: 54188, urbanGrowth: 4.6, rural: 23119, ruralGrowth: 6.6, ratio: 2.34,
};

// Work in 2024 (NBS).
export const workFacts2024 = [
  { label: 'People in work', value: '734.39 m', note: 'of whom 473.45 m in towns and cities (64.5%)' },
  { label: 'New urban jobs created', value: '12.56 m', note: '0.12 m more than in 2023' },
  { label: 'Surveyed urban unemployment', value: '5.1%', note: '2024 average, and 5.1% at year-end' },
  { label: 'Rural migrant workers', value: '299.73 m', note: '+0.7%; 178.71 m working away from home' },
  { label: 'Overall labour productivity', value: '¥173,898', note: 'output per employed person, +4.9%' },
  { label: 'New business entities', value: '27.37 m', note: 'about 24,000 new enterprises a day' },
];

// Consumer price change by category, 2024, percent (NBS).
export const cpiCategories2024 = [
  { name: 'Other goods & services', value: 3.8 }, { name: 'Education, culture & recreation', value: 1.5 },
  { name: 'Clothing', value: 1.4 }, { name: 'Health care', value: 1.3 },
  { name: 'Household goods & services', value: 0.5 }, { name: 'Housing', value: 0.1 },
  { name: 'Food, tobacco & alcohol', value: -0.1 }, { name: 'Transport & communication', value: -1.9 },
];

// Industry in 2024 (NBS).
export const industryFacts2024 = [
  { label: 'Industrial value added', value: '¥40,544 bn', note: '+5.7%; large firms +5.8%' },
  { label: 'Manufacturing growth', value: '+6.1%', note: 'large firms; mining +3.1%, utilities +5.3%' },
  { label: 'High-tech manufacturing', value: '+8.9%', note: '16.3% of large-firm industrial value added' },
  { label: 'Equipment manufacturing', value: '+7.7%', note: '34.6% of large-firm industrial value added' },
];

// Retail and investment in 2024 (NBS).
export const demandFacts2024 = [
  { label: 'Retail sales of consumer goods', value: '¥48,335 bn', note: '+3.5%; urban ¥41,781 bn, rural ¥6,553 bn' },
  { label: 'Online retail sales', value: '¥15,229 bn', note: '+7.2%; physical goods online ¥12,788 bn = 26.5% of all retail' },
  { label: 'Fixed-asset investment', value: '¥51,437 bn', note: '+3.2% (excl. rural households); equipment purchases +15.7%' },
  { label: 'Investment by industry', value: '+12.0%', note: 'secondary industry; primary +2.6%, high-tech industries +8.0%' },
];

// Trade in goods, 2024, billion yuan (GAC figures in the NBS communiqué).
export const trade2024 = [
  { name: 'Exports', value: 25454.5, growth: 7.1 },
  { name: 'Imports', value: 18392.3, growth: 2.3 },
];
export const tradeFacts2024 = {
  total: 43846.8, totalGrowth: 5.0, surplus: 7062.2, reserves: 'US$3,202.4 bn',
  rate: '¥7.1217 = US$1 (2024 average)',
};

// Output of emblematic products, 2024 (NBS).
export const newEconomy2024 = [
  { label: 'New-energy vehicles built', value: '13.17 m', note: '+38.7% in a year' },
  { label: 'Solar cells built', value: '680 GW', note: '0.68 bn kW of capacity, +15.7%' },
  { label: 'Service robots built', value: '10.52 m', note: '+15.6%' },
  { label: '3D printers built', value: '3.42 m', note: '+11.3%' },
  { label: 'E-commerce transactions', value: '¥46,409 bn', note: '+3.9%' },
  { label: 'Clean-energy electricity', value: '3,712.6 bn kWh', note: 'hydro, nuclear, wind and solar, +16.4%' },
];

// Food and environment, 2024 (NBS).
export const landFacts2024 = [
  { label: 'Grain harvest', value: '706.50 m t', note: '+1.6%, first year above 700 m t' },
  { label: 'of which: corn / rice / wheat', value: '294.9 / 207.5 / 140.1 m t', note: 'soybeans 20.65 m t' },
  { label: 'Meat output', value: '96.63 m t', note: 'pork, beef, mutton and poultry, +0.2%' },
  { label: 'CO₂ per ¥10,000 of GDP', value: '−3.4%', note: 'carbon intensity fell again in 2024' },
  { label: 'Cities meeting air standards', value: '65.5%', note: 'of 339 monitored cities' },
  { label: 'Surface water rated good', value: '90.4%', note: 'Grade I–III of 3,641 monitored sections' },
];

// The four macro-regions, GDP 2024, billion yuan (NBS).
export const macroRegions2024 = [
  { name: 'Eastern region', value: 70235.6, growth: 5.0, color: '#2456a6' },
  { name: 'Western region', value: 28735.0, growth: 5.2, color: '#d9a441' },
  { name: 'Central region', value: 28715.6, growth: 5.0, color: '#bf3b26' },
  { name: 'Northeastern region', value: 6345.1, growth: 4.4, color: '#4d7c5f' },
];

export const cityClusters2024 = [
  { name: 'Yangtze River Economic Belt', value: 63022.8, growth: 5.4 },
  { name: 'Yangtze River Delta', value: 33169.1, growth: 5.5 },
  { name: 'Beijing–Tianjin–Hebei', value: 11539.4, growth: 5.2 },
];

// Provincial GDP 2024, billion yuan, preliminary (NBS provincial releases).
export const provinceGdp2024 = [
  { name: 'Guangdong', value: 14163.4, growth: 3.5, share: 10.5, perHead: 111146, population: 127.43 },
  { name: 'Jiangsu', value: 13700.8, growth: 5.8, share: 10.2, perHead: 160694, population: 85.26 },
  { name: 'Shandong', value: 9856.6, growth: 5.7, share: 7.3, perHead: null, population: null },
  { name: 'Zhejiang', value: 9013.1, growth: 5.5, share: 6.7, perHead: 135565, population: 66.49 },
  { name: 'Sichuan', value: 6469.7, growth: 5.7, share: 4.8, perHead: null, population: null },
  { name: 'Henan', value: 6359.0, growth: 5.1, share: 4.7, perHead: null, population: null },
  { name: 'Hubei', value: 6001.3, growth: null, share: null, perHead: 102832, population: 58.36 },
  { name: 'Fujian', value: 5776.1, growth: null, share: null, perHead: 137920, population: 41.88 },
  { name: 'Shanghai', value: 5392.7, growth: null, share: null, perHead: 217109, population: 24.84 },
  { name: 'Hunan', value: 5323.1, growth: null, share: null, perHead: null, population: null },
];

// GDP per head by province, 2024, yuan (NBS provincial releases).
export const provincePerHead2024 = [
  { name: 'Beijing', value: 228167 }, { name: 'Shanghai', value: 217109 },
  { name: 'Jiangsu', value: 160694 }, { name: 'Fujian', value: 137920 },
  { name: 'Zhejiang', value: 135565 }, { name: 'Tianjin', value: 132143 },
  { name: 'Guangdong', value: 111146 }, { name: 'Inner Mongolia', value: 110011 },
  { name: 'Hubei', value: 102832 }, { name: 'Chongqing', value: 100889 },
  { name: 'All-China average', value: 95749 },
];

// The data explorer: one row per indicator. value is display text; sortKey orders.
export const indicatorIndex = [
  { name: 'GDP', cat: 'Economy', value: '¥134,908 bn', year: 2024, change: '+5.0% real', source: SOURCE_NBS },
  { name: 'GDP', cat: 'Economy', value: '¥140,188 bn', year: 2025, change: '+5.0% real', source: SOURCE_NBS_SERIES },
  { name: 'GDP per head', cat: 'Economy', value: '¥95,749', year: 2024, change: '+5.1%', source: SOURCE_NBS },
  { name: 'GDP per head', cat: 'Economy', value: '¥99,665', year: 2025, change: '+5.2%', source: SOURCE_NBS_SERIES },
  { name: 'Services share of GDP', cat: 'Economy', value: '56.7%', year: 2024, change: '¥76,558 bn', source: SOURCE_NBS },
  { name: 'Industry & construction share of GDP', cat: 'Economy', value: '36.5%', year: 2024, change: '¥49,209 bn', source: SOURCE_NBS },
  { name: 'Agriculture share of GDP', cat: 'Economy', value: '6.8%', year: 2024, change: '¥9,141 bn', source: SOURCE_NBS },
  { name: 'Consumer prices (CPI)', cat: 'Economy', value: '+0.2%', year: 2024, change: 'producer prices −2.2%', source: SOURCE_NBS },
  { name: 'Retail sales of consumer goods', cat: 'Economy', value: '¥48,335 bn', year: 2024, change: '+3.5%', source: SOURCE_NBS },
  { name: 'Online retail sales', cat: 'Economy', value: '¥15,229 bn', year: 2024, change: '+7.2%', source: SOURCE_NBS },
  { name: 'Fixed-asset investment', cat: 'Economy', value: '¥51,437 bn', year: 2024, change: '+3.2%', source: SOURCE_NBS },
  { name: 'Industrial value added', cat: 'Economy', value: '¥40,544 bn', year: 2024, change: '+5.7%', source: SOURCE_NBS },
  { name: 'Goods exports', cat: 'Trade', value: '¥25,455 bn', year: 2024, change: '+7.1%', source: SOURCE_NBS },
  { name: 'Goods imports', cat: 'Trade', value: '¥18,392 bn', year: 2024, change: '+2.3%', source: SOURCE_NBS },
  { name: 'Goods trade surplus', cat: 'Trade', value: '¥7,062 bn', year: 2024, change: 'of ¥43,847 bn total trade', source: SOURCE_NBS },
  { name: 'Foreign-exchange reserves', cat: 'Trade', value: 'US$3,202 bn', year: 2024, change: 'year-end stock', source: SOURCE_NBS },
  { name: 'Population (year-end)', cat: 'People', value: '1,408.28 m', year: 2024, change: '−1.39 m', source: SOURCE_NBS },
  { name: 'Population (year-end)', cat: 'People', value: '1,404.89 m', year: 2025, change: '−3.39 m', source: SOURCE_NBS_SERIES },
  { name: 'Births', cat: 'People', value: '9.54 m', year: 2024, change: '6.77 per 1,000', source: SOURCE_NBS },
  { name: 'Births', cat: 'People', value: '7.92 m', year: 2025, change: '5.63 per 1,000', source: SOURCE_NBS_SERIES },
  { name: 'Deaths', cat: 'People', value: '10.93 m', year: 2024, change: '7.76 per 1,000', source: SOURCE_NBS },
  { name: 'Share aged 60 and over', cat: 'People', value: '22.0%', year: 2024, change: '310.31 m people', source: SOURCE_NBS },
  { name: 'Share aged 65 and over', cat: 'People', value: '15.6%', year: 2024, change: '220.23 m people', source: SOURCE_NBS },
  { name: 'Urbanisation rate', cat: 'People', value: '67.0%', year: 2024, change: '+0.84 pts', source: SOURCE_NBS },
  { name: 'Life expectancy', cat: 'People', value: '79.0 years', year: 2024, change: '77.9 in 2020', source: SOURCE_NHC },
  { name: 'People in work', cat: 'Work & income', value: '734.39 m', year: 2024, change: '64.5% of them urban', source: SOURCE_NBS },
  { name: 'Surveyed urban unemployment', cat: 'Work & income', value: '5.1%', year: 2024, change: 'annual average', source: SOURCE_NBS },
  { name: 'Disposable income per head', cat: 'Work & income', value: '¥41,314', year: 2024, change: '+5.1% real', source: SOURCE_NBS },
  { name: 'Disposable income, urban', cat: 'Work & income', value: '¥54,188', year: 2024, change: '+4.6% nominal', source: SOURCE_NBS },
  { name: 'Disposable income, rural', cat: 'Work & income', value: '¥23,119', year: 2024, change: '+6.6% nominal', source: SOURCE_NBS },
  { name: 'Rural migrant workers', cat: 'Work & income', value: '299.73 m', year: 2024, change: '+0.7%', source: SOURCE_NBS },
  { name: 'Largest provincial economy (Guangdong)', cat: 'Regions', value: '¥14,163 bn', year: 2024, change: '10.5% of national GDP', source: SOURCE_NBS },
  { name: 'Highest GDP per head (Beijing)', cat: 'Regions', value: '¥228,167', year: 2024, change: '2.38× the national average', source: SOURCE_NBS },
  { name: 'Eastern region GDP', cat: 'Regions', value: '¥70,236 bn', year: 2024, change: '+5.0%', source: SOURCE_NBS },
  { name: 'Yangtze River Delta GDP', cat: 'Regions', value: '¥33,169 bn', year: 2024, change: '+5.5%', source: SOURCE_NBS },
  { name: 'Grain harvest', cat: 'Land & environment', value: '706.50 m t', year: 2024, change: '+1.6%', source: SOURCE_NBS },
  { name: 'New-energy vehicles built', cat: 'Land & environment', value: '13.17 m', year: 2024, change: '+38.7%', source: SOURCE_NBS },
  { name: 'Clean-energy electricity', cat: 'Land & environment', value: '3,712.6 bn kWh', year: 2024, change: '+16.4%', source: SOURCE_NBS },
  { name: 'Surface water rated good', cat: 'Land & environment', value: '90.4%', year: 2024, change: 'Grade I–III sections', source: SOURCE_NBS },
];
