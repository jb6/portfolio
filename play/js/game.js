const $ = (i) => document.getElementById(i),
  T = {
    nova: {
      n: "The Magician",
      k: "#1450c4",
      l: "#e9f1ff",
      d: "#0c1f5c",
      p: "palace in the clouds",
    },
    luna: {
      n: "The Wizard",
      k: "#6a2bb8",
      l: "#f4ecff",
      d: "#2a0f52",
      p: "library",
    },
    moss: {
      n: "The Archer",
      k: "#1f6f2c",
      l: "#ecf7e6",
      d: "#12381c",
      p: "tree",
    },
    ember: {
      n: "The Phoenix",
      k: "#b3321a",
      l: "#fff0e6",
      d: "#4a0f16",
      p: "temple",
    },
  };
let K = 0,
  H = "nova",
  have,
  qi,
  used,
  life,
  miss,
  done,
  mute = false,
  ac;
const ding = (L) => {
  if (mute) return;
  try {
    ac = ac || new AudioContext();
    L.forEach((f, i) => {
      const o = ac.createOscillator(),
        g = ac.createGain(),
        t = ac.currentTime + i * 0.11;
      o.type = "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.65);
    });
  } catch (e) {}
};
let LN = null,
  FM = 0; // the open lesson, and the open family of irregular verbs
const L = (e, f) => e,
  kind = () => FD[F].id[K],
  pl = (c) => c + "s",
  esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const FD = {
    en: {
      n: "ENGLISH",
      k: [
        "NOUNS",
        "VERBS",
        "ADJECTIVES",
        "PLURALS",
        "ADVERBS",
        "WORD DETECTIVE",
        "PRONOUNS",
        "CONJUNCTIONS",
        "SENTENCES",
        "CAPITAL LETTERS",
        "PUNCTUATION",
        "FINAL TEST",
      ],
      id: [
        "noun",
        "verb",
        "adjective",
        "plural",
        "adverb",
        "detective",
        "pronoun",
        "conjunction",
        "sentence",
        "capital",
        "punctuation",
        "eib",
      ],
    },
    math: {
      n: "MATH",
      k: [
        "PLACE VALUE",
        "EXPANDED FORM",
        "COMPARE",
        "ROUNDING",
        "ADDITION",
        "SUBTRACTION",
        "WORD PROBLEMS",
        "EQUAL GROUPS",
        "TABLES 2, 5, 10",
        "TABLES 3, 4, 6",
        "TABLES 7, 8, 9",
        "FINAL TEST",
      ],
      id: ["pv", "expand", "compare", "round", "add", "sub", "word", "groups", "t1", "t2", "t3", "final"],
    },
  },
  // one place for each kingdom: the same picture in the circle of the map and at the gate
  PIC = {
    en: [
      "nouns",
      "verbs",
      "adjectives",
      "plurals",
      "adverbs",
      "detective",
      "pronouns",
      "conjunctions",
      "sentences",
      "capitals",
      "punctuation",
      "final",
    ],
    math: ["mpv", "mexpand", "mcompare", "mround", "madd", "msub", "mword", "mgroups", "mt1", "mt2", "mt3", "final"],
  },
  pic = (f, k, big) => `img/${big ? "g" : "k"}_${PIC[f][k]}${f == "en" && !k ? "_" + H : ""}.${big ? "jpg" : "webp"}`;
// Français and Coding are in the full game
if (typeof MORE_SUBJECTS != "undefined")
  for (const [f, { pic: p, ...d }] of Object.entries(MORE_SUBJECTS)) {
    FD[f] = d;
    PIC[f] = p;
  }
const LAST_K = () => FD[F].id.length - 1; // the last kingdom of the subject
// each class has its own subjects, in its own language and with its own programme. Coding is for everybody
const shown = () =>
  (CUR == "fr" ? ["fr", "frmath", "coding"] : ["en", "math", "coding"]).filter((f) => FD[f]).map((f) => [f, FD[f]]);
let F = CUR == "fr" ? "fr" : "en",
  P;
const sub = () => ({
    won: new Set(),
    mk: Array.from({ length: 12 }, () => new Map()),
    at: null,
    ld: {},
    kn: new Set(),
    ok: new Set(),
    over: new Set(),
  }),
  fresh = () => ({ ...Object.fromEntries(Object.keys(FD).map((f) => [f, sub()])), sk: {} }),
  S = () => P[F],
  KN = () => FD[F].k[K];
P = fresh();
const small = () => innerWidth <= 820;
const snd = () => {
  $("mu").textContent = small() ? (mute ? "🔇" : "🔊") : mute ? "Sound off" : "Sound on";
  $("mu").setAttribute("aria-label", mute ? "Sound off" : "Sound on");
  $("mu").setAttribute("aria-pressed", mute);
};
const isOpen = (k, f = F) => !OPEN || !!OPEN[f]?.includes(k);
const openIn = (f) => (OPEN ? (OPEN[f] || []).length : FD[f].id.length);
const CALM = matchMedia("(prefers-reduced-motion:reduce)"),
  RACE = `<b style="background-image:url(img/g_race.jpg)"></b><b class="rt"><b style="background-image:url(img/turtle.webp)"></b></b><b class="rr"><b style="background-image:url(img/rabbit.webp)"></b></b>`,
  SP = {
    noun: [0.503, 0.54, 1.05],
    verb: [0.502, 0.33],
    adjective: [0.5, 0.12],
    plural: [0.5, 0.2],
    adverb: [0.5, 0.24],
    detective: [0.5, 0.1],
    pronoun: [0.503, 0.07],
    conjunction: [0.4985, 0.09, 0.93],
    sentence: [0.5, 0.16],
    capital: [0.503, 0.075],
    punctuation: [0.51, 0.075],
    eib: [0.5025, 0.385],
    final: [0.5025, 0.385],
    pv: [0.311, 0.37],
    expand: [0.5, 0.1],
    compare: [0.5, 0.12],
    round: [0.5, 0.09],
    add: [0.5, 0.075],
    sub: [0.5, 0.389],
    word: [0.5, 0.1],
    groups: [0.5, 0.12],
    t1: [0.5, 0.14],
    t2: [0.505, 0.12],
    t3: [0.5, 0.1],
  },
  gold = () => {
    $("kt").innerHTML = "<b>" + (K == 11 && F != "coding" ? KN().replace(" ", "<br>") : KN()) + "</b>";
    $("kt").className = F == "math" && K == 5 ? "bare" : "";
  },
  // where the wooden sign hangs in the tall picture of a lesson page
  TALL = { noun: [0.497, 0.585], verb: [0.525, 0.35], pronoun: [0.5, 0.085] },
  lessonSign = () => {
    const e = document.querySelector(".wsg");
    if (!e) return;
    const w = e.parentNode.clientWidth,
      h = e.parentNode.clientHeight,
      wide = w > h,
      at = wide ? SP[kind()] || [0.5, 0.1] : TALL[kind()] || [0.5, 0.11];
    e.style.fontSize = (wide ? 18 : Math.min(29, w * 0.077)) + "px";
    if (e.offsetWidth > w * 0.9) e.style.fontSize = (parseFloat(e.style.fontSize) * w * 0.9) / e.offsetWidth + "px";
    e.style.left = at[0] * w + "px";
    e.style.top = Math.max(e.offsetHeight / 2 + 6, at[1] * h) + "px";
    e.classList.toggle("hang", at[1] < 0.26);
  },
  // the wooden sign of the entrance
  sign = () => {
    const e = $("kt"),
      W = $("s1").clientWidth,
      H = $("s1").clientHeight;
    if (!W) return;
    if (small()) {
      // a phone shows the tall picture, at the bottom of the screen
      const at = TALL[kind()],
        on = at && at[1] > 0.26;
      e.style.fontSize = on ? "25px" : "28px";
      e.classList.toggle("hang", !on);
      if (e.offsetWidth > W * 0.93) e.style.fontSize = (parseFloat(e.style.fontSize) * W * 0.93) / e.offsetWidth + "px";
      const h = (W * 832) / 620;
      e.style.left = (on ? at[0] : 0.5) * W + "px";
      e.style.top = (on ? H - h + at[1] * h : 96) + "px";
      return;
    }
    const w = Math.max(W, H * 1.6),
      h = w / 1.6,
      top = $("gl").firstChild ? 0 : (H - h) / 2,
      at = SP[kind()] || [0.5, 0.1],
      hangs = at[1] < 0.26,
      buttons = document.querySelector("#s1 .top .hm").getBoundingClientRect().right + 14,
      room = hangs ? W - 2 * buttons : W * 0.93;
    e.style.fontSize = Math.max(26, Math.min(66, w * (hangs ? 0.047 : 0.0345))) * (at[2] || 1) + "px";
    if (e.offsetWidth > room) e.style.fontSize = (parseFloat(e.style.fontSize) * room) / e.offsetWidth + "px";
    e.classList.toggle("hang", hangs);
    e.style.left = (W - w) / 2 + at[0] * w + "px";
    e.style.top = Math.max(e.offsetHeight / 2 + 5, top + at[1] * h) + "px";
  },
  gateScene = () => {
    gold();
    requestAnimationFrame(sign);
    $("s1").dataset.h = H;
    $("en").setAttribute("aria-label", "Go into the kingdom: " + KN());
    const k = kind(),
      g = $("gl");
    $("s1").classList.toggle("rc0", k == "adverb");
    g.innerHTML = small()
      ? ""
      : k == "adverb"
        ? RACE
        : k == "verb"
          ? `<b style="background-image:url(img/g_verbs.jpg)"></b>${[1, 2, 3].map((i) => `<b class="do" style="background-image:url(img/door_${i}.jpg)"></b>`).join("")}`
          : "";
  },
  openDoor = () =>
    new Promise((ok) => {
      const L = document.querySelectorAll("#gl .do");
      if (!L.length || CALM.matches) return ok();
      ding([196, 247, 330]);
      L.forEach((e, i) => setTimeout(() => (e.style.opacity = 1), 120 + i * 230));
      setTimeout(ok, 1050);
    }),
  go = (n) => {
    if (n != 2 && n != 5) LN = null;
    stopPop();
    hush();
    rd.n++;
    document.querySelectorAll(".sc").forEach((s, i) => s.classList.toggle("on", i == n));
    $("s1").classList.remove("in");
    if (n == HOME) home();
    if (n == 4) {
      map();
      // the pictures of the open kingdoms are loaded while the child looks at the map
      (OPEN ? OPEN[F] : [...FD[F].id.keys()]).forEach((k) =>
        loaded(small() ? `img/v_${PIC[F][k]}${F == "en" && !k ? "_" + H : ""}.jpg` : pic(F, k, 1)),
      );
    }
    if (n == 1) {
      pictureFirst($("s1"), [small() ? scenePicture() : pic(F, K, 1), "img/sign.webp"]);
      $("bb").src = $("pb").src = pic(F, K, 1);
      $("kg").src = small() ? scenePicture() : pic(F, K, 1);
      $("s1").style.setProperty("--tall", `url(../${scenePicture()})`);
      $("kg").alt = KN();
      gateScene();
    }
  };
