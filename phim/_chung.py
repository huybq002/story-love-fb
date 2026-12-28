"""Đồ nghề chung cho phim dài từ tập 5: biểu cảm, câu thoại C(), tay cầm, máy quay tự động (tách từ film4.py)."""
from films import L, Z, P, PR

N, HN, H, W, WW, WU = ("open", "none"), ("happy", "none"), ("happy", "up"), ("open", "worry"), ("wide", "worry"), ("wide", "up")
HF, HU, D, A, CR, DN, HW, UP = ("half", "none"), ("half", "up"), ("down", "worry"), ("angry", "angry"), ("cry", "worry"), ("down", "none"), ("happy", "worry"), ("open", "up")
S = 0.5


def C(sc, who, text, sau=0.3, vol=0, nghi=None, cue=None, **kw):
    """Một câu thoại: sau = nghỉ sau câu (âm = nói chen), vol = to nhỏ (%), nghi = các khoảng ngắt ở chỗ '...'."""
    l = L(sc, who, text, sau, **kw); l.update(dien=True, vol=f"{vol:+d}%", nghi=nghi)
    if cue: l["cue"] = cue
    return l
def tay(on, dx, dy, h="LR", w=16, **kw): return PR("tay", on=on, dx=dx, dy=dy, h=h, w=w, **kw)
def bang(on="bo", dx=14, dy=252, s=1.3, **kw): return PR("badge", on=on, dx=dx, dy=dy, s=s, **kw)
def may(on, dx=196, dy=56, h="R"): return PR("phone", on=on, dx=dx, dy=dy, s=0.72, h=h, hy=34)
def aok(on, dx=0, dy=300, h="LR", **kw): return PR("jacket", on=on, dx=dx, dy=dy, s=1.0, h=h, w=74, **kw)


def hoan_thien(PHIM, _XA=(), _BIEN=()):
    """Bước chân, nhịp hài, máy quay tự lại gần. _XA: cảnh giữ toàn khung; _BIEN: cảnh có biển hiệu ở mép trên."""
    # tiếng bước chân cho các lần di chuyển chưa có tiếng
    for _l in PHIM:
        if _l.get("go") and not _l.get("sfx"): _l["sfx"] = [("step", 0.1)]
    # nhịp hài đi nhanh hơn một chút; nhịp lắng (am, lang) giữ nguyên
    _n = None
    for _l in PHIM:
        _n = _l.get("nhac", _n)
        if _n in ("vui", "nhe", "len") and not _l.get("cap"):
            if not _l.get("text"): _l["dur"] = round(_l["dur"] * 0.84, 2)
            elif _l.get("pad", 0) > 0.15: _l["pad"] = round(_l["pad"] * 0.65, 2)

    # máy quay lại gần nhân vật: tự tính khung vừa đủ người và đồ, mép trên y>=60, mép dưới khoảng 880
    _canh = {}
    for _l in PHIM: _canh.setdefault(_l["scene"], []).append(_l)
    for _t, _ls in _canh.items():
        _a = _ls[0]
        if _t in _XA or _a.get("cz"): continue
        _vt = {}
        _x = []
        for _l in _ls:
            for _n, _q in (list(_l.get("cast", {}).items()) + list(_l.get("go", {}).items())): _vt[_n] = _q
            for _n, _q in _vt.items():
                if -50 < _q[0] < 1970: _x += [_q[0] - 290 * _q[2], _q[0] + 370 * _q[2]]
            for _p in _l.get("props", []):
                if _p.get("at"): _x += [_p["at"][0] - 110, _p["at"][0] + 110]
                elif _vt.get(_p.get("on"), [9999])[0] < 1970: _q = _vt[_p["on"]]; _x += [_q[0] + (_p.get("dx", 0) - 90) * _q[2], _q[0] + (_p.get("dx", 0) + 90) * _q[2]]
        _lo, _hi = max(0, min(_x) - 30), min(1920, max(_x) + 30)
        _q = [_v for _l in _ls for _v in (list(_l.get("cast", {}).values()) + list(_l.get("go", {}).values())) if -50 < _v[0] < 1970]
        _ch = max([840] + [_v[1] + 420 * _v[2] for _v in _q]); _dau = min(_v[1] - 235 * _v[2] for _v in _q)   # chân (hoặc quầy) phải nằm trên phụ đề, đỉnh đầu không bị cắt
        _z = min(1.4, 1920 / (_hi - _lo), 925 / (_ch - _dau))
        if _t in _BIEN: _z = min(_z, 1.16)
        if _z < 1.05: continue
        _w = 1920 / _z; _le = min(max(0, (_lo + _hi) / 2 - _w / 2), 1920 - _w); _tr = 0 if _t in _BIEN else min(max(0, _ch - 955 / _z), 1080 - 1080 / _z)
        _a["cf"], _a["cz"], _a["cz0"] = [round(_le / (1 - 1 / _z)), round(_tr / (1 - 1 / _z))], round(_z, 3), round(1 + (_z - 1) * 0.55, 3)
        for _l in _ls:
            if _l.get("pop"): _g = 1 + (_z - 1) * 0.8; _l["pop"] = [_l["pop"][0], round(_a["cf"][0] + (_l["pop"][1] - _a["cf"][0]) * _g), max(150, round(_a["cf"][1] + (_l["pop"][2] - _a["cf"][1]) * _g))]
    return PHIM
