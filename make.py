"""Video mau 9:16 ~16s: cap doi meo (Bo) + tho (Mit). Chay: python make.py -> out/mau.mp4
Nhan vat/kich ban goc. PIL ve tung khung, edge-tts giong, SFX tong hop bang numpy."""
import asyncio, math, os, random, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out"); os.makedirs(OUT, exist_ok=True)
W, H, FPS, SS, SR = 1080, 1920, 24, 1.5, 24000
INK = (88, 52, 44)
FONT = "C:/Windows/Fonts/arialbd.ttf"

HUS = dict(head=(250, 170, 80), body=(250, 200, 120))
WIFE = dict(head=(255, 242, 242), body=(240, 120, 150))

# who: h = chong (Bo), w = vo (Mit)
LINES = [
    dict(scene="A", who="w", text="Anh ơi, em thấy dạo này em mập lên rồi hả?", rate="+0%", pitch="+8Hz", vol="+0%", pad=0.35),
    dict(scene="B", who="h", text="Ừ ừ.", rate="-10%", pitch="-12Hz", vol="+0%", pad=0.5),
    dict(scene="C", who="w", text="ANH NÓI GÌ CƠ?!", rate="+10%", pitch="+30Hz", vol="+40%", pad=0.4),
    dict(scene="D", who="h", text="Ý anh là, mập, mập đáng yêu!", rate="+25%", pitch="+10Hz", vol="+10%", pad=0.4),
    dict(scene="E", who="w", text="Vậy mai mua trà sữa cho em nha!", rate="+0%", pitch="+20Hz", vol="+0%", pad=0.25),
    dict(scene="E", who="h", text="Dạ.", rate="-25%", pitch="-20Hz", vol="-10%", pad=1.0),
]
VOICE = dict(w="vi-VN-HoaiMyNeural", h="vi-VN-NamMinhNeural")


# ---------- giong ----------
async def tts_all():
    for i, l in enumerate(LINES):
        p = os.path.join(OUT, f"l{i}.mp3")
        if not os.path.exists(p):
            await edge_tts.Communicate(l["text"], VOICE[l["who"]], rate=l["rate"], pitch=l["pitch"], volume=l["vol"]).save(p)


def load_wav(i):
    mp3, wav = os.path.join(OUT, f"l{i}.mp3"), os.path.join(OUT, f"l{i}.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ac", "1", "-ar", str(SR), wav], check=True)
    with wave.open(wav) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768


def build_timeline():
    asyncio.run(tts_all())
    cur = 0.0
    for i, l in enumerate(LINES):
        x = load_wav(i)
        l["x"], l["dur"] = x, len(x) / SR
        l["t0"] = cur            # bat dau doan (gom lead)
        l["start"] = cur + 0.15  # bat dau noi
        l["end"] = l["start"] + l["dur"]
        l["t1"] = l["end"] + l["pad"]
        cur = l["t1"]
        win = int(SR / FPS)
        rms = np.array([np.sqrt(np.mean(x[k:k + win] ** 2) + 1e-9) for k in range(0, len(x), win)])
        l["env"] = np.clip(rms / (np.percentile(rms, 90) + 1e-6), 0, 1)
    return cur


# ---------- ve ----------
_bg = {}
def gradient(c1, c2):
    k = (c1, c2)
    if k not in _bg:
        h, w = int(H * SS), int(W * SS)
        a = np.linspace(0, 1, h)[:, None, None]
        arr = (np.array(c1) * (1 - a) + np.array(c2) * a).astype(np.uint8)
        _bg[k] = Image.fromarray(np.repeat(arr, w, axis=1))
    return _bg[k].copy()


def S(v): return v * SS


