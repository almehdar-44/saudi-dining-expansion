// Run with Node.js 18+ using "node verify.cjs". No packages or network required.
const assert = require('node:assert/strict');
const cities = require('./data/cities.json');
const scores = require('./data/scenarios.json');
const sum = (rows, field) => rows.reduce((total, c) => total + c[field], 0);
const round = x => Number(x.toFixed(2));
const names = rows => rows.map(c => c.city).sort();
const unique = rows => new Set(names(rows)).size;
assert.equal(cities.length, 60);
assert.equal(unique(cities), 60);
for (const c of cities) {
  assert.equal(c.sar26 - c.sar25, c.added, c.city);
  assert.equal(round(100 * c.added / c.sar25), c.yoy, c.city);
  for (const r of [c.rank25, c.rank26]) assert.ok(Number.isInteger(r) && r >= 1 && r <= cities.length);
}
const shortlist = cities.filter(c => c.rank26 <= 5 ||
  (c.rank26 <= 15 && c.rank25 - c.rank26 >= 20));
assert.equal(shortlist.length, 8);
assert.deepEqual(names(shortlist), names(scores));

const priority = [];
for (const segment of new Set(scores.map(s => s.segment))) {
  const peers = scores.filter(s => s.segment === segment);
  const wins = new Map(peers.map(p => [p.city, 0]));
  for (const scenario of ['balanced', 'primary', 'stability']) {
    const ordered = [...peers].sort((a,b) => b[scenario] - a[scenario]);
    const margin = round(ordered[0][scenario] - ordered[1][scenario]);
    assert.ok(margin > 0, 'Review joint leaders in ' + segment);
    const winner = ordered[0].city;
    wins.set(winner, wins.get(winner) + 1);
    console.log(segment, scenario, winner, 'by', margin.toFixed(2), 'pts');
  }
  for (const [city,count] of wins) if (count >= 2) priority.push(city);
}
assert.deepEqual(priority.sort(), ['Hail','Khobar','Riyadh']);
const selected = shortlist.filter(c => priority.includes(c.city));
function reconcile(label, rows, expected) {
  const spending = sum(rows, 'sar26');
  const increase = sum(rows, 'added');
  const rate = round(100 * increase / sum(rows, 'sar25'));
  assert.deepEqual([spending, increase, rate], expected);
  console.log(label, 'SAR', spending, 'added', increase, 'YoY', rate + '%');
}
reconcile('All', cities, [54874896000,1900797000,3.59]);
reconcile('Shortlist', shortlist, [34278831100,1651589300,5.06]);
reconcile('Priority', selected, [22998968100,1319541700,6.09]);
const concentration = round(100 * sum(selected,'sar26') / sum(cities,'sar26'));
assert.equal(concentration, 41.91);
console.log('Checks passed. Priority share of covered spending:', concentration + '%');
