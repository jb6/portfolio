// The pages of a kingdom: the list of its lessons, then one lesson with its rule and its games.

// one sentence on each line
const sen = (t) =>
    t
      .split(/\||(?<=[.!?]) (?=[A-Z])/)
      .map(esc)
      .join("<br>"),
  // words in capital letters are in color
  cpw = (t) => sen(t).replace(/(^|[^A-ZÀ-ÞŒ])([A-ZÀ-ÞŒ]{3,})(?![a-zà-ÿœ])/g, "$1<b>$2</b>"),
  em2 = (t) => t.replace(/\*([^*]+)\*/g, "<mark>$1</mark>");

const cap = (t) => t[0].toUpperCase() + t.slice(1);
// a kingdom without its own list has one lesson
const lessonsOf = (k) => LX[k] || [{ n: cap(FD[F].k[FD[F].id.indexOf(k)].toLowerCase()), one: 1 }];
const many = () => lessonsOf(kind()).length > 1;
// the lesson of the open page, or of the question on the screen
const lessonNow = () => LN ?? ($("s2").classList.contains("on") && $("ck") && Q[qi] ? Q[qi].ln : null) ?? 0;
const mistakes = () => S().mk[K];

// ---------- what the child has done
const doneOf = (n) => S().ld[K + "." + lessonId(kind(), n)] || {}; // the level won in each game
const gamesOf = (n) => GAMES.filter(([g]) => BANK[kind()][n][g]);
const familyOf = (n) => lessonsOf(kind())[n].fam;
const wordKey = (w) => K + " " + w;
const known = (fam, i) => fam.f[i][1].filter((w) => S().kn.has(wordKey(w[0]))).length;
const knownAll = (fam) => fam.f.reduce((a, x, i) => a + known(fam, i), 0);
const wordsIn = (fam) => fam.f.reduce((a, x) => a + x[1].length, 0);
// a lesson is won when every game is won once. In a kingdom with one lesson, the three levels are needed
const lessonWon = (n) => {
  const need = many() ? 1 : 3,
    fam = familyOf(n);
  return gamesOf(n).every(([g]) => (doneOf(n)[g] || 0) >= need) && (!fam || knownAll(fam) >= wordsIn(fam));
};

// ---------- the text of a lesson
const WHO = ["I", "you", "he, she, it", "we", "they"];
const twoTables = (head, rows) => {
  const h = Math.ceil(rows.length / 2),
    one = (a) =>
      a.length
        ? `<table class="ir"><tr><th>${head[0]}</th><th>${head[1]}</th></tr>${a.map((x) => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table>`
        : "";
  return `<div class="ir2">${one(rows.slice(0, h))}${one(rows.slice(h))}</div>`;
};
// the six persons of a French verb, in one column
const sixPersons = (t) =>
  `<div class="cj4 c6 n${t.length}">${t
    .map(([v, f]) => `<table><tr><th>${v}</th></tr>${f.map((x) => `<tr><td>${em2(x)}</td></tr>`).join("")}</table>`)
    .join("")}</div>`;
const verbTables = (t) =>
  `<div class="cj4">${t
    .map(
      ([v, f]) =>
        `<table><tr><th colspan="2">${v}</th></tr>${f.map((x, i) => `<tr><td>${WHO[i]}</td><td><mark>${x}</mark></td></tr>`).join("")}</table>`,
    )
    .join("")}</div>`;
// irregular words, one family at a time
const families = (fam) => {
  if (FM >= fam.f.length) FM = 0;
  const [title, words] = fam.f[FM];
  return `<div class="fam" role="group" aria-label="Families of ${fam.u}">${fam.f
    .map(
      (x, i) =>
        `<button data-fm="${i}" aria-pressed="${i == FM}" aria-label="Family ${i + 1}: ${x[0]}">${known(fam, i) == x[1].length ? "⭐" : i + 1}</button>`,
    )
    .join("")}<span>${knownAll(fam)} of ${wordsIn(fam)} ${fam.u} known</span></div><h3>Family ${FM + 1}: ${title}</h3>${twoTables(
    fam.h,
    words.map((w) => [fam.p[0] + w[0] + (S().kn.has(wordKey(w[0])) ? " ⭐" : ""), fam.p[1] + w[1]]),
  )}`;
};
const onFamilies = (again) =>
  document.querySelectorAll("[data-fm]").forEach(
    (b) =>
      (b.onclick = () => {
        FM = +b.dataset.fm;
        again();
      }),
  );