class Pen:
    def __init__(self, img):
        self.img, self.d = img, ImageDraw.Draw(img)

    def ell(self, cx, cy, rx, ry, fill, w=8, out=INK):
        self.d.ellipse([S(cx - rx), S(cy - ry), S(cx + rx), S(cy + ry)], fill=fill, outline=out if w else None, width=int(S(w)))

    def poly(self, pts, fill, w=8):
        p = [(S(x), S(y)) for x, y in pts]
        self.d.polygon(p, fill=fill)
        if w: self.d.line(p + [p[0]], fill=INK, width=int(S(w)), joint="curve")

    def line(self, pts, w=10, fill=INK):
        self.d.line([(S(x), S(y)) for x, y in pts], fill=fill, width=int(S(w)), joint="curve")

    def rrect(self, x0, y0, x1, y1, r, fill, w=8):
        self.d.rounded_rectangle([S(x0), S(y0), S(x1), S(y1)], radius=S(r), fill=fill, outline=INK if w else None, width=int(S(w)))

    def arc(self, cx, cy, rx, ry, a0, a1, w=10):
        self.d.arc([S(cx - rx), S(cy - ry), S(cx + rx), S(cy + ry)], a0, a1, fill=INK, width=int(S(w)))

    def text(self, xy, s, size, fill=(255, 255, 255), stroke=(60, 30, 40), sw=10, anchor="mm"):
        f = ImageFont.truetype(FONT, int(S(size)))
        self.d.text((S(xy[0]), S(xy[1])), s, font=f, fill=fill, stroke_width=int(S(sw)), stroke_fill=stroke, anchor=anchor)


def wrap(s, size, maxw):
    f = ImageFont.truetype(FONT, size)
    out, cur = [], ""
    for w in s.split():
        t = (cur + " " + w).strip()
        if f.getlength(t) > maxw and cur: out.append(cur); cur = w
        else: cur = t
    return out + [cur]


def character(p, who, x, y, sc, mouth=0.0, eyes="open", look=(0, 0), tear=False, blush=True, lean=0.0):
    col = HUS if who == "h" else WIFE
    def M(lx, ly): return (x + lx * sc + lean * ly * sc * 0.0, y + ly * sc)
    def E(lx, ly, rx, ry, fill, w=8):
        cx, cy = M(lx, ly); p.ell(cx, cy, rx * sc, ry * sc, fill, w=max(1, w * sc) if w else 0)
    def P(pts): return [M(*q) for q in pts]
    # than
    E(0, 255, 150, 150, col["body"])
    if who == "h": E(0, 275, 90, 100, (255, 235, 190), 0)
    # tai
    if who == "h":
        for sgn in (-1, 1):
            p.poly(P([(sgn * 175, -70), (sgn * 150, -235), (sgn * 55, -165)]), col["head"], w=max(1, 8 * sc))
            p.poly(P([(sgn * 150, -95), (sgn * 138, -190), (sgn * 85, -150)]), (255, 190, 190), w=0)
    else:
        for sgn in (-1, 1):
            E(sgn * 85, -300, 42, 135, col["head"]); E(sgn * 85, -295, 20, 95, (255, 190, 205), 0)
    E(0, 0, 215, 185, col["head"])
    if who == "h":
        for dx in (-45, 0, 45): p.line([M(dx, -185), M(dx * 0.8, -135)], w=max(1, 10 * sc))
    else:  # no
        p.poly(P([(105, -150), (215, -215), (215, -95)]), (230, 50, 70), w=max(1, 6 * sc))
        p.poly(P([(105, -150), (0, -215), (0, -95)]), (230, 50, 70), w=max(1, 6 * sc))
        E(105, -150, 22, 22, (200, 30, 55), 5)
    # ma
    if blush:
        for sgn in (-1, 1): E(sgn * 140, 60, 38, 24, (255, 150, 160), 0)
    # mat
    for sgn in (-1, 1):
        ex, ey = sgn * 85, -15
        if eyes in ("open", "angry", "down", "half"):
            E(ex, ey, 50, 60, (255, 255, 255)); lx, ly = look
            if eyes == "down": lx, ly = 0, 26
            E(ex + lx, ey + ly, 20, 24, INK, 0)
            if eyes == "angry":
                p.line([M(ex - sgn * 55, ey - 95), M(ex + sgn * (-5), ey - 38)] if False else [M(ex + sgn * 60, ey - 95), M(ex - sgn * 45, ey - 40)], w=max(1, 18 * sc))
            if eyes in ("half", "down"):
                cx, cy = M(ex, ey)
                p.d.pieslice([S(cx - 52 * sc), S(cy - 62 * sc), S(cx + 52 * sc), S(cy + 62 * sc)], 180, 360, fill=col["head"], outline=None)
                p.line([M(ex - 52, ey), M(ex + 52, ey)], w=max(1, 8 * sc))
        elif eyes == "wide":
            E(ex, ey, 60, 72, (255, 255, 255)); E(ex + look[0], ey + look[1], 12, 14, INK, 0)
        elif eyes == "happy":
            cx, cy = M(ex, ey + 10); p.arc(cx, cy, 45 * sc, 40 * sc, 200, 340, w=max(1, 14 * sc))
        elif eyes == "cry":
            cx, cy = M(ex, ey - 10); p.arc(cx, cy, 45 * sc, 35 * sc, 20, 160, w=max(1, 14 * sc))
            if tear:
                E(ex, ey + 70, 14, 60, (120, 200, 255), 0)
    # mom
    mx, my = M(0, 100)
    if eyes == "happy" and mouth < 0.1:
        p.arc(mx, my - 15 * sc, 50 * sc, 40 * sc, 20, 160, w=max(1, 10 * sc))
    elif mouth < 0.08:
        if eyes in ("cry",): p.arc(mx, my + 10 * sc, 40 * sc, 25 * sc, 200, 340, w=max(1, 10 * sc))
        else: p.line([M(-30, 100), M(0, 108), M(30, 100)], w=max(1, 9 * sc))
    else:
        E(0, 100, 38 + 12 * mouth, 8 + 44 * mouth, (170, 40, 50), 7)
    E(0, 62, 16, 11, INK, 0)  # mui


