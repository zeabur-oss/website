# /// script
# dependencies = ["fonttools==4.63.0", "brotli==1.2.0"]
# ///
"""Cut LINE Seed TW into the unicode-range slices of Noto Sans TC, in src/fonts/line-seed.

  uv run scripts/line_seed.py DIR   DIR holds 400.woff2, 700.woff2 and 800.woff2.

Run it only when the font changes, and commit the output.
"""

import io
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/fonts/line-seed"
NOTO = ROOT / "node_modules/@fontsource/noto-sans-tc/400.css"
WEIGHTS = (400, 700, 800)
CJK = 0x2E80
# Full width in Simplified Chinese text (GB/T 15834): left to the Han font in zh-CN.
HAN_PUNCTUATION = {0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026}


def make(job: tuple[Path, list[int], Path]) -> None:
    source, codes, out = job
    font = TTFont(source)
    font.flavor = None
    plain = io.BytesIO()
    font.save(plain)
    font = TTFont(plain)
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


def face(family: str, weight: int, url: str, ranges: str) -> str:
    return (
        f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;'
        f'src:url("{url}") format("woff2");unicode-range:{ranges}}}'
    )


def parse_range(text: str) -> list[int]:
    codes = []
    for part in text.split(","):
        a, _, b = part.strip().removeprefix("U+").partition("-")
        codes.extend(range(int(a, 16), int(b or a, 16) + 1))
    return codes


def without_han_punctuation(text: str) -> str:
    if not HAN_PUNCTUATION & set(parse_range(text)):
        return text
    codes = sorted(set(parse_range(text)) - HAN_PUNCTUATION)
    runs, start = [], codes[0]
    for prev, code in zip(codes, codes[1:] + [None]):
        if code != prev + 1:
            runs.append(f"U+{start:04X}" + (f"-{prev:04X}" if prev != start else ""))
            start = code
    return ",".join(runs)


def main(source: Path) -> None:
    for old in OUT.glob("*.woff2"):
        old.unlink()
    ranges = re.findall(r"unicode-range: ([^;]+);", NOTO.read_text())
    cmap = set(TTFont(source / "400.woff2")["cmap"].getBestCmap())
    jobs, rules, latin = [], [], []
    for weight in WEIGHTS:
        for index, text in enumerate(ranges):
            codes = [c for c in parse_range(text) if c in cmap]
            if not codes:
                continue
            name = f"{weight}-{index}.woff2"
            jobs.append((source / f"{weight}.woff2", codes, OUT / name))
            rules.append(face("LINE Seed TW", weight, f"./{name}", text))
            # zh-CN takes only the Latin: LINE Seed TW has no Simplified Han.
            if max(codes) < CJK:
                latin.append(face("LINE Seed", weight, f"./{name}", without_han_punctuation(text)))
    with ProcessPoolExecutor() as pool:
        list(pool.map(make, jobs, chunksize=4))
    head = "/* LINE Seed TW, SIL Open Font License 1.1 (OFL.txt). Made by scripts/line_seed.py. */\n"
    (OUT / "line-seed.css").write_text(head + "\n".join(rules + latin) + "\n")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
