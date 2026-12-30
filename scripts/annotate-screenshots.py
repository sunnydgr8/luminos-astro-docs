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
      "arrows":    [[x0, y0, x1, y1], ...],         # arrow from (x0,y0) pointing at (x1,y1)
      "crop":      [x0, y0, x1, y1]                  # applied last
    }
  },
  "style": "dashed",                                 # optional, whole spec: thin dashed red
                                                     # boxes and red markers, for full-window
                                                     # screenshots (default: solid ink boxes).
                                                     # An image can set its own "style" too
  "spotlight": true,                                 # optional, whole spec: dim outside the
                                                     # highlights on every image (an image can
                                                     # still set "spotlight": false)
  "spotlight_opacity": 0.45                          # optional, 0-1 darkness of the dimming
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
RED = (229, 57, 70)         # dashed-style highlight colour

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


def spotlight(img, boxes, opacity=0.35):
    """Dim everything outside the highlight boxes."""
    shade = Image.new("RGBA", img.size, (*INK, int(255 * opacity)))
    mask = Image.new("L", img.size, 255)
    md = ImageDraw.Draw(mask)
    for x0, y0, x1, y1 in boxes:
        md.rounded_rectangle(
            (x0 - BOX_PAD, y0 - BOX_PAD, x1 + BOX_PAD, y1 + BOX_PAD), BOX_RADIUS, fill=0
        )
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    overlay.paste(shade, (0, 0), mask)
    return Image.alpha_composite(img, overlay)


def dashed_rect(draw, box, colour, width=3, dash=14, gap=9):
    x0, y0, x1, y1 = box
    for (ax, ay, bx, by) in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)):
        length = max(abs(bx - ax), abs(by - ay))
        if length == 0:
            continue
        dx, dy = (bx - ax) / length, (by - ay) / length
        t = 0
        while t < length:
            e = min(t + dash, length)
            draw.line((ax + dx * t, ay + dy * t, ax + dx * e, ay + dy * e), fill=colour, width=width)
            t += dash + gap


def draw_arrow(draw, line, colour, width=4, head=18):
    import math
    x0, y0, x1, y1 = line
    draw.line((x0, y0, x1, y1), fill=colour, width=width)
    ang = math.atan2(y1 - y0, x1 - x0)
    pts = [(x1, y1)]
    for d in (2.6, -2.6):
        pts.append((x1 - head * math.cos(ang + d / 6), y1 - head * math.sin(ang + d / 6)))
    draw.polygon(pts, fill=colour)


def draw_highlight(draw, box, label, font, placement, img_width, dashed=False):
    x0, y0, x1, y1 = box
    outer = (x0 - BOX_PAD, y0 - BOX_PAD, x1 + BOX_PAD, y1 + BOX_PAD)
    if dashed:
        dashed_rect(draw, outer, RED)
    else:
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
    if dashed:
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=RED, outline=WHITE, width=3)
    else:
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=VOLT_LIME, outline=INK, width=3)
    text = str(label)
    tb = draw.textbbox((0, 0), text, font=font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    draw.text((cx - tw / 2 - tb[0], cy - th / 2 - tb[1]), text, font=font,
              fill=WHITE if dashed else INK)


def process(name, spec, raw_dir, out_dir, dashed=False, spot=False, spot_opacity=0.35):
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
    if spec.get("spotlight", spot) and highlights:
        img = spotlight(img, [h["box"] for h in highlights], spec.get("spotlight_opacity", spot_opacity))

    draw = ImageDraw.Draw(img)
    font = load_font(int(MARKER_R * 1.2))
    for h in highlights:
        draw_highlight(draw, h["box"], h.get("label"), font, h.get("marker", "auto"), img.size[0], dashed)
    for line in spec.get("arrows", []):
        draw_arrow(draw, line, RED if dashed else INK)

    if "crop" in spec:
        img = img.crop(spec["crop"])

    # Raw captures are PNG. Publish WebP: it looks the same and is about 80% smaller.
    out = (out_dir / name).with_suffix(".webp")
    img.convert("RGB").save(out, "WEBP", quality=90, method=6, use_sharp_yuv=True)
    print(f"  {out.name}: {img.size[0]}x{img.size[1]}, "
          f"{len(spec.get('redact', []))} redacted, {len(highlights)} highlighted")


def run(spec_path):
    spec = json.loads(spec_path.read_text())
    raw_dir = ROOT / spec["raw_dir"]
    out_dir = ROOT / spec["out_dir"]
    out_dir.mkdir(parents=True, exist_ok=True)
    print(f"{spec_path.stem} -> {out_dir.relative_to(ROOT)}")
    for name, image_spec in spec["images"].items():
        process(name, image_spec, raw_dir, out_dir, image_spec.get("style", spec.get("style")) == "dashed",
                spec.get("spotlight", False), spec.get("spotlight_opacity", 0.35))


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