// the wooden sign, the hero and the picture appear together: never the sign alone
const loaded = (u) =>
  new Promise((ok) => {
    const i = new Image();
    i.onload = i.onerror = ok;
    i.src = u;
  });
function pictureFirst(box, urls) {
  const turn = (box.turn = {});
  box.classList.add("wait");
  Promise.all(urls.map(loaded)).then(() => box.turn == turn && box.classList.remove("wait"));
}
$("hs").innerHTML = Object.entries(T)
  .map(
    ([k, v]) =>
      `<button data-h="${k}" style="--d:${v.d};background-image:url(img/verbs_${k}.jpg)"><img src="img/h_${k}.webp" alt=""><span><strong>${v.n}</strong></span></button>`,
  )
  .join("");
addEventListener("load", () => {
  const p = (u) => {
    new Image().src = u;
  };
  p("img/sign.webp");
  Object.keys(T).forEach((h) =>
    ["bm_" + h + ".jpg", "ring-" + h + ".webp", "sail-" + h + ".webp", "k_nouns_" + h + ".webp"].forEach((u) => p("img/" + u)),
  );
  PIC.en.slice(1).forEach((n) => p(`img/k_${n}.webp`));
});
let chosen = 0; // the child has a hero: Home says "Continue"
function setHero(h) {
  H = h;
  chosen = 1;
  document.documentElement.dataset.hero = h;
  const r = document.documentElement.style;
  ["k", "l", "d"].forEach((x) => r.setProperty("--" + x, T[H][x]));
  $("he").src = `img/h_${H}.webp`;
  who();
}
// ---------- Home: one big button to play, then the hero and the parents
const HOME = 6;
function home() {
  if (typeof inFrench == "function")
    setTimeout(() => document.querySelectorAll("#s6, .top, #en, #s0").forEach((b) => inFrench(b)));
  homeName();
  const s = $("s6");
  s.classList.toggle("one", !!chosen);
  $("hb").src = `img/bm_${H}.jpg`;
  $("hh").innerHTML = (chosen ? [H] : Object.keys(T)).map((h) => `<img src="img/h_${h}.webp" alt="${T[h].n}">`).join("");
  $("hp").innerHTML =
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/></svg>${chosen ? "Continue" : "Play"}`;
  $("hc").hidden = !chosen;
  $("hc").innerHTML = `<img src="img/p_${H}.webp" alt="">Change hero`;
}
classList();
$("hp").onclick = () => {
  keepName();
  go(chosen ? 4 : 0);
};
$("hc").onclick = () => go(0);
document.querySelectorAll("[data-h]").forEach(
  (b) =>
    (b.onclick = () => {
      have = new Set();
      setHero(b.dataset.h);
      ding([392, 523, 659]);
      go(4);
    }),
);
document.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => go(+b.dataset.g)));
$("mu").onclick = () => {
  mute = !mute;
  snd();
};
$("en").onclick = async () => {
  const s1 = $("s1");
  if (s1.classList.contains("in") || s1.dataset.w) return;
  s1.dataset.w = 1;
  await openDoor();
  delete s1.dataset.w;
  if (!s1.classList.contains("on")) return;
  s1.classList.add("in");
  ding([330, 440, 554, 659]);
  setTimeout(
    () => {
      if (!$("s1").classList.contains("on")) return;
      go(2);
      levels();
    },
    matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 1350,
  );
};
const MP = {
  k: [
    [17.5, 77.5],
    [38.5, 79],
    [60, 77],
    [81, 78.5],
    [82.5, 49.5],
    [61.5, 48],
    [40, 50],
    [18.5, 48.5],
    [17.5, 21],
    [38.5, 19.5],
    [59.5, 21],
    [80.5, 19.5],
  ],
  p: [
    [-15.79, 95.54],
    [-12.28, 94.93],
    [-8.74, 94.3],
    [-5.23, 93.68],
    [-1.8, 93.11],
    [1.51, 92.63],
    [4.6, 92.22],
    [7.47, 91.86],
    [10.25, 91.56],
    [13.12, 91.35],
    [16.24, 91.25],
    [17.6, 91.24],
    [19.75, 91.31],
    [23.59, 91.61],
    [27.65, 92.03],
    [31.84, 92.45],
    [36.05, 92.71],
    [38.54, 92.74],
    [40.18, 92.69],
    [44.32, 92.36],
    [48.47, 91.85],
    [52.61, 91.31],
    [56.72, 90.89],
    [59.97, 90.74],
    [60.78, 90.75],
    [64.91, 91.17],
    [69.09, 91.95],
    [73.23, 92.66],
    [77.22, 92.9],
    [80.9, 92.24],
    [84.6, 90.53],
    [88.38, 88.09],
    [91.73, 85.19],
    [94.19, 82.12],
    [95.33, 79.12],
    [94.86, 76.11],
    [93.03, 72.74],
    [90.3, 69.36],
    [87.07, 66.33],
    [83.71, 63.96],
    [82.41, 63.27],
    [80.39, 62.49],
    [76.62, 61.75],
    [72.51, 61.5],
    [68.22, 61.55],
    [63.95, 61.71],
    [61.47, 61.77],
    [59.85, 61.81],
    [55.77, 62.14],
    [51.66, 62.65],
    [47.52, 63.19],
    [43.36, 63.61],
    [40.03, 63.77],
    [39.19, 63.78],
    [34.93, 63.93],
    [30.61, 64.06],
    [26.35, 63.96],
    [22.29, 63.43],
    [18.59, 62.27],
    [14.94, 60.34],
    [11.26, 57.81],
    [8.04, 54.93],
    [5.7, 51.96],
    [4.64, 49.11],
    [5.16, 46.3],
    [6.99, 43.24],
    [9.72, 40.21],
    [12.93, 37.51],
    [16.28, 35.4],
    [17.58, 34.77],
    [19.61, 34.06],
    [23.39, 33.37],
    [27.51, 33.12],
    [31.81, 33.14],
    [36.07, 33.24],
    [38.53, 33.27],
    [40.13, 33.29],
    [44.13, 33.54],
    [48.14, 33.93],
    [52.18, 34.35],
    [56.23, 34.67],
    [59.48, 34.77],
    [60.3, 34.77],
    [64.55, 34.63],
    [68.91, 34.36],
    [73.16, 34.0],
    [77.07, 33.62],
    [80.43, 33.27],
    [83.1, 32.95],
    [85.22, 32.63],
    [87.02, 32.3],
    [88.71, 31.96],
    [90.51, 31.63],
  ],
  s: [11, 17, 23, 29, 40, 46, 52, 58, 69, 75, 81, 87],
};

let trip = 0,
  at = 0; // at: the point of the river where the boat is
const pt = (f) => {
    const P = MP.p,
      i = Math.min(P.length - 2, Math.floor(f)),
      t = f - i;
    return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t];
  },
  boat = (f) => {
    at = f;
    const a = pt(f),
      b = pt(Math.min(MP.p.length - 1.01, f + 0.6)),
      e = $("bo");
    if (!e) return;
    e.style.left = a[0] + "%";
    e.style.top = a[1] + "%";
    if (Math.abs(b[0] - a[0]) > 0.05) e.style.setProperty("--f", b[0] < a[0] ? -1 : 1);
  },
  sail = (k, ms) =>
    new Promise((ok) => {
      const id = ++trip,
        a = at,
        b = MP.s[k],
        h = H;
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
        boat(b);
        return ok();
      }
      $("bo").classList.add("go2");
      let t0;
      const f = (t) => {
        if (id != trip || h != H || !$("s4").classList.contains("on")) return;
        t0 ??= t;
        const q = Math.min(1, (t - t0) / ms),
          e = q < 0.5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2;
        boat(a + (b - a) * e);
        if (q < 1) requestAnimationFrame(f);
        else {
          $("bo").classList.remove("go2");
          ok();
        }
      };
      requestAnimationFrame(f);
    });

const CX = MP.k;
// the boat waits just before each circle, so that every name can be read
{
  const P = MP.p;
  let last = 0;
  MP.s = CX.map(([x, y]) => {
    let k = 0,
      d = 1e9;
    P.forEach((p, i) => {
      const q = (p[0] - x) ** 2 + ((p[1] - y - 13.2) * 0.62) ** 2;
      if (q < d) {
        d = q;
        k = i;
      }
    });
    if (k < last) k = last + 1;
    last = k;
    const a = P[Math.min(k, P.length - 2)];
    let j = Math.min(k, P.length - 2);
    while (j > 0 && Math.hypot(P[j][0] - a[0], (P[j][1] - a[1]) * 0.62) < 10.6) j--;
    return j;
  });
  MP.s[11] = P.length - 1;
}
function map() {
  trip++;
  $("s4").scrollTo(0, 0);
  const D = FD[F],
    KD = D.k,
    won = S().won,
    nx = KD.findIndex((x, k) => isOpen(k) && !won.has(k)),
    state = (k) => (won.has(k) ? "w" : k == nx ? "nw2" : isOpen(k) ? "" : "lk"),
    mark = (k) => (isOpen(k) ? k + 1 : "🔒"),
    lw = [...won].at(-1),
    h = H,
    f0 = F;
  $("mp").innerHTML =
    `<img class="mi" src="img/bm_${H}.jpg" alt="The quest map: a river between twelve kingdoms, seen from above"><div class="mw">${KD.map((n, k) => `<b class="nb" aria-hidden="true" style="left:${CX[k][0]}%;top:${CX[k][1]}%">${mark(k)}</b>`).join("")}</div><div class="cz">${KD.map((n, k) => `<button class="ck2 ${state(k)}" data-k="${k}" style="left:${CX[k][0]}%;top:${CX[k][1]}%" aria-label="${k + 1}. ${n}${isOpen(k) ? "" : ", in the full version"}"><img class="p" src="${pic(F, k)}" alt=""><img class="r" src="img/ring-${H}.webp" alt=""><em>${won.has(k) ? "★★★" : ""}</em><strong>${n}</strong><u>${mark(k)}</u></button>`).join("")}</div><div class="mw"><div class="bo" id="bo"><img class="sl" src="img/sail-${H}.webp" alt=""><img class="hr" src="img/h_${H}.webp" alt="${T[H].n}"><img class="hl" src="img/ship-hull.webp" alt=""></div></div><div class="kl">` +
    KD.map(
      (n, k) =>
        `<button class="kd ${state(k)}" data-k="${k}"><img src="${pic(F, k)}" alt=""><i>${mark(k)}</i><span${n.length > 10 && !n.includes(" ") ? ' class="lg"' : ""}>${n}${won.has(k) ? " ★" : ""}</span></button>`,
    ).join("") +
    `</div>`;
  tabs();
  $("mb").src = `img/bm_${H}.jpg`;
  const names = shown().flatMap(([f, d]) =>
    d.k.filter((n, k) => isOpen(k, f)).map((n) => cap(n.toLowerCase()) + (f == "math" ? " (Math)" : "")),
  );
  $("ml").textContent = won.size
    ? nx < 0
      ? OPEN
        ? "Bravo! You won this part of the demo."
        : `The ${KD.length} kingdoms are free!`
      : `You won ${KD[lw]}! Next: ${KD[nx]}.`
    : "";
  const a0 = S().at,
    to = nx >= 0 ? nx : OPEN ? (a0 ?? 0) : LAST_K();
  boat(a0 == null ? 0 : MP.s[a0]);
  if (a0 !== to)
    setTimeout(() => {
      if (h == H && f0 == F && $("s4").classList.contains("on")) {
        S().at = to;
        sail(to, 2600);
      }
    }, 700);
  document.querySelectorAll("[data-k]").forEach(
    (b) =>
      (b.onclick = () => {
        const k = +b.dataset.k;
        if (!isOpen(k)) return ($("ml").textContent = `${KD[k]}: in the full version. Open here: ${names.join(", ")}.`);
        K = k;
        go(1);
      }),
  );
}
function tabs() {
  $("fs").innerHTML = shown()
    .map(([f, d]) => `<button data-f="${f}" aria-pressed="${f == F}">${d.n} ${P[f].won.size}/${openIn(f)}</button>`)
    .join("");
  document.querySelectorAll("[data-f]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.f == F) return;
        F = b.dataset.f;
        K = 0;
        ding([392, 523]);
        map();
      }),
  );
}
// ---------- one kingdom: the lesson, three levels, Balloon Pop and the mistakes to fix
const cl = (w) => w.replace(/[.,!?]/g, ""),
  sh = (a) =>
    a
      .map((x) => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
let Q = [],
  good = 0,
  NQ = 0,
  first = 0,
  MD = {};
function back(f) {
  $("b2").onclick = f;
}
const CC = ["#ffbf27", "#75f56c", "#6957ec", "#ff7aa8", "#49cfa2", "#ff8a3d", "#3db8ff"],
  HC = {
    nova: ["#4fd2ff", "#2b7bff", "#fff", "#ffd35a"],
    luna: ["#c77bff", "#8a4bff", "#ffd35a", "#ff9df0"],
    moss: ["#6fe06a", "#2fae4a", "#ffd35a", "#d8ff9a"],
    ember: ["#ff8a2b", "#ff4d3a", "#ffd35a", "#ffc27a"],
  };
let fxn = 0;
function bit(k, o, x, y, z, frames, t, w = 0) {
  const c = document.createElement("i");
  c.className = "cf cf-" + k;
  c.setAttribute("aria-hidden", "true");
  const g = { star: "★", heart: "♥", spark: "✦" }[k];
  if (g) {
    c.textContent = g;
    c.style.color = o;
    c.style.fontSize = z + "px";
  } else c.style.background = o;
  c.style.left = x + "px";
  c.style.top = y + "px";
  document.body.append(c);
  const q = CALM.matches;
  c.animate(q ? [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }] : frames, {
    duration: q ? 1400 : t,
    delay: w,
    easing: q ? "ease" : "linear",
    fill: "both",
  }).onfinish = () => c.remove();
  return c;
}
const rdm = (a, b) => a + Math.random() * (b - a),
  KS = ["square", "circle", "ribbon", "star", "heart"];
// thrown: up and out, then falls
const thrown = (dx, dy, f, r) => {
  const A = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    A.push({
      transform: `translate(${dx * t}px,${dy * t + f * t * t}px) rotate(${r * t}deg)`,
      opacity: t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3,
    });
  }
  return A;
};
const FX = [
  function rain(n) {
    const H = innerHeight;
    for (let i = 0; i < n; i++)
      bit(
        KS[i % 5],
        one(CC),
        rdm(0, innerWidth),
        CALM.matches ? rdm(0, H * 0.8) : -28,
        23,
        [{ transform: "none" }, { transform: `translate(${rdm(-80, 80)}px,${H + 50}px) rotate(540deg)`, opacity: 0.8 }],
        rdm(1500, 2400),
        rdm(0, 350),
      );
  },
  function stars(n) {
    const m = document.querySelector("#pp .qh img"),
      r = m ? m.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 },
      x = r.left + r.width / 2,
      y = r.top + r.height / 2,
      R = m ? Math.max(innerWidth, innerHeight) * 0.85 : Math.min(innerWidth, innerHeight) * 0.62;
    for (let i = 0; i < n; i++) {
      const a = m ? -0.35 + (2 * i) / n + rdm(-0.08, 0.08) : (6.28 * i) / n,
        d = rdm(0.35, 1) * R;
      bit(
        i % 3 ? "spark" : "star",
        HC[H][i % 4],
        x - 12,
        y - 14,
        rdm(20, 38),
        [
          { transform: "scale(.2)", opacity: 0 },
          {
            transform: `translate(${Math.cos(a) * d * 0.75}px,${Math.sin(a) * d * 0.75}px) rotate(120deg) scale(1.15)`,
            opacity: 1,
            offset: 0.45,
          },
          { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 60}px) rotate(220deg) scale(.3)`, opacity: 0 },
        ],
        rdm(1100, 1700),
        rdm(0, 140),
      );
    }
  },
  function fountains(n) {
    const W = innerWidth,
      H = innerHeight;
    for (let i = 0; i < n; i++) {
      const l = i % 2;
      bit(
        KS[(i >> 1) % 5],
        one(CC),
        l ? 6 : W - 26,
        H - 20,
        24,
        thrown((l ? 1 : -1) * rdm(W * 0.08, W * 0.5), -rdm(H * 0.9, H * 1.75), rdm(H * 0.9, H * 1.5), rdm(-700, 700)),
        rdm(1700, 2400),
        rdm(0, 260),
      );
    }
  },
];
function confetti(n) {
  FX[fxn++ % 3](n);
}
// only when the last question of a level is done
function fireworks() {
  const W = innerWidth,
    V = innerHeight,
    G = ["#ffe98a", "#ffd35a", "#ffbf27", "#fff"];
  [
    [0.25, 0.3],
    [0.74, 0.24],
    [0.5, 0.42],
    [0.16, 0.58],
    [0.85, 0.55],
    [0.5, 0.2],
  ].forEach(([a, b], k) => {
    const C = k % 2 ? HC[H] : G,
      R = Math.min(W, V) * rdm(0.26, 0.36);
    for (let i = 0; i < 22; i++) {
      const t = (6.28 * i) / 22,
        d = i % 2 ? R : R * 0.62;
      bit(
        i % 2 ? "spark" : "circle",
        C[i % 4],
        a * W - 9,
        b * V - 11,
        26,
        [
          { transform: "scale(.3)", opacity: 0 },
          { transform: "scale(.6)", opacity: 1, offset: 0.06 },
          { transform: `translate(${Math.cos(t) * d * 0.9}px,${Math.sin(t) * d * 0.9}px) scale(1.1)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${Math.cos(t) * d}px,${Math.sin(t) * d + 70}px) scale(.3)`, opacity: 0 },
        ],
        1500,
        k * 330,
      );
    }
  });
  for (let i = 0; i < 46; i++)
    bit(
      i % 3 ? "star" : "ribbon",
      one(G.slice(0, 3)),
      rdm(0, W),
      CALM.matches ? rdm(0, V * 0.8) : -30,
      rdm(18, 32),
      [
        { transform: "none" },
        { transform: `translate(${rdm(-60, 60)}px,${V + 60}px) rotate(${rdm(300, 800)}deg)`, opacity: 0.9 },
      ],
      rdm(2000, 3200),
      rdm(200, 1700),
    );
}
function leave() {
  hush();
  const o = $("ov2");
  const shut = () => {
    o.hidden = true;
    o.innerHTML = "";
  };
  o.innerHTML =
    '<div class="pp lv" role="dialog" aria-modal="true" aria-label="Exit the game"><h2>Do you want to stop playing?</h2><div><button class="go" id="stay">Keep playing</button><button class="gb" id="quit">Exit the game</button></div></div>';
  o.hidden = false;
  $("stay").focus();
  $("stay").onclick = shut;
  $("quit").onclick = () => {
    go(HOME);
    if (parent !== window) {
      shut();
      try {
        parent.postMessage({ mqexit: 1 }, location.origin);
      } catch (e) {}
    } else {
      o.innerHTML =
        '<div class="pp lv" role="dialog" aria-modal="true" aria-label="See you soon"><h2>See you soon!</h2><p>You can close this page now.</p><div><button class="go" id="again">Play again</button></div></div>';
      $("again").focus();
      $("again").onclick = shut;
    }
  };
}
// the small skill of a question
const skey = (q) => F + "|" + (q.w || kind()) + "|" + skillOf(q);
// the same idea in another question
const like = (q) => {
  const used = new Set(Q.map(key)),
    A = (MD.t == "game" ? pool(q.ln, MD.game, MD.level, MD.f) : []).filter(
      (x) => x.k == q.k && (x.w || "") == (q.w || "") && !used.has(key(x)),
    );
  return A.length ? one(A) : q;
};
const newRecord = (q) => ({
  l:
    { en: "📘 ", math: "🔢 ", fr: "📗 ", frmath: "🔢 ", coding: "🤖 " }[F] +
    cap(FD[F].k[FD[F].id.indexOf(q.w || kind())].toLowerCase()) +
    " · " +
    skillOf(q),
  ok: 0,
  ko: 0,
  run: 0,
  id: lessonId(q.w || kind(), q.from ?? q.ln ?? 0), // its lesson, for the official code
  last: [], // the ten last answers
});
function mark(q, ok) {
  const r = (P.sk[skey(q)] = P.sk[skey(q)] || newRecord(q)),
    train = MD.t == "train";
  // in a practice, only the answers of the practice count
  if (train || !r.open) r.last = [...(r.last || []), ok ? 1 : 0].slice(-LAST);
  if (train) {
    r.n++;
    document.querySelector(".td").outerHTML = dots();
  } else if (!ok) r.ok4 = 0;
  if (ok) {
    r.ok++;
    r.run++;
  } else {
    r.ko++;
    r.run = 0;
  }
  tell();
}
function tell() {
  const S = Object.values(P.sk);
  try {
    parent !== window &&
      parent.postMessage(
        {
          mq: 1,
          name: "",
          right: S.reduce((a, r) => a + r.ok, 0),
          all: S.reduce((a, r) => a + r.ok + r.ko, 0),
          skills: S.map((r) => ({ ...r, weak: toWork(r) })),
        },
        location.origin,
      );
  } catch (e) {}
}
function start(q, m) {
  MD = m;
  Q = q;
  NQ = Q.length;
  good = first = qi = 0;
  t0 = Date.now();
  back(levels);
  ask();
}
// calm breaks: the parents choose how often. A break comes between two questions, never in the middle
const PM = [0, 10, 15, 20, 25, 30, 45, 60];
let every = 15,
  played = 0,
  t0 = 0,
  bri = 0;
