// Practice: new exercises on the exact skill the child missed, until it is learned.
// Rules choose the skill and say when to stop. A writer (an LLM) only writes the sentences,
// and the code checks each one before the child sees it. Without a writer, the exercises
// come from the banks of the game.
// right answers needed: 9, or 10 when the parents choose 100%
let RIGHT = 9;
try {
  if (localStorage.getItem("mq-goal") == 10) RIGHT = 10;
} catch (e) {}
const setGoal = (n) => {
  RIGHT = n;
  try {
    localStorage.setItem("mq-goal", n);
  } catch (e) {}
};
const LAST = 10, // …in the last ten
  DAY = 30, // exercises in one day: after that, a good night is better
  LATER = 3 * 864e5, // the second check comes three days later
  CHECK = 5;

const checkGoal = () => (RIGHT == 10 ? CHECK : CHECK - 1);

const WRITER = { ask: null }; // async (text) => [{ word, sentence }]

// ---------- what the child knows
const skillOf = (q) => q.k.replace(/ \((touch|choose|write|order)\)$/, "");
const today = () => new Date().toDateString();
const scoreOf = (r) => (r.last || []).reduce((a, x) => a + x, 0);
const isLearned = (r) => (r.last || []).length >= LAST && scoreOf(r) >= RIGHT;

// the skills to practice in this kingdom: the ones with mistakes, then the ones to check again
function toPractice() {
  const all = {};
  for (const q of mistakes().values()) {
    const id = skey(q);
    (all[id] = all[id] || { id, name: skillOf(q), ln: q.from ?? q.ln ?? 0, missed: [] }).missed.push(q);
  }
  const list = Object.values(all).sort((a, b) => b.missed.length - a.missed.length);
  for (const [id, r] of Object.entries(P.sk))
    if (r.later && r.later < Date.now() && !all[id] && id.startsWith(F + "|" + kind() + "|"))
      list.push({ id, name: r.name, ln: Math.min(r.ln ?? 0, lessonsOf(kind()).length - 1), missed: [], check: 1 });
  return list;
}

// ---------- the sentences: what we ask, and what we accept
const IRREGULAR =
  "be become begin bend bet bind bite bleed blow break breed bring build burn burst buy catch choose come cost creep cut deal dig do draw dream drink drive eat fall feed feel fight find flee fly forbid forget forgive freeze get give go grow hang have hear hide hit hold hurt keep kneel know lay lead lean leap learn leave lend let lie light lose make mean meet mow pay prove put quit read ride ring rise run saw say see seek sell send set sew shake shave shine shoot show shrink shut sing sink sit sleep slide smell sow speak speed spell spend spill spin spit split spoil spread spring stand steal stick sting strike swear sweep swell swim swing take teach tear tell think throw understand undo wake wear weave weep win wind write".split(
    " ",
  );
const NOT_COUNTED =
  "advice air bread butter cash cheese clothes equipment fire fun furniture glasses gold grass hair happiness help homework honey housework information jewelry juice knowledge love luck luggage math meat milk money mud music news paper pants peace rain rice salt sand scissors shorts snow soap soup space sugar tea time toast traffic trash trousers water weather wood work".split(
    " ",
  );
const ODD_PLURAL =
  "aircraft bison cactus child corn cod deer fish foot goose louse man moose mouse octopus ox people person salmon series sheep shrimp species squid stomach swine tooth trout woman monarch patriarch fungus radius crisis oasis axis".split(
    " ",
  );
const NOT_FOR_A_CHILD =
  /\b(kill|dead|die|dies|died|death|gun|blood|bloody|hate|stupid|beer|wine|drunk|ugly|fat|war|hell|sex|drug|poison|bomb|cigarette|smoke|knife|weapon|corpse|naked|idiot|dumb)/i;
const consonantY = (w) => /[^aeiou]y$/.test(w),
  hiss = (w) => /(s|sh|ch|x)$/.test(w);

