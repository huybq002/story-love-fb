"""Kiem tra file DANG-YOUTUBE-*.md: python3 kiem_dang.py <file>"""
import re, sys
s = open(sys.argv[1], encoding="utf-8").read(); loi = []; thay = {}
khoi = re.split(r"^## Tập ", s, flags=re.M)[1:]
if not khoi: loi.append("không thấy mục '## Tập ...' nào")
for k in khoi:
    ten = k.split("\n")[0]; E = lambda m: loi.append(f"Tập {ten}: {m}")
    def lay(muc): m = re.search(rf"\*\*{muc}\*\*\n```\n(.*?)\n```", k, re.S); return m[1].strip() if m else E(f"thiếu mục {muc}") or ""
    td, mt, the, gh = map(lay, ("Tiêu đề", "Mô tả", "Thẻ", "Bình luận ghim"))
    dp = re.search(r"^Dự phòng: (.+)$", k, re.M); dp = dp[1].split(" · ") if dp else []
    if len(dp) != 2: E(f"cần 2 tiêu đề dự phòng, đang có {len(dp)}")
    for t in [td, *dp]:
        if len(t) > 70: E(f"tiêu đề {len(t)} ký tự, tối đa 70: {t}")
        if len(re.findall(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", t)) > 1: E(f"quá 1 emoji: {t}")
        if t and t in thay: E(f"tiêu đề trùng tập {thay[t]}")
        thay[t] = ten
    if len(the) > 480: E(f"thẻ {len(the)} ký tự, tối đa 480")
    ds = [x.strip().lower() for x in the.split(",")]
    if len(ds) != len(set(ds)): E("thẻ bị lặp")
    if "#shorts" not in mt or len(re.findall(r"#\w+", mt)) > 5: E("mô tả cần #shorts và tối đa 5 hashtag")
    if "<" in mt + td or ">" in mt + td: E("YouTube không nhận dấu < hoặc >")
    if "**Khung ảnh bìa:**" not in k: E("thiếu khung ảnh bìa")
print("\n".join("LỖI " + x for x in loi) or f"ĐẠT: {len(khoi)} tập"); sys.exit(bool(loi))