try {
  const v = localStorage.getItem("mq-break");
  if (v !== null && PM.includes(+v)) every = +v;
} catch (e) {}
function rest2(auto, then) {
  const A = BREAKS,
    b = A[bri++ % A.length],
    c = CUR == "fr" ? BREAKS_FR[A.indexOf(b)] : b, // the words
    o = $("ov2");
  o.innerHTML = `<div class="pp" role="dialog" aria-label="Calm break"><h2>${auto ? every + " minutes of great work! Calm break" : "Calm break"}</h2><div class="tk"><div class="bz" role="img" aria-label="${c[0]}">${breakScene(b[0])}</div><div><p class="ru">${c[0]}</p>${c[1]
    .split(/(?<=[.!?…]) +/)
    .map((x) => `<p class="bs">${x}</p>`)
    .join(
      "",
    )}</div></div><div class="ft"><span class="bs">Your answers are saved.</span><button class="go" id="bd">I did it!</button></div></div>`;
  o.hidden = false;
  ding([523, 440, 349]);
  $("bd").focus({ preventScroll: true });
  $("bd").onclick = () => {
    o.hidden = true;
    played = 0;
    t0 = Date.now();
    then && then();
  };
}
// what the child has to work on, and what is learned: the parent reads the skill, not a percentage
const toWork = (r) => r.ko > 0 && !r.ok4 && !isLearned(r);
function progress() {
  const all = Object.entries(P.sk).filter(([id]) => shown().some(([f]) => f == id.split("|")[0])),
    bar = ([id, r]) => {
      const [f, k, name] = id.split("|"),
        l = (r.last || []).length ? r.last : [1],
        miss = P[f].mk.flatMap((m) => [...m.values()]).find((q) => skillOf(q) == name);
      return `<li><b>${cap(name)}</b><small>${r.ok} right, ${r.ko} wrong</small>${f == "en" && official(k, r.id) ? `<small class="of2">${official(k, r.id)}</small>` : ""}<i><u style="width:${Math.round((l.reduce((a, x) => a + x, 0) / l.length) * 100)}%"></u></i>${toWork(r) && miss ? `<em>${miss.s || miss.l}</em>` : ""}</li>`;
    },
    work = all.filter(([, r]) => toWork(r)).sort((a, b) => b[1].ko - a[1].ko),
    done = all.filter(([, r]) => r.ok4 || isLearned(r)),
    now = all.filter(([, r]) => !r.ko && !r.ok4 && !isLearned(r)),
    part = (t, a) => (a.length ? `<p class="pl">${t}</p><ul class="pg">${a.slice(0, 8).map(bar).join("")}</ul>` : "");
  return `<p class="ru">Progress</p>${all.length ? part("To work on", work) + part("Learned", done) + part("Started, no mistake yet", now) : '<p class="bs">Nothing yet: the child hasn’t played.</p>'}`;
}
function parents() {
  const a = (6 + Math.random() * 4) | 0,
    b = (6 + Math.random() * 4) | 0,
    o = $("ov2"),
    shut = () => (o.hidden = true);
  o.innerHTML = `<div class="pp" role="dialog" aria-label="Parents"><h2>For parents</h2><form id="gt" class="wr"><label>${a} × ${b} =<input id="gi" inputmode="numeric" size="4" aria-label="Your answer"></label><button class="ck">Open</button></form><p class="ms" id="gm" aria-live="polite"></p><div class="ft"><button class="pw" id="gx" style="padding-left:18px">Close</button></div></div>`;
  o.hidden = false;
  $("gi").focus();
  $("gx").onclick = shut;
  $("gt").onsubmit = (e) => {
    e.preventDefault();
    if (+$("gi").value != a * b) {
      $("gm").textContent = "That is not the answer. Please ask a grown-up.";
      return $("gi").select();
    }
    o.firstChild.innerHTML = `<h2>For parents</h2>${progress()}<p class="ru">Calm break every</p><div class="mn">${PM.map((m) => `<button data-m="${m}" aria-pressed="${m == every}">${m ? m + " min" : "Never"}</button>`).join("")}</div><p class="bs">Only the time spent on questions counts.</p><p class="bs">The break comes between two questions, never in the middle.</p><p class="bs">There are ${BREAKS.length} different breaks, in turn.</p><p class="ru">A skill is mastered when</p><div class="mn">${[9, 10].map((n) => `<button data-go="${n}" aria-pressed="${n == RIGHT}">${n * 10}% is right</button>`).join("")}</div><p class="bs">It counts on the last ten exercises, and it is checked again three days later.</p><p class="ru">The record</p><p class="bs" id="rt">The stars and the mistakes to fix are saved on this device.</p><div class="mn"><button id="rz">Start again from zero</button></div><div class="ft"><button class="pw" id="tb" style="padding-left:18px">See a break</button><button class="go" id="gx">Done</button></div>`;
    $("gx").onclick = shut;
    $("tb").onclick = () => rest2(0);
    let sure = 0;
    $("rz").onclick = () => {
      if (!sure++) {
        $("rt").textContent = "All the stars will be lost. Press again to confirm.";
        return;
      }
      P = { ...fresh(), name: P.name };
      save();
      who();
      $("rt").textContent = "Done. The child starts again from zero.";
      $("rz").disabled = true;
    };
    o.querySelectorAll("[data-go]").forEach(
      (x) =>
        (x.onclick = () => {
          setGoal(+x.dataset.go);
          o.querySelectorAll("[data-go]").forEach((y) => y.setAttribute("aria-pressed", y == x));
        }),
    );
    o.querySelectorAll("[data-m]").forEach(
      (x) =>
        (x.onclick = () => {
          every = +x.dataset.m;
          played = 0;
          try {
            localStorage.setItem("mq-break", every);
          } catch (e) {}
          o.querySelectorAll("[data-m]").forEach((y) => y.setAttribute("aria-pressed", y == x));
        }),
    );
  };
}
$("par").onclick = parents;
document.querySelectorAll(".hm").forEach((b) => (b.onclick = () => go(HOME)));
document.querySelectorAll(".ex2").forEach((b) => (b.onclick = leave));