// for each skill: the right form, the usual wrong form, why, and the words that are not accepted
const SKILLS = {
  "regular plurals": {
    of: (q) => (q.g || q.x || "").match(/one (\w+)/)?.[1],
    form: (w) => (consonantY(w) ? w.slice(0, -1) + "ies" : hiss(w) ? w + "es" : w + "s"),
    wrong: (w) => (consonantY(w) || hiss(w) ? w + "s" : w + "es"),
    why: (w) =>
      consonantY(w)
        ? "Consonant + y: the y becomes -ies."
        : /y$/.test(w)
          ? "Vowel + y: just add -s."
          : hiss(w)
            ? "After -s, -sh, -ch and -x, add -es."
            : "Most nouns just add -s.",
    group: (w) => (consonantY(w) ? "consonant + y" : hiss(w) ? "-s, -sh, -ch or -x" : /y$/.test(w) ? "vowel + y" : "other"),
    no: (w) => ODD_PLURAL.includes(w) || NOT_COUNTED.includes(w) || /(f|fe|o|z|man|men|ss?es|ics)$/.test(w),
    fits: (t) => /\b(two|three|four|five|six|seven|eight|nine|ten|many|several|these|those|few)\b/i.test(t),
    ask: "the plural",
    rule: "The noun is regular and countable. The sentence has a number, or “many”, “these”, “those” or “several”, before the plural.",
    groups: "a consonant + y (city, cities); -s, -sh, -ch or -x (box, boxes); a vowel + y (key, keys); just -s (dog, dogs)",
    example: { word: "berry", sentence: "Mia picks three berries for the cake." },
  },
  "present simple, regular verbs": {
    of: (q) => base3(q.a),
    form: (w) => (consonantY(w) ? w.slice(0, -1) + "ies" : hiss(w) || /(z|o)$/.test(w) ? w + "es" : w + "s"),
    wrong: (w) => w,
    why: () => "With he, she or it, the verb takes -s.",
    group: (w) => (consonantY(w) ? "consonant + y" : hiss(w) ? "-s, -sh, -ch or -x" : "other"),
    no: (w) => ["be", "have", "do", "go", "can", "must", "will"].includes(w),
    fits: (t, a) => {
      const s = t.slice(0, t.indexOf(a)).trim().split(" ").at(-1);
      return !!s && !/^(i|you|we|they|and|to|not|n’t)$/i.test(s) && !/[^s]s$/.test(s) && !/ and /i.test(t.slice(0, t.indexOf(a)));
    },
    ask: "the verb in the present simple",
    rule: "The subject is he, she, it, a first name without a final s, or one singular noun. It comes just before the verb. The sentence is in the present simple.",
    groups: "just -s (play, plays); -s, -sh, -ch or -x (wash, washes); a consonant + y (carry, carries)",
    example: { word: "carry", sentence: "Dad carries the bags to the car." },
  },
  "past simple, regular verbs": {
    of: (q) => (q.g ? q.c.match(/(\w+)\.$/)?.[1] : null),
    form: (w) =>
      consonantY(w)
        ? w.slice(0, -1) + "ied"
        : /e$/.test(w)
          ? w + "d"
          : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)
            ? w + w.at(-1) + "ed"
            : w + "ed",
    wrong: (w) =>
      consonantY(w) ? w + "ed" : /e$/.test(w) ? w + "ed" : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w) ? w + "ed" : w + "s",
    why: (w) =>
      consonantY(w)
        ? "Consonant + y: the y becomes -ied."
        : /e$/.test(w)
          ? "The verb ends in -e: just add -d."
          : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)
            ? "Short verb: double the last letter, then add -ed."
            : "Add -ed to the verb.",
    group: (w) =>
      consonantY(w)
        ? "consonant + y"
        : /e$/.test(w)
          ? "final -e"
          : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)
            ? "short verb, double letter"
            : "other",
    // two syllables and a short end (visit, prefer): the double letter depends on the accent
    no: (w) => IRREGULAR.includes(w) || /[aeiou][^aeiou]+[aeiou][bdglmnprt]$/.test(w) || /c$/.test(w),
    fits: (t) => /^(Yesterday|Last )/.test(t),
    ask: "the verb in the past simple",
    rule: "The verb is regular. The sentence starts with “Yesterday” or “Last night”, and it is in the past simple.",
    groups: "just -ed (play, played); a final -e (dance, danced); a consonant + y (carry, carried); a short verb (stop, stopped)",
    example: { word: "hop", sentence: "Yesterday the rabbit hopped over the log." },
  },
};
const base3 = (a) =>
  /ies$/.test(a) ? a.slice(0, -3) + "y" : /(ss|sh|ch|x|zz|o)es$/.test(a) ? a.slice(0, -2) : a.replace(/s$/, "");

