"""Kiem tra kich ban truoc khi dung: python3 tools/kiem_tra.py ep22 [ep23 ...]   (LOI = phai sua, NHAC = doc lai va can nhac)"""
import json, os, re, subprocess, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(HERE); sys.path.insert(0, GOC)
TV = json.load(open(os.path.join(HERE, "thu_vien.json"), encoding="utf-8"))
CHU_CAU, CHU_HOOK, GIAY_MAX = 8, 6, 45
KHOA = set("scene who text pad rate pitch vol dur cap mood sfx set cam h w flip hold order card cardc tr dim ccap eH eW bH bW ah aw lookH lookW pop bw cH cW tH tW capeH hook endq endq2 foc chew puff bites bite safe pr mkH mkW bowW nhac am kc kk bpm phone cy cs cc dien nghi cue lien".split())
MAT, MAY = {"open", "angry", "down", "half", "wide", "happy", "cry", "sleep"}, {"none", "angry", "worry", "up"}
# tap da lam truoc khi co kit.py: (kieu gay cuoi, kieu ket, boi canh)
DA_LAM = {"ep17b": ("an vung sau lung", "doi thua de thuong", {"bepSang0", "bepSang1"}), "ep18b": ("do day dan", "quay lai cau dau", {"sieuThi", "quayTinh", "bepChieu"}),
          "ep19b": ("may vach mat", "do vat noi thay", {"phongToi", "phongAm"}), "ep20b": ("lat anh lo su that", "dung hinh tam anh", {"phongMua"}), "ep21b": ("gia benh doi vai", "bat chuoc nguoc lai", {"phongNgu"})}
MOTIF = ["cá kho", "mười năm", "rửa chén", "nước mắm", "trà sữa", "trứng", "album", "con mèo", "siêu thị", "giả bệnh"]
CHAO = re.compile(r"^(xin chào|chào (cả nhà|mọi người|các bạn|quý)|quý vị|kính thưa|hôm nay (mình|em|anh) sẽ)", re.I)


def kieu(s): return re.sub(r"\s+", " ", "".join(c for c in unicodedata.normalize("NFD", (s or "").lower().replace("đ", "d")) if unicodedata.category(c) != "Mn")).strip()   # so khong phan biet dau, hoa thuong
def so_chu(t): return len(re.findall(r"\w+", t))
def uoc(l): return float(l.get("dur", 1.0)) if not l.get("text") else 0.26 + 0.204 * so_chu(l["text"]) + 0.12 * l["text"].count("...") + 0.15
def tong(ls): return sum(uoc(l) + l.get("pad", 0.4) for l in ls)
def thu_tu(ma): return int(re.search(r"\d+", ma)[0])


def tap_gan(ma, moi_tap): return sorted((m for m in moi_tap if thu_tu(m) < thu_tu(ma) and moi_tap[m][0].get("safe") and not m.endswith("s")), key=thu_tu)[-5:]
def da_dung(m, moi_tap): return DA_LAM.get(m) or (moi_tap[m][0].get("kc"), moi_tap[m][0].get("kk"), {l["set"] for l in moi_tap[m] if isinstance(l.get("set"), str)})
def in_gan(ma, moi_tap):
    print(f"5 tập gần nhất trước {ma} đã dùng (tránh lặp):")
    for m in tap_gan(ma, moi_tap): c, k, b = da_dung(m, moi_tap); print(f"  {m}: gây cười = {c} | kết = {k} | bối cảnh = {', '.join(sorted(b))}")


