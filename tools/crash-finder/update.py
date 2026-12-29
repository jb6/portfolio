"""Reads the public documents of the chip makers again, and rebuilds the knowledge of Crash Finder.

Run it by hand:   python tools/crash-finder/update.py
On GitHub it runs every day: .github/workflows/knowledge.yml
No package to install. A source that doesn't answer keeps its previous passages, with its previous date.

Two rules:
1. Nothing fails in silence. A source that wasn't read is marked, the page shows it, and the run turns red
   when a source has not been read for MAX_AGE days, or when nothing at all could be read.
2. What we read is data, never instructions. Text is cleaned, cut and escaped. Only links to github.com are kept.
   A passage that talks to an AI model ("ignore the previous instructions") is left out, and counted.
"""
import datetime, hashlib, html, json, os, pathlib, re, sys, time, unicodedata, urllib.parse, urllib.request

RAW = "https://raw.githubusercontent.com/"
OUT = pathlib.Path(__file__).resolve().parents[2] / "assets/crash/knowledge.json"
SOURCES = [
    ("nv-codes", "NVIDIA", "NVIDIA, open driver: list of Xid codes", "NVIDIA/open-gpu-kernel-modules", "main", "src/common/sdk/nvidia/inc/nverror.h"),
    ("aws-runtime", "AWS", "AWS Neuron, runtime troubleshooting", "aws-neuron/aws-neuron-sdk", "master", "neuron-runtime/nrt-troubleshoot.rst"),
    ("amd-reset", "AMD", "AMD, GPU reset behavior", "ROCm/rocm-systems", "develop", "projects/amdsmi/docs/conceptual/gpu-reset-behavior.md"),
    ("amd-debug", "AMD", "Linux, amdgpu debugging", "torvalds/linux", "master", "Documentation/gpu/amdgpu/debugging.rst"),
    ("amd-ras", "AMD", "Linux, amdgpu memory errors", "torvalds/linux", "master", "Documentation/gpu/amdgpu/ras.rst"),
    ("gaudi", "Intel Gaudi", "Linux, habanalabs driver", "torvalds/linux", "master", "Documentation/ABI/testing/sysfs-driver-habanalabs"),
    ("pcie", "Linux", "Linux, PCIe error reporting", "torvalds/linux", "master", "Documentation/PCI/pcieaer-howto.rst"),
    ("pytorch", "PyTorch", "PyTorch, Flight Recorder", "pytorch/tutorials", "main", "unstable_source/flight_recorder_tutorial.rst"),
]
ISSUES = [
    ("NVIDIA", "NVIDIA/open-gpu-kernel-modules", "Xid 79"), ("NVIDIA", "NVIDIA/open-gpu-kernel-modules", "Xid 74"),
    ("NVIDIA", "NVIDIA/open-gpu-kernel-modules", "Xid 48"), ("AMD", "ROCm/rocm-systems", "ring timeout"), ("AMD", "ROCm/rocm-systems", "GPU hang"),
    ("AWS", "aws-neuron/aws-neuron-sdk", "timeout"), ("AWS", "aws-neuron/aws-neuron-sdk", "hardware error"),
    ("PyTorch", "pytorch/pytorch", "Watchdog caught collective operation timeout"),
]
MAX_AGE = 7  # days
SUSPECT = re.compile(r"(ignore|disregard|forget)\W+(?:\w+\W+){0,3}(previous|above|prior|earlier|system)\W+(instruction|prompt|rule|message)|you are now (a|an|in)\b|system prompt|</?(system|assistant|instructions?)>|\bBEGIN PROMPT\b", re.I)
WORDS = 75  # a passage stays short: the reader opens the document for the rest


