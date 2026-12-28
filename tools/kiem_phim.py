"""Kiem tra phim dai (tools/dung.py goi file nay): loi ky thuat, nhip, va LIEN KET GIUA CAC TAP theo phim/so_mach.json."""
import glob, json, os, re, sys
from kiem_tra import GOC, MAT, MAY, so_chu, tong, uoc
CHU_CAU, GIAY = 18, (180, 540)   # người dùng chỉ đặt mức tối thiểu 3 phút; tập 4 dài gần 7 phút, tập 5 duyệt 24 cảnh, khoảng 8 phút


def van(ls): return " ".join(re.sub(r"\s+", " ", " ".join(str(l.get(k) or "") for k in ("text", "cap", "scrn"))).lower() for l in ls)
def co(cau, ls): return re.sub(r"\s+", " ", cau.lower()).strip() in van(ls)
def canh(ls):
    r = {}
    for l in ls: r.setdefault(l["scene"], []).append(l)
    return r


def lien_ket(n, ls, FILMS):
    """So hat giong: moi cau trich phai co that; tap n phai noi vao tap n-1, tra no dung han va gieo cho tap sau."""
    loi, nhac = [], []; H = json.load(open(os.path.join(GOC, "phim", "so_mach.json"), encoding="utf-8"))["hat_giong"]; C = list(canh(ls).values())
    for h in H:
        for loai in ("gieo", "nhac"):
            for t, cau in h[loai].items():
                f = ls if int(t) == n else FILMS.get(f"film{t}")
                if f is None: loi.append(f"sổ mạch '{h['ten']}': chưa có phim tập {t}")
                elif not co(cau, f): loi.append(f"sổ mạch '{h['ten']}': tập {t} không có câu: {cau}")
        if h["mach"] not in ("A", "B", "C", "D", "gag"): loi.append(f"sổ mạch '{h['ten']}': mạch phải là A, B, C, D hoặc gag")
    if n < 2: return loi, nhac
    s = str(n); tra = [h for h in H if s in h["nhac"] and min(map(int, h["gieo"])) < n]; gieo = [h for h in H if s in h["gieo"]]
    if len(tra) < 2: loi.append(f"mới nhắc lại {len(tra)} chi tiết tập trước, cần ít nhất 2 (ghi vào 'nhac' trong phim/so_mach.json)")
    if not any(co(h["nhac"][s], C[0] + (C[1] if len(C) > 1 else [])) for h in tra if str(n - 1) in h["gieo"] or str(n - 1) in h["nhac"]): loi.append(f"2 cảnh đầu không nối vào chuyện nào của tập {n - 1}: tập phải mở bằng hậu quả của tập trước")
    if not [h for h in gieo if h["han"] > n]: loi.append("chưa gieo chi tiết nào cho tập sau")
    elif not any(co(h["gieo"][s], sum(C[-2:], [])) for h in gieo if h["han"] > n): loi.append("2 cảnh cuối không có chi tiết nào gọi sang tập sau")
    if not any(h["mach"] != "gag" for h in tra): loi.append("không mạch truyện nào (A, B, C, D) tiến lên")
    for h in H:
        if h["han"] <= n and min(map(int, h["gieo"])) < n and not any(int(t) == h["han"] for t in h["nhac"]) and s not in h["nhac"]: loi.append(f"tới hạn mà chưa trả: '{h['ten']}' (hạn tập {h['han']})")
        den = [int(t) for t in [*h["gieo"], *h["nhac"]] if int(t) <= n]
        if den and h["han"] > n and n - max(den) >= 2: nhac.append(f"người xem sắp quên '{h['ten']}': {n - max(den)} tập chưa nhắc")
    sb = "\n".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(GOC, "STORYBOARD-*.md")))
    if not re.search(rf"^- \*\*T{n + 1} ", sb, re.M): loi.append(f"storyboard chưa có ý tưởng tập {n + 1} (dòng '- **T{n + 1} \"...\"')")
    if not re.search(rf"^\*\*Tập {n - 1} ", sb, re.M): loi.append(f"storyboard mục 1 chưa ghi 'chuyện đã xảy ra' của tập {n - 1} (dòng '**Tập {n - 1} \"...\"')")
    return loi, nhac


