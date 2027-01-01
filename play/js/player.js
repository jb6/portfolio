// The name of the child and the score, on every page.
// 10 points for each right answer, and a star for each level won. All stays on this device.
const points = () => P.pts ?? 10 * Object.keys(FD).reduce((a, f) => a + P[f].ok.size, 0);
const starsIn = (f) => Object.values(P[f].ld).reduce((a, d) => a + Object.values(d).reduce((x, y) => x + y, 0), 0);
const stars = () => Object.keys(FD).reduce((a, f) => a + starsIn(f), 0);
const inFr = () => CUR == "fr";
const say2 = (en, fr) => (inFr() ? fr : en);

document.querySelectorAll(".top").forEach((t) => {
  const b = document.createElement("button");
  b.className = "who";
  const gap = t.querySelector("i");
  gap ? gap.before(b) : t.querySelector(".ex2").before(b);
  b.onclick = myScore;
});
function who() {
  const html = `<img src="img/p_${H}.webp" alt=""><b>${esc(P.name || say2("My name", "Mon prénom"))}</b><span>⭐ ${stars()}</span><em>${points()} <small>points</small></em>`;
  document.querySelectorAll(".who").forEach((b) => {
    b.innerHTML = html;
    b.hidden = !chosen && !P.name;
    b.setAttribute(
      "aria-label",
      `${P.name || say2("My name", "Mon prénom")}: ${stars()} ${say2("stars", "étoiles")}, ${points()} points`,
    );
  });
}
const addPoints = () => {
  P.pts = points() + 10;
  who();
};
const tidyName = (t) => t.replace(/[<>&]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);

// on Home, the first time: the name. Afterwards, on the page of the score
const nameForm = (label) =>
  `<form class="nf" id="nf"><label for="ni">${label}</label><div><input id="ni" maxlength="16" autocomplete="off" value="${esc(P.name || "").replace(/"/g, "")}" placeholder="${say2("My first name", "Mon prénom")}"><button class="gb">${say2("Save", "Enregistrer")}</button></div></form>`;
const onName = (then) =>
  ($("nf").onsubmit = (e) => {
    e.preventDefault();
    P.name = tidyName($("ni").value);
    save();
    who();
    then();
  });
function homeName() {
  const box = $("hw");
  if (P.name) return (box.innerHTML = `<p>${say2("Hello", "Bonjour")} ${esc(P.name)}!</p>`.replace("!", inFr() ? " !" : "!"));
  box.innerHTML = nameForm(say2("What is your name?", "Comment t’appelles-tu ?"));
  onName(homeName);
}
// the name also counts when the child writes it and presses Play
const keepName = () => {
  if (!$("ni") || !tidyName($("ni").value)) return;
  P.name = tidyName($("ni").value);
  save();
};
function myScore() {
  const o = $("ov2");
  o.innerHTML = `<div class="pp sc2" role="dialog" aria-label="${say2("My score", "Mon score")}"><h2>${say2("My score", "Mon score")}</h2><div class="sb"><p><b>⭐ ${stars()}</b>${say2("stars", "étoiles")}</p><p><b>${points()}</b>points</p><p><b>🏆 ${shown().reduce((a, [f]) => a + P[f].won.size, 0)}</b>${say2("kingdoms won", "royaumes gagnés")}</p></div>${shown()
    .map(
      ([f, d]) => `<p class="sl2"><b>${d.n}</b><span>⭐ ${starsIn(f)}</span><span>🏆 ${P[f].won.size} / ${openIn(f)}</span></p>`,
    )
    .join(
      "",
    )}<p class="bs">${say2("A star: one level won.", "Une étoile : un niveau gagné.")}<br>${say2("A right answer: 10 points.", "Une bonne réponse : 10 points.")}</p>${nameForm(say2("My name", "Mon prénom"))}<div class="ft"><span></span><button class="go" id="bd">${say2("Close", "Fermer")}</button></div></div>`;
  o.hidden = false;
  o.scrollTop = 0;
  $("bd").onclick = () => (o.hidden = true);
  onName(() => {
    o.hidden = true;
    if ($("s6").classList.contains("on")) homeName();
  });
}
