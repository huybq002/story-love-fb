"""python gen.py ep1 ep2 ...  -> remotion/public/<ep>/timeline.json + mix.wav (giong edge-tts + SFX tong hop)."""
import asyncio, json, os, subprocess, sys, time, wave
import numpy as np
import edge_tts
from episodes import EPISODES

HERE = os.path.dirname(os.path.abspath(__file__))
SR, FPS = 24000, 24
VOICE = dict(w="vi-VN-HoaiMyNeural", h="vi-VN-NamMinhNeural")
KEEP = ("scene", "layout", "who", "text", "focus", "eH", "eW", "bH", "bW", "bg", "prop", "big", "floor", "set")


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
    seen = set()
    for l in lines:
        if l["scene"] in seen: continue
        seen.add(l["scene"]); t0 = l["t0"]
        put(t0, tone(700, 250, 0.12, 0.25, 6))
        if l["layout"] == "burst": put(t0, tone(90, 50, 0.5, 0.7, 4)); put(t0, noise(0.3, 0.35)); put(t0 + 0.05, tone(1200, 900, 0.25, 0.12, 5))
        if l["layout"] == "panic": put(t0 + 0.3, tone(300, 120, 0.18, 0.3, 4))
        if l["layout"] == "twist": put(t0, tone(1318, 1318, 0.6, 0.25, 4)); put(t0, tone(1760, 1760, 0.6, 0.2, 5))
    for k, f in enumerate((392, 370, 349, 311)): put(lines[-1]["end"] + 0.1 + k * 0.28, tone(f, f * 0.97, 0.3 if k < 3 else 0.6, 0.22, 3))
    mix = (mix / max(1.0, float(np.abs(mix).max())) * 0.9 * 32767).astype(np.int16)
    with wave.open(os.path.join(out, "mix.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(mix.tobytes())
    data = [{**{k: l[k] for k in KEEP if k in l}, **{k: round(float(l[k]), 3) for k in ("t0", "start", "end", "t1")}, "env": [round(float(e), 2) for e in l["env"]]} for l in lines]
    json.dump({"id": eid, "fps": FPS, "total": round(total, 3), "lines": data}, open(os.path.join(out, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False)
    print(eid, "ok", round(total, 1), "s")


if __name__ == "__main__":
    for e in sys.argv[1:] or list(EPISODES): build(e)
