// The file comes from the job that reads the web. It must have exactly the expected shape, or it is refused.
const k = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
const no = (why) => { console.error('refused:', why); process.exit(1); };
const keys = (o, want, w) => Object.keys(o).every((x) => want.includes(x)) || no(w + ': unexpected field in ' + JSON.stringify(o).slice(0, 120));
const link = (u) => typeof u === 'string' && /^https:\/\/github\.com\/[\w.\-\/%]+$/.test(u);
const text = (t, max) => typeof t === 'string' && t.length <= max;
if (!Number.isFinite(Date.parse(k.updated)) || k.sources.length < 5 || k.passages.length < 100) no('the file is too small or has no date');
keys(k, ['updated', 'sources', 'passages', 'issues'], 'file');
const ids = new Set(k.sources.map((s) => s.id));
for (const s of k.sources) { keys(s, ['id', 'maker', 'name', 'url', 'hash', 'read', 'changed', 'n', 'ok'], 'source'); if (!link(s.url) || !Number.isFinite(Date.parse(s.read))) no('source ' + s.id); }
for (const p of k.passages) { keys(p, ['s', 't', 'x'], 'passage'); if (!ids.has(p.s) || !text(p.t, 400) || !text(p.x, 6000)) no('passage of ' + p.s); }
for (const i of k.issues) { keys(i, ['maker', 'q', 'repo', 't', 'url', 'open', 'd'], 'issue'); if (!link(i.url) || !text(i.t, 140) || !/^\d{4}-\d\d-\d\d$/.test(i.d)) no('issue ' + i.url); }
console.log(`file accepted: ${k.sources.length} sources, ${k.passages.length} passages, ${k.issues.length} issues`);