def kiem(ma, ls, moi_tap, ten):
    loi, nhac = [], []
    E = lambda i, s: loi.append(f"dòng {i + 1}: {s}" if i is not None else s)
    W = lambda i, s: nhac.append(f"dòng {i + 1}: {s}" if i is not None else s)
    from gen import SFX
    L0, noi = ls[0], [(i, l) for i, l in enumerate(ls) if l.get("text")]
    if not L0.get("safe"): E(None, "thiếu safe=True ở dòng đầu (dùng tap(...) trong kit.py)")
    if not L0.get("hook"): E(None, "thiếu hook")
    elif so_chu(L0["hook"]) > CHU_HOOK: E(None, f"hook {so_chu(L0['hook'])} chữ, tối đa {CHU_HOOK}: {L0['hook']}")
    if not ls[-1].get("endq"): E(None, "thiếu câu hỏi cuối (cau_hoi)")
    t = tong(ls)
    if t > GIAY_MAX: E(None, f"ước {t:.0f} giây, tối đa {GIAY_MAX}")
    if not noi: E(None, "không có câu thoại"); return loi, nhac, t
    if (tr := sum(uoc(l) for l in ls[:noi[0][0]])) > 1.2: E(None, f"câu đầu bắt đầu ở giây {tr:.1f}, phải trước 1,2 giây")
    for i, l in noi[:3]:
        if CHAO.search(l["text"]): E(i, f"mở đầu bằng lời chào: {l['text']}")
    im = sum(1 for l in ls if not l.get("text"))
    if im < 5: E(None, f"chỉ có {im} nhịp chỉ diễn (im), cần ít nhất 5")
    if ls[-1].get("text") and ls[-1].get("pad", 0) < 1.4 or (not ls[-1].get("text") and ls[-1].get("dur", 0) < 2.4): E(len(ls) - 1, "câu hỏi cuối cần chỗ: nghi>=1.6 (có thoại) hoặc im>=2.6 giây")
    seen, truoc, sc = [], None, {}
    for i, l in enumerate(ls):
        for k in set(l) - KHOA: E(i, f"trường lạ '{k}' (sai chính tả?)")
        s = l["scene"]; dau = s not in seen
        if dau:
            seen.append(s); sc = {}
            if not l.get("set"): E(i, f"cảnh {s} thiếu bối cảnh")
        elif s != seen[-1]: E(i, f"cảnh {s} bị xen giữa cảnh khác: mỗi cảnh phải liền mạch, đặt tên mới nếu quay lại")
        for n in ([l["set"]] if isinstance(l.get("set"), str) else l.get("set") or []):
            if n in ten["cu"] and not n.startswith("bepSang"): W(i, f"bối cảnh cũ '{n}' chưa căn cho bố cục mới, xem kỹ ảnh xem trước")
            elif n not in ten["moi"] + ten["cu"]: E(i, f"không có bối cảnh '{n}'")
        for p in l.get("pr", []):
            n, _, a = re.sub(r"@(bo|mit)$", "", p).partition(":")
            if n not in ten["dao_cu"]: E(i, f"không có đạo cụ '{n}'")
            elif n in TV["dao_cu"] and not re.fullmatch(TV["dao_cu"][n][0], a): E(i, f"đạo cụ '{p}' sai tham số; {TV['dao_cu'][n][1]}")
        for k in ("ah", "aw"):
            if l.get(k) and l[k] not in TV["hanh_dong"]: E(i, f"không có hành động '{l[k]}'")
        if l.get("cam") and l["cam"] not in TV["may_quay"]: E(i, f"không có máy quay '{l['cam']}'")
        if l.get("cam") == "shake" and uoc(l) + l.get("pad", 0) > 1.6 : W(i, "rung mạnh quá 1,6 giây dễ khó chịu")
        for x in l.get("sfx", []):
            if x[0] not in SFX: E(i, f"không có tiếng '{x[0]}'")
        for k in ("eH", "eW"):
            if l.get(k) and l[k] not in MAT: E(i, f"mắt '{l[k]}' không có")
        for k in ("bH", "bW"):
            if l.get(k) and l[k] not in MAY: E(i, f"mày '{l[k]}' không có")
        for k, w in (("cH", "h"), ("cW", "w")):
            if l.get(k) and l[k] not in TV["trang_phuc"][w]: E(i, f"trang phục '{l[k]}' không có")
        if l.get("text"):
            n = so_chu(l["text"])
            if n > CHU_CAU: E(i, f"{n} chữ, tối đa {CHU_CAU}: {l['text']}")
            if len(re.findall(r"[.!?]+(?:\s|$)", l["text"].replace("...", ","))) > 2: E(i, "quá 2 câu trong một lượt")
        # vi tri: dau nhan vat khong de len nhau, khong ra ngoai khi can canh
        for k in ("h", "w"):
            if l.get(k): sc[k] = l[k][-3:]
        if "h" in sc and "w" in sc and 0 < sc["h"][0] < 1080 and 0 < sc["w"][0] < 1080:
            d = abs(sc["h"][0] - sc["w"][0]) / (464 * (sc["h"][2] + sc["w"][2]) / 2)
            if d < 0.7: W(i, "hai cái đầu che nhau nhiều, giãn vị trí ra")
        # di xe: nguoi lai tren yen, sau tay lai, tay nam tay lai (loi tap 33 ban dau)
        for p in l.get("pr", []):
            n, _, a = p.partition(":"); X = TV.get("cho_ngoi", {}).get(n)
            if not X or a == "dat": continue
            for k, ten_ai in (("h", "Bo"), ("w", "Mít")):
                q = sc.get(k); lai = k == "h"
                if not q or q[0] > 1080 or (a == "dung" and not lai): continue
                if q[0] < X["tay_lai"] + 40: E(i, f"{ten_ai} ngồi trước tay lái của {n} (x={q[0]}): phải ngồi trên yên, x từ {X['tay_lai'] + 40} tới {X['yen'][1]}")
                elif q[0] > X["yen"][1]: E(i, f"{ten_ai} ngồi lọt ra sau yên {n} (x={q[0]})")
                if abs(q[1] + 421 * q[2] - X["mat_yen"]) > 45: E(i, f"{ten_ai} không chạm mặt yên {n}: y + 421*cỡ phải gần {X['mat_yen']}")
            if a != "dung" and "h" in sc and not any(z.startswith("tay:bo:") and "-/" not in z and not z.endswith("/-") for z in l["pr"]): E(i, f"{n} đang chạy mà Bo không nắm tay lái bằng hai tay (tay:bo:.../...)")
        if l.get("foc") and l["foc"][2] > 1.7: W(i, "cận cảnh quá 1.7 lần, mặt có thể tràn khung")
        if truoc is not None and not dau:
            a, b = ({re.split("[:@]", p)[0] for p in q.get("pr", [])} - {"tay"} for q in (truoc, l))
            if a - b: W(i, f"đạo cụ biến mất giữa cảnh: {', '.join(a - b)}")
            hinh = lambda q: [q.get(k) for k in ("foc", "eH", "eW", "bH", "bW", "ah", "aw", "lookH", "lookW", "pr", "h", "w", "bites", "mkH", "mkW")]
            if hinh(truoc) == hinh(l): W(i, "hình y hệt câu trước (đứng hình): đổi biểu cảm, hành động hoặc cận cảnh")
        truoc = l
    # chong lap voi cac tap khac
    cac = {l["text"].strip(" .!?").lower() for l in ls if l.get("text") and so_chu(l["text"]) >= 4}
    if ma == "ep999": moi_tap = {ma: ls}   # file mau / nhap goi bang duong dan: khong so trung
    for m2, l2 in moi_tap.items():
        if thu_tu(m2) >= thu_tu(ma): continue
        for c in cac & {l["text"].strip(" .!?").lower() for l in l2 if l.get("text")}: W(None, f"câu trùng {m2}: {c}")
    gan = tap_gan(ma, moi_tap)
    van = " ".join(l["text"].lower() for l in ls if l.get("text")); boi = {l["set"] for l in ls if isinstance(l.get("set"), str)}
    kc, kk = L0.get("kc"), L0.get("kk")
    if ma not in DA_LAM and not ma.endswith("s") and not (kc and kk): E(None, "thiếu kieu_cuoi hoặc kieu_ket trong tap(...)")
    for m2 in gan:
        c2, k2, b2 = da_dung(m2, moi_tap)
        if kc and kieu(kc) == kieu(c2): E(None, f"kiểu gây cười trùng {m2}: {kc}")
        if kk and kieu(kk) == kieu(k2): E(None, f"kiểu kết trùng {m2}: {kk}")
        if boi & b2: W(None, f"bối cảnh trùng {m2}: {', '.join(sorted(boi & b2))} (người xem đã chê lặp bối cảnh)")
        v2 = " ".join(l["text"].lower() for l in moi_tap[m2] if l.get("text"))
        for m in MOTIF:
            if m in van and m in v2: W(None, f"chi tiết '{m}' đã có ở {m2}")
    if ls[-1].get("ah") == "lean" and ls[-1].get("aw") == "lean" and any((l.get("pop") or [""])[0] == "♥" for l in ls[-3:]): W(None, "kết ôm + tim bay: kiểu kết cũ đã dùng nhiều")
    td = re.findall(r"\b(nè|nha|hen|hông|hổng|mà|á|nghen)\b", van)
    for x in set(td):
        if td.count(x) > 4: W(None, f"'{x}' xuất hiện {td.count(x)} lần")
    return loi, nhac, t


