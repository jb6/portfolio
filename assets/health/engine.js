// The research engine. The page and the daily job use the same code.
// Two free public libraries: OpenAlex (how many studies each year, the most cited) and Europe PMC (the newest studies, with their conclusions).
(function (root, make) { typeof module === 'object' ? (module.exports = make()) : (root.HEALTH = make()); })(this, () => {
  const SECTIONS = {
    sleep: ['sleep duration', 'insomnia', 'nap', 'sleep depression'], stress: ['stress reduction', 'meditation', 'anxiety exercise', 'nature mental health'],
    food: ['mediterranean diet', 'intermittent fasting', 'ultra-processed food', 'coffee'], move: ['daily steps', 'strength training', 'walking health', 'sitting time'],
    heart: ['blood pressure lifestyle', 'heart disease prevention', 'salt intake', 'cholesterol diet'], memory: ['dementia prevention', 'memory exercise', 'cognitive decline', 'brain aging'],
    women: ['menopause', 'endometriosis', 'pregnancy exercise', 'polycystic ovary syndrome'], child: ['screen time children', 'children sleep', 'childhood obesity', 'breastfeeding'],
  };
  const PLACES = { world: ['', ''], US: ['US', 'USA'], CN: ['CN', 'China'], JP: ['JP', 'Japan'], KR: ['KR', 'Korea'], IL: ['IL', 'Israel'], AE: ['AE', 'United Arab Emirates'], FR: ['FR', 'France'], DE: ['DE', 'Germany'], DK: ['DK', 'Denmark'], GB: ['GB', 'United Kingdom'] };
  const FIELDS = '27|28|29|32|36'; // medicine, neuroscience, nursing, psychology, health professions
  const clean = (q) => String(q).toLowerCase().replace(/[^\p{L}\p{N}\- ]/gu, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 5).join(' ');
  const today = () => new Date().toISOString().slice(0, 10);
  const alex = (q, place, tail) => `https://api.openalex.org/works?filter=title.search:${encodeURIComponent(clean(q))},primary_topic.field.id:${FIELDS},type:article,publication_year:1900-${new Date().getFullYear()}${place !== 'world' ? ',authorships.countries:' + PLACES[place][0] : ''}${tail}`;
  const STRONG = '(PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:"Randomized Controlled Trial" OR PUB_TYPE:"Systematic Review")';
  const pmc = (q, place, strong, n) => 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=' + (n > 1 ? 'core' : 'idlist') + '&pageSize=' + n + '&query=' + encodeURIComponent(clean(q).split(' ').map((w) => 'TITLE:"' + w + '"').join(' AND ') + (place !== 'world' ? ' AND AFF:"' + PLACES[place][1] + '"' : '') + ' AND HAS_ABSTRACT:y AND SRC:MED' + (strong ? ' AND ' + STRONG : '') + ' NOT PUB_TYPE:"Retracted Publication" AND FIRST_PDATE:[1900-01-01 TO ' + today() + '] sort_date:y');
  const plain = (s) => String(s || '').replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  // the authors' own conclusion, never rewritten: the section "Conclusion", or the sentence that concludes
  function conclusion(a) {
    const parts = String(a || '').split(/<h4>/).slice(1).map((p) => { const i = p.indexOf('</h4>'); return [p.slice(0, i), plain(p.slice(i + 5))]; });
    let t = (parts.find((p) => /conclu|interpretation|significance/i.test(p[0])) || [])[1];
    const S = (x) => x.split(/(?<=[.!?])\s+(?=[A-Z])/).filter((s) => !/registration|PROSPERO|ClinicalTrials|CRD\d/i.test(s));
    if (!t) { const all = S(plain(a)), i = all.findIndex((s) => /^(in conclusion|we conclude|in summary|overall|our (results|findings)|these (results|findings))/i.test(s)); t = i >= 0 ? all.slice(i, i + 2).join(' ') : all.slice(-1)[0] || ''; }
    const s = S(t); return s.slice(0, s[0] && s[0].split(' ').length > 28 ? 1 : 2).join(' ');
  }
  const KIND = (L) => { const t = (L || []).join('|'); return /Meta-Analysis/i.test(t) ? 'meta' : /Systematic/i.test(t) ? 'review' : /Randomized/i.test(t) ? 'trial' : 'study'; };
  const land = (s) => plain((String(s || '').split(';')[0].replace(/Electronic address.*/i, '').split(',').pop() || '')).replace(/\.$/, '').slice(0, 40);
  const doi = (d) => { const m = /10\.\d{4,9}\/\S+/.exec(String(d || '')); return m ? 'https://doi.org/' + m[0] : ''; };
  const one = (r) => ({ t: plain(r.title).replace(/\.$/, ''), y: +r.publication_year || 0, c: +r.cited_by_count || 0, u: doi(r.doi) });
  async function load(q, place, get) {
    const key = alex, [years, top, first, strong, any] = await Promise.all([get(key(q, place, '&group_by=publication_year')), get(key(q, place, '&sort=cited_by_count:desc&per_page=50&select=title,publication_year,cited_by_count,doi')), get(key(q, place, ',cited_by_count:>9&sort=publication_date&per_page=1&select=title,publication_year,cited_by_count,doi')), get(pmc(q, place, 1, 5)), get(pmc(q, place, 0, 1))]);
    const Y = (years.group_by || []).map((g) => [+g.key, g.count]).filter((g) => g[0] >= 1900).sort((a, b) => a[0] - b[0]);
    const list = ((strong.resultList || {}).result || []).map((r) => ({ t: plain(r.title).replace(/\.$/, ''), d: r.firstPublicationDate || '', j: ((r.journalInfo || {}).journal || {}).title || '', p: land(r.affiliation), k: KIND((r.pubTypeList || {}).pubType), x: conclusion(r.abstractText), u: r.doi ? doi(r.doi) : 'https://europepmc.org/article/MED/' + encodeURIComponent(r.id) })).filter((r) => r.x);
    return { q: clean(q), place, at: new Date().toISOString(), n: Y.reduce((a, g) => a + g[1], 0), Y, first: (first.results || []).map(one)[0] || null, turn: turns((top.results || []).map(one), (first.results || []).map(one)[0]), strong: strong.hitCount || 0, all: any.hitCount || 0, list };
  }
  // turning points: the most cited study of each period, so that the whole story is covered
  function turns(T, first) {
    const o = []; for (const t of T) { if (!t.u || (first && t.u === first.u) || o.some((x) => Math.abs(x.y - t.y) < 5)) continue; o.push(t); if (o.length === 5) break; }
    return o.sort((a, b) => a.y - b.y);
  }
  return { SECTIONS, PLACES, load, clean, conclusion, turns, land };
});
