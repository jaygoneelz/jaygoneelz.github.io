"""Create the WebP versions the page expects for every JPG in images/.

For images/name.jpg it writes name.webp at full width, plus name-480.webp and
name-800.webp when the original is wide enough. Existing files are overwritten.

Usage: python3 tools/make-webp.py
"""
from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parent.parent / "images"
WIDTHS = (480, 800)


def main():
    for jpg in sorted(IMAGES.glob("*.jpg")):
        if jpg.stem.startswith("og-card"):
            continue
        im = Image.open(jpg).convert("RGB")
        w, h = im.size
        im.save(jpg.with_suffix(".webp"), "WEBP", quality=80, method=6)
        made = [w]
        for tw in WIDTHS:
            if tw < w * 0.9:
                im.resize((tw, round(h * tw / w)), Image.LANCZOS).save(
                    IMAGES / f"{jpg.stem}-{tw}.webp", "WEBP", quality=80, method=6)
                made.append(tw)
        print(f"{jpg.name}: {', '.join(map(str, sorted(made)))}")


if __name__ == "__main__":
    main()