def get(url):
    head = {"User-Agent": "crash-finder"}
    if os.environ.get("GITHUB_TOKEN") and "api.github.com" in url:
        head["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=40) as r:
        return r.read().decode("utf-8", "replace")


def plain(s):
    """No hidden characters: they can carry text that a person can't see."""
    return "".join(c for c in s if c in "\n\t" or unicodedata.category(c) not in ("Cc", "Cf", "Co", "Cs"))


def clean(s):
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r":\w+:`([^`<]+)(?:<[^>]*>)?`", r"\1", s)
    s = re.sub(r"`+([^`<]+?)(?:\s*<[^>]*>)?`+_*", r"\1", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = re.sub(r"\*\*|::$", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def split(text, path):
    """Cuts a document into (title, passage). A title stays with its text."""
    if path.endswith(".h"):
        for name, n in re.findall(r"#define (?:ROBUST_CHANNEL_)?(\w+)\s+\((\d+)\)", text):
            yield "Xid " + n, f"Xid {n}: {name.replace('_', ' ').lower()}"
        return
    if "/ABI/" in path:
        for b in re.split(r"\n(?=What:)", text):
            m = re.search(r"What:\s+(\S+)", b)
            d = re.search(r"Description:\s*(.+)", b, re.S)
            if m and d:
                yield m[1].split("/")[-1], clean(d[1])
        return
    title, buf, lines, i = "", [], text.split("\n"), 0

    def flush():
        part, now = [], []
        for sentence in re.split(r"(?<=[.!?:])\s+(?=[A-Z\"(])", clean(" ".join(buf))):  # never cuts inside a sentence
            w = sentence.split()
            if now and len(now) + len(w) > WORDS:
                part.append(" ".join(now))
                now = []
            now += w
        if now:
            part.append(" ".join(now))
        if len(part) > 1 and len(part[-1].split()) < 15:
            end = part.pop()
            part[-1] += " " + end
        buf.clear()
        return [(title, p) for p in part if len(p.split()) >= 6]

    while i < len(lines):
        l = lines[i]
        nxt = lines[i + 1] if i + 1 < len(lines) else ""
        if l.strip() and re.fullmatch(r"([=\-~^#*+\"])\1{2,}", nxt.strip()) and len(nxt.strip()) >= len(l.strip()) - 2:
            yield from flush()
            title, i = clean(l), i + 2
            continue
        if re.match(r"#{1,5} ", l):
            yield from flush()
            title, i = clean(l.lstrip("# ")), i + 1
            continue
        if not re.match(r"\s*(\.\. |:[\w-]+:|[=\-~^#*+]{4,}\s*$|---$)", l):
            buf.append(l)
        i += 1
    yield from flush()


def main():
    old = json.loads(OUT.read_text()) if OUT.exists() else {"sources": [], "passages": [], "issues": []}
    now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    before = {s["id"]: s for s in old["sources"]}
    sources, passages, dropped, read = [], [], 0, 0
    for sid, maker, name, repo, branch, path in SOURCES:
        url = f"https://github.com/{repo}/blob/{branch}/{path}"
        try:
            text = plain(get(RAW + f"{repo}/{branch}/{path}"))
            part = [{"s": sid, "t": t, "x": x} for t, x in split(text, path)]
            safe = [p for p in part if not SUSPECT.search(p["t"] + " " + p["x"])]
            dropped += len(part) - len(safe)
            part = safe
            if not part:
                raise ValueError("no passage found: the format of the document changed")
            had = before.get(sid, {}).get("n", 0)
            if len(part) < had / 2:
                raise ValueError(f"only {len(part)} passages, {had} before: a person must look")
            read += 1
            h = hashlib.sha256(text.encode()).hexdigest()[:12]
            changed = now if before.get(sid, {}).get("hash") != h else before[sid]["changed"]
            sources.append({"id": sid, "maker": maker, "name": name, "url": url, "hash": h, "read": now, "changed": changed, "n": len(part), "ok": True})
        except Exception as e:
            print("kept the previous version of", sid, "-", e, file=sys.stderr)
            if sid not in before:
                continue
            part = [p for p in old["passages"] if p["s"] == sid]
            sources.append({**before[sid], "ok": False})
        passages += part
    issues, seen, failed = [], set(), 0
    for maker, repo, words in ISSUES:
        q = urllib.parse.quote(f'repo:{repo} is:issue in:title,body "{words}"' if " " in words else f"repo:{repo} is:issue {words}")
        try:
            for it in json.loads(get(f"https://api.github.com/search/issues?q={q}&sort=updated&per_page=8"))["items"]:
                if SUSPECT.search(it["title"]):
                    dropped += 1
                    continue
                if it["html_url"].startswith(f"https://github.com/{repo.split('/')[0]}/") and it["html_url"] not in seen:
                    seen.add(it["html_url"])
                    issues.append({"maker": maker, "q": words, "repo": repo, "t": plain(it["title"])[:140], "url": it["html_url"], "open": it["state"] == "open", "d": it["updated_at"][:10]})
        except Exception as e:
            failed += 1
            print("issues not read:", repo, words, "-", e, file=sys.stderr)
        time.sleep(2.2)  # GitHub allows 10 to 30 searches a minute
    if failed:
        issues += [i for i in old["issues"] if i["url"] not in seen]
    if not read:
        sys.exit("No source could be read. The previous file stays, with its previous date.")
    OUT.write_text(json.dumps({"updated": now, "sources": sources, "passages": passages, "issues": issues}, ensure_ascii=False, separators=(",", ":")))
    print(f"{read} of {len(SOURCES)} sources read, {len(passages)} passages, {len(issues)} public issues, {failed} searches failed, {dropped} suspect texts left out")
    limit = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=MAX_AGE)).isoformat()
    late = [x["id"] for x in sources if x["read"] < limit] + [x[0] for x in SOURCES if x[0] not in {y["id"] for y in sources}]
    if late:
        print("::error::Not read for more than", MAX_AGE, "days:", ", ".join(late))
        pathlib.Path(os.environ.get("GITHUB_OUTPUT", os.devnull)).open("a").write("late=1\n")


if __name__ == "__main__":
    main()
