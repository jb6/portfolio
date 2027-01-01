// Every day: opens all the links of the site to other sites, and turns red if one is broken.
// node tools/links/check.js
// A study is checked in the official list of study addresses (doi.org), because many journals refuse robots.
// Only a page that no longer exists is "broken". A site that refuses robots, or that is down today, is only listed.
const fs = require("fs"),
  path = require("path");
const root = path.join(__dirname, "../.."),
  TRIES = 3,
  TOGETHER = 6,
  OWN = /^https?:\/\/(localhost|(www\.)?joycebessis\.com|www\.w3\.org|api\.)|^https:\/\/www\.ebi\.ac\.uk\/europepmc\/webservices/,
  wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

// every file that can show a link to a visitor
const files = [];
const look = (dir) => {
  for (const f of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const name = path.join(dir, f.name);
    if (f.isDirectory()) {
      if (!/^(\.|_archive|node_modules|play|tools)/.test(f.name)) look(name);
    } else if (/\.(html|js|json|md)$/.test(f.name)) files.push(name);
  }
};
look("");

const links = new Map(); // address -> the files where it is
for (const f of files)
  for (const m of fs.readFileSync(path.join(root, f), "utf8").matchAll(/https?:\/\/[^\s"'<>`\\$]+/g)) {
    let u = m[0].replace(/&amp;/g, "&").replace(/[.,;:]+$/, "");
    while (u.endsWith(")") && u.split(")").length > u.split("(").length) u = u.slice(0, -1);
    if (OWN.test(u) || /(doi\.org|MED)\/$/.test(u)) continue;
    links.set(u, (links.get(u) || new Set()).add(f));
  }

const open = (u) =>
  fetch(u, {
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; joycebessis.com link check)", Accept: "text/html,*/*" },
  });

// "ok", "refused", "down" or the reason why it is broken
async function check(u) {
  const doi = /^https?:\/\/(?:dx\.)?doi\.org\/(10\..+)/.exec(u);
  let why = "";
  for (let i = 0; i < TRIES; i++) {
    if (i) await wait(4000 * i);
    try {
      if (doi) {
        const r = await open("https://doi.org/api/handles/" + encodeURIComponent(decodeURIComponent(doi[1])));
        if (r.status === 200 && (await r.json()).responseCode === 1) return "ok";
        why = r.status === 404 ? "this study address doesn't exist" : "";
        continue;
      }
      const r = await open(u);
      r.body?.cancel();
      if (r.ok) return "ok";
      if (r.status === 404 || r.status === 410) why = "the page no longer exists";
      else if (r.status < 500) return "refused";
      else why = "";
    } catch (e) {
      why = e.cause?.code === "ENOTFOUND" ? "the site no longer exists" : "";
    }
  }
  return why || "down";
}

(async () => {
  const list = [...links.keys()],
    broken = [],
    refused = [],
    down = [];
  await Promise.all(
    Array.from({ length: TOGETHER }, async () => {
      while (list.length) {
        const u = list.pop(),
          r = await check(u);
        if (r === "refused") refused.push(u);
        else if (r === "down") down.push(u);
        else if (r !== "ok") broken.push([u, r]);
      }
    }),
  );
  const ok = links.size - broken.length - refused.length - down.length,
    lines = [
      `${links.size} links: ${ok} work, ${refused.length} refuse robots, ${down.length} don't answer today, ${broken.length} broken.`,
      ...broken.map(([u, r]) => `BROKEN: ${u} (${r}), in ${[...links.get(u)].join(", ")}`),
      ...refused.map((u) => `To open by hand: ${u}`),
      ...down.map((u) => `No answer today: ${u}`),
    ];
  console.log(lines.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.map((l) => "- " + l).join("\n") + "\n");
  broken.forEach(([u, r]) => console.log(`::error::Broken link: ${u} (${r})`));
  process.exit(broken.length ? 1 : 0);
})();
