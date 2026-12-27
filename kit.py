"""Bo viet kich ban video ngan (dung cho moi tap moi trong thu muc tap/).
Y chinh: Canh tu NHO dao cu, bieu cam, vi tri, no, mo hoi... cua cau truoc, nen khong bi mat do giua canh.
Hanh dong (lam_bo / lam_mit) va can canh (gan) chi co hieu luc cho dung cau do. Xem vi du: tap/_mau.py, tu dien: THU-VIEN.md"""

# ---- vi tri chuan (x, y, co). Dau rong ~464 * co; mat ban y=1230; phu de y=1520
TRAI, PHAI = [290, 870, 1.0], [790, 870, 1.0]
NGOAI_TRAI, NGOAI_PHAI = [-340, 870, 1.0], [1420, 870, 1.0]

# ---- bieu cam: ten -> (mat, may)
BIEU_CAM = {
    "thuong": ("open", "none"), "ngay_tho": ("open", "up"), "xin": ("open", "worry"),
    "cuoi": ("happy", "up"), "cuoi_ngai": ("happy", "worry"),
    "hoang": ("wide", "worry"), "ngo_ngac": ("wide", "up"), "quat": ("wide", "angry"),
    "tinh_bo": ("half", "none"), "nghi_ngo": ("half", "up"), "gian": ("half", "angry"), "buon": ("half", "worry"),
    "khoc": ("cry", "worry"), "ngu": ("sleep", "none"),
}
# ---- huong nhin: ten -> (x, y); "nhau" = nhin sang nguoi kia, "do" = nhin xuong dao cu giua khung
NHIN = {"thang": (0, 0), "trai": (-20, 0), "phai": (20, 0), "len": (0, -24), "xuong": (0, 28)}
_XONG = {"pot:open": "pot:x", "album:flip": "album", "tra:out": "tra"}   # trang thai sau khi dong tac chay xong
GIONG = {None: "+0%", "diu": "-10%", "thi_tham": "-35%", "to": "+20%"}


def _mat(ma, ai, x):
    """'gian@nhau' -> mat, may, huong nhin."""
    ten, _, nh = ma.partition("@")
    if ten not in BIEU_CAM: raise ValueError(f"Bieu cam '{ten}' khong co. Co: {', '.join(BIEU_CAM)}")
    s = 1 if x < 540 else -1
    if nh in ("nhau", ""): v = [16 * s, 0] if nh else [0, 0]
    elif nh == "do": v = [14 * s, 26]
    elif nh in NHIN: v = list(NHIN[nh])
    else: raise ValueError(f"Huong nhin '{nh}' khong co. Co: nhau, do, {', '.join(NHIN)}")
    return *BIEU_CAM[ten], v


