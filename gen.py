"""python gen.py ep1 ep2 ...  -> remotion/public/<ep>/timeline.json + mix.wav (giong edge-tts + SFX tong hop)."""
import asyncio, json, os, subprocess, sys, time, wave
import numpy as np
import edge_tts
from episodes import EPISODES

HERE = os.path.dirname(os.path.abspath(__file__))
SR, FPS = 24000, 24
VOICE = dict(w="vi-VN-HoaiMyNeural", h="vi-VN-NamMinhNeural")
KEEP = ("scene", "layout", "who", "text", "focus", "eH", "eW", "bH", "bW", "bg", "prop", "big", "floor", "set", "cam", "pos", "kW", "kH", "look", "shadow")


async def tts(l, path):
    for k in range(4):
        try:
            await edge_tts.Communicate(l["text"], VOICE[l["who"]], rate=l["rate"], pitch=l["pitch"], volume=l["vol"]).save(path)
            if os.path.getsize(path) > 1000: return
        except Exception as e:
            print("tts retry", k, e); time.sleep(2)
    raise SystemExit("tts fail: " + l["text"])


def tone(f0, f1, dur, vol=0.4, decay=5.0):
    n = int(SR * dur); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR
    return (np.sin(ph) * np.exp(-decay * t / dur) * vol).astype(np.float32)


def noise(dur, vol=0.3, decay=8):
    n = int(SR * dur); r = np.random.RandomState(1).randn(n).astype(np.float32)
    return r * np.exp(-decay * np.arange(n) / n) * vol


def lp(x, k): return np.convolve(x, np.ones(k) / k, mode="same").astype(np.float32)
def hp(x, k): return x - lp(x, k)
def cat(*xs): return np.concatenate(xs)
def sil(d): return np.zeros(int(SR * d), np.float32)
def ramp(n, a, b): return np.linspace(a, b, n).astype(np.float32)
def clicks(n, gap, f0=1500, vol=0.3, spread=0.0):
    out = []
    for i in range(n): out += [tone(f0 * (1 + spread * ((i * 37) % 7 - 3) / 3), f0 * 0.6, 0.03, vol, 6), sil(gap)]
    return cat(*out)
def vib(f, dur, vol=0.25, depth=6, rate=6):
    n = int(SR * dur); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f + depth * np.sin(2 * np.pi * rate * t)) / SR
    env = np.minimum(1, t / 0.08) * np.exp(-1.5 * t / dur)
    return (np.sin(ph) * env * vol).astype(np.float32)

