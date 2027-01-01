// The games of a lesson: touch, choose, write, pop the balloons (or put the words in order).
// Every game has 3 levels. Verbs and Nouns have their own questions; the other kingdoms start from the bank QB.

const GAMES = [
  ["touch", "Touch", "👆"],
  ["choose", "Choose", "✅"],
  ["order", "Order", "🧩"],
  ["write", "Write", "✏️"],
  ["pop", "Balloons", "🎈"],
];
const COUNT = [0, 6, 10, 12]; // questions in one game, at level 1, 2 and 3
const GOAL = [0, 6, 8, 10]; // balloons to pop, at level 1, 2 and 3

const uniq = (a) => [...new Set(a)];
const near = (list, i, n) => Array.from({ length: n }, (_, j) => list[(i * 7 + j * 3 + 1) % list.length]).filter(Boolean);

// wrong answers that look right
function wrongFor(q, i, same) {
  if (q.num) {
    const a = +q.a,
      step = a >= 100 && a % 100 == 0 ? 100 : a % 10 == 0 ? 10 : 1,
      c = [a + step, a - step, a + 10 * step, a - 10 * step, a + 2 * step].filter((x) => x > 0 && x != a);
    return uniq([...c.slice(i % 2), ...c])
      .slice(0, 3)
      .map(String);
  }
  if (q.cs) {
    const w = q.a.split(" "),
      low = q.a.toLowerCase(),
      c = [
        q.c.replace(/[.?!]$/, ""),
        low,
        low[0].toUpperCase() + low.slice(1),
        w.map((x) => x[0].toUpperCase() + x.slice(1)).join(" "),
      ];
    return uniq(c).filter((x) => x != q.a && !x.includes("·"));
  }
  const words = q.c ? q.c.replace(/[.?!,]/g, "").split(" ") : [],
    others = words.includes(q.a)
      ? words.filter((w) => !/^(the|a|an|is|my|our)$/i.test(w))
      : uniq(near(same, i, 9).map((x) => x.a));
  return uniq(others)
    .filter((x) => x.toLowerCase() != q.a.toLowerCase() && !(q.alt || []).includes(x))
    .slice(0, 3);
}
const turn = (a, i) => a.map((_, j) => a[(j + i) % a.length]);

// more written questions, made from the other questions of the same level
function withMore(k, src) {
  const noun = { adjective: "An adjective describes a noun.", adverb: "An adverb tells how, when, where or how often." }[k];
  const more = src.flatMap((q) => {
    if (k == "capital" && q.s)
      return {
        c: q.s,
        g: "___",
        a: q.fix.replace(/[.?!]$/, ""),
        ask: "Write the sentence again with the right capital letters.",
        l: q.fix,
        why: "",
        cs: true,
        rd: q.s,
        k: q.k,
      };
    if (noun && q.s && q.v.length == 1) {
      const a = cl(q.s.split(" ")[q.v[0]]);
      return {
        c: q.s,
        g: `${cap(k)}: ___`,
        a,
        ask: `Write the ${k} in this sentence.`,
        l: `“${a}” is the ${k}.`,
        why: noun,
        rd: q.s,
        k: "writing the " + k,
      };
    }
    if (k == "punctuation" && q.x !== undefined)
      return {
        c: "",
        g: q.x.replace(/ ?<i class="gp"><\/i>/, "___"),
        a: q.a,
        ask: "Type the missing end mark: . ? or !",
        l: q.l,
        why: q.why,
        ex: true,
        rd: q.rd,
        k: q.k,
      };
    if (k == "sentence" && q.b)
      return {
        c: q.b.join(" · "),
        g: "___",
        a: q.a.replace(/[.?!]$/, ""),
        ask: "Write the words in the right order. Start with a capital letter!",
        l: q.l,
        why: q.why,
        cs: true,
        rd: q.b.join(", "),
        k: "writing a sentence",
      };
    return [];
  });
  const have = new Set(src.filter((q) => q.g !== undefined).map((q) => (q.c || q.g) + q.a));
  return [...src, ...more.filter((q) => !have.has((q.c || q.g) + q.a))];
}
// the same first letter, big or small: it must not be a clue
const likeIt = (w, a) => (w == "I" ? w : a[0] == a[0].toUpperCase() ? cap(w) : w.toLowerCase());
const KINDS = ["noun", "verb", "adjective", "adverb"];
const aKind = (x) => (/^[aeiou]/.test(x) ? "an " : "a ") + x;

