// The record of the child: stars, lessons, words learned and mistakes to fix.
// It stays on this device, in this browser. Nothing is sent.
const SAVE = "mq-progress";
const SETS = ["won", "kn", "ok", "over"];

function save() {
  const pack = (s) => ({ ...s, ...Object.fromEntries(SETS.map((k) => [k, [...s[k]]])), mk: s.mk.map((m) => [...m]) });
  try {
    localStorage.setItem(
      SAVE,
      JSON.stringify({
        v: 1,
        ...Object.fromEntries(Object.keys(FD).map((f) => [f, pack(P[f])])),
        sk: P.sk,
        name: P.name,
        pts: P.pts,
        hero: chosen ? H : "",
      }),
    );
  } catch (e) {} // a private window can refuse: the game still works, without a record
}

// a record that can't be read is ignored: the child starts again, and the game never stops
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE));
    if (d?.v !== 1) return;
    const open = (s) => {
      const o = { ...sub(), ...s, ...Object.fromEntries(SETS.map((k) => [k, new Set(s[k])])) };
      o.mk = Array.from({ length: 12 }, (_, i) => new Map(s.mk[i]));
      return o;
    };
    P = {
      ...Object.fromEntries(Object.keys(FD).map((f) => [f, d[f] ? open(d[f]) : sub()])),
      sk: merged(d.sk || {}),
      name: d.name,
      pts: d.pts,
    };
    if (T[d.hero]) setHero(d.hero);
  } catch (e) {}
}

// an older record had one line for each game: touch, choose, write. Now a skill has one line
function merged(sk) {
  const out = {};
  for (const [id, r] of Object.entries(sk)) {
    const cut = (t) => t.replace(/ \((touch|choose|write|order)\)$/, ""),
      o = out[cut(id)];
    if (o) ["ok", "ko", "run"].forEach((n) => (o[n] += r[n]));
    else out[cut(id)] = { last: [], ...r, l: cut(r.l) };
  }
  return out;
}

// a phone can close the page at any moment
addEventListener("pagehide", save);
document.addEventListener("visibilitychange", () => document.hidden && save());
