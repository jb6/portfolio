// The research engine. The page and the daily job use the same code.
// Two free public libraries: OpenAlex (how many studies each year, the most cited) and Europe PMC (the newest studies, with their conclusions).
(function (root, make) { typeof module === 'object' ? (module.exports = make()) : (root.HEALTH = make()); })(this, () => {
  const SECTIONS = {
    sleep: ['sleep duration', 'insomnia', 'nap', 'sleep depression'], stress: ['stress reduction', 'meditation', 'anxiety exercise', 'nature mental health'],
    food: ['mediterranean diet', 'intermittent fasting', 'ultra-processed food', 'coffee'], move: ['daily steps', 'strength training', 'walking health', 'sitting time'],
    heart: ['blood pressure lifestyle', 'heart disease prevention', 'salt intake', 'cholesterol diet'], memory: ['dementia prevention', 'exercise cognition', 'cognitive decline', 'brain aging'],
    women: ['menopause', 'endometriosis', 'pregnancy exercise', 'polycystic ovary syndrome'], child: ['screen time children', 'children sleep', 'childhood obesity', 'breastfeeding'],
  };
  const PLACES = { world: ['', ''], US: ['US', 'USA'], CN: ['CN', 'China'], JP: ['JP', 'Japan'], KR: ['KR', 'Korea'], IL: ['IL', 'Israel'], AE: ['AE', 'United Arab Emirates'], FR: ['FR', 'France'], DE: ['DE', 'Germany'], DK: ['DK', 'Denmark'], GB: ['GB', 'United Kingdom'] };
  const FIELDS = '27|28|29|32|36'; // medicine, neuroscience, nursing, psychology, health professions
  const clean = (q) => String(q).toLowerCase().replace(/[^\p{L}\p{N}\- ]/gu, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 5).join(' ');
  // words that only make sense together, for the two libraries
  const PHRASE = /\b(screen time|sitting time|daily steps|strength training|blood pressure|heart disease|cognitive decline|brain aging|intermittent fasting|mediterranean diet|polycystic ovary syndrome|mental health|back pain)\b/g;
  const terms = (q) => { const l = [], rest = clean(q).replace(PHRASE, (m) => { l.push(m); return ' '; }).split(' ').filter(Boolean); return [...l, ...rest]; };
  const today = () => new Date().toISOString().slice(0, 10);
  const alex = (q, place, tail) => `https://api.openalex.org/works?filter=title.search:${encodeURIComponent(terms(q).map((t) => (t.includes(' ') ? '"' + t + '"' : t)).join(' '))},primary_topic.field.id:${FIELDS},type:article,publication_year:1900-${new Date().getFullYear()}${place !== 'world' ? ',authorships.countries:' + PLACES[place][0] : ''}${tail}`;
  const STRONG = '(PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:"Randomized Controlled Trial" OR PUB_TYPE:"Systematic Review")';
  const pmc = (q, place, strong, n) => 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=' + (n > 1 ? 'core' : 'idlist') + '&pageSize=' + n + '&query=' + encodeURIComponent(terms(q).map((w) => 'TITLE:"' + w + '"').join(' AND ') + (place !== 'world' ? ' AND AFF:"' + PLACES[place][1] + '"' : '') + ' AND HAS_ABSTRACT:y AND SRC:MED' + (strong ? ' AND ' + STRONG : '') + ' NOT PUB_TYPE:"Retracted Publication" AND FIRST_PDATE:[1900-01-01 TO ' + today() + '] sort_date:y');
  const plain = (s) => String(s || '').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/<\/?[a-z][^>]*>/gi, '').replace(/\s+([,.;:)])/g, '$1').replace(/\s+/g, ' ').trim();
  const MORE = /(stud(y|ies)|research|trials?|work|investigations?)\b.{0,60}\b(needed|required|warranted|necessary)|should be (incorporated|conducted|investigated)|support the need for/i;
  // the authors' own conclusion, never rewritten: the section "Conclusion", or the sentence that concludes
  function conclusion(a) {
    const parts = String(a || '').split(/<h4>/).slice(1).map((p) => { const i = p.indexOf('</h4>'); return [p.slice(0, i), plain(p.slice(i + 5))]; });
    // the number of a study in a register is not a conclusion, and "more research is needed" is not a result
    const REG = /regist(er|ry|ration)|PROSPERO|ClinicalTrials|CRD\d|NCT\s?\d|ISRCTN|ChiCTR|\bdoi\b|copyright|©/i;
    const S = (x) => x.split(/(?<=[.!?])\s+(?=[A-Z])/).filter((s) => s && !REG.test(s)), best = (l) => { const f = l.filter((s) => !MORE.test(s)); return f.length ? f : l; };
    let s = S((parts.find((p) => /conclu|interpretation|significance/i.test(p[0])) || ['', ''])[1]);
    if (!s.length) { const all = S(plain(a)), i = all.findIndex((x) => /^(in conclusion|we conclude|in summary|overall|our (results|findings)|these (results|findings))/i.test(x)); s = i >= 0 ? all.slice(i, i + 2) : best(all.slice(-3)).slice(-1); }
    s = best(s); return s.slice(0, s[0] && s[0].split(' ').length > 28 ? 1 : 2).join(' ');
  }
  const KIND = (L) => { const t = (L || []).join('|'); return /Meta-Analysis/i.test(t) ? 'meta' : /Systematic/i.test(t) ? 'review' : /Randomized/i.test(t) ? 'trial' : 'study'; };
  // the country at the end of the first address. If it isn't a country, nothing is shown
  const LANDS = new Map([['USA', 'United States'], ['United States of America', 'United States'], ['UK', 'United Kingdom'], ['England', 'United Kingdom'], ['Scotland', 'United Kingdom'], ['Wales', 'United Kingdom'], ['Korea', 'South Korea'], ['Republic of Korea', 'South Korea'], ['PR China', 'China'], ['P.R. China', 'China'], ["People's Republic of China", 'China'], ['The Netherlands', 'Netherlands'], ['Turkey', 'Turkey'], ['Türkiye', 'Turkey'], ['UAE', 'United Arab Emirates'], ['Czech Republic', 'Czechia'], ['Hong Kong', 'China'], ...'China,Japan,South Korea,Israel,United Arab Emirates,France,Germany,Denmark,United Kingdom,United States,Italy,Spain,Portugal,Belgium,Netherlands,Switzerland,Austria,Sweden,Norway,Finland,Iceland,Ireland,Poland,Czechia,Slovakia,Slovenia,Hungary,Romania,Bulgaria,Serbia,Croatia,Greece,Cyprus,Malta,Estonia,Latvia,Lithuania,Ukraine,Russia,Canada,Mexico,Brazil,Argentina,Chile,Colombia,Peru,Ecuador,Uruguay,Cuba,Australia,New Zealand,India,Pakistan,Bangladesh,Sri Lanka,Nepal,Thailand,Vietnam,Malaysia,Singapore,Indonesia,Philippines,Taiwan,Iran,Iraq,Saudi Arabia,Qatar,Kuwait,Oman,Bahrain,Jordan,Lebanon,Egypt,Morocco,Tunisia,Algeria,Nigeria,Ghana,Kenya,Ethiopia,Uganda,Tanzania,South Africa,Kazakhstan'.split(',').map((x) => [x, x])]);
  const land = (s) => { const l = plain(String(s || '').split(';')[0].replace(/Electronic address.*/i, '').replace(/[.\s]*\S+@\S+/g, '')).split(/[,.] |,/).map((x) => x.replace(/[.)]+$/, '').trim()).reverse(); for (const x of l) if (LANDS.has(x)) return LANDS.get(x); return ''; };
  const doi = (d) => { const m = /10\.\d{4,9}\/\S+/.exec(String(d || '')); return m ? 'https://doi.org/' + m[0] : ''; };
  const calm = (t) => (t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t); // old titles are often in capital letters
  const HARD = /suicid|self-harm/i; // never shown without being asked
  const one = (r) => ({ t: calm(plain(r.title).replace(/\.$/, '')), y: +r.publication_year || 0, c: +r.cited_by_count || 0, u: doi(r.doi) });
  // the two libraries are independent. If one doesn't answer, the other part is still given, and "no" says what is missing
  async function load(q, place, get, skip) {
    const pick = '&select=title,publication_year,cited_by_count,doi', all = (l) => Promise.all(l.map(get)).catch((e) => e);
    const [A, B] = await Promise.all([skip ? new Error('not asked today') : all([alex(q, place, '&group_by=publication_year'), alex(q, place, '&sort=cited_by_count:desc&per_page=50' + pick), alex(q, place, ',cited_by_count:>9&sort=publication_date&per_page=10' + pick)]), all([pmc(q, place, 1, 15), pmc(q, place, 0, 1)])]);
    const a = A instanceof Error, b = B instanceof Error; if (a && b) throw B;
    const [years, top, first] = a ? [{}, {}, {}] : A, [strong, any] = b ? [{}, {}] : B;
    const Y = (years.group_by || []).map((g) => [+g.key, g.count]).filter((g) => g[0] >= 1900).sort((a, b) => a[0] - b[0]);
    const old = (first.results || []).map(one).filter((t) => !HARD.test(t.t))[0] || null;
    const list = ((strong.resultList || {}).result || []).map((r) => ({ t: plain(r.title).replace(/\.$/, ''), d: r.firstPublicationDate || '', j: ((r.journalInfo || {}).journal || {}).title || '', p: land(r.affiliation), k: KIND((r.pubTypeList || {}).pubType), x: conclusion(r.abstractText), u: r.doi ? doi(r.doi) : 'https://europepmc.org/article/MED/' + encodeURIComponent(r.id) })).filter((r) => r.x && r.d <= today() && !HARD.test(r.t) && !/protocol/i.test(r.t) && !/^(the )?(objective|aim)s?\b|\bwill (provide|assess|evaluate|examine|determine|help|be)\b/i.test(r.x) && !MORE.test(r.x)).slice(0, 5);
    return { q: clean(q), place, at: new Date().toISOString(), n: Y.reduce((a, g) => a + g[1], 0), Y, first: old, turn: turns((top.results || []).map(one).filter((t) => !HARD.test(t.t)), old), strong: strong.hitCount || 0, all: any.hitCount || 0, list, ...(a ? { no: 'years' } : b ? { no: 'studies' } : {}) };
  }
  function merge(r, old) {
    if (!r.no || !old) return r; const { no, ...n } = r;
    return no === 'years' ? { ...n, n: old.n, Y: old.Y, first: old.first, turn: old.turn } : { ...n, strong: old.strong, all: old.all, list: old.list };
  }
  // turning points: the most cited study of each period, so that the whole story is covered
  function turns(T, first) {
    const o = []; for (const t of T) { if (!t.u || (first && t.u === first.u) || o.some((x) => Math.abs(x.y - t.y) < 5)) continue; o.push(t); if (o.length === 5) break; }
    return o.sort((a, b) => a.y - b.y);
  }
  return { SECTIONS, PLACES, load, merge, clean, conclusion, turns, land };
});
