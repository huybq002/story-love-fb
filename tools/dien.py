"""Diễn giọng: mỗi câu đọc nhiều lần, chọn bản ĐÚNG CHỮ và HỢP CẢM XÚC nhất, rồi chỉnh khoảng ngắt trong câu.
Không đổi cao độ, không đổi tốc độ giọng.
  .venv-giong/bin/python tools/dien.py doc  jobs.json   # tạo các bản đọc
  .venv-nghe/bin/python  tools/dien.py chon jobs.json   # nghe lại bằng máy, chọn, ngắt nghỉ, ghi wav
Mỗi job: text (đưa cho VieNeu), said (chữ cần nghe được), voice, out, take (tiền tố file nháp), kieu (cảm xúc), nghi (giây nghỉ tại mỗi chỗ ngắt, hoặc null).
"""
import difflib, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np

NHIET = [0.55, 0.7, 0.8, 0.85, 0.95]   # nhiệt độ từng lần đọc
CUE = re.compile(r"\[[^\]]*\]")


def doc(jobs):
    from vieneu import Vieneu
    v = Vieneu()
    for n, j in enumerate(jobs):
        for k in range(j.get("so", len(NHIET))):
            t, f = NHIET[k % len(NHIET)], f"{j['take']}.{k}.wav"
            if not os.path.exists(f):
                v.save(v.infer(j["text"], voice=j["voice"], temperature=t), f)
        print("doc", n + 1, len(jobs), flush=True)


# ---------------- chấm và chọn
SO = "không một hai ba bốn năm sáu bảy tám chín".split()


def chu_so(n):
    if n < 10: return SO[n]
    if n > 99: return " ".join(SO[int(c)] for c in str(n))
    c, d = divmod(n, 10)
    dau = "mười" if c == 1 else SO[c] + " mươi"
    return dau if d == 0 else dau + " " + ("mốt" if d == 1 and c > 1 else "lăm" if d == 5 else SO[d])


def tach(s):
    s = unicodedata.normalize("NFC", s.lower()).replace("%", " phần trăm ")
    s = re.sub(r"\d+", lambda m: " " + chu_so(int(m[0])) + " ", s)
    return re.findall(r"\w+", s)


def tran(w):   # bỏ dấu
    return "".join(c for c in unicodedata.normalize("NFD", w.replace("đ", "d")) if not unicodedata.combining(c))


def cho_ngat(said):
    """Các chỗ ngắt trong câu: (số chữ đứng trước, loại '...' hoặc '.')."""
    kq, n = [], 0
    phan = re.split(r"(\.\.\.|…|[.!?])", said.lstrip(".… "))
    for i in range(0, len(phan) - 1, 2):
        n += len(tach(phan[i]))
        if tach("".join(phan[i + 2:])): kq.append((n, "..." if phan[i + 1] in ("...", "…") else "."))
    return kq


def doc_wav(f, sr):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


H = 0.01


def nang_luong(x, sr):
    h = int(sr * H)
    return np.array([np.sqrt(np.mean(x[k:k + h] ** 2) + 1e-12) for k in range(0, max(1, len(x) - h), h)])


def nguong(r): return max(0.006, float(np.percentile(r, 95)) * 0.045)


def cao_do(x, sr=16000):
    """(trung vị, độ lên xuống) của cao độ, tính theo nửa cung; chỉ để SO SÁNH giữa các bản đọc của cùng một câu."""
    n, b, kq = int(sr * .04), int(sr * .02), []
    for k in range(0, len(x) - n, b):
        y = x[k:k + n] - x[k:k + n].mean()
        e = float(np.dot(y, y))
        if e < 1e-3: continue
        a = np.correlate(y, y, "full")[n - 1:]
        lo, hi = sr // 450, sr // 75
        i = lo + int(np.argmax(a[lo:hi]))
        if a[i] / e > 0.35: kq.append(12 * np.log2(sr / i / 100))
    if len(kq) < 5: return 0.0, 0.0
    kq = np.array(kq)
    return float(np.median(kq)), float(np.percentile(kq, 90) - np.percentile(kq, 10))


# trọng số (cao, lên_xuống, chậm, mạnh_nhẹ)
HOP = dict(vui=(.6, 1, -.6, .3), nung=(.8, 1, .4, 0), hoang=(.6, .8, -1, .3), gian=(0, .7, -.8, 1), buon=(-.7, -.6, 1, -.4),
           don=(-.3, -.4, .7, 0), diu=(-.2, -.3, .6, -.5), lang=(-.5, -.5, .6, -.5), nghi=(0, 1, .3, 0), lanh=(-.5, -.3, .2, 0), thuong=(0, .4, 0, 0))


