"""
Builds the Kuber Technologies logo pack from the master artwork.

    python brand/build_logo_pack.py path/to/master.png

- The icon (navy rounded square with chevron) is redrawn from measured geometry,
  so it is sharp at every size and also written as SVG.
- The wordmark ("Kuber", "TECHNOLOGIES") and tagline come from the master PNG.
  For print-size artwork, re-export the master from its source file as SVG/PDF.

Output: brand/kuber-logo-pack/ (and a .zip of it), plus the files the website uses.
"""
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PACK = ROOT / "brand" / "kuber-logo-pack"
SITE_ASSETS = ROOT / "src" / "assets" / "brand"
SITE_PUBLIC = ROOT / "public"

NAVY = (8, 30, 84)          # #081E54  icon + "Kuber"
BLUE = (18, 103, 205)       # #1267CD  "TECHNOLOGIES"
TEAL = (24, 104, 146)       # #186892  tagline
WHITE = (255, 255, 255)

# Master artwork regions (1080 x 1080 master)
ICON_BOX = (177, 380, 351, 627)          # icon only
HORIZONTAL_BOX = (177, 380, 928, 627)    # icon + wordmark, no tagline
FULL_BOX = (177, 380, 928, 701)          # icon + wordmark + tagline

# Icon geometry in its own units (174 x 247), measured from the master
ICON_W, ICON_H, ICON_R = 174, 247, 26
STROKE = 20
STROKES = [((103, 27), (203, 132)), ((103, 219), (203, 114))]  # run past the right edge, clipped


# ---------- icon ----------
def icon_svg(fill: str, background: str | None = None) -> str:
    bg = f'<rect width="{ICON_W}" height="{ICON_H}" fill="{background}"/>' if background else ""
    lines = "".join(
        f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" />' for a, b in STROKES
    )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ICON_W} {ICON_H}" width="{ICON_W}" height="{ICON_H}">
  <title>Kuber Technologies</title>
  <defs>
    <mask id="chevron" maskUnits="userSpaceOnUse" x="0" y="0" width="{ICON_W}" height="{ICON_H}">
      <rect width="{ICON_W}" height="{ICON_H}" fill="#fff"/>
      <g stroke="#000" stroke-width="{STROKE}" stroke-linecap="round">{lines}</g>
    </mask>
  </defs>
  {bg}<rect width="{ICON_W}" height="{ICON_H}" rx="{ICON_R}" fill="{fill}" mask="url(#chevron)"/>