// one lesson of a kingdom that has no bank of its own yet
function kingdomGames(k) {
  const bank = { touch: {}, choose: {}, write: {} };
  for (const l of [1, 2, 3]) {
    const src = withMore(k, QB[k][l]),
      taps = src.filter((q) => q.s),
      picks = src.filter((q) => q.x !== undefined && !q.tc),
      writes = src.filter((q) => q.g !== undefined),
      builds = src.filter((q) => q.b),
      same = (q) => writes.filter((x) => x.k == q.k);
    const asChoice = (q, i) => {
      const o = wrongFor(q, i, same(q));
      if (!o.length) return null;
      const line = q.col
        ? `${q.col.a} ${q.col.op} ${q.col.b} = ?`
        : q.g == "___"
          ? ""
          : q.g.replace("___", '<u class="gp">?</u>').replace(/^Answer: /, "");
      return {
        x: q.cs ? q.a + "|" : [q.c, line].filter(Boolean).join("<br>") || q.g,
        ...(q.cs ? { bare: 1 } : {}),
        ask: q.cs ? "Which sentence is right?" : q.ask.replace(/^Write|^Type/, "Choose"),
        o: turn([q.a, ...o.slice(0, q.cs ? 2 : 3).map((x) => (k == "pronoun" ? likeIt(x, q.a) : x))], i),
        a: q.a,
        l: q.l,
        why: q.why,
        rd: q.rd || q.c || q.g.replace("___", "…"),
        k: q.k,
        tc: q.cs ? 1 : 0,
      };
    };
    const typed = (q) => {
      if (k == "compare") {
        const [a, b] = q.l.replace(".", "").split(/ [<>=] /);
        if (a == b) return null;
        const big = String(Math.max(+a, +b));
        return {
          c: `${a} or ${b}`,
          g: "___",
          a: big,
          num: 1,
          ask: "Write the bigger number.",
          l: q.l,
          why: q.why,
          rd: `${a} or ${b}`,
          k: q.k,
        };
      }
      const num = /^\d+$/.test(q.a);
      if (!num && !/^[a-z]+$/.test(q.a)) return null;
      return {
        c: q.x.replace(/<i class="gp"><\/i>/, "…"),
        g: "___",
        a: q.a,
        num: num ? 1 : 0,
        ask: q.ask.replace(/^Choose/, "Write"),
        l: q.l,
        why: q.why,
        rd: q.rd,
        k: q.k,
      };
    };
    // two full answers: touch the right one
    const pair = (q, i) => {
      const wrong = (q.o ? q.o.filter((x) => x != q.a) : wrongFor(q, i, same(q)))[i % 2] ?? (q.o && q.o.find((x) => x != q.a)),
        say = q.l.replace(/\.$/, ""),
        at = say.lastIndexOf(q.a);
      if (k == "word") {
        const sum = say.split(" = ")[0],
          other = sum.includes("+") ? sum.replace("+", "−") : sum.replace("−", "+");
        return {
          x: q.c,
          ask: "Touch the right calculation.",
          o: turn([sum, other], i),
          a: sum,
          l: q.l,
          why: q.why,
          rd: q.rd,
          k: q.k,
          tc: 1,
        };
      }
      if (k == "detective") {
        const a = q.a.toLowerCase(),
          word = q.l.match(/“[^”]+”/)[0],
          b = KINDS.filter((x) => x != a)[i % 3],
          o = [a, b].map((x) => `${word} is ${aKind(x)}`);
        return {
          x: q.x || q.c,
          ask: `What is ${word} in this sentence?`,
          o: turn(o, i),
          a: o[0],
          l: q.l,
          why: q.why,
          rd: q.rd,
          k: q.k,
          tc: 1,
        };
      }
      if (k == "punctuation") {
        const b = q.a == "?" ? "." : "?", // a sentence with . could also end with !
          o = [q.l, q.l.slice(0, -1) + b];
        return {
          x: o.join("|"),
          bare: 1,
          ask: "Touch the sentence with the right end mark.",
          o: turn(o, i),
          a: q.l,
          l: q.l,
          why: q.why,
          rd: q.rd,
          k: q.k,
          tc: 1,
        };
      }
      if (k == "pronoun")
        return wrong === undefined || !q.c
          ? null
          : {
              x: q.c,
              ask: "Touch the sentence that comes next.",
              o: turn([q.l, q.l.slice(0, at) + likeIt(wrong, q.a) + q.l.slice(at + q.a.length)], i),
              a: q.l,
              l: q.l,
              why: q.why,
              rd: q.c,
              k: q.k,
              tc: 1,
            };
      if (k == "conjunction") {
        const fill = (w) => q.rd.replace("…", w).replace(/ ,/g, ","),
          o = [fill(q.a), fill(q.a == "because" ? "so" : "because")];
        return {
          x: o.join("|"),
          bare: 1,
          ask: q.ask.replace("Which word joins the two ideas?", "Touch the right sentence."),
          o: turn(o, i),
          a: o[0],
          l: q.l,
          why: q.why,
          rd: "Touch the right sentence.",
          k: q.k,
          tc: 1,
        };
      }
      if (wrong === undefined || at < 0) return null;
      const bad = say.slice(0, at) + wrong + say.slice(at + q.a.length);
      return bad == say
        ? null
        : {
            x: say + "|" + bad,
            bare: 1,
            ask: "Touch the right answer.",
            o: turn([say, bad], i),
            a: say,
            l: q.l,
            why: q.why,
            rd: "Touch the right answer.",
            k: q.k,
            tc: 1,
          };
    };
    const ok = (a) => a.filter(Boolean);
    bank.touch[l] = taps.length ? taps : ok((picks.length ? picks : writes).map(pair));
    if (bank.touch[l].length < 6) bank.touch[l].push(...ok(writes.map(pair)));
    bank.choose[l] = [...picks, ...(picks.length < 12 ? ok(writes.map(asChoice)) : [])];
    bank.write[l] = [...writes, ...(writes.length < 12 ? ok(picks.map(typed)) : [])];
    if (builds.length) {
      (bank.order = bank.order || {})[l] = builds;
      bank.choose[l] = builds.map((q, i) => {
        // two words change places: in a question the second and the third, so that it stays wrong
        const end = q.a.slice(-1),
          w = q.a.slice(0, -1).split(" "),
          j = end == "?" && w.length > 2 ? 1 : 0,
          bad = w.slice();
        [bad[j], bad[j + 1]] = [bad[j + 1], bad[j]];
        if (!j) {
          if (/^(The|A|An|My|Our|His|Her|We|He|She|They|It|Your|This|That|Yesterday|Today)$/.test(bad[1]))
            bad[1] = bad[1].toLowerCase();
          bad[0] = cap(bad[0]);
        }
        return {
          x: q.a + "|",
          bare: 1,
          ask: "Which sentence is right?",
          o: turn([q.a, bad.join(" ") + end], i),
          a: q.a,
          l: q.l,
          why: q.why,
          rd: "Which sentence is right?",
          k: q.k,
          tc: 1,
        };
      });
    }
  }
  if (bank.order) delete bank.touch;
  return bank;
}

