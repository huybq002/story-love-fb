"""python gen.py ep1 ep2 ...  -> remotion/public/<ep>/timeline.json + mix.wav
Giong edge-tts + SFX tong hop. Moi dong co the co: text (noi), dur (dong cam), sfx=[(ten, giay)], phone=True (giong qua dien thoai)."""
import shutil
import asyncio, hashlib, json, os, subprocess, sys, time, wave
import numpy as np
try: import edge_tts
except ImportError: edge_tts = None   # chi can khi TTS=edge
from episodes import EPISODES, AMB
from films import FILMS, AMBF
EPISODES = {**EPISODES, **FILMS}
AMB = {**AMB, **AMBF}
from music import build_music, tu_dong, tu_dong_phim

HERE = os.path.dirname(os.path.abspath(__file__))
SR, FPS = 24000, 24
VOICE = dict(w="vi-VN-HoaiMyNeural", h="vi-VN-NamMinhNeural", g="vi-VN-HoaiMyNeural")
SKIP = ("mood", "x", "rate", "pitch", "vol", "pad", "dur", "sfx", "phone", "nhac", "am", "kc", "kk", "bpm")


# ---------------------------------------------------------------- cam xuc: doi toc do/cao do/to nho + duong ngu dieu + rung giong
import re
def _num(v): return int(re.sub(r"[^0-9+-]", "", v) or 0)
def _fmt(v, u): return f"{v:+d}{u}"
# ten: (d_rate %, d_pitch Hz, d_vol %, rise (ngu dieu cuoi cau), sing (nhun nhay), vibrato Hz-depth, saturation, mem)
MOODS = dict(
    nung=(-14, 16, -4, 0.16, 0.045, 0.6, 0.0, True),    # nung nich: cham, cao, keo dai, len giong cuoi
    gian=(12, 6, 28, -0.05, 0.0, 0.0, 2.2, False),      # tuc gian: nhanh, to, gat, hoi mang
    don=(-16, -4, -8, -0.12, 0.0, 0.0, 0.0, True),      # doi: cham, xuong giong, nho
    nghi=(-8, 4, 0, 0.14, 0.0, 0.0, 0.0, False),        # nghi ngo: len giong cuoi cau
    hoang=(22, 16, 8, 0.10, 0.0, 1.0, 0.0, False),      # hoang hot: nhanh, cao, run
    diu=(-12, -2, -8, -0.03, 0.02, 0.3, 0.0, True),     # diu dang
    vui=(6, 12, 6, 0.08, 0.05, 0.0, 0.0, False),        # vui: nhun nhay
    lanh=(-10, -12, -4, -0.05, 0.0, 0.0, 0.0, False),   # lanh lung: thap, deu
    buon=(-20, -8, -10, -0.14, 0.0, 0.3, 0.0, True),    # buon: cham, tut xuong
)


def shape(x, mood):
    """Uon ngu dieu bang bien thien toc do doc (giu nguyen do dai), them rung/mang/mem."""
    _, _, _, rise, sing, vib, sat, soft = MOODS[mood]
    n = len(x)
    if n < 2000: return x
    v = np.linspace(0, 1, n)
    sp = 1 + rise * np.clip((v - 0.7) / 0.3, 0, 1) ** 2 + sing * np.sin(2 * np.pi * v * max(2, n / SR * 1.8))
    sp += 0.012 * np.sin(2 * np.pi * v * n / SR * 0.5)
    pos = np.cumsum(sp); pos = (pos - pos[0]) / (pos[-1] - pos[0]) * (n - 1)
    if vib: pos = pos + 14 * vib * np.sin(2 * np.pi * 5.5 * np.arange(n) / SR)
    y = np.interp(np.clip(pos, 0, n - 1), np.arange(n), x).astype(np.float32)
    if sat: y = np.tanh(y * sat * 3) / np.tanh(sat * 3) * 0.9
    if soft: y = np.convolve(y, [0.25, 0.5, 0.25], "same").astype(np.float32)
    return y