def wide_bg(p, wall, floor, sofa=True):
    p.img.paste(gradient(wall, tuple(int(c * 0.93) for c in wall)).crop((0, 0, int(W * SS), int(1250 * SS))), (0, 0))
    p.d.rectangle([0, S(1250), S(W), S(H)], fill=floor)
    p.d.line([0, S(1250), S(W), S(1250)], fill=INK, width=int(S(8)))
    p.rrect(700, 250, 1000, 520, 20, (255, 255, 255)); p.rrect(720, 270, 980, 500, 10, (150, 210, 240))
    p.ell(850, 420, 60, 40, (255, 255, 230), 0)


def sparkle(p, cx, cy, r, col=(255, 240, 120)):
    p.poly([(cx, cy - r), (cx + r * .25, cy - r * .25), (cx + r, cy), (cx + r * .25, cy + r * .25), (cx, cy + r), (cx - r * .25, cy + r * .25), (cx - r, cy), (cx - r * .25, cy - r * .25)], col, w=0)


def heart(p, cx, cy, r, col=(255, 120, 160)):
    p.ell(cx - r * .5, cy - r * .3, r * .55, r * .55, col, 0); p.ell(cx + r * .5, cy - r * .3, r * .55, r * .55, col, 0)
    p.poly([(cx - r * 1.0, cy - r * .1), (cx + r * 1.0, cy - r * .1), (cx, cy + r * 1.0)], col, w=0)


def mouth_amp(line, t):
    if not (line["start"] <= t < line["end"]): return 0.0
    k = int((t - line["start"]) * FPS)
    return float(line["env"][min(k, len(line["env"]) - 1)])


