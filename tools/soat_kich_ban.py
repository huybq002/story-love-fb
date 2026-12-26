"""Soat KICH BAN CHU truoc khi gui duyet: python3 tools/dung.py soat KICH-BAN-TAP-29-32.md
LOI = phai sua, NHAC = doc lai. Mau trinh bay: KICH-BAN-TAP-29-32.md. May khong biet hay do: van phai tu cham."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(HERE); sys.path[:0] = [GOC, HERE]
from kiem_tra import kieu, so_chu, uoc, da_dung, CHU_CAU, CHU_HOOK, GIAY_MAX, CHAO
MUC = {"khung": "Khung", "thang": "Ai thắng", "thuong": "Ai thương", "kc": "Kiểu gây cười", "kk": "Kiểu kết", "tay": "Đồ cầm tay", "boi": "Bối cảnh"}
SOAT_TU = 38
AI = {"Mít": "mit", "Bo": "bo"}


def doc(p):
    """-> {29: dict(hook, muc, dong=[(ai|None, loi, giay)])}"""
    ra = {}
    for kh in re.split(r"(?m)^## (?=Tập \d+)", open(p, encoding="utf-8").read())[1:]:
        kh = re.split(r"(?m)^## ", kh)[0]; so = int(re.match(r"Tập (\d+)", kh)[1]); d = dict(muc={}, dong=[], hook="", soat=[])
        for l in kh.splitlines():
            if m := re.match(r"Hook:\s*\*\*(.+?)\*\*", l): d["hook"] = m[1]
            for k, t in MUC.items():
                if m := re.search(rf"(?:^|· ){t}:\s*([^·]+)", l): d["muc"].setdefault(k, m[1].strip(" .*"))
            if l.startswith("+ "): d["soat"].append(l[2:])
            if not l.startswith("- "): continue
            for g in re.findall(r"\*\((\d+(?:[.,]\d+)?) –", l): d["dong"].append((None, "", float(g.replace(",", "."))))
            loi = re.sub(r"\*\(.*?\)\*", "", l[2:]).strip()
            if m := re.match(r"(Mít|Bo)\s*:\s*(.+)", loi): d["dong"].append((AI[m[1]], m[2].strip(), 0))
        ra[so] = d
    return ra


def soat(so, d, truoc, cu):
    """truoc: [(ma, muc)] cac tap lien truoc, cu nhat truoc; cu: {loi: ma}"""
    loi, nhac = [], []; E, W = loi.append, nhac.append
    noi = [(a, t) for a, t, _ in d["dong"] if a]; im = [g for a, _, g in d["dong"] if not a]; m = d["muc"]
    for k, t in MUC.items():
        if not m.get(k): E(f"thiếu dòng '{t}:'")
    if not noi: E("không đọc được câu thoại nào (viết '- Mít: ...')"); return loi, nhac, 0
    if not d["hook"] or so_chu(d["hook"]) > CHU_HOOK: E(f"hook phải có, tối đa {CHU_HOOK} chữ: {d['hook']}")
    if CHAO.search(noi[0][1]): E("mở đầu bằng lời chào")
    if d["dong"][0][0] is None and d["dong"][0][2] > 1.2: E("câu đầu phải vào trước 1,2 giây")
    for a, t in noi:
        if so_chu(t) > CHU_CAU: E(f"{so_chu(t)} chữ, tối đa {CHU_CAU}: {t}")
        if re.search(r"\b(yêu|thương) (em|anh|vợ|chồng)\b", t.lower()) and "vợ yêu" not in t.lower(): W(f"nói thẳng tình cảm, thử thay bằng việc làm: {t}")
        if so_chu(t) >= 3 and (c := cu.get(kieu(t.strip(" .!?")))): W(f"câu đã dùng ở {c}: {t}")
    # Buoc 6: dien thu tung hanh dong, bat buoc tu tap 38
    if so >= SOAT_TU or d["soat"]:
        if len(d["soat"]) < len(im): E(f"mục 'Soát hành động' có {len(d['soat'])} dòng '+', cần {len(im)} (mỗi nhịp diễn một dòng: việc · thân ở đâu · tay · vì sao)")
        for x in d["soat"]:
            if x.count("·") < 3: E(f"soát hành động thiếu ý (cần 4 phần cách nhau bằng '·'): {x[:60]}")
    giay = sum(uoc(dict(text=t)) + 0.15 for _, t in noi) + sum(im)
    if giay > GIAY_MAX: E(f"ước {giay:.0f} giây, tối đa {GIAY_MAX}")
    if len(im) < 5: E(f"{len(im)} nhịp chỉ diễn, cần ít nhất 5")
    if d["dong"][-1][0] or im[-1] < 2.6: E("dòng cuối phải là hình giữ, từ 2.6 giây")
    if (c := cu.get(kieu(noi[-1][1].strip(" .!?")))): E(f"câu cuối trùng {c}: {noi[-1][1]}")
    # chuoi doi dap lien tuc khong co hinh xen vao
    dai = nay = 0
    for a, _, _ in d["dong"]: nay = nay + 1 if a else 0; dai = max(dai, nay)
    if dai > 5: W(f"{dai} câu nói liền nhau không có hành động xen vào: chèn một nhịp diễn")
    n = sum(a == "mit" for a, _ in noi) / len(noi)
    if not 0.25 <= n <= 0.75: W(f"một người nói quá nhiều (Mít {n:.0%})")
    van = " ".join(t.lower() for _, t in noi)
    for x in ("nè", "nha", "hen", "hông", "hổng", "mà", "á", "nghen", "hả"):
        if (q := len(re.findall(rf"\b{x}\b", van))) > 4: W(f"'{x}' xuất hiện {q} lần")
    m["mo"] = noi[0][0]
    for ma, t in truoc[-5:]:
        for k in ("kc", "kk"):
            if m.get(k) and t.get(k) and kieu(m[k]) == kieu(t[k]): E(f"{MUC[k].lower()} trùng {ma}: {m[k]}")
    for ma, t in truoc[-2:]:
        if m.get("khung") and kieu(m["khung"]) == kieu(t.get("khung")): E(f"khung chuyện trùng {ma}: {m['khung']} (cách ít nhất 2 tập)")
    for k, t in (("thang", "người thắng"), ("thuong", "người làm việc thương"), ("mo", "người nói câu đầu")):
        q = [kieu(x.get(k)) for _, x in truoc[-2:]] + [kieu(m.get(k))]
        if len(q) == 3 and q[0] and len(set(q)) == 1: W(f"3 tập liền cùng {t}: {m[k]}")
    return loi, nhac, giay


def main(ds):
    from episodes import EPISODES
    so_ghi = json.load(open(os.path.join(HERE, "so_khung.json"), encoding="utf-8")); hong = 0
    for p in ds:
        b = doc(p if os.path.exists(p) else os.path.join(GOC, p))
        if not b: print("LỖI  không thấy mục '## Tập N: ...' trong", p); hong += 1; continue
        dau = min(b); truoc, cu = [], {}
        for ma, ls in EPISODES.items():
            if int(re.search(r"\d+", ma)[0]) >= dau: continue
            for l in ls:
                if l.get("text"): cu.setdefault(kieu(l["text"].strip(" .!?")), ma)
        for i in range(dau - 5, dau):
            ma = f"ep{i}"
            if ma in EPISODES: c, k, _ = da_dung(ma, EPISODES); truoc.append((ma, dict(so_ghi.get(ma, {}), kc=c, kk=k)))
        for so in sorted(b):
            d = b[so]; loi, nhac, g = soat(so, d, truoc, cu); hong += len(loi)
            print(f"== Tập {so}: ước {g:.0f} giây, {sum(bool(a) for a, _, _ in d['dong'])} câu, {sum(not a for a, _, _ in d['dong'])} nhịp diễn")
            for x in loi: print("LỖI ", x)
            for x in nhac: print("NHẮC", x)
            if not loi: print("ĐẠT")
            truoc.append((f"tập {so}", d["muc"]))
            for a, t, _ in d["dong"]:
                if a: cu.setdefault(kieu(t.strip(" .!?")), f"tập {so}")
    return hong


if __name__ == "__main__": sys.exit(1 if main(sys.argv[1:]) else 0)