async def tts(l, path):
    for k in range(5):
        try:
            await edge_tts.Communicate(l["text"], VOICE[l["who"]], rate=l["rate"], pitch=l["pitch"], volume=l["vol"]).save(path)
            if os.path.getsize(path) > 1000: return
        except Exception as e:
            print("tts retry", k, str(e)[:80]); time.sleep(2)
    raise SystemExit("tts fail: " + l["text"])


# ---------------------------------------------------------------- SFX tong hop
def tone(f0, f1, dur, vol=0.4, decay=5.0):
    n = int(SR * dur); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR
    return (np.sin(ph) * np.exp(-decay * t / dur) * vol).astype(np.float32)


def noise(dur, vol=0.3, decay=8, seed=1):
    n = int(SR * dur); r = np.random.RandomState(seed).randn(n).astype(np.float32)
    return r * np.exp(-decay * np.arange(n) / n) * vol


def lp(x, m): return np.convolve(x, np.ones(m) / m, "same").astype(np.float32)
def cat(*a, gap=0.0):
    out = []
    for x in a: out += [x, np.zeros(int(SR * gap), np.float32)]
    return np.concatenate(out)
def ad(*a):
    n = max(len(x) for x in a); o = np.zeros(n, np.float32)
    for x in a: o[:len(x)] += x
    return o
def mixin(base, x, t=0.0):
    i = int(t * SR); n = max(0, min(len(x), len(base) - i)); base[i:i + n] += x[:n]; return base


def s_whoosh(): n = noise(0.5, 0.5, 0, 2); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2; return lp(n, 14) * e * 2.2
def s_hit(): return ad(tone(120, 45, 0.35, 0.9, 6), noise(0.15, 0.5, 12))
def s_bonk(): return ad(tone(260, 130, 0.25, 0.7, 7), tone(520, 260, 0.18, 0.3, 9))
def s_ding(): return ad(tone(1318, 1318, 0.6, 0.3, 4), tone(1760, 1760, 0.6, 0.22, 5))
def s_pop(): return tone(500, 900, 0.08, 0.5, 8)
def s_boing():
    n = int(SR * 0.6); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(260 + 120 * np.sin(2 * np.pi * 11 * t)) / SR
    return (np.sin(ph) * np.exp(-4 * t / 0.6) * 0.5).astype(np.float32)
def s_knock(): return cat(tone(180, 90, 0.12, 0.7, 7), tone(180, 90, 0.12, 0.7, 7), gap=0.12)
def s_ring(): return np.concatenate([np.concatenate([tone(1800, 1800, 0.07, 0.35, 1), np.zeros(int(SR * 0.05), np.float32)]) for _ in range(10)])
def s_buzz(): n = int(SR * 0.6); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * 110 * t)) * 0.3 * (t < 0.5)).astype(np.float32)
def s_tick(): return tone(1500, 1500, 0.04, 0.4, 12)
def s_snore(): n = noise(1.4, 0.8, 0, 5); e = (np.sin(np.linspace(0, 2 * np.pi, len(n)) - 1.2) > 0) * np.sin(np.linspace(0, 2 * np.pi, len(n))) ** 2; return lp(n, 30) * e * 2.0
def s_sizzle(): n = noise(1.3, 0.5, 1.5, 6); return (n - lp(n, 8)) * 0.8
def s_water(): n = noise(1.8, 0.7, 1.2, 7); return lp(n, 5) * (1 + 0.4 * np.sin(np.linspace(0, 60, len(n)))) * 1.2
def s_honk(): t = np.arange(int(SR * 0.7)) / SR; return ((np.sign(np.sin(2 * np.pi * 330 * t)) + np.sign(np.sin(2 * np.pi * 415 * t))) * 0.12 * (t < 0.55)).astype(np.float32)
def s_cheer(): n = noise(1.8, 0.9, 0.6, 8); return lp(n, 9) * (0.6 + 0.4 * np.sin(np.linspace(0, 40, len(n)))) * 1.6
def s_gasp(): n = noise(0.3, 0.6, 0, 9); return lp(n, 10) * np.linspace(0, 1, len(n)) ** 2
def s_power(): return tone(300, 40, 0.8, 0.6, 3)
def s_sparkle(): return cat(tone(1568, 1568, 0.2, 0.2, 5), tone(2093, 2093, 0.2, 0.2, 5), tone(2637, 2637, 0.4, 0.2, 4), gap=0.08)
def s_type(): return np.concatenate([np.concatenate([noise(0.03, 0.4, 10, i), np.zeros(int(SR * (0.05 + 0.04 * (i % 3))), np.float32)]) for i in range(10)])
def s_te(): n = int(SR * 0.42); t = np.arange(n) / SR; x = np.sign(np.sin(2 * np.pi * 196 * t)) + 0.7 * np.sign(np.sin(2 * np.pi * 247 * t)); return (x * 0.2 * (1 + 0.3 * np.sin(2 * np.pi * 26 * t))).astype(np.float32)
def s_sneeze():
    a = noise(0.28, 0.3, 0, 21) * np.linspace(0, 1, int(SR * 0.28)) ** 2; b = noise(0.35, 0.9, 5, 22)
    return np.concatenate([a, np.zeros(int(SR * 0.06), np.float32), b]).astype(np.float32)
