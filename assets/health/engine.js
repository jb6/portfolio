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
  // a subject has many names. Each line: the groups of words that must all be there, and in each group one name is enough
  const KIDS = 'children|child|adolescents|teenagers|toddlers|preschool|infants|youth', SPORT = 'exercise|physical activity|sport';
  const NAMES = {
    'sleep duration': ['sleep duration|short sleep|long sleep|hours of sleep|sleep deprivation|insufficient sleep'], insomnia: ['insomnia|sleeplessness'], nap: ['napping|naps|daytime nap|afternoon nap|siesta'], 'sleep depression': ['sleep|insomnia', 'depression|depressive|mood'],
    'stress reduction': ['stress reduction|stress management|reduce stress|reducing stress|relaxation techniques|relaxation training'], meditation: ['meditation|mindfulness'], 'anxiety exercise': ['anxiety', SPORT], 'nature mental health': ['green space|nature exposure|natural environment|forest bathing|urban nature|nature-based', 'mental health|well-being|wellbeing|depression|stress'],
    'mediterranean diet': ['mediterranean diet|mediterranean dietary'], 'intermittent fasting': ['intermittent fasting|time-restricted eating|time-restricted feeding|alternate-day fasting'], 'ultra-processed food': ['ultra-processed|ultraprocessed'], coffee: ['coffee|caffeine'],
    'daily steps': ['daily steps|step count|steps per day|steps/day|daily step'], 'strength training': ['strength training|resistance training|resistance exercise|weight training'], 'walking health': ['walking', 'health|mortality|cardiovascular|well-being'], 'sitting time': ['sitting time|sedentary time|sedentary behavior|sedentary behaviour|prolonged sitting'],
    'blood pressure lifestyle': ['blood pressure|hypertension', 'lifestyle|diet|exercise|physical activity|weight loss'], 'heart disease prevention': ['heart disease|cardiovascular disease|coronary', 'prevention|preventive|prevent'], 'salt intake': ['salt intake|sodium intake|dietary sodium|dietary salt|salt reduction|sodium reduction'], 'cholesterol diet': ['cholesterol', 'diet|dietary|nutrition'],
    'dementia prevention': ['dementia|alzheimer', 'prevention|preventive|prevent|risk factors|risk reduction'], 'exercise cognition': [SPORT, 'cognition|cognitive|memory'], 'cognitive decline': ['cognitive decline|cognitive impairment'], 'brain aging': ['brain aging|brain ageing|aging brain|ageing brain'],
    menopause: ['menopause|menopausal|postmenopausal'], endometriosis: ['endometriosis'], 'pregnancy exercise': ['pregnancy|pregnant|prenatal', SPORT], 'polycystic ovary syndrome': ['polycystic ovary syndrome|polycystic ovarian syndrome|PCOS'],
    'screen time children': ['screen time|screen exposure|screen use|screen media|screen viewing|digital media|television viewing|smartphone use|tablet use|social media use|video games', KIDS], 'children sleep': ['sleep', KIDS], 'childhood obesity': ['childhood obesity|pediatric obesity|obesity|overweight', KIDS], breastfeeding: ['breastfeeding|breast feeding|breast-feeding|breastfed'],
  };
  const groups = (q) => (NAMES[clean(q)] || terms(q)).map((g) => g.split('|'));
  const word = (w) => (/[^\p{L}\p{N}]/u.test(w) ? '"' + w + '"' : w);
  const today = () => new Date().toISOString().slice(0, 10);
  const alex = (q, place, tail, wide) => `https://api.openalex.org/works?filter=${wide ? 'title_and_abstract' : 'title'}.search:${encodeURIComponent(groups(q).map((g) => '(' + g.map(word).join(' OR ') + ')').join(' AND '))},primary_topic.field.id:${FIELDS},type:article,publication_year:1900-${new Date().getFullYear()}${place !== 'world' ? ',authorships.countries:' + PLACES[place][0] : ''}${tail}`;
  const STRONG = '(PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:"Randomized Controlled Trial" OR PUB_TYPE:"Systematic Review")';
  const pmc = (q, place, n) => 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=' + (n > 1 ? 'core' : 'idlist') + '&pageSize=' + n + '&query=' + encodeURIComponent(groups(q).map((g) => (n > 1 ? 'TITLE' : 'TITLE_ABS') + ':(' + g.map((w) => '"' + w + '"').join(' OR ') + ')').join(' AND ') + (place !== 'world' ? ' AND AFF:"' + PLACES[place][1] + '"' + (place === 'IL' ? ' NOT AFF:"Beth Israel"' : '') : '') + ' AND HAS_ABSTRACT:y AND SRC:MED' + ' AND ' + STRONG + ' NOT PUB_TYPE:"Retracted Publication" AND FIRST_PDATE:[1900-01-01 TO ' + today() + '] sort_date:y');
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
  // a country was chosen: only the studies whose first author works there. The libraries also give the studies with one partner there
  const led = (r, place) => place === 'world' || String(r.affiliation || '').split(';').some((a) => land(a) === land(PLACES[place][1]));
  const ledAlex = (r, place) => place === 'world' || (((r.authorships || [])[0] || {}).countries || []).includes(PLACES[place][0]);
  const doi = (d) => { const m = /10\.\d{4,9}\/\S+/.exec(String(d || '')); return m ? 'https://doi.org/' + m[0] : ''; };
  const calm = (t) => (t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t); // old titles are often in capital letters
  const HARD = /suicid|self-harm/i; // never shown without being asked
  const one = (r) => ({ t: calm(plain(r.title).replace(/\.$/, '')), y: +r.publication_year || 0, c: +r.cited_by_count || 0, u: doi(r.doi) });
  // how well does a study answer the question of an ordinary person? The title, the conclusion, and who was studied. Weak or negative results are never pushed down
  const FEW = /patients (with|undergoing|after|on)|in patients|people with (hiv|cancer|multiple|type 1)|\bhiv\b|cancer|tumou?r|stroke|sclerosis|arthroplasty|surg(ery|ical)|preterm|dialysis|bronchoscopy|transplant|chemotherapy|parkinson|schizophreni|epilep|small.vessel|copd|pulmonary rehabilitation|transcranial|\b(rats?|mice|mouse|animal model)\b|biomarker|irisin|gene expression|polymorphism/i;
  function match(r, q) {
    const G = groups(q), has = (t, g) => g.some((w) => t.toLowerCase().includes(w.toLowerCase())), title = r.t, all = (t) => G.filter((g) => has(t, g)).length / G.length;
    let s = 3 * all(title) + 2 * all(r.x) + (G.some((g) => title.toLowerCase().includes(g[0].toLowerCase())) ? 2 : 0) + (r.k === 'meta' ? 1.5 : r.k === 'review' ? 1 : 0.5);
    if (FEW.test(title) && !FEW.test(clean(q))) s -= 4; if (/\bwe (also )?recommend\b.*(assessment|survey)/i.test(r.x)) s -= 1;
    return s - Math.min(2, Math.max(0, (Date.now() - new Date(r.d)) / 3.156e10));
  }
  const rank = (l, q) => l.map((r) => [match(r, q), r]).sort((a, b) => b[0] - a[0] || (a[1].d < b[1].d ? 1 : -1)).map((x) => x[1]);
  // the two libraries are independent. If one doesn't answer, the other part is still given, and "no" says what is missing
  async function load(q, place, get, skip) {
    const pick = '&select=title,publication_year,cited_by_count,doi' + (place === 'world' ? '' : ',authorships'), all = (l) => Promise.all(l.map(get)).catch((e) => e), rest = (ms) => new Promise((ok) => setTimeout(ok, ms));
    // a search with many names is heavy for OpenAlex: one per second, and one more try if it asks to wait
    const calmly = async (l) => { const o = []; try { for (const u of l) { if (o.length) await rest(1150); o.push(await get(u).catch(async (e) => { if (!/429/.test(e.message)) throw e; await rest(1800); return get(u); })); } return o; } catch (e) { return e; } };
    const [A, B] = await Promise.all([skip ? new Error('not asked today') : calmly([alex(q, place, '&group_by=publication_year', 1), alex(q, place, '&sort=cited_by_count:desc&per_page=50' + pick), alex(q, place, ',cited_by_count:>9&sort=publication_date&per_page=10' + pick)]), all([pmc(q, place, 100), pmc(q, place, 1)])]);
    const a = A instanceof Error, b = B instanceof Error; if (a && b) throw B;
    const [years, top, first] = a ? [{}, {}, {}] : A, [strong, any] = b ? [{}, {}] : B;
    const Y = (years.group_by || []).map((g) => [+g.key, g.count]).filter((g) => g[0] >= 1900).sort((a, b) => a[0] - b[0]);
    const old = (first.results || []).filter((r) => ledAlex(r, place)).map(one).filter((t) => !HARD.test(t.t))[0] || null;
    const list = rank(((strong.resultList || {}).result || []).filter((r) => led(r, place)).map((r) => ({ t: plain(r.title).replace(/\.$/, ''), d: r.firstPublicationDate || '', j: ((r.journalInfo || {}).journal || {}).title || '', p: place === 'world' ? land(r.affiliation) : land(PLACES[place][1]), k: KIND((r.pubTypeList || {}).pubType), x: conclusion(r.abstractText), u: r.doi ? doi(r.doi) : 'https://europepmc.org/article/MED/' + encodeURIComponent(r.id) })).filter((r) => r.x && r.d <= today() && !HARD.test(r.t) && !/protocol/i.test(r.t) && !/^(the )?(objective|aim)s?\b|\bwill (provide|assess|evaluate|examine|determine|help|be)\b/i.test(r.x) && !MORE.test(r.x)), q).slice(0, 5);
    return { q: clean(q), place, at: new Date().toISOString(), n: Y.reduce((a, g) => a + g[1], 0), Y, first: old, turn: turns((top.results || []).filter((r) => ledAlex(r, place)).map(one).filter((t) => !HARD.test(t.t)), old), strong: any.hitCount || 0, all: strong.hitCount || 0, list, ...(a ? { no: 'years' } : b ? { no: 'studies' } : {}) };
  }
  function merge(r, old) {
    if (!r.no || !old) return r; const { no, ...n } = r;
    return no === 'years' ? { ...n, n: old.n, Y: old.Y, first: old.first, turn: old.turn } : { ...n, strong: old.strong, all: old.all, list: old.list };
  }
  // turning points: the most cited study of each period, so that the whole story is covered
  function turns(T, first) {
    const o = []; for (const t of T) { if (!t.u || t.c < 20 || (first && t.u === first.u) || o.some((x) => Math.abs(x.y - t.y) < 5)) continue; o.push(t); if (o.length === 5) break; }
    return o.sort((a, b) => a.y - b.y);
  }
  return { SECTIONS, PLACES, load, merge, rank, clean, conclusion, turns, land };
});