const CHR = [
  "🌟 You spotted it!",
  "🚀 Excellent thinking!",
  "🧠 Your powers are growing!",
  "🎯 Great focus!",
  "✨ Nice work! Keep exploring!",
  "🏅 You solved that challenge!",
];
const NT = {
  p: ["🧑", "a person"],
  a: ["🐾", "an animal"],
  l: ["🏠", "a place"],
  t: ["📦", "a thing"],
  i: ["💭", "an idea or a feeling"],
};
let chk,
  hist = [];
const hint = (t) => {
    $("ms").className = "tip";
    $("ms").textContent = t;
  },
  rd = async (t) => {
    t = t
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const id = ++rd.n,
      dev = () => {
        try {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(t);
          u.lang = CUR == "fr" ? "fr-FR" : "en-US";
          u.rate = 0.85;
          speechSynthesis.speak(u);
        } catch (e) {}
      };
    hush();
    try {
      rd.m = rd.m || (await (await fetch("voice/en.json")).json());
    } catch (e) {
      rd.m = rd.m || {};
    }
    if (id != rd.n) return;
    const f = rd.m[t];
    if (!f) return dev();
    rd.a = new Audio(`voice/en/${f}.mp3`);
    rd.a.play().catch((e) => {
      if (e.name != "AbortError") dev();
    });
  },
  hush = () => {
    if (rd.a) rd.a.pause();
    try {
      speechSynthesis.cancel();
    } catch (e) {}
  };
rd.n = 0;
// the card of the first version of the game: progress, Lesson, Break, the hero, the question, Check, and the little fairy
const topb = (x = "") =>
    `<div class="qt"><span class="qb">${x}</span><button class="gb" id="ql">📖 Lesson</button><button class="gb" id="qp">🌿 Break</button></div>`,
  topq = () => {
    $("ql").onclick = fiche;
    $("qp").onclick = () => rest2(0);
  };
function card(ask, body, read) {
  $("pp").innerHTML =
    `${topb(MD.t == "train" ? `Exercise ${qi + 1}` : `${good} / ${NQ} completed`)}<div class="qh"><img src="img/p_${H}.webp" alt=""><b>${MD.t == "game" ? `${lessonsOf(kind())[MD.ln].n}<small>Level ${MD.level}</small>` : MD.t == "train" ? Cap(TR.s.name) + (Q[qi].fresh ? "<small>New sentence</small>" : "") : KN()}</b></div>${MD.t == "train" ? dots() : `<div class="pb"><i style="width:${(good / NQ) * 100}%"></i></div>`}<p class="qq">${ask}</p><button class="gb" id="qs" aria-label="${CUR == "fr" ? "Écouter" : "Listen"}">🔊</button>${body}<div id="ms" aria-live="polite"></div><div class="qf"><button class="gb" id="pv" ${hist.length ? "" : "disabled"}>← Previous</button><button class="gr" id="ck" disabled>Check ✓</button></div>`;
  topq();
  $("qs").onclick = () => rd(read);
  $("pv").onclick = () => prev(hist.length - 1);
  $("ck").onclick = () => (done ? next() : chk());
}
function prev(i) {
  const cur = [...$("pp").childNodes],
    b = document.createElement("div");
  b.innerHTML = hist[i];
  b.querySelectorAll("button,input").forEach((x) => (x.disabled = true));
  const nav = b.querySelector(".qf");
  nav.innerHTML = `<button class="gb" id="pv" ${i ? "" : "disabled"}>← Previous</button><button class="gr" id="ck">Next →</button>`;
  $("pp").replaceChildren(...b.childNodes);
  if (!prev.now) prev.now = cur;
  $("pv").onclick = () => prev(i - 1);
  $("ck").onclick = () => {
    if (i < hist.length - 1) return prev(i + 1);
    $("pp").replaceChildren(...prev.now);
    prev.now = null;
  };
}
function book() {
  const o = $("ov2"),
    n = shown().reduce((a, [f]) => a + P[f].won.size, 0),
    all = shown().reduce((a, [f]) => a + openIn(f), 0);
  o.innerHTML = `<div class="pp bk" role="dialog" aria-label="My lessons"><div class="bh"><div><h2>My lessons</h2><p>${n == all ? "You learned the whole book. Bravo!" : `Learned: ${n} of ${all}. Win a kingdom to learn its lessons.`}</p></div><button class="gb" id="bd">Close</button></div>${shown()
    .map(
      ([f, d]) =>
        `<h3>${d.n}</h3><div class="bg2">${d.k.map((t, k) => `<button data-b="${f}${k}" ${isOpen(k, f) ? "" : "disabled"} class="${P[f].won.has(k) ? "w" : ""}"><img src="${pic(f, k)}" alt=""><span><b>${t}</b>${!isOpen(k, f) ? "🔒 Full version" : P[f].won.has(k) ? "⭐ Learned" : ""}</span></button>`).join("")}</div>`,
    )
    .join("")}<p class="cu">This prototype covers a part of each programme.</p></div>`;
  o.hidden = false;
  o.scrollTop = 0;
  $("bd").onclick = () => {
    o.hidden = true;
    $("bk").focus();
  };
  $("bd").focus({ preventScroll: true });
  o.querySelectorAll("[data-b]").forEach(
    (b) =>
      (b.onclick = () => {
        const f = b.dataset.b.replace(/\d+/, ""),
          k = +b.dataset.b.replace(/\D+/, ""),
          // reads the pages of a kingdom without leaving the map
          read = (make) => {
            const here = [F, K];
            [F, K] = [f, k];
            const out = make();
            [F, K] = here;
            return out;
          },
          show = (html, label, before) => {
            o.innerHTML = `<div class="pp fi" role="dialog" aria-label="Lesson">${html}<div class="ft"><button class="gb" id="bb2">${label}</button><button class="go" id="bg3">Go to this kingdom</button></div></div>`;
            o.scrollTop = 0;
            $("bb2").onclick = before;
            $("bg3").onclick = () => {
              o.hidden = true;
              [F, K] = [f, k];
              go(1);
            };
          },
          one = (n) => {
            const [html, several] = read(() => [lessonTitle(n) + page(n), many()]);
            show(html, several ? "Back to the lessons" : "All my lessons", several ? list : book);
            onFamilies(() => one(n));
          },
          list = () => {
            const [title, all] = read(() => [KN(), lessonsOf(kind())]);
            show(
              `<h2 class="bt2">${title}</h2><div class="le ll${all.length > 8 ? " many" : ""}">${all.map((l, n) => `${l.part ? `<h3>${l.part}</h3>` : ""}<button data-bl="${n}"><i>${n + 1}</i><span><b>${l.n}</b><small>${l.d}</small></span></button>`).join("")}</div>`,
              "All my lessons",
              book,
            );
            o.querySelectorAll("[data-bl]").forEach((x) => (x.onclick = () => one(+x.dataset.bl)));
          };
        read(many) ? list() : one(0);
      }),
  );
}
$("bk").onclick = book;
function fiche() {
  const o = $("ov2"),
    n = lessonNow();
  o.innerHTML = `<div class="pp fi one" role="dialog" aria-label="Lesson">${lessonTitle(n)}${page(n)}<div class="ft"><button class="go" id="bd">Back</button></div></div>`;
  o.hidden = false;
  o.scrollTop = 0;
  onFamilies(fiche);
  $("bd").onclick = () => (o.hidden = true);
}
const ql = (a) => {
    a = a.map((x) => `“${x}”`);
    return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0];
  },
  lines = (t) =>
    t
      .split(/(?<=[.!?]”?) (?=[A-ZÀ-Ý“])/)
      .map((x) => `<p>${x}</p>`)
      .join("");
