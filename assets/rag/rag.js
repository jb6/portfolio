// Shows the real results of the search for the test questions of the project
(() => {
  const list = document.getElementById("qs"),
    out = document.getElementById("ra"),
    LANG = { en: "English", fr: "French", he: "Hebrew" },
    DOC = {
      "employee_handbook_en.md": ["Employee handbook", "en"],
      "politique_teletravail_fr.md": ["Remote work policy", "fr"],
      "security_policy_he.md": ["Security policy", "he"],
    },
    esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  function verdict(r) {
    if (!r.want)
      return ["ask", "The documents don’t contain the answer.", "The search always brings its closest passages. The next step must refuse to answer."];
    if (r.hits.some((h) => h.s == r.want && h.p > 0)) return ["ok", "Right document found", `${DOC[r.want][0]}, in ${LANG[DOC[r.want][1]]}`];
    return ["bad", "Missed", `The question is in ${LANG[r.lang]}, and the document is in ${LANG[DOC[r.want][1]]}: this search compares letters, not meaning.`];
  }
  function show(i) {
    const r = RESULTS[i],
      [kind, title, text] = verdict(r);
    list.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-pressed", n == i));
    out.innerHTML =
      `<h3 dir="auto">${esc(r.q)}</h3><div class="vd ${kind}"><b>${title}</b>${text}</div><h4>The passages found</h4>` +
      r.hits
        .map(
          (h, n) =>
            `<article class="${h.s == r.want ? "yes" : ""}"><p class="sr"><b>${n + 1}</b><span>${DOC[h.s][0]}, ${LANG[DOC[h.s][1]]}</span><em>score ${h.p.toFixed(2)}</em></p><p dir="auto"><strong>${esc(h.h)}</strong></p><p dir="auto">${esc(h.t.slice(0, 210))}${h.t.length > 210 ? "…" : ""}</p></article>`,
        )
        .join("");
  }
  for (const l of ["en", "fr", "he"]) {
    list.insertAdjacentHTML("beforeend", `<p>${LANG[l]}</p>`);
    RESULTS.forEach((r, i) => {
      if (r.lang != l) return;
      const b = document.createElement("button");
      b.type = "button";
      b.dir = "auto";
      b.textContent = r.q.replace(" ?", " ?");
      b.onclick = () => show(i);
      list.append(b);
    });
  }
  // the buttons are in the order of the languages: give each one its question
  const order = ["en", "fr", "he"].flatMap((l) => RESULTS.map((r, i) => [r, i]).filter(([r]) => r.lang == l).map(([, i]) => i)),
    sorted = order.map((i) => RESULTS[i]);
  RESULTS.splice(0, RESULTS.length, ...sorted);
  list.querySelectorAll("button").forEach((b, n) => (b.onclick = () => show(n)));
  show(0);
})();
