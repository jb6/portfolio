const LESSON_AT = {"verb":[0,3,"pronouns"],"noun":[0,1,2]};
const NEW_POPS = {"verb":{"pronouns":{"t":"Pop the subject pronouns!","w":"is not a subject pronoun.","g":"I, you, he, she, it, we, they","b":"me, him, them, us, dog, Mia, run, happy, castle, slowly"}},"noun":{}};
function popOf(k, n) {
  const x = LESSON_AT[k]?.[n],
    p = typeof x == "string" ? NEW_POPS[k][x] : POPS[k]?.()[x ?? n];
  localAll(p);
  return p?.g && typeof p.g == "string" ? { ...p, g: p.g.split(", "), b: p.b.split(", ") } : p;
}
