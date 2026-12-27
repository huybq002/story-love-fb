"""PHIM DÀI tập 4 "Trưởng nhóm Bo". Kịch bản chữ: PHIM-DAI-NHA-RAI-CA-TAP-4.md (số cuối mỗi dòng # = số câu trong kịch bản).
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
    C("S1", "bo", "Vợ ơi, anh được lên chức. Mà đúng tuần kỷ niệm anh phải đi xa.", 0.4, -8, set="bep_dem", cam="push", nhac="len", am="night", cast=dict(mit=P(2250), bo=[720, 600, 0.62]), cos=dict(bo="home", mit="home"),
      emo=dict(bo=W, mit=N), props=[GAO, CHAP], hook="NÓI SAO CHO VỢ ĐỪNG BUỒN?", mood="don"),  # 1
    Z("S1", 2.0, "(Hũ gạo làm thinh. Bo đội cho nó cái rổ, cột thêm cái nơ)", emo=dict(bo=("half", "up")), props=[GAORO, tay("bo", 270, -10, "R")], go=dict(bo=[830, 600, 0.62]), mv=0.4, lean=dict(bo=6), sfx=[("pop", 0.4), ("tick", 1.3)]),  # 2
    C("S1", "bo", "Vợ đừng khóc. Vợ khóc là gạo nó mốc.", 0.1, -12, emo=dict(bo=CR), lean=dict(bo=0), props=[GAORO, CHAP], mood="buon"),  # 3
    C("S1", "mit", "Chồng nói chuyện với ai đó?", 0.05, 0, emo=dict(mit=HU, bo=WW), go=dict(mit=P(1540)), mv=0.8, props=[GAORO, CHAP], sfx=[("creak", 0.0)], mood="nghi"),  # 4
    C("S1", "bo", "Anh hỏi thăm gạo. Coi nó... khỏe hông.", 0.35, 0, [0.5], emo=dict(bo=HW), go=dict(bo=[850, 600, 0.62]), mv=0.3, props=[GAORO, tay("bo", 268, 170, "R"), tay("bo", 236, 262, "L")], mood="hoang"),  # 5
    C("S1", "mit", "Nó khỏe. Có chồng em là hổng khỏe.", 0.35, 0, emo=dict(mit=("half", "none")), mood="nung"),  # 6
    Z("S1b", 1.9, "(Mít xòe tấm thiệp, xoay một vòng)", set="bep_dem", cam="drift", nhac="vui", am="night", cast=dict(bo=P(560), mit=P(1180)), cos=dict(bo="home", mit="home"), emo=dict(bo=N, mit=H),
      anim=dict(mit="hop"), props=[PR("thiep", on="mit", dx=0, dy=290, h="LR", w=112, s=1.15)], sfx=[("whoosh", 0.1), ("sparkle", 0.7)]),  # 7
    C("S1b", "mit", "Coi nè, bàn kế cửa sổ, ngó ra sông. Em canh cả tháng mới có á.", 0.35, 0, anim=dict(mit=""), emo=dict(mit=H, bo=WU), go=dict(mit=P(1080)), mv=0.7, props=[PR("thiep", on="mit", dx=0, dy=290, h="LR", w=112, s=1.15)], mood="nung"),  # 8
    C("S1b", "bo", "Đẹp... đẹp quá vợ.", 0.45, -12, [0.7], emo=dict(bo=HW), mood="don"),  # 9
    C("S1b", "mit", "Hồi cưới mình ăn mì gói. Năm nay em muốn chồng ngồi ghế có nệm.", 0.5, -5, emo=dict(mit=HN, bo=W), lean=dict(mit=-6), mood="diu"),  # 10
    Z("S1b", 2.2, "(Mít hôn gió rồi đi ngủ. Bo nhìn theo, lặng thinh)", go=dict(mit=P(2250)), mv=1.9, emo=dict(mit=H, bo=D), lean=dict(mit=0), props=[PR("heart", on="mit", dx=-180, dy=20, s=1.6), PR("thiep", on="mit", dx=0, dy=290, h="R", w=112, s=1.15, hx=112)], sfx=[("pop", 0.2), ("step", 0.6)]),  # 11
    C("S1c", "bo", "Thôi. Mai anh từ chối.", 0.9, -15, [0.6], set="bep_dem", cam="push", cf=[900, 600], cz=1.3, nhac="lang", am="night", cast=dict(bo=[830, 600, 0.62]), cos=dict(bo="home"), emo=dict(bo=D), props=[GAORO, tay("bo", 290, 110, "R")], lean=dict(bo=6), mood="buon"),  # 12

    # ===== 2. Ba khung: bác Vàng kẹt giữa hai vợ chồng
    C("S2", "vang", "Chú Bo, nhẫn đẹp lắm. Còn thiếu tám triệu, thứ bảy chú đưa nha.", 0.25, 0, set="ba_khung", cam="still", nhac="vui", am="traffic", tr="wipe", card="SÁNG THỨ BA",
      cast=dict(bo=P(317), vang=P(960), mit=P(1603)), cos=dict(bo="work", vang="main", mit="apron"), emo=dict(bo=N, vang=H, mit=N), props=DT3[:2], mood="vui"),  # 13
    C("S2", "bo", "Tám triệu hả bác? Con tưởng bốn.", 0.2, 5, emo=dict(bo=WW), props=DT3[:2], mood="hoang"),  # 14
    C("S2", "vang", "Bốn là hồi vàng chưa lên. Giờ nó lên tới nóc rồi.", 0.25, 0, emo=dict(vang=HU, bo=D), props=DT3[:2], mood="vui"),  # 15
    Z("S2", 1.5, "(Máy thứ hai reo. Bác áp luôn hai máy vô hai tai)", emo=dict(vang=WU, mit=UP), props=DT3, sfx=[("ring", 0.0), ("beep", 1.1)]),  # 16
    C("S2", "mit", "Bác ơi, chiếc của chồng con thứ bảy trả được hông bác?", 0.2, 0, emo=dict(mit=H, vang=WW), props=DT3, mood="nung"),  # 17
    C("S2", "vang", "Được. Cô thiếu tám triệu, chú cũng... à, chú nào đâu.", 0.1, 0, [0.5, 0.3], emo=dict(vang=WW, bo=("half", "up")), props=DT3, mood="don"),  # 18
    C("S2", "bo", "Bác nói cô nào vậy bác?", 0.15, 0, emo=dict(bo=HU, mit=("half", "up")), props=DT3, mood="nghi"),  # 19
    C("S2", "vang", "Cô... cô hồn! Tiệm tui lâu lâu có cô hồn!", 0.35, 12, [0.55], emo=dict(vang=WW), anim=dict(vang="shiver"), props=DT3 + [PR("drop", on="vang", dx=150, dy=-110, s=1.6)], sfx=[("boing", 0.6)], mood="hoang"),  # 20
    C("S2", "bo", "Dạ, con kiếm được!", -1.35, 5, emo=dict(bo=H, mit=H), anim=dict(vang=""), props=DT3, cap="", mood="vui"),  # 21
    C("S2", "mit", "Dạ, con kiếm được!", 0.3, 5, props=DT3, mood="vui"),  # 21
    Z("S2b", 1.8, "(Bác úp hai máy xuống quầy, lấy khăn lau trán)", set="goldshop", cam="push", nhac="nhe", am="gold", cast=dict(vang=[960, 470, 0.78]), cos=dict(vang="main"), emo=dict(vang=D),
      props=[PR("phone", at=[720, 706], rot=90, s=0.8), PR("phone", at=[1200, 706], rot=90, s=0.8), PR("khan", on="vang", dx=205, dy=-80, h="R", s=1.1)], sfx=[("hit", 0.1), ("whoosh", 0.8)]),  # 22
    C("S2b", "vang", "Làm thợ vàng mà tim tui muốn thành sắt vụn.", 0.6, 0, emo=dict(vang=HF), props=[PR("phone", at=[720, 706], rot=90, s=0.8), PR("phone", at=[1200, 706], rot=90, s=0.8), PR("khan", on="vang", dx=90, dy=260, h="R", s=1.1)], cue="thodai", mood="don"),  # 23

    # ===== 3. Phòng sếp: tám triệu
    C("S3", "bo", "Thưa sếp, em nghĩ kỹ rồi. Em xin từ...", -0.1, 0, set="office_boss", cam="push", nhac="nhe", am="hum", tr="fade", card="PHÒNG SẾP", cast=dict(ha=P(700), bo=P(1420)), cos=dict(ha="main", bo="work"),
      emo=dict(ha=N, bo=("down", "worry")), props=[PR("cade", at=[525, 588], to=[525, 760], sau=1), tay("ha", -290, 130, "L"), aok("bo", 130, 290, "R")], sfx=[("crush", 0.0)], mood="don"),  # 24
    C("S3", "ha", "Trưởng nhóm được ứng trước phụ cấp. Tám triệu.", 0.3, 0, emo=dict(ha=UP, bo=N), props=[aok("bo", 130, 290, "R")]),  # 25
    Z("S3", 1.9, "(Bo há miệng, đứng hình)", emo=dict(bo=WU), pop=["8 TRIỆU", 1330, 260], props=[aok("bo", 130, 290, "R"), PR("drop", on="bo", dx=160, dy=-120, s=1.6)], sfx=[("freeze", 0.0), ("cash", 0.7)]),  # 26
    C("S3", "bo", "Em xin từ... từ hôm nay em làm luôn!", 0.3, 8, [0.8], emo=dict(bo=H), props=[aok("bo", 130, 290, "R")], mood="vui"),  # 27
    C("S3", "ha", "Tốt. Có chí làm quan, có gan làm giàu.", 0.4, 0, emo=dict(ha=H), props=[aok("bo", 130, 290, "R")]),  # 28
    Z("S3b", 2.3, "(Sếp cài bảng tên. Bo ưỡn ngực, rồi xìu)", set="vp_dung", cam="push", nhac="nhe", am="hum", cast=dict(ha=[760, 440, 0.76], bo=[1160, 440, 0.8]), cos=dict(ha="main", bo="work"), emo=dict(ha=H, bo=H),
      props=[bang("bo", 0, 236, 1.5), tay("ha", 338, 190, "R"), tay("ha", 300, 236, "L")], anim=dict(bo="nod"), sfx=[("stamp", 0.2), ("sparkle", 0.6)]),  # 29
    C("S3b", "bo", "Chuyến đi... mình dời một tuần được hông sếp?", 0.3, -8, [0.55], emo=dict(bo=W, ha=N), anim=dict(bo=""), props=[bang("bo", 0, 236, 1.5), tay("bo", 0, 330, w=20)], mood="don"),  # 30
    C("S3b", "ha", "Khách hẹn rồi. Sáng thứ hai lên xe, ba ngày.", 0.8, 0, emo=dict(ha=HF, bo=D), props=[bang("bo", 0, 236, 1.5), tay("bo", 0, 330, w=20)]),  # 31

    # ===== 4. Bếp, chiều thứ ba: dép và nước mắm
    C("S4", "chu", "Bánh trái tim bán chạy quá cô ơi! Thứ sáu có mẫu hộp là tôi trả gấp đôi!", 0.15, 0, set="kitchen2", cam="drift", nhac="vui", am="hum", tr="wipe", card="BUỔI CHIỀU", cast=dict(ti=P(430), mit=P(960), bo=P(-300)), cos=dict(ti="main", mit="apron", bo="work"),
      emo=dict(ti=HN, mit=WU, bo=N), scr="call", scrn="Ông chủ bánh bao", scrw="chu", phone=True, mood="vui"),  # 32
    C("S4", "mit", "Dạ con nhận! Thức trắng con cũng nhận!", 0.3, 5, emo=dict(mit=H), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), PR("but", on="mit", dx=80, dy=200, h="R", s=1.2), PR("bun", on="ti", dx=0, dy=200, s=0.8, h="LR", w=44)], sfx=[("beep", 1.9)], mood="vui"),  # 33
    C("S4", "ti", "Chị ham tiền dữ vậy?", 0.1, 0, emo=dict(ti=HU), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("but", on="mit", dx=80, dy=200, h="R", s=1.2), PR("phone", at=[1105, 640], rot=90, s=0.62), PR("bun", on="ti", dx=0, dy=200, s=0.8, h="LR", w=44)], mood="nghi"),  # 34
    C("S4", "mit", "Suỵt. Chị mua nhẫn cho anh Bo.", 0.3, -28, [0.35], emo=dict(mit=("happy", "worry"), ti=WU), go=dict(mit=P(800)), mv=0.5, lean=dict(mit=-10), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), tay("mit", -20, 130, "L", hx=0), PR("bun", on="ti", dx=0, dy=290, s=0.8, h="LR", w=44)], mood="diu"),  # 35
    C("S4", "ti", "Thêm một bí mật nữa hả? Vậy năm cái bánh.", 0.3, 0, emo=dict(ti=("half", "up")), lean=dict(mit=0), props=[BANBEP, PR("ve", at=[950, 650], s=1.1), PR("phone", at=[1105, 640], rot=90, s=0.62), tay("ti", 210, 90, "R")], pop=["5 CÁI!", 430, 330], mood="vui"),  # 36
    Z("S4b", 1.7, "(Bo bước vô, kéo áo khoác che liền cái bảng tên)", set="kitchen2", cam="drift", nhac="len", am="hum", cast=dict(bo=P(-250), mit=P(1160), ti=P(1590)), cos=dict(ti="main", mit="apron", bo="work"), emo=dict(bo=WW, mit=UP, ti=N),
      go=dict(bo=P(560)), mv=1.0, props=[bang("bo"), aok("bo", 20, 262)], sfx=[("creak", 0.0), ("whoosh", 0.9)]),  # 37
    C("S4b", "bo", "Vợ ơi, tuần này anh về trễ xíu nha. Anh làm thêm... mua dép.", 0.3, 0, [0.35, 0.7], emo=dict(bo=HW, mit=HU), props=[bang("bo"), aok("bo", 20, 262)], mood="don"),  # 38
    C("S4b", "mit", "Trùng ghê. Em cũng làm thêm, mua nước mắm.", 0.35, 0, emo=dict(mit=HW, bo=HU), props=[bang("bo"), aok("bo", 20, 262), tay("mit", 0, 330, w=20)], mood="nung"),  # 39
    C("S4b", "ti", "Dép với nước mắm mà ai cũng đổ mồ hôi.", 0.4, -10, emo=dict(ti=HF, bo=W, mit=W), props=[bang("bo"), aok("bo", 20, 262), PR("drop", on="bo", dx=170, dy=-120, s=1.5), PR("drop", on="mit", dx=170, dy=-120, s=1.5)], mood="nghi"),  # 40
    Z("S4c", 1.7, "(Hộp bánh mẫu: mới có một dấu tay, chừa trống nửa bên)", set="kitchen2", cam="push", nhac="am", am="hum", cast=dict(bo=[610, 440, 0.8], mit=[1230, 440, 0.8]), cos=dict(mit="apron", bo="work"), emo=dict(bo=WU, mit=H),
      props=[aok("bo", 10, 280), PR("hop", on="mit", dx=-60, dy=290, a=1, s=1.1, h="LR", w=128)], sfx=[("sparkle", 0.3)]),  # 41
    C("S4c", "mit", "Nửa này của chồng đó. Tối thứ năm về in tay với em nghen?", 0.3, 0, emo=dict(mit=H, bo=HN), lean=dict(mit=-6), props=[aok("bo", 10, 280), PR("hop", on="mit", dx=-60, dy=290, a=1, s=1.1, h="LR", w=128)], mood="nung"),  # 42
    C("S4c", "bo", "Bảy giờ. Trễ một phút anh làm con cá khô.", 0.35, 0, [0.3], emo=dict(bo=H), props=[aok("bo", -40, 290, "L", hx=0), PR("hop", on="mit", dx=20, dy=290, a=1, s=1.1, h="R", hx=128)], mood="vui"),  # 43
    Z("S4c", 1.9, "(Hai người ngoéo tay)", go=dict(bo=[690, 440, 0.8], mit=[1170, 440, 0.8]), mv=0.5, lean=dict(mit=-6, bo=6), props=[aok("bo", -40, 290, "L", hx=0), PR("hop", on="mit", dx=60, dy=300, a=1, s=1.1, h="R", hx=100), tay("bo", 288, 215, "R", hx=0), tay("mit", -288, 215, "L")], pop=["♥", 930, 330], sfx=[("heart", 0.4), ("ding", 1.0)]),  # 44

    # ===== 5. Tiệm Bà Tư, sáng thứ tư: Chú Ba bán báo
    C("S5", "ti", "Báo gì nhiều dữ vậy chú?", 0.3, 0, set="tiem_truoc", cam="drift", nhac="nhe", am="traffic", tr="fade", card="SÁNG THỨ TƯ", cast=dict(ti=P(560), ba=P(1500)), cos=dict(ti="main", ba="main"), emo=dict(ti=WU, ba=D),
      go=dict(ba=P(1380)), mv=1.4, props=[PR("xebao", at=[1190, 696], to=[1070, 696]), tay("ba", -130, 110, w=12)], sfx=[("creak", 0.1)], mood="nghi"),  # 45
    C("S5", "ba", "Bán hết. Tôi cần tiền gấp.", 0.3, 0, [0.4], props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="don"),  # 46
    C("S5", "ti", "Chú giữ mấy chục năm mà bán hả?", 0.35, 0, emo=dict(ti=WW), go=dict(ti=P(700)), mv=0.6, props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="hoang"),  # 47
    C("S5", "ba", "Giữ tới đây thôi. Tháng mười hai rồi.", 0.6, -12, [0.6], emo=dict(ba=("down", "up")), props=[PR("xebao", at=[1070, 696]), tay("ba", -130, 110, w=12)], mood="buon"),  # 48
    Z("S5b", 1.5, "(Sau kệ mì, Bà Tư rớt cái ca đong gạo)", set="sau_ke", cam="push", nhac="len", am="hum", cast=dict(tu=P(860), ti=P(-300)), cos=dict(tu="main", ti="main"), emo=dict(tu=WW, ti=N),
      props=[PR("ca", at=[1010, 660], to=[1090, 740], spin=130, s=1.2), tay("tu", 150, 180, "R", hx=0)], sfx=[("dish", 0.8)]),  # 49
    C("S5b", "tu", "Ổng bán đồ... bộ ổng tính dọn đi hả con?", 0.25, -12, [0.6], emo=dict(tu=W, ti=N), go=dict(ti=P(1230), tu=P(800)), mv=0.7, props=[tay("tu", 0, 280, w=18)], mood="don"),  # 50
    C("S5b", "ti", "Dạ con hổng biết. Con chỉ biết đói.", 0.3, 0, [0.35], emo=dict(ti=HF), props=[tay("tu", 0, 280, w=18), tay("ti", 0, 320, w=60)], mood="vui"),  # 51
    Z("S5b", 1.9, "(Bà Tư rút xấp tiền trong ống tre, dúi vô tay Tí)", go=dict(tu=P(870), ti=P(1180)), mv=0.5, emo=dict(tu=HF, ti=WU), props=[PR("ongtre", on="tu", dx=-70, dy=300, h="L", s=1.1), PR("tien", on="ti", dx=-150, dy=230, h="L", s=1.1), tay("tu", 230, 240, "R")], sfx=[("pop", 0.4), ("cash", 1.0)]),  # 52
    C("S5b", "tu", "Mua hết cho bà. Đừng nói bà mua.", 0.35, -18, [0.35], emo=dict(tu=("half", "angry"), ti=H), lean=dict(tu=8), props=[PR("ongtre", on="tu", dx=-70, dy=300, h="L", s=1.1), PR("tien", on="ti", dx=-20, dy=290, h="LR", w=62, s=1.1)], mood="lanh"),  # 53
    C("S5c", "ti", "Chú Ba! Có người mua hết, trả giá trên trời luôn!", 0.2, 10, set="tiem_truoc", cam="drift", nhac="vui", am="traffic", cast=dict(ti=P(420), ba=P(1380)), cos=dict(ti="main", ba="main"), emo=dict(ti=H, ba=D),
      go=dict(ti=P(740)), mv=0.8, anim=dict(ti="hop"), props=[PR("xebao", at=[1070, 696]), PR("tien", on="ti", dx=110, dy=150, h="R", s=1.1)], sfx=[("step", 0.0)], mood="vui"),  # 54
    C("S5c", "ba", "Ai mà khờ vậy?", 0.4, 0, emo=dict(ba=WU, ti=HU), anim=dict(ti=""), props=[PR("xebao", at=[1070, 696]), PR("tien", on="ti", dx=110, dy=250, h="R", s=1.1)], mood="nghi"),  # 55
    Z("S5d", 1.9, "(Sau kệ, cây chổi giơ lên... rồi hạ xuống)", set="sau_ke", cam="still", nhac="len", am="hum", cast=dict(tu=P(960)), cos=dict(tu="main"), emo=dict(tu=A), anim=dict(tu="shiver"), props=[PR("choi", on="tu", dx=262, dy=-40, h="R", hy=120, s=1.7)], sfx=[("whoosh", 0.1)]),  # 56
    Z("S5d", 1.1, None, emo=dict(tu=HF), anim=dict(tu=""), props=[PR("choi", on="tu", dx=262, dy=150, h="R", s=1.7)], sfx=[("hit", 0.2)]),  # 56

    # ===== 6. Văn phòng, tối thứ năm
    C("S6", "dn", "Trưởng nhóm coi giùm em xíu nha!", 0.2, -10, ngoai=True, set="vp_dem", cam="push", nhac="nhe", am="hum", tr="fade", card="TỐI THỨ NĂM", cast=dict(bo=[960, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=N),
      props=[GHEAO, bang(), ho(1240, 2), PR("dua", at=[1700, 596], to=[1240, 600])], sfx=[("hit", 1.1)], mood="nung"),  # 57
    C("S6", "bo", "Dạ được. Để đó đi, em coi cho.", 0.2, 0, emo=dict(bo=HW), props=[GHEAO, bang("bo", 0, 214, 1.05), ho(1240, 5), PR("dua", at=[1240, 536], to=[2100, 500], txt="#b8a4d8")], mood="diu"),  # 58
    Z("S6b", 3.0, "(Hồ sơ cao dần. Bảy giờ... tám giờ... chín giờ)", set="dong_ho", cam="push", cf=[960, 420], cz=1.25, nhac="len", am="hum", cast=dict(bo=[960, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=("half", "worry")), anim=dict(bo="nod"),
      props=[GHEAO, bang()], sfx=[("tick", 0.0), ("tick", 0.5), ("tick", 1.0), ("tick", 1.5), ("tick", 2.0), ("type", 0.6), ("type", 1.6)]),  # 59
    C("S6c", "lan", "Trời, giờ này còn ngồi đây? Em làm hết việc cả phòng hả?", 0.25, 5, set="vp_khuya", cam="drift", nhac="nhe", am="hum", cast=dict(bo=[1035, 516, 0.58], lan=P(2200)), cos=dict(bo="work", lan="main"), emo=dict(bo=HF, lan=WW), go=dict(lan=P(1620)), mv=0.9,
      props=[GHEAO, bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], sfx=[("step", 0.0)], mood="hoang"),  # 60
    C("S6c", "bo", "Người ta nhờ dễ thương quá, em hổng nỡ.", 0.3, -8, emo=dict(bo=HW, lan=HF), props=[GHEAO, bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], mood="don"),  # 61
    C("S6c", "lan", "Trưởng nhóm là chia việc chớ đâu phải gánh việc. Còn vợ em nhờ thì sao?", 0.7, 0, [0.6], emo=dict(lan=("half", "angry"), bo=WU), props=[GHEAO, bang("bo", 0, 214, 1.05), PR("dutay", on="lan", dx=150, dy=280, h="R", s=1.1)], mood="nghi"),  # 62
    Z("S6d", 2.2, "(Sợi chỉ đỏ trên tay. Đồng hồ: chín giờ hai mươi)", set="vp_khuya", cam="push", cf=[960, 420], cz=1.3, nhac="lang", am="hum", cast=dict(bo=[1035, 516, 0.58]), cos=dict(bo="work"), emo=dict(bo=D), props=[GHEAO, bang("bo", 0, 214, 1.05), PR("thread", on="bo", dx=-215, dy=150, s=0.95, h="L", hy=10)], sfx=[("heart", 0.2), ("heart", 1.2)]),  # 63
    C("S6d", "bo", "Bảy giờ. Vợ ơi, bảy giờ!", 0.1, 15, [0.6], emo=dict(bo=WW), anim=dict(bo="shiver"), props=[GHEAO, bang("bo", 0, 214, 1.05), PR("thread", on="bo", dx=-215, dy=150, s=0.95, h="L", hy=10)], sfx=[("gasp", 0.0)], mood="hoang"),  # 64
    Z("S6d", 1.5, "(Bo nhét bảng tên vô túi áo khoác)", anim=dict(bo=""), props=[aok("bo", -60, 215, "L", hx=0), PR("badge", on="bo", dx=60, dy=190, to=[-10, 240], s=1.2, h="R")], sfx=[("whoosh", 0.1), ("pop", 0.8)]),  # 65
    Z("S6e", 1.9, "(Bo chạy!)", set="pho_khuya", cam="shake", nhac="vui", am="night", cast=dict(bo=P(960, 0.66)), cos=dict(bo="work"), emo=dict(bo=WW), anim=dict(bo="walk"), lean=dict(bo=8), props=[aok("bo", -150, 250, "L", hx=20), tay("bo", 190, 180, "R", hx=0)], sfx=[("step", 0.0), ("step", 0.8)]),  # 65

    # ===== 7. Bàn hẹn, tối thứ năm: cảnh lặng
    Z("S7", 2.3, "(Bảy giờ. Hai ly trà sữa, một dĩa mực hồng, một cái hộp)", set="ban_7", cam="push", nhac="am", am="night", tr="fade", card="Ở NHÀ · 7 GIỜ", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=H), props=[HOPBAN, tay("mit", 0, 176, w=66)], sfx=[("sparkle", 0.6)]),  # 66
    Z("S7b", 2.3, "(Tám giờ. Mít ướm tay lên nửa của chồng. Nhỏ xíu)", set="ban_8", cam="push", cf=[1120, 600], cz=1.25, nhac="am", am="night", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=("down", "up")), props=[PR("hop", on="mit", dx=0, dy=262, a=1, s=1.25, h="R", hx=140), tay("mit", -32, 256, "L")], sfx=[("tick", 0.2), ("tick", 1.2)]),  # 67
    C("S7b", "mit", "Chồng tới đâu rồi?", 0.3, -10, emo=dict(mit=W), props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], sfx=[("type", 0.0)], mood="nung"),  # 68
    Z("S7b", 2.0, None, props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], scr="msg", scrh="Chồng yêu", scrn="Mít: Chồng tới đâu rồi?|Đã gửi: Chưa xem", scrw="mit", sfx=[("beep", 0.2)]),  # 69
    C("S7b", "mit", "Chắc kẹt xe. Xe kẹt chớ chồng em đâu có quên.", 0.8, -14, [0.7], emo=dict(mit=HW), props=[HOPBAN, PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], mood="buon"),  # 70
    Z("S7c", 2.2, "(Chín giờ. Đá tan hết. Mít ngủ gục, má dính mực hồng)", set="ban_9", cam="drift", nhac="lang", am="night", tr="fade", cast=dict(mit=[1250, 600, 0.58]), cos=dict(mit="dress"), emo=dict(mit=HN), anim=dict(mit="sleep"),
      props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), PR("zzz", on="mit", dx=170, dy=-160, s=1.4), tay("mit", 0, 104, w=200)], sfx=[("snore", 0.4)]),  # 71
    Z("S7d", 2.1, "(Cửa mở nhẹ. Bo thở hổn hển, đứng khựng lại)", set="ban_10", cam="drift", nhac="lang", am="night", cast=dict(bo=P(-280), mit=[1250, 600, 0.58]), cos=dict(mit="dress", bo="work"), emo=dict(mit=HN, bo=WW), anim=dict(mit="sleep"), go=dict(bo=P(330)), mv=1.1,
      props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), aok("bo", 0, 280)], sfx=[("creak", 0.0), ("gasp", 1.0)]),  # 72
    C("S7d", "bo", "Con cá khô về rồi nè vợ.", 0.6, -32, emo=dict(bo=CR), props=[HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), aok("bo", 0, 280)], mood="buon"),  # 73
    Z("S7d", 1.8, "(Bo đắp áo khoác lên vai vợ)", go=dict(bo=[1520, 530, 0.6]), mv=1.0, emo=dict(bo=D), lean=dict(bo=-8), props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), HOPBAN, PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), tay("bo", -200, 110, "L"), tay("bo", -150, 190, "R")], sfx=[("whoosh", 0.7)]),  # 74
    Z("S7e", 2.6, "(Một dấu tay nữa. Hai bàn tay chụm thành trái tim)", set="ban_du", cam="push", cf=[760, 640], cz=1.35, nhac="am", am="night", cast=dict(bo=P(720), mit=[1250, 600, 0.58]), cos=dict(mit="dress", bo="work"), emo=dict(mit=HN, bo=HW), anim=dict(mit="sleep"),
      props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), PR("ly", at=[520, 616], a=1), PR("hop", on="bo", dx=30, dy=262, a=2, s=1.25), tay("bo", -110, 330, "L"), tay("bo", 130, 330, "R", muc=1)], sfx=[("stamp", 0.2), ("sparkle", 0.8), ("heart", 1.5)], pop=["♥", 760, 330]),  # 74
    Z("S7e", 2.4, "(Bo uống cạn ly trà đã loãng, ngồi canh vợ ngủ)", emo=dict(bo=HN), go=dict(bo=P(610)), mv=0.4, props=[PR("aophu", on="mit", dx=0, dy=20, sau=1), PR("vet", on="mit", dx=-168, dy=62, s=1.2), tay("mit", 0, 104, w=200), PR("hop", at=[880, 590], a=2, s=0.92), PR("ly", on="bo", dx=-150, dy=170, a=2, s=1.3, h="L", hy=20)], sfx=[("water", 0.2)]),  # 75

    # ===== 8. Sáng thứ sáu: túi áo khai hết
    C("S8", "mit", "Ông này. Về hồi nào mà hổng kêu em.", 0.4, -5, [0.4], set="ban_sang", cam="push", nhac="am", am="hum", tr="fade", card="SÁNG THỨ SÁU", cast=dict(mit=P(1250)), cos=dict(mit="dress"), emo=dict(mit=H), props=[PR("aophu", on="mit", dx=0, dy=150, sau=1), PR("hop", at=[880, 590], a=2, s=0.92), PR("vet", on="mit", dx=-168, dy=62, s=1.2), PR("ly", at=[520, 616], a=2)], sfx=[("sparkle", 0.2)], mood="nung"),  # 76
    Z("S8b", 1.9, "(Mít ôm cái áo khoác. Có gì cứng cứng trong túi)", set="ban_dung", cam="push", nhac="nhe", am="hum", cast=dict(mit=[480, 470, 0.72]), cos=dict(mit="dress"), emo=dict(mit=HN), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", 0, 270)], sfx=[("heart", 0.2), ("tick", 1.2)]),  # 77
    Z("S8b", 1.8, "(Bảng tên: TRƯỞNG NHÓM)", emo=dict(mit=WU), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 300, "L", hx=0), PR("badge", on="mit", dx=230, dy=190, s=2.1, h="R", hx=0, hy=52)], sfx=[("ding", 0.2)]),  # 78
    Z("S8c", 2.4, None, set="giay_truoc", cam="push", nhac="lang", am="hum", cast=dict(mit=P(-400)), cos=dict(mit="dress"), emo=dict(mit=N), sfx=[("shutter", 0.0), ("hit", 0.8)]),  # 78
    C("S8d", "mit", "...Tuần thứ hai.", 0.7, -20, [0.7], set="ban_dung", cam="push", nhac="lang", am="hum", cast=dict(mit=[480, 470, 0.72]), cos=dict(mit="dress"), emo=dict(mit=("down", "worry")), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 310, "L", hx=0), PR("giayct", on="mit", dx=170, dy=230, h="R", s=1.3, hx=0, hy=70)], mood="buon"),  # 79
    Z("S8e", 2.3, None, set="giay_sau", cam="push", nhac="lang", am="hum", cast=dict(mit=P(-400)), cos=dict(mit="dress"), emo=dict(mit=N), sfx=[("shutter", 0.0), ("heart", 0.9)]),  # 80
    C("S8f", "mit", "Tám triệu. Trời ơi, ông dép.", 1.0, -8, [0.8, 0.5], set="ban_dung", cam="push", nhac="am", am="hum", cast=dict(mit=[480, 530, 0.72]), cos=dict(mit="dress"), emo=dict(mit=CR), props=[PR("hop", at=[1320, 590], a=2, s=0.92), aok("mit", -40, 300, "L", hx=0), PR("giayct", on="mit", dx=170, dy=250, h="R", s=1.3, hx=0, hy=70)], mood="buon"),  # 81

    # ===== 9. Tạp hóa, trưa thứ sáu: hai cái lỗ
    C("S9", "mit", "Con mà hỏi thì ảnh phải khai chuyện nhẫn. Con hổng hỏi thì con nuốt hổng trôi.", 0.4, -5, set="tiem_bao", cam="drift", nhac="lang", am="hum", tr="fade", card="TIỆM BÀ TƯ", cast=dict(tu=P(660), mit=P(2200)), cos=dict(tu="main", mit="home"), emo=dict(tu=N, mit=W), go=dict(mit=P(1240)), mv=1.1, props=[aok("mit", 0, 280)], mood="don"),  # 82
    C("S9", "tu", "Ngậm bồ hòn làm ngọt hả con? Lại đây, coi cái này nè.", 0.3, 0, emo=dict(tu=HU), props=[aok("mit", 0, 280)], mood="diu"),  # 83
    Z("S9", 2.0, "(Tờ nào cũng có hai cái lỗ tròn vo)", go=dict(mit=P(1130)), mv=0.6, emo=dict(mit=WU, tu=HF), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], sfx=[("whoosh", 0.1), ("pop", 0.8), ("pop", 1.3)]),  # 84
    C("S9", "mit", "Ủa, sao tờ nào cũng thủng vậy bà?", 0.25, 0, emo=dict(mit=("open", "up")), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], mood="nghi"),  # 85
    C("S9", "tu", "Bà cũng tưởng gián cắn.", 0.4, 0, emo=dict(tu=HF), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=282, s=1.15, h="LR", w=158)], mood="lanh"),  # 86
    Z("S9", 1.4, "(Bà Tư đưa tờ báo lên mặt, ngó qua hai cái lỗ)", props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=-4, a=1, s=1.45, h="LR", w=204)], emo=dict(mit=UP), sfx=[("whoosh", 0.1)]),  # 87
    Z("S9b", 2.6, "(Thấy đúng cái ghế bà hay ngồi)", set="lo_bao", cam="push", nhac="am", am="hum", cast=dict(tu=P(-400)), cos=dict(tu="main"), emo=dict(tu=N), sfx=[("sparkle", 0.9), ("heart", 1.5)]),  # 87
    C("S9c", "tu", "Mấy chục năm, ổng ngồi ngoài đó ngó cái ghế này.", 0.9, -15, [0.5], set="tiem_bao", cam="push", cf=[800, 540], cz=1.2, nhac="am", am="hum", cast=dict(tu=P(660), mit=P(1110)), cos=dict(tu="main", mit="home"), emo=dict(tu=("down", "up"), mit=HN), props=[aok("mit", 0, 280), PR("bao2", on="tu", dx=0, dy=290, s=1.15, h="LR", w=158)], mood="buon"),  # 88
    Z("S9c", 2.0, "(Bà vuốt phẳng tờ báo, xếp lại ngay ngắn)", emo=dict(tu=HN), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], sfx=[("whoosh", 0.3)]),  # 89
    C("S9c", "tu", "Đàn ông khờ vậy đó con. Nói hổng được thì đi đục lỗ.", 0.4, 0, emo=dict(tu=H), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], mood="diu"),  # 90
    C("S9c", "mit", "Còn chồng con nói hổng được... thì đi mua dép.", 0.5, -5, [0.7], emo=dict(mit=("happy", "worry")), props=[aok("mit", 0, 280), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], mood="don"),  # 91
    Z("S9c", 2.0, "(Mít bật cười, lau mắt bằng tay áo chồng)", emo=dict(mit=H, tu=H), lean=dict(mit=-6), props=[PR("jacket", on="mit", dx=40, dy=250, s=1.0, h="L", hx=-60), PR("drop", on="mit", dx=-90, dy=20, s=1.4), tay("mit", 110, 60, "R"), PR("news", on="tu", dx=0, dy=310, s=0.5), tay("tu", 0, 310, w=46)], sfx=[("sparkle", 0.5)]),  # 92

    # ===== 10. Văn phòng, chiều thứ sáu: chia việc, về với vợ
    C("S10", "lan", "Bảng tên đâu rồi, trưởng nhóm?", 0.25, 0, set="vp_ngay", cam="drift", nhac="nhe", am="hum", tr="wipe", card="CHIỀU THỨ SÁU", cast=dict(bo=[960, 516, 0.58], lan=P(1640)), cos=dict(bo="work", lan="main"), emo=dict(bo=HN, lan=HU), props=[tay("bo", 190, 160, "R", muc=1)], mood="nghi"),  # 93
    C("S10", "bo", "Trong túi áo khoác. Áo khoác thì... anh đắp cho vợ rồi.", 0.3, 0, [0.35, 0.6], emo=dict(bo=H), props=[tay("bo", 190, 160, "R", muc=1)], mood="diu"),  # 94
    Z("S10", 1.5, "(Bo hiểu ra. Mặt trắng bệch)", emo=dict(bo=WW, lan=WU), props=[tay("bo", 214, 80, "R", muc=1), tay("bo", -214, 80, "L")], sfx=[("freeze", 0.0)]),  # 95
    C("S10", "bo", "Lạy ông tôi ở bụi này!", 0.25, 15, anim=dict(bo="shiver"), props=[tay("bo", 214, 80, "R", muc=1), tay("bo", -214, 80, "L")], pop=["CHẾT RỒI!", 960, 290], sfx=[("bonk", 0.0)], mood="hoang"),  # 96
    Z("S10b", 1.0, "(Bo ôm hồ sơ đi trả từng bàn)", set="vp_tra", cam="drift", nhac="vui", am="hum", cast=dict(bo=P(-250), lan=P(1700)), cos=dict(bo="work", lan="main"), emo=dict(bo=("happy", "angry"), lan=UP), go=dict(bo=P(410)), mv=0.8, props=[PR("chongho", on="bo", dx=0, dy=330, a=7, s=1.2), tay("bo", 0, 322, w=96, muc=1)], sfx=[("step", 0.0)]),  # 97
    Z("S10b", 1.0, None, go=dict(bo=P(990)), mv=0.8, props=[PR("chongho", at=[410, 690], a=2, s=1.0), PR("chongho", on="bo", dx=0, dy=330, a=5, s=1.2), tay("bo", 0, 322, w=96, muc=1)], sfx=[("hit", 0.0)]),  # 97
    C("S10b", "bo", "Cái này em nhờ chị Lan nha. Chị làm giỏi hơn em, em nói thiệt đó.", 0.3, 0, go=dict(bo=P(1330)), mv=0.8, emo=dict(bo=H, lan=WU), props=[PR("chongho", at=[410, 690], a=2), PR("chongho", at=[990, 690], a=2), PR("chongho", on="bo", dx=60, dy=330, a=2, s=1.2), tay("bo", 60, 322, w=96, muc=1)], sfx=[("hit", 0.0)], mood="diu"),  # 98
    C("S10b", "lan", "Phải vậy chớ! Nghe em nói vậy ai mà nỡ từ chối.", 0.3, 5, emo=dict(lan=H, bo=HN), props=[PR("chongho", at=[410, 690], a=2), PR("chongho", at=[990, 690], a=2), PR("chongho", on="lan", dx=0, dy=330, a=2, s=1.1), tay("lan", 0, 322, w=88)], mood="vui"),  # 99
    C("S10c", "ha", "Bốn giờ năm mươi chín, cậu Bo. Còn một phút nữa.", 0.3, 0, set="cua_vp", cam="push", nhac="len", am="hum", cast=dict(ha=P(620), bo=P(1230)), cos=dict(ha="main", bo="work"), emo=dict(ha=("half", "angry"), bo=WW), props=[tay("bo", 180, 150, "R", muc=1), tay("ha", 0, 290, w=40)], sfx=[("stamp", 0.0)]),  # 100
    C("S10c", "bo", "Dạ, phút đó của vợ em.", 0.35, 0, emo=dict(bo=H, ha=WU), props=[tay("bo", 0, 270, w=16, muc=1), tay("ha", 0, 290, w=40)], sfx=[("heart", 0.2)], mood="diu"),  # 101
    Z("S10c", 2.6, "(Bo chạy. Sếp nhìn đồng hồ, rồi gọi về nhà mình)", go=dict(bo=P(2250), ha=P(800)), mv=1.2, emo=dict(ha=HN), props=[PR("phone", on="ha", dx=190, dy=80, s=0.75, h="R", hy=30)], sfx=[("step", 0.0), ("beep", 1.5)]),  # 102

    # ===== 11. Phòng ngủ, tối thứ sáu
    C("S11", "bo", "Vợ ơi, anh khai! Anh lên chức, thứ hai anh phải...", -0.05, 10, set="ngu_vali", cam="drift", nhac="nhe", am="night", tr="wipe", card="TỐI THỨ SÁU", cast=dict(bo=P(-250), mit=P(1380)), cos=dict(bo="work", mit="home"), emo=dict(bo=WW, mit=DN), go=dict(bo=P(590)), mv=0.8,
      props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44), tay("bo", 160, 150, "R", muc=1)], sfx=[("creak", 0.0)], mood="hoang"),  # 103
    C("S11", "mit", "Ba đôi vớ. Đôi có hình con cá là để ngày đầu.", 0.3, -8, [0.5], emo=dict(mit=DN, bo=WU), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44)], mood="lanh"),  # 104
    Z("S11", 1.8, "(Bo nhìn cái vali. Nhìn vợ)", emo=dict(bo=W), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44)], sfx=[("heart", 0.4)]),  # 105
    C("S11", "bo", "Vợ giận anh hông?", 0.6, -15, emo=dict(bo=D), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44), tay("bo", 0, 330, w=18, muc=1)], mood="don"),  # 106
    C("S11", "mit", "Giận chớ.", 0.4, -10, emo=dict(mit=("half", "worry")), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", on="mit", dx=0, dy=270, s=1.25, h="LR", w=44), tay("bo", 0, 330, w=18, muc=1)], mood="lanh"),  # 107
    Z("S11", 1.7, "(Mít bỏ đôi vớ vô vali, không nhìn chồng)", emo=dict(mit=D), props=[PR("valimo", at=[1000, 670], s=0.95), PR("vo", at=[1240, 640], to=[1080, 610], s=0.72), tay("mit", -230, 200, "L"), tay("bo", 0, 330, w=18, muc=1)], sfx=[("pop", 1.0)]),  # 108
    C("S11b", "mit", "Chồng buồn mà giấu em, em chịu được. Chồng vui mà giấu, em tủi.", 0.4, -15, [0.7], set="ngu_vali", cam="push", nhac="lang", am="night", cast=dict(mit=[960, 440, 0.86]), cos=dict(mit="home"), emo=dict(mit=("down", "worry")), props=[tay("mit", 0, 320, w=22)], mood="buon"),  # 109
    Z("S11b", 2.2, None, emo=dict(mit=CR), props=[tay("mit", 0, 320, w=22)]),  # 110
    C("S11c", "bo", "Anh sợ vợ buồn cái bàn kế cửa sổ.", 0.4, -15, set="ngu_vali", cam="push", nhac="lang", am="night", cast=dict(bo=[740, 480, 0.7], mit=[1200, 480, 0.7]), cos=dict(bo="work", mit="home"), emo=dict(bo=D, mit=W), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", 0, 320, w=22)], mood="buon"),  # 111
    C("S11c", "mit", "Em trả bàn rồi. Bàn thì ngày nào cũng có, chồng em có một ông.", 0.6, -8, [0.6], emo=dict(mit=HN, bo=WU), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", -200, 230, "L"), tay("mit", 80, 320, "R")], mood="nung"),  # 112
    C("S11c", "bo", "Vậy mai anh trả chức. Anh hổng cần ghế có nệm.", 0.3, -5, emo=dict(bo=CR, mit=HU), props=[PR("vali", at=[1640, 690], s=1.0), tay("bo", 0, 320, w=18, muc=1), tay("mit", 0, 320, w=22)], mood="don"),  # 113
    Z("S11c", 2.1, "(Mít cài bảng tên lên ngực chồng, vuốt cho ngay)", go=dict(mit=[1064, 480, 0.7]), mv=0.5, emo=dict(mit=("down", "none"), bo=WU), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", -352, 250, "L"), tay("mit", -330, 200, "R")], sfx=[("stamp", 0.6), ("sparkle", 1.1)]),  # 114
    C("S11c", "mit", "Ở công ty chồng là trưởng nhóm. Ở nhà em trưởng.", 0.35, 0, [0.4], emo=dict(mit=H, bo=HN), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", 0, 320, w=80)], mood="nung"),  # 115
    C("S11c", "bo", "Dạ, em báo cáo trưởng nhóm: em nhớ vợ rồi.", 0.3, 0, emo=dict(bo=H), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("bo", 256, -64, "R", muc=1), tay("mit", 0, 320, w=22)], mood="diu"),  # 116
    C("S11c", "mit", "Chưa đi mà nhớ gì. Xạo ghê.", 0.6, 0, emo=dict(mit=("half", "up")), lean=dict(mit=-6), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", 0, 320, w=22)], cue="cuoi", mood="nung"),  # 117
    C("S11c", "bo", "Vợ hổng hỏi anh cần tiền chi hả?", 0.4, -12, emo=dict(bo=W, mit=N), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", 0, 320, w=22)], mood="don"),  # 118
    C("S11c", "mit", "Mua dép. Chồng nói rồi mà.", 0.5, -5, [0.6], emo=dict(mit=H, bo=HW), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 20, 240, 1.5), tay("mit", 0, 320, w=22)], mood="nung"),  # 119
    Z("S11c", 2.8, "(Hai bàn tay còn dính mực hồng, nắm lại)", go=dict(mit=[1070, 480, 0.7], bo=[770, 480, 0.7]), mv=1.0, lean=dict(mit=-11, bo=6), emo=dict(mit=HN, bo=HN), props=[PR("vali", at=[1640, 690], s=1.0), bang("bo", 0, 236, 1.5), tay("bo", 205, 325, "R", muc=1), tay("mit", -205, 325, "L", muc=1)], pop=["♥", 920, 250], sfx=[("heart", 0.6), ("sparkle", 1.4)]),  # 120

    # ===== 12. Tiệm Ánh Vàng, thứ bảy: cái đuôi sau rèm
    C("S12", "mit", "Hộp bánh được duyệt rồi bác. Ổng còn giới thiệu cho con thêm khách nữa á.", 0.2, 0, set="goldshop", cam="drift", nhac="vui", am="gold", tr="fade", card="THỨ BẢY", cast=dict(mit=P(620), vang=P(1220)), cos=dict(mit="dress", vang="main"), emo=dict(mit=H, vang=H), props=[PR("phongbi", on="mit", dx=150, dy=210, s=1.2, h="R")], mood="vui"),  # 121
    Z("S12x", 1.5, "(Chuông cửa kêu. Bóng ai quen quen)", set="cua_vang", cam="push", nhac="len", am="gold", cast=dict(bo=P(-400)), cos=dict(bo="work"), emo=dict(bo=N), sfx=[("bell", 0.1)]),  # 122
    C("S12y", "vang", "Chết! Ông chồng cô tới!", 0.05, 8, set="goldshop", cam="shake", nhac="len", am="gold", cast=dict(mit=P(620), vang=P(1220)), cos=dict(mit="dress", vang="main"), emo=dict(mit=WW, vang=WW), go=dict(mit=P(2250)), mv=1.4, anim=dict(vang="shiver"), props=[PR("phongbi", at=[900, 690], s=0.7)], sfx=[("whoosh", 0.4)], mood="hoang"),  # 123
    Z("S12b", 1.6, "(Rèm ngắn, lòi cái đuôi tím)", set="rem_ngoai", cam="drift", nhac="len", am="gold", cast=dict(vang=P(1010), bo=P(-250)), cos=dict(vang="main", bo="work"), emo=dict(vang=WW, bo=H), go=dict(bo=P(410)), mv=1.1, props=[], sfx=[("creak", 0.0), ("boing", 0.9)]),  # 124
    C("S12b", "bo", "Bác ơi, con trả đủ rồi nè. Vợ con mà biết là hư hết.", 0.15, 0, props=[PR("phongbi", on="bo", dx=150, dy=200, s=1.2, h="R")], emo=dict(bo=H), mood="vui"),  # 125
    C("S12b", "vang", "Cổ... cổ hổng biết gì đâu. Cổ ở xa lắm!", 0.35, 5, [0.5, 0.3], emo=dict(vang=HW), go=dict(vang=P(1480)), mv=0.5, props=[PR("phongbi", at=[560, 674], s=0.7), PR("drop", on="vang", dx=160, dy=-120, s=1.6), tay("vang", 0, 300, w=170)], sfx=[("whoosh", 0.0)], mood="hoang"),  # 126
    C("S12b", "bo", "Bữa nay cổ trả cái bàn cổ thích nhất, mà còn xếp vớ cho con.", 0.4, -10, emo=dict(bo=HW, vang=N), props=[PR("phongbi", at=[560, 674], s=0.7), tay("bo", 0, 300, w=18)], mood="don"),  # 127
    Z("S12c", 1.8, "(Sau rèm, Mít bụm miệng)", set="rem_trong", cam="push", nhac="lang", am="gold", cast=dict(mit=[900, 470, 0.92]), cos=dict(mit="dress"), emo=dict(mit=WW), props=[tay("mit", 0, 100, w=24)], sfx=[("gasp", 0.1)]),  # 128
    C("S12d", "bo", "Hồi cưới con hổng có gì hết, vậy mà cổ gật đầu cái rụp.", 0.4, -12, [0.5], set="rem_ngoai", cam="push", cf=[420, 540], cz=1.3, nhac="lang", am="gold", cast=dict(vang=P(1180), bo=P(410)), cos=dict(vang="main", bo="work"), emo=dict(vang=HN, bo=HN), props=[PR("phongbi", at=[560, 674], s=0.7), PR("thread", on="bo", dx=-120, dy=230, s=0.95, h="L", hy=10)], mood="diu"),  # 129
    C("S12e", "bo", "Con nợ cổ cái gật đó tới giờ.", 0.5, -20, ngoai=True, set="rem_trong", cam="push", nhac="lang", am="gold", cast=dict(mit=[900, 470, 0.92]), cos=dict(mit="dress"), emo=dict(mit=("open", "worry")), props=[tay("mit", 0, 100, w=24)], mood="buon"),  # 130
    Z("S12e", 2.6, "(Nước mắt rơi lên cái đuôi)", emo=dict(mit=CR), props=[tay("mit", 0, 250, w=16), PR("drop", on="mit", dx=250, dy=230, s=1.8)], sfx=[("heart", 0.4), ("heart", 1.5)]),  # 131
    C("S12f", "bo", "Mà tiệm bác nuôi mèo tím hả?", 0.2, 0, set="rem_ngoai", cam="drift", nhac="vui", am="gold", cast=dict(vang=P(1060), bo=P(500)), cos=dict(vang="main", bo="work"), emo=dict(vang=WW, bo=HU), lean=dict(bo=8), props=[tay("bo", 220, 190, "R")], mood="nghi"),  # 132
    C("S12f", "vang", "Ờ! Mèo... mèo thần tài!", 0.35, 5, [0.55], emo=dict(vang=HW), props=[PR("drop", on="vang", dx=160, dy=-120, s=1.6), tay("vang", 256, -50, "R")], pop=["MEO!", 1500, 480], sfx=[("squeak", 1.2)], mood="hoang"),  # 133
    Z("S12f", 2.2, "(Bo chào cái đuôi, rồi kề tai bác Vàng nói nhỏ)", go=dict(bo=P(800), vang=P(1120)), mv=0.9, lean=dict(bo=12, vang=-8), emo=dict(bo=H, vang=WU), props=[tay("bo", 170, 90, "R")], sfx=[("step", 0.0), ("heart", 1.2)]),  # 134
    C("S12f", "vang", "Đưa vậy hả? Cổ mở ra chắc cổ giận chú ba ngày.", 0.35, 0, lean=dict(bo=0, vang=0), emo=dict(vang=WU, bo=HN), props=[tay("vang", 0, 290, w=40)], mood="nghi"),  # 135
    C("S12f", "bo", "Đúng ba ngày thì con về.", 0.7, 0, emo=dict(bo=H, vang=H), props=[tay("vang", 0, 290, w=40)], mood="vui"),  # 136

    # ===== 13. Bến xe, sáng thứ hai
    C("S13", "tu", "Ông Ba, báo gì mà lành dữ vậy?", 0.3, 0, set="ben_xe", cam="drift", nhac="nhe", am="traffic", tr="fade", card="SÁNG THỨ HAI", cast=dict(ba=P(270, S), tu=P(590, S), ti=P(890, S), mit=P(1190, S), bo=P(1480, S)), cos=dict(ba="main", tu="main", ti="main", mit="dress", bo="work"),
      emo=dict(ba=N, tu=HU, ti=H, mit=H, bo=HN), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.1, h="LR", w=150), PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50)], mood="nghi"),  # 137
    C("S13", "ba", "Báo mới. Tôi... chưa kịp đọc.", 0.3, -5, [0.4, 0.7], emo=dict(ba=("down", "up")), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.1, h="LR", w=150), PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50)], mood="don"),  # 138
    Z("S13b", 1.7, "(Bà Tư gấp tờ báo, đút vô túi áo chú)", set="ben_xe", cam="push", nhac="am", am="traffic", cast=dict(ba=[640, 430, 0.8], tu=[1200, 430, 0.8]), cos=dict(ba="main", tu="main"), emo=dict(ba=WU, tu=HF), go=dict(tu=[1040, 430, 0.8]), mv=0.4, props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), tay("tu", -372, 262, "L"), tay("ba", -110, 330, "L")], sfx=[("whoosh", 0.2), ("pop", 0.9)]),  # 139
    C("S13b", "tu", "Muốn ngó thì ngó đại đi. Đục lỗ chi cho tốn báo.", 0.5, 0, emo=dict(tu=("half", "up")), go=dict(tu=[1130, 430, 0.8]), mv=0.5, props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1)], mood="lanh"),  # 140
    Z("S13b", 2.4, "(Lần đầu không có tờ báo. Trong túi chú có cái hộp nhỏ xíu)", emo=dict(ba=("open", "up"), tu=HN), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), PR("hopnhan", on="ba", dx=-120, dy=310, s=1.2, h="L", hy=36)], sfx=[("heart", 0.3), ("heart", 1.3)]),  # 141
    C("S13b", "ba", "Bà Tư... tôi...", 0.1, -10, [0.8], emo=dict(ba=("open", "worry"), tu=WU), anim=dict(ba="shiver"), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1), PR("hopnhan", on="ba", dx=-120, dy=310, s=1.2, h="L", hy=36)], mood="don"),  # 142
    Z("S13b", 1.2, "(Xe bấm còi. Chú giấu tay ra sau)", emo=dict(ba=WW, tu=("half", "angry")), props=[PR("baogap", on="ba", dx=70, dy=262, s=1.1)], anim=dict(ba=""), go=dict(ba=[590, 430, 0.8]), mv=0.3, sfx=[("honk", 0.1)]),  # 143
    C("S13c", "ti", "Anh Bo ơi, chị Mít với cái nhẫ...", -0.12, 5, set="ben_xe", cam="drift", nhac="len", am="traffic", cast=dict(ba=P(270, S), tu=P(590, S), ti=P(890, S), mit=P(1190, S), bo=P(1480, S)), cos=dict(ba="main", tu="main", ti="main", mit="dress", bo="work"), emo=dict(ba=WW, tu=WW, ti=H, mit=WW, bo=HN),
      props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("rohang", on="mit", dx=-10, dy=330, s=0.9, h="R", hx=70, hy=-50), tay("ti", 200, 100, "R")], mood="vui"),  # 144
    Z("S13c", 1.6, "(Ba người cùng nhét bánh vô miệng Tí)", go=dict(mit=P(1130, S), tu=P(650, S), ba=P(400, S)), mv=0.25, emo=dict(ti=WU, mit=("happy", "angry"), tu=("half", "angry"), ba=("half", "angry"), bo=WU), anim=dict(ti="shiver"),
      props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95), tay("mit", -290, 130, "L"), tay("tu", 290, 130, "R")], pop=["ỤP!", 890, 300], sfx=[("pop", 0.1), ("pop", 0.3), ("pop", 0.5)]),  # 145
    C("S13c", "bo", "Nhẫ gì Tí?", 0.15, 0, anim=dict(ti=""), emo=dict(bo=HU), props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95)], mood="nghi"),  # 146
    C("S13c", "mit", "Nhẫn nhịn. Nó khen em nhẫn nhịn á.", 0.4, 0, [0.4], emo=dict(mit=HW, tu=HN, ba=HN), props=[PR("vali", on="bo", dx=215, dy=290, s=0.8, h="R", hy=-146), PR("bun", on="ti", dx=0, dy=60, s=0.95), PR("bun", on="ti", dx=-76, dy=118, s=0.95), PR("bun", on="ti", dx=76, dy=118, s=0.95), tay("mit", 0, 320, w=20)], mood="nung"),  # 147
    Z("S13d", 1.7, "(Một cái túi dán kín: ĐỪNG MỞ)", set="ben_xe", cam="push", nhac="am", am="traffic", cast=dict(mit=[700, 440, 0.8], bo=[1260, 440, 0.8]), cos=dict(mit="dress", bo="work"), emo=dict(mit=WU, bo=H), props=[PR("tui", on="bo", dx=-170, dy=270, s=1.25, h="L", hy=-126), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146)], sfx=[("sparkle", 0.3)]),  # 148
    C("S13d", "bo", "Nhớ anh cỡ nào cũng đừng mở nha. Chờ anh về.", 0.35, -5, [0.4], emo=dict(bo=HN, mit=N), props=[PR("tui", on="mit", dx=30, dy=290, s=1.25, h="LR", w=100, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146)], mood="diu"),  # 149
    C("S13d", "mit", "Chồng đưa cá cho mèo rồi dặn đừng ăn.", 0.4, 0, emo=dict(mit=("half", "up"), bo=H), lean=dict(mit=6), props=[PR("tui", on="mit", dx=30, dy=290, s=1.25, h="LR", w=100, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146)], mood="nung"),  # 150
    Z("S13d", 2.0, "(Mít siết lại sợi chỉ đỏ trên ngón chồng)", go=dict(mit=[790, 440, 0.8], bo=[1190, 440, 0.8]), mv=0.6, emo=dict(mit=("down", "up"), bo=HW), props=[PR("tui", on="mit", dx=-70, dy=310, s=1.25, h="L", hx=-60, hy=20), PR("vali", on="bo", dx=250, dy=290, s=0.8, h="R", hy=-146), PR("thread", on="bo", dx=-230, dy=220, s=1.2, h="L", hy=14), tay("mit", 215, 270, "R")], sfx=[("heart", 0.4), ("sparkle", 1.1)]),  # 151
    Z("S13e", 3.4, "(Xe lăn bánh. Cả xóm nhỏ dần ngoài cửa kính)", set="trong_xe", cam="drift", nhac="lang", am="car", cast=dict(bo=[400, 500, 0.82]), cos=dict(bo="work"), emo=dict(bo=HW), props=[tay("bo", 245, 30, "R")], sfx=[("honk", 0.0)]),  # 151

    # ===== 14. Nhà vắng, trưa thứ hai: cái túi nhẹ hều
    C("S14", "mit", "Em hứa rồi. Em hổng mở đâu.", 0.4, 0, [0.4], set="ngan_keo", cam="drift", nhac="nhe", am="hum", tr="fade", card="NHÀ · TRƯA THỨ HAI", cast=dict(mit=P(960)), cos=dict(mit="dress"), emo=dict(mit=("happy", "angry")), props=[PR("tui", on="mit", dx=250, dy=250, s=1.2, h="LR", w=50, hy=-60)], sfx=[("creak", 0.0)], mood="nung"),  # 152
    Z("S14b", 1.3, "(Ngăn kéo thứ ba. Khóa lòng. Phủi tay)", set="bedroom_day", cam="drift", nhac="len", am="hum", cast=dict(mit=P(960)), cos=dict(mit="dress"), emo=dict(mit=HN), props=[tay("mit", 0, 280, w=26)], go=dict(mit=P(640)), mv=1.2, sfx=[("hit", 0.0), ("step", 0.3)]),  # 153
    Z("S14b", 1.1, "(Ba bước. Đứng lại...)", emo=dict(mit=("half", "worry")), sfx=[("tick", 0.3)], props=[tay("mit", 0, 180, "R", hx=20)]),  # 153
    Z("S14c", 1.7, "(Lắc nhẹ. Hổng nghe tiếng gì)", set="bedroom_day", cam="push", nhac="len", am="hum", cast=dict(mit=[960, 545, 0.76]), cos=dict(mit="dress"), emo=dict(mit=HU), anim=dict(mit="shiver"), props=[PR("tui", on="mit", dx=0, dy=290, s=1.25, h="LR", w=104, hy=10)], sfx=[("whoosh", 0.2), ("whoosh", 0.8)]),  # 153
    Z("S14c", 1.9, "(Áp tai vô. Vẫn không)", emo=dict(mit=("wide", "none")), anim=dict(mit=""), lean=dict(mit=10), props=[PR("tui", on="mit", dx=330, dy=60, s=1.25, h="R", hx=-10, hy=104)], sfx=[("tick", 0.3), ("tick", 1.1)]),  # 154
    C("S14c", "mit", "Ủa... sao nhẹ hều vậy chồng?", 3.5, -8, [0.8], emo=dict(mit=("open", "worry")), lean=dict(mit=0), props=[PR("tui", on="mit", dx=0, dy=290, s=1.25, h="LR", w=104, hy=10)], mood="nghi", endq="TẬP SAU: TRONG TÚI CÓ GÌ MÀ NHẸ VẬY?"),  # 155
]
# tiếng bước chân cho các lần di chuyển chưa có tiếng
for _l in PHIM:
    if _l.get("go") and not _l.get("sfx"): _l["sfx"] = [("step", 0.1)]
# nhịp hài đi nhanh hơn một chút; nhịp lắng (am, lang) giữ nguyên
_n = None
for _l in PHIM:
    _n = _l.get("nhac", _n)
    if not _l.get("text") and _n in ("vui", "nhe", "len"): _l["dur"] = round(_l["dur"] * 0.88, 2)
