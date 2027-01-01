// The Nouns kingdom: 7 lessons, and 3 exercises in each
const NF = [
  [
    "-f and -fe become -ves",
    [
      "leaf leaves",
      "wolf wolves",
      "knife knives",
      "shelf shelves",
      "loaf loaves",
      "calf calves",
      "life lives",
      "half halves",
      "wife wives",
      "elf elves",
      "thief thieves",
    ],
  ],
  ["-o becomes -oes", ["potato potatoes", "tomato tomatoes", "hero heroes", "echo echoes"]],
  [
    "The word changes inside",
    ["man men", "woman women", "foot feet", "tooth teeth", "goose geese", "mouse mice", "snowman snowmen", "policeman policemen"],
  ],
  ["Very old words", ["child children", "grandchild grandchildren", "person people", "ox oxen"]],
  [
    "They never change",
    [
      "sheep sheep",
      "deer deer",
      "fish fish",
      "moose moose",
      "salmon salmon",
      "bison bison",
      "aircraft aircraft",
      "series series",
    ],
  ],
].map(([a, b]) => [a, b.map((x) => x.split(" "))]);
const NC = [
  "team players",
  "flock birds",
  "herd cows",
  "choir singers",
  "class students",
  "crew sailors",
  "pack wolves",
  "swarm bees",
  "crowd people",
  "bunch flowers",
  "litter puppies",
  "school fish",
].map((x) => x.split(" "));
const NK = [
  "sun flower",
  "rain bow",
  "snow man",
  "basket ball",
  "tooth brush",
  "bed room",
  "cup cake",
  "butter fly",
  "fire fighter",
  "star fish",
  "pan cake",
  "back pack",
].map((x) => x.split(" "));
LX.noun = [
  {
    n: "Find the noun",
    d: "What is a noun in a sentence?",
    r: "A NOUN names a person, an animal, a place, a thing, or an idea or feeling.",
    x: [
      ["🧙", "A person", "A *wizard* opens the gate."],
      ["🐉", "An animal", "The *dragon* is asleep."],
      ["🏰", "A place", "We walk to the *castle*."],
      ["🗝️", "A thing", "I found a gold *key*."],
      ["💭", "An idea or a feeling", "*Fear* makes my legs shake."],
    ],
    w: "Before many nouns you can find a, an, the, my or your.",
  },
  {
    n: "Common and proper nouns",
    d: "city, Paris",
    r: "A PROPER noun is the name of one person, one place or one day.|A COMMON noun names any person, place or thing.",
    x: [
      ["👦", "A person", "common: *boy*, proper: *Leo*"],
      ["🏙️", "A place", "common: *city*, proper: *Paris*"],
      ["📅", "A day or a month", "common: *day*, proper: *Monday*"],
    ],
    w: "A proper noun always starts with a capital letter.",
  },
  {
    n: "Concrete and abstract nouns",
    d: "pencil, kindness",
    r: "A CONCRETE noun names something you can see, hear, touch, smell or taste.|An ABSTRACT noun names an idea, a feeling or a quality.",
    x: [
      ["✏️", "Concrete: you can touch it", "The *pencil* is red."],
      ["🎵", "Concrete: you can hear it", "I hear the *music*."],
      ["💛", "Abstract: a feeling", "The news gave us *happiness*."],
      ["🛡️", "Abstract: a quality", "The knight showed *courage*."],
    ],
    w: "Ask: can I see it, hear it, touch it, smell it or taste it?|If not, it is an abstract noun.",
  },
  {
    n: "Collective nouns",
    d: "a team, a flock",
    r: "A COLLECTIVE noun is one word for a whole group.",
    tb: { h: ["The group", "Of what?"], r: NC.map(([a, b]) => ["a " + a, "of " + b]) },
  },
  {
    n: "Compound nouns",
    d: "sun + flower = sunflower",
    r: "A COMPOUND noun is made of two words.",
    tb: { h: ["Two words", "One noun"], r: NK.map(([a, b]) => [a + " + " + b, a + b]) },
  },
  {
    n: "Plural: regular nouns",
    d: "cat, cats",
    r: "PLURAL means more than one.|Most nouns add -s.",
    x: [
      ["📚", "Most nouns: add -s", "one book, two *books*"],
      ["📦", "Ends with -s, -sh, -ch, -x or -z: add -es", "one box, two *boxes*"],
      ["👶", "Ends with a consonant and -y: -ies", "one baby, two *babies*"],
      ["🧸", "Ends with a vowel and -y: add -s", "one toy, two *toys*"],
    ],
    w: "The vowels are a, e, i, o and u.|All the other letters are consonants.",
  },
  {
    n: "Plural: irregular nouns",
    d: "child, children",
    r: "IRREGULAR nouns have a special plural.|We learn them by heart, one family at a time.",
    fam: { f: NF, h: ["Singular", "Plural"], p: ["one ", "two "], u: "nouns" },
  },
  {
    n: "Countable and uncountable nouns",
    d: "apple, milk",
    r: "We can count COUNTABLE nouns: they have a plural.|We don’t count UNCOUNTABLE nouns: they have no plural.",
    x: [
      ["🍎", "Countable", "one *apple*, two *apples*"],
      ["🥛", "Uncountable: say some, or count the glasses", "some *milk*, two glasses of *milk*"],
      ["🍞", "Uncountable: say some, or count the slices", "some *bread*, two slices of *bread*"],
      ["✂️", "Always plural: count the pairs", "two pairs of *scissors*"],
    ],
    w: "Say “one, two, three” before the noun.|If it sounds wrong, we don’t count it.",
  },
  {
    n: "Possessive nouns",
    d: "the dog’s ball",
    r: "A POSSESSIVE noun tells who something belongs to.",
    x: [
      ["🐕", "One owner: add ’s", "the *dog’s* ball (one dog)"],
      ["🐕🐕", "Plural with -s: add only ’", "the *dogs’* ball (two dogs)"],
      ["🧒", "Plural without -s: add ’s", "the *children’s* toys"],
    ],
    w: "Dogs is a plural: more than one dog.|Dog’s is a possessive: something belongs to the dog.",
  },
  {
    n: "Subject and object",
    d: "the job of the noun",
    r: "The SUBJECT is who or what does the action.|The OBJECT comes after the verb: the action is done to it.",
    x: [
      ["🐕", "The subject", "The *dog* eats the bone."],
      ["🦴", "The object", "The dog eats the *bone*."],
    ],
    w: "To find the subject, ask: who does it?|To find the object, ask: the dog eats what?",
  },
];
function nounBank() {
  const B = [],
    two = (ask, o, a, l, why, k) => ({
      x: ask + o.join("|"),
      bare: 1,
      tc: 1,
      ask,
      o,
      a,
      l,
      why,
      rd: ask + " " + o.map((t) => (/[.]$/.test(t) ? t : t + ".")).join(" "),
      k,
    }),
    mix = (a, b, i) => (i % 2 ? [b, a] : [a, b]),
    cap1 = (t) => t[0].toUpperCase() + t.slice(1),
    ch = (x, ask, o, a, l, why, k, rd) => ({ x, ask, o, a, l, why, rd: rd || x.replace(/<[^>]+>/g, "…"), k }),
    wr = (c, ask, g, a, l, why, k, z = {}) => ({
      c,
      ask,
      g,
      a,
      l,
      why,
      rd: (c ? c + " " : "") + (g == "Noun: ___" ? "" : g.replace("___", "…")),
      k,
      ...z,
    }),
    gp = '<u class="gp">?</u>',
    mom = (t) => t.replace(/\bmum\b/g, "mom");
  const nw = "A noun names a person, an animal, a place, a thing or an idea.",
    pair = (ask1, ask2, P, l1, l2, why, k) =>
      P.map(([a, b], i) =>
        i % 2
          ? two(ask2, mix(a, b, i >> 1), a, `“${a}” is ${l2}.`, why, k)
          : two(ask1, mix(a, b, i >> 1), b, `“${b}” is ${l1}.`, why, k),
      ),
    sp = (t) => t.split(", ").map((x) => x.split("/"));
  // 1
  const T = BK.noun.tap.map((q) => ({ s: mom(q[0]), v: q[1], t: q[3], lv: q[2], k: "finding the noun" }));
  B.push({
    touch: T,
    choose: BK.noun.tap
      .filter((q) => q[2] == 1)
      .map((q) => {
        const W = q[0].replace(/[.]/g, "").split(" "),
          a = W[q[1][0]],
          o = W.filter((w) => !/^(the|a|an|is|was)$/i.test(w));
        return ch(q[0], "Which word is the noun?", o, a, `“${a}” is the noun.`, nw, "choosing the noun");
      })
      .filter((q) => q.o.length > 1),
    write: BK.noun.w.map((q) => ({ ...q, k: "writing the noun" })),
  });
  // 2
  const pw = "A proper noun is the name of one person, one place or one day. It starts with a capital letter.",
    kk = (W, A, l, why, k, ask) => W.flatMap((w, i) => w.map((x) => ch(x, ask, A, A[i], `“${x}” is ${l[i]}.`, why, k)));
  B.push({
    touch: pair(
      "Touch the proper noun.",
      "Touch the common noun.",
      sp(
        "city/Paris, boy/Leo, girl/Mia, day/Tuesday, month/October, country/France, planet/Jupiter, dog/Rex, street/Main Street, teacher/Mrs. Brown, ocean/Pacific Ocean, holiday/Halloween",
      ),
      "a proper noun",
      "a common noun",
      pw,
      "common and proper nouns (touch)",
    ),
    choose: kk(
      [
        "school, river, friend, castle, doctor, town, wizard, park".split(", "),
        "London, Mia, Friday, Africa, July, Canada, Leo, Mars".split(", "),
      ],
      ["Common noun", "Proper noun"],
      ["a common noun", "a proper noun"],
      pw,
      "common and proper nouns (choose)",
      "Is it a common noun or a proper noun?",
    ),
    write: sp(
      "My friend Leo is funny./Leo, We live in London./London, On Monday I swim./Monday, The dog is called Rex./Rex, My birthday is in October./October, That girl is called Mia./Mia, The biggest planet is Jupiter./Jupiter, We flew to Africa./Africa, My favorite holiday is Halloween./Halloween, My aunt lives in France./France, Our teacher comes from Canada./Canada, The shop closes on Sunday./Sunday",
    ).map(([c, a]) =>
      wr(
        c,
        "Write the proper noun, with its capital letter.",
        "___",
        a,
        `“${a}” is the proper noun.`,
        pw,
        "common and proper nouns (write)",
        { cs: 1, rd: c },
      ),
    ),
  });
  // 3
  const aw = "An abstract noun names an idea, a feeling or a quality.";
  B.push({
    touch: pair(
      "Touch the abstract noun.",
      "Touch the concrete noun.",
      sp(
        "pencil/kindness, chair/happiness, apple/bravery, window/honesty, bicycle/freedom, flower/friendship, sandwich/sadness, castle/courage, backpack/wisdom, drum/peace, shoe/childhood, spoon/joy",
      ),
      "an abstract noun",
      "a concrete noun",
      aw,
      "concrete and abstract nouns (touch)",
    ),
    choose: kk(
      [
        "table, lemon, bell, ladder, blanket, horse, bread, crown".split(", "),
        "fear, love, luck, truth, patience, anger, hope, pride".split(", "),
      ],
      ["Concrete noun", "Abstract noun"],
      ["a concrete noun", "an abstract noun"],
      aw,
      "concrete and abstract nouns (choose)",
      "Is it a concrete noun or an abstract noun?",
    ),
    write: sp(
      "The knight showed courage./courage, Her kindness helped me./kindness, The sad song gave me sadness./sadness, Their friendship is strong./friendship, The bird wants freedom./freedom, My teacher likes honesty./honesty, The two kings want peace./peace, His bravery saved the cat./bravery, Grandma talks about her childhood./childhood, The party filled us with joy./joy, The boy told the truth./truth, The dark cave filled him with fear./fear",
    ).map(([c, a]) =>
      wr(
        c,
        "Write the abstract noun of this sentence.",
        "___",
        a,
        `“${a}” is the abstract noun.`,
        aw,
        "concrete and abstract nouns (write)",
        { rd: c },
      ),
    ),
  });
  // 4
  const cw = "A collective noun is one word for a whole group.",
    one1 = ["player", "bird", "cow", "singer", "student", "sailor", "wolf", "bee", "person", "flower", "puppy", "fish"];
  B.push({
    touch: NC.map(([g, m], i) =>
      two(
        "Touch the collective noun.",
        mix(g, one1[i], i),
        g,
        `“${g}” is a collective noun: a ${g} of ${m}.`,
        cw,
        "collective nouns (touch)",
      ),
    ),
    choose: NC.map(([g, m], i) =>
      ch(
        `a ${gp} of ${m}`,
        "Choose the right collective noun.",
        mix(g, NC[(i + 5) % 12][0], i),
        g,
        `a ${g} of ${m}`,
        cw,
        "collective nouns (choose)",
      ),
    ),
    write: NC.map(([g, m]) =>
      wr(
        "",
        `Write the collective noun for a group of ${m}.`,
        `a ___ of ${m}`,
        g,
        `a ${g} of ${m}`,
        cw,
        "collective nouns (write)",
        { rd: `a … of ${m}` },
      ),
    ),
  });
  // 5. compound nouns
  const kw = "A compound noun is made of two words.",
    KD = [
      "A big yellow flower that turns to the sun.",
      "Many colors in the sky after the rain.",
      "A man made of snow.",
      "A ball that we throw into a basket.",
      "A brush for your teeth.",
      "A room with a bed.",
      "A little cake in a paper cup.",
      "An insect with big, colorful wings.",
      "A person who puts out fires.",
      "A sea animal that looks like a star.",
      "A flat cake made in a pan.",
      "A bag that you carry on your back.",
    ],
    KO = "tulip cloud winter player mirror kitchen candy spider doctor dolphin butter pencil".split(" ");
  B.push({
    touch: NK.map(([a, b], i) =>
      two("Touch the compound noun.", mix(a + b, KO[i], i), a + b, `${a} + ${b} = ${a + b}`, kw, "compound nouns (touch)"),
    ),
    choose: NK.map(([a, b], i) => ({
      ...ch(
        `${KD[i]}<br>${a}${gp}`,
        "Choose the end of the compound noun.",
        mix(b, NK[(i + 5) % 12][1], i),
        b,
        `${a} + ${b} = ${a + b}`,
        kw,
        "compound nouns (choose)",
        KD[i],
      ),
    })),
    write: NK.map(([a, b], i) =>
      wr(KD[i], "Write the compound noun.", "___", a + b, `${a} + ${b} = ${a + b}`, kw, "compound nouns (write)", {
        rd: KD[i],
        alt: [a + " " + b],
      }),
    ),
  });
  // 6 and 7
  const SE = {
      day: "We wait two",
      class: "I have two",
      wish: "I make two",
      story: "I read two",
      party: "I go to two",
      life: "The cat has nine",
      half: "I have two",
      series: "I watch two",
      echo: "I hear two",
      city: "I visit two",
      country: "I visit two",
      glass: "I fill two",
      watch: "I have two",
    },
    bad = (w) => (/[^aeiou]y$/.test(w) ? w + "s" : /(s|sh|ch|x)$/.test(w) ? w + "s" : w + "es"),
    wy = (w) =>
      /[^aeiou]y$/.test(w)
        ? "Consonant + y: the y becomes -ies."
        : /[aeiou]y$/.test(w)
          ? "Vowel + y: just add -s."
          : /(s|sh|ch|x)$/.test(w)
            ? "After -s, -sh, -ch and -x, add -es."
            : "Most nouns just add -s.";
  const plu = (L, why, wrong, k, more) => ({
    touch: L.map(([a, b], i) => {
      const s = (w) => `${SE[a] || "I see two"} ${w}.`;
      return {
        ...two("Touch the right sentence.", mix(s(b), s(wrong(a, b)), i), s(b), s(b), why(a, b), k + " (touch)"),
        ...more(a),
      };
    }),
    choose: L.map(([a, b], i) => ({
      ...ch(
        `one ${a}, two ${gp}`,
        "Choose the right plural.",
        mix(b, wrong(a, b), i + 1),
        b,
        `one ${a}, two ${b}`,
        why(a, b),
        k + " (choose)",
      ),
      ...more(a),
    })),
    write: L.map(([a, b]) => ({
      ...wr("", "Write the plural.", `one ${a}, two ___`, b, `one ${a}, two ${b}`, why(a, b), k + " (write)"),
      ...more(a),
    })),
  });
  const RG = [1, 2].flatMap((l) => QB.plural[l].filter((q) => q.x).map((q) => [q.x, q.a]));
  B.push(plu(RG, wy, bad, "regular plurals", () => ({})));
  const IW = (a, b) => (a == b ? "This word never changes." : cap1(`one ${a}, two ${b}.`)),
    iw = (a, b) =>
      a == "person"
        ? "persones"
        : a == "bison"
          ? "bisones"
          : a == b
            ? a == "series"
              ? "serieses"
              : a + "s"
            : /man$/.test(a) || /oo|ouse|child|person|ox$/.test(a)
              ? a == "ox"
                ? "oxes"
                : a + "s"
              : /o$/.test(a)
                ? a + "s"
                : a + "s";
  B.push(
    plu(
      NF.flatMap(([, l]) => l),
      IW,
      iw,
      "irregular plurals",
      (a) => ({ f: NF.findIndex(([, l]) => l.some((x) => x[0] == a)), vb: a }),
    ),
  );
  // 8. countable and uncountable nouns
  const uw = "We can say one apple, two apples. We can’t say one milk, two milks.";
  B.push({
    touch: pair(
      "Touch the noun we can count.",
      "Touch the noun we don’t count.",
      sp(
        "water/apple, rice/egg, music/drum, bread/cookie, sand/shell, homework/pencil, furniture/chair, rain/cloud, milk/bottle, honey/spoon, snow/mountain, money/coin",
      ),
      "a countable noun",
      "an uncountable noun",
      uw,
      "countable and uncountable nouns (touch)",
    ),
    choose: kk(
      [
        "apple, chair, egg, pencil, tree, window, boat, star".split(", "),
        "water, milk, rice, sand, bread, music, homework, furniture".split(", "),
      ],
      ["Countable noun", "Uncountable noun"],
      ["a countable noun", "an uncountable noun"],
      uw,
      "countable and uncountable nouns (choose)",
      "Is it countable or uncountable?",
    ),
    write: sp(
      "glass/water, slice/bread, grain/rice, cup/tea, bottle/juice, bowl/soup, bag/sand, piece/furniture, bar/soap, drop/rain, spoon/honey, pair/scissors",
    ).map(([a, b]) => {
      const p = a == "glass" ? "glasses" : a + "s";
      return wr(
        "",
        "Count with the right plural.",
        `one ${a} of ${b}, two ___ of ${b}`,
        p,
        `one ${a} of ${b}, two ${p} of ${b}`,
        `We count the ${p}, not the ${b}.`,
        "countable and uncountable nouns (write)",
      );
    }),
  });
  // 9
  const PO = [
      ["dog", "ball", 1],
      ["wizard", "hat", 1],
      ["cats", "bowl", 2],
      ["children", "toys", 3],
      ["girl", "bike", 1],
      ["birds", "nest", 2],
      ["king", "crown", 1],
      ["teachers", "room", 2],
      ["men", "boots", 3],
      ["Mia", "book", 1],
      ["horses", "barn", 2],
      ["women", "coats", 3],
      ["baby", "blanket", 1],
      ["boys", "tent", 2],
      ["mice", "cheese", 3],
      ["Leo", "kite", 1],
    ],
    ps = (o, t) => (t == 2 ? o + "’" : o + "’s"),
    pn = (o, t) =>
      t == 1
        ? (/^[A-Z]/.test(o) ? "One owner" : "One " + o) + ": add ’s."
        : t == 2
          ? cap1(o) + " is a plural with -s: add only ’."
          : cap1(o) + " is a plural without -s: add ’s.",
    th = (o) => (/^[A-Z]/.test(o) ? "" : "the "),
    no = (o, t) => (t == 1 ? o + "s" : t == 2 ? o.slice(0, -1) + "’s" : o + "s’");
  B.push({
    touch: PO.map(([o, x, t], i) =>
      two(
        `The ${x} of ${th(o)}${o}: touch the right answer.`.replace(/^The/, "The"),
        mix(th(o) + ps(o, t) + " " + x, th(o) + (t == 1 ? o + "s" : t == 2 ? o : o + "s") + " " + x, i),
        th(o) + ps(o, t) + " " + x,
        cap1(th(o) + ps(o, t) + " " + x) + ".",
        pn(o, t),
        "possessive nouns (touch)",
      ),
    ),
    choose: PO.map(([o, x, t], i) =>
      ch(
        `The ${x} of ${th(o)}${o}: ${th(o)}${gp} ${x}`,
        "Choose the right possessive noun.",
        mix(ps(o, t), no(o, t), i),
        ps(o, t),
        cap1(th(o) + ps(o, t) + " " + x) + ".",
        pn(o, t),
        "possessive nouns (choose)",
      ),
    ),
    write: PO.map(([o, x, t]) =>
      wr(
        `The ${x} of ${th(o)}${o}:`,
        "Write the possessive noun, with its apostrophe (’).",
        `${th(o)}___ ${x}`,
        ps(o, t),
        cap1(th(o) + ps(o, t) + " " + x) + ".",
        pn(o, t),
        "possessive nouns (write)",
        { ex: 1 },
      ),
    ),
  });
  // 10. subject and object
  const SO = sp(
      "The/dog/eats the/bone, The/queen/opens the/door, A/bird/builds a/nest, The/chef/cooks the/soup, My/sister/reads a/book, The/cat/chases a/mouse, The/knight/rides a/horse, The/boy/kicks the/ball, The/farmer/plants a/tree, The/girl/paints a/wall, The/baby/drinks the/milk, The/wizard/finds a/key",
    ),
    sw = "The subject does the action. The object comes after the verb.",
    S5 = ([a, s, v, o]) => `${a} ${s} ${v} ${o}.`;
  B.push({
    touch: SO.map((z, i) => {
      const su = i % 2 == 0,
        a = su ? z[1] : z[3];
      return {
        ...ch(
          S5(z),
          su ? "Touch the subject: who does the action?" : "Touch the object: what comes after the verb?",
          mix(z[1], z[3], i >> 1),
          a,
          `“${a}” is the ${su ? "subject" : "object"}.`,
          sw,
          "subject and object (touch)",
        ),
        tc: 1,
      };
    }),
    choose: SO.flatMap((z, i) => {
      const su = i % 3 > 0,
        a = su ? "Subject" : "Object",
        w = su ? z[1] : z[3];
      return [
        ch(
          su ? `${z[0]} <u>${z[1]}</u> ${z[2]} ${z[3]}.` : `${z[0]} ${z[1]} ${z[2]} <u>${z[3]}</u>.`,
          "Is the underlined noun the subject or the object?",
          ["Subject", "Object"],
          a,
          `“${w}” is the ${a.toLowerCase()}.`,
          sw,
          "subject and object (choose)",
          S5(z),
        ),
      ];
    }),
    write: SO.map((z, i) => {
      const su = i % 2 == 1,
        a = su ? z[1] : z[3];
      return wr(
        S5(z),
        su ? "Write the subject: who does the action?" : "Write the object: what comes after the verb?",
        "___",
        a,
        `“${a}” is the ${su ? "subject" : "object"}.`,
        sw,
        "subject and object (write)",
        { rd: S5(z), alt: [(su ? z[0].toLowerCase() : z[2].split(" ").at(-1)) + " " + a] },
      );
    }),
  });
  return B;
}
