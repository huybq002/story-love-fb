"""PHIM DÀI tập 4 "Trưởng nhóm Bo". Kịch bản chữ: PHIM-DAI-NHA-RAI-CA-TAP-4.md.
Từ tập này đồ cầm tay có TAY THẬT: PR(..., h="L"|"R"|"LR") vẽ tay nhân vật chạm vào món đồ; PR("tay", ...) chỉ vẽ tay."""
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

GAO, GAORO = PR("rice", at=[1090, 716], s=1.15), PR("ricero", at=[1090, 716], s=1.15)
CHAP = tay("bo", 0, 268, w=14)
DT3 = [may("bo"), may("vang", -196, 56, "L"), may("vang", 196, 56, "R"), may("mit", 196, 56, "R")]
BANBEP = PR("table", at=[960, 658], s=1.18)
HOPBAN = PR("hop", at=[880, 590], a=1, s=0.92)
GHEAO = PR("aoghe", at=[330, 596], s=1.0)
def ho(x, n): return PR("chongho", at=[x, 660], a=n)

PHIM = [
    # ===== 1. Bếp, tối thứ hai: Bo tập nói với hũ gạo
    C("S1", "bo", "Vợ ơi, anh được lên chức. Mà đúng tuần kỷ niệm anh phải đi xa.", 0.4, -8, set="bep_dem", cam="push", nhac="nhe", am="night", cast=dict(mit=P(2250), bo=[720, 600, 0.62]), cos=dict(bo="home", mit="home"),
      emo=dict(bo=W, mit=N), props=[GAO, CHAP], hook="NÓI SAO CHO VỢ ĐỪNG BUỒN?", mood="don"),
    Z("S1", 2.4, "(Hũ gạo làm thinh)", emo=dict(bo=("half", "up")), props=[GAORO, tay("bo", 270, -10, "R")], go=dict(bo=[830, 600, 0.62]), mv=0.4, lean=dict(bo=6), sfx=[("pop", 0.4), ("tick", 1.3)]),
    C("S1", "bo", "Vợ đừng khóc. Vợ khóc là gạo nó mốc.", 0.1, -12, emo=dict(bo=CR), lean=dict(bo=0), props=[GAORO, CHAP], mood="buon"),
    C("S1", "mit", "Chồng nói chuyện với ai đó?", 0.05, 0, emo=dict(mit=HU, bo=WW), go=dict(mit=P(1540)), mv=0.8, props=[GAORO, CHAP], sfx=[("creak", 0.0)], mood="nghi"),
    C("S1", "bo", "Anh hỏi thăm gạo. Coi nó... khỏe hông.", 0.35, 0, [0.5], emo=dict(bo=HW), go=dict(bo=[850, 600, 0.62]), mv=0.3, props=[GAORO, tay("bo", 268, 170, "R"), tay("bo", 236, 262, "L")], mood="hoang"),
    C("S1", "mit", "Nó khỏe. Có chồng em là hổng khỏe.", 0.35, 0, emo=dict(mit=("half", "none")), mood="nung"),
    Z("S1b", 1.9, None, set="bep_dem", cam="drift", nhac="nhe", am="night", cast=dict(bo=P(560), mit=P(1180)), cos=dict(bo="home", mit="home"), emo=dict(bo=N, mit=H),
      anim=dict(mit="hop"), props=[PR("thiep", on="mit", dx=0, dy=290, h="LR", w=112, s=1.15)], sfx=[("whoosh", 0.1), ("sparkle", 0.7)]),
    C("S1b", "mit", "Coi nè chồng, bàn kế cửa sổ, ngó ra sông. Em canh cả tháng đó.", 0.35, 0, anim=dict(mit=""), emo=dict(mit=H, bo=WU), go=dict(mit=P(1080)), mv=0.7, props=[PR("thiep", on="mit", dx=0, dy=290, h="LR", w=112, s=1.15)], mood="nung"),
    C("S1b", "bo", "Đẹp... đẹp quá vợ.", 0.45, -12, [0.7], emo=dict(bo=HW), mood="don"),
    C("S1b", "mit", "Hồi cưới mình ăn mì gói. Năm nay em muốn chồng ngồi ghế có nệm.", 0.5, -5, emo=dict(mit=HN, bo=W), lean=dict(mit=-6), mood="diu"),
    Z("S1b", 1.5, None, go=dict(mit=P(2250)), mv=1.9, emo=dict(mit=H, bo=D), lean=dict(mit=0), props=[PR("heart", on="mit", dx=-180, dy=20, s=1.6), PR("thiep", on="mit", dx=0, dy=290, h="R", w=112, s=1.15, hx=112)], sfx=[("pop", 0.2), ("step", 0.6)]),
    Z("S1c", 2.0, None, set="bep_dem", cam="push", cf=[880, 520], cz=1.6, cz0=1.15, nhac="nhe", am="night", cast=dict(bo=[830, 600, 0.62]), cos=dict(bo="home"), emo=dict(bo=("happy", "worry")), props=[GAORO, tay("bo", 290, 110, "R")]),
    C("S1c", "bo", "Thôi. Mai anh từ chối.", 0.9, -15, [0.6], emo=dict(bo=D), props=[GAORO, tay("bo", 290, 110, "R")], lean=dict(bo=6), mood="buon"),

    # ===== 2. Ba khung: bác Vàng kẹt giữa hai vợ chồng
    C("S2", "vang", "Chú Bo, nhẫn đẹp lắm. Còn thiếu tám triệu, thứ bảy chú đưa nha.", 0.25, 0, set="ba_khung", cam="still", nhac="vui", am="traffic", tr="wipe", card="SÁNG THỨ BA",
      cast=dict(bo=P(317), vang=P(960), mit=P(1603)), cos=dict(bo="work", vang="main", mit="apron"), emo=dict(bo=N, vang=H, mit=N), props=DT3[:2], mood="vui"),
    C("S2", "bo", "Tám triệu hả bác? Con tưởng bốn.", 0.2, 5, emo=dict(bo=WW), props=DT3[:2], mood="hoang"),
    C("S2", "vang", "Bốn là hồi xưa. Giờ vàng nó lên tới nóc rồi.", 0.25, 0, emo=dict(vang=HU, bo=D), props=DT3[:2], mood="vui"),
    Z("S2", 1.5, None, emo=dict(vang=WU, mit=UP), props=DT3, sfx=[("ring", 0.0), ("beep", 1.1)]),
    C("S2", "mit", "Bác ơi, chiếc của chồng con thứ bảy trả được hông bác?", 0.2, 0, emo=dict(mit=H, vang=WW), props=DT3, mood="nung"),
    C("S2", "vang", "Được. Cô thiếu tám triệu, chú cũng... à, chú nào đâu.", 0.1, 0, [0.5, 0.3], emo=dict(vang=WW, bo=("half", "up")), props=DT3, mood="don"),
    C("S2", "bo", "Bác nói cô nào vậy bác?", 0.15, 0, emo=dict(bo=HU, mit=("half", "up")), props=DT3, mood="nghi"),
    C("S2", "vang", "Cô... cô hồn! Tiệm tui lâu lâu có cô hồn!", 0.35, 12, [0.55], emo=dict(vang=WW), anim=dict(vang="shiver"), props=DT3 + [PR("drop", on="vang", dx=150, dy=-110, s=1.6)], sfx=[("boing", 0.6)], mood="hoang"),
    C("S2", "bo", "Dạ, con kiếm được!", -1.35, 5, emo=dict(bo=H, mit=H), anim=dict(vang=""), props=DT3, cap="", mood="vui"),
    C("S2", "mit", "Dạ, con kiếm được!", 0.3, 5, props=DT3, mood="vui"),
    Z("S2b", 1.8, None, set="goldshop", cam="push", nhac="vui", am="gold", cast=dict(vang=[960, 470, 0.78]), cos=dict(vang="main"), emo=dict(vang=D),
      props=[PR("phone", at=[720, 706], rot=90, s=0.8), PR("phone", at=[1200, 706], rot=90, s=0.8), PR("khan", on="vang", dx=205, dy=-80, h="R", s=1.1)], sfx=[("hit", 0.1), ("whoosh", 0.8)]),
    C("S2b", "vang", "Làm thợ vàng mà tim tui muốn thành sắt vụn.", 0.6, 0, emo=dict(vang=HF), props=[PR("phone", at=[720, 706], rot=90, s=0.8), PR("phone", at=[1200, 706], rot=90, s=0.8), PR("khan", on="vang", dx=90, dy=260, h="R", s=1.1)], cue="thodai", mood="don"),

    # ===== 3. Phòng sếp: tám triệu
    C("S3", "bo", "Thưa sếp, em nghĩ kỹ rồi. Em xin từ...", -0.1, 0, set="office_boss", cam="push", nhac="vui", am="hum", tr="fade", card="PHÒNG SẾP", cast=dict(ha=P(700), bo=P(1420)), cos=dict(ha="main", bo="work"),
      emo=dict(ha=N, bo=("down", "worry")), props=[PR("cade", at=[525, 588], to=[525, 760], sau=1), tay("ha", -290, 130, "L"), aok("bo", 130, 290, "R")], sfx=[("crush", 0.0)], mood="don"),
    C("S3", "ha", "Trưởng nhóm được ứng trước phụ cấp. Tám triệu.", 0.3, 0, emo=dict(ha=UP, bo=N), props=[aok("bo", 130, 290, "R")]),
    Z("S3", 1.9, None, emo=dict(bo=WU), pop=["8 TRIỆU", 1330, 260], props=[aok("bo", 130, 290, "R"), PR("drop", on="bo", dx=160, dy=-120, s=1.6)], sfx=[("freeze", 0.0), ("cash", 0.7)]),
    C("S3", "bo", "Em xin từ... từ hôm nay em làm luôn!", 0.3, 8, [0.8], emo=dict(bo=H), props=[aok("bo", 130, 290, "R")], mood="vui"),
    Z("S3b", 1.7, None, set="vp_dung", cam="push", nhac="vui", am="hum", cast=dict(ha=[760, 440, 0.76], bo=[1160, 440, 0.8]), cos=dict(ha="main", bo="work"), emo=dict(ha=H, bo=H), props=[bang("bo", 0, 236, 1.5), tay("ha", 338, 190, "R"), tay("ha", 300, 236, "L")], anim=dict(bo="nod"), sfx=[("stamp", 0.2), ("sparkle", 0.6)]),
    Z("S3b", 1.6, None, emo=dict(ha=HF, bo=D), anim=dict(bo=""), props=[bang("bo", 0, 236, 1.5), PR("giayct", on="ha", dx=215, dy=372, s=1.05, h="R", hx=-60, hy=40), tay("bo", -110, 320, "L")], sfx=[("whoosh", 0.2)]),
    C("S3b", "bo", "Chuyến đi... mình dời một tuần được hông sếp?", 0.3, -8, [0.55], emo=dict(bo=W, ha=N), anim=dict(bo=""), props=[bang("bo", 0, 236, 1.5), PR("giayct", on="bo", dx=170, dy=372, s=1.05, h="R", hy=50)], mood="don"),
    C("S3b", "ha", "Khách hẹn rồi. Sáng thứ hai lên xe, ba ngày.", 0.8, 0, emo=dict(ha=HF, bo=D), props=[bang("bo", 0, 236, 1.5), PR("giayct", on="bo", dx=170, dy=372, s=1.05, h="R", hy=50)]),

    # ===== 4. Bếp, chiều thứ ba: dép và nước mắm
    C("S4", "chu", "Cô ơi, thứ sáu có mẫu hộp là tôi trả gấp đôi!", 0.15, 0, set="kitchen2", cam="drift", nhac="vui", am="hum", tr="wipe", card="BUỔI CHIỀU", cast=dict(ti=P(430), mit=P(960), bo=P(-300)), cos=dict(ti="main", mit="apron", bo="work"),
      emo=dict(ti=HN, mit=WU, bo=N), scr="call", scrn="Ông chủ bánh bao", scrw="chu", phone=True, mood="vui"),
    C("S4", "mit", "Dạ con nhận! Thức trắng con cũng nhận!", 0.3, 5, emo=dict(mit=H), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), PR("but", on="mit", dx=80, dy=200, h="R", s=1.2), PR("bun", on="ti", dx=0, dy=200, s=0.8, h="LR", w=44)], sfx=[("beep", 1.9)], mood="vui"),
    C("S4", "ti", "Chị ham tiền dữ vậy?", 0.1, 0, emo=dict(ti=HU), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("but", on="mit", dx=80, dy=200, h="R", s=1.2), PR("phone", at=[1105, 640], rot=90, s=0.62), PR("bun", on="ti", dx=0, dy=200, s=0.8, h="LR", w=44)], mood="nghi"),
    C("S4", "mit", "Nhỏ nhỏ thôi Tí. Chị mua nhẫn cho anh Bo.", 0.3, -28, emo=dict(mit=("happy", "worry"), ti=WU), go=dict(mit=P(800)), mv=0.5, lean=dict(mit=-10), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), tay("mit", -20, 130, "L", hx=0), PR("bun", on="ti", dx=0, dy=290, s=0.8, h="LR", w=44)], mood="diu"),
    C("S4", "ti", "Thêm một bí mật nữa hả? Vậy năm cái bánh.", 0.3, 0, emo=dict(ti=("half", "up")), lean=dict(mit=0), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), tay("ti", 210, 90, "R")], pop=["5 CÁI!", 430, 330], mood="vui"),
    Z("S4b", 1.7, None, set="kitchen2", cam="drift", nhac="vui", am="hum", cast=dict(bo=P(-250), mit=P(1160), ti=P(1590)), cos=dict(ti="main", mit="apron", bo="work"), emo=dict(bo=WW, mit=UP, ti=N),
      go=dict(bo=P(560)), mv=1.0, props=[bang("bo"), aok("bo", 20, 262)], sfx=[("creak", 0.0), ("whoosh", 0.9)]),
    C("S4b", "bo", "Vợ ơi, tuần này anh về trễ xíu nha. Anh làm thêm... mua dép.", 0.3, 0, [0.35, 0.7], emo=dict(bo=HW, mit=HU), props=[bang("bo"), aok("bo", 20, 262)], mood="don"),
    C("S4b", "mit", "Trùng ghê. Em cũng làm thêm, mua nước mắm.", 0.35, 0, emo=dict(mit=HW, bo=HU), props=[bang("bo"), aok("bo", 20, 262), tay("mit", 0, 330, w=20)], mood="nung"),
    C("S4b", "ti", "Dép với nước mắm mà ai cũng đổ mồ hôi.", 0.4, -10, emo=dict(ti=HF, bo=W, mit=W), props=[bang("bo"), aok("bo", 20, 262), PR("drop", on="bo", dx=170, dy=-120, s=1.5), PR("drop", on="mit", dx=170, dy=-120, s=1.5)], mood="nghi"),
    Z("S4c", 1.7, None, set="kitchen2", cam="push", nhac="nhe", am="hum", cast=dict(bo=[610, 440, 0.8], mit=[1230, 440, 0.8]), cos=dict(mit="apron", bo="work"), emo=dict(bo=WU, mit=H),
      props=[aok("bo", 10, 280), PR("hop", on="mit", dx=-60, dy=290, a=1, s=1.1, h="LR", w=128)], sfx=[("sparkle", 0.3)]),
    C("S4c", "mit", "Nửa này của chồng đó. Tối thứ năm về in tay với em nghen? Nghen?", 0.3, 0, emo=dict(mit=("happy", "worry"), bo=HN), lean=dict(mit=-6), props=[aok("bo", 10, 280), PR("hop", on="mit", dx=-60, dy=290, a=1, s=1.1, h="LR", w=128)], mood="nung"),
    C("S4c", "bo", "Bảy giờ. Trễ một phút anh làm con cá khô.", 0.35, 0, [0.3], emo=dict(bo=H), props=[aok("bo", -40, 290, "L", hx=0), PR("hop", on="mit", dx=20, dy=290, a=1, s=1.1, h="R", hx=128)], mood="vui"),
    Z("S4c", 1.9, None, go=dict(bo=[690, 440, 0.8], mit=[1170, 440, 0.8]), mv=0.5, lean=dict(mit=-6, bo=6), props=[aok("bo", -40, 290, "L", hx=0), PR("hop", on="mit", dx=60, dy=300, a=1, s=1.1, h="R", hx=100), tay("bo", 288, 215, "R", hx=0), tay("mit", -288, 215, "L")], pop=["♥", 930, 330], sfx=[("heart", 0.4), ("ding", 1.0)]),

    # ===== 5. Tiệm Bà Tư, sáng thứ tư: Chú Ba bán báo
    C("S5", "ti", "Báo gì nhiều dữ vậy chú?", 0.3, 0, set="tiem_truoc", cam="drift", nhac="len", am="traffic", tr="fade", card="SÁNG THỨ TƯ", cast=dict(ti=P(560), ba=P(1500)), cos=dict(ti="main", ba="main"), emo=dict(ti=WU, ba=D),
      go=dict(ba=P(1380)), mv=1.4, props=[PR("xebao", at=[1190, 696], to=[1070, 696]), tay("ba", -130, 110, w=12)], sfx=[("creak", 0.1)], mood="nghi"),
    C("S5", "ba", "Bán hết. Tôi cần tiền gấp.", 0.3, 0, [0.4], props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="don"),
    C("S5", "ti", "Chú giữ mấy chục năm mà bán hả?", 0.35, 0, emo=dict(ti=WW), go=dict(ti=P(700)), mv=0.6, props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="hoang"),
    C("S5", "ba", "Giữ tới đây thôi. Tháng mười hai rồi.", 0.6, -12, [0.6], emo=dict(ba=("down", "up")), props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="buon"),
    Z("S5b", 1.5, None, set="sau_ke", cam="push", nhac="len", am="hum", cast=dict(tu=P(860), ti=P(-300)), cos=dict(tu="main", ti="main"), emo=dict(tu=WW, ti=N),
      props=[PR("ca", at=[1010, 660], to=[1090, 740], spin=130, s=1.2), tay("tu", 150, 180, "R", hx=0)], sfx=[("dish", 0.8)]),
    C("S5b", "tu", "Ổng bán đồ... bộ ổng tính dọn đi hả con?", 0.25, -12, [0.6], emo=dict(tu=W, ti=N), go=dict(ti=P(1230), tu=P(800)), mv=0.7, props=[tay("tu", 0, 280, w=18)], mood="don"),
    C("S5b", "ti", "Dạ con hổng biết. Con chỉ biết đói.", 0.3, 0, [0.35], emo=dict(ti=HF), props=[tay("tu", 0, 280, w=18), tay("ti", 0, 320, w=60)], mood="vui"),
    Z("S5b", 1.2, None, go=dict(tu=P(870), ti=P(1180)), mv=0.5, emo=dict(tu=HF, ti=WU), props=[PR("ongtre", on="tu", dx=-70, dy=300, h="L", s=1.1), PR("tien", on="ti", dx=-150, dy=230, h="L", s=1.1), tay("tu", 230, 240, "R")], sfx=[("pop", 0.4), ("cash", 1.0)]),
    C("S5b", "tu", "Mua hết cho bà. Đừng nói bà mua.", 0.35, -18, [0.35], emo=dict(tu=("half", "angry"), ti=H), lean=dict(tu=8), props=[PR("ongtre", on="tu", dx=-70, dy=300, h="L", s=1.1), PR("tien", on="ti", dx=-20, dy=290, h="LR", w=62, s=1.1)], mood="lanh"),
    C("S5c", "ti", "Chú Ba! Có người mua hết, trả giá trên trời luôn!", 0.2, 10, set="tiem_truoc", cam="drift", nhac="len", am="traffic", cast=dict(ti=P(420), ba=P(1380)), cos=dict(ti="main", ba="main"), emo=dict(ti=H, ba=D),
      go=dict(ti=P(740)), mv=0.8, anim=dict(ti="hop"), props=[PR("xebao", at=[1070, 696]), PR("tien", on="ti", dx=110, dy=150, h="R", s=1.1)], sfx=[("step", 0.0)], mood="vui"),
    C("S5c", "ba", "Ai mà khờ vậy?", 0.4, 0, emo=dict(ba=WU, ti=HU), anim=dict(ti=""), props=[PR("xebao", at=[1070, 696]), PR("tien", on="ti", dx=110, dy=250, h="R", s=1.1)], mood="nghi"),
    Z("S5d", 1.9, None, set="sau_ke", cam="still", nhac="len", am="hum", cast=dict(tu=P(960)), cos=dict(tu="main"), emo=dict(tu=A), anim=dict(tu="shiver"), props=[PR("choi", on="tu", dx=262, dy=-40, h="R", hy=120, s=1.7)], sfx=[("whoosh", 0.1)]),
    Z("S5d", 1.1, None, emo=dict(tu=HF), anim=dict(tu=""), props=[PR("choi", on="tu", dx=262, dy=150, h="R", s=1.7)], sfx=[("hit", 0.2)]),

    # ===== 6. Văn phòng, tối thứ năm
    C("S6", "dn", "Trưởng nhóm coi giùm em xíu nha!", 0.2, -10, ngoai=True, set="vp_dem", cam="push", nhac="len", am="hum", tr="fade", card="TỐI THỨ NĂM", cast=dict(bo=[960, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=N),
      props=[GHEAO, PR("giayct", at=[790, 640], s=0.62), bang(), ho(1240, 2), PR("dua", at=[1700, 596], to=[1240, 600])], sfx=[("hit", 1.1)], mood="nung"),
    C("S6", "bo", "Dạ được. Để đó đi, em coi cho.", 0.2, 0, emo=dict(bo=HW), props=[GHEAO, PR("giayct", at=[790, 640], s=0.62), bang("bo", 0, 214, 1.05), ho(1240, 5), PR("dua", at=[1240, 536], to=[2100, 500], txt="#b8a4d8")], mood="diu"),
    Z("S6b", 2.7, None, set="dong_ho", cam="push", cf=[960, 420], cz=1.25, nhac="len", am="hum", cast=dict(bo=[960, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=("half", "worry")), anim=dict(bo="nod"),
      props=[GHEAO, bang()], sfx=[("tick", 0.0), ("tick", 0.5), ("tick", 1.0), ("tick", 1.5), ("tick", 2.0), ("type", 0.6), ("type", 1.6)]),
    C("S6c", "lan", "Trời, giờ này còn ngồi đây hả Bo?", 0.25, 5, set="vp_khuya", cam="drift", nhac="len", am="hum", cast=dict(bo=[1035, 516, 0.58], lan=P(2200)), cos=dict(bo="work", lan="main"), emo=dict(bo=HF, lan=WW), go=dict(lan=P(1620)), mv=0.9,
      props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], sfx=[("step", 0.0)], mood="hoang"),
    C("S6c", "bo", "Người ta nhờ dễ thương quá, em hổng nỡ.", 0.3, -8, emo=dict(bo=HW, lan=HF), props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], mood="don"),
    C("S6c", "lan", "Trưởng nhóm là chia việc, đâu phải gánh việc.", 0.35, 0, emo=dict(lan=("half", "angry"), bo=WU), props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], mood="nghi"),
    C("S6c", "lan", "Vậy vợ em nhờ thì sao?", 0.8, -8, emo=dict(lan=("half", "angry"), bo=WU), props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], mood="nghi"),
    Z("S6d", 2.2, None, set="vp_khuya", cam="push", cf=[960, 420], cz=1.3, nhac="am", am="hum", cast=dict(bo=[1035, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=D), props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("thread", on="bo", dx=-215, dy=150, s=0.95, h="L", hy=10)], sfx=[("heart", 0.2), ("heart", 1.2)]),
    C("S6d", "bo", "Bảy giờ. Vợ ơi, bảy giờ!", 0.1, 15, [0.6], emo=dict(bo=WW), anim=dict(bo="shiver"), props=[GHEAO, PR("giayct", at=[890, 640], s=0.62), bang("bo", 0, 214, 1.05), PR("thread", on="bo", dx=-215, dy=150, s=0.95, h="L", hy=10)], sfx=[("gasp", 0.0)], mood="hoang"),
    Z("S6d", 2.0, None, anim=dict(bo=""), props=[aok("bo", -60, 215, "L", hx=0), PR("badge", on="bo", dx=60, dy=190, to=[-10, 240], s=1.2, h="R"), PR("giayct", on="bo", dx=100, dy=205, to=[-10, 262], s=0.95)], sfx=[("whoosh", 0.1), ("pop", 0.8)]),
    Z("S6e", 1.9, None, set="pho_khuya", cam="shake", nhac="am", am="night", cast=dict(bo=P(960, 0.66)), cos=dict(bo="work"), emo=dict(bo=WW), anim=dict(bo="walk"), lean=dict(bo=8), props=[aok("bo", -150, 250, "L", hx=20), tay("bo", 190, 180, "R", hx=0)], sfx=[("step", 0.0), ("step", 0.8)]),

    # ===== 7. Bàn hẹn, tối thứ năm: cảnh lặng
    Z("S7", 2.1, "(Bảy giờ)", set="ban_7", cam="push", nhac="am", am="night", tr="fade", card="Ở NHÀ · 7 GIỜ", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=H), props=[HOPBAN, tay("mit", 0, 176, w=66)], sfx=[("sparkle", 0.6)]),
    Z("S7b", 2.1, "(Tám giờ)", set="ban_8", cam="push", cf=[1120, 600], cz=1.25, nhac="am", am="night", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=("down", "up")), props=[PR("hop", on="mit", dx=0, dy=262, a=1, s=1.25, h="R", hx=140), tay("mit", -32, 256, "L")], sfx=[("tick", 0.2), ("tick", 1.2)]),
    C("S7b", "mit", "Chồng tới đâu rồi?", 0.3, -10, emo=dict(mit=W), props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], sfx=[("type", 0.0)], mood="nung"),
    Z("S7b", 2.0, None, props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], scr="msg", scrh="Chồng yêu", scrn="Mít: Chồng tới đâu rồi?|Đã gửi: Chưa xem", scrw="mit", sfx=[("beep", 0.2)]),
    C("S7b", "mit", "Chắc kẹt xe thôi. Chồng em đâu có quên em.", 0.8, -14, [0.7], emo=dict(mit=HW), props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], mood="buon"),
    Z("S7c", 2.1, "(Chín giờ)", set="ban_9", cam="drift", nhac="lang", am="night", tr="fade", cast=dict(mit=[1250, 600, 0.58]), cos=dict(mit="dress"), emo=dict(mit=HN), anim=dict(mit="sleep"),
      props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), PR("zzz", on="mit", dx=170, dy=-160, s=1.4), tay("mit", 0, 104, w=200)], sfx=[("snore", 0.4)]),
    Z("S7d", 2.1, None, set="ban_10", cam="drift", nhac="lang", am="night", cast=dict(bo=P(-280), mit=[1250, 600, 0.58]), cos=dict(mit="dress", bo="work"), emo=dict(mit=HN, bo=WW), anim=dict(mit="sleep"), go=dict(bo=P(330)), mv=1.1,
      props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), aok("bo", 0, 280)], sfx=[("creak", 0.0), ("gasp", 1.0)]),
    C("S7d", "bo", "Con cá khô về rồi nè vợ.", 0.6, -32, emo=dict(bo=CR), props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), aok("bo", 0, 280)], mood="buon"),
    C("S7d", "mit", "Nửa này... của chồng em... hổng ai được in...", 0.5, -30, [0.6, 0.6], emo=dict(bo=WU), props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), PR("zzz", on="mit", dx=170, dy=-160, s=1.4), aok("bo", 0, 280)], mood="lang"),
    Z("S7d", 1.8, None, emo=dict(bo=CR), props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), aok("bo", -40, 290, "L", hx=0), tay("bo", 20, 110, "R")], sfx=[("heart", 0.3)]),
    Z("S7d", 1.8, None, go=dict(bo=[1520, 530, 0.6]), mv=1.0, emo=dict(bo=D), lean=dict(bo=-8), props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), tay("bo", -200, 110, "L"), tay("bo", -150, 190, "R")], sfx=[("whoosh", 0.7)]),
    Z("S7e", 2.3, None, set="ban_du", cam="push", cf=[760, 640], cz=1.35, nhac="am", am="night", cast=dict(bo=P(720), mit=[1250, 600, 0.58]), cos=dict(mit="dress", bo="work"), emo=dict(mit=HN, bo=HW), anim=dict(mit="sleep"),
      props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), PR("ly", at=[520, 616], a=1), PR("hop", on="bo", dx=30, dy=262, a=2, s=1.25), tay("bo", -110, 330, "L"), tay("bo", 130, 330, "R", muc=1)], sfx=[("stamp", 0.2), ("sparkle", 0.8), ("heart", 1.5)], pop=["♥", 760, 330]),
    Z("S7e", 2.4, None, emo=dict(bo=HN), go=dict(bo=P(610)), mv=0.4, props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), PR("hop", at=[880, 590], a=2, s=0.92), PR("ly", on="bo", dx=-150, dy=170, a=2, s=1.3, h="L", hy=20)], sfx=[("water", 0.2)]),

    # ===== 8. Sáng thứ sáu: túi áo khai hết
    C("S8", "mit", "Ông này. Về mà hổng kêu em. Hổng hun em luôn.", 0.4, -5, [0.4, 0.5], set="ban_sang", cam="push", nhac="am", am="hum", tr="fade", card="SÁNG THỨ SÁU", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=H), props=[PR("aophu", on="mit", dx=0, dy=150, sau=1), PR("hop", at=[880, 590], a=2, s=0.92), PR("vet", on="mit", dx=-168, dy=62, s=1.2), PR("ly", at=[520, 616], a=2)], sfx=[("sparkle", 0.2)], mood="nung"),
    Z("S8b", 1.9, None, set="ban_dung", cam="push", nhac="am", am="hum", cast=dict(mit=[480, 470, 0.72]), cos=dict(mit="dress"), emo=dict(mit=HN), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", 0, 270)], sfx=[("heart", 0.2), ("tick", 1.2)]),
    Z("S8b", 1.8, None, emo=dict(mit=WU), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 300, "L", hx=0), PR("badge", on="mit", dx=230, dy=190, s=2.1, h="R", hx=0, hy=52)], sfx=[("ding", 0.2)]),
    Z("S8c", 2.0, None, set="giay_truoc", cam="push", nhac="lang", am="hum", cast=dict(mit=P(-400)), cos=dict(mit="dress"), emo=dict(mit=N), sfx=[("shutter", 0.0), ("hit", 0.8)]),
    C("S8d", "mit", "...Tuần thứ hai.", 0.7, -20, [0.7], set="ban_dung", cam="push", nhac="lang", am="hum", cast=dict(mit=[480, 470, 0.72]), cos=dict(mit="dress"), emo=dict(mit=("down", "worry")), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 310, "L", hx=0), PR("giayct", on="mit", dx=170, dy=230, h="R", s=1.3, hx=0, hy=70)], mood="buon"),
    Z("S8e", 2.0, None, set="giay_sau", cam="push", nhac="lang", am="hum", cast=dict(mit=P(-400)), cos=dict(mit="dress"), emo=dict(mit=N), sfx=[("shutter", 0.0), ("heart", 0.9)]),
    C("S8f", "mit", "Tám triệu. Trời ơi, ông dép.", 1.0, -8, [0.8, 0.5], set="ban_dung", cam="push", nhac="lang", am="hum", cast=dict(mit=[480, 530, 0.72]), cos=dict(mit="dress"), emo=dict(mit=CR), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 300, "L", hx=0), PR("giayct", on="mit", dx=170, dy=250, h="R", s=1.3, hx=0, hy=70)], mood="buon"),

    # ===== 9. Tạp hóa, trưa thứ sáu: hai cái lỗ
    C("S9", "mit", "Con hỏi thì lộ chuyện nhẫn. Con nín thì con nghẹn.", 0.4, -5, set="tiem_bao", cam="drift", nhac="lang", am="hum", tr="fade", card="TIỆM BÀ TƯ", cast=dict(tu=P(660), mit=P(2200)), cos=dict(tu="main", mit="home"), emo=dict(tu=N, mit=W), go=dict(mit=P(1240)), mv=1.1, props=[aok("mit", 0, 280)], mood="don"),
    C("S9", "tu", "Ngậm bồ hòn làm ngọt hả con? Lại coi cái này nè.", 0.3, 0, emo=dict(tu=HU), props=[aok("mit", 0, 280)], mood="diu"),
    Z("S9", 2.4, "(Tờ nào cũng có hai cái lỗ)", go=dict(mit=P(1130)), mv=0.6, emo=dict(mit=WU, tu=HF), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], sfx=[("whoosh", 0.1), ("pop", 0.8), ("pop", 1.3)]),
    C("S9", "mit", "Ủa, sao tờ nào cũng thủng vậy bà?", 0.25, 0, emo=dict(mit=("open", "up")), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], mood="nghi"),
    C("S9", "tu", "Bà cũng tưởng gián cắn.", 0.4, 0, emo=dict(tu=HF), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], mood="lanh"),
    Z("S9", 1.4, None, props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=-4, a=1, s=1.45, h="LR", w=204)], emo=dict(mit=UP), sfx=[("whoosh", 0.1)]),
    Z("S9b", 2.6, None, set="lo_bao", cam="push", nhac="am", am="hum", cast=dict(tu=P(-400)), cos=dict(tu="main"), emo=dict(tu=N), sfx=[("sparkle", 0.9), ("heart", 1.5)]),
    C("S9c", "tu", "Mấy chục năm, ổng ngồi ngoài đó ngó cái ghế này.", 0.9, -15, [0.5], set="tiem_bao", cam="push", cf=[800, 540], cz=1.2, nhac="am", am="hum", cast=dict(tu=P(660), mit=P(1110)), cos=dict(tu="main", mit="home"), emo=dict(tu=("down", "up"), mit=HN), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=290, s=1.15, h="LR", w=158)], mood="buon"),
    Z("S9c", 2.0, None, emo=dict(tu=HN), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], sfx=[("whoosh", 0.3)]),
    C("S9c", "tu", "Đàn ông khờ vậy đó con. Nói hổng được thì đi đục lỗ.", 0.4, 0, emo=dict(tu=H), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], mood="diu"),
    C("S9c", "mit", "Còn chồng con nói hổng được... thì đi mua dép.", 0.5, -5, [0.7], emo=dict(mit=("happy", "worry")), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], mood="don"),
    Z("S9c", 2.0, None, emo=dict(mit=H, tu=H), lean=dict(mit=-6), props=[PR("jacket", on="mit", dx=40, dy=250, s=1.0, h="L", hx=-60), PR("drop", on="mit", dx=-90, dy=20, s=1.4), tay("mit", 110, 60, "R"), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], sfx=[("sparkle", 0.5)]),

    # ===== 10. Văn phòng, chiều thứ sáu: chia việc, về với vợ
    C("S10", "lan", "Bảng tên đâu rồi, trưởng nhóm?", 0.25, 0, set="vp_ngay", cam="drift", nhac="vui", am="hum", tr="wipe", card="CHIỀU THỨ SÁU", cast=dict(bo=[960, 516, 0.58], lan=P(1640)), cos=dict(bo="work", lan="main"), emo=dict(bo=HN, lan=HU), props=[tay("bo", 190, 160, "R", muc=1)], mood="nghi"),
    C("S10", "bo", "Trong túi áo khoác. Áo khoác thì em đắp cho vợ rồi.", 0.3, 0, emo=dict(bo=H), props=[tay("bo", 190, 160, "R", muc=1)], mood="diu"),
    Z("S10x", 2.2, None, set="vp_ngay", cam="push", cf=[960, 440], cz=1.9, cz0=1.65, nhac="vui", am="hum", cont=True, cast=dict(bo=[960, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=H), props=[], sfx=[("freeze", 1.1)]),
    C("S10x", "bo", "Lạy ông tôi ở bụi này!", 0.25, 15, emo=dict(bo=WW), anim=dict(bo="shiver"), props=[tay("bo", 214, 80, "R", muc=1), tay("bo", -214, 80, "L")], sfx=[("bonk", 0.0)], mood="hoang"),
    Z("S10b", 1.0, None, set="vp_tra", cam="drift", nhac="vui", am="hum", cast=dict(bo=P(-250), lan=P(1700)), cos=dict(bo="work", lan="main"), emo=dict(bo=("happy", "angry"), lan=UP), go=dict(bo=P(410)), mv=0.8, props=[PR("chongho", on="bo", dx=0, dy=330, a=7, s=1.2), tay("bo", 0, 322, w=96, muc=1)], sfx=[("step", 0.0)]),
    Z("S10b", 1.0, None, go=dict(bo=P(990)), mv=0.8, props=[PR("chongho", at=[410, 690], a=2, s=1.0), PR("chongho", on="bo", dx=0, dy=330, a=5, s=1.2), tay("bo", 0, 322, w=96, muc=1)], sfx=[("hit", 0.0)]),
    C("S10b", "bo", "Cái này nhờ chị Lan nha. Chị giỏi hơn em mà.", 0.3, 0, go=dict(bo=P(1330)), mv=0.8, emo=dict(bo=H, lan=WU), props=[PR("chongho", at=[410, 690], a=2), PR("chongho", at=[990, 690], a=2), PR("chongho", on="bo", dx=60, dy=330, a=2, s=1.2), tay("bo", 60, 322, w=96, muc=1)], sfx=[("hit", 0.0)], mood="diu"),
    C("S10b", "lan", "Nói vậy ai mà nỡ từ chối.", 0.3, 5, emo=dict(lan=H, bo=HN), props=[PR("chongho", at=[410, 690], a=2), PR("chongho", at=[990, 690], a=2), PR("chongho", on="lan", dx=0, dy=330, a=2, s=1.1), tay("lan", 0, 322, w=88)], mood="vui"),
    C("S10c", "ha", "Bốn giờ năm mươi chín, cậu Bo. Còn một phút nữa.", 0.3, 0, set="cua_vp", cam="push", nhac="vui", am="hum", cast=dict(ha=P(620), bo=P(1230)), cos=dict(ha="main", bo="work"), emo=dict(ha=("half", "angry"), bo=WW), props=[tay("bo", 180, 150, "R", muc=1), tay("ha", 0, 290, w=40)], sfx=[("stamp", 0.0)]),
    C("S10c", "bo", "Dạ, phút đó của vợ em.", 0.35, 0, emo=dict(bo=H, ha=WU), props=[tay("bo", 0, 270, w=16, muc=1), tay("ha", 0, 290, w=40)], sfx=[("heart", 0.2)], mood="diu"),
    Z("S10c", 2.6, None, go=dict(bo=P(2250), ha=P(800)), mv=1.2, emo=dict(ha=HN), props=[PR("phone", on="ha", dx=190, dy=80, s=0.75, h="R", hy=30)], sfx=[("step", 0.0), ("beep", 1.5)]),

    # ===== 11. Phòng ngủ, tối thứ sáu
    C("S11", "bo", "Vợ ơi, anh khai! Anh lên chức, thứ hai anh phải...", -0.05, 10, set="ngu_vali", cam="drift", nhac="lang", am="night", tr="wipe", card="TỐI THỨ SÁU", cast=dict(bo=P(-250), mit=P(1380)), cos=dict(bo="work", mit="home"), emo=dict(bo=WW, mit=DN), go=dict(bo=P(590)), mv=0.8,
      props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44), tay("bo", 160, 150, "R", muc=1)], sfx=[("creak", 0.0)], mood="hoang"),
    C("S11", "mit", "Ba đôi vớ. Đôi có hình con cá là để ngày đầu.", 0.3, -8, [0.5], emo=dict(mit=DN, bo=WU), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44)], mood="lanh"),
    Z("S11", 1.8, None, emo=dict(bo=W), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44)], sfx=[("heart", 0.4)]),
    C("S11", "bo", "Vợ giận anh hông?", 0.6, -15, emo=dict(bo=D), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44), tay("bo", 0, 330, w=18, muc=1)], mood="don"),
    C("S11", "mit", "Giận. Giận dữ lắm luôn.", 0.5, -6, [0.5], emo=dict(mit=("half", "worry")), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", at=[1240, 640], to=[1080, 610], s=0.72), tay("mit", -230, 200, "L"), tay("bo", 0, 330, w=18, muc=1)], mood="nung"),
    C("S11b", "mit", "Chồng buồn mà giấu, em chịu được. Chồng vui mà giấu, em tủi thân lắm.", 0.4, -15, [0.7], set="ngu_vali", cam="push", nhac="lang", am="night", cast=dict(mit=[960, 440, 0.86]), cos=dict(mit="home"), emo=dict(mit=("down", "worry")), props=[tay("mit", 0, 320, w=22)], mood="buon"),
    Z("S11b", 1.8, None, emo=dict(mit=CR), lean=dict(mit=10), props=[tay("mit", 150, 40, "R"), tay("mit", -60, 320, "L")]),
    Z("S11c", 1.8, None, set="ngu_vali", cam="push", nhac="am", am="night", cast=dict(bo=[560, 480, 0.7], mit=[1200, 480, 0.7]), cos=dict(bo="work", mit="home"), emo=dict(bo=W, mit=D), go=dict(bo=[740, 480, 0.7]), mv=1.7, props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", 0, 320, w=22)], sfx=[("pop", 0.4), ("pop", 1.0)]),
    C("S11c", "bo", "Anh xin lỗi. Anh sợ vợ buồn cái bàn kế cửa sổ.", 0.5, -15, [0.6], emo=dict(bo=D, mit=W), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", 0, 320, w=22)], mood="buon"),
    C("S11c", "mit", "Em trả bàn rồi. Bàn thì ngày nào cũng có, chồng em có một ông.", 0.6, -8, [0.6], emo=dict(mit=HN, bo=WU), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", -200, 230, "L"), tay("mit", 80, 320, "R")], mood="nung"),
    C("S11c", "bo", "Vậy mai anh trả chức. Anh hổng cần ghế có nệm.", 0.3, -5, emo=dict(bo=CR, mit=HU), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", 0, 320, w=22)], mood="don"),
    Z("S11c", 2.1, None, go=dict(mit=[1064, 480, 0.7]), mv=0.5, emo=dict(mit=("down", "none"), bo=WU), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", -352, 250, "L"), tay("mit", -330, 200, "R")], sfx=[("stamp", 0.6), ("sparkle", 1.1)]),
    C("S11c", "mit", "Ở công ty chồng là trưởng nhóm. Ở nhà em trưởng.", 0.35, 0, [0.4], emo=dict(mit=H, bo=HN), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", 0, 320, w=80)], mood="nung"),
    C("S11c", "bo", "Dạ trưởng nhà. Trưởng nhà phạt em đi.", 0.35, 0, [0.35], emo=dict(bo=H), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("bo", -236, -70, "L", muc=1), tay("mit", 0, 320, w=22)], mood="diu"),
    C("S11c", "mit", "Phạt nắm tay em tới sáng. Buông ra là phạt lại từ đầu.", 0.5, -5, [0.4], emo=dict(mit=("half", "up"), bo=WU), lean=dict(mit=-6), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", -240, 300, "L", muc=1), tay("mit", 80, 320, "R")], mood="nung"),
    Z("S11c", 2.2, None, go=dict(mit=[1070, 480, 0.7], bo=[770, 480, 0.7]), mv=0.8, lean=dict(mit=-11, bo=6), emo=dict(mit=HN, bo=HN), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("bo", 205, 325, "R", muc=1), tay("mit", -205, 325, "L", muc=1)], pop=["♥", 920, 250], sfx=[("heart", 0.6), ("sparkle", 1.2)]),
    C("S11c", "bo", "Vợ hổng hỏi anh cần tiền chi hả?", 0.4, -12, emo=dict(bo=W, mit=N), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("bo", 205, 325, "R", muc=1), tay("mit", -205, 325, "L", muc=1)], mood="don"),
    C("S11c", "mit", "Mua dép. Chồng nói rồi mà.", 1.3, -5, [0.6], emo=dict(mit=H, bo=HW), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("bo", 205, 325, "R", muc=1), tay("mit", -205, 325, "L", muc=1)], mood="nung"),

    # ===== 12. Tiệm Ánh Vàng, thứ bảy: cái đuôi sau rèm
    C("S12", "mit", "Con trả đủ nha bác. Hộp bánh được duyệt, ổng còn giới thiệu cho con thêm khách nữa á.", 0.2, 0, set="goldshop", cam="drift", nhac="vui", am="gold", tr="fade", card="THỨ BẢY", cast=dict(mit=P(620), vang=P(1220)), cos=dict(mit="dress", vang="main"), emo=dict(mit=H, vang=H), props=[PR("non", at=[1000, 676], s=0.8), PR("phongbi", on="mit", dx=150, dy=210, s=1.2, h="R")], mood="vui"),
    Z("S12x", 1.5, None, set="cua_vang", cam="push", nhac="vui", am="gold", cast=dict(bo=P(-400)), cos=dict(bo="work"), emo=dict(bo=N), sfx=[("bell", 0.1)]),
    C("S12y", "vang", "Chết! Ông chồng cô tới!", 0.5, 8, set="goldshop", cam="shake", nhac="vui", am="gold", cast=dict(mit=P(620), vang=P(1220)), cos=dict(mit="dress", vang="main"), emo=dict(mit=WW, vang=WW), go=dict(mit=P(2250)), mv=1.4, anim=dict(vang="shiver"), props=[PR("phongbi", at=[880, 690], s=0.7), PR("non", at=[1000, 676], to=[880, 672], s=0.95), tay("vang", -420, 170, "L")], sfx=[("whoosh", 0.4)], mood="hoang"),
    Z("S12b", 2.4, "(Rèm ngắn. Đuôi dài)", set="rem_ngoai", cam="drift", nhac="vui", am="gold", cast=dict(vang=P(1010), bo=P(-250)), cos=dict(vang="main", bo="work"), emo=dict(vang=WW, bo=H), go=dict(bo=P(410)), mv=1.1, props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95)], sfx=[("creak", 0.0), ("boing", 0.9)]),
    C("S12b", "bo", "Bác ơi, con trả đủ rồi nè. Vợ con mà biết là hư hết.", 0.15, 0, props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", on="bo", dx=150, dy=200, s=1.2, h="R")], emo=dict(bo=H), mood="vui"),
    C("S12b", "vang", "Cổ... cổ hổng biết gì đâu. Cổ ở xa lắm!", 0.35, 5, [0.5, 0.3], emo=dict(vang=HW), go=dict(vang=P(1480)), mv=0.5, props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), PR("drop", on="vang", dx=160, dy=-120, s=1.6), tay("vang", 0, 300, w=170)], sfx=[("whoosh", 0.0)], mood="hoang"),
    C("S12b", "bo", "Bữa nay cổ trả cái bàn cổ thích nhất, mà còn xếp vớ cho con.", 0.4, -10, emo=dict(bo=HW, vang=N), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), tay("bo", 0, 196, w=18)], mood="don"),
    Z("S12c", 1.8, None, set="rem_trong", cam="push", nhac="lang", am="gold", cast=dict(mit=[900, 470, 0.92]), cos=dict(mit="dress"), emo=dict(mit=WW), props=[tay("mit", 0, 100, w=24)], sfx=[("gasp", 0.1)]),
    C("S12d", "bo", "Hồi cưới con hổng có gì hết, vậy mà cổ gật đầu cái rụp.", 0.4, -12, [0.5], set="rem_ngoai", cam="push", cf=[420, 540], cz=1.3, nhac="lang", am="gold", cast=dict(vang=P(1180), bo=P(410)), cos=dict(vang="main", bo="work"), emo=dict(vang=HN, bo=HN), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), PR("thread", on="bo", dx=-120, dy=230, s=0.95, h="L", hy=10)], mood="diu"),
    C("S12e", "bo", "Con nợ cổ cái gật đó tới giờ.", 0.5, -20, ngoai=True, set="rem_trong", cam="push", nhac="lang", am="gold", cast=dict(mit=[900, 470, 0.92]), cos=dict(mit="dress"), emo=dict(mit=("open", "worry")), props=[tay("mit", 0, 100, w=24)], mood="buon"),
    Z("S12e", 2.6, None, emo=dict(mit=CR), anim=dict(mit="nod"), props=[tay("mit", 0, 250, w=16), PR("drop", on="mit", dx=250, dy=230, s=1.8)], sfx=[("heart", 0.4), ("heart", 1.5)]),
    C("S12f", "bo", "Mà tiệm bác nuôi mèo tím hả?", 0.2, 0, set="rem_vay", cam="drift", nhac="vui", am="gold", cast=dict(vang=P(1060), bo=P(500)), cos=dict(vang="main", bo="work"), emo=dict(vang=WW, bo=HU), lean=dict(bo=8), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), tay("bo", 220, 190, "R")], mood="nghi"),
    C("S12f", "vang", "Ờ! Mèo... mèo thần tài!", 0.35, 5, [0.55], emo=dict(vang=HW), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), PR("drop", on="vang", dx=160, dy=-120, s=1.6), tay("vang", 256, -50, "R")], pop=["MEO!", 1500, 480], sfx=[("squeak", 1.2)], mood="hoang"),
    Z("S12f", 2.2, None, go=dict(bo=P(800), vang=P(1120)), mv=0.9, lean=dict(bo=12, vang=-8), emo=dict(bo=H, vang=WU), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), tay("bo", 170, 90, "R")], sfx=[("step", 0.0), ("heart", 1.2)]),
    C("S12f", "vang", "Đưa vậy hả? Cổ mở ra chắc cổ giận chú ba ngày.", 0.35, 0, lean=dict(bo=0, vang=0), emo=dict(vang=WU, bo=HN), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), tay("vang", 0, 290, w=40)], mood="nghi"),
    C("S12f", "bo", "Đúng ba ngày thì con về.", 0.7, 0, emo=dict(bo=H, vang=H), props=[PR("phongbi", at=[210, 676], s=0.62), PR("non", at=[210, 664], s=0.95), PR("phongbi", at=[560, 674], s=0.7), tay("vang", 0, 290, w=40)], mood="vui"),

    # ===== 13. Bến xe, sáng thứ hai
    C("S13", "tu", "Ông Ba, báo gì mà lành dữ vậy?", 0.3, 0, set="ben_xe", cam="drift", nhac="nhe", am="traffic", tr="fade", card="SÁNG THỨ HAI", cast=dict(ba=P(270, S), tu=P(590, S), ti=P(890, S), mit=P(1190, S), bo=P(1480, S)), cos=dict(ba="main", tu="main", ti="main", mit="dress", bo="work"),
      emo=dict(ba=N, tu=HU, ti=H, mit=H, bo=HN), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.1, h="LR", w=150), PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50)], mood="nghi"),
    C("S13", "ba", "Báo mới. Tôi... chưa kịp đọc.", 0.3, -5, [0.4, 0.7], emo=dict(ba=("down", "up")), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.1, h="LR", w=150), PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50)], mood="don"),
    Z("S13b", 1.7, None, set="ben_xe", cam="push", nhac="am", am="traffic", cast=dict(ba=[640, 430, 0.8], tu=[1200, 430, 0.8]), cos=dict(ba="main", tu="main"), emo=dict(ba=WU, tu=HF), go=dict(tu=[1040, 430, 0.8]), mv=0.4, props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), tay("tu", -372, 262, "L"), tay("ba", -110, 330, "L")], sfx=[("whoosh", 0.2), ("pop", 0.9)]),
    C("S13b", "tu", "Muốn ngó thì ngó đại đi. Đục lỗ chi cho tốn báo.", 0.5, 0, emo=dict(tu=("half", "up")), go=dict(tu=[1130, 430, 0.8]), mv=0.5, props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1)], mood="lanh"),
    Z("S13b", 2.4, "(Trong túi chú có cái hộp nhỏ xíu)", emo=dict(ba=("open", "up"), tu=HN), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), PR("hopnhan", on="ba", dx=-120, dy=310, s=1.2, h="L", hy=36)], sfx=[("heart", 0.3), ("heart", 1.3)]),
    C("S13b", "ba", "Bà Tư... tôi...", 0.1, -10, [0.8], emo=dict(ba=("open", "worry"), tu=WU), anim=dict(ba="shiver"), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), PR("hopnhan", on="ba", dx=-120, dy=310, s=1.2, h="L", hy=36)], mood="don"),
    Z("S13b", 1.2, None, emo=dict(ba=WW, tu=("half", "angry")), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1)], anim=dict(ba=""), go=dict(ba=[590, 430, 0.8]), mv=0.3, sfx=[("honk", 0.1)]),
    C("S13c", "ti", "Anh Bo ơi, nhẫn của chị Mít...", -0.12, 5, set="ben_xe", cam="drift", nhac="am", am="traffic", cast=dict(ba=P(270, S), tu=P(590, S), ti=P(890, S), mit=P(1190, S), bo=P(1480, S)), cos=dict(ba="main", tu="main", ti="main", mit="dress", bo="work"), emo=dict(ba=WW, tu=WW, ti=H, mit=WW, bo=HN),
      props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50), tay("ti", 200, 100, "R")], mood="vui"),
    Z("S13c", 1.6, None, go=dict(mit=P(1130, S), tu=P(650, S), ba=P(400, S)), mv=0.25, emo=dict(ti=WU, mit=("happy", "angry"), tu=("half", "angry"), ba=("half", "angry"), bo=WU), anim=dict(ti="shiver"),
      props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95), tay("mit", -290, 130, "L"), tay("tu", 290, 130, "R")], pop=["ỤP!", 890, 300], sfx=[("pop", 0.1), ("pop", 0.3), ("pop", 0.5)]),
    C("S13c", "bo", "Nhẫn gì Tí?", 0.15, 0, anim=dict(ti=""), emo=dict(bo=HU), props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95)], mood="nghi"),
    C("S13c", "mit", "Nhẫn nhịn. Nó khen em nhẫn nhịn á.", 0.4, 0, [0.4], emo=dict(mit=HW, tu=HN, ba=HN), props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95), tay("mit", 0, 320, w=20)], mood="nung"),
    C("S13d", "mit", "Ba ngày là bảy mươi hai tiếng đó. Em đếm rồi.", 0.4, -8, [0.4], set="ben_xe", cam="push", nhac="am", am="traffic", cast=dict(mit=[830, 440, 0.8], bo=[1230, 440, 0.8]), cos=dict(mit="dress", bo="work"), emo=dict(mit=("down", "worry"), bo=HW), lean=dict(mit=6), props=[PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146), tay("mit", 385, 205, "R"), tay("mit", -40, 320, "L")], mood="nung"),
    C("S13d", "bo", "Nhớ anh cỡ nào cũng đừng mở nha. Chờ anh về.", 0.35, -5, [0.4], emo=dict(bo=HN, mit=WU), lean=dict(mit=0), props=[PR("tui", on="mit", dx=30, dy=290, s=1.25, h="LR", w=100, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146)], mood="diu"),
    C("S13d", "mit", "Chồng đưa cá cho mèo rồi dặn đừng ăn.", 0.4, 0, emo=dict(mit=("half", "up"), bo=H), lean=dict(mit=6), props=[PR("tui", on="mit", dx=30, dy=290, s=1.25, h="LR", w=100, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146)], mood="nung"),
    Z("S13d", 2.0, None, go=dict(mit=[790, 440, 0.8], bo=[1190, 440, 0.8]), mv=0.6, emo=dict(mit=("down", "up"), bo=HW), props=[PR("tui", on="mit", dx=-70, dy=310, s=1.25, h="L", hx=-60, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146), PR("thread", on="bo", dx=-230, dy=220, s=1.2, h="L", hy=14), tay("mit", 215, 270, "R")], sfx=[("heart", 0.4), ("sparkle", 1.1)]),
    Z("S13e", 3.0, None, set="trong_xe", cam="drift", nhac="lang", am="car", cast=dict(bo=[400, 500, 0.82]), cos=dict(bo="work"), emo=dict(bo=HW), props=[tay("bo", 245, 30, "R")], sfx=[("honk", 0.0)]),

    # ===== 14. Nhà vắng, trưa thứ hai: cái túi nhẹ hều
    C("S14", "mit", "Em hứa rồi. Em hổng mở đâu.", 0.4, 0, [0.4], set="ngan_keo", cam="drift", nhac="lang", am="hum", tr="fade", card="NHÀ · TRƯA THỨ HAI", cast=dict(mit=P(960)), cos=dict(mit="dress"), emo=dict(mit=("happy", "angry")), props=[PR("tui", on="mit", dx=250, dy=250, s=1.2, h="LR", w=50, hy=-60)], sfx=[("creak", 0.0)], mood="nung"),
    Z("S14b", 1.3, None, set="bedroom_day", cam="drift", nhac="lang", am="hum", cast=dict(mit=P(960)), cos=dict(mit="dress"), emo=dict(mit=HN), props=[tay("mit", 0, 280, w=26)], go=dict(mit=P(640)), mv=1.2, sfx=[("hit", 0.0), ("step", 0.3)]),
    Z("S14b", 1.1, None, emo=dict(mit=("half", "worry")), sfx=[("tick", 0.3)], props=[tay("mit", 0, 180, "R", hx=20)]),
    Z("S14c", 2.0, None, set="kitchen2", cam="push", cf=[930, 560], cz=1.45, cz0=1.2, nhac="lang", am="hum", tr="fade", cast=dict(mit=[790, 575, 0.66]), cos=dict(mit="dress"), emo=dict(mit=D), props=[PR("ricecv", at=[1090, 716], s=1.15), PR("tui", on="mit", dx=0, dy=290, s=1.25, h="LR", w=104, hy=10)]),
    C("S14c", "mit", "Chồng ơi, em lắc có chút xíu hà.", 0.3, -8, [0.4], emo=dict(mit=("happy", "worry")), anim=dict(mit="shiver"), props=[PR("ricecv", at=[1090, 716], s=1.15), PR("tui", on="mit", dx=0, dy=290, s=1.25, h="LR", w=104, hy=10)], sfx=[("whoosh", 0.3), ("whoosh", 0.9)], mood="nung"),
    Z("S14c", 2.4, "(Hũ gạo làm thinh)", emo=dict(mit=("wide", "none")), anim=dict(mit=""), lean=dict(mit=-8), props=[PR("ricecv", at=[1090, 716], s=1.15), PR("tui", on="mit", dx=-330, dy=60, s=1.25, h="L", hx=10, hy=104)], sfx=[("tick", 0.4), ("tick", 1.3)]),
    C("S14c", "mit", "Mà... sao nhẹ hều vậy chồng?", 3.5, -8, [0.8], emo=dict(mit=("open", "worry")), lean=dict(mit=0), props=[PR("ricecv", at=[1090, 716], s=1.15), PR("tui", on="mit", dx=0, dy=290, s=1.25, h="LR", w=104, hy=10)], mood="nghi", endq="TẬP SAU: TRONG TÚI CÓ GÌ MÀ NHẸ VẬY?"),
]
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
_XA = {"S2", "S5b", "S5d", "S6b", "S12f", "S7", "S7b", "S8c", "S8e", "S9b", "S12x", "S13e"}   # cảnh cần thấy toàn khung (đồng hồ, giấy, ba khung hình)
_BIEN = {"S5", "S5c", "S9", "S10c"}   # có biển hiệu, đồng hồ số ở mép trên: áp gần vừa thôi kẻo xén chữ
_canh = {}
for _l in PHIM: _canh.setdefault(_l["scene"], []).append(_l)
for _t, _ls in _canh.items():
    _a = _ls[0]
    if _t in _XA or _a.get("cz") or _a.get("cam") == "shake" and _t == "S6e": continue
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