def frame(t, total):
    # chon doan
    li = next((l for l in LINES if l["t0"] <= t < l["t1"]), LINES[-1])
    sc_id = li["scene"]
    first = next(l for l in LINES if l["scene"] == sc_id)
    tl = t - first["t0"]
    pop = 1 + 0.10 * max(0.0, 1 - tl / 0.18) * math.cos(tl * 30) - 0.1 * max(0.0, 1 - tl / 0.12)
    zoom = 1 + 0.03 * tl
    amp = {"w": 0.0, "h": 0.0}
    for l in LINES:
        amp[l["who"]] = max(amp[l["who"]], mouth_amp(l, t)) if l["scene"] == sc_id else amp[l["who"]]
    rng = random.Random(int(t * FPS))
    bob = lambda w: 8 * math.sin(t * 14) * (1 if amp[w] > 0.1 else 0.3)
    img = Image.new("RGB", (int(W * SS), int(H * SS)))
    p = Pen(img)
    cap, capstyle = li["text"], "norm"

    if sc_id == "A":
        wide_bg(p, (255, 236, 175), (160, 205, 125))
        p.rrect(40, 820, 1040, 1380, 60, (205, 120, 70))      # lung sofa
        character(p, "w", 320, 1010 + bob("w"), 0.82 * pop, amp["w"], "open", look=(8, 0))
        character(p, "h", 770, 1030, 0.82, amp["h"], "half", look=(0, 8))
        p.rrect(690, 1180, 850, 1330, 14, (40, 40, 60)); p.rrect(700, 1190, 840, 1320, 10, (110, 170, 230), w=0)  # dt
        p.rrect(40, 1230, 1040, 1520, 60, (230, 140, 85))     # dem ghe
        p.rrect(120, 1270, 960, 1290, 10, (245, 175, 120), w=0)
    elif sc_id == "B":
        p.img.paste(gradient((190, 215, 245), (120, 150, 210)), (0, 0))
        character(p, "h", 540, 880, 1.55 * zoom, amp["h"], "down", lean=0)
        p.rrect(330, 1480, 750, 1900, 40, (40, 40, 60)); p.rrect(350, 1500, 730, 1880, 30, (130, 190, 255), w=0)
        p.text((540, 1690), "VIDEO MÈO", 56, (255, 255, 255), (30, 60, 120), 6)
        capstyle = "norm"
    elif sc_id == "C":
        p.d.rectangle([0, 0, S(W), S(H)], fill=(255, 120, 80))
        for k in range(24):
            a0, a1 = k * math.tau / 24 + t * 0.4, (k + 0.5) * math.tau / 24 + t * 0.4
            p.d.polygon([(S(540), S(800)), (S(540 + 2600 * math.cos(a0)), S(800 + 2600 * math.sin(a0))), (S(540 + 2600 * math.cos(a1)), S(800 + 2600 * math.sin(a1)))], fill=(255, 160, 100))
        sx, sy = rng.uniform(-14, 14), rng.uniform(-14, 14)
        character(p, "w", 540 + sx, 860 + sy, 1.6 * pop, max(amp["w"], 0.15 if t < li["end"] else 0), "angry")
        p.text((540 + sx, 1520 + sy), "ANH NÓI", 150, (255, 235, 70), (110, 20, 20), 14)
        p.text((540 + sx, 1670 + sy), "GÌ CƠ?!", 150, (255, 235, 70), (110, 20, 20), 14)
        cap = ""
    elif sc_id == "D":
        p.img.paste(gradient((215, 245, 215), (140, 200, 160)), (0, 0))
        tx = 7 * math.sin(t * 55)
        character(p, "h", 540 + tx, 880, 1.45 * pop, amp["h"], "wide", look=(rng.uniform(-10, 10), 0))
        for k in range(4):
            ph = (tl * 1.4 + k * 0.27) % 1
            sx2 = 540 + (-1) ** k * (260 + 40 * k)
            p.ell(sx2, 700 + ph * 260, 20, 32, (130, 205, 255), 5)
        p.text((540, 1600), "!!!", 190, (255, 90, 90), (90, 20, 20), 14)
        cap = li["text"]
    else:  # E
        p.img.paste(gradient((255, 205, 225), (255, 150, 190)), (0, 0))
        r2 = random.Random(7)
        for k in range(8):
            sparkle(p, r2.randint(80, 1000), r2.randint(150, 800) + 20 * math.sin(t * 4 + k), 30 + 14 * math.sin(t * 6 + k))
        for k in range(5): heart(p, r2.randint(80, 1000), (r2.randint(300, 1500) - tl * 70) % 1500 + 200, 28)
        e2 = t >= LINES[5]["t0"]
        character(p, "w", 330, 1010 + bob("w"), 1.12 * pop, amp["w"], "happy")
        character(p, "h", 790, 1290, 0.6, amp["h"], "cry" if e2 else "wide", tear=e2)
        wx, wy = 790, 1620
        p.rrect(wx - 110, wy - 70, wx + 110, wy + 70, 18, (150, 95, 60)); p.rrect(wx - 90, wy - 50, wx + 90, wy + 10, 10, (235, 225, 190), w=5)
        p.text((wx, wy + 35), "0đ", 52, (255, 255, 255), (80, 40, 20), 6)
        if e2:
            p.ell(790, 1480 + 0, 4, 4, (120, 200, 255), 0)
        cap = li["text"] if t < LINES[5]["t0"] else "Dạ..."

    if cap:
        size = 74
        ls = wrap(cap, size, 820)
        y0 = 1560 - (len(ls) - 1) * 45 if sc_id in "ADE" else 1560
        if sc_id == "B": y0 = 1250
        if sc_id == "D": y0 = 1250
        for k, s in enumerate(ls):
            p.text((540, y0 + k * 95), s, size, (255, 255, 255), (60, 30, 40), 10)
    # chuyen canh: flash trang
    if tl < 0.08: img = Image.blend(img, Image.new("RGB", img.size, (255, 255, 255)), 0.5 * (1 - tl / 0.08))
    return img.resize((W, H), Image.LANCZOS)


