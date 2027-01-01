// the lessons of math: every idea is drawn
const MV = (() => {
  const H = "#2f62a8",
    T = "#2c8a45",
    O = "#d08a12",
    R = "#c23c38",
    sv = (w, h, b, l, s = 1, m = 0) =>
      `<svg viewBox="${-m} 0 ${w + 2 * m} ${h}" width="${(w + 2 * m) * s}" height="${h * s}" role="img" aria-label="${l || ""}">${b}</svg>`,
    cu = (x, y, u, c) =>
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="${u - 1}" height="${u - 1}" rx="${u * 0.16}" fill="${c}"/><rect x="${x + u * 0.2}" y="${y + u * 0.18}" width="${u * 0.42}" height="${u * 0.16}" rx="${u * 0.08}" fill="#fff" opacity=".45"/>`,
    bar = (x, y, u, c = T) => Array.from({ length: 10 }, (_, i) => cu(x, y + i * u, u, c)).join(""),
    sq = (x, y, u, c = H) => Array.from({ length: 10 }, (_, i) => bar(x + i * u, y, u, c)).join(""),
    // a number built with squares of 100, bars of 10 and cubes of 1
    blk = (h, t, o, u = 6, s = 1) => {
      let x = 0,
        b = "";
      for (let i = 0; i < h; i++) {
        b += sq(x, 0, u);
        x += u * 10 + 5;
      }
      if (h) x += 6;
      for (let i = 0; i < t; i++) {
        b += bar(x, 0, u);
        x += u + 4;
      }
      if (t) x += 8;
      const v = u * 1.5;
      for (let i = 0; i < o; i++) b += cu(x + (i % 2) * (v + 2), u * 10 - (v + 1) * (1 + (i >> 1)), v, O);
      if (o) x += 2 * v + 4;
      return sv(Math.max(x, 4), u * 10, b, `${h} hundreds, ${t} tens, ${o} ones`, s);
    },
    c = (k, t) => `<b class="v${k}">${t}</b>`,
    card = (p, t, d) => `<div class="mc"><div class="mvp">${p}</div><strong>${t}</strong><span>${d}</span></div>`,
    row = (p, t) => `<div class="mr"><div class="mvp">${p}</div><p>${t}</p></div>`,
    row1 = (p, t) => `<div class="mr w1"><div class="mvp">${p}</div><p>${t}</p></div>`,
    st = (n, t) => `<h4><i>${n}</i>${t}</h4>`,
    // a sum in columns; f: the column that we work on, k: the small number on top
    col = (a, b, s, r, f, k, x) => {
      const w = 26,
        n = 2,
        cx = (i) => 18 + i * w,
        g = (v, y, z = "") =>
          [...v].map((d, i) => (d == " " ? "" : `<text x="${cx(i + (n - v.length)) + 13}" y="${y}" ${z}>${d}</text>`)).join("");
      return sv(
        78,
        104,
        `<rect x="${cx(f)}" y="0" width="${w}" height="104" rx="7" fill="${f == 1 ? "#fdebc4" : "#d9f0dc"}"/>${k ? `<text x="${cx(0) + 13}" y="16" class="ca">${k}</text>` : ""}${x ? `<text x="${cx(1) + 13}" y="16" class="ca">${x}</text>` : ""}${g(a, 42, k && s == "−" ? 'class="d0"' : "")}${g(b, 68)}<text x="9" y="68">${s}</text><path d="M4 75H74" stroke="#1b2450" stroke-width="3"/>${g(r, 98, 'class="rs"')}`,
        `${a} ${s} ${b}`,
      );
    },
    dot = (n, m, f, u = 15) =>
      sv(
        m * u,
        n * u,
        Array.from(
          { length: n * m },
          (_, i) =>
            `<circle cx="${(i % m) * u + u / 2}" cy="${((i / m) | 0) * u + u / 2}" r="${u * 0.38}" fill="${f((i / m) | 0, i % m)}"/>`,
        ).join(""),
        `${n} rows of ${m}`,
      ),
    // a line of numbers with a jump
    nl = (a, b, p, m) => {
      const X = (v) => 16 + ((v - a) / (b - a)) * 268,
        s = (b - a) / 10,
        up = p >= m,
        q = up ? b : a,
        e = X(p),
        f = X(q);
      return sv(
        300,
        78,
        `<path d="M16 48H284" stroke="#1b2450" stroke-width="3" stroke-linecap="round"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${X(a + i * s)} ${i % 5 ? 42 : 36}V54" stroke="${i == 5 ? R : "#1b2450"}" stroke-width="${i % 5 ? 2 : 3}"/>`).join("")}<text x="${X(a)}" y="71" class="${up ? "" : "rs"}">${a}</text><text x="${X(m)}" y="71" class="sm">${m}</text><text x="${X(b)}" y="71" class="${up ? "rs" : ""}">${b}</text><path d="M${e} 40Q${(e + f) / 2} ${10} ${f + (up ? -5 : 5)} 32" fill="none" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/><path d="M${f} 38l${up ? "-13 -4 9 -9" : "13 -4 -9 -9"}z" fill="${R}"/><circle cx="${e}" cy="48" r="7" fill="${R}"/><text x="${e + (up ? -1 : 1)}" y="24" class="rs" text-anchor="middle">${p}</text>`,
        `${p} goes to ${q}`,
        1.05,
        14,
      );
    },
    ar = '<i class="ar">→</i>',
    ch = (...a) => `<span class="mh">${a.join(ar)}</span>`,
    big = (t) => `<b class="bn">${t}</b>`;
  return {
    pv: {
      r: "Big numbers are made of ONES, TENS and HUNDREDS.",
      h: () =>
        `<div class="m3">${card(sv(15, 60, cu(0, 44, 15, O), "one cube"), c("o", "1 ONE"), "One small cube.<br>It is worth 1.")}${card(bar(0, 0, 6) && sv(8, 60, bar(1, 0, 6), "a bar of ten cubes", 1), c("t", "1 TEN"), "10 cubes stuck in a bar.<br>It is worth 10.")}${card(sv(60, 60, sq(0, 0, 6), "a square of a hundred cubes"), c("h", "1 HUNDRED"), "10 bars stuck in a square.<br>It is worth 100.")}</div>${st("★", "Let’s build 345")}<div class="mr mb">${blk(3, 4, 5, 5.6)}</div><table class="mt"><tr><th class="vh">Hundreds</th><th class="vt">Tens</th><th class="vo">Ones</th></tr><tr class="dg"><td class="vh">3</td><td class="vt">4</td><td class="vo">5</td></tr><tr><td>3 squares: ${c("h", 300)}</td><td>4 bars: ${c("t", 40)}</td><td>5 cubes: ${c("o", 5)}</td></tr></table>`,
      w: "The same digit changes value when it moves.|In 3*4*5, the 4 is worth 40.|In *4*35, the 4 is worth 400.|In 3*0*5, the 0 says: there are no tens.",
    }
  };
})();
