"""Lenh gop cho video ngan (ep22) va phim dai (film3). Dung theo thu tu:
  python3 tools/dung.py gan ep22       5 tap gan nhat da dung kieu gay cuoi, kieu ket, boi canh nao
  python3 tools/dung.py soat FILE.md   soát kịch bản chữ trước khi gửi duyệt
  python3 tools/dung.py kiem ep22      kiem tra kich ban (khong can giong)
  python3 tools/dung.py xem ep22       + anh tong hop tung cau -> xem/ep22_*.jpg (khong can giong)
  python3 tools/dung.py giong ep22     tao giong + nhac + tieng dong
  python3 tools/dung.py xuat ep22      xuat video + kiem tra file -> remotion/out/ep22.mp4 (vai phut, chay nen)
  python3 tools/dung.py mach film3     phim dai: chi tiet da gieo, cai nao phai tra o tap nay
  python3 tools/dung.py ten            phim dai: ten boi canh, dao cu, trang phuc co that
  python3 tools/dung.py thuvien        ve lai anh minh hoa thu vien -> thu-vien/*.jpg va THU-VIEN.md"""
import glob, json, math, os, re, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(HERE); RM = os.path.join(GOC, "remotion"); sys.path[:0] = [GOC, HERE]
FPS = 30; TAM = os.path.join(tempfile.gettempdir(), "story-dung"); os.makedirs(TAM, exist_ok=True)
if os.path.exists("/root/.ccr/ca-bundle.crt"): os.environ.setdefault("REQUESTS_CA_BUNDLE", "/root/.ccr/ca-bundle.crt"); os.environ.setdefault("SSL_CERT_FILE", "/root/.ccr/ca-bundle.crt")


def chay(cmd, **k):
    r = subprocess.run(cmd, capture_output=True, text=True, **k)
    if r.returncode: sys.exit(f"HỎNG: {' '.join(map(str, cmd))[:200]}\n{(r.stdout + r.stderr)[-2500:]}")
    return r.stdout + r.stderr


def goi_code():
    """Kiem kieu TypeScript va dong goi Remotion."""
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=RM, capture_output=True, text=True)
    if r.returncode: sys.exit("HỎNG TypeScript:\n" + r.stdout[-2500:])
    b = os.path.join(TAM, "goi"); chay(["npx", "remotion", "bundle", "src/index.ts", f"--out-dir={b}", "--log=error"], cwd=RM); return b


def nhap(ma, ls):
    """Timeline nhap tu do dai uoc luong, khi chua co giong."""
    from kiem_tra import uoc; from gen import SKIP
    out, t = [], 0.0
    for l in ls:
        d = {k: v for k, v in l.items() if k not in SKIP}; n = uoc(l); noi = bool(l.get("text"))
        d.update(t0=round(t, 3), start=round(t + (0.15 if noi else 0), 3), end=round(t + n, 3), t1=round(t + n + l.get("pad", 0.4), 3), env=[0.3, 0.9, 0.5, 0.8] * 40 if noi else [0]); t = d["t1"]; out.append(d)
    return dict(id="ep17b", fps=24, total=round(t + 0.2, 3), lines=out)   # id chi de tim file am thanh, xem truoc khong dung tieng