// ---------- Balloon Pop for each lesson of Verbs and Nouns: right words, wrong words
const list = (t) => t.split(", ");
const SUBJ = { it: ["he", "she", "it"], we: ["I", "you", "we", "they"] };
const DO = list("play, jump, sing, run, cook, dance, draw, climb, sleep, swim");
const POPS = {
  verb: () => [
    { c: "verb" },
    {
      t: "Pop the right ones!",
      w: "is not right.",
      g: DO.flatMap((v) => [...SUBJ.it.map((s) => `${s} ${v}s`), ...SUBJ.we.map((s) => `${s} ${v}`)]),
      b: DO.flatMap((v) => [...SUBJ.it.map((s) => `${s} ${v}`), ...SUBJ.we.map((s) => `${s} ${v}s`)]),
    },
    {
      t: "Pop the right ones!",
      w: "is not right.",
      g: list(
        "I am, you are, he is, she is, it is, we are, they are, I have, she has, he has, we have, they have, I do, he does, they do, I go, she goes, we go",
      ),
      b: list(
        "I is, you is, he are, she am, it are, we is, they is, I has, she have, he have, we has, they has, I does, he do, they does, I goes, she go, we goes",
      ),
    },
    {
      t: "Pop the infinitives!",
      w: "is not an infinitive.",
      g: DO.map((v) => "to " + v),
      b: DO.flatMap((v) => [v + "s", `to ${v}s`]),
    },
    {
      t: "Pop the right verbs in the past!",
      w: "is not a right past.",
      g: list("played, jumped, cooked, danced, smiled, stopped, clapped, planned, cried, tried, studied, carried"),
      b: list("plaied, jumpt, cookd, danceed, smileed, stoped, claped, planid, cryed, tryed, studyed, carryed"),
    },
    {
      t: "Pop the right verbs in the past!",
      w: "is not a right past.",
      g: V8.IR.filter((v) => v[1] != v[0]).map((v) => v[1]),
      b: V8.IR.filter((v) => v[1] != v[0] && /ed$/.test(v[3])).map((v) => v[3]),
    },
    {
      t: "Pop the right futures!",
      w: "is not right.",
      g: DO.map((v) => "will " + v),
      b: DO.flatMap((v) => [`will ${v}s`, `will to ${v}`]),
    },
    {
      t: "Pop the verbs in the past!",
      w: "is not in the past.",
      g: list("I played, she sang, we ate, he went, they saw, I jumped, it rained, we ran"),
      b: list("I play, she sings, we will eat, he goes, they will see, I will jump, it rains, we run"),
    },
  ],
  noun: () => [
    { c: "noun" },
    {
      t: "Pop the proper nouns!",
      w: "is a common noun.",
      g: list("Paris, Leo, Mia, Monday, October, France, London, Africa, Jupiter, Friday"),
      b: list("city, boy, girl, day, month, country, planet, teacher, street, river"),
    },
    {
      t: "Pop the abstract nouns!",
      w: "is a concrete noun.",
      g: list("kindness, courage, joy, freedom, honesty, peace, fear, love, wisdom, friendship"),
      b: list("pencil, chair, apple, window, castle, spoon, flower, bread, drum, table"),
    },
    {
      t: "Pop the collective nouns!",
      w: "is not a collective noun.",
      g: NC.map((x) => x[0]),
      b: list("player, bird, cow, singer, student, sailor, wolf, bee, flower, puppy"),
    },
    {
      t: "Pop the compound nouns!",
      w: "is not a compound noun.",
      g: NK.map((x) => x.join("")),
      b: list("tulip, cloud, winter, kitchen, spider, doctor, dolphin, butter, pencil, garden"),
    },
    {
      t: "Pop the right plurals!",
      w: "is not a right plural.",
      g: list("cats, books, boxes, dishes, babies, cities, puppies, toys, keys, foxes"),
      b: list("cates, bookes, boxs, dishs, babys, citys, puppys, toies, keies, foxs"),
    },
    {
      t: "Pop the right plurals!",
      w: "is not a right plural.",
      g: list("leaves, wolves, knives, heroes, potatoes, feet, teeth, mice, children, people, sheep, women"),
      b: list("leafs, wolfs, knifes, heros, potatos, foots, tooths, mouses, childs, childrens, sheeps, womans"),
    },
    {
      t: "Pop the nouns we can count!",
      w: "is not a noun we count.",
      g: list("apple, egg, chair, pencil, star, window, boat, cookie, bottle, coin"),
      b: list("water, milk, rice, sand, bread, music, homework, furniture, money, honey"),
    },
    {
      t: "Pop the right possessives!",
      w: "is not right.",
      g: list("Mia’s hat, Leo’s kite, the dog’s bed, the king’s crown, the boys’ tent, the men’s boots"),
      b: list("Mias hat, Leos kite, the dogs bed, the kings crown, the boys tent, the mens boots"),
    },
    null,
  ],
};
// the game of the open lesson
function popSet(k, n) {
  const p = (typeof morePop == "function" && morePop(k, n)) || popOf(k, n);
  if (!p) return null;
  return p.c ? p : { t: p.t, u: CUR == "fr" ? "bons ballons" : "right balloons", g: () => [one(p.g)], b: () => [one(p.b), p.w] };
}

