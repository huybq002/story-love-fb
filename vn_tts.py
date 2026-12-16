"""Chay trong venv co `vieneu`: doc JSON [{text, voice, out}] -> ghi wav 48k. Dung boi gen.py khi TTS=vieneu."""
import json, sys
from vieneu import Vieneu
jobs = json.load(open(sys.argv[1], encoding="utf-8"))
v = Vieneu()
for j in jobs:
    v.save(v.infer(j["text"], voice=j["voice"]), j["out"])
    print("ok", j["out"], flush=True)