def s_shutter(): return cat(noise(0.04, 0.8, 12, 23), noise(0.06, 0.7, 10, 24), gap=0.05)
def s_beep(): return tone(1900, 1900, 0.09, 0.4, 1.5)
def s_step(): return cat(tone(90, 60, 0.1, 0.3, 8), tone(80, 55, 0.1, 0.3, 8), tone(90, 60, 0.1, 0.3, 8), gap=0.3)
def s_splash(): return lp(noise(0.7, 0.9, 3, 11), 4) * 1.5
def s_wash(): n = noise(2.0, 0.6, 0, 12); t = np.arange(len(n)) / SR; return lp(n, 40) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t)) * 1.4
def s_gavel(): return ad(tone(200, 110, 0.18, 0.9, 9), noise(0.05, 0.6, 10, 3), tone(420, 300, 0.1, 0.3, 10))
def s_dish(): return ad(tone(2400, 2200, 0.3, 0.25, 6), tone(3100, 2900, 0.25, 0.2, 7), noise(0.25, 0.5, 6, 13), tone(1800, 1500, 0.4, 0.2, 5))
def s_thunder(): n = noise(1.8, 0.9, 2, 14); return lp(n, 60) * 2.2 * np.minimum(1, np.arange(len(n)) / (SR * 0.15))
def s_creak(): n = int(SR * 1.0); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(220 + 90 * np.sin(2 * np.pi * 3 * t) + 60 * t) / SR; return (np.sign(np.sin(ph)) * 0.12 * np.sin(np.pi * t)).astype(np.float32)
def s_heart(): return cat(tone(70, 45, 0.15, 0.9, 6), tone(60, 40, 0.15, 0.6, 6), gap=0.12)
def s_nav(): return cat(tone(880, 880, 0.18, 0.3, 3), tone(1175, 1175, 0.3, 0.3, 3), gap=0.02)
def s_slap(): return ad(noise(0.09, 0.9, 6, 15), tone(300, 120, 0.12, 0.6, 7))
def s_squeak(): return tone(1400, 2200, 0.15, 0.3, 4)
def s_wind(): n = noise(1.6, 0.6, 0, 16); t = np.arange(len(n)) / SR; return lp(n, 18) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.2 * t)) * 1.6
def s_whistle(): t = np.arange(int(SR * 0.5)) / SR; return (np.sin(2 * np.pi * 2900 * t + 6 * np.sin(2 * np.pi * 38 * t)) * 0.4 * (t < 0.42)).astype(np.float32)
def s_stamp(): return ad(tone(140, 60, 0.18, 0.9, 9), noise(0.06, 0.6, 14, 5))
def s_cash(): return cat(tone(2093, 2093, 0.08, 0.3, 4), tone(2637, 2637, 0.4, 0.3, 4), gap=0.05)
def s_ping(): return cat(tone(1568, 1568, 0.12, 0.3, 6), tone(2093, 2093, 0.25, 0.28, 5), gap=0.04)
def s_bell(): return ad(tone(2637, 2600, 0.7, 0.25, 4), tone(3520, 3480, 0.5, 0.12, 5), tone(1760, 1740, 0.8, 0.12, 4))
def s_crush(): return ad(noise(0.25, 0.9, 7, 21), tone(220, 90, 0.2, 0.5, 8), tone(2800, 1800, 0.12, 0.25, 10))
def s_freeze(): return cat(tone(900, 300, 0.35, 0.4, 3), tone(150, 150, 0.5, 0.25, 2), gap=0.0)
SFX = dict(te=s_te, sneeze=s_sneeze, shutter=s_shutter, beep=s_beep, stamp=s_stamp, cash=s_cash, whistle=s_whistle, ping=s_ping, bell=s_bell, crush=s_crush, freeze=s_freeze, whoosh=s_whoosh, hit=s_hit, bonk=s_bonk, ding=s_ding, pop=s_pop, boing=s_boing, knock=s_knock, ring=s_ring, buzz=s_buzz, tick=s_tick, snore=s_snore,
           sizzle=s_sizzle, water=s_water, honk=s_honk, cheer=s_cheer, gasp=s_gasp, power=s_power, sparkle=s_sparkle, type=s_type, step=s_step, splash=s_splash, wash=s_wash, gavel=s_gavel, dish=s_dish, thunder=s_thunder, creak=s_creak, heart=s_heart, nav=s_nav, slap=s_slap, squeak=s_squeak, wind=s_wind)