const key = (q) => [q.k, q.s, q.x, q.c, q.g, q.g === undefined ? "" : q.rd || q.a, q.b && q.a].map((x) => x || "").join("|");
// a missed question comes back at the end, and its skill waits in "Fix my mistakes" until it is learned
function next() {
  const q = Q[qi],
    train = MD.t == "train";
  if (miss) {
    if (!q.fresh) mistakes().set(key(q), { ...q, said });
    if (!train) Q.push({ ...like(q), again: 1 });
  } else {
    good++;
    if (!q.again) first++;
  }
  save();
  qi++;
  played += Math.min(Date.now() - t0, 180000);
  t0 = Date.now();
  const f = () => {
    if (train) return trainNext();
    if (good < NQ) return ask();
    ding([523, 659, 784, 1047]);
    gameWon(MD.ln, MD.game, MD.level);
  };
  every && played >= every * 6e4 ? rest2(1, f) : f();
}
function ask() {
  hush();
  const q = Q[qi];
  miss = done = 0;
  said = "";
  scene();
  $("s2").scrollTop = 0;
  prev.now = null;
  if (!qi) hist = [];
  q.make && !q.made ? makeq(q) : q.grid ? gridq(q) : q.s ? tapq(q) : q.b ? buildq(q) : q.x ? choice(q) : writeq(q);
  if (q.say) rd(q.rd);
}
let row = 0;
function right(t) {
  done = 1;
  const q0 = Q[qi];
  S().ok.add(key(q0));
  addPoints();
  if (q0.vb) S().kn.add(wordKey(q0.vb));
  if (q0.s && q0.why) t += " " + q0.why;
  confetti(++row % 3 ? 24 : 44);
  mark(Q[qi], 1);
  ding([523, 659, 784]);
  $("ms").className = "yes";
  $("ms").innerHTML = `<p><b>${one(CHR)}</b></p>${lines(t)}`;
  $("ck").innerHTML = "Next" + " →";
  $("ck").disabled = false;
  cheer();
  save0();
}
// the fairy explains in writing, she never speaks
let nt = 0,
  said = ""; // what the child answered, for the next exercises