SFX = {
    "pop": lambda: tone(700, 250, 0.12, 0.25, 6),
    "zip": lambda: hp(noise(0.5, 0.35, 0.3), 5) * ramp(int(SR * 0.5), 0.2, 1) + tone(300, 1100, 0.5, 0.08, 0.5),
    "sigh": lambda: lp(noise(0.7, 0.5, 2), 30) * np.sin(np.linspace(0, np.pi, int(SR * 0.7))).astype(np.float32),
    "meow": lambda: cat(tone(500, 950, 0.14, 0.3, 3), tone(950, 520, 0.26, 0.3, 4)),
    "steam": lambda: hp(noise(0.9, 0.35, 2.5), 6),
    "thump": lambda: tone(90, 50, 0.5, 0.7, 4) + np.pad(noise(0.25, 0.3, 8), (0, int(SR * 0.25))),
    "clatter": lambda: clicks(7, 0.06, 900, 0.35, 0.8),
    "slurp": lambda: tone(300, 950, 0.7, 0.18, 1.5) + hp(noise(0.7, 0.2, 1.5), 6),
    "ding": lambda: tone(1318, 1318, 0.6, 0.25, 4) + tone(1760, 1760, 0.6, 0.2, 5),
    "tick": lambda: cat(tone(1700, 900, 0.03, 0.35, 5), sil(0.45), tone(1300, 700, 0.03, 0.3, 5)),
    "bell": lambda: np.concatenate([tone(2200, 2000, 0.09, 0.3, 2) if i % 2 == 0 else tone(2500, 2300, 0.09, 0.3, 2) for i in range(14)]),
    "game": lambda: cat(*[tone(f, f, 0.06, 0.18, 2) for f in (660, 880, 740, 990, 780, 1100)]),
    "bonk": lambda: tone(420, 140, 0.18, 0.55, 6) + np.pad(tone(1800, 900, 0.05, 0.2, 6), (0, int(SR * 0.13))),
    "hit": lambda: np.pad(tone(2200, 800, 0.04, 0.4, 8), (0, int(SR * 0.4))) + tone(110, 55, 0.44, 0.75, 4),
    "whoosh": lambda: lp(noise(0.45, 0.4, 0.5), 20) * np.sin(np.linspace(0, np.pi, int(SR * 0.45))).astype(np.float32),
    "glass": lambda: cat(*[tone(2600 + 700 * (i % 3), 2400, 0.08, 0.22, 4) for i in range(7)]),
    "violin": lambda: cat(vib(392, 0.6), vib(370, 0.6), vib(330, 0.9)),
    "sizzle": lambda: hp(noise(1.6, 0.16, 0.4), 4),
    "crunch": lambda: cat(*[np.pad(hp(noise(0.08, 0.5, 5), 8), (0, int(SR * 0.09))) for _ in range(4)]),
    "print": lambda: clicks(22, 0.045, 1900, 0.22, 0.3),
    "pen": lambda: hp(noise(0.25, 0.3, 1), 5),
    "chirp": lambda: cat(tone(2600, 3400, 0.08, 0.15, 2), sil(0.05), tone(3000, 3800, 0.08, 0.15, 2), sil(0.2), tone(2800, 3600, 0.1, 0.15, 2)),
    "yawn": lambda: vib(420, 0.9, 0.18, 14, 5) * ramp(int(SR * 0.9), 1, 0.3),
    "giggle": lambda: cat(*[tone(700 + 150 * (i % 2), 800, 0.07, 0.2, 2) for i in range(5)]),
    "puff": lambda: lp(noise(0.3, 0.4, 3), 12),
    "chop": lambda: np.pad(tone(300, 200, 0.05, 0.5, 8), (0, int(SR * 0.05))) + np.pad(noise(0.05, 0.2, 6), (0, int(SR * 0.05))),
    "boing": lambda: cat(tone(200, 600, 0.12, 0.3, 2), tone(600, 250, 0.2, 0.3, 3)),
}
AMB = {  # bed noi lap suot canh: (ten, chu ky giay)
    "cricket": lambda: cat(*[cat(tone(4200, 4200, 0.04, 0.05, 0), sil(0.04)) for _ in range(3)], sil(0.9)),
    "hum": lambda: tone(58, 58, 1.0, 0.06, 0),
    "tick": lambda: SFX["tick"]()[: int(SR * 1.0)],
    "water": lambda: lp(noise(1.0, 0.09, 0), 5),
    "sizzle": lambda: hp(noise(1.0, 0.1, 0), 4),
    "tv": lambda: cat(tone(1500, 1500, 0.03, 0.04, 2), sil(0.37)),
}
MUSIC = {"ep1": (261.6, 96), "ep2": (220.0, 72), "ep3": (293.7, 110), "ep4": (246.9, 84), "ep5": (329.6, 104)}


def music(eid, total):
    root, bpm = MUSIC.get(eid, (261.6, 96)); beat = 60 / bpm
    out = np.zeros(int((total + 1) * SR), np.float32)
    pent = [0, 2, 4, 7, 9, 12, 14, 16]
    k = 0; t = 0.0
    while t < total:
        deg = pent[[0, 3, 5, 3, 2, 4, 6, 4][k % 8]]
        n = tone(root * 2 ** (deg / 12) , root * 2 ** (deg / 12), beat * 1.4, 0.05, 3)
        i = int(t * SR); out[i:i + len(n)] += n[: len(out) - i]
        if k % 4 == 0:
            b = tone(root / 2, root / 2, beat * 3, 0.05, 2); out[i:i + len(b)] += b[: len(out) - i]
        t += beat / 2; k += 1
    return out


