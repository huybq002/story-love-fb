"""Xuat timeline.json + mix.wav cho Remotion (dung lai giong va SFX cua make.py)."""
import json, os, shutil, wave
import numpy as np
import make
total = make.build_timeline() + 0.2
a = (make.mix(total) * 32767).astype(np.int16)
pub = os.path.join(make.HERE, "remotion", "public")
with wave.open(os.path.join(pub, "mix.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(make.SR); w.writeframes(a.tobytes())
lines = [{k: (round(float(v), 3) if isinstance(v, float) else v) for k, v in l.items() if k in ("scene", "who", "text", "t0", "start", "end", "t1")} | {"env": [round(float(e), 2) for e in l["env"]]} for l in make.LINES]
json.dump({"fps": make.FPS, "total": round(total, 3), "lines": lines}, open(os.path.join(pub, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False)
print("ok", total)
