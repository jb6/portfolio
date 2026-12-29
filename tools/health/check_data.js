// The file comes from the job that reads the web. It must have exactly the expected shape, or it is refused.
const H = require('../../assets/health/engine.js');
const no = (why) => { throw new Error('refused: ' + why); };
const keys = (o, want, w) => Object.keys(o).every((x) => want.includes(x)) || no(w + ': unexpected field');
const text = (t, max) => typeof t === 'string' && t.length <= max && !/<\w/.test(t);
const link = (u) => u === '' || (typeof u === 'string' && u.length < 300 && /^https:\/\/(doi\.org\/10\.|europepmc\.org\/article\/MED\/)[^\s"'<>]+$/.test(u));
const year = (y) => Number.isInteger(y) && y >= 1900 && y <= new Date().getFullYear() + 1, count = (n) => Number.isInteger(n) && n >= 0;
const point = (p) => { keys(p, ['t', 'y', 'c', 'u'], 'study'); if (!text(p.t, 700) || !year(p.y) || !count(p.c) || !link(p.u)) no('study ' + JSON.stringify(p).slice(0, 200)); };
function subject(k, r) {
  keys(r, ['q', 'place', 'at', 'n', 'Y', 'first', 'turn', 'strong', 'all', 'list'], k);
  if (k !== r.place + '|' + r.q || !(r.place in H.PLACES) || !Number.isFinite(Date.parse(r.at)) || !count(r.n) || !count(r.strong) || !count(r.all)) no(k);
  if (!r.Y.length || !r.Y.every((y) => y.length === 2 && year(y[0]) && count(y[1]))) no(k + ': years');
  if (r.first) point(r.first); r.turn.forEach(point);
  for (const x of r.list) { keys(x, ['t', 'd', 'j', 'p', 'k', 'x', 'u'], k); if (!text(x.t, 700) || !text(x.x, 2500) || !text(x.j, 300) || !text(x.p, 60) || !/^\d{4}-\d\d-\d\d$/.test(x.d) || !['meta', 'review', 'trial', 'study'].includes(x.k) || !link(x.u)) no(k + ': ' + JSON.stringify(x).slice(0, 200)); }
}
module.exports = { subject };
if (require.main === module) {
  try {
    const E = Object.entries(JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8')));
    if (!E.length || E.length > 400) no('wrong number of subjects');
    E.forEach(([k, r]) => subject(k, r)); console.log(`file accepted: ${E.length} subjects`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