class Canh:
    def __init__(self, ten, boi, do=(), bo=TRAI, mit=PHAI, ao_bo=None, ao_mit=None, may="still", chuyen=None, nhac="len", am=None, no=None, tren="mit"):
        """ten: A, B, C... | boi: ten boi canh | do: dao cu ["ten:thamso"] | bo/mit: vi tri, None = khong co mat
        ao_bo/ao_mit: trang phuc | chuyen: flash|fade|wipe|None | nhac: len|nhe|am|lang|im | am: tieng nen | tren: ai ve de len tren"""
        self.ten, self.dong = ten, []
        self.do, self.vt = list(do), {"h": bo, "w": mit}
        self.bc = {"h": "thuong", "w": "thuong"}; self.dau = {"h": None, "w": None}; self.no = no
        self.dau_canh = dict(set=boi, cam=may, order="hw" if tren == "mit" else "wh", nhac=nhac)
        for k, v in dict(h=bo, w=mit, cH=ao_bo, cW=ao_mit, tr=chuyen, am=am).items():
            if v is not None: self.dau_canh[k] = v

    def _them(self, d, bo=None, mit=None, lam_bo=None, lam_mit=None, do=None, may=None, gan=None, tieng=(), bo_toi=None, mit_toi=None, mo_hoi=None, dau_bo=None, dau_mit=None, no=None, **khac):
        for ai, v in (("h", bo_toi), ("w", mit_toi)):
            if v is not None: self.vt[ai] = v; d[ai] = v
        for ai, v in (("h", bo), ("w", mit)):
            if v is not None: self.bc[ai] = v
        if mo_hoi is not None: self.dau["h"] = "sweat" if "bo" in mo_hoi else None; self.dau["w"] = "sweat" if "mit" in mo_hoi else None
        for ai, v in (("h", dau_bo), ("w", dau_mit)):
            if v is not None: self.dau[ai] = v or None
        if no is not None: self.no = no
        if do is not None: self.do = list(do)
        for ai, K in (("h", "H"), ("w", "W")):
            if self.vt[ai] is None: continue
            d["e" + K], d["b" + K], d["look" + K] = _mat(self.bc[ai], ai, self.vt[ai][0])
            if self.dau[ai]: d["mk" + K] = self.dau[ai]
        if self.no: d["bowW"] = self.no
        if self.do: d["pr"] = list(self.do)
        # dao cu dang chay mot lan ("cart:2!") -> cau sau giu nguyen trang thai cuoi
        self.do = [p if p.startswith("tay:") else _XONG.get(p, p.replace("!@", "@").rstrip("!").split(",")[0]) for p in self.do]
        if lam_bo: d["ah"] = lam_bo
        if lam_mit: d["aw"] = lam_mit
        if gan:
            if isinstance(gan, str):
                x, y, s = self.vt["h" if gan == "bo" else "w"]; d["foc"] = [x, y + 90, round(1.45 / max(s, 0.8), 2)]
            else: d["foc"] = list(gan)
            d["cam"] = may or "push"
        elif may or self.dong: d["cam"] = may or "still"
        if tieng: d["sfx"] = [(t, 0.0) if isinstance(t, str) else tuple(t) for t in tieng]
        d.update(khac)
        if not self.dong:
            for k, v in self.dau_canh.items(): d.setdefault(k, v)
        d["scene"] = self.ten
        self.dong.append(d); return self

    def noi(self, ai, loi, nghi=0.1, giong=None, cam=None, **kw):
        """ai: 'bo' | 'mit' | 'dan' (nguoi dan chuyen) | 'me' (me goi dien, phu de xanh la). nghi: khoang lang sau cau. giong: diu|thi_tham|to. cam: vui|nung (them tieng cuoi), buon (tho dai), gian (hang giong)."""
        who = {"bo": "h", "mit": "w", "dan": "g", "me": "me"}[ai]
        d = dict(who=who, text=loi, pad=nghi, rate="+0%", pitch="+0Hz", vol=GIONG[giong])
        if cam: d["mood"] = cam
        return self._them(d, **kw)

    def im(self, giay=0.9, **kw):
        """Nhip chi dien, khong loi."""
        return self._them(dict(who="-", text="", dur=giay, pad=0.0), **kw)

    # ---- cu may ghep san -------------------------------------------------
    def soi(self, ai, giay=0.9, mat="tinh_bo@nhau", **kw):
        """Can canh mot nguoi nhin im, co tieng tich tac: dung ngay sau mot cau noi xao."""
        kw.setdefault("tieng", [("tick", 0.1), ("tick", 0.5)])
        return self.im(giay, gan=ai, **{ai: mat}, **kw)

    def dung_hinh(self, giay=1.1, bo="ngo_ngac@nhau", mit="hoang@nhau", **kw):
        """Ca hai cung nhan ra: dung hinh."""
        kw.setdefault("tieng", [("freeze", 0.0), ("tick", 0.6), ("tick", 0.9)])
        kw.setdefault("may", "still")   # "slam" phong 1,3 lan, cat dau nhan vat o vi tri chuan
        return self.im(giay, bo=bo, mit=mit, **kw)

    def di_ra(self, ai, phia="trai", giay=0.75, **kw):
        kw.setdefault("tieng", [("step", 0.05)])
        return self.im(giay, **{ai + "_toi": NGOAI_TRAI if phia == "trai" else NGOAI_PHAI}, **kw)

    def lang(self, ai, loi, nghi=0.4, mat="xin@nhau", **kw):
        """Cau that long: can canh, giong diu, khoang lang dai sau cau."""
        return self.noi(ai, loi, nghi=nghi, giong="diu", gan=ai, **{ai: mat}, **kw)


def tap(*canh, hook, cau_hoi, ru_gui="Bình luận cho mình biết nhé ♥", kieu_cuoi="", kieu_ket="", nhip=100):
    """Ghep cac canh thanh mot tap. kieu_cuoi / kieu_ket: ghi ngan gon de may kiem tra khong lap voi cac tap gan day."""
    ls = [d for c in canh for d in c.dong]
    ls[0].update(safe=True, hook=hook, kc=kieu_cuoi, kk=kieu_ket, bpm=nhip); ls[-1].update(endq=cau_hoi, endq2=ru_gui)
    return ls