</svg>
'''


def render_icon(height: int, color=NAVY) -> Image.Image:
    """Icon with transparent chevron cut-out, supersampled for clean edges."""
    ss = 8
    scale = height * ss / ICON_H
    w, h = round(ICON_W * scale), height * ss
    shape = Image.new("L", (w, h), 0)
    ImageDraw.Draw(shape).rounded_rectangle((0, 0, w - 1, h - 1), radius=ICON_R * scale, fill=255)
    cut = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(cut)
    sw = STROKE * scale
    for a, b in STROKES:
        p1 = (a[0] * scale, a[1] * scale)
        p2 = (b[0] * scale, b[1] * scale)
        d.line([p1, p2], fill=255, width=round(sw))
        r = sw / 2
        d.ellipse((p1[0] - r, p1[1] - r, p1[0] + r, p1[1] + r), fill=255)
    alpha = Image.composite(Image.new("L", (w, h), 0), shape, cut)
    out = Image.new("RGBA", (w, h), color + (0,))
    out.putalpha(alpha)
    return out.resize((round(ICON_W * height / ICON_H), height), Image.LANCZOS)


def square(img: Image.Image, size: int, pad: float, bg=(0, 0, 0, 0)) -> Image.Image:
    """Centre img in a size x size canvas, leaving `pad` (fraction) on the longest side."""
    canvas = Image.new("RGBA", (size, size), bg)
    target = size * (1 - 2 * pad)
    k = target / max(img.size)
    im = img.resize((max(1, round(img.width * k)), max(1, round(img.height * k))), Image.LANCZOS)
    canvas.alpha_composite(im, ((size - im.width) // 2, (size - im.height) // 2))
    return canvas


# ---------- wordmark variants from the master ----------
def recolor(img: Image.Image, color) -> Image.Image:
    """One-colour version: ink (distance from white) becomes opacity, so the white chevron drops out."""
    src = img.convert("RGBA")
    out = Image.new("RGBA", src.size, color + (0,))
    px, op = src.load(), out.load()
    for y in range(src.height):
        for x in range(src.width):
            r, g, b, a = px[x, y]
            ink = 1 - min(r, g, b) / 255
            op[x, y] = color + (round(a * min(1.0, ink / 0.88)),)
    return out


def with_icon(master_crop: Image.Image, color) -> Image.Image:
    """Swap the master's icon for the redrawn one, so every variant uses the same cut-out icon."""
    out = master_crop.copy()
    iw, ih = ICON_BOX[2] - ICON_BOX[0], ICON_BOX[3] - ICON_BOX[1]
    out.paste((0, 0, 0, 0), (0, 0, iw, ih))
    out.alpha_composite(render_icon(ih, color), (0, 0))
    return out


def pad(img: Image.Image, frac=0.06, bg=(0, 0, 0, 0)) -> Image.Image:
    p = round(max(img.size) * frac)
    canvas = Image.new("RGBA", (img.width + 2 * p, img.height + 2 * p), bg)
    canvas.alpha_composite(img, (p, p))
    return canvas


def save(img: Image.Image, path: Path, **kw):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.suffix.lower() in (".jpg", ".jpeg"):
        img.convert("RGB").save(path, quality=92, **kw)
    else:
        img.save(path, optimize=True, **kw)


def main(master_path: str):
    master = Image.open(master_path).convert("RGBA")
    if PACK.exists():
        shutil.rmtree(PACK)

    full = master.crop(FULL_BOX)
    horiz = master.crop(HORIZONTAL_BOX)

    variants = {
        "color": (with_icon(full, NAVY), with_icon(horiz, NAVY)),
        "white": (with_icon(recolor(full, WHITE), WHITE), with_icon(recolor(horiz, WHITE), WHITE)),
        "navy": (with_icon(recolor(full, NAVY), NAVY), with_icon(recolor(horiz, NAVY), NAVY)),
    }

    # 1. Logos (transparent PNG)
    for name, (f, h) in variants.items():
        save(pad(f), PACK / "logo" / f"kuber-logo-tagline-{name}.png")
        save(pad(h), PACK / "logo" / f"kuber-logo-{name}.png")

    # 2. On backgrounds (ready for documents, slides, email)
    save(pad(variants["color"][0], 0.12, WHITE + (255,)), PACK / "logo-on-background" / "kuber-logo-tagline-on-white.jpg")
    save(pad(variants["white"][0], 0.12, NAVY + (255,)), PACK / "logo-on-background" / "kuber-logo-tagline-on-navy.jpg")
    sig = pad(variants["color"][1], 0.04, WHITE + (255,))
    sig = sig.resize((300, round(300 * sig.height / sig.width)), Image.LANCZOS)
    save(sig, PACK / "logo-on-background" / "kuber-email-signature-300w.png")

    # 3. Icon (vector + PNG)
    (PACK / "icon").mkdir(parents=True, exist_ok=True)
    (PACK / "icon" / "kuber-icon-navy.svg").write_text(icon_svg("#081E54"), encoding="utf-8")
    (PACK / "icon" / "kuber-icon-white.svg").write_text(icon_svg("#FFFFFF"), encoding="utf-8")
    for h in (64, 128, 256, 512, 1024):
        save(render_icon(h, NAVY), PACK / "icon" / f"kuber-icon-navy-{h}.png")
        save(render_icon(h, WHITE), PACK / "icon" / f"kuber-icon-white-{h}.png")

    # 4. Social media
    save(square(render_icon(800, NAVY), 1080, 0.2, WHITE + (255,)), PACK / "social" / "profile-picture-1080.png")
    save(square(render_icon(800, WHITE), 1080, 0.2, NAVY + (255,)), PACK / "social" / "profile-picture-navy-1080.png")
    og = Image.new("RGBA", (1200, 630), WHITE + (255,))
    logo = variants["color"][0]
    k = 820 / logo.width
    logo = logo.resize((820, round(logo.height * k)), Image.LANCZOS)
    og.alpha_composite(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2))
    ImageDraw.Draw(og).rectangle((0, 618, 1200, 630), fill=NAVY + (255,))
    save(og, PACK / "social" / "og-image-1200x630.png")

    # 5. Favicons / app icons
    fav = PACK / "favicon"
    icon_sq = lambda size, padf=0.08, bg=(0, 0, 0, 0): square(render_icon(size * 4, NAVY), size, padf, bg)
    for s in (16, 32, 48):
        save(icon_sq(s, 0.02), fav / f"favicon-{s}.png")
    icon_sq(64, 0.02).save(fav / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    (fav / "favicon.svg").write_text(icon_svg("#081E54"), encoding="utf-8")
    save(icon_sq(180, 0.14, WHITE + (255,)), fav / "apple-touch-icon.png")
    save(icon_sq(192, 0.12), fav / "icon-192.png")
    save(icon_sq(512, 0.12), fav / "icon-512.png")
    save(icon_sq(512, 0.22, WHITE + (255,)), fav / "icon-maskable-512.png")

    # 6. Registered company logos (Kuber Intelligent Tech Systems), supplied as finished artwork
    src = Path(master_path).resolve().parent
    corp = PACK / "company-kuber-intelligent-tech-systems"
    for style in ("pvtltd", "motto"):
        for tone in ("color", "white"):
            f = src / f"kits-logo-{style}-{tone}.webp"
            if f.exists():
                im = Image.open(f).convert("RGBA")
                im = im.crop(im.getchannel("A").getbbox())
                save(pad(im, 0.04), corp / f"kits-logo-{style}-{tone}.png")
                if style == "pvtltd":
                    web = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
                    SITE_ASSETS.mkdir(parents=True, exist_ok=True)
                    web.save(SITE_ASSETS / f"kits-logo-{tone}.webp", quality=90, method=6)

    (PACK / "README.txt").write_text(README, encoding="utf-8")

    # Website copies
    SITE_ASSETS.mkdir(parents=True, exist_ok=True)
    # Site logos are trimmed tight (no padding) so they fill the navbar/footer height
    for name in ("color", "white"):
        logo = variants[name][1]
        save(logo.crop(logo.getbbox()), SITE_ASSETS / f"kuber-logo-{name}.png")
    for f in ("favicon.ico", "favicon.svg", "favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"):
        shutil.copy(fav / f, SITE_PUBLIC / f)
    shutil.copy(PACK / "social" / "og-image-1200x630.png", SITE_PUBLIC / "og-image.png")

    shutil.make_archive(str(PACK), "zip", PACK.parent, PACK.name)
    print("Logo pack written to", PACK)


README = """KUBER TECHNOLOGIES - LOGO PACK
Empowering Smart Business Growth

FOLDERS
  logo/                 Transparent PNGs
    kuber-logo-*                Icon + "Kuber TECHNOLOGIES" (use this most of the time)
    kuber-logo-tagline-*        Same, with "Empowering Smart Business Growth"
    -color   Full colour, for white or light backgrounds
    -white   All white, for navy, dark or photo backgrounds
    -navy    One colour navy, for stamps, forms and single-colour print
  logo-on-background/   Ready-made JPG/PNG for Word, slides and email signatures
  icon/                 The "K" mark on its own. SVG is vector and scales to any size.
  social/               Profile pictures (1080x1080) and link preview image (1200x630)
  favicon/              Browser and phone home-screen icons
  company-kuber-intelligent-tech-systems/
                        Registered company logo, Kuber Intelligent Tech Systems (Pvt) Ltd.
                        Use on contracts, invoices, quotations, letterheads and legal documents.
                        -pvtltd  with "(PVT) Ltd."     -motto  with the company motto line

BRAND COLOURS
  Navy   #081E54   RGB 8 30 84      Icon, "Kuber"
  Blue   #1267CD   RGB 18 103 205   "TECHNOLOGIES"
  Teal   #186892   RGB 24 104 146   Tagline
  White  #FFFFFF

TYPEFACE (as used in the artwork)
  Poppins - Medium for "Kuber", SemiBold wide-spaced for TECHNOLOGIES, Light Italic for the tagline.

USAGE
  - Keep clear space around the logo at least the width of the chevron stroke x 2.
  - Do not stretch, recolour outside the palette, add shadows or place the colour logo on navy.
  - Smallest size: logo 100 px wide on screen / 30 mm in print; icon 16 px / 8 mm.

NOTE
  The icon is vector (SVG). The wordmark PNGs come from 1080 px master artwork, which is fine
  for web, documents and slides. For large print (banners, signage, vehicle branding) export
  the original design as SVG or PDF and rebuild the pack from that.
"""

if __name__ == "__main__":
    main(sys.argv[1])