def la_phim(ma): return os.path.basename(ma).startswith("film") or os.path.basename(os.path.dirname(os.path.abspath(ma))) == "phim"
def ten_code():
    if not os.path.isdir(os.path.join(GOC, "remotion", "node_modules", "esbuild")): sys.exit("Máy này chưa cài đặt. Chạy: bash tools/cai_dat.sh")
    r = subprocess.run(["node", os.path.join(HERE, "lay_ten.cjs")], capture_output=True, text=True)
    if r.returncode: sys.exit("HỎNG khi đọc bối cảnh, đạo cụ trong code:\n" + r.stderr[-1500:])
    return json.loads(r.stdout)


def main(ds):
    from episodes import EPISODES, nap_tap
    ten = ten_code(); hong = 0
    for n in [x for x in ten["dao_cu"] if x not in TV["dao_cu"]] + [x for x in ten["moi"] if x not in TV["boi_canh"]]:
        print(f"LỖI  '{n}' chưa có mô tả trong tools/thu_vien.json"); hong += 1
    ph = [m for m in ds if la_phim(m)]
    if ph: import kiem_phim; hong += kiem_phim.main(ph, ten)
    for ma in [m for m in ds if m not in ph]:
        if ma.endswith(".py"): p, ma = ma, "ep999"; EPISODES[ma] = nap_tap(p)
        if ma not in EPISODES: print(f"LỖI  không có tập {ma}: cần file tap/{ma}.py"); hong += 1; re.fullmatch(r"ep\d+[a-z]*", ma) and in_gan(ma, EPISODES); continue
        loi, nhac, t = kiem(ma, EPISODES[ma], EPISODES, ten); ls = EPISODES[ma]; hong += len(loi)
        print(f"== {ma}: ước {t:.0f} giây, {sum(bool(l.get('text')) for l in ls)} câu, {sum(not l.get('text') for l in ls)} nhịp chỉ diễn")
        for x in loi: print("LỖI ", x)
        for x in nhac: print("NHẮC", x)
        if not loi: print("ĐẠT" + (" (đọc lại các dòng NHẮC)" if nhac else ""))
    return hong


if __name__ == "__main__": sys.exit(1 if main(sys.argv[1:]) else 0)
