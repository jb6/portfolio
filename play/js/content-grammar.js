// What a word is depends on the sentence: “smile” is a verb in “made us smile”, and a noun in “a big smile”.
// KIND_OF gives the kind of each word in the sentences of the game. IN_THIS gives the exceptions, sentence by sentence.
const KIND_OF = (() => {
  const lists = {
    noun: "afternoon amara animals answer apple astronaut athletes baby bags baker ball balloon banana beach bear bed bell ben bike bird birds book books box boy bread breakfast breeze bridge brother bus cake car card carrots castle cat cheek chef child children class clown coach coat coin cousin dad day deer dishes dog door dr dragon drum duck ducks explorers family feet fence flower football fox friend friends frog fruit game gate giraffe girl glass goal grandma grandpa grass guard guests hair hand hands hat hole homework honey horse house hunter kenji key kids king kitten knight lake leaves legs lena leo letter lot lunch mia mila milk mum milkshake moat mom monkey mouse mud musicians noise noon night note onions owl park party patient picnic pig pilot pirate plants poem pond pool pupils puppy rabbit rainbow rocket room runner sarah secret shelf shell shoes show sister sky sofa song soup spider stars story students tail tea teacher team teeth throne tomatoes tower towers toys train treasure tree troll truck water wind window work year zoo ant page turtle tom shelf bones nest man",
    verb: "arrive arrived arrives ate baked barked barks blew bought chased cooked cried dress drives eat fed fell felt finishes flew fly found gave giggled grabbed had has have held helped hid hopped is jumped kicked landed laughed leave lived lives looked lost love made moved passed play played put ran read reads returned rode rolled runs sang sat saw shine shone showed sing sleeping sleeps slept smells smile smiled speak speaks spoke stopped swam told trained trains waited wakes walked walks was waved were woke worked wore brush",
    adjective:
      "asleep best big blue bright cold dark good great happy hot hungry last new old open red sad sunny tiny yummy fluffy green ready",
    adverb: "away early fast late loudly out softly twice up yesterday quietly slowly first",
    pronoun: "he i it me she they us we you him them",
    "small word, called an article": "a an the",
    preposition: "about after at by for from in into near of on over past through to under with",
    conjunction: "and",
    number: "six",
  };
  const m = {};
  for (const k in lists) for (const w of lists[k].split(" ")) m[w] = m[w] || k;
  return m;
})();
// these words say whose it is
const OWNER = /^(my|your|his|her|its|our|their|[a-z]+[’']s)$/;
const IN_THIS = [["The puppy sniffed the grass, rolled over and wagged its tail.","over","adverb"]];
const MORE_WORDS = {
  will: "a helping verb: it shows the future",
  all: "a word that says how much",
  some: "a word that says how much",
};
// “smile” in this sentence: "a verb". null: we don’t know, and the fairy says nothing
function whatIs(sentence, word) {
  const w = word.toLowerCase(),
    x = IN_THIS.find(([s, v]) => s == sentence && v == w),
    k = x ? x[2] : KIND_OF[w];
  if (MORE_WORDS[w]) return MORE_WORDS[w];
  if (!x && OWNER.test(w)) return "a word that says whose it is";
  return k ? aKind(k) : null;
}
const inThisSentence = (sentence, words) =>
  words
    .map((w) => [w, whatIs(sentence, w)])
    .filter((x) => x[1])
    .map(([w, k]) => `In this sentence, “${w}” is ${k}.`)
    .join(" ");

// ---------- questions with more than one right answer: all of them are accepted
const ALSO_WRITE = {
  "a ___ of players": ["squad"],
  "a ___ of bees": ["colony", "hive"],
  "a ___ of fish": ["shoal"],
  "a ___ of flowers": ["bouquet"],
  "a ___ of people": ["group"],
  "a ___ of students": ["group"],
  "one person, two ___": ["persons"],
  "one fish, two ___": ["fishes"],
  "one bus, two ___": ["busses"],
  "big → ___": ["tiny"],
  "tall → ___": ["small"],
  "hot → ___": ["cool"],
};
const ALSO_SAY = {
  firefighter: ["fireman", "fire fighter"],
  backpack: ["bookbag", "schoolbag", "knapsack", "back pack"],
  pancake: ["hotcake", "pan cake"],
};
const ALSO_ORDER = {};
// a wrong answer that could be right is changed
const NOT_SO_WRONG = [
  ["of students", "bunch", "swarm"],
  ["of people", "flock", "swarm"],
  ["of singers", "crowd", "flock"],
  ["tall → ", "small", "cold"],
];
const HINT = {
  "“and”": "It must add another related idea.",
  "“but”": "It must show a contrast.",
  "“because”": "It must give a reason.",
  "“so”": "It must show a result.",
};
function oneRightAnswer() {
  const also = (q, list) => list && (q.alt = [...new Set([...(q.alt || []), ...list])]);
  for (const k in BANK)
    for (const lesson of BANK[k])
      for (const game in lesson) {
        if (game == "pop") continue;
        for (const q of Object.values(lesson[game]).flat()) {
          if (!q?.k) continue;
          if (q.g !== undefined) {
            also(q, ALSO_WRITE[q.g]);
            if (/compound/.test(q.k)) also(q, ALSO_SAY[q.a]);
          }
          // the words in order: “The rabbit quickly hops” is right too
          if (q.b || (q.cs && q.c.includes("·"))) {
            const end = q.b ? q.a.slice(-1) : "",
              t = q.b ? q.a.slice(0, -1) : q.a,
              w = t.split(" ");
            also(
              q,
              (ALSO_ORDER[t] || []).map((x) => x + end),
            );
            if (w.length == 4 && /ly$/.test(w[3]) && w[3] != "early") also(q, [[w[0], w[1], w[3], w[2]].join(" ") + end]);
          }
          if (q.o)
            for (const [where, bad, other] of NOT_SO_WRONG)
              if (q.x.includes(where) && q.a != bad) q.o = q.o.map((o) => (o == bad ? other : o));
          if (HINT[q.k] && !q.ask.includes("It must")) q.ask = q.ask.trim() + " " + HINT[q.k];
          // a pronoun: we say who it is about, so only one pronoun is right
          const who = q.why && q.why.match(/takes the place of “(.+)”/);
          if (who && k != "noun") {
            if (/goes in the gap/.test(q.ask))
              q.ask = q.ask.replace("that goes in the gap.", `that takes the place of “${who[1]}”.`);
            if (/comes next/.test(q.ask)) q.ask = `Touch the right sentence. The pronoun takes the place of “${who[1]}”.`;
          }
        }
      }
}