const examples = (x, code) =>
  x[0][0][0] == "~"
    ? programPage(x[0])
    : `<h3>Examples</h3><ul>${x
        .map(
          (e) =>
            `<li><i aria-hidden="true">${e[0]}</i><div><small>${e[1]}</small>${code ? `<span class="cde">${esc(e[2]).replace(/§/g, "\n")}</span>` : `<p>${(kind() == "frmfra" ? fraction : (t) => t)(em2(esc(e[2])))}</p>`}</div></li>`,
        )
        .join("")}</ul>`;
// a lesson with a program: the child can run it on the page
const programPage = ([view, label, src]) => {
  const t = src.replace(/§/g, "\n");
  return `<h3>${label}</h3><div class="pgp">${view == "~py" ? toBlocks(t) : ""}${stage(t, view.slice(1), TRACE[t] ? t : t + "\n> Mia")}</div><button class="gb" id="rp">▶ Run</button>`;
};
const box = (title, html) => `<div class="tp"><b>${title}</b><p>${html}</p></div>`;

function page(n) {
  const k = kind(),
    l = lessonsOf(k)[n],
    rule = (r) => `<h3>The rule</h3><p class="rl">${cpw(r)}</p>`;
  if (!l.one) {
    const body = l.t6
      ? sixPersons(l.t6)
      : l.t
        ? verbTables(l.t)
        : l.fam
          ? families(l.fam)
          : l.tb
            ? twoTables(l.tb.h, l.tb.r)
            : examples(l.x, l.n == "C++");
    return `<div class="le">${rule(l.r)}${body}${l.w ? box(l.wt || "Watch out", em2(sen(l.w))) : ""}</div>`;
  }
  if (F == "math" && MV[k])
    return `<div class="le mv">${rule(MV[k].r)}${em2(MV[k].h())}${box("Watch out", em2(sen(MV[k].w)))}</div>`;
  const s = LESSON[k],
    pairs = s.p ? `<div class="pr2">${s.p.map((p) => `<span>${p[0]} → <mark>${p[1]}</mark></span>`).join("")}</div>` : "";
  return `<div class="le">${rule(s.r)}${examples(s.x)}${box("Watch out", sen(s.w) + pairs)}</div>`;
}
const lessonTitle = (n, more = "") => `<h2 class="lt">${many() ? `<i>${n + 1}</i>` : ""}${lessonsOf(kind())[n].n}${more}</h2>`;

// ---------- the two pages
const scenePicture = () => `img/v_${PIC[F][K]}${F == "en" && !K ? "_" + H : ""}.jpg`;
function frame(title, body, foot) {
  $("s2").classList.remove("ex");
  $("s2").classList.add("lx");
  $("pp").innerHTML =
    `<div class="l2"><div class="lp" style="--tall:url(../${scenePicture()});--wide:url(../${pic(F, K, 1)})"><b class="wsg">${KN()}</b><img src="img/h_${H}.webp" alt=""></div><div class="rc">${title}<div class="ls" tabindex="0" role="region" aria-label="Lesson">${body}</div><div class="rf">${foot}</div></div></div>`;
  $("s2").scrollTop = 0;
  pictureFirst(document.querySelector(".lp"), [scenePicture(), pic(F, K, 1), "img/sign.webp"]);
  lessonSign();
}
const fixButton = () => {
  const list = toPractice(),
    check = list.length && list.every((s) => s.check);
  return `<button class="gb" id="xm" ${list.length ? "" : "disabled"}>${check ? "💡 Do I still remember?" : `🔧 Fix my mistakes${list.length ? ` (${list.length})` : ""}`}</button>`;
};
const onFix = () => ($("xm").onclick = practice);