def cham(m, job, f):
    x = doc_wav(f, 16000)
    nho = f + ".nghe.json"   # nhớ kết quả nghe, chọn lại không phải nghe lại
    if os.path.exists(nho) and os.path.getmtime(nho) >= os.path.getmtime(f):
        tu = json.load(open(nho, encoding="utf-8"))
    else:
        seg, _ = m.transcribe(x, language="vi", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
        tu = [(t, float(w.start), float(w.end)) for s in seg for w in s.words for t in tach(w.word)]
        json.dump(tu, open(nho, "w", encoding="utf-8"), ensure_ascii=False)
    can, nghe = tach(job["said"]), [t for t, _, _ in tu]
    a, b = " ".join(can), " ".join(nghe)
    diem = 5 * difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() + 5 * difflib.SequenceMatcher(None, tran(a), tran(b), autojunk=False).ratio()
    sm = difflib.SequenceMatcher(None, [tran(w) for w in can], [tran(w) for w in nghe], autojunk=False)
    khop = {bl.a + i: bl.b + i for bl in sm.get_matching_blocks() for i in range(bl.size)}
    r = nang_luong(x, 16000); ng = nguong(r); co = np.where(r > ng)[0]
    dau, cuoi = (co[0] * H, (co[-1] + 1) * H) if len(co) else (0, len(x) / 16000)
    co_cue = CUE.search(job["text"])
    if khop:
        diem -= 1.5 * min(khop.values())                                   # chữ thừa ở đầu ("xài", "sai"...)
        if not co_cue: diem -= 1.5 * (len(nghe) - 1 - max(khop.values()))   # chữ thừa ở cuối
    if tu and not co_cue:
        diem -= 3 * max(0, tu[0][1] - dau - 0.35) + 3 * max(0, cuoi - tu[-1][2] - 0.45)   # tiếng lạ ngoài lời
    giay = (cuoi - dau) / max(1, len(can))
    diem -= 6 * max(0, giay - 0.6) + 12 * max(0, 0.17 - giay)              # lê thê hoặc nuốt chữ
    cao, len_xuong = cao_do(x)
    loud = r[r > ng]
    return dict(f=f, chu=diem, nghe=b, tu=tu, khop=khop, dac=(cao, len_xuong, giay, float(np.std(loud) / (np.mean(loud) + 1e-9)) if len(loud) else 0))


def ngat_nghi(x, sr, ban, job):
    """Chèn (hoặc rút) khoảng lặng tại các chỗ ngắt cho đúng nhịp mong muốn."""
    tu, khop = ban["tu"], ban["khop"]
    cho = cho_ngat(job["said"])
    dich = job.get("nghi") or [None] * len(cho)
    viec = []
    for (n, loai), muon in zip(cho, list(dich) + [None] * len(cho)):
        j = khop.get(n - 1)
        if j is None and n in khop: j = khop[n] - 1
        if j is None or j < 0 or j + 1 >= len(tu): continue
        viec.append((tu[j][2], tu[j + 1][1], muon if muon is not None else (0.55 if loai == "..." else 0.3), muon is not None))
    r = nang_luong(x, sr); ng = nguong(r)
    for ket, mo, muon, co_dinh in sorted(viec, reverse=True):   # làm từ cuối lên để mốc phía trước không lệch
        a, b = max(0, int((min(ket, mo) - 0.18) / H)), min(len(r), int((max(ket, mo) + 0.18) / H) + 1)
        if b - a < 2: continue
        lang, i, tot = r[a:b] < ng, 0, (0, 0)
        while i < len(lang):
            if lang[i]:
                k = i
                while k < len(lang) and lang[k]: k += 1
                if k - i > tot[0]: tot = (k - i, i)
                i = k
            else: i += 1
        co = tot[0] * H
        giua = (a + tot[1] + tot[0] / 2) * H if tot[0] else (a + int(np.argmin(r[a:b])) + .5) * H
        p = int(giua * sr)
        if muon - co > 0.04:
            fa = int(.012 * sr); truoc, sau = x[:p].copy(), x[p:].copy()
            if len(truoc) > fa: truoc[-fa:] *= np.linspace(1, 0, fa)
            if len(sau) > fa: sau[:fa] *= np.linspace(0, 1, fa)
            x = np.concatenate([truoc, np.zeros(int((muon - co) * sr), np.float32), sau])
        elif co - muon > 0.3 and not co_dinh:
            bo = int((co - muon) * sr / 2)
            x = np.concatenate([x[:p - bo], x[p + bo:]])
    return x


def got_mep(x, sr):
    r = nang_luong(x, sr); co = np.where(r > nguong(r) * 0.8)[0]
    if not len(co): return x
    return x[max(0, int((co[0] * H - 0.03) * sr)):int(((co[-1] + 1) * H + 0.07) * sr)]


def chon(jobs):
    from faster_whisper import WhisperModel
    m = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
    bc = []
    for n, j in enumerate(jobs):
        bans = [cham(m, j, f"{j['take']}.{k}.wav") for k in range(j.get("so", len(NHIET)))]
        d = np.array([b["dac"] for b in bans], float)
        z = (d - d.mean(0)) / (d.std(0) + 1e-6)
        w = np.array(HOP.get(j.get("kieu") or "thuong", HOP["thuong"]), float)
        for b, zz in zip(bans, z): b["tong"] = b["chu"] + 0.3 * float(np.dot(w, zz))
        tot = max(bans, key=lambda b: b["tong"])
        x = got_mep(ngat_nghi(doc_wav(tot["f"], 48000), 48000, tot, j), 48000)
        with wave.open(j["out"], "wb") as o:
            o.setnchannels(1); o.setsampwidth(2); o.setframerate(48000); o.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
        bc.append(dict(said=j["said"], voice=j["voice"], ban=bans.index(tot), chu=round(tot["chu"], 2), nghe=tot["nghe"], dai=round(len(x) / 48000, 2)))
        print("chon", n + 1, len(jobs), round(tot["chu"], 2), j["said"], "|", tot["nghe"], flush=True)
    json.dump(bc, open(os.path.splitext(sys.argv[2])[0] + "_bao_cao.json", "w"), ensure_ascii=False, indent=0)


if __name__ == "__main__":
    ds = json.load(open(sys.argv[2], encoding="utf-8"))
    {"doc": doc, "chon": chon}[sys.argv[1]](ds)
