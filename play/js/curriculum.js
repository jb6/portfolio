// One game, two programmes. The engine, the map and the lessons are shared.
// This file holds what changes: the spelling, the words of grammar, the extra lessons, and the official codes.
const CURRICULA = {
  us: { flag: "🇺🇸", name: "American English", who: "United States, Grade 3", text: "Common Core" },
  uk: { flag: "🇬🇧", name: "British English", who: "England, Years 3 and 4", text: "National Curriculum" },
};
const CUR = (() => {
  try {
    return CURRICULA[localStorage.getItem("mq-curriculum")] ? localStorage.getItem("mq-curriculum") : "us";
  } catch (e) {
    return "us";
  }
})();
const only = (c, ...x) => (CUR == c ? x : []);

// ---------- the official point of each lesson: [United States, England]
// A code is a standard of Common Core, Grade 3. Words say when the programme teaches it at another age.
const OFFICIAL = {
  verb: {
    0: ["L.3.1.a", "Year 2"],
    3: ["to prepare L.3.1.e", "to prepare the tenses"],
    pronouns: ["L.3.1.a", "Year 4"],
    1: ["L.3.1.e, L.3.1.f", "Year 2"],
    2: ["L.3.1.d, L.3.1.e", "Year 4"],
    continuous: ["Grade 4", "Year 2"],
    4: ["L.3.1.d, L.3.1.e", "Year 2"],
    5: ["L.3.1.d", "Year 4"],
    perfect: ["Grade 5", "Year 3"],
    6: ["L.3.1.e", "to practise the tenses"],
    negative: ["to practice L.3.1.e", "to practise the tenses"],
    questions: ["to practice L.3.1.e", "Year 2"],
    7: ["L.3.1.e", "Year 2"],
    form: ["L.3.1.e", "Year 4"],
    mixed: ["L.3.1.a, d, e", "Years 2 to 4"],
  },
  noun: {
    0: ["L.3.1.a", "Year 2"],
    1: ["earlier grades", "earlier years"],
    2: ["L.3.1.c", "extra"],
    3: ["Grade 2", "extra"],
    4: ["Grade 2", "Year 2"],
    number: ["L.3.1.b", "Year 1"],
    5: ["L.3.1.b", "Year 1"],
    6: ["L.3.1.b", "spelling"],
    7: ["extra", "extra"],
    8: ["L.3.2.d", "Years 2 and 4"],
    9: ["L.3.1.a", "extra"],
    mixed: ["L.3.1.a, b, c", "Years 2 to 4"],
  },
  adjective: { 0: ["L.3.1.a, L.3.1.g", "Year 2"] },
  plural: { 0: ["L.3.1.b", "Year 1"] },
  adverb: { 0: ["L.3.1.a", "Years 2 and 3"] },
  detective: { 0: ["L.3.1.a", "Year 2"] },
  pronoun: { 0: ["L.3.1.a, L.3.1.f", "Year 4"] },
  conjunction: { 0: ["L.3.1.h", "Year 3"] },
  sentence: { 0: ["L.3.1.i", "Year 2"] },
  punctuation: { 0: ["earlier grades", "Year 2"] },
  capital: { 0: ["earlier grades", "Year 2"] },
};
// the record keeps a lesson by its name, so it stays the same when a programme adds a lesson
const lessonId = (k, n) => LESSON_AT[k]?.[n] ?? n;
function official(k, id) {
  const o = OFFICIAL[k]?.[id];
  return o ? `${CURRICULA[CUR].text}: ${o[CUR == "us" ? 0 : 1]}` : "";
}

// ---------- British spelling and British words of grammar
const BRITISH = [
  [/\bperiod(s?)\b/g, "full stop$1"],
  [/\bPeriod(s?)\b/g, "Full stop$1"],
  [/olor(ful|s|ed)?\b/g, "olour$1"],
  [/avorite/g, "avourite"],
  [/raveled/g, "ravelled"],
  [/\bMom\b/g, "Mum"],
  [/\bmom\b/g, "mum"],
  [/\bsoccer\b/g, "football"],
  [/\bcandy\b/g, "sweet"],
  [/\bmath\b/g, "maths"],
  [/\b3rd grade\b/g, "Year 4"],
];
const local = (t) => (CUR == "uk" ? BRITISH.reduce((a, [x, y]) => a.replace(x, y), t) : t);
// every text of the questions and of the lessons. k is the name of the skill in the record: it never changes
function localAll(x) {
  if (CUR != "uk" || !x || typeof x != "object") return x;
  for (const i in x) {
    if (i == "k" && typeof x[i] == "string") continue;
    if (typeof x[i] == "string") x[i] = local(x[i]);
    else localAll(x[i]);
  }
  return x;
}

// the page where the programme is chosen: the game starts again with the new one
function chooseProgramme() {
  const o = $("ov2");
  o.innerHTML = `<div class="pp pr" role="dialog" aria-label="English programme"><h2>Which English do you learn?</h2><div class="pr2c">${Object.entries(
    CURRICULA,
  )
    .map(
      ([id, c]) =>
        `<button data-cu="${id}" aria-pressed="${id == CUR}"><i aria-hidden="true">${c.flag}</i><b>${c.name}</b><span>${c.who}<br>${c.text}</span></button>`,
    )
    .join("")}</div><div class="ft"><span></span><button class="gb" id="cx">Close</button></div></div>`;
  o.hidden = false;
  $("cx").onclick = () => (o.hidden = true);
  o.querySelectorAll("[data-cu]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.cu == CUR) return (o.hidden = true);
        save();
        try {
          localStorage.setItem("mq-curriculum", b.dataset.cu);
        } catch (e) {}
        location.reload();
      }),
  );
}