# ---- Hau xu ly SFX: loc thong thap, fade vao/ra, chuan hoa dinh, de am thanh mem, khong choi tai ----
def fft_lp(x, fc, order=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** (2 * order)), len(x)).astype(np.float32)


def fft_hp(x, fc):
    return (x - fft_lp(x, fc, 2)).astype(np.float32)


SOFT = dict(te=(1700, 0.3), sneeze=(3000, 0.4), shutter=(3800, 0.35), beep=(3500, 0.25), stamp=(900, 0.4), cash=(4800, 0.25), whistle=(3400, 0.2), ping=(4200, 0.28), bell=(4800, 0.28), crush=(2200, 0.35), freeze=(1200, 0.3), whoosh=(1600, 0.28), hit=(1400, 0.45), bonk=(2800, 0.4), ding=(4500, 0.35), pop=(3200, 0.35), boing=(3200, 0.35), knock=(1700, 0.4), ring=(2600, 0.25), buzz=(1300, 0.22),
            tick=(2800, 0.25), snore=(800, 0.3), sizzle=(3000, 0.14), water=(1100, 0.16), honk=(2000, 0.22), cheer=(1800, 0.22), gasp=(1400, 0.2), power=(1400, 0.35), sparkle=(4800, 0.3),
            type=(2800, 0.22), step=(600, 0.3), splash=(1800, 0.25), wash=(1200, 0.16), gavel=(1700, 0.4), dish=(4200, 0.25), thunder=(500, 0.4), creak=(1600, 0.2), heart=(280, 0.4),
            nav=(3800, 0.3), slap=(2300, 0.3), squeak=(3000, 0.22), wind=(800, 0.18))


# phim dài từ tập 4: các tiếng kim loại hạ nhỏ, bớt the thé (đo ở tập 4 bản 1: gắt hơn lời nói)
SOFT_PHIM = dict(sparkle=(3000, 0.13), cash=(2600, 0.08), bell=(2800, 0.1), dish=(2600, 0.14), ding=(3000, 0.14), squeak=(2400, 0.14), beep=(2600, 0.16), ring=(2400, 0.14), shutter=(2600, 0.2), tick=(2200, 0.16))


