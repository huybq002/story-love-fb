"""In hook, cau hoi cuoi va loi thoai kem moc giay: python3 loi_tap.py ep22 [ep21b ...]"""
import json, os, sys
GOC = os.path.abspath(os.path.join(os.path.dirname(__file__), *[".."] * 4))
for ma in sys.argv[1:] or sys.exit(__doc__):
    p = os.path.join(GOC, "remotion", "public", ma, "timeline.json")
    if not os.path.exists(p): sys.exit(f"Chưa có {ma}. Các bản: tập 17-21 là ep17b, ep18b, ep19b, ep19s (bản ngắn), ep20b, ep21b; từ tập 22 là ep22, ep23...")
    t = json.load(open(p, encoding="utf-8")); L = t["lines"]
    print(f"== {ma}: {t['total']:.0f} giây | hook: {L[0].get('hook')} | câu hỏi cuối: {L[-1].get('endq')} / {L[-1].get('endq2')}")
    for l in L: print(f"{l['t0']:5.1f}s {dict(h='Bo', w='Mít', g='Dẫn').get(l['who'], '(diễn)')}: {l['text'] or ', '.join([l.get('ah') or '', l.get('aw') or '', *l.get('pr', [])]).strip(', ')}")
