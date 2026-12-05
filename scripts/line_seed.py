"""LINE Seed TW for the site, from the full fonts in src/fonts/line-seed/source.

  python3 scripts/line_seed.py slices   Cut each weight into the unicode-range slices of Noto
                                        Sans TC, in src/fonts/line-seed/slices (not in git).
  python3 scripts/line_seed.py pages D  Give every page in the build D, except the docs, a font of
                                        only the characters it uses. The slices stay as a fallback.
"""

import hashlib
import html.parser
import io
import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src/fonts/line-seed/source"
SLICES = ROOT / "src/fonts/line-seed/slices"
NOTO = ROOT / "node_modules/@fontsource/noto-sans-tc/400.css"
WEIGHTS = (400, 700, 800)
CJK = 0x2E80

_ttf: dict[int, bytes] = {}


def ttf(weight: int) -> bytes:
    """The font as TTF bytes: woff2 is slow to decode, so each process decodes it once."""
    if weight not in _ttf:
        font = TTFont(SOURCE / f"{weight}.woff2")
        font.flavor = None
        out = io.BytesIO()
        font.save(out)
        _ttf[weight] = out.getvalue()
    return _ttf[weight]


def make(job: tuple[int, list[int], Path]) -> None:
    weight, codes, out = job
    font = TTFont(io.BytesIO(ttf(weight)))
    options = subset.Options()
    options.layout_features = ["*"]
    options.hinting = False
    options.desubroutinize = True
    options.flavor = "woff2"
    sub = subset.Subsetter(options)
    sub.populate(unicodes=codes)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(out)


def run(jobs: list) -> None:
    with ProcessPoolExecutor() as pool:
        list(pool.map(make, jobs, chunksize=4))


def face(family: str, weight: int, url: str, ranges: str | None) -> str:
    rule = f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;src:url("{url}") format("woff2")'
    return rule + (f";unicode-range:{ranges}}}" if ranges else "}")


def parse_range(text: str) -> list[int]:
    codes = []
    for part in text.split(","):
        a, _, b = part.strip().removeprefix("U+").partition("-")
        codes.extend(range(int(a, 16), int(b or a, 16) + 1))
    return codes


def stamp() -> str:
    digest = hashlib.sha256(Path(__file__).read_bytes())
    for weight in WEIGHTS:
        digest.update((SOURCE / f"{weight}.woff2").read_bytes())
    return digest.hexdigest()


def slices() -> None:
    mark = SLICES / "stamp"
    if mark.exists() and mark.read_text() == stamp():
        return
    SLICES.mkdir(parents=True, exist_ok=True)
    for old in SLICES.glob("*.woff2"):
        old.unlink()
    ranges = re.findall(r"unicode-range: ([^;]+);", NOTO.read_text())
    cmap = set(TTFont(SOURCE / "400.woff2")["cmap"].getBestCmap())
    jobs, rules, latin = [], [], []
    for weight in WEIGHTS:
        for index, text in enumerate(ranges):
            codes = [c for c in parse_range(text) if c in cmap]
            if not codes:
                continue
            name = f"{weight}-{index}.woff2"
            jobs.append((weight, codes, SLICES / name))
            rules.append(face("LINE Seed TW", weight, f"./{name}", text))
            # zh-CN takes only the Latin: LINE Seed TW has no Simplified Han.
            if max(codes) < CJK:
                latin.append(face("LINE Seed", weight, f"./{name}", text))
    run(jobs)
    head = "/* LINE Seed TW, SIL Open Font License 1.1 (../OFL.txt). Made by scripts/line_seed.py. */\n"
    (SLICES / "line-seed.css").write_text(head + "\n".join(rules + latin) + "\n")
    mark.write_text(stamp())


class Text(html.parser.HTMLParser):
    """Every character a page can show: its text and attribute values, without scripts and styles."""

    def __init__(self) -> None:
        super().__init__()
        self.chars: set[str] = set()
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        for _, value in attrs:
            self.chars.update(value or "")

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.chars.update(data)


def pages(dist: Path) -> None:
    cmap = set(TTFont(SOURCE / "400.woff2")["cmap"].getBestCmap())
    ascii_ = set(range(0x20, 0x7F))
    out = dist / "_fonts"
    out.mkdir(exist_ok=True)
    plans: dict[Path, tuple[str, str]] = {}
    jobs: dict[str, tuple] = {}
    for page in dist.rglob("*.html"):
        rel = page.relative_to(dist).as_posix()
        if "/docs/" in f"/{rel}" or rel.startswith("_"):
            continue
        source = page.read_text()
        lang = re.search(r'<html[^>]*\blang="([^"]+)"', source)
        simplified = bool(lang and lang.group(1).lower() == "zh-cn")
        parser = Text()
        parser.feed(source)
        codes = {ord(c) for c in parser.chars} | ascii_
        codes = sorted(c for c in codes if c in cmap and not (simplified and c >= CJK))
        key = hashlib.sha256(json.dumps(codes).encode()).hexdigest()[:12]
        for weight in WEIGHTS:
            jobs.setdefault(f"{key}-{weight}", (weight, codes, out / f"{key}-{weight}.woff2"))
        plans[page] = (key, "LINE Seed" if simplified else "LINE Seed TW")
    run(list(jobs.values()))
    for page, (key, family) in plans.items():
        # After the stylesheets: the last face is tried first, so a slice loads only for a character
        # this font lacks, such as text a script adds.
        style = "<style>" + "".join(face(family, w, f"/_fonts/{key}-{w}.woff2", None) for w in WEIGHTS) + "</style>"
        text = page.read_text()
        page.write_text(text.replace("</head>", style + "</head>", 1))
    print(f"line-seed: {len(plans)} pages, {len(jobs)} fonts", file=sys.stderr)


if __name__ == "__main__":
    if sys.argv[1:2] == ["slices"]:
        slices()
    elif sys.argv[1:2] == ["pages"] and len(sys.argv) == 3:
        pages(Path(sys.argv[2]))
    else:
        sys.exit(__doc__)