const NEXT = [
  "You’ll get it next time!",
  "We will practice this again.",
  "Next time, you’ll know!",
  "Read the rule again, then try once more.",
];
function wrongAnswer(l, w) {
  row = 0;
  ding([220, 196]);
  miss = done = 1;
  mark(Q[qi], 0);
  $("ms").className = "fa";
  $("ms").innerHTML =
    `<i aria-hidden="true">🧚‍♀️</i><div><b>${l}</b>${lines(w)}<p class="nt">${NEXT[nt++ % NEXT.length]}</p></div>`;
  $("ck").innerHTML = "Next" + " →";
  $("ck").disabled = false;
  save0();
}
const save0 = () => {
  const I = $("wi");
  if (I) I.setAttribute("value", I.value);
  hist.push($("pp").innerHTML);
  $("ck").focus({ preventScroll: true });
  $("ck").scrollIntoView({ block: "nearest" });
};
// touch or choose one answer. q.bare: the answers are whole sentences, nothing is written above them
// Coding: the program runs after the answer
const runHere = () => typeof runProgram == "function" && runProgram();
function choice(q) {
  const list = q.o
    .map(
      (o, i) =>
        `<button data-o="${i}"${q.oh ? ' class="bko"' : q.code ? ' class="cdb"' : ""}>${q.oh ? q.oh[i] : esc(o)}</button>`,
    )
    .join("");
  card(
    q.ask,
    `${q.bare ? "" : `<p class="wc">${q.x}</p>`}<div class="vn ${q.tc ? "nc tc" : "n" + q.o.length}${q.o.some((t) => t.length > 6) ? " long" : ""}">${list}</div>`,
    q.rd || q.x,
  );
  const answers = [...document.querySelectorAll(".vn button")];
  let picked = null;
  answers.forEach(
    (b) =>
      (b.onclick = () => {
        if (done) return;
        if (picked) picked.className = "";
        picked = b;
        b.className = "se";
        $("ck").disabled = false;
      }),
  );
  chk = () => {
    said = q.o[picked.dataset.o];
    const ok = said == q.a;
    picked.className = "no";
    answers.find((b) => q.o[b.dataset.o] == q.a).className = "ok";
    runHere();
    if (ok) return right(esc(q.l));
    if (q.code || q.oh) return wrongAnswer(esc(q.l), q.why);
    // “Which word is the noun?”: the fairy says what the chosen word is, in this sentence
    const here = /^(choosing|writing) the (noun|verb|adjective|adverb)/.test(q.k)
      ? inThisSentence(q.x.split("<br>")[0], [said]) + " "
      : "";
    wrongAnswer(
      `The answer is “${esc(q.a)}”.`,
      q.why
        ? esc(q.l).replace(/([^.!?”])$/, "$1.") + " " + here + q.why
        : q.l.replace(/^[^:]*: ?/, "").replace(/^./, (x) => x.toUpperCase()),
    );
  };
}
// touch every noun, every verb… of the sentence, or every word that needs a capital letter (q.cp)
const KIND_RULE = {
  noun: "A noun names a person, an animal, a place, a thing or an idea.",
  verb: "A verb is an action or a state: something you do or are.",
  adjective: "An adjective describes a noun: it tells what it is like.",
  adverb: "An adverb tells how, when, where or how often.",
};
function tapq(q) {
  const type = q.w || kind(),
    NAME = type.toUpperCase(),
    words = q.s.split(" "),
    picked = new Set(),
    meaning = (i) => q.t && NT[q.t[q.v.indexOf(i)]],
    names = (list) => ql(list.map((i) => cl(words[i])));
  card(
    q.ask
      ? q.ask
      : q.cp
        ? "Tap all the words that need a CAPITAL letter, then press Check."
        : `Tap all the ${NAME}S in the sentence, then press Check.`,
    `<div class="ws">${words.map((w) => `<button aria-pressed="false">${w}</button>`).join("")}</div><p class="se0" id="sn0">0 selected</p>`,
    q.s,
  );
  const buttons = [...document.querySelectorAll(".ws button")];
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (done) return;
        picked.has(i) ? picked.delete(i) : picked.add(i);
        b.className = picked.has(i) ? "se" : "";
        b.setAttribute("aria-pressed", picked.has(i));
        $("sn0").textContent = picked.size + " selected";
        $("ck").disabled = !picked.size;
      }),
  );
  chk = () => {
    const missed = q.v.filter((i) => !picked.has(i)),
      extra = [...picked].filter((i) => !q.v.includes(i));
    buttons.forEach((b, i) => (b.className = q.v.includes(i) ? (picked.has(i) ? "ok" : "ms") : picked.has(i) ? "no" : "of"));
    if (q.fr) return !missed.length && !extra.length ? right(q.l) : wrongAnswer(q.l, q.why);
    if (!missed.length && !extra.length) {
      const found = q.v.map(
        (i) => cl(words[i]) + (meaning(i) ? ` (${meaning(i)[0]} ${meaning(i)[1].replace(/^an? /, "")})` : ""),
      );
      return right(q.cp ? q.fix : `${cap(type)}${q.v.length > 1 ? "s" : ""}: ${found.join(", ")}.`);
    }
    if (q.cp) {
      const need = missed.length ? `${names(missed)} need${missed.length > 1 ? "" : "s"} a capital letter.` : "",
        no = extra.length ? ` ${names(extra)} do${extra.length > 1 ? "" : "es"}n’t need one.` : "";
      return wrongAnswer(q.fix, need + no);
    }
    const say = (list, not) =>
      list.length
        ? [`${names(list)} ${list.length > 1 ? `are ${not}${NAME}S` : `is ${not}${/^[AEIOU]/.test(NAME) ? "an" : "a"} ${NAME}`}`]
        : [];
    wrongAnswer(
      [...say(missed, ""), ...say(extra.slice(0, 2), "not ")].join(", and ") + ".",
      inThisSentence(
        q.s,
        extra.slice(0, 2).map((i) => cl(words[i])),
      ) +
        " " +
        (missed.length && meaning(missed[0])
          ? missed.map((i) => `“${cl(words[i])}” is ${meaning(i)[1]}`).join(", ") + "."
          : q.why || KIND_RULE[type] || KIND_RULE.noun),
    );
  };
}
// write the answer
function writeq(q) {
  const [before, after] = q.g.split("___"),
    sum = q.col
      ? `<pre class="col" aria-label="${q.col.a} ${q.col.op} ${q.col.b}">${String(q.col.a).padStart(5)}\n${q.col.op}${String(q.col.b).padStart(4)}</pre>`
      : "";
  card(
    q.ask,
    `${sum}${q.c ? `<p class="${q.c.length > 60 ? "wc st1" : "wc"}">${q.c}</p>` : ""}${q.g == "___" ? "" : `<p class="wg">${before}<u id="wu">?</u>${after}</p>`}<form class="wr" id="wr"><input id="wi" aria-label="Your answer" placeholder="${CUR == "fr" ? "Écris ici" : "Write here"}" autocomplete="off" autocapitalize="off" spellcheck="false" ${q.num ? 'inputmode="numeric"' : ""}></form>`,
    q.rd || q.c || q.g.replace("___", "…").replace(/\(.*/, ""),
  );
  const input = $("wi"),
    // spaces and the two kinds of apostrophe never count as a mistake
    tidy = (t) => t.replace(/’/g, "'").trim().replace(/\s+/g, " "),
    same = q.ex // every sign counts
      ? tidy
      : q.cs // capital letters count, the end mark doesn't
        ? (t) =>
            tidy(t)
              .replace(/[.!?]+$/, "")
              .trim()
        : q.num
          ? (t) => t.replace(/[\s,]/g, "")
          : (t) => tidy(cl(t.toLowerCase())),
    good = [q.a, ...(q.alt || [])].map(same);
  if (matchMedia("(min-width:821px)").matches) input.focus({ preventScroll: true });
  // level 1 gives the first letter
  if (MD.level == 1 && !q.num && !q.cs && !q.ex && q.a.length > 2) hint(`It starts with “${q.a.match(/^(to |will )?./)[0]}”.`);
  input.oninput = () => {
    if (!done) $("ck").disabled = !input.value.trim();
  };
  $("wr").onsubmit = (e) => {
    e.preventDefault();
    if (!$("ck").disabled) $("ck").click();
  };
  chk = () => {
    said = input.value.trim().slice(0, 40);
    const ok = good.includes(same(input.value)) || !!(q.has && new RegExp(q.has, "i").test(said) && !/\b(pas|ni)\b/i.test(said));
    input.value = q.a;
    input.className = "ok";
    input.readOnly = true;
    runHere();
    if (ok) return right(q.l);
    wrongAnswer(
      q.num ? `The answer is ${q.a}.` : q.cs ? q.l : `The answer is “${q.a}”.`,
      (q.num ? q.l + " " : "") + (q.why || ""),
    );
  };
}
// put the words in order: touch a word to add it, touch it again to take it back
function buildq(q) {
  const W = q.b,
    P0 = [];
  card(
    q.ask,
    `<div class="ln${q.steps ? " st" : ""}${q.code ? " cdl" : ""}" id="ln" aria-live="polite"></div><div class="ws${q.steps ? " st" : ""}${q.code ? " cdl" : ""}" id="wb">${W.map((w, i) => `<button data-w="${i}">${esc(w)}</button>`).join("")}</div>`,
    W.join(", "),
  );
  const end = q.a.slice(-1),
    dr = () => {
      $("ln").innerHTML = P0.length
        ? P0.map((i) => `<button data-r="${i}">${esc(W[i])}</button>`).join("") +
          (P0.length == W.length && !q.steps ? `<b>${end}</b>` : "")
        : `<span>${q.steps ? "Your answer" : "Your sentence"}</span>`;
      document.querySelectorAll("[data-w]").forEach((b) => (b.disabled = P0.includes(+b.dataset.w)));
      document.querySelectorAll("[data-r]").forEach(
        (b) =>
          (b.onclick = () => {
            if (done) return;
            P0.splice(P0.indexOf(+b.dataset.r), 1);
            dr();
          }),
      );
      if (!done) $("ck").disabled = P0.length < W.length;
    };
  document.querySelectorAll("[data-w]").forEach(
    (b) =>
      (b.onclick = () => {
        if (!done) {
          P0.push(+b.dataset.w);
          dr();
        }
      }),
  );
  dr();
  chk = () => {
    const t = P0.map((i) => W[i]).join(" ") + end;
    const ok = t == q.a || (q.alt || []).includes(t);
    $("ln").classList.add(ok ? "ok" : "no");
    if (ok) return right(q.steps ? q.l : t);
    wrongAnswer(q.l, q.why);
  };
}
// ---------- Balloon Pop: 45 seconds, only the right kind of word, one wrong bubble stops the game
let pop = null;
const KW = {
    noun: "a noun",
    verb: "a verb",
    adjective: "an adjective",
    adverb: "an adverb",
  },
  one = (a) => a[(Math.random() * a.length) | 0],
  CLS = ["noun", "verb", "adjective", "adverb"],
  rn = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  tbl = { t1: [2, 5, 10], t2: [3, 4, 6], t3: [7, 8, 9], final: [4, 6, 8] };
// what to pop in each kingdom: the title, a good balloon, a wrong one, and the reason
function PG() {
  const k = kind(),
    p = PX[k],
    c = CLS.includes(k) ? k : p && p.c;
  if (c)
    return {
      t: p ? p.t : `Pop the ${pl(c)}!`,
      u: pl(c),
      g: () => [one(POPW[c])],
      b: () => {
        const x = one(Object.keys(POPW).filter((x) => x != c && CLS.includes(x)));
        return [one(POPW[x]), `is ${KW[x]}, not ${KW[c]}.`];
      },
    };
  if (p) {
    const w =
      p.w ||
      {
        plural: "is not a correct plural.",
        pronoun: "is not a pronoun.",
        conjunction: "is not a conjunction.",
        punctuation: "is not a question word.",
        capital: "does not need a capital letter.",
      }[k];
    return { t: p.t, u: "right words", g: () => [one(p.g)], b: () => [one(p.b), w] };
  }
  const N = (t, g, b) => ({ t, u: "right numbers", g, b });
  if (tbl[k] || k == "groups") {
    const n = one(tbl[k] || [2, 3, 4, 5]);
    return N(
      `Pop the answers of the ${n} times table!`,
      () => [n * rn(1, 10)],
      () => {
        let x;
        do x = rn(2, n * 10);
        while (x % n == 0);
        return [x, `is not in the ${n} times table.`];
      },
    );
  }
  if (k == "compare") {
    const n = rn(3, 7) * 100 + 50;
    return N(
      `Pop the numbers bigger than ${n}!`,
      () => [rn(n + 1, n + 240)],
      () => [rn(n - 240, n - 1), `is smaller than ${n}.`],
    );
  }
  if (k == "round") {
    const n = rn(3, 8) * 10;
    return N(
      `Pop the numbers that round to ${n}!`,
      () => [rn(n - 5, n + 4)],
      () => {
        const x = Math.random() < 0.5 ? rn(n - 14, n - 6) : rn(n + 5, n + 14);
        return [x, `rounds to ${Math.floor(x / 10 + 0.5) * 10}, not ${n}.`];
      },
    );
  }
  if (k == "pv" || k == "expand") {
    const d = rn(2, 9);
    return N(
      `Pop the numbers with ${d} tens!`,
      () => [rn(1, 9) * 100 + d * 10 + rn(0, 9)],
      () => {
        let t;
        do t = rn(0, 9);
        while (t == d);
        const x = rn(1, 9) * 100 + t * 10 + (Math.random() < 0.5 ? d : rn(0, 9));
        return [x, `has ${t} ten${t == 1 ? "" : "s"}, not ${d}.`];
      },
    );
  }
  const n = k == "sub" ? rn(2, 6) * 10 : rn(5, 9) * 10;
  if (k == "sub")
    return N(
      `Pop the subtractions that make ${n}!`,
      () => {
        const a = rn(1, 30);
        return [`${n + a} − ${a}`];
      },
      () => {
        const a = rn(1, 30),
          e = one([-10, -1, 1, 10]);
        return [`${n + a + e} − ${a}`, `makes ${n + e}, not ${n}.`];
      },
    );
  return N(
    `Pop the additions that make ${n}!`,
    () => {
      const a = rn(5, n - 5);
      return [`${a} + ${n - a}`];
    },
    () => {
      const a = rn(5, n - 15),
        e = one([-10, -1, 1, 10]);
      return [`${a} + ${n - a + e}`, `makes ${n + e}, not ${n}.`];
    },
  );
}
let G0;
const BC = ["red", "blue", "green", "yellow", "purple", "pink"];
function stopPop() {
  if (pop) {
    pop.on = 0;
    cancelAnimationFrame(pop.raf);
    $("ar").replaceChildren();
    pop = null;
  }
}
function popStart(level) {
  go(5);
  G0 = popSet(kind(), LN);
  if (!G0 || G0.c) G0 = PG();
  G0.level = level;
  $("pg").hidden = true;
  $("pq").hidden = false;
  const lives = 4 - level;
  $("pq").innerHTML =
    `<h2>🎈 Balloon Pop<small>Level ${level}</small></h2><p class="ru">${G0.t}</p><p class="bs">Pop ${GOAL[level]} right balloons in 45 seconds.</p><p class="bs">${lives == 1 ? "One wrong balloon, and the game stops." : `After ${lives} wrong balloons, the game stops.`}</p><div class="ft"><button class="gb" id="px">Back</button><button class="go" id="pn">Play</button></div>`;
  $("px").onclick = popOut;
  $("pn").onclick = popRun;
}
function popOut() {
  go(2);
  levels();
}
function popRun() {
  stopPop();
  $("pq").hidden = true;
  $("pg").hidden = false;
  $("pt").textContent = G0.t;
  pop = { on: 1, sc: 0, lives: 4 - G0.level, time: 45, b: [], last: 0, sp: 0, ok: [] };
  hud();
  pop.raf = requestAnimationFrame(popTick);
}
const hud = () => {
  $("ps").textContent = `★ ${pop.sc} / ${GOAL[G0.level]}`;
  $("pc2").textContent = Math.ceil(pop.time) + " s";
};
function popTick(ts) {
  const p = pop;
  if (!p || !p.on) return;
  const dt = p.last ? Math.min(0.05, (ts - p.last) / 1000) : 0;
  p.last = ts;
  p.time -= dt;
  p.sp -= dt;
  if (p.time <= 0 || p.sc >= GOAL[G0.level]) return popEnd();
  if (p.sp <= 0) {
    popNew();
    p.sp = [0, 1.15, 0.95, 0.75][G0.level] + Math.random() * 0.45;
  }
  for (const o of p.b) {
    o.y -= o.v * dt;
    o.f += dt * 2;
    o.e.style.transform = `translate(${o.x + Math.sin(o.f) * 8}px,${o.y}px)`;
  }
  p.b = p.b.filter((o) => o.y > -270 || (o.e.remove(), 0));
  hud();
  p.raf = requestAnimationFrame(popTick);
}
function popNew() {
  const a = $("ar"),
    g = Math.random() < [0, 0.62, 0.55, 0.5][G0.level],
    r = g ? G0.g() : G0.b(),
    w = String(r[0]);
  if (pop.b.some((o) => o.w == w)) return;
  const z = Math.max(104, Math.min(150, w.length * 10 + 62)),
    h = z * 1.334,
    e = document.createElement("button"),
    c = one(BC.filter((c) => c != pop.c));
  pop.c = c;
  e.className = "bub " + c;
  e.innerHTML = `<img src="img/ball_${c}.webp" alt="" draggable="false"><span></span><svg viewBox="0 0 20 60" aria-hidden="true"><path d="M10 0C18 14 2 26 10 40S12 54 9 60"/></svg>`;
  e.querySelector("span").textContent = w;
  e.style.width = z + "px";
  e.style.height = h + "px";
  // the balloons never hide each other: a free place, and not faster than the ones above
  const W = Math.max(0, a.clientWidth - z - 24),
    H0 = a.clientHeight,
    above = (x) => pop.b.filter((o) => Math.abs(o.x + o.z / 2 - x - z / 2) < (o.z + z) / 2 + 6);
  let x,
    n = 0;
  do {
    if (n++ > 30) return;
    x = 12 + Math.random() * W;
  } while (above(x).some((o) => o.y + o.z * 1.334 > H0));
  const o = {
    e,
    w,
    k: r[1],
    g,
    x,
    z,
    y: H0,
    v: Math.min((46 + Math.random() * 26) * [0, 0.8, 1, 1.25][G0.level], ...above(x).map((o) => o.v)),
    f: Math.random() * 6,
  };
  e.style.transform = `translate(${o.x}px,${o.y}px)`;
  e.onpointerdown = e.onclick = () => popHit(o);
  a.append(e);
  pop.b.push(o);
}
function popHit(o) {
  const p = pop;
  if (!p || !p.on || o.d) return;
  o.d = 1;
  p.b = p.b.filter((x) => x != o);
  if (o.g) {
    p.sc++;
    p.ok.push(o.w);
    hud();
    o.e.classList.add("pp1");
    ding([700 + p.sc * 20, 1050 + p.sc * 20]);
    burst(o);
    setTimeout(() => o.e.remove(), 320);
  } else {
    o.e.classList.add("pp2");
    ding([220, 165]);
    if (--p.lives > 0) {
      $("pt").textContent = `“${o.w}” ${o.k}`;
      setTimeout(() => {
        o.e.remove();
        if (pop == p) $("pt").textContent = G0.t;
      }, 1700);
      return;
    }
    p.on = 0;
    cancelAnimationFrame(p.raf);
    setTimeout(() => {
      if (pop == p) popEnd(o);
    }, 900);
  }
}
// a real pop: the balloon swells, tears, and its pieces fall
function burst(o) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const C = { red: "#e5222e", blue: "#2b6bf0", green: "#2fae4a", yellow: "#f7b321", purple: "#8a36e0", pink: "#ef4fa0" }[
      o.e.classList[1]
    ],
    z = o.e.offsetWidth,
    a = $("ar");
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("i"),
      t = Math.random() * 6.28,
      r = z * (0.5 + Math.random() * 0.7);
    s.className = "bit";
    s.style.cssText = `left:${o.x + z / 2}px;top:${o.y + z * 0.5}px;width:${8 + Math.random() * 13}px;height:${7 + Math.random() * 9}px;background:${C}`;
    a.append(s);
    s.animate(
      [
        { transform: "translate(-50%,-50%)", opacity: 1 },
        {
          transform: `translate(${Math.cos(t) * r}px,${Math.sin(t) * r * 0.7}px) rotate(${Math.random() * 300}deg)`,
          opacity: 1,
          offset: 0.35,
        },
        {
          transform: `translate(${Math.cos(t) * r * 1.15}px,${Math.sin(t) * r * 0.7 + 130}px) rotate(${Math.random() * 700}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900, easing: "ease-out" },
    ).onfinish = () => s.remove();
  }
}
// o: the wrong balloon that ended the game
function popEnd(o) {
  const { sc, ok } = pop,
    level = G0.level,
    won = sc >= GOAL[level],
    good = uniq(ok);
  stopPop();
  $("pg").hidden = true;
  const q = $("pq");
  q.hidden = false;
  q.innerHTML = `<h2>🎈 Balloon Pop<small>Level ${level}</small></h2><p class="ru">${won ? "You did it!" : o ? "Game over!" : "Time’s up!"}</p><p class="bs">You popped ${sc} right ${sc == 1 ? "balloon" : "balloons"} of ${GOAL[level]}.</p>${o ? `<p class="bs xw">“${o.w}” ${o.k}</p>` : ""}${good.length ? `<p class="bs">Your right answers: ${good.join(", ")}.</p>` : ""}<div class="ft">${won ? '<span></span><button class="go" id="pn">Next</button>' : '<button class="gb" id="px">Back</button><button class="go" id="pn">Play again</button>'}</div>`;
  ding(won ? [523, 659, 784, 1047] : [330, 262]);
  if (won) {
    fireworks();
    $("pn").onclick = () => {
      go(2);
      gameWon(LN, "pop", level);
    };
    return;
  }
  $("px").onclick = popOut;
  $("pn").onclick = popRun;
}
$("pz2").onclick = popOut;
// one fixed scene for every exercise: the castle and the hero, who jumps for a good answer
function fit() {
  const s = $("s2"),
    p = $("pp");
  if (s.classList.contains("lx")) {
    p.style.cssText = "";
    return;
  }
  const T = 66,
    B = 12,
    W = s.clientWidth - 20,
    H = s.clientHeight - T - B;
  if (W < 50 || H < 50) return;
  const M = W > 760 ? 980 : W,
    lo = W > 760 ? 0.5 : 0.6;
  let z = 1;
  const rs = W > 760 && s.classList.contains("ex") && $("ms") && !$("ms").className ? 124 : 0;
  for (let i = 0; i < 7; i++) {
    p.style.setProperty("width", Math.min(M / Math.max(z, 0.8), W / z) + "px", "important");
    const h = p.offsetHeight + rs;
    if (h * z <= H + 0.5 && (i || h <= H)) break;
    z = Math.max(lo, Math.min(z * 0.985, H / h));
    if (z == lo) {
      p.style.setProperty("width", Math.min(M / 0.8, W / z) + "px", "important");
      break;
    }
  }
  const y = T + Math.max(0, (H - (p.offsetHeight + rs) * z) / 2);
  p.style.transform = `translate(-50%,${y}px) scale(${z})`;
  if (p.offsetHeight * z <= H + 1) s.scrollTop = 0;
}
function shrink(e, W, H, lo) {
  let z = 1;
  e.style.cssText = "";
  if (e.offsetHeight <= H) return 1;
  for (z = 0.98; z > lo; z -= 0.02) {
    e.style.width = W / z + "px";
    if (e.offsetHeight * z <= H) break;
  }
  e.style.width = W / z + "px";
  e.style.transform = `scale(${z})`;
  e.style.marginBottom = e.offsetHeight * (z - 1) + "px";
  return z;
}
// a short lesson takes the free space: bigger words, bigger drawings
function grow(e, W, H) {
  let z = 1.4;
  for (; z > 1; z -= 0.03) {
    e.style.width = W / z + "px";
    if (e.offsetHeight * z <= H && e.scrollWidth <= e.clientWidth + 1) break;
  }
  if (z <= 1) return (e.style.cssText = "");
  e.style.transform = `scale(${z})`;
  e.style.marginBottom = e.offsetHeight * (z - 1) + "px";
}
function fitl() {
  if (innerWidth < 821) return;
  const l = document.querySelector("#s2.on.lx .ls"),
    f = document.querySelector("#ov2:not([hidden]) .fi");
  if (l) {
    const c = getComputedStyle(l);
    shrink(
      l.querySelector(".le"),
      l.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight),
      l.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - 2,
      0.6,
    );
  }
  if (f) {
    const e = f.querySelector(".le"),
      o = $("ov2"),
      c = getComputedStyle(o);
    f.style.cssText = "width:min(1180px,96vw);max-width:none";
    e.style.cssText = "";
    const rest = f.offsetHeight - e.offsetHeight,
      H = o.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - rest - 4;
    if (e.offsetHeight < H * 0.97 && !e.classList.contains("ll")) grow(e, e.offsetWidth, H);
    else shrink(e, e.offsetWidth, H, 0.6);
  }
}
let fq = 0;
const refit = () => {
  cancelAnimationFrame(fq);
  fq = requestAnimationFrame(() => {
    fit();
    fitl();
  });
};
addEventListener("load", () => {
  new MutationObserver(() => {
    if (typeof inFrench == "function") inFrench($("pp"));
    fit();
    refit();
  }).observe($("pp"), { childList: true, subtree: true, characterData: true });
  new MutationObserver(refit).observe($("s2"), { attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(refit).observe($("s2"));
  new MutationObserver(() => {
    if (typeof inFrench == "function") inFrench($("ov2"));
    refit();
  }).observe($("ov2"), { childList: true, attributes: true });
  addEventListener("resize", () => {
    refit();
    sign();
    lessonSign();
  });
  document.fonts &&
    document.fonts.load("800 100px Sign").then(() => {
      gold();
      sign();
    });
  document.fonts && document.fonts.ready.then(refit);
});
function scene() {
  $("s2").classList.remove("lx");
  $("s2").classList.add("ex");
}
function cheer() {
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    document
      .querySelector(".qh img")
      ?.animate([{ transform: "none" }, { transform: "translateY(-26px)" }, { transform: "none" }], {
        duration: 420,
        easing: "ease-out",
      });
}
const GX = 4,
  GY = 3,
  CW = 1680 / GX,
  CH = 1050 / GY;
const tab = (a, b) => ((a * 7 + b * 13) % 2 ? 1 : -1);
function edge(x0, y0, x1, y1, s) {
  if (!s) return `L${x1} ${y1}`;
  const dx = x1 - x0,
    dy = y1 - y0,
    L = Math.hypot(dx, dy),
    nx = (dy / L) * s,
    ny = (-dx / L) * s,
    h = 62,
    w = 46 / L,
    P = (t, o) => `${(x0 + dx * t + nx * o).toFixed(1)} ${(y0 + dy * t + ny * o).toFixed(1)}`;
  return `L${P(0.5 - w * 0.6, 0)}C${P(0.5 - w * 0.2, h * 0.25)} ${P(0.5 - w * 1.5, h * 0.55)} ${P(0.5 - w * 0.95, h * 0.85)}C${P(0.5 - w * 0.6, h * 1.15)} ${P(0.5 + w * 0.6, h * 1.15)} ${P(0.5 + w * 0.95, h * 0.85)}C${P(0.5 + w * 1.5, h * 0.55)} ${P(0.5 + w * 0.2, h * 0.25)} ${P(0.5 + w * 0.6, 0)}L${x1} ${y1}`;
}
function shape(i) {
  const c = i % GX,
    r = (i / GX) | 0,
    x = c * CW,
    y = r * CH,
    X = x + CW,
    Y = y + CH;
  return (
    `M${x} ${y}` +
    edge(x, y, X, y, r ? -tab(c, r) : 0) +
    edge(X, y, X, Y, c < GX - 1 ? tab(c + 9, r + 4) : 0) +
    edge(X, Y, x, Y, r < GY - 1 ? tab(c, r + 1) : 0) +
    edge(x, Y, x, y, c ? -tab(c + 8, r + 4) : 0) +
    "Z"
  );
}

// the treasure: a sentence that helps, and the moment to say it
const TRS = {
  nova: ["The magic was never in my hand.\nIt was always in me.", "12 kingdoms won. Nobody did it for you."],
  luna: ["I did not know. I tried. Now I know.\nI can learn anything.", "12 kingdoms won. This power is yours for life."],
  moss: ["I missed. I tried again. I did it.\nI am stronger than I thought.", "12 kingdoms won. You never gave up."],
  ember: ["When I fall, I rise.\nAnd each time, my light grows.", "12 kingdoms won. Nobody can put out your light."],
};
const TRS_FR = {
  nova: ["La magie n’était pas dans ma main.\nElle était en moi.", "12 royaumes gagnés. Personne ne l’a fait à ta place."],
  luna: [
    "Je ne savais pas. J’ai essayé. Maintenant, je sais.\nJe peux tout apprendre.",
    "12 royaumes gagnés. Ce pouvoir est à toi pour la vie.",
  ],
  moss: [
    "J’ai raté. J’ai recommencé. J’ai réussi.\nJe suis plus fort que je ne le croyais.",
    "12 royaumes gagnés. Tu n’as jamais abandonné.",
  ],
  ember: [
    "Quand je tombe, je me relève.\nEt chaque fois, ma lumière grandit.",
    "12 royaumes gagnés. Personne ne peut éteindre ta lumière.",
  ],
};
function puzzle(nw) {
  const full = have.size == 12;
  let d = "",
    o = `<image href="img/room_${H}.jpg" width="1680" height="1050"/>`;
  for (let i = 0; i < 12; i++)
    if (!have.has(i))
      o += `<path d="${shape(i)}" fill="${T[H].d}" stroke="#ffd35a" stroke-width="4"/><text x="${((i % 4) + 0.5) * CW}" y="${(((i / 4) | 0) + 0.5) * CH + 38}" font-size="110" font-weight="900" fill="#ffd35a" text-anchor="middle" font-family="Nunito,sans-serif">?</text>`;
    else if (!full && i == nw)
      d = `<g class="nw"><clipPath id="cp"><path d="${shape(i)}"/></clipPath><image href="img/room_${H}.jpg" width="1680" height="1050" clip-path="url(#cp)"/><path d="${shape(i)}" fill="none" stroke="#fff" stroke-width="7"/></g>`;
  $("pz").innerHTML = o + d;
  $("rm").classList.remove("op");
  $("ch").hidden = !full;
}
let chT;
function rest() {
  $("bt").innerHTML = "";
  clearTimeout(chT);
  $("hi").textContent = "What is it?";
  const h = H,
    n = () => {
      if (h != H || !$("s3").classList.contains("on")) return;
      const l = [...Array(12).keys()].filter((i) => !have.has(i));
      if (!l.length) return;
      const i = l[(Math.random() * l.length) | 0];
      have.add(i);
      puzzle(i);
      ding([440 + have.size * 40]);
      if (have.size < 12) setTimeout(n, 480);
      else {
        $("hi").textContent = `You did it! You found the secret ${T[H].p}. Touch the chest.`;
        chT = setTimeout(() => {
          if (h == H && have.size == 12 && !$("ch").hidden && $("s3").classList.contains("on")) $("ch").click();
        }, 9000);
        ding([523, 659, 784, 1047, 1319]);
      }
    };
  setTimeout(n, 700);
}
$("ch").onclick = () => {
  clearTimeout(chT);
  {
    const t = (CUR == "fr" ? TRS_FR : TRS)[H];
    $("se").innerHTML = t[0].replace("\n", "<br>") + `<small>${t[1]}</small>`;
  }
  $("rm").classList.add("op");
  $("ch").hidden = true;
  $("hi").textContent = "";
  ding([392, 523, 659, 784, 1047]);
  $("kp").focus({ preventScroll: true });
};
$("kp").onclick = () => {
  $("rm").classList.remove("op");
  $("ch").hidden = false;
  $("hi").textContent = "The sentence is in your bag. It comes back when a question is hard.";
  $("bt").innerHTML = '<button class="go" id="ag">' + "Play with another hero" + "</button>";
  $("ag").onclick = () => {
    P = { ...fresh(), name: P.name };
    save();
    who();
    go(0);
  };
};
const PA = {
    nova: {
      candles: [
        [0.352, 0.3195],
        [0.6517, 0.3074],
        [0.2486, 0.2556],
        [0.7514, 0.2556],
        [0.3117, 0.8234],
        [0.3092, 0.8257],
        [0.3137, 0.8366],
        [0.3261, 0.8824],
        [0.347, 0.8965],
        [0.3762, 0.8885],
        [0.4127, 0.91],
        [0.5872, 0.8743],
        [0.6238, 0.8867],
        [0.653, 0.8685],
        [0.6739, 0.8676],
        [0.6863, 0.8597],
        [0.6908, 0.8133],
        [0.6883, 0.8014],
      ],
      eyes: [],
    },
    luna: {
      candles: [
        [0.0573, 0.74],
        [0.0496, 0.6798],
        [0.6573, 0.6755],
        [0.6439, 0.6852],
        [0.3506, 0.6671],
        [0.3389, 0.6778],
        [0.9436, 0.7498],
        [0.9244, 0.7657],
        [0.9434, 0.6726],
        [0.3156, 0.8175],
        [0.3132, 0.8394],
        [0.3168, 0.8447],
        [0.3273, 0.8597],
        [0.345, 0.8582],
        [0.37, 0.8692],
        [0.4015, 0.9166],
        [0.5985, 0.911],
        [0.6301, 0.9004],
        [0.655, 0.8599],
        [0.6727, 0.8561],
        [0.6831, 0.8254],
        [0.6869, 0.8411],
        [0.6844, 0.8202],
        [0.0642, 0.3029],
        [0.1186, 0.3048],
        [0.1731, 0.3056],
        [0.2821, 0.303],
        [0.3365, 0.3098],
        [0.391, 0.3015],
        [0.4455, 0.3043],
        [0.5545, 0.3041],
        [0.609, 0.3073],
        [0.6634, 0.3069],
        [0.7179, 0.3025],
        [0.7724, 0.3092],
        [0.8269, 0.3055],
        [0.8814, 0.3047],
        [0.9359, 0.3075],
        [0.3692, 0.4753],
        [0.2682, 0.4674],
        [0.1622, 0.478],
        [0.0629, 0.4674],
        [0.6308, 0.4753],
        [0.7318, 0.4674],
        [0.8378, 0.478],
        [0.9371, 0.4674],
      ],
      eyes: [
        [0.1744, 0.3516],
        [0.2074, 0.353],
      ],
    },
    moss: {
      candles: [
        [0.5668, 0.6485],
        [0.5568, 0.6407],
        [0.5351, 0.6388],
        [0.4764, 0.6349],
        [0.4649, 0.6381],
        [0.5351, 0.5766],
        [0.4881, 0.5812],
        [0.4764, 0.5777],
        [0.4538, 0.5822],
        [0.5532, 0.5113],
        [0.5433, 0.5209],
        [0.5221, 0.5163],
        [0.5111, 0.5193],
        [0.5, 0.5161],
        [0.2536, 0.2559],
        [0.7513, 0.2862],
        [0.3451, 0.146],
        [0.6649, 0.13],
        [0.1063, 0.4369],
        [0.9133, 0.4815],
        [0.3583, 0.8408],
        [0.3477, 0.8202],
        [0.6471, 0.847],
        [0.6575, 0.8353],
        [0.4057, 0.8708],
        [0.6006, 0.8648],
        [0.3734, 0.8647],
        [0.6323, 0.8647],
      ],
      eyes: [],
    },
    ember: {
      candles: [
        [0.2689, 0.6814],
        [0.7311, 0.6814],
        [0.2962, 0.84],
        [0.3129, 0.8708],
        [0.6929, 0.8535],
        [0.7095, 0.8608],
        [0.3513, 0.8835],
        [0.655, 0.9089],
        [0.423, 0.9019],
        [0.5834, 0.9133],
        [0.2821, 0.8341],
        [0.7251, 0.8307],
      ],
      eyes: [],
    },
  },
  fx = $("fx"),
  fc = fx.getContext("2d"),
  rnd = Math.random,
  pet = [...Array(34)].map(() => [rnd() * 1680, rnd() * 1050, rnd() * 6, 0.35 + rnd() * 0.7, 4 + rnd() * 5]),
  tw = [...Array(46)].map(() => [rnd() * 1680, rnd() * 250, rnd() * 6, 1 + rnd() * 2]);
function fr(t) {
  requestAnimationFrame(fr);
  if (!have || !$("s3").classList.contains("on")) return;
  fc.clearRect(0, 0, 1680, 1050);
  if (have.size < 12) return;
  t /= 1000;
  const PT = PA[H];
  fc.globalCompositeOperation = "lighter";
  PT.candles.forEach((p, i) => {
    const a = 0.2 + 0.09 * Math.sin(t * 7 + i * 2.1) + 0.07 * Math.sin(t * 13.3 + i * 5),
      x = p[0] * 1680,
      y = p[1] * 1050,
      R = 30 + 4 * Math.sin(t * 9 + i),
      g = fc.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, `rgba(255,190,90,${a})`);
    g.addColorStop(1, "rgba(255,150,60,0)");
    fc.fillStyle = g;
    fc.fillRect(x - R, y - R, 2 * R, 2 * R);
  });
  tw.forEach((s) => {
    const a = Math.max(0, Math.sin(t * 1.6 + s[2] * 3)) ** 6;
    fc.fillStyle = `rgba(255,245,220,${a})`;
    fc.beginPath();
    const q = s[3] * (1 + a * 2.4);
    fc.moveTo(s[0] - q * 2, s[1]);
    fc.quadraticCurveTo(s[0], s[1], s[0], s[1] - q * 2);
    fc.quadraticCurveTo(s[0], s[1], s[0] + q * 2, s[1]);
    fc.quadraticCurveTo(s[0], s[1], s[0], s[1] + q * 2);
    fc.quadraticCurveTo(s[0], s[1], s[0] - q * 2, s[1]);
    fc.fill();
  });
  fc.globalCompositeOperation = "source-over";
  pet.forEach((p) => {
    const y = ((p[1] + t * 34 * p[3]) % 1090) - 20,
      x = p[0] + 34 * Math.sin(t * 0.8 * p[3] + p[2]);
    fc.save();
    fc.translate(x, y);
    fc.rotate(t * p[3] + p[2]);
    fc.scale(1, 0.45 + 0.4 * Math.sin(t * 1.7 + p[2]));
    fc.fillStyle = {
      nova: "rgba(200,232,255,.9)",
      luna: "rgba(255,196,238,.9)",
      moss: "rgba(255,226,140,.85)",
      ember: "rgba(255,150,60,.9)",
    }[H];
    fc.beginPath();
    fc.ellipse(0, 0, p[4], p[4] * 0.6, 0, 0, 7);
    fc.fill();
    fc.restore();
  });
  const b = t % 4.6;
  if (b < 0.17)
    PT.eyes.forEach((e) => {
      fc.fillStyle = "#a58ccf";
      fc.beginPath();
      fc.ellipse(e[0] * 1680, e[1] * 1050, 23, 23, 0, 0, 7);
      fc.fill();
      fc.strokeStyle = "#33215e";
      fc.lineWidth = 3;
      fc.beginPath();
      fc.arc(e[0] * 1680, e[1] * 1050 - 6, 23 * 0.8, 0.5, 2.64);
      fc.stroke();
    });
}
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(fr);
