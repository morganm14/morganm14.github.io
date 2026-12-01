// Turns module4-app/listings.csv into listings.js for the TrueFit app.
// Run from the repo root after editing the spreadsheet:  node TrueFit/app/build-listings.js
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, '..', '..', 'module4-app', 'listings.csv');
const OUT = path.join(__dirname, 'listings.js');

// --- read the CSV (handles quoted fields with commas) ---
const text = fs.readFileSync(SRC, 'utf8').replace(/^﻿/, '');
const rows = []; let row = [], f = '', q = false;
for (let i = 0; i < text.length; i++) {
  const c = text[i];
  if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
  else if (c === '"') q = true;
  else if (c === ',') { row.push(f); f = ''; }
  else if (c === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; }
  else f += c;
}
if (f || row.length) { row.push(f); rows.push(row); }
const head = rows.shift();
const get = (r, k) => (r[head.indexOf(k)] || '').trim();

// --- job titles the app offers (solution.md, screen 1), and the words in a listing's title that put it there ---
const TITLE_RULES = [
  ['Financial analyst', /financ|fp&a|fin planning|revenue|investment|asset management|captives|commercial banking/],
  ['Business/data analyst', /business analyst|data analyst|business intelligence|analytics|pricing analyst|category development|business technology|rotational analyst|business process|analyst program/],
  ['Research analyst', /research|risk advisory|delivery center|analyst program/],
  ['Credit analyst', /credit|fraud/],
  ['Marketing coordinator/associate', /marketing (coordinator|associate|assistant|project|field)|coordinator, marketing|product marketing|marketing associate/],
  ['Digital marketing', /digital marketing|digital sales|social media|paid media|d2c|crm/],
  ['Operations analyst', /operations|contract & gas|sec processing|business process/],
  ['Supply chain analyst', /supply chain|freight|transportation|merchandis|trade planning/],
  ['Sales/business development', /sales|business development|management trainee/],
  ['Account representative', /account (representative|executive)|benefits associate|client/],
  ['Event coordinator/associate', /event coordinator|events? assistant|events marketing assistant/],
  ['Events marketing', /events marketing|sponsorships & eve/],
  ['Brand activation/experiential', /activation|experiential|sponsorship/],
  ['Corporate travel/incentive trips', /corporate travel|incentive trip/],
  ['Fundraising/special events', /fundrais|special events/],
];
// a listing whose title matched nothing falls back on its kind of work
const KIND_FALLBACK = { 'numbers/analysis': 'Business/data analyst', research: 'Research analyst', 'creative/marketing': 'Marketing coordinator/associate', operations: 'Operations analyst', 'people/clients': 'Sales/business development' };

function salaryMin(s) {
  const t = s.toLowerCase();
  if (!t || t.startsWith('not stated')) return null;
  const m = t.match(/\$?\s*([\d,]+(?:\.\d+)?)/);
  if (!m) return null;
  let n = parseFloat(m[1].replace(/,/g, ''));
  if (/per hour|\/hr|hour/.test(t) || n < 200) n *= 2080;            // hourly -> yearly (40 h x 52 wk)
  else if (/per month|monthly|\/mo|pay per month/.test(t) || n < 15000) n *= 12;  // monthly -> yearly
  return Math.round(n);
}
function experience(s) {
  const t = s.toLowerCase();
  if (!t || t.startsWith('not stated')) return { min: null, soft: false };
  if (t.startsWith('not required') || /^less than|^<|^under/.test(t)) return { min: 0, soft: false };
  if (/\(or (a )?(bachelor|degree)|or degree\)/.test(t)) return { min: 0, soft: true };   // "2 (or bachelor's ...)": a degree counts instead
  if (/^[\d\s\-+]+preferred/.test(t)) return { min: 0, soft: true };                      // "1-3 preferred": nice to have, not required
  const m = t.match(/\d+/);
  return { min: m ? +m[0] : null, soft: false };
}

const out = rows.filter((r) => get(r, 'id')).map((r) => {
  const title = get(r, 'title'), lt = title.toLowerCase(), kind = get(r, 'kind_of_work');
  let titles = TITLE_RULES.filter(([, re]) => re.test(lt)).map(([n]) => n);
  if (!titles.length && KIND_FALLBACK[kind]) titles = [KIND_FALLBACK[kind]];
  // a job_titles column (semicolon list) overrides the guess from the title words
  const override = get(r, 'job_titles');
  if (override) titles = override.split(';').map((s) => s.trim()).filter(Boolean);
  const exp = experience(get(r, 'experience_years'));
  const blob = (title + ' ' + get(r, 'culture') + ' ' + get(r, 'notes')).toLowerCase();
  return {
    id: +get(r, 'id'), title, company: get(r, 'company'),
    city: get(r, 'city').split(',')[0].trim(), place: get(r, 'city'),
    source: get(r, 'source'), url: get(r, 'url'),
    salary: get(r, 'salary'), salaryMin: salaryMin(get(r, 'salary')),
    exp: get(r, 'experience_years'), expMin: exp.min, expSoft: exp.soft,
    kind, size: get(r, 'company_size'), industry: get(r, 'industry'),
    culture: get(r, 'culture'), benefits: get(r, 'benefits'),
    posted: get(r, 'posting_date'), collected: get(r, 'date_collected'), notes: get(r, 'notes'),
    description: get(r, 'description') || null,
    titles,
    hybrid: /hybrid|remote/.test(blob),
    partTime: /part[- ]time/.test(blob),
  };
});

fs.writeFileSync(OUT, '// Built from module4-app/listings.csv by build-listings.js. Do not edit by hand.\nwindow.LISTINGS = ' + JSON.stringify(out, null, 1) + ';\n');
console.log('wrote ' + out.length + ' listings to ' + OUT);
const count = {}; out.forEach((l) => l.titles.forEach((t) => count[t] = (count[t] || 0) + 1));
TITLE_RULES.forEach(([n]) => console.log(String(count[n] || 0).padStart(3), n));
