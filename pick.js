// Lists in the colors of the site, on a computer. On a phone, the list of the phone is better: it stays.
(() => {
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const own = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value"); let n = 0;
  const make = (s) => {
    const id = "pick" + ++n, w = document.createElement("span"), b = document.createElement("button"), u = document.createElement("ul"); let on = -1, typed = "", timer;
    w.className = "pick"; b.type = "button"; u.id = id; u.hidden = true;
    b.setAttribute("role", "combobox"); b.setAttribute("aria-haspopup", "listbox"); b.setAttribute("aria-controls", id); u.setAttribute("role", "listbox");
    s.after(w); w.append(b, u); s.hidden = true; s.classList.add("pick-off");
    const label = s.closest("label") || document.querySelector(`label[for="${s.id}"]`), name = () => (label?.querySelector("span") || label)?.textContent.trim() || "";
    const move = (i) => { const L = u.children; if (!L.length) return; on = (i + L.length) % L.length; [...L].forEach((x, k) => x.classList.toggle("on", k === on)); b.setAttribute("aria-activedescendant", L[on].id); L[on].scrollIntoView({ block: "nearest" }); };
    const shut = () => { u.hidden = true; b.setAttribute("aria-expanded", "false"); b.removeAttribute("aria-activedescendant"); };
    const open = () => { u.hidden = false; b.setAttribute("aria-expanded", "true"); move(Math.max(0, s.selectedIndex)); };
    const draw = () => {
      u.innerHTML = ""; [...s.options].forEach((o, i) => { const l = document.createElement("li"); l.id = id + "-" + i; l.setAttribute("role", "option"); l.setAttribute("aria-selected", i === s.selectedIndex); l.textContent = o.textContent; l.dir = "auto"; u.append(l); });
      b.textContent = s.options[s.selectedIndex]?.textContent || ""; b.setAttribute("aria-label", name() + ": " + b.textContent); u.setAttribute("aria-label", name());
    };
    const take = (i) => { shut(); if (i !== s.selectedIndex) { s.selectedIndex = i; draw(); s.dispatchEvent(new Event("change", { bubbles: true })); } };
    Object.defineProperty(s, "value", { get() { return own.get.call(s); }, set(v) { own.set.call(s, v); draw(); } });
    new MutationObserver(draw).observe(s, { childList: true, subtree: true, characterData: true }); s.form?.addEventListener("reset", () => setTimeout(draw));
    shut(); draw();
    b.onclick = (e) => { e.preventDefault(); u.hidden ? open() : shut(); };
    u.onmousedown = (e) => e.preventDefault();
    u.onclick = (e) => { e.preventDefault(); e.stopPropagation(); const l = e.target.closest("li"); if (l) take([...u.children].indexOf(l)); };
    u.onmousemove = (e) => { const l = e.target.closest("li"); if (l && !l.classList.contains("on")) move([...u.children].indexOf(l)); };
    b.onblur = shut;
    b.onkeydown = (e) => {
      const k = e.key;
      if (u.hidden) { if (["ArrowDown", "ArrowUp"].includes(k)) { e.preventDefault(); open(); } return; }
      if (k === "ArrowDown") move(on + 1); else if (k === "ArrowUp") move(on - 1); else if (k === "Home") move(0); else if (k === "End") move(u.children.length - 1);
      else if (k === "Enter" || k === " ") take(on); else if (k === "Escape") shut(); else if (k === "Tab") return shut();
      else if (k.length === 1) { typed += k.toLowerCase(); clearTimeout(timer); timer = setTimeout(() => (typed = ""), 700); const i = [...u.children].findIndex((x) => x.textContent.toLowerCase().startsWith(typed)); if (i >= 0) move(i); return; } else return;
      e.preventDefault();
    };
  };
  // the lists of the page, and those that a demo adds later
  const WHICH = "#f select, #ct select, #fi select, select#fs", look = () => document.querySelectorAll(WHICH).forEach((s) => s.classList.contains("pick-off") || make(s));
  look(); let wait = 0; new MutationObserver(() => { cancelAnimationFrame(wait); wait = requestAnimationFrame(look); }).observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
})();