def ghep(o, cot, ten, w=300, chu=34):
    """o: [(file, nhan)] -> anh luoi co nhan."""
    from PIL import Image, ImageDraw, ImageFont
    phong = next((p for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf", "/System/Library/Fonts/Supplemental/Arial Unicode.ttf", "/System/Library/Fonts/Supplemental/Arial.ttf"] if os.path.exists(p)), None)
    fo = ImageFont.truetype(phong, 15) if phong else ImageFont.load_default()
    ims = [Image.open(f).convert("RGB") for f, _ in o]; h = round(w * ims[0].height / ims[0].width); hang = math.ceil(len(o) / cot)
    A = Image.new("RGB", (cot * w, hang * (h + 44)), "#111"); d = ImageDraw.Draw(A)
    for i, (im, (_, n)) in enumerate(zip(ims, o)):
        x, y = i % cot * w, i // cot * (h + 44); A.paste(im.resize((w, h)), (x, y + 44))
        for k in range(2): d.text((x + 5, y + 4 + k * 19), n[k * chu:(k + 1) * chu], font=fo, fill="#ffe36a" if k == 0 else "#ddd")
    os.makedirs(os.path.dirname(ten), exist_ok=True); A.save(ten, quality=82); return ten


def chup(viec): f = os.path.join(TAM, "viec.json"); json.dump(viec, open(f, "w")); chay(["node", os.path.join(HERE, "xem_truoc.cjs"), os.path.join(TAM, "goi"), f], cwd=RM)


def xem(ma):
    from episodes import EPISODES, nap_tap; from films import nap_phim, FILMS; from kiem_tra import la_phim
    phim = la_phim(ma); ls = (nap_phim if phim else nap_tap)(ma) if ma.endswith(".py") else (FILMS if phim else EPISODES)[ma]; ma = ("phim" if phim and ma.endswith(".py") else "") + os.path.basename(ma).replace(".py", "")
    goi_code(); tl = nhap(ma, ls); tl["id"] = "film1" if phim else tl["id"]; f = os.path.join(TAM, ma + ".json"); json.dump(tl, open(f, "w")); D = os.path.join(TAM, "o_" + ma); shutil.rmtree(D, True); os.makedirs(D)
    viec, o = [dict(tl=f, frame=0, out=f"{D}/000.png")], [(f"{D}/000.png", "KHUNG ĐẦU TIÊN (ảnh bìa)")]
    for i, l in enumerate(tl["lines"]):
        a, b = l["t0"] * FPS, l["t1"] * FPS; cuoi = i == len(tl["lines"]) - 1
        # hai khung: luc hanh dong (som) va luc on dinh (cuoi cau)
        for k, fr in (("a", min(a + 8, (a + b) / 2)), ("b", b - (22 if cuoi else 4))):
            if phim and k == "a" and l["text"] and not l.get("go"): continue   # phim dai: cau thoai chi can mot khung
            p = f"{D}/{i + 1:03d}{k}.png"; viec.append(dict(tl=f, frame=int(fr), out=p))
            o.append((p, f"{i + 1}{k} {l['scene']} {'im: ' if not l['text'] else ''}{l['text'] or ' '.join(x for x in (l.get('ah') and 'Bo ' + l['ah'], l.get('aw') and 'Mít ' + l['aw'], ' '.join(l.get('pr', [])), l.get('cap')) if x)}"))
    chup(viec); ra = []
    for f in glob.glob(os.path.join(GOC, "xem", ma + "_*.jpg")): os.remove(f)
    for k in range(0, len(o), 24): ra.append(ghep(o[k:k + 24], 4 if phim else 8, os.path.join(GOC, "xem", f"{ma}_{k // 24 + 1}.jpg"), w=460 if phim else 230, chu=52 if phim else 26))
    print("Ảnh xem trước (mở TẤT CẢ ra soi, số trong nhãn = số dòng):"); print("\n".join("  " + x for x in ra))
    print("""Soi từng ô, ghi số ô hỏng rồi mới sửa:
 1. Khung đầu: chữ hook đủ to, mặt rõ, đoán được chuyện gì đang xảy ra?
 2. Có chữ, đạo cụ hay thẻ câu hỏi che MẮT hoặc MIỆNG không?
 3. Đạo cụ có nhảy chỗ, biến mất, lơ lửng hay sai cỡ giữa hai ô liền nhau không?
 4. Biểu cảm và hướng nhìn có khớp lời không? Người kia có phản ứng không?
 5. Ô 'a' và 'b' của nhịp im có khác nhau không? Nếu giống hệt thì nhịp đó đang chết.
 6. Phụ đề có đè lên chi tiết cần thấy không? Có viền đen, tràn chữ không?
 7. Che hết lời thoại, chỉ nhìn hình: có hiểu được trò cười không?""")


def giong(ma): print(chay([sys.executable, os.path.join(GOC, "gen.py"), ma], cwd=GOC)[-300:])


def xuat(ma):
    tl = json.load(open(os.path.join(RM, "public", ma, "timeline.json"))); b = goi_code(); ra = os.path.join(RM, "out", ma + ".mp4")
    chay(["npx", "remotion", "render", b, ma.capitalize(), ra, "--log=error", "--concurrency=4"], cwd=RM)
    dai = float(chay(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ra])); do = chay(["ffmpeg", "-hide_banner", "-i", ra, "-af", "ebur128=peak=true", "-vf", "blackdetect=d=0.3:pix_th=0.05", "-f", "null", "-"])
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", do)[-1]); loi = []
    if abs(dai - tl["total"]) > 0.5: loi.append(f"dài {dai:.1f}s, kịch bản {tl['total']:.1f}s")
    if dai > 45.5 and not ma.startswith("film"): loi.append(f"dài {dai:.1f}s, quá 45s")
    if not -17 <= lufs <= -13: loi.append(f"âm lượng {lufs} LUFS, cần khoảng -15")
    if "black_start" in do: loi.append("có đoạn hình đen")
    print(f"{ra}\n{dai:.1f} giây, {lufs} LUFS, {os.path.getsize(ra) / 1e6:.0f} MB"); print("\n".join("LỖI " + x for x in loi) or "ĐẠT. Chưa ai NGHE tiếng: phải nói rõ điều này với người dùng."); return bool(loi)


def thuvien():
    from kit import BIEU_CAM, Canh, tap, NGOAI_TRAI
    TV = json.load(open(os.path.join(HERE, "thu_vien.json"), encoding="utf-8")); goi_code(); D = os.path.join(TAM, "tv"); shutil.rmtree(D, True); os.makedirs(D); viec = []
    def mot(ten, boi, khung, **kw):
        ko = boi.startswith(("anh", "nk")); c = Canh("A", boi, bo=None if ko else [290, 870, 1.0], mit=None if ko else [790, 870, 1.0]).im(1.0, **kw); ls = tap(c, hook="", cau_hoi=""); ls[0].pop("hook"); ls[0].pop("endq", None); ls[0].pop("tr", None)
        f = f"{D}/{ten}.json".replace(":", "_"); json.dump(nhap("tv", ls), open(f, "w")); o = []
        for k in khung: p = f.replace(".json", f"_{k}.png"); viec.append(dict(tl=f, frame=k, out=p, scale=0.25)); o.append(p)
        return o
    N = {"boi-canh": [], "dao-cu": [], "bieu-cam": [], "hanh-dong": []}
    for n in TV["boi_canh"]: N["boi-canh"] += [(p, n) for p in mot("b_" + n, n, [20], do=["blanket:1090"] if n == "phongNgu" else None)]
    for n in TV["dao_cu"]:
        v = TV["anh_mau"].get(n, ["bepChieu", [""]])
        for a in v[1]: x = n + (":" + a if a else ""); N["dao-cu"] += [(p, x) for p in mot("d_" + x.replace("/", "_"), v[0], [12], do=[x])]
    for n in BIEU_CAM: N["bieu-cam"] += [(p, n) for p in mot("c_" + n, "bepChieu", [20], bo=n, mit=n + "@nhau")]
    for n in TV["hanh_dong"]: N["hanh-dong"] += [(p, f"{n} khung {k}") for p, k in zip(mot("h_" + n, "bepChieu", [2, 7, 16], lam_bo=n, lam_mit=n), (2, 7, 16))]
    chup(viec)
    for k, o in N.items(): ghep(o, {"hanh-dong": 9}.get(k, 7), os.path.join(GOC, "thu-vien", k + ".jpg"), w=200, chu=22)
    from gen import SFX
    b = lambda d: "\n".join(f"| `{k}` | {v[1] if isinstance(v, list) else v} |" for k, v in d.items())
    open(os.path.join(GOC, "THU-VIEN.md"), "w", encoding="utf-8").write(f"""# Thư viện (tự sinh bằng `python3 tools/dung.py thuvien`, sửa mô tả ở `tools/thu_vien.json`)

Mở ảnh trong `thu-vien/` trước khi chọn: `boi-canh.jpg`, `dao-cu.jpg`, `bieu-cam.jpg`, `hanh-dong.jpg` (mỗi hành động 3 khung).

## Bối cảnh
| Tên | Mô tả |
|---|---|
{b(TV['boi_canh'])}

Các bối cảnh cũ trong `Sets.tsx`, `SetsNew.tsx` chưa căn cho bố cục mới, tránh dùng.

## Đạo cụ (`do=["ten:thamso"]`)
| Tên | Tham số và ý nghĩa |
|---|---|
{b(TV['dao_cu'])}

## Biểu cảm (`bo="gian@nhau"`)
{', '.join(f'`{k}`' for k in BIEU_CAM)}. Hướng nhìn sau `@`: `nhau` (sang người kia), `do` (xuống đạo cụ giữa), `trai`, `phai`, `len`, `xuong`, `thang`.

## Hành động (`lam_bo=`, `lam_mit=`)
| Tên | Ý nghĩa |
|---|---|
{b(TV['hanh_dong'])}

## Máy quay (`may=`)
| Tên | Dùng khi |
|---|---|
{b(TV['may_quay'])}

## Tiếng động (`tieng=[("tick", 0.1)]`, số là giây tính từ đầu câu)
{', '.join(f'`{k}` {v}' for k, v in TV['tieng'].items() if k in SFX)}

## Trang phục
Bo: {', '.join(TV['trang_phuc']['h'])}. Mít: {', '.join(TV['trang_phuc']['w'])}.

## Nhạc theo cảnh (`nhac=`) và tiếng nền (`am=`)
Nhạc: `len` rón rén hài, `nhe` hài không trống, `am` ấm áp, `lang` thưa và lắng, `im` không nhạc. Tiếng nền: `hum`, `rain`, `night`, `crowd`, `traffic`, `wash`, `car`.
""")
    print("xong thu-vien/*.jpg và THU-VIEN.md")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("gan", "soat", "kiem", "xem", "giong", "xuat", "thuvien", "mach", "ten"): sys.exit(__doc__)
    lenh, ds = sys.argv[1], sys.argv[2:]
    if lenh == "thuvien": thuvien(); sys.exit()
    import kiem_tra
    if lenh == "ten": t = kiem_tra.ten_code(); print("\n".join(f"{n}: {', '.join(t[k])}" for n, k in (("Bối cảnh (set)", "phim_canh"), ("Đạo cụ (props)", "phim_do"), ("Trang phục (cos)", "phim_ao")))); sys.exit()
    if not ds: sys.exit(__doc__)
    if lenh == "mach": import kiem_phim; [kiem_phim.in_mach(int(re.search(r"\d+", m)[0])) for m in ds]; sys.exit()
    if lenh == "soat": import soat_kich_ban; sys.exit(1 if soat_kich_ban.main(ds) else 0)
    if lenh == "gan":
        from episodes import EPISODES
        for m in ds: kiem_tra.in_gan(m, EPISODES)
        sys.exit()
    if kiem_tra.main(ds): sys.exit("\nCòn LỖI: sửa kịch bản trước, chưa làm bước này.")
    if lenh != "kiem": sys.exit(max([bool({"xem": xem, "giong": giong, "xuat": xuat}[lenh](m)) for m in ds]))
