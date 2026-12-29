// Every day: prepares the popular subjects, so that the page opens at once and still works if a library is down.
// Rules: a subject that can't be read keeps its previous version and its previous date. Nothing is invented. The run turns red if nothing could be read.
const fs = require('fs'), path = require('path'), H = require('../../assets/health/engine.js');
const out = process.argv[2] || path.join(__dirname, '../../assets/health/data.json'), KEY = process.env.OPENALEX_KEY;
const get = async (u) => { const r = await fetch(u.includes('openalex') && KEY ? u + '&api_key=' + KEY : u, { signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'joycebessis.com health research' } }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
(async () => {
  const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {}, data = { ...old }; let ok = 0, no = 0;
  const all = Object.values(H.SECTIONS).flat(), places = KEY ? Object.keys(H.PLACES) : ['world'], day = Math.floor(Date.now() / 864e5);
  const jobs = places.flatMap((p) => all.map((q) => [q, p])).filter((_, i) => (KEY ? i % 4 === day % 4 : i % 2 === day % 2)); // the free daily allowance is respected
  for (const [q, p] of jobs) { try { const r = await H.load(q, p, get); if (!r.Y.length) throw new Error('empty'); data[p + '|' + r.q] = r; ok++; } catch (e) { no++; console.error('kept the previous version:', q, p, e.message); } await new Promise((r) => setTimeout(r, 400)); }
  console.log(`${ok} subjects read, ${no} kept`); if (!ok) process.exit(1); fs.writeFileSync(out, JSON.stringify(data));
})();