def kiem(ma, ls, FILMS, ten, mau=False):
    from gen import SFX, VN_VOICE
    loi, nhac = [], []; E = lambda i, s: loi.append(f"dòng {i + 1} ({ls[i]['scene']}): {s}"); W = lambda i, s: nhac.append(f"dòng {i + 1} ({ls[i]['scene']}): {s}")
    from music import NHAC_PHIM
    t = tong(ls) * 1.1; C = canh(ls); truoc = None; seen = []
    if not mau and not GIAY[0] <= t <= GIAY[1]: loi.append(f"ước {t:.0f} giây, cần {GIAY[0]}-{GIAY[1]}")
    if not ls[0].get("hook"): loi.append("thiếu hook ở dòng đầu")
    if not ls[-1].get("endq"): loi.append("thiếu endq (câu hỏi gọi tập sau) ở dòng cuối")
    if not mau:
        im = sum(not l.get("text") for l in ls)
        if im < 8: loi.append(f"chỉ có {im} nhịp chỉ diễn (Z), cần ít nhất 8")
        if len(C) < 8: nhac.append(f"chỉ có {len(C)} cảnh, tập 1 và 2 có 16-24")
        n = int(ma[4:]); cu = {l["set"] for m, f in FILMS.items() if m.startswith("film") and int(m[4:]) < n for l in f if l.get("set")}
        if not {l["set"] for l in ls if l.get("set")} - cu: loi.append("không có bối cảnh mới nào so với các tập trước")
        a, b = lien_ket(n, ls, FILMS); loi += a; nhac += b
    for i, l in enumerate(ls):
        s = l["scene"]; dau = s not in seen
        if dau:
            seen.append(s); pos = {}; cast = l.get("cast") or {}; yen = 0
            for k in ("set", "cast", "cos"):
                if not l.get(k): E(i, f"dòng đầu cảnh thiếu {k}")
            if not mau and int(ma[4:]) > 2 and l.get("nhac") not in NHAC_PHIM: E(i, f"nhac phải là một trong: {', '.join(NHAC_PHIM)}")
            for n in cast:
                if n not in VN_VOICE: E(i, f"nhân vật '{n}' chưa có giọng")
                c = (l.get("cos") or {}).get(n)
                if f"{n}:{c}" not in ten["phim_ao"]: E(i, f"trang phục '{n}:{c}' không có")
            pos = {n: (v[-3], v[-1]) for n, v in cast.items()}
            if sum(uoc(x) + x.get("pad", 0.4) for x in C[s]) > 45: W(i, "cảnh dài quá 45 giây: tách cảnh hoặc thêm cú đảo")
        elif s != seen[-1]: E(i, "cảnh bị xen giữa cảnh khác: đặt tên cảnh mới")
        if l.get("set") and l["set"] not in ten["phim_canh"]: E(i, f"không có bối cảnh '{l['set']}'")
        if l.get("cam") and l["cam"] not in ("still", "drift", "push", "pull", "panL", "panR", "shake"): E(i, f"không có máy quay '{l['cam']}'")
        for p in l.get("props") or []:
            if p["k"] not in ten["phim_do"]: E(i, f"không có đạo cụ '{p['k']}'")
            if p.get("on") and p["on"] not in cast: E(i, f"đạo cụ gắn vào '{p['on']}' không có mặt trong cảnh")
        for k in ("emo", "anim", "go", "lean"):
            for n in l.get(k) or {}:
                if n not in cast: E(i, f"{k}: '{n}' không có mặt trong cảnh")
        for n, (a, b) in (l.get("emo") or {}).items():
            if a not in MAT or b not in MAY: E(i, f"biểu cảm của {n} sai: {a}, {b}")
        for n, a in (l.get("anim") or {}).items():
            if a not in ("", "walk", "hop", "shiver", "sleep", "nod", "sneak"): E(i, f"không có chuyển động '{a}'")
        for x in l.get("sfx") or []:
            if x[0] not in SFX: E(i, f"không có tiếng '{x[0]}'")
        if l.get("am") and l["am"] not in ("car", "crowd", "gold", "heart", "hum", "night", "rain", "tea", "traffic", "wash"): E(i, f"không có tiếng nền '{l['am']}'")
        if l.get("text"):
            if l["who"] not in VN_VOICE: E(i, f"người nói '{l['who']}' chưa có giọng")
            elif l["who"] not in cast and not l.get("scr") and not l.get("phone") and not l.get("ngoai"): E(i, f"'{l['who']}' nói mà không có trong khung hình (thêm vào cast, phone=True, hoặc ngoai=True nếu là giọng ngoài khung)")
            if so_chu(l["text"]) > CHU_CAU: (E if so_chu(l["text"]) > 22 else W)(i, f"{so_chu(l['text'])} chữ, tối đa {CHU_CAU}: {l['text']}")
            if len(re.findall(r"[.!?]+(?:\s|$)", l["text"].replace("...", ","))) > 3: E(i, "quá 3 câu trong một lượt")
        for n, v in (l.get("go") or {}).items():
            if n in pos: pos[n] = (v[0], v[2])
        if dau or l.get("go"):
            ds = sorted(pos.items(), key=lambda q: q[1][0])
            for n, (x, c) in ds:
                if not 330 * c <= x <= 1920 - 330 * c and 0 < x < 1920: W(i, f"{n} bị cắt ở mép khung (x={x})")
            for (a, (x1, c1)), (b, (x2, c2)) in zip(ds, ds[1:]):
                if x2 - x1 < 0.7 * 464 * (c1 + c2) / 2: W(i, f"{a} và {b} che nhau (cách {x2 - x1})")
        yen = 0 if any(l.get(k) for k in ("go", "anim", "props", "pop", "lean", "scr", "sfx")) or not l.get("text") else yen + 1
        if yen == 5: W(i, "5 câu liền chỉ đứng nói: thêm hành động, đạo cụ hoặc nhịp im")
    if ma in ("film1", "film2"): nhac = ["(phim cũ, chỉ ghi nhận) " + x for x in loi] + nhac; loi = []   # tap da giao: khong chan viec xuat lai
    return loi, nhac, t