// irregular words: the answers are the ones of the game, never the ones of the writer
function tableOf(name) {
  const t = {};
  if (!/^(irregular plurals|past simple, irregular verbs)$/.test(name)) return null;
  for (const l of BANK[kind()])
    for (const q of [l.choose, l.write].flat())
      if (q?.vb && skillOf(q) == name) {
        const x = (t[q.vb] = t[q.vb] || { a: q.a, why: q.why, f: q.f });
        if (q.o) x.wrong = q.o.find((o) => o != q.a);
      }
  return t;
}
function skillRules(name) {
  if (SKILLS[name]) return SKILLS[name];
  const t = tableOf(name);
  if (!t || !Object.keys(t).length) return null;
  const plural = name == "irregular plurals",
    near = SKILLS[plural ? "regular plurals" : "past simple, regular verbs"];
  return {
    table: t,
    of: (q) => q.vb,
    form: (w) => t[w]?.a,
    wrong: (w) => t[w].wrong,
    why: (w) => t[w].why,
    group: (w) => t[w]?.f,
    no: (w) => !t[w] || !t[w].wrong,
    fits: near.fits,
    ask: near.ask,
    rule: plural ? near.rule.replace("The noun is regular and countable. ", "") : near.rule.replace("The verb is regular. ", ""),
    example: plural
      ? { word: "mouse", sentence: "Three mice hide under the table." }
      : { word: "go", sentence: "Yesterday Leo went to the beach." },
  };
}

// the text for the writer: the skill, the mistake, and the words already used
function order(s, rules, used) {
  const miss = s.missed.findLast((q) => q.said && rules.of(q)) || s.missed.find((q) => rules.of(q)),
    word = miss && rules.of(miss),
    group = word && rules.group(word);
  let words = "";
  if (rules.table) {
    const all = Object.keys(rules.table).filter((w) => !rules.no(w)),
      first = all.filter((w) => s.missed.some((q) => q.vb == w)),
      near = sh(all.filter((w) => !first.includes(w) && rules.group(w) === group && !used.includes(w))),
      rest = sh(all.filter((w) => !first.includes(w) && !near.includes(w) && !used.includes(w)));
    words = `Use exactly these words, one sentence for each: ${[...first, ...near, ...rest].slice(0, 14).join(", ")}.`;
  } else
    words =
      `Choose 14 different common words that a child of 8 knows. The groups: ${rules.groups}. ` +
      (word
        ? `8 words are from the same group as “${word}” (${group == "other" ? "the simple form" : group}), and 6 from the other groups. `
        : "Mix the groups. ") +
      (used.length ? `Don’t use these words: ${used.slice(-60).join(", ")}.` : "");
  return [
    "You write grammar exercises for a child of 8, in 3rd grade in the United States.",
    `The skill: ${s.name}.`,
    miss
      ? `The mistake of the child: the right answer was “${rules.form(word) || miss.a}”${miss.said ? `, the child answered “${miss.said}”` : ""}.`
      : "",
    words,
    `For each word, write one new sentence that contains ${rules.ask} of the word. ${rules.rule}`,
    "Each sentence: 4 to 10 words, simple, correct, concrete, kind, and true to life or from a fairy tale. The form is written once, and the word itself is nowhere else in the sentence. No quotation marks, no question.",
    `Answer with only a JSON array of 14 objects, for example: [${JSON.stringify(rules.example)}]`,
  ]
    .filter(Boolean)
    .join("\n");
}

