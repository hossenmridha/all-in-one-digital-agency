# Branded OG social-share image (1200x630) — no external services needed
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import os, math

W, H = 1200, 630
img = Image.new("RGB", (W, H), (8, 8, 8))
d = ImageDraw.Draw(img)

# subtle radial glow top-right (orange)
glow = Image.new("RGB", (W, H), (8, 8, 8))
gd = ImageDraw.Draw(glow)
cx, cy, r = 1050, -40, 560
for i in range(r, 0, -6):
    a = int(90 * (1 - i / r))
    gd.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(120 + a, 40 + a // 2, 25))
glow = glow.filter(ImageFilter.GaussianBlur(90))
img = Image.blend(img, glow, 0.9)
d = ImageDraw.Draw(img)

# flowing diagonal orange ribbons on the right
rib = Image.new("RGBA", (W, H), (0, 0, 0, 0))
rd = ImageDraw.Draw(rib)
for k in range(5):
    off = k * 26
    pts = []
    for t in range(0, 101, 2):
        x = 620 + t * 6
        y = 240 + off + math.sin((t / 100) * math.pi * 1.4 + k * 0.9) * 90
        pts.append((x, y))
    rd.line(pts, fill=(255, 90 + k * 12, 54, 150 - k * 22), width=22 - k * 3)
rib = rib.filter(ImageFilter.GaussianBlur(7))
img = Image.alpha_composite(img.convert("RGBA"), rib).convert("RGB")
d = ImageDraw.Draw(img)

# fonts — Windows system fonts
def font(name, size):
    p = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", name)
    try:
        return ImageFont.truetype(p, size)
    except Exception:
        return ImageFont.load_default()

f_head = font("arialbd.ttf", 92)
f_sub = font("arialbd.ttf", 46)
f_mono = font("consola.ttf", 24)

# headline
d.text((70, 150), "ALL IN ONE", font=f_head, fill=(255, 255, 255))
d.text((70, 262), "DIGITAL AGENCY", font=f_sub, fill=(255, 90, 54))

# tagline
d.text((72, 370), "SEO  ·  WEB  ·  ADS  ·  BRAND  ·  ANALYTICS", font=f_mono, fill=(166, 166, 162))

# orange rule
d.rectangle([70, 340, 340, 344], fill=(255, 90, 54))

# bottom bar
d.rectangle([0, H - 8, W, H], fill=(255, 90, 54))
d.text((70, H - 90), "allinone / Your Growth, Our Digital Strategy", font=f_mono, fill=(120, 120, 116))

img.save("assets/img/og-image.png", optimize=True)
print("saved", os.path.getsize("assets/img/og-image.png") // 1024, "KB")
