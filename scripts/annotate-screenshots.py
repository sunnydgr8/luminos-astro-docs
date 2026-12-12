#!/usr/bin/env python3
"""Redact and annotate guide screenshots in the Lumintheme brand style.

Raw captures live in screenshots-raw/<guide>/ (git-ignored, because they can
contain names, emails and store domains). Each guide has a spec file in
scripts/screenshots/<guide>.json that says, per image, what to pixelate,
what to highlight and how to crop. The script writes the finished images to
public/images/<guide>/.

Usage:
    python3 scripts/annotate-screenshots.py size-chart     # one guide
    python3 scripts/annotate-screenshots.py --all          # every spec

Spec format (all coordinates are pixels in the RAW image):
{
  "raw_dir": "screenshots-raw/size-chart",
  "out_dir": "public/images/size-chart",
  "images": {
    "05-chart-entry.png": {
      "redact":    [[x0, y0, x1, y1], ...],         # pixelated, always applied first
      "erase":     [[x0, y0, x1, y1], ...],         # filled with the colour just left of the box
                                                     # (for stray mouse pointers or carets)
      "highlight": [{"box": [x0, y0, x1, y1], "label": 1,
                     "marker": "auto"}, ...],       # marker: auto | right | left | corner
      "spotlight": true,                             # dim everything outside highlights
      "pad_right": 70,                               # add white space on the right for markers
      "crop":      [x0, y0, x1, y1]                  # applied last
    }
  }
}
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SPEC_DIR = ROOT / "scripts" / "screenshots"

# Brand kit "Dissolve" colours
INK = (35, 35, 38)          # #232326
VOLT_LIME = (209, 254, 23)  # #D1FE17
WHITE = (255, 255, 255)

PIXEL_BLOCK = 14   # size of a pixelation block; large enough that text can't be read back
BOX_WIDTH = 4      # highlight outline width
BOX_RADIUS = 12
BOX_PAD = 6        # space between the highlighted element and the outline
MARKER_R = 22      # numbered marker radius

FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def load_font(size):
    for path in FONT_CANDIDATES:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def pixelate(img, box):
    x0, y0, x1, y1 = box
    region = img.crop(box)
    w, h = region.size
    small = region.resize((max(1, w // PIXEL_BLOCK), max(1, h // PIXEL_BLOCK)), Image.BILINEAR)
    img.paste(small.resize((w, h), Image.NEAREST), (x0, y0))


def spotlight(img, boxes):
    """Dim everything outside the highlight boxes."""
    shade = Image.new("RGBA", img.size, (*INK, 90))
    mask = Image.new("L", img.size, 255)
    md = ImageDraw.Draw(mask)
    for x0, y0, x1, y1 in boxes:
        md.rounded_rectangle(
            (x0 - BOX_PAD, y0 - BOX_PAD, x1 + BOX_PAD, y1 + BOX_PAD), BOX_RADIUS, fill=0
        )
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    overlay.paste(shade, (0, 0), mask)
    return Image.alpha_composite(img, overlay)


def draw_highlight(draw, box, label, font, placement, img_width):
    x0, y0, x1, y1 = box
    outer = (x0 - BOX_PAD, y0 - BOX_PAD, x1 + BOX_PAD, y1 + BOX_PAD)
    draw.rounded_rectangle(outer, BOX_RADIUS, outline=INK, width=BOX_WIDTH)
    if label is None:
        return
    r = MARKER_R
    # "right": beside the box, so it never covers the content. Used by default for
    # short boxes with room on the right. "corner": on the top-left corner, for wide
    # or tall boxes.
    if placement == "auto":
        fits_right = outer[2] + 2 * r + 12 < img_width
        placement = "right" if fits_right and (y1 - y0) < 120 else "corner"
    if placement == "right":
        cx, cy = outer[2] + r + 10, (outer[1] + outer[3]) / 2
    elif placement == "left":
        cx, cy = outer[0] - r - 10, (outer[1] + outer[3]) / 2
    else:
        cx, cy = outer[0], outer[1]
    # Keep the marker fully inside the image for boxes that touch an edge.
    cx = min(max(cx, r + 3), img_width - r - 3)
    cy = max(cy, r + 3)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=VOLT_LIME, outline=INK, width=3)
    text = str(label)
    tb = draw.textbbox((0, 0), text, font=font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    draw.text((cx - tw / 2 - tb[0], cy - th / 2 - tb[1]), text, font=font, fill=INK)


def process(name, spec, raw_dir, out_dir):
    src = raw_dir / name
    if not src.exists():
        raise SystemExit(f"Missing raw screenshot: {src}")
    img = Image.open(src).convert("RGBA")

    for box in spec.get("redact", []):
        pixelate(img, box)
    for x0, y0, x1, y1 in spec.get("erase", []):
        colour = img.getpixel((max(0, x0 - 2), (y0 + y1) // 2))
        ImageDraw.Draw(img).rectangle((x0, y0, x1, y1), fill=colour)

    pad = spec.get("pad_right", 0)
    if pad:
        # Widen the canvas so "right" markers fit beside full-width rows (narrow editor panels).
        wide = Image.new("RGBA", (img.size[0] + pad, img.size[1]), WHITE + (255,))
        wide.paste(img, (0, 0))
        img = wide

    highlights = spec.get("highlight", [])
    if spec.get("spotlight") and highlights:
        img = spotlight(img, [h["box"] for h in highlights])

    draw = ImageDraw.Draw(img)
    font = load_font(int(MARKER_R * 1.2))
    for h in highlights:
        draw_highlight(draw, h["box"], h.get("label"), font, h.get("marker", "auto"), img.size[0])

    if "crop" in spec:
        img = img.crop(spec["crop"])

    out = out_dir / name
    img.convert("RGB").save(out, optimize=True)
    print(f"  {name}: {img.size[0]}x{img.size[1]}, "
          f"{len(spec.get('redact', []))} redacted, {len(highlights)} highlighted")


def run(spec_path):
    spec = json.loads(spec_path.read_text())
    raw_dir = ROOT / spec["raw_dir"]
    out_dir = ROOT / spec["out_dir"]
    out_dir.mkdir(parents=True, exist_ok=True)
    print(f"{spec_path.stem} -> {out_dir.relative_to(ROOT)}")
    for name, image_spec in spec["images"].items():
        process(name, image_spec, raw_dir, out_dir)


def main(argv):
    if not argv:
        raise SystemExit(__doc__)
    paths = sorted(SPEC_DIR.glob("*.json")) if argv[0] == "--all" else [SPEC_DIR / f"{a}.json" for a in argv]
    for p in paths:
        if not p.exists():
            raise SystemExit(f"No spec file: {p}")
        run(p)


if __name__ == "__main__":
    main(sys.argv[1:])
