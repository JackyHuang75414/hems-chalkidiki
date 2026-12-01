"""Generate the favicon PNG/ICO set from the same geometry as app/icon.svg."""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "app"
SCALE = 64
CANVAS = 32 * SCALE

image = Image.new("RGB", (CANVAS, CANVAS), "#06263f")
draw = ImageDraw.Draw(image, "RGBA")

# Rounded navy tile and the subtle horizontal rotor line.
draw.rounded_rectangle((0, 0, CANVAS - 1, CANVAS - 1), radius=7 * SCALE, fill="#06263f")
draw.line((4 * SCALE, 16 * SCALE, 28 * SCALE, 16 * SCALE), fill=(255, 255, 255, 77), width=round(1.5 * SCALE))

# Medical cross / vertical flight-path mark.
draw.line((16 * SCALE, 6 * SCALE, 16 * SCALE, 20 * SCALE), fill="white", width=4 * SCALE)
draw.line((11 * SCALE, 11.2 * SCALE, 21 * SCALE, 11.2 * SCALE), fill="white", width=4 * SCALE)
draw.ellipse(
    (
        (16 - 2.6) * SCALE,
        (24.5 - 2.6) * SCALE,
        (16 + 2.6) * SCALE,
        (24.5 + 2.6) * SCALE,
    ),
    fill="white",
)

resampling = Image.Resampling.LANCZOS
icon = image.resize((512, 512), resampling)
icon.save(APP / "icon.png", optimize=True)
icon.resize((180, 180), resampling).save(APP / "apple-icon.png", optimize=True)
icon.save(APP / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

for name in ("favicon.ico", "icon.png", "apple-icon.png"):
    print(APP / name)