# ---------- SFX ----------
def tone(f0, f1, dur, vol=0.4, decay=5.0):
    n = int(SR * dur); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR
    return (np.sin(ph) * np.exp(-decay * t / dur) * vol).astype(np.float32)


def noise(dur, vol=0.3, decay=8):
    n = int(SR * dur); r = np.random.RandomState(1).randn(n).astype(np.float32)
    return r * np.exp(-decay * np.arange(n) / n) * vol


def mix(total):
    out = np.zeros(int((total + 0.5) * SR), np.float32)
    def put(t, a):
        i = int(t * SR); out[i:i + len(a)] += a[: len(out) - i]
    for l in LINES: put(l["start"], l["x"] * 0.95)
    firsts = {}
    for l in LINES: firsts.setdefault(l["scene"], l["t0"])
    for sc, t0 in firsts.items(): put(t0, tone(700, 250, 0.12, 0.25, 6))   # pop chuyen canh
    put(firsts["C"], tone(90, 50, 0.5, 0.7, 4)); put(firsts["C"], noise(0.3, 0.35))
    put(firsts["C"] + 0.05, tone(1200, 900, 0.25, 0.12, 5))
    put(firsts["D"] + 0.3, tone(300, 120, 0.18, 0.3, 4))                    # ung
    put(firsts["E"], tone(1318, 1318, 0.6, 0.25, 4)); put(firsts["E"], tone(1760, 1760, 0.6, 0.2, 5))
    e2 = LINES[5]["end"] + 0.1
    for k, f in enumerate((392, 370, 349, 311)): put(e2 + k * 0.28, tone(f, f * 0.97, 0.3 if k < 3 else 0.6, 0.22, 3))
    m = max(1.0, float(np.abs(out).max()))
    return (out / m * 0.9)


def main():
    total = build_timeline() + 0.2
    a = (mix(total) * 32767).astype(np.int16)
    wav = os.path.join(OUT, "mix.wav")
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())
    mp4 = os.path.join(OUT, "mau.mp4")
    pr = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-i", wav, "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-shortest", mp4], stdin=subprocess.PIPE)
    n = int(total * FPS)
    for k in range(n):
        pr.stdin.write(frame(k / FPS, total).tobytes())
        if k % 48 == 0: print(k, "/", n, flush=True)
    pr.stdin.close(); pr.wait()
    for k, tt in enumerate([0.5, firsts_t("B") + 0.3, firsts_t("C") + 0.4, firsts_t("D") + 0.5, firsts_t("E") + 0.6, LINES[5]["end"] + 0.4]):
        frame(tt, total).resize((360, 640)).save(os.path.join(OUT, f"f{k}.png"))
    print("ok", total, mp4)


def firsts_t(sc): return next(l["t0"] for l in LINES if l["scene"] == sc)


if __name__ == "__main__":
    main()