def build(eid):
    out = os.path.join(HERE, "remotion", "public", eid); os.makedirs(out, exist_ok=True)
    lines = [dict(l) for l in EPISODES[eid]]
    cur, win = 0.0, int(SR / FPS)
    for i, l in enumerate(lines):
        mp3, wav = os.path.join(out, f"l{i}.mp3"), os.path.join(out, f"l{i}.wav")
        if not os.path.exists(mp3) or os.path.getsize(mp3) < 1000: asyncio.run(tts(l, mp3))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ac", "1", "-ar", str(SR), wav], check=True)
        with wave.open(wav) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        l["x"], l["t0"], l["start"] = x, cur, cur + 0.15
        l["end"] = l["start"] + len(x) / SR; l["t1"] = l["end"] + l["pad"]; cur = l["t1"]
        rms = np.array([np.sqrt(np.mean(x[k:k + win] ** 2) + 1e-9) for k in range(0, len(x), win)])
        l["env"] = np.clip(rms / (np.percentile(rms, 90) + 1e-6), 0, 1)
    total = cur + 0.2
    mix = np.zeros(int((total + 0.5) * SR), np.float32)
    def put(t, a):
        i = int(t * SR); mix[i:i + len(a)] += a[: len(mix) - i]
    for l in lines: put(l["start"], l["x"] * 0.95)
    seen, events = set(), []
    for l in lines:
        if l["scene"] not in seen:
            seen.add(l["scene"]); t0 = l["t0"]
            put(t0, SFX["pop"]())
            if l["layout"] == "burst": put(t0, SFX["thump"]())
            if l["layout"] == "panic": put(t0 + 0.3, tone(300, 120, 0.18, 0.3, 4))
            if l["layout"] == "twist": put(t0, SFX["ding"]())
            # bed nen lap lai suot canh
            t1 = max(x["t1"] for x in lines if x["scene"] == l["scene"])
            for name in l.get("amb", []):
                a = AMB[name](); period = len(a) / SR
                tt = t0
                while tt < t1: put(tt, a * 0.8); tt += period
        for ev in l.get("ev", []):
            n, at = ev[0], ev[1]
            x, y, sc = (ev[2], ev[3], ev[4]) if len(ev) >= 5 else (0, 0, 1)
            txt = ev[5] if len(ev) > 5 else None
            tt = l["start"] + at
            if n in SFX: put(tt, SFX[n]() * 0.9)
            ev_d = {"n": n, "t": round(tt, 3), "x": x, "y": y, "s": sc}
            if txt: ev_d["a"] = txt
            events.append(ev_d)
    for k, f in enumerate((392, 370, 349, 311)): put(lines[-1]["end"] + 0.1 + k * 0.28, tone(f, f * 0.97, 0.3 if k < 3 else 0.6, 0.22, 3))
    m = music(eid, total)[: len(mix)]
    mix[: len(m)] += m
    mix = (mix / max(1.0, float(np.abs(mix).max())) * 0.9 * 32767).astype(np.int16)
    with wave.open(os.path.join(out, "mix.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(mix.tobytes())
    data = [{**{k: l[k] for k in KEEP if k in l}, **{k: round(float(l[k]), 3) for k in ("t0", "start", "end", "t1")}, "env": [round(float(e), 2) for e in l["env"]]} for l in lines]
    events.sort(key=lambda e: e["t"])
    json.dump({"id": eid, "fps": FPS, "total": round(total, 3), "lines": data, "events": events}, open(os.path.join(out, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False)
    print(eid, "ok", round(total, 1), "s")


if __name__ == "__main__":
    for e in sys.argv[1:] or list(EPISODES): build(e)