// the code checks each sentence: null if one rule is broken
function checked(x, rules) {
  const w = typeof x?.word == "string" ? x.word.trim().toLowerCase() : "",
    t = typeof x?.sentence == "string" ? x.sentence.trim().replace(/'/g, "’") : "";
  if (!/^[a-z]{2,11}$/.test(w) || rules.no(w)) return null;
  const a = rules.form(w),
    n = t.split(" ").length,
    words = t.toLowerCase().match(/[a-z’]+/g) || [];
  if (!a || a == rules.wrong(w)) return null;
  if (!/^[A-Z][A-Za-z ,’]+[.!]$/.test(t) || n < 4 || n > 12 || words.some((v) => v.length > 12)) return null;
  if (NOT_FOR_A_CHILD.test(t)) return null;
  if (words.filter((v) => v == a).length != 1 || words.includes(rules.wrong(w)) || (a != w && words.includes(w))) return null;
  const at = t.toLowerCase().search(new RegExp(`\\b${a}\\b`));
  if (at < 1 || !rules.fits(t, a)) return null; // never the first word: its capital letter would be a clue
  return { w, a, t, gap: t.slice(0, at) + "___" + t.slice(at + a.length) };
}

// ten exercises: two to touch, three to choose, five to write. Writing can't be guessed
const MIX = ["choose", "write", "touch", "write", "choose", "write", "touch", "write", "choose", "write"];
function exercise(c, how, s, rules, i) {
  const wrong = rules.wrong(c.w),
    bad = c.gap.replace("___", wrong),
    pair = (a, b) => (i % 4 < 2 ? [a, b] : [b, a]),
    q = { k: `${s.name} (${how})`, ln: s.ln, a: c.a, l: c.t, why: rules.why(c.w), fresh: 1, rd: c.gap.replace("___", "…") };
  if (how == "touch")
    return {
      ...q,
      bare: 1,
      tc: 1,
      ask: "Touch the right sentence.",
      x: c.t,
      o: pair(c.t, bad),
      a: c.t,
      rd: "Touch the right sentence.",
    };
  if (how == "choose")
    return { ...q, ask: `Choose ${rules.ask} of “${c.w}”.`, x: c.gap.replace("___", '<u class="gp">?</u>'), o: pair(c.a, wrong) };
  return { ...q, c: "", ask: `Write ${rules.ask} of “${c.w}”.`, g: c.gap };
}
async function written(s) {
  const rules = WRITER.ask && skillRules(s.name);
  if (!rules) return [];
  const r = P.sk[s.id] || {},
    used = (r.used = r.used || []),
    list = await WRITER.ask(order(s, rules, used)),
    seen = new Set(rules.table ? [] : used),
    good = [];
  for (const x of Array.isArray(list) ? list : []) {
    const c = checked(x, rules);
    if (!c || seen.has(c.w)) continue;
    seen.add(c.w);
    good.push(c);
  }
  r.used = [...used, ...good.slice(0, LAST).map((c) => c.w)].slice(-80);
  return good.slice(0, LAST).map((c, i) => exercise(c, MIX[i], s, rules, i));
}
// the same skill in the banks of the game: the questions never seen come first, the missed ones last
function banked(s, n, before = []) {
  const r = P.sk[s.id] || {},
    seen = new Set([...(r.seen || []), ...before.map(key)]),
    banks = new Set([...BANK[kind()], ...(BANK[s.id.split("|")[1]] || [])]),
    all = [...banks]
      .flatMap((l) =>
        Object.entries(l).flatMap(([game, x]) => (game == "pop" ? [] : Array.isArray(x) ? x : Object.values(x).flat())),
      )
      .filter((q) => q?.k && skey(q) == s.id),
    one = sh([...new Map(all.map((q) => [key(q), q])).values()]),
    rank = (q) => (mistakes().has(key(q)) ? 3 : seen.has(key(q)) ? 2 : S().ok.has(key(q)) ? 1 : 0),
    list = one.sort((a, b) => rank(a) - rank(b)),
    hard = list.filter((q) => q.g && rank(q) < 2).slice(0, Math.ceil(n / 2)),
    out = sh([...hard, ...list.filter((q) => !hard.includes(q))].slice(0, n));
  // a very small skill: its questions come back
  for (let i = 0; out.length && out.length < n; i++) out.push(out[i]);
  r.seen = [...(r.seen || []), ...out.map(key)].slice(-40);
  return out.length ? out : s.missed.slice(0, n);
}
async function newExercises(s) {
  let list = [];
  try {
    list = await written(s);
  } catch (e) {} // no answer from the writer: the banks are always there
  return list.length < LAST ? [...list, ...banked(s, LAST - list.length, list)] : list;
}

// ---------- the practice
let TR = null; // the practice on the screen: { s, r, next, turn }
const box2 = (html, foot) => {
  hush();
  scene();
  $("s2").scrollTop = 0;
  $("pp").innerHTML = `<div class="tr">${html}<div class="ft">${foot}</div></div>`;
};
const Cap = (t) => t[0].toUpperCase() + t.slice(1);
function practice() {
  const s = toPractice()[0];
  if (!s) return levels();
  const r = (P.sk[s.id] = P.sk[s.id] || newRecord(s.missed[0]));
  r.name = s.name;
  r.ln = s.ln;
  if (r.day != today()) [r.day, r.n] = [today(), 0];
  // a new practice starts from zero: only the new exercises count
  if (!r.open || s.check) [r.last, r.open] = [[], 1];
  TR = { s, r, turn: 0, next: null };
  back(levels);
  r.n >= DAY ? enough() : prepare();
}
// while the exercises are written, the child reads the right answer once more
async function prepare() {
  const t = TR,
    q = t.s.missed[0];
  box2(
    `<h2>${Cap(t.s.name)}</h2>${q ? `<p class="bs">The right answer was:</p><p class="ru">${q.s ? q.s : q.l}</p>${q.why ? `<p class="bs">${q.why}</p>` : ""}` : `<p class="ru">Do you still remember?</p>`}<p class="tw" id="tw" role="status"><i aria-hidden="true">🧚‍♀️</i>I am preparing new exercises for you…</p>`,
    `<button class="gb" id="tq" hidden>Start without waiting</button><button class="go" id="nx" disabled>Start</button>`,
  );
  let list = null;
  const ready = (l) => {
      if (TR != t || list) return;
      list = l;
      if (!$("tw")) return;
      $("tw").innerHTML = `<i aria-hidden="true">🧚‍♀️</i>Your new exercises are ready!`;
      $("tq").hidden = true;
      $("nx").disabled = false;
      $("nx").focus({ preventScroll: true });
    },
    wait = setTimeout(() => $("tq") && !list && ($("tq").hidden = false), 15000);
  $("nx").onclick = () => list && run(list);
  $("tq").onclick = () => run((list = banked(t.s, LAST)));
  const made = t.s.check ? banked(t.s, CHECK) : await (t.next || newExercises(t.s));
  clearTimeout(wait);
  t.next = null;
  ready(made);
}
function run(list) {
  TR.turn++;
  start(list, { t: "train", ln: TR.s.ln });
}
// the ten last answers, and the goal
const dots = () => {
  const l = TR.r.last,
    n = TR.s.check ? CHECK : LAST;
  return `<div class="td" role="img" aria-label="${scoreOf(TR.r)} right in the last ${l.length} answers"><span>${Array.from({ length: n }, (_, i) => `<i class="${l[i] === undefined ? "" : l[i] ? "y" : "n"}"></i>`).join("")}</span><b>${TR.s.check ? `${checkGoal()} right out of ${CHECK}` : `Goal: ${RIGHT} right out of ${LAST}`}</b></div>`;
};
// after each answer: learned, enough for today, the lesson again, or the next exercise
function trainNext() {
  const { s, r } = TR,
    n = r.last.length;
  save();
  if (s.check) {
    if (n < CHECK) return ask();
    if (scoreOf(r) >= checkGoal()) return learned();
    r.later = 0;
    s.check = 0;
    return again();
  }
  if (isLearned(r)) return learned();
  if (r.n >= DAY) return enough();
  // six exercises done and two mistakes: the next ten are needed, they are prepared now
  if (!TR.next && qi >= 6 && Q.length - qi < 5 && r.last.slice(-qi).filter((x) => !x).length > 1) TR.next = newExercises(s);
  qi < Q.length ? ask() : again();
}
function again() {
  box2(
    `<h2>Let’s read the lesson again</h2><p class="bs">You have ${scoreOf(TR.r)} right answers in the last ${TR.r.last.length}. The goal is ${RIGHT} out of ${LAST}.</p>${dots()}<div class="tl">${page(TR.s.ln)}</div>`,
    `<span></span><button class="go" id="nx">${LAST} new exercises</button>`,
  );
  onFamilies(again);
  $("nx").onclick = prepare;
}
function enough() {
  box2(
    `<h2>Good work!</h2><p class="ru">That is enough for today.</p><p class="bs">${Cap(TR.s.name)}: we continue tomorrow, with new exercises.</p>${dots()}`,
    `<span></span><button class="go" id="nx">Back to the lesson</button>`,
  );
  $("nx").onclick = levels;
}
function learned() {
  const { s, r } = TR,
    got = scoreOf(r),
    of = r.last.length;
  for (const q of [...mistakes().values()]) if (skey(q) == s.id) mistakes().delete(key(q));
  r.later = s.check ? 0 : Date.now() + LATER;
  r.open = 0;
  r.ok4 = 1;
  save();
  tell();
  const more = toPractice()[0];
  box2(
    `<h2>${Cap(s.name)}</h2><p class="ru">You did it!</p><p class="bs">${got} right out of ${of}.</p>${dots()}<p class="bs">${s.check ? "You still remember. This one is yours!" : "I will ask you again in a few days, to be sure."}</p>`,
    `${more ? `<button class="gb" id="tm">Next: ${more.name}</button>` : "<span></span>"}<button class="go" id="nx">Back to the lesson</button>`,
  );
  $("nx").onclick = levels;
  if (more) $("tm").onclick = practice;
  ding([523, 659, 784, 1047]);
  cheer();
  fireworks();
}
