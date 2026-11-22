from PIL import Image, ImageDraw, ImageFont
import numpy as np

NAVY = (11, 31, 58)
src = Image.open(r"D:\veyra_website\veyra_logo.PNG").convert("L")
L = np.asarray(src).astype(float)
a = np.clip((215 - L) / (215 - 70), 0, 1)
ys, xs = np.where(a > 0.5)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()


def white(box):
    bx0, by0, bx1, by1 = box
    sub = a[by0:by1, bx0:bx1]
    out = np.zeros(sub.shape + (4,), dtype=np.uint8)
    out[..., :3] = 255
    out[..., 3] = (sub * 255).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


pad = 6
logo = white((x0 - pad, y0 - pad, x1 + pad, y1 + pad))
w = 900
logo = logo.resize((w, round(logo.height * w / logo.width)), Image.LANCZOS)
# white-on-transparent; the site renders it black with CSS `brightness-0`
logo.save(r"D:\veyra_website\public\logo-white.png", optimize=True)

# V mark only: cut off the 'e' that overlaps in x
a[395:, 536:] = 0
mark = white((x0 - pad, y0 - pad, 552, y1 + pad))


def icon(size):
    im = Image.new("RGBA", (size, size), NAVY + (255,))
    m = mark.copy()
    t = int(size * 0.62)
    m = m.resize((t, round(m.height * t / m.width)), Image.LANCZOS)
    im.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return im


icon(512).save(r"D:\veyra_website\public\icon-512.png", optimize=True)
icon(180).save(r"D:\veyra_website\public\apple-touch-icon.png", optimize=True)
icon(64).save(r"D:\veyra_website\public\favicon.png", optimize=True)

# OG image: white canvas, black logo, navy accent
og = Image.new("RGB", (1200, 630), (255, 255, 255))
d = ImageDraw.Draw(og)
for gx in range(0, 1200, 60):
    d.line([(gx, 0), (gx, 630)], fill=(241, 245, 249))
for gy in range(0, 630, 60):
    d.line([(0, gy), (1200, gy)], fill=(241, 245, 249))
lg = logo.resize((360, round(logo.height * 360 / logo.width)), Image.LANCZOS)
black = Image.new("RGBA", lg.size, (0, 0, 0, 255))
black.putalpha(lg.getchannel("A"))
og.paste(black, (80, 90), black)


def font(n, s):
    try:
        return ImageFont.truetype(r"C:\Windows\Fonts\%s" % n, s)
    except Exception:
        return ImageFont.load_default()


fb = font("segoeuib.ttf", 68)
fr = font("segoeui.ttf", 30)
d.text((80, 250), "Stop leaving rebates", font=fb, fill=(10, 15, 28))
d.text((80, 330), "on the table.", font=fb, fill=(10, 15, 28))
d.text((80, 440), "AI-powered rebate recovery for wholesale distributors.", font=fr, fill=(71, 85, 105))
d.rectangle([80, 500, 200, 506], fill=NAVY)
d.text((80, 530), "veyrarecover.com", font=fr, fill=NAVY)
og.save(r"D:\veyra_website\public\og.png", optimize=True)
