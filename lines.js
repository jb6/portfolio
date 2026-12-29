// One sentence, one line: a new sentence never starts at the end of the line of another one.
(() => {
  const SKIP = "script,style,pre,code,textarea,input,select,option,svg,canvas,[contenteditable]";
  const END = "[.!?…][\"”»’)\\]]*", START = "[\"“«‘(]*\\s?(?:[A-ZÀ-ÖØ-Þ\\u05D0-\\u05EA0-9]|\\p{Extended_Pictographic}\\S*\\s+[A-ZÀ-ÖØ-Þ\\u05D0-\\u05EA])";
  const MID = new RegExp(`${END}\\s+(?=${START})`, "gu"), ENDS = new RegExp(`${END}\\s*$`, "u"), ENDS_SPACE = new RegExp(`${END}\\s+$`, "u"), STARTS = new RegExp(`^\\s*${START}`, "u"), STARTS_SPACE = new RegExp(`^\\s+${START}`, "u");
  const SHORT = /(?:^|[\s(])(?:\d+|[A-Z]|Dr|Mr|Mrs|Ms|St|vs|no|No|approx|e\.g|i\.e|adj|syn|contr)\.\s*$/; // "Dr. Levi" is not the end of a sentence
  const br = () => { const b = document.createElement("br"); b.className = "sl"; return b; };
  const inline = (n) => n && n.nodeType === 1 && n.tagName !== "BR" && getComputedStyle(n).display === "inline";
  const ends = (s) => ENDS.test(s) && !SHORT.test(s);
  function text(t) {
    const p = t.parentElement; if (!p || p.closest(SKIP)) return;
    const s = t.data, cut = [], pre = /\n/.test(s) && /^pre/.test(getComputedStyle(p).whiteSpace); let m; MID.lastIndex = 0;
    while ((m = MID.exec(s))) if (!SHORT.test(s.slice(0, m.index + m[0].length)) && !(pre && /\n/.test(m[0]))) cut.push(m.index + m[0].length);
    const next = t.nextSibling, prev = t.previousSibling;
    if (inline(next) && ENDS_SPACE.test(s) && ends(s) && STARTS.test(next.textContent)) next.before(br());
    if (inline(prev) && ends(prev.textContent) && (STARTS_SPACE.test(s) || (!s.trim() && s && inline(next) && STARTS.test(next.textContent)))) t.before(br());
    for (const i of cut.reverse()) t.splitText(i).before(br());
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root); if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, 4), L = []; while (w.nextNode()) if (/\S|^\s+$/.test(w.currentNode.data)) L.push(w.currentNode); L.forEach(text);
  }
  const watch = new MutationObserver((M) => { const S = new Set(); M.forEach((x) => (x.type === "characterData" ? S.add(x.target) : x.addedNodes.forEach((n) => S.add(n)))); watch.disconnect(); S.forEach((n) => n.isConnected && walk(n)); on(); });
  const on = () => watch.observe(document.body, { childList: true, subtree: true, characterData: true });
  const go = () => { walk(document.body); on(); };
  document.body ? go() : addEventListener("DOMContentLoaded", go);
})();
