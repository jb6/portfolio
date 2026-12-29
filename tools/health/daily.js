// Every day: prepares the popular subjects, so that the page opens at once and still works if a library is down.
// The newest studies are read every day for all the subjects. The history (years, turning points) changes slowly, so it is read in turns.
// Rules: what can't be read keeps its previous version. Nothing is invented. The run turns red if nothing could be read.
const fs = require('fs'), path = require('path'), H = require('../../assets/health/engine.js'), { subject } = require('./check_data.js');
const out = process.argv[2] || path.join(__dirname, '../../assets/health/data.json'), KEY = process.env.OPENALEX_KEY;
let limit = () => {};
const get = async (u) => { const r = await fetch(u.includes('openalex') && KEY ? u + '&api_key=' + KEY : u, { signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'joycebessis.com health research' } }); if (r.status === 429) limit(); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
(async () => {
  const data = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {}; let full = 0, part = 0, no = 0, refused = 0;
  limit = () => refused++;
  const places = KEY ? Object.keys(H.PLACES) : ['world'], day = Math.floor(Date.now() / 864e5), turn = process.env.GITHUB_EVENT_NAME === 'workflow_dispatch' ? 1 : KEY ? 4 : 2; // started by hand: everything is read again
  const jobs = places.flatMap((p) => Object.values(H.SECTIONS).flat().map((q) => [q, p]));
  for (const k in data) if (!jobs.some(([q, p]) => k === p + '|' + H.clean(q))) delete data[k]; // a subject that was removed
  for (const [i, [q, p]] of jobs.entries()) {
    const k = p + '|' + H.clean(q);
    try {
      // after a few refusals, the library is left in peace until tomorrow
      const got = await H.load(q, p, get, refused > 3 || (!!data[k] && i % turn !== day % turn)), r = H.merge(got, data[k]);
      if (r.no || !r.Y.length) throw new Error('incomplete: ' + (r.no || 'no year'));
      subject(k, r); data[k] = r; got.no ? part++ : full++;
    } catch (e) { no++; console.error('kept the previous version:', k, e.message); }
    await new Promise((r) => setTimeout(r, 500));
  }
  console.log(`${full} subjects read again, ${part} with only the newest part, ${no} not updated`);
  if (!full && !part) process.exit(1); fs.writeFileSync(out, JSON.stringify(data));
})();
