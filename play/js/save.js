// The record of the child: stars, lessons, words learned and mistakes to fix.
// It stays on this device, in this browser. Nothing is sent.
const SAVE = "mq-progress";
const SETS = ["won", "kn", "ok", "over"];

function save() {
  const pack = (s) => ({ ...s, ...Object.fromEntries(SETS.map((k) => [k, [...s[k]]])), mk: s.mk.map((m) => [...m]) });
  try {
    localStorage.setItem(SAVE, JSON.stringify({ v: 1, en: pack(P.en), math: pack(P.math), sk: P.sk }));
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
    P = { en: open(d.en), math: open(d.math), sk: d.sk || {} };
  } catch (e) {}
}

// a phone can close the page at any moment
addEventListener("pagehide", save);
document.addEventListener("visibilitychange", () => document.hidden && save());