def main(ds, ten):
    from films import FILMS, nap_phim
    hong = 0
    for ma in ds:
        mau = ma.endswith(".py")
        if not mau and ma not in FILMS: print(f"LỖI  không có {ma}: cần file phim/{ma}.py"); hong += 1; continue
        ls = nap_phim(ma) if mau else FILMS[ma]; loi, nhac, t = kiem(ma, ls, FILMS, ten, mau); hong += len(loi)
        print(f"== {ma}: ước {t // 60:.0f} phút {t % 60:.0f} giây, {len(canh(ls))} cảnh, {sum(bool(l.get('text')) for l in ls)} câu, {sum(not l.get('text') for l in ls)} nhịp chỉ diễn")
        for x in loi: print("LỖI ", x)
        for x in nhac: print("NHẮC", x)
        if not loi: print("ĐẠT" + (" (đọc lại các dòng NHẮC)" if nhac else ""))
    return hong


def in_mach(n):
    """Viec tap n phai lo: doc truoc khi nghi cot truyen."""
    H = json.load(open(os.path.join(GOC, "phim", "so_mach.json"), encoding="utf-8"))["hat_giong"]; print(f"Trước khi viết tập {n}:")
    for h in sorted(H, key=lambda h: h["han"]):
        d = {int(t): c for t, c in {**h["gieo"], **h["nhac"]}.items() if int(t) < n}
        if not d or (h["han"] < n and str(h["han"]) in h["nhac"]): continue
        g = max(d); print(f"  {'PHẢI TRẢ' if h['han'] <= n else 'hạn tập ' + str(h['han'])} | mạch {h['mach']} | {h['ten']} | lần cuối tập {g}: \"{d[g]}\"")