// a question on past, present or future
const tq = ([x, a, lv]) => ({
  x,
  a,
  o: ["Past", "Present", "Future"],
  ask: "When does it happen: past, present or future?",
  h: "Look at the verb.",
  cl: a == "Past" ? "Did it already happen?" : a == "Present" ? "Does it happen now, or every day?" : "Look for the word “will”.",
  ex: "I jumped: past. I jump: present. I will jump: future.",
  l:
    a == "Past"
      ? "It is the past: it already happened, before now."
      : a == "Present"
        ? "It is the present: it happens now, or every day."
        : "It is the future: “will” + a verb means it will happen later.",
});

// ---------- the banks: BANK[kingdom][lesson][game]
const BANK = {};
// subject and object: the fourth game is to put the sentence in order
function subjectFirst(games) {
  games.order = games.write.map((q, i) => {
    const w = q.c.slice(0, -1).split(" ");
    return {
      b: turn(w, 1 + (i % (w.length - 1))).reverse(),
      a: q.c,
      ask: "Put the words in order: subject, verb, object.",
      l: q.c,
      why: "First the subject, then the verb, then the object.",
      k: "subject and object (order)",
    };
  });
}
function buildBanks() {
  if (LX.verb) BANK.verb = verbLessons();
  if (LX.noun) BANK.noun = nounLessons();
  const isFinal = (k) => ["eib", "final", "frfinal", "frmfinal", "cdfinal"].includes(k),
    all = Object.values(FD).flatMap((d) => d.id);
  for (const k of [...all.filter((k) => !isFinal(k)), "eib", "final", "frfinal", "frmfinal", "cdfinal"]) {
    // the demo has only the content of its open kingdoms
    if (!Object.entries(FD).some(([f, d]) => d.id.includes(k) && isOpen(d.id.indexOf(k), f))) continue;
    if (!BANK[k] && typeof MORE_PAGES != "undefined" && MORE_PAGES[k]) BANK[k] = moreBanks(k);
    if (!BANK[k]) BANK[k] = [isFinal(k) ? finalGames(k) : kingdomGames(k)];
    BANK[k].forEach((games, n) => {
      if (k != "noun" || !games.order) games.pop = 1;
      for (const g in games)
        if (g != "pop")
          Object.values(games[g])
            .flat()
            .forEach((q) => (q.ln = n));
    });
  }
}
function finalGames(t) {
  const bank = { touch: {}, choose: {}, write: {} },
    ids = Object.values(FD)
      .find((d) => d.id.includes(t))
      .id.slice(0, -1);
  for (const l of [1, 2, 3])
    for (const g in bank)
      // the same number of questions from each kingdom
      bank[g][l] = ids
        .flatMap((k) => {
          const all = BANK[k]
            .filter((x, n) => typeof MORE_PAGES == "undefined" || !MORE_PAGES[k]?.[n]?.bonus)
            .flatMap((lesson) => (Array.isArray(lesson[g]) ? lesson[g] : lesson[g]?.[l] || []));
          return near(all, l, Math.min(12, all.length)).map((q) => ({ ...q, w: k }));
        })
        .filter((q, i, a) => a.findIndex((x) => key(x) == key(q)) == i);
  return bank;
}
// the questions of one game. f: a family of irregular words
function pool(n, game, level, f) {
  const src = BANK[kind()][n][game];
  if (!Array.isArray(src)) return src[level] || [];
  const a = src.filter((q) => f == null || q.f == f),
    lv = a.filter((q) => q.lv == level);
  return lv.length > 5 ? lv : a;
}