function lessonList() {
  back(() => go(4));
  const all = lessonsOf(kind()),
    more = MORE[kind()] || [],
    next = all.findIndex((x, n) => !x.bonus && !lessonWon(n));
  frame(
    "",
    `<div class="le ll${all.length + more.length > 8 ? " many" : ""}">${all
      .map(
        (l, n) =>
          `${l.part ? `<h3>${l.part}</h3>` : ""}<button data-ln="${n}" class="${n == next ? "now" : ""}"><i>${lessonWon(n) ? "⭐" : n + 1}</i><span><b>${l.n}</b><small>${l.d}</small></span></button>`,
      )
      .join("")}${more
      .map(
        (l) =>
          `${l.part ? `<h3>${l.part}</h3>` : ""}<button disabled class="lk"><i>🔒</i><span><b>${l.n}</b><small>In the full version</small></span></button>`,
      )
      .join("")}</div>`,
    `<button class="go" id="nx">${next < 0 ? "Play again" : next ? "Lesson " + (next + 1) : "Let’s start!"}</button>${fixButton()}`,
  );
  const open = (n) => {
    LN = n;
    levels();
  };
  document.querySelectorAll("[data-ln]").forEach((b) => (b.onclick = () => open(+b.dataset.ln)));
  $("nx").onclick = () => open(Math.max(0, next));
  onFix();
}
function lesson() {
  back(() => {
    if (!many()) return go(4);
    LN = null;
    levels();
  });
  const fixHere = !many() || toPractice().length > 0,
    won = doneOf(LN),
    games = gamesOf(LN),
    next = games.reduce((a, [g], i) => ((won[g] || 0) < (won[games[a][0]] || 0) ? i : a), 0);
  frame(
    // the lists of lessons have this button: here, only when there is something to practice
    lessonTitle(LN, fixHere ? fixButton() : ""),
    page(LN),
    `<div class="x3">${games
      .map(([g, name, icon], i) => {
        const w = won[g] || 0;
        return `<button data-x="${g}" class="${i == next ? "now" : ""}" aria-label="${name}, ${w} of 3 levels won"><span><i aria-hidden="true">${icon}</i><b>${name}</b></span><em aria-hidden="true">${[1, 2, 3].map((l) => `<s class="${l <= w ? "w" : ""}">★</s>`).join("")}</em></button>`;
      })
      .join("")}</div>`,
  );
  if (fixHere) onFix();
  onFamilies(levels);
  if ($("rp")) $("rp").onclick = () => runProgram();
  document.querySelectorAll("[data-x]").forEach((b) => (b.onclick = () => play(b.dataset.x)));
}
function levels() {
  if (!many()) LN = 0;
  LN == null ? lessonList() : lesson();
}

// ---------- one game: its next level
const levelOf = (game) => Math.min((doneOf(LN)[game] || 0) + 1, 3);
function play(game) {
  const level = levelOf(game),
    f = familyOf(LN) ? FM : null;
  if (game == "pop") return popStart(level);
  const all = sh(pool(LN, game, level, f)),
    missed = all.filter((q) => mistakes().has(key(q))).slice(0, 5),
    fresh = all.filter((q) => !missed.includes(q) && !S().ok.has(key(q))),
    seen = all.filter((q) => !missed.includes(q) && !fresh.includes(q));
  // level 3 brings back questions of the lessons before
  const before =
    level == 3 && f == null && many() ? sh(Array.from({ length: LN }, (x, n) => pool(n, game, 3)).flat()).slice(0, 4) : [];
  const n = COUNT[level] - before.length;
  start(sh([...[...missed, ...fresh, ...seen].slice(0, f == null ? n : Math.max(n, 4)), ...before]), {
    t: "game",
    ln: LN,
    game,
    level,
    f,
  });
}
// a game is won: a star. The last lesson won frees the kingdom
function gameWon(ln, game, level) {
  const id = K + "." + lessonId(kind(), ln),
    d = (S().ld[id] = doneOf(ln));
  d[game] = Math.max(d[game] || 0, level);
  save();
  const fam = familyOf(ln);
  if (fam && known(fam, FM) == fam.f[FM][1].length) {
    const n = fam.f.findIndex((x, i) => known(fam, i) < x[1].length);
    if (n >= 0) FM = n;
  }
  if (S().over.has(id) || !lessonWon(ln)) return levels();
  S().over.add(id);
  save();
  fireworks();
  if (S().won.has(K) || !lessonsOf(kind()).every((x, n) => x.bonus || lessonWon(n))) {
    LN = null;
    return levels();
  }
  S().won.add(K);
  save();
  go(4);
  if (S().won.size > LAST_K() && !S().done) treasure();
}
function treasure() {
  S().done = 1;
  $("ml").textContent = `The ${FD[F].id.length} kingdoms are free. The secret appears!`;
  const h = H;
  setTimeout(() => {
    if (h != H || !$("s4").classList.contains("on")) return;
    have = new Set();
    go(3);
    puzzle();
    rest();
  }, 2600);
}
