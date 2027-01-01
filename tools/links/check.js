// Every day: opens all the links of the site to other sites, and turns red if one is broken.
// node tools/links/check.js
// A study is checked in the official list of study addresses (doi.org), because many journals refuse robots.
// "Refused" isn't "broken": some sites answer only to people. These links are listed, to be opened by hand.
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
    if (OWN.test(u) || (/[{}]|\/$/.test(u) && /doi\.org\/$/.test(u))) continue;
    links.set(u, (links.get(u) || new Set()).add(f));
  }

const open = (u) =>
  fetch(u, {
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; joycebessis.com link check)", Accept: "text/html,*/*" },
  });

// "ok", "refused" or the reason why it is broken
async function check(u) {
  const doi = /^https?:\/\/(?:dx\.)?doi\.org\/(10\..+)/.exec(u);
  let why = "";
  for (let i = 0; i < TRIES; i++) {
    if (i) await wait(4000 * i);
    try {
      if (doi) {
        const r = await open("https://doi.org/api/handles/" + encodeURIComponent(decodeURIComponent(doi[1])));
        if (r.status === 200 && (await r.json()).responseCode === 1) return "ok";
        why = r.status === 404 ? "this study address doesn't exist" : "answer " + r.status;
        continue;
      }
      const r = await open(u);
      r.body?.cancel();
      if (r.ok) return "ok";
      if ([401, 403, 405, 429, 999].includes(r.status)) return "refused";
      why = "answer " + r.status;
    } catch (e) {
      why = e.cause?.code || e.name;
    }
  }
  return why;
}

(async () => {
  const list = [...links.keys()],
    broken = [],
    refused = [];
  await Promise.all(
    Array.from({ length: TOGETHER }, async () => {
      while (list.length) {
        const u = list.pop(),
          r = await check(u);
        if (r === "refused") refused.push(u);
        else if (r !== "ok") broken.push([u, r]);
      }
    }),
  );
  const ok = links.size - broken.length - refused.length,
    lines = [
      `${links.size} links: ${ok} work, ${refused.length} refuse robots, ${broken.length} broken.`,
      ...broken.map(([u, r]) => `BROKEN: ${u} (${r}), in ${[...links.get(u)].join(", ")}`),
      ...refused.map((u) => `To open by hand: ${u}`),
    ];
  console.log(lines.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.map((l) => "- " + l).join("\n") + "\n");
  broken.forEach(([u, r]) => console.log(`::error::Broken link: ${u} (${r})`));
  process.exit(broken.length ? 1 : 0);
})();