def post(name, x, phim=False):
    fc, pk = SOFT_PHIM.get(name) if phim and name in SOFT_PHIM else SOFT.get(name, (3500, 0.3))
    x = fft_lp(np.asarray(x, np.float32), fc)
    if name in ("whoosh", "sizzle", "water", "wash", "cheer", "wind", "splash", "gasp"): x = fft_hp(x, 150)
    n_in, n_out = int(0.008 * SR), min(len(x) // 2, int(0.08 * SR))
    if len(x) > n_in + n_out:
        x[:n_in] *= np.linspace(0, 1, n_in); x[-n_out:] *= np.linspace(1, 0, n_out) ** 1.5
    peak = float(np.abs(x).max()) + 1e-6
    return (x / peak * pk).astype(np.float32)


def outro(kind, mix, t):
    if kind == "sad":
        for k, f in enumerate((392, 370, 349, 311)): mixin(mix, tone(f, f * 0.97, 0.3 if k < 3 else 0.6, 0.22, 3), t + k * 0.28)
    elif kind == "warm":
        for k, f in enumerate((523, 659, 784, 1047)): mixin(mix, tone(f, f, 0.9, 0.2, 3) + tone(f * 2, f * 2, 0.9, 0.06, 4), t + k * 0.22)


def ambience(kind, dur):
    n = int(SR * dur); r = np.random.RandomState(4).randn(n).astype(np.float32); t = np.arange(n) / SR
    if kind == "rain": return (r - lp(r, 6)) * 0.05
    if kind == "crowd": return lp(r, 24) * (0.9 + 0.5 * np.sin(2 * np.pi * 0.7 * t)) * 0.5
    if kind == "night": return (np.sin(2 * np.pi * 55 * t) * 0.02 + np.sin(2 * np.pi * 2900 * t) * (np.sin(2 * np.pi * 7 * t) > 0.6) * 0.005).astype(np.float32)
    if kind == "traffic": return lp(r, 60) * 1.6
    if kind == "wash": return (lp(r, 30) * (0.5 + 0.4 * np.sin(2 * np.pi * 2.2 * t)) * 0.9).astype(np.float32)
    if kind == "car": return (lp(r, 80) * 1.2 + np.sin(2 * np.pi * 70 * t) * 0.03).astype(np.float32)
    if kind == "heart": return (np.sin(2 * np.pi * 50 * t) * 0.1 * (np.sin(2 * np.pi * 1.3 * t) > 0.8)).astype(np.float32)
    if kind == "tea": return (lp(r, 40) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * 0.5 + np.sin(2 * np.pi * 220 * t) * 0.012 * (np.sin(2 * np.pi * 0.25 * t) > 0)).astype(np.float32)
    if kind == "gold": return (np.sin(2 * np.pi * 120 * t) * 0.02 + np.sin(2 * np.pi * 4000 * t) * (np.sin(2 * np.pi * 1.1 * t) > 0.97) * 0.006 + lp(r, 80) * 0.15).astype(np.float32)
    if kind == "hum": return (np.sin(2 * np.pi * 100 * t) * 0.03).astype(np.float32)
    return np.zeros(n, np.float32)


def amb_soft(x):
    x = fft_lp(x, 2200)
    k = min(len(x) // 2, int(0.8 * SR))
    if k > 1: x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
    return x


def phone(x): return (lp(x, 2) - lp(x, 20)) * 1.6


VN_VOICE = dict(w="Trúc Ly", h="Hải Đăng", g="Mai Anh", me="Thục Đoan", mit="Trúc Ly", bo="Hải Đăng", tu="Thục Đoan", ti="Quốc Tuấn", lan="Ngọc Huyền", ha="Thái Sơn", ba="Minh Đức", chu="Minh Triết", vang="Thanh Bình", dn="Mai Anh", nam="Mỹ Duyên", tai="Đức Trí", td="Thùy Dung", tro="Kim Thanh")  # g = giọng GPS / loa thông báo
VN_PY = os.environ.get("VN_PY", "") or next((p for p in [os.path.join(HERE, ".venv-giong", "bin", "python")] if os.path.exists(p)), "")   # tools/cai_dat.sh tao .venv-giong


# VieNeu chi ho tro 3 the cam xuc trong van ban: [cười] [thở dài] [hắng giọng]
VN_CUE = dict(vui=("", " [cười]"), nung=("", " [cười]"), buon=("[thở dài] ", ""), don=("[thở dài] ", ""), lanh=("[hắng giọng] ", ""), gian=("[hắng giọng] ", ""))


def vn_text(l):
    pre, post = VN_CUE.get(l.get("mood"), ("", ""))
    return pre + l["text"] + post


# Phim diễn giọng (dong co dien=True, xem tools/dien.py): KHONG tu gan the cam xuc; chi gan khi dong ghi cue="cuoi"/"thodai".
DIEN_CUE = dict(cuoi=("", " [cười]"), thodai=("[thở dài] ", ""))
NGHE_PY = os.path.join(HERE, ".venv-nghe", "bin", "python")


def dien_text(l):
    pre, post = DIEN_CUE.get(l.get("cue"), ("", ""))
    return pre + l["text"].lstrip(".… ") + post


def dien_prepare(lines, out):
    nhap = os.path.join(HERE, ".giong_tam", os.path.basename(out)); os.makedirs(nhap, exist_ok=True)
    jobs = []
    for l in lines:
        if not l.get("text"): continue
        t, giong = dien_text(l), VN_VOICE[l["who"]]
        h_doc = hashlib.md5((t + giong).encode()).hexdigest()[:8]
        h = hashlib.md5(json.dumps([t, giong, l.get("nghi"), l.get("mood")]).encode()).hexdigest()[:8]
        l["vn"] = os.path.join(out, f"vn_{h}.wav")
        if not os.path.exists(l["vn"]): jobs.append(dict(text=t, said=l["text"], voice=giong, out=l["vn"], take=os.path.join(nhap, h_doc), kieu=l.get("mood"), nghi=l.get("nghi")))
    if jobs:
        jf = os.path.join(nhap, "jobs.json"); json.dump(jobs, open(jf, "w", encoding="utf-8"), ensure_ascii=False)
        cc = os.path.join(HERE, "tools", "dien.py")
        subprocess.run([VN_PY, cc, "doc", jf], check=True)
        subprocess.run([NGHE_PY, cc, "chon", jf], check=True)
        # câu nào bản hay nhất vẫn còn méo chữ thì đọc thêm rồi chọn lại
        bc = json.load(open(os.path.join(nhap, "jobs_bao_cao.json"), encoding="utf-8"))
        xau = [i for i, b in enumerate(bc) if b["chu"] < 9.2]
        if xau:
            for i in xau: jobs[i]["so"] = 16
            jf2 = os.path.join(nhap, "them.json"); json.dump([jobs[i] for i in xau], open(jf2, "w", encoding="utf-8"), ensure_ascii=False)
            subprocess.run([VN_PY, cc, "doc", jf2], check=True)
            subprocess.run([NGHE_PY, cc, "chon", jf2], check=True)
            for i, b in zip(xau, json.load(open(os.path.join(nhap, "them_bao_cao.json"), encoding="utf-8"))): bc[i] = b
            json.dump(bc, open(os.path.join(nhap, "jobs_bao_cao.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        shutil.copy(os.path.join(nhap, "jobs_bao_cao.json"), os.path.join(out, "vn_bao_cao.json"))
    for fn in os.listdir(out):   # bo ban doc cu khong con dung
        if fn.startswith("vn_") and fn.endswith(".wav") and os.path.join(out, fn) not in {l.get("vn") for l in lines}: os.remove(os.path.join(out, fn))


def vn_prepare(lines, out):
    if any(l.get("dien") for l in lines): return dien_prepare(lines, out)
    """Tong hop truoc moi cau bang VieNeu (venv rieng), ghi vn_<i>.wav 48k."""
    jobs = []
    for i, l in enumerate(lines):
        if l.get("text"):
            l["vn"] = os.path.join(out, f"vn_{hashlib.md5((vn_text(l) + VN_VOICE[l['who']]).encode()).hexdigest()[:8]}.wav")
            if not os.path.exists(l["vn"]): jobs.append(dict(text=vn_text(l), voice=VN_VOICE[l["who"]], out=l["vn"]))
    if jobs:
        jf = os.path.join(out, "vn_jobs.json"); json.dump(jobs, open(jf, "w", encoding="utf-8"), ensure_ascii=False)
        subprocess.run([VN_PY, os.path.join(HERE, "vn_tts.py"), jf], check=True)


def dang_ky_root():
    """Ghi danh sach tap cho Root.tsx (khong can sua Root.tsx bang tay)."""
    ds = sorted((d for d in os.listdir(os.path.join(HERE, "remotion", "public")) if re.fullmatch(r"ep\d+[a-z]*", d) and os.path.exists(os.path.join(HERE, "remotion", "public", d, "timeline.json"))), key=lambda d: (int(re.search(r"\d+", d)[0]), d))
    s = "// TU SINH boi gen.py, dung sua tay\n" + "".join(f'import {d} from "../public/{d}/timeline.json";\n' for d in ds) + "export const EPS = { " + ", ".join(f"{d.capitalize()}: {d}" for d in ds) + " } as unknown as Record<string, import(\"./Video\").Timeline>;\n"
    ph = sorted((d for d in os.listdir(os.path.join(HERE, "remotion", "public")) if re.fullmatch(r"film\d+", d) and os.path.exists(os.path.join(HERE, "remotion", "public", d, "timeline.json"))), key=lambda d: int(d[4:]))
    s += "".join(f'import {d} from "../public/{d}/timeline.json";\n' for d in ph) + "export const PHIM = { " + ", ".join(f"{d.capitalize()}: {d}" for d in ph) + " } as unknown as Record<string, import(\"./Film\").FTimeline>;\n"
    p = os.path.join(HERE, "remotion", "src", "eps.gen.ts")
    if not os.path.exists(p) or open(p).read() != s: open(p, "w").write(s)


LUFS = -15.0   # muc am luong video ngan (truoc day khoang -22, nho hon cac video khac)


def _lufs(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(json.loads(r[r.rindex("{"):r.rindex("}") + 1])["input_i"])


def loud(path):
    """Nang am luong toi LUFS bang gain + chan dinh (-1.5 dB) de khong vo tieng; lap 2 lan vi chan dinh lam giam nhe."""
    src, tmp, g = path + ".src.wav", path + ".tmp.wav", 0.0
    os.replace(path, src); cur = _lufs(src)
    for _ in range(3):
        g += LUFS - cur
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"volume={g:.2f}dB,alimiter=limit=0.8:attack=4:release=80:level=disabled", "-ar", str(SR), tmp], check=True)
        cur = _lufs(tmp)
        if abs(cur - LUFS) < 0.4: break
    os.replace(tmp, path); os.remove(src)


def build(eid, out_id=None, engine="edge"):
    out = os.path.join(HERE, "remotion", "public", out_id or eid); os.makedirs(out, exist_ok=True)
    for fn in os.listdir(out):
        if fn.startswith("l") and fn.endswith((".mp3", ".wav")): os.remove(os.path.join(out, fn))
    lines = [dict(l) for l in EPISODES[eid]]
    if engine == "vieneu": vn_prepare(lines, out)
    cur, win = 0.0, int(SR / FPS)
    for i, l in enumerate(lines):
        silent = not l.get("text")
        if silent:
            x = np.zeros(int(SR * l.get("dur", 1.0)), np.float32); l["who"] = "-"
        else:
            mo = l.get("mood")
            if mo and engine != "vieneu":
                dr, dp, dv = MOODS[mo][:3]
                l["rate"], l["pitch"], l["vol"] = _fmt(_num(l["rate"]) + dr, "%"), _fmt(_num(l["pitch"]) + dp, "Hz"), _fmt(_num(l["vol"]) + dv, "%")
            key = hashlib.md5(f'{l["text"]}{l["who"]}{l["rate"]}{l["pitch"]}{l["vol"]}'.encode()).hexdigest()[:8]
            mp3, wav = os.path.join(out, f"l{i}_{key}.mp3"), os.path.join(out, f"l{i}_{key}.wav")
            if engine == "vieneu":
                vol = max(0.1, 1 + _num(l["vol"]) / 100)
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", l["vn"], "-ac", "1", "-ar", str(SR), "-af", f"volume={vol:.2f}", wav], check=True)
            else:
                asyncio.run(tts(l, mp3))
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ac", "1", "-ar", str(SR), wav], check=True)
            with wave.open(wav) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
            if l.get("mood") and engine != "vieneu": x = shape(x, l["mood"])
            if l.get("phone"): x = phone(x)
        l["x"], l["t0"], l["start"] = x, cur, cur + (0.0 if silent else 0.15)
        l["end"] = l["start"] + len(x) / SR; l["t1"] = l["end"] + l.get("pad", 0.4); cur = l["t1"]
        rms = np.array([np.sqrt(np.mean(x[k:k + win] ** 2) + 1e-9) for k in range(0, max(len(x), 1), win)])
        l["env"] = np.clip(rms / (np.percentile(rms, 90) + 1e-6), 0, 1) if not silent else np.zeros(1)
    total = cur + 0.2
    mix = np.zeros(int((total + 1.5) * SR), np.float32)
    for l in lines: mixin(mix, l["x"] * 0.95, l["start"])
    fx = np.zeros_like(mix)
    for l in lines:
        for name, off in l.get("sfx", []): mixin(fx, post(name, SFX[name](), eid in FILMS and int(eid[4:]) >= 4), l["t0"] + off)
    scenes = {}
    for l in lines: scenes.setdefault(l["scene"], [l["t0"], l["t1"]])[1] = l["t1"]
    for sc, (a, b) in scenes.items():
        k = AMB.get((eid, sc))
        if k: mixin(fx, amb_soft(ambience(k, b - a)) * 0.4, a)
    # nhac nen: ha nho khi co loi thoai
    voice = np.zeros(len(mix), np.float32)
    for l in lines: mixin(voice, np.abs(l["x"]), l["start"])
    env = np.convolve(voice, np.ones(int(SR * 0.25)) / int(SR * 0.25), "same")
    env = np.clip(env / 0.04, 0, 1)
    mix += fx * (1 - 0.75 * env)
    (tu_dong_phim if eid in FILMS else tu_dong)(eid, lines)
    mus = build_music(eid, total, [(sc, a, b) for sc, (a, b) in scenes.items()], lines[-1]["end"], env)
    n = min(len(mix), len(mus)); mix[:n] += mus[:n] * 0.9
    mix = (mix / max(1.0, float(np.abs(mix).max())) * 0.9 * 32767).astype(np.int16)
    with wave.open(os.path.join(out, "mix.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(mix.tobytes())
    if eid not in ("film1", "film2"): loud(os.path.join(out, "mix.wav"))
    data = []
    for l in lines:
        d = {k: v for k, v in l.items() if k not in SKIP and k != "env" and not isinstance(v, np.ndarray)}
        d.update({k: round(float(l[k]), 3) for k in ("t0", "start", "end", "t1")}); d["env"] = [round(float(e), 2) for e in l["env"]]
        data.append(d)
    json.dump({"id": out_id or eid, "fps": FPS, "total": round(total, 3), "lines": data}, open(os.path.join(out, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False)
    dang_ky_root()
    print(eid, "ok", round(total, 1), "s")


if __name__ == "__main__":
    eng = os.environ.get("TTS", "vieneu")  # mac dinh: VieNeu (can VN_PY); TTS=edge de dung edge-tts cu
    if eng == "vieneu" and not VN_PY: raise SystemExit("Chua co giong VieNeu: chay bash tools/cai_dat.sh")
    for e in sys.argv[1:] or [k for k in EPISODES if k not in FILMS]: build(e, None, eng)
