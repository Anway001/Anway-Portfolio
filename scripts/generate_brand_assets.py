"""Generate raster brand assets for the portfolio.

Outputs:
  public/images/og-cover.png   1200x630 Open Graph / Twitter card image
  app/favicon.ico              multi-size favicon (16, 32, 48, 64)
  app/apple-icon.png           180x180 iOS home-screen icon

Run with a Python that has Pillow installed, e.g.:
    D:\\Projects\\AI_INterviwer\\.venv\\Scripts\\python.exe scripts\\generate_brand_assets.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(r"C:\Windows\Fonts")

INK_950 = "#080d18"
INK_900 = "#0b111d"
INK_850 = "#101827"
INK_700 = "#1c283c"
INK_600 = "#283750"
PAPER = "#e8eef4"
MUTED = "#93a4b8"
FAINT = "#697b90"
ACCENT = "#6ea8fe"
ACCENT_SOFT = "#9fc2ff"

# Windows font files with cross-platform fallbacks.
FONT_CANDIDATES = {
    "sans": ["segoeui.ttf", "DejaVuSans.ttf", "Arial.ttf"],
    "sans_bold": ["segoeuib.ttf", "DejaVuSans-Bold.ttf", "Arialbd.ttf"],
    "sans_semibold": ["seguisb.ttf", "segoeuib.ttf", "DejaVuSans-Bold.ttf", "Arialbd.ttf"],
    "mono": ["consola.ttf", "DejaVuSansMono.ttf", "cour.ttf"],
    "serif_italic": ["georgiai.ttf", "DejaVuSerif-Italic.ttf", "timesi.ttf"],
}


def load_font(kind: str, size: int) -> ImageFont.FreeTypeFont:
    for name in FONT_CANDIDATES[kind]:
        for folder in (FONTS, Path("/usr/share/fonts/truetype/dejavu"), Path("/Library/Fonts")):
            candidate = folder / name
            if candidate.exists():
                return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.load_default()


def fit_font(kind: str, text: str, max_width: int, start_size: int) -> ImageFont.FreeTypeFont:
    size = start_size
    while size > 12:
        font = load_font(kind, size)
        if font.getlength(text) <= max_width:
            return font
        size -= 1
    return load_font(kind, size)


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def make_og_cover() -> None:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), INK_950)

    # Soft blue / indigo glows on the dark navy base.
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((700, -220, 1500, 430), fill=(47, 111, 237, 150))
    gd.ellipse((-260, 200, 520, 760), fill=(99, 102, 241, 95))
    gd.ellipse((180, -260, 760, 220), fill=(56, 132, 255, 55))
    glow = glow.filter(ImageFilter.GaussianBlur(110))
    img = Image.alpha_composite(img.convert("RGBA"), glow)

    # Faint blueprint grid.
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid)
    for x in range(0, W, 44):
        grid_draw.line([(x, 0), (x, H)], fill=(148, 176, 206, 14), width=1)
    for y in range(0, H, 44):
        grid_draw.line([(0, y), (W, y)], fill=(148, 176, 206, 14), width=1)
    img = Image.alpha_composite(img, grid)

    draw = ImageDraw.Draw(img)

    # Monogram + top kicker.
    rounded(draw, (72, 60, 130, 118), 14, fill=INK_850, outline=INK_600, width=2)
    monogram_font = load_font("sans_bold", 24)
    draw.text((101, 89), "AK", font=monogram_font, fill=PAPER, anchor="mm")

    kicker_font = load_font("sans_semibold", 16)
    url_font = load_font("mono", 16)
    draw.text((148, 66), "PORTFOLIO  ·  BACKEND & AI", font=kicker_font, fill=MUTED)
    draw.text((148, 92), "anway-portfolio.vercel.app", font=url_font, fill=ACCENT)

    # Name and role.
    name_font = fit_font("sans_bold", "Anway Kharsamble", 700, 76)
    draw.text((68, 168), "Anway Kharsamble", font=name_font, fill=PAPER)
    role_font = fit_font("sans_semibold", "Backend Developer | AI/ML Enthusiast", 700, 36)
    draw.text((72, 280), "Backend Developer | AI/ML Enthusiast", font=role_font, fill=ACCENT_SOFT)

    # Accent rule.
    rounded(draw, (72, 350, 140, 355), 2, fill=ACCENT)

    # Supporting copy.
    body_font = load_font("sans", 23)
    body_lines = [
        "I build backend systems and AI-powered applications,",
        "focusing on practical engineering, scalable APIs,",
        "and intelligent software solutions.",
    ]
    for i, line in enumerate(body_lines):
        draw.text((72, 382 + i * 32), line, font=body_font, fill=MUTED)

    # Stack chips.
    chip_font = load_font("sans_semibold", 17)
    chip_x = 72
    chip_y = 528
    for label in ["Node.js", "Express", "MongoDB", "Python", "LLM APIs"]:
        width = int(chip_font.getlength(label)) + 30
        rounded(draw, (chip_x, chip_y, chip_x + width, chip_y + 36), 18, fill=INK_850, outline=INK_600, width=2)
        draw.text((chip_x + width / 2, chip_y + 17), label, font=chip_font, fill=MUTED, anchor="mm")
        chip_x += width + 12

    # Terminal card on the right.
    card = (802, 178, 1132, 470)
    draw.rounded_rectangle(card, radius=18, fill=INK_850, outline=INK_600, width=2)
    for i, color in enumerate(("#283750", "#283750", "#283750")):
        cx = 832 + i * 20
        draw.ellipse((cx - 5, 200, cx + 5, 210), fill=color)
    draw.line([(802, 228), (1132, 228)], fill=INK_600, width=1)
    mono_font = load_font("mono", 14)
    code = [
        ("const app = express();", PAPER),
        ("app.use('/api/auth', auth);", MUTED),
        ("app.use('/api/food', food);", MUTED),
        ("", MUTED),
        ("// resume-based questions", FAINT),
        ("const qs = await llm.generate(", ACCENT_SOFT),
        ("  analysis, role);", ACCENT_SOFT),
    ]
    for i, (line, color) in enumerate(code):
        draw.text((830, 250 + i * 28), line, font=mono_font, fill=color)

    out = ROOT / "public" / "images" / "og-cover.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out, format="PNG", optimize=True)
    print(f"Wrote {out} ({out.stat().st_size} bytes)")


def make_icon_base(size: int = 256) -> Image.Image:
    scale = 4  # draw large, downsample for smooth edges
    S = size * scale
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    margin = int(S * 0.03)
    draw.rounded_rectangle(
        (margin, margin, S - margin, S - margin),
        radius=int(S * 0.22),
        fill=INK_900,
        outline=INK_600,
        width=max(2, int(S * 0.018)),
    )
    font = load_font("sans_bold", int(S * 0.42))
    draw.text((S / 2, S * 0.49), "AK", font=font, fill=PAPER, anchor="mm")
    return img.resize((size, size), Image.LANCZOS)


def make_favicon() -> None:
    icon = make_icon_base(256)
    out = ROOT / "app" / "favicon.ico"
    icon.save(out, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print(f"Wrote {out} ({out.stat().st_size} bytes)")


def make_apple_icon() -> None:
    S = 360
    img = Image.new("RGB", (S, S), INK_950)
    draw = ImageDraw.Draw(img)
    font = load_font("sans_bold", 150)
    draw.text((S / 2, S * 0.49), "AK", font=font, fill=PAPER, anchor="mm")
    img = img.resize((180, 180), Image.LANCZOS)
    out = ROOT / "app" / "apple-icon.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Wrote {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    make_og_cover()
    make_favicon()
    make_apple_icon()
