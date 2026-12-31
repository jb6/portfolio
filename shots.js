// the four pictures of a project: touch one to see it in full size
(() => {
  const d = document.createElement("dialog");
  d.className = "snd";
  d.innerHTML = '<button type="button" aria-label="Close">Close</button><img alt="">';
  document.body.append(d);
  document.querySelectorAll(".sng button").forEach((b) => (b.onclick = () => { const i = b.querySelector("img"), o = d.querySelector("img"); o.src = i.src; o.alt = i.alt; d.classList.toggle("ph1", i.naturalWidth < i.naturalHeight * 0.7); d.showModal(); requestAnimationFrame(() => (d.scrollTop = 0)); }));
  d.onclick = (e) => e.target.tagName !== "IMG" && d.close();
})();
