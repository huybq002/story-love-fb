"""PHIM DÀI tập 5 "Ba ngày không Bo". Kịch bản chữ: PHIM-DAI-NHA-RAI-CA-TAP-5.md. Bối cảnh: remotion/src/FilmSets5.tsx."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import *

GCV, GMO = PR("ricecv", at=[1090, 716], s=1.15), PR("gaomo", at=[1090, 716], s=1.15)
def tuiq(dy=290, dx=0, h="LR", s=1.25, **kw): return PR("tui", on="mit", dx=dx, dy=dy, s=s, h=h, w=104, hy=10, **kw)
def giu(on, dx=0, dy=290, w=24): return tay(on, dx, dy, w=w)
def dt(on, h="R"): return may(on, 196 if h == "R" else -196, 56, h)
MITB, NGOI = [790, 575, 0.66], [800, 363, 0.66]
CK = dict(bo="work")
VALI = PR("vali", at=[1230, 690], s=0.78)

PHIM = [
    # ===== 1. Bếp, trưa thứ hai: đừng mở, đâu có dặn đừng ngửi
    C("S1", "mit", "Chồng dặn đừng mở. Chứ chồng đâu có dặn đừng ngửi.", 0.3, 0, [0.4], set="kitchen2", cam="push", nhac="vui", am="hum", cast=dict(mit=MITB, ti=P(-260, S)), cos=dict(mit="dress", ti="main"), emo=dict(mit=("half", "up"), ti=UP),
      props=[GCV, tuiq(262)], hook="CHỒNG DẶN ĐỪNG MỞ!", mood="nung"),
    Z("S1", 2.0, None, emo=dict(mit=HN), props=[GCV, tuiq(226)], lean=dict(mit=8), sfx=[("whoosh", 0.3), ("tick", 1.4)]),
    C("S1", "mit", "Mà ngửi xong hổng coi thì kỳ lắm á.", 0.3, -8, emo=dict(mit=("half", "worry")), lean=dict(mit=-4), props=[GCV, tuiq(290)], mood="nghi"),
    Z("S1", 2.7, "(Nhịn được đúng một bữa trưa)", emo=dict(mit=("wide", "none")), anim=dict(mit="shiver"), lean=dict(mit=0), props=[GCV, tuiq(290, h="L", hx=-20), tay("mit", 60, 190, "R")], sfx=[("type", 0.3), ("type", 0.9), ("crush", 1.9)]),
    C("S1", "ti", "Chị mở rồi hả?", 0.05, 0, emo=dict(ti=WU, mit=WW), anim=dict(mit=""), go=dict(ti=P(330, S)), mv=0.6, props=[GCV, tuiq(290)], sfx=[("creak", 0.0)], mood="nghi"),
    C("S1", "mit", "Nó tự mở. Keo này dở.", 0.35, 0, [0.35], emo=dict(mit=HW, ti=HF), props=[GCV, tuiq(290)], mood="don"),
    Z("S1b", 1.4, None, set="kitchen2", cam="push", nhac="vui", am="hum", cast=dict(mit=MITB, ti=P(330, S)), cos=dict(mit="dress", ti="main"), emo=dict(mit=H, ti=WU), props=[GCV, PR("hopkin", on="mit", dx=0, dy=250, s=1.7, h="LR", w=86)], sfx=[("sparkle", 0.2)]),
    Z("S1c", 2.6, None, set="can_hop", cam="push", nhac="vui", am="hum", cast=dict(mit=P(-900)), cos=dict(mit="dress"), emo=dict(mit=N), sfx=[("creak", 0.2), ("wind", 1.1)]),
    C("S1d", "mit", "Hộp... hổng có gì?", 0.3, -6, [0.7], set="kitchen2", cam="push", nhac="vui", am="hum", cast=dict(mit=MITB, ti=P(330, S)), cos=dict(mit="dress", ti="main"), emo=dict(mit=WW, ti=UP), props=[GCV, PR("hopdo", on="mit", dx=0, dy=258, s=1.7, h="LR", w=86)], mood="buon"),
    C("S1d", "ti", "Chắc quà là cái hộp. Đựng vừa một hột cơm á chị.", 0.2, 0, emo=dict(ti=HN), props=[GCV, PR("hopdo", on="mit", dx=0, dy=258, s=1.7, h="LR", w=86)], mood="vui"),
    Z("S1d", 1.7, None, emo=dict(mit=A, ti=WW), props=[GCV, PR("hopkin", on="mit", dx=0, dy=258, s=1.7, h="LR", w=86)], go=dict(ti=P(-320, S)), mv=1.3, sfx=[("hit", 0.0), ("step", 0.4)]),
    C("S1e", "mit", "Vậy nhẫn của chồng, em cũng giấu luôn!", 0.25, 8, set="kitchen2", cam="push", nhac="vui", am="hum", cast=dict(mit=MITB), cos=dict(mit="dress"), emo=dict(mit=("half", "angry")), props=[GMO, PR("nhan5", on="mit", dx=230, dy=60, s=1.5, h="R", hy=44), PR("hopkin", at=[560, 800], s=0.95)], mood="gian"),
    Z("S1e", 1.9, None, lean=dict(mit=8), props=[GMO, PR("nhan5", at=[960, 610], to=[1086, 596], arc=-70, s=1.0), tay("mit", 440, 38, "R"), PR("hopkin", at=[560, 800], s=0.95)], sfx=[("pop", 0.6), ("slap", 1.1), ("slap", 1.45)]),
    C("S1e", "mit", "Ba ngày này em hổng nghe máy. Một cuộc cũng hổng.", 0.5, 4, [0.4], emo=dict(mit=("angry", "angry")), lean=dict(mit=0), props=[GCV, giu("mit", 0, 300), PR("hopkin", at=[560, 800], s=0.95)], mood="gian"),

    # ===== 2. Phòng ngủ: dẹp đồ của Bo, gặp đôi dép
    Z("S2", 2.2, None, set="bedroom_day", cam="drift", nhac="vui", am="hum", tr="wipe", card="BUỔI CHIỀU", cast=dict(mit=P(660)), cos=dict(mit="home"), emo=dict(mit=("half", "angry")), props=[PR("goi", on="mit", dx=170, dy=150, h="LR", w=80, s=0.9), PR("thung", at=[1050, 716], s=0.86, a=0)], sfx=[("hit", 0.9)]),
    Z("S2", 1.5, None, props=[PR("coc", on="mit", dx=230, dy=170, h="R", s=1.15), PR("thung", at=[1050, 716], s=0.86, a=1)], sfx=[("pop", 0.6)]),
    C("S2", "mit", "Dẹp hết. Khuất mắt cho đỡ giận.", 0.3, 0, [0.35], props=[PR("thung", at=[1050, 716], s=0.86, a=3), giu("mit", 0, 300)], emo=dict(mit=("half", "angry")), mood="gian"),
    Z("S2b", 2.0, None, set="bedroom_day", cam="push", nhac="vui", am="hum", cast=dict(mit=[760, 440, 0.8]), cos=dict(mit="home"), emo=dict(mit=UP), props=[PR("dep", on="mit", dx=0, dy=270, s=1.35, h="LR", w=136)], sfx=[("whoosh", 0.1)]),
    C("S2b", "mit", "Nói làm thêm mua dép... mà dép rách vầy nè.", 0.7, -12, [0.6], emo=dict(mit=("down", "worry")), props=[PR("dep", on="mit", dx=0, dy=270, s=1.35, h="LR", w=136)], mood="buon"),
    Z("S2c", 2.2, None, set="bedroom_day", cam="drift", nhac="vui", am="hum", cast=dict(mit=[560, 397, 0.58]), cos=dict(mit="home"), emo=dict(mit=("half", "worry")), props=[PR("goi", on="mit", dx=0, dy=270, h="LR", w=110, s=1.0), PR("thung", at=[1050, 716], s=0.86, a=0)], sfx=[("step", 0.2)]),
    C("S2c", "mit", "Cái gối vô tội. Tha cái gối.", 0.6, -4, [0.4], emo=dict(mit=("half", "up")), props=[PR("goi", at=[345, 548], s=0.72, rot=-4), tay("mit", -270, 250, "L"), PR("thung", at=[1050, 716], s=0.86, a=0)], mood="nung"),

    # ===== 3. Khung chia đôi: em cầm giùm điện thoại thôi
    Z("S3", 2.6, None, set="hai_khung", cam="still", nhac="nhe", am="night", tr="fade", card="TỐI THỨ HAI", cast=dict(bo=[330, 363, 0.66], mit=[1440, 363, 0.66]), cos=dict(bo="work", mit="pj"), emo=dict(bo=HN, mit=("half", "angry")), props=[dt("bo", "L"), PR("phone", at=[1660, 600], rot=80, s=0.62), giu("mit", 0, 270, 60)], sfx=[("ring", 0.1), ("ring", 1.4)]),
    C("S3", "bo", "Vợ ơi, anh tới nơi rồi nè. Vợ ăn cơm chưa?", 0.2, 0, emo=dict(bo=H, mit=WU), props=[dt("bo", "L"), dt("mit")], sfx=[("pop", 0.0)], mood="diu"),
    Z("S3", 1.8, None, emo=dict(mit=("half", "angry"), bo=WU), anim=dict(mit="nod"), props=[dt("bo", "L"), dt("mit")], sfx=[("wind", 0.2)]),
    C("S3", "bo", "Ủa, sao nghe như có con bò thở vậy ta?", 0.3, 0, emo=dict(bo=("half", "up")), anim=dict(mit=""), props=[dt("bo", "L"), dt("mit")], mood="nghi"),
    C("S3", "mit", "Em hổng có nghe máy. Em cầm giùm điện thoại thôi.", 0.35, 0, [0.35], emo=dict(mit=("half", "angry"), bo=H), props=[dt("bo", "L"), dt("mit")], mood="nung"),
    C("S3", "bo", "Vậy nhờ người cầm giùm nhắn với vợ tôi, tôi nhớ vợ tôi.", 0.4, -6, emo=dict(bo=HW), props=[dt("bo", "L"), dt("mit")], mood="diu"),
    Z("S3", 2.2, None, emo=dict(mit=H), props=[dt("bo", "L"), dt("mit"), tay("mit", -30, 100, "L"), PR("heart", on="mit", dx=-190, dy=-60, s=1.4)], sfx=[("heart", 0.3), ("heart", 1.2)]),
    C("S3", "mit", "Để coi vợ anh có rảnh hông đã.", 0.3, 0, emo=dict(mit=("half", "up")), props=[dt("bo", "L"), dt("mit")], mood="nung"),
    C("S3", "bo", "Vợ mở cái túi rồi phải hông?", 0.02, 0, emo=dict(bo=HU), props=[dt("bo", "L"), dt("mit")], mood="nghi"),
    C("S3", "mit", "Hổng có! Cái hộp... cái túi còn nguyên!", 0.15, 10, [0.15, 0.45], emo=dict(mit=WW, bo=WU), props=[dt("bo", "L"), dt("mit"), PR("drop", on="mit", dx=160, dy=-120, s=1.5)], mood="hoang"),
    Z("S3", 1.8, None, emo=dict(mit=CR, bo=H), lean=dict(mit=8), props=[dt("bo", "L"), PR("goi", on="mit", dx=0, dy=60, s=1.35, h="LR", w=130), PR("phone", at=[1680, 604], rot=80, s=0.62)], sfx=[("beep", 0.0), ("hit", 0.5)]),

    # ===== 4. Phòng trọ: ba đôi vớ
    C("S4", "bo", "Mới bữa đầu. Trúng phóc.", 0.4, -4, [0.4], set="nha_tro", cam="drift", nhac="nhe", am="night", cast=dict(bo=NGOI), cos=CK, emo=dict(bo=HU), props=[VALI, PR("phone", on="bo", dx=30, dy=240, s=0.8, h="LR", w=40)], mood="vui"),
    Z("S4", 2.2, None, emo=dict(bo=WU), props=[VALI, PR("vo", on="bo", dx=-20, dy=200, s=1.7, h="LR", w=80), PR("thugap", at=[790, 520], to=[960, 610], spin=40, s=0.9)], sfx=[("whoosh", 0.1), ("pop", 1.3)]),
    C("S4b", "mit", "Ngày một. Em hổng nhớ đâu. Chồng ăn cơm chưa?", 0.5, -10, [0.45, 0.45], ngoai=True, set="giay1", cam="push", nhac="nhe", am="night", cast=dict(bo=P(-900)), cos=CK, emo=dict(bo=N), mood="nung"),
    C("S4c", "bo", "Ăn rồi. Mà ăn một mình nó hổng no.", 0.6, -14, [0.5], set="nha_tro", cam="push", nhac="nhe", am="night", cast=dict(bo=NGOI), cos=CK, emo=dict(bo=("down", "worry")), props=[VALI, PR("thugap", on="bo", dx=0, dy=240, s=1.5, h="LR", w=74)], mood="buon"),
    Z("S4c", 2.4, None, emo=dict(bo=WU), props=[VALI, PR("vo3", on="bo", dx=0, dy=200, s=1.45, h="LR", w=134, hy=66)], sfx=[("tick", 0.8), ("tick", 1.6)]),
    C("S4c", "bo", "Vợ chồng mình đúng là nồi nào úp vung nấy.", 0.6, 0, emo=dict(bo=HN), props=[VALI, PR("vo3", on="bo", dx=0, dy=240, s=1.45, h="LR", w=134, hy=66)], mood="vui"),

    # ===== 5. Chốt bảo vệ, khuya: tập nói với cây chổi, quên tắt loa
    Z("S5", 2.3, None, set="chot_dem", cam="push", cf=[1300, 480], cz=1.5, cz0=1.38, nhac="len", am="night", tr="fade", card="KHUYA THỨ HAI", cast=dict(ba=P(1010)), cos=dict(ba="main"), emo=dict(ba=UP), props=[PR("choi", at=[1240, 500], rot=180, s=1.55), PR("non", at=[1240, 262], s=1.0), tay("ba", 392, 160, "R", hx=0), tay("ba", -10, 190, "L")], sfx=[("pop", 0.5)]),
    C("S5", "ba", "Bà Tư... tôi thương...", 0.15, -10, [0.7], phone=False, emo=dict(ba=("down", "worry")), props=[PR("choi", at=[1240, 500], rot=180, s=1.55), PR("non", at=[1240, 262], s=1.0), tay("ba", 392, 160, "R", hx=0)], mood="don"),
    Z("S5b", 2.5, "(Quên tắt loa)", set="chot_dem", cam="still", nhac="len", am="night", cast=dict(ba=P(1010)), cos=dict(ba="main"), emo=dict(ba=WW), anim=dict(ba="shiver"), props=[PR("choi", at=[1240, 500], rot=180, s=1.55), PR("non", at=[1240, 262], s=1.0), tay("ba", 392, 160, "R", hx=0)], pop=["ƯƠNG!", 480, 420], sfx=[("freeze", 0.1)]),
    C("S5b", "ba", "Tôi thương... bà con lắm! Nhớ khóa cửa nha!", 0.3, 8, [0.6, 0.2], phone=True, emo=dict(ba=("wide", "worry")), anim=dict(ba=""), go=dict(ba=P(690)), mv=0.35, props=[PR("choi", at=[1240, 640], to=[1300, 806], rot=84, s=1.55), PR("non", at=[1420, 520], to=[1560, 800], s=1.0), PR("mic", on="ba", dx=-70, dy=150, s=1.2, h="L", hy=60), PR("drop", on="ba", dx=170, dy=-60, s=1.5)], mood="hoang"),
    Z("S5c", 2.2, None, set="chot_dem_tat", cam="push", nhac="len", am="night", cast=dict(ba=[1010, 590, 0.55]), cos=dict(ba="main"), emo=dict(ba=D), lean=dict(ba=12), props=[PR("choi", on="ba", dx=300, dy=90, rot=180, s=2.0, h="LR", w=20, hy=150), PR("non", on="ba", dx=300, dy=-240, s=1.5)], sfx=[("beep", 0.1), ("hit", 0.8)]),

    # ===== 6. Buồng Bà Tư: chờ nốt nửa câu
    Z("S6", 2.4, None, set="buong_dem", cam="push", nhac="len", am="night", cast=dict(tu=[620, 440, 0.62]), cos=dict(tu="main"), emo=dict(tu=("open", "none")), props=[PR("bao2", on="tu", dx=0, dy=6, a=1, s=1.36, h="LR", w=180, hy=60)], sfx=[("whoosh", 0.1), ("tick", 1.4)]),
    C("S6", "tu", "Thương gì nói cho hết câu coi.", 0.35, 0, emo=dict(tu=("half", "up")), props=[PR("bao2", on="tu", dx=0, dy=270, s=1.2, h="LR", w=164)], mood="nghi"),
    Z("S6b", 3.0, None, set="buong_mo", cam="drift", nhac="len", am="night", cast=dict(tu=P(1390)), cos=dict(tu="main"), emo=dict(tu=HU), lean=dict(tu=-14), props=[tay("tu", -200, 20, "L"), PR("bao2", at=[700, 560], to=[420, 380], spin=-60, s=0.66), PR("bao2", at=[900, 570], to=[760, 330], spin=50, s=0.6)], sfx=[("creak", 0.0), ("wind", 0.4), ("wind", 1.9)]),
    C("S6b", "tu", "Hắt xì!", 0.7, 5, emo=dict(tu=CR), lean=dict(tu=10), anim=dict(tu="shiver"), props=[tay("tu", 30, 120, "R")], mood="hoang"),

    # ===== 7. Tiệm đóng cửa, sáng thứ ba
    C("S7", "ti", "Chị ơi, bà Tư đóng cửa! Hồi nào giờ bà có đóng bữa nào đâu!", 0.2, 5, set="tiem_dong", cam="drift", nhac="vui", am="traffic", tr="wipe", card="SÁNG THỨ BA", cast=dict(ti=P(600, S), mit=P(300), ba=P(2250)), cos=dict(ti="main", mit="home", ba="main"), emo=dict(ti=WW, mit=WW, ba=W), go=dict(mit=P(960)), mv=1.3, props=[tay("ti", 210, 90, "R")], mood="hoang"),
    C("S7", "mit", "Bà ơi, bà có sao hông?", 0.25, 0, emo=dict(mit=W), props=[tay("mit", 300, 60, "R")], sfx=[("knock", 0.0)], mood="don"),
    C("S7", "tu", "Bà trúng gió xíu. Đừng vô, bữa nay bà xấu lắm.", 0.3, -15, [0.4], ngoai=True, emo=dict(mit=WU, ti=WU), props=[giu("mit", 0, 280)], mood="don"),
    C("S7", "mit", "Con xấu hoài mà con vẫn mở cửa đó bà.", 0.4, 0, emo=dict(mit=("half", "up"), ti=H), props=[giu("mit", 0, 280)], mood="nung"),
    Z("S7b", 2.4, None, set="tiem_dong", cam="drift", nhac="vui", am="traffic", cast=dict(ti=P(600, S), mit=P(960), ba=P(2250)), cos=dict(ti="main", mit="home", ba="main"), emo=dict(ti=WU, mit=WU, ba=W), go=dict(ba=P(1560)), mv=1.4, props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], sfx=[("step", 0.1), ("step", 0.8)]),
    C("S7b", "ba", "Bả... ho nhiều hông?", 0.25, -10, [0.6], emo=dict(ba=("down", "worry")), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="don"),
    C("S7b", "ti", "Dạ nhiều. Con đếm tới hai chục thì con đói.", 0.3, 0, [0.35], emo=dict(ti=HF), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140), giu("ti", 0, 320, 60)], mood="vui"),
    C("S7b", "ba", "Cô Mít, nấu cháo thì bỏ gạo trước hay bỏ nước trước?", 0.3, 0, emo=dict(ba=W, mit=WU), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="nghi"),
    C("S7b", "mit", "Trời, chú chưa nấu cháo bao giờ hả?", 0.2, 0, emo=dict(mit=WW), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="hoang"),
    C("S7b", "ba", "Tôi nấu nước sôi thì giỏi.", 0.5, 0, emo=dict(ba=HW, mit=HF, ti=HF), props=[PR("baolanh", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="don"),

    # ===== 8. Bếp: gạo bị đòn
    Z("S8", 2.2, None, set="kitchen2", cam="drift", nhac="vui", am="hum", cast=dict(mit=[830, 556, 0.6], ba=P(1590), ti=P(420, S)), cos=dict(mit="home", ba="main", ti="main"), emo=dict(mit=("half", "angry"), ba=WU, ti=WU), anim=dict(mit="nod"), props=[GMO, PR("bichgao", on="ba", dx=-240, dy=270, s=1.35, h="LR", w=84, hy=-90), PR("va", on="mit", dx=370, dy=40, s=1.15, h="R", hx=-40, hy=20)], sfx=[("wash", 0.1), ("wash", 1.1)]),
    C("S8", "mit", "Chú lấy hết đi chú! Nhà con có ai ăn đâu!", 0.25, 8, [0.2], anim=dict(mit=""), emo=dict(mit=A), props=[GMO, PR("bichgao", on="ba", dx=-240, dy=270, a=1, s=1.35, h="LR", w=84, hy=-90), PR("va", on="mit", dx=370, dy=0, s=1.15, h="R", hx=-40, hy=20)], mood="gian"),
    C("S8", "ti", "Chị giận anh Bo mà gạo bị đòn.", 0.3, -6, emo=dict(ti=HF, ba=("half", "up")), props=[GMO, PR("bichgao", on="ba", dx=-240, dy=270, a=1, s=1.35, h="LR", w=84, hy=-90), PR("va", on="mit", dx=370, dy=0, s=1.15, h="R", hx=-40, hy=20)], mood="nghi"),
    Z("S8b", 2.6, None, set="va_gao", cam="still", nhac="vui", am="hum", cast=dict(mit=P(-900)), cos=dict(mit="home"), emo=dict(mit=N), sfx=[("sparkle", 0.2), ("ding", 1.6)]),

    # ===== 9. Chốt: cháo leng keng
    Z("S9", 2.2, None, set="chot_chao", cam="push", nhac="vui", am="hum", cast=dict(ba=[1000, 390, 0.6], ti=P(1560, S)), cos=dict(ba="main", ti="main"), emo=dict(ba=UP, ti=H), props=[PR("kinhmo", on="ba", dx=0, dy=0), PR("va", on="ba", dx=90, dy=200, rot=-30, s=1.1, h="R", hx=70, hy=-70)], sfx=[("water", 0.1), ("dish", 1.2)]),
    C("S9", "ti", "Chú vo gạo chưa vậy?", 0.2, 0, emo=dict(ti=("half", "up")), props=[PR("kinhmo", on="ba", dx=0, dy=0), PR("va", on="ba", dx=90, dy=200, rot=-30, s=1.1, h="R", hx=70, hy=-70)], mood="nghi"),
    C("S9", "ba", "Rồi. Kính mờ, tôi vo theo trí nhớ.", 0.35, 0, [0.4], props=[PR("kinhmo", on="ba", dx=0, dy=0), PR("va", on="ba", dx=90, dy=200, rot=-30, s=1.1, h="R", hx=70, hy=-70)]),
    C("S9", "ti", "Cháo chú kêu leng keng kìa.", 0.25, 0, go=dict(ti=[1350, 520, 0.52]), mv=0.5, lean=dict(ti=-14), emo=dict(ti=WU), props=[PR("kinhmo", on="ba", dx=0, dy=0), PR("va", on="ba", dx=50, dy=200, rot=-30, s=1.1, h="R", hx=70, hy=-70)], pop=["KENG!", 1500, 250], sfx=[("dish", 0.2), ("dish", 0.8)], mood="nghi"),
    C("S9", "ba", "Cái vá đó. Con đói nên con nghe bậy.", 0.5, 0, [0.35], emo=dict(ti=HF), lean=dict(ti=0), props=[PR("kinhmo", on="ba", dx=0, dy=0), PR("va", on="ba", dx=90, dy=200, rot=-30, s=1.1, h="R", hx=70, hy=-70)]),

    # ===== 10. Trước tiệm Cô Năm
    C("S10", "ha", "Khách này khó lắm. Ký xong cậu mới được về, cậu Bo.", 0.2, 0, [0.4], set="nam_ngoai", cam="drift", nhac="nhe", am="traffic", tr="fade", card="TRƯA THỨ BA", cast=dict(bo=P(560)), cos=CK, emo=dict(bo=WW), props=[dt("bo")], scr="mat", scrn="Sếp Hà", scrw="ha", phone=True),
    C("S10", "bo", "Dạ. Em sẽ nói về công ty thiệt hay.", 0.3, 0, [0.3], emo=dict(bo=HW), anim=dict(bo="shiver"), props=[dt("bo"), PR("drop", on="bo", dx=-170, dy=-110, s=1.5)], mood="don"),
    Z("S10", 2.1, None, anim=dict(bo=""), emo=dict(bo=("down", "up")), props=[PR("vo", on="bo", dx=-10, dy=235, s=1.7, h="LR", w=80), PR("thugap", on="bo", dx=150, dy=190, s=1.2)], sfx=[("whoosh", 0.2), ("pop", 1.0)]),
    C("S10b", "mit", "Ngày hai. Nhớ có xíu xiu thôi. Đừng nói ai nghe.", 0.5, -12, [0.45, 0.4], ngoai=True, set="giay2", cam="push", nhac="nhe", am="traffic", cast=dict(bo=P(-900)), cos=CK, emo=dict(bo=N), mood="nung"),
    Z("S10c", 2.0, None, set="nam_ngoai", cam="push", nhac="nhe", am="traffic", cast=dict(bo=P(620)), cos=CK, emo=dict(bo=H), props=[PR("thugap", on="bo", dx=-56, dy=236, s=0.9), tay("bo", -56, 262, "R", hx=20)], go=dict(bo=P(1560)), mv=1.9, sfx=[("heart", 0.1), ("step", 0.8), ("bell", 1.6)]),

    # ===== 11. Trong tiệm: khoe vợ nửa tiếng
    C("S11", "nam", "Hợp đồng mai tính. Coi cái hộp bánh tôi mới đặt vẽ nè, dễ thương hông?", 0.3, 0, set="nam_trong", cam="drift", nhac="nhe", am="tea", cast=dict(bo=[760, 420, 0.6], nam=[1220, 420, 0.6]), cos=dict(bo="work", nam="main"), emo=dict(nam=H, bo=W), props=[PR("hop", at=[990, 604], a=2, s=0.74), PR("hopdong", at=[700, 646], s=0.75), tay("nam", -200, 240, "L")], mood="vui"),
    Z("S11b", 2.0, None, set="ap_tay", cam="push", nhac="nhe", am="tea", cast=dict(bo=P(-900)), cos=CK, emo=dict(bo=N), sfx=[("whoosh", 0.1), ("ding", 0.8)]),
    C("S11c", "bo", "Nửa này là tay con!", 0.1, 14, set="nam_trong", cam="push", nhac="nhe", am="tea", cast=dict(bo=[800, 420, 0.6], nam=[1220, 420, 0.6]), cos=dict(bo="work", nam="main"), emo=dict(nam=WU, bo=WU), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), tay("bo", 280, 300, "R")], sfx=[("gasp", 0.0)], mood="vui"),
    C("S11c", "nam", "Cậu nói cái gì?", 0.2, 0, emo=dict(nam=("half", "up")), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), tay("bo", 280, 300, "R")], mood="nghi"),
    C("S11c", "bo", "Nửa kia tay vợ con. Nhỏ xíu vậy đó, mà nhéo đau lắm cô.", 0.25, 0, [0.4], emo=dict(bo=H), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), tay("bo", 220, 60, "R"), tay("bo", -120, 200, "L")], mood="vui"),
    C("S11c", "bo", "Vợ con vẽ giỏi, kho cá giỏi, giận cũng giỏi nữa.", 0.3, 4, emo=dict(bo=HN, nam=HN), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), tay("bo", 230, 20, "R"), tay("bo", -230, 20, "L")], mood="vui"),
    Z("S11c", 2.3, "(Nửa tiếng sau)", emo=dict(bo=H, nam=("half", "none")), anim=dict(bo="nod"), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), PR("heart", on="bo", dx=-200, dy=-90, s=1.4), PR("heart", on="bo", dx=210, dy=-40, s=1.7), tay("nam", -30, 170, "L")], sfx=[("tick", 0.2), ("tick", 0.8), ("tick", 1.4)]),
    C("S11d", "nam", "Cậu khoe vợ nửa tiếng, chưa khoe công ty câu nào.", 0.25, 0, set="nam_trong", cam="push", nhac="nhe", am="tea", cast=dict(bo=[800, 420, 0.6], nam=[1220, 420, 0.6]), cos=dict(bo="work", nam="main"), emo=dict(nam=HU, bo=H), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75)], mood="nghi"),
    C("S11d", "bo", "Chết. Dạ... công ty con cũng được lắm cô.", 0.35, 0, [0.4, 0.6], emo=dict(bo=WW), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[680, 646], s=0.75), PR("drop", on="bo", dx=165, dy=-110, s=1.5)], mood="hoang"),
    C("S11d", "nam", "Người thương vợ vậy chắc hổng gạt ai. Đưa viết đây, tôi ký.", 0.3, 0, [0.4], emo=dict(nam=H, bo=WU), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[1230, 646], s=0.9), PR("but", on="nam", dx=60, dy=300, s=1.3, h="R", hx=-10, hy=-20)], sfx=[("stamp", 2.6)], mood="diu"),
    C("S11d", "bo", "Ký bữa nay luôn hả cô? Vậy là mai con được về rồi!", 0.5, 12, [0.25], emo=dict(bo=H), anim=dict(bo="nod"), props=[PR("hop", at=[1000, 604], a=2, s=0.74), PR("hopdong", at=[1230, 646], s=0.9), tay("bo", 200, -40, "R"), tay("bo", -200, -40, "L")], sfx=[("cheer", 1.4)], mood="vui"),

    # ===== 12. Buồng Bà Tư: chồng báo dưới gầm giường
    C("S12", "tu", "Ai cho ông vô?", 0.25, 0, set="buong_ngay", cam="drift", nhac="am", am="hum", tr="fade", cast=dict(tu=[640, 440, 0.62], ba=P(2250)), cos=dict(tu="main", ba="main"), emo=dict(tu=A, ba=W), go=dict(ba=P(1620)), mv=1.0, props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", on="ba", dx=0, dy=270, s=1.35, h="LR", w=104)], mood="lanh"),
    C("S12", "ba", "Tôi có gõ cửa. Gõ nhỏ.", 0.25, -8, [0.4], emo=dict(ba=("down", "worry")), props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", on="ba", dx=0, dy=270, s=1.35, h="LR", w=104)], mood="don"),
    C("S12", "tu", "Quay mặt đi. Tôi chưa chải đầu.", 0.3, 0, [0.35], emo=dict(ba=WU), props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", on="ba", dx=0, dy=270, s=1.35, h="LR", w=104)], mood="lanh"),
    Z("S12b", 2.6, None, set="buong_ngay", cam="drift", nhac="am", am="hum", cast=dict(tu=[640, 440, 0.62], ba=P(1690)), cos=dict(tu="main", ba="main"), emo=dict(tu=A, ba=W), go=dict(ba=P(1400)), mv=2.1, props=[PR("trum", on="tu", dx=0, dy=0), PR("lungba", on="ba", dx=0, dy=0), PR("tochao", on="ba", dx=0, dy=270, s=1.35, sau=1)], sfx=[("step", 0.2), ("step", 0.8), ("step", 1.4), ("step", 1.9)]),
    C("S12c", "tu", "Lạnh quá. Dưới gầm còn cái mền, ông lấy giùm.", 0.25, -8, [0.35], set="buong_ngay", cam="drift", nhac="am", am="hum", cast=dict(tu=[640, 440, 0.62], ba=P(1330)), cos=dict(tu="main", ba="main"), emo=dict(tu=W, ba=UP), props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", at=[1700, 604], s=0.85)], mood="nung"),
    Z("S12c", 2.4, None, emo=dict(ba=WW), lean=dict(ba=-12), go=dict(ba=P(1300)), mv=0.4, props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", at=[1700, 604], s=0.85), PR("baodo", at=[720, 790], to=[720, 836], s=0.8), tay("ba", -190, 330, "L")], sfx=[("whoosh", 0.3), ("hit", 0.9)]),
    C("S12c", "ba", "Báo này... báo của tôi mà.", 0.1, -6, [0.7], lean=dict(ba=0), emo=dict(ba=WU), props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", at=[1700, 604], s=0.85), PR("baodo", at=[720, 836], s=0.8), PR("bao2", on="ba", dx=0, dy=270, s=1.1, h="LR", w=150)], mood="nghi"),
    C("S12c", "tu", "Tôi mua gói hành!", 0.25, 14, props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", at=[1700, 604], s=0.85), PR("baodo", at=[720, 836], s=0.8), PR("bao2", on="ba", dx=0, dy=270, s=1.1, h="LR", w=150)], sfx=[("squeak", 0.0)], mood="hoang"),
    C("S12c", "ba", "Gói hành mà bà xếp theo ngày?", 0.4, -6, emo=dict(ba=("half", "up")), props=[PR("trum", on="tu", dx=0, dy=0), PR("tochao", at=[1700, 604], s=0.85), PR("baodo", at=[720, 836], s=0.8), PR("bao2", on="ba", dx=0, dy=270, s=1.1, h="LR", w=150)], mood="nghi"),
    Z("S12d", 2.3, None, set="buong_ngay", cam="push", nhac="am", am="hum", cast=dict(tu=[640, 440, 0.62], ba=P(1310)), cos=dict(tu="main", ba="main"), emo=dict(tu=("open", "worry"), ba=("open", "up")), props=[PR("trumha", on="tu", dx=0, dy=0), PR("bao2", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], sfx=[("creak", 0.4)]),
    C("S12d", "tu", "Tôi ngồi coi mấy đêm. Coi có bữa nào nó hổng thủng.", 0.5, -14, [0.5], emo=dict(tu=("down", "worry")), props=[PR("trumha", on="tu", dx=0, dy=0), PR("bao2", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="buon"),
    C("S12d", "ba", "Rồi... có hông?", 0.5, -14, [0.6], emo=dict(ba=W, tu=("open", "worry")), props=[PR("trumha", on="tu", dx=0, dy=0), PR("bao2", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="don"),
    C("S12d", "tu", "Hổng có. Mấy chục năm, hổng sót bữa nào.", 1.0, -14, [0.7, 0.3], emo=dict(tu=HW, ba=("open", "worry")), props=[PR("trumha", on="tu", dx=0, dy=0), PR("bao2", on="ba", dx=0, dy=290, s=1.0, h="LR", w=140)], mood="diu"),
    Z("S12d", 3.6, None, emo=dict(tu=HN, ba=("down", "up")), go=dict(ba=P(1250)), mv=0.9, props=[PR("trumha", on="tu", dx=0, dy=0), tay("ba", -330, 210, "L"), PR("heart", on="tu", dx=300, dy=-120, s=1.4)], sfx=[("heart", 1.0), ("heart", 2.2)]),

    # ===== 13. Cháo có vàng
    C("S13", "ba", "Há miệng. Cháo tôi nấu, hên xui.", 0.2, 0, [0.35], set="buong_ngay", cam="drift", nhac="len", am="hum", cast=dict(tu=[780, 440, 0.62], ba=P(1290)), cos=dict(tu="main", ba="main"), emo=dict(tu=UP, ba=HW), props=[PR("tochao", at=[1700, 604], s=0.85), PR("muong", on="ba", dx=-250, dy=140, s=1.3, h="L", hx=120, hy=-30)], mood="diu"),
    C("S13", "ba", "Mà sao bà trúng gió vậy?", 0.25, 0, emo=dict(ba=W, tu=HF), props=[PR("tochao", at=[1700, 604], s=0.85), PR("muong", on="ba", dx=-250, dy=140, s=1.3, h="L", hx=120, hy=-30)], mood="nghi"),
    C("S13", "tu", "Mở cửa sổ chờ. Cái loa hồi hôm nó nói có nửa câu.", 0.3, 0, [0.45], emo=dict(tu=("half", "up"), ba=WW), props=[PR("tochao", at=[1700, 604], s=0.85), PR("muong", on="ba", dx=-250, dy=140, s=1.3, h="L", hx=120, hy=-30)], mood="lanh"),
    Z("S13", 1.9, None, anim=dict(ba="shiver"), emo=dict(tu=HN), go=dict(tu=[880, 440, 0.62]), mv=0.7, props=[PR("tochao", at=[1700, 604], s=0.85), PR("muong", on="ba", dx=-600, dy=-100, s=1.3, h="L", hx=120, hy=-30)], sfx=[("dish", 0.3)]),
    Z("S13", 1.3, None, anim=dict(ba=""), emo=dict(tu=CR, ba=WW), go=dict(tu=[780, 440, 0.62]), mv=0.25, props=[PR("tochao", at=[1700, 604], s=0.85), tay("tu", -170, 90, "L"), PR("muong", on="ba", dx=-250, dy=140, s=1.3, h="L", hx=120, hy=-30)], pop=["CẠCH!", 1230, 250], sfx=[("bonk", 0.05)]),
    C("S13", "tu", "Ui da, cái răng tôi!", 0.25, 10, props=[PR("tochao", at=[1700, 604], s=0.85), tay("tu", -170, 90, "L"), PR("muong", on="ba", dx=-250, dy=140, s=1.3, h="L", hx=120, hy=-30)], mood="hoang"),
    Z("S13b", 2.2, None, set="nhan_tu", cam="push", nhac="len", am="hum", cast=dict(tu=P(-900)), cos=dict(tu="main"), emo=dict(tu=N), sfx=[("sparkle", 0.2)]),
    C("S13c", "tu", "Ông Ba. Ông... bỏ cái này vô cháo hả?", 0.1, -10, [0.5, 0.6], set="buong_ngay", cam="push", nhac="len", am="hum", cast=dict(tu=[780, 440, 0.62], ba=P(1290)), cos=dict(tu="main", ba="main"), emo=dict(tu=WU, ba=WW), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44)], mood="nung"),
    C("S13c", "ba", "Hổng phải! Cái đó hổng phải của tôi! Của tôi nhỏ hơn!", 0.05, 14, [0.12, 0.12], emo=dict(ba=WW), anim=dict(ba="shiver"), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44), tay("ba", 0, 130, w=90)], mood="hoang"),
    Z("S13c", 2.6, "(Lỡ miệng rồi)", emo=dict(ba=("wide", "worry"), tu=("wide", "up")), anim=dict(ba=""), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44), tay("ba", 60, 360, w=20)], sfx=[("freeze", 0.1), ("tick", 1.6)]),
    C("S13c", "tu", "Của ông... nhỏ hơn?", 0.15, -8, [0.7], emo=dict(tu=("half", "up")), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44), tay("ba", 60, 360, w=20)], mood="nghi"),
    C("S13c", "ba", "Tôi... tôi quên tắt bếp!", 0.05, 10, [0.6], emo=dict(ba=WW), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44), tay("ba", 60, 360, w=20), PR("drop", on="ba", dx=170, dy=-60, s=1.5)], mood="hoang"),
    Z("S13c", 0.9, None, go=dict(ba=P(2300)), mv=0.7, props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44)], sfx=[("whoosh", 0.0), ("step", 0.2), ("step", 0.5)]),
    Z("S13c", 1.0, None, go=dict(ba=P(1650)), mv=0.4, emo=dict(ba=HW), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44)], anim=dict(ba="nod"), sfx=[("step", 0.0), ("pop", 0.5)]),
    C("S13c", "tu", "Nhẫn thì tôi biết rồi nghen! Còn câu kia đâu?", 0.4, 14, [0.35], go=dict(ba=P(2300)), mv=0.6, anim=dict(ba=""), emo=dict(tu=HU), props=[PR("nhan5", on="tu", dx=210, dy=110, s=1.5, h="R", hy=44), tay("tu", -170, 40, "L")], mood="nghi"),
    Z("S13d", 2.0, None, set="buong_ngay", cam="push", nhac="len", am="hum", cast=dict(tu=[780, 440, 0.62]), cos=dict(tu="main"), emo=dict(tu=HN), props=[PR("nhan5", on="tu", dx=150, dy=70, s=1.5, h="R", hy=4), PR("nhan5", on="tu", dx=150, dy=70, s=1.5)], sfx=[("sparkle", 0.4)]),
    C("S13d", "tu", "Nhẫn gì bự dữ. Mà cháo này... gạo nhà con Mít.", 0.6, -8, [0.5, 0.6], emo=dict(tu=("half", "up")), props=[PR("nhan5", on="tu", dx=170, dy=90, s=1.5, h="R", hy=44)], mood="nghi"),

    # ===== 14. Chốt: nồi khét, chiếc nhẫn nhỏ
    Z("S14", 1.9, None, set="chot_khet", cam="drift", nhac="nhe", am="hum", cast=dict(ba=[2250, 390, 0.6]), cos=dict(ba="main"), emo=dict(ba=WW), go=dict(ba=[1330, 390, 0.6]), mv=1.0, props=[tay("ba", -150, 60, "L")], sfx=[("step", 0.1), ("step", 0.6), ("sizzle", 0.6)]),
    C("S14", "ba", "Ủa... quên tắt bếp thiệt.", 0.4, 0, [0.7], emo=dict(ba=("half", "worry")), props=[tay("ba", -180, 220, "L")], mood="don"),
    Z("S14b", 1.9, None, set="chot_nguoi", cam="push", nhac="nhe", am="hum", cast=dict(ba=[1330, 400, 0.6]), cos=dict(ba="main"), emo=dict(ba=("down", "up")), props=[PR("hopnhan", on="ba", dx=0, dy=260, s=1.7, h="LR", w=84)], sfx=[("creak", 0.5)]),
    C("S14c", "ba", "Nhỏ thiệt. Mấy chục năm báo mà mua được có bây nhiêu.", 0.6, -14, [0.6], ngoai=True, set="nhan_ba", cam="push", nhac="nhe", am="hum", cast=dict(ba=P(-900)), cos=dict(ba="main"), emo=dict(ba=N), mood="buon"),
    Z("S14d", 2.6, None, set="chot_nguoi", cam="push", nhac="nhe", am="hum", cast=dict(ba=[1330, 400, 0.6]), cos=dict(ba="main"), emo=dict(ba=HW), anim=dict(ba="nod"), props=[PR("nhan5", on="ba", dx=-20, dy=230, a=1, s=1.1, h="L", hy=36), PR("khan", on="ba", dx=50, dy=240, s=0.9, h="R", hx=20, hy=20)], sfx=[("wash", 0.4)]),

    # ===== 15. Cô Năm gọi khen
    C("S15", "nam", "Cô Mít hả? Bữa nay có cậu kia khoe cô với tôi nửa tiếng.", 0.2, 0, [0.3], set="ban_mit", cam="drift", nhac="nhe", am="hum", tr="wipe", card="CHIỀU THỨ BA", cast=dict(mit=[1000, 420, 0.62]), cos=dict(mit="home"), emo=dict(mit=WU), props=[dt("mit")], scr="mat", scrn="Cô Năm", scrw="nam", phone=True, mood="vui"),
    C("S15", "mit", "Dạ? Ổng... nói gì con vậy cô?", 0.25, 0, [0.3, 0.5], emo=dict(mit=WU), props=[dt("mit"), PR("but", on="mit", dx=-120, dy=290, s=1.2, h="L")], mood="nghi"),
    C("S15", "nam", "Nói cô vẽ giỏi, kho cá giỏi. Với nhéo đau.", 0.25, 0, [0.4], props=[dt("mit"), PR("but", on="mit", dx=-120, dy=290, s=1.2, h="L")], phone=True, ngoai=True, emo=dict(mit=HU), mood="vui"),
    Z("S15", 2.3, None, emo=dict(mit=H), anim=dict(mit="hop"), props=[PR("phone", on="mit", dx=70, dy=290, s=0.8, h="LR", w=36), PR("heart", on="mit", dx=-190, dy=-80, s=1.6), PR("heart", on="mit", dx=200, dy=-50, s=1.3)], sfx=[("heart", 0.2), ("sparkle", 0.8)]),
    C("S15", "mit", "Dạ con còn đang giận ổng đó cô. Ổng nói con giỏi... mấy lần vậy cô?", 0.6, 0, [0.5, 0.6], anim=dict(mit=""), emo=dict(mit=("half", "up")), props=[dt("mit"), giu("mit", 0, 280)], mood="nung"),

    # ===== 16. Năm chén cơm, một hũ gạo
    Z("S16", 2.6, None, set="bep_com", cam="drift", nhac="vui", am="night", tr="fade", card="TỐI THỨ BA", cast=dict(mit=[900, 420, 0.6], ti=P(-300, S)), cos=dict(mit="apron", ti="main"), emo=dict(mit=H, ti=UP), props=[PR("hopkin", at=[620, 634], s=0.95), giu("mit", 0, 290)], sfx=[("dish", 0.2), ("tick", 1.7)]),
    C("S16", "mit", "Lộn nữa rồi.", 0.35, -12, emo=dict(mit=("down", "worry")), props=[PR("hopkin", at=[620, 634], s=0.95), giu("mit", 0, 290)], mood="buon"),
    C("S16", "ti", "Ghế này có ai ngồi chưa chị?", 0.25, 0, emo=dict(ti=UP, mit=WU), go=dict(ti=[390, 520, 0.54]), mv=0.7, props=[PR("hopkin", at=[620, 634], s=0.95)], sfx=[("creak", 0.0)], mood="nghi"),
    C("S16", "mit", "Có rồi. Mà người ta đi vắng.", 0.35, -10, [0.4], emo=dict(mit=D), props=[PR("hopkin", at=[620, 634], s=0.95)], mood="buon"),
    C("S16", "ti", "Vậy em ăn giùm ảnh. Trừ vô tiền bánh chị thiếu em.", 0.3, 0, [0.35], emo=dict(ti=H, mit=HF), props=[PR("hopkin", at=[620, 634], s=0.95), tay("ti", 0, 200, w=60)], mood="vui"),
    Z("S16b", 2.2, None, set="bep_com5", cam="drift", nhac="vui", am="night", cast=dict(mit=[900, 420, 0.6], ti=[1390, 440, 0.54]), cos=dict(mit="apron", ti="main"), emo=dict(mit=WU, ti=HN), props=[PR("hopkin", at=[620, 634], s=0.95), PR("chong5", at=[1160, 668], a=4), PR("chong5", on="ti", dx=0, dy=170, a=1, s=1.1, h="LR", w=62, hy=-20)], sfx=[("dish", 0.1), ("dish", 0.6), ("dish", 1.1), ("dish", 1.6)]),
    C("S16b", "mit", "Năm chén rồi đó Tí. Huề nha.", 0.2, 0, [0.35], emo=dict(mit=HF), props=[PR("hopkin", at=[620, 634], s=0.95), PR("chong5", at=[1160, 668], a=5)], pop=["5 CHÉN!", 1180, 330], mood="nghi"),
    C("S16b", "ti", "Dạ huề. Chị hết giận anh Bo chưa?", 0.3, 0, [0.4], emo=dict(ti=H), props=[PR("hopkin", at=[620, 634], s=0.95), PR("chong5", at=[1160, 668], a=5), giu("ti", 0, 320, 60)], mood="diu"),
    C("S16b", "mit", "Chưa. Mà vừa giận vừa nhớ, nó mệt gấp đôi.", 0.6, -12, [0.5], emo=dict(mit=("down", "worry"), ti=W), props=[PR("hopkin", at=[620, 634], s=0.95), PR("chong5", at=[1160, 668], a=5), giu("mit", 0, 290)], mood="buon"),
    Z("S16c", 2.3, None, set="bep_dem", cam="drift", nhac="vui", am="night", cast=dict(mit=[800, 556, 0.6], ti=P(1430, S)), cos=dict(mit="apron", ti="main"), emo=dict(mit=("half", "up"), ti=HN), lean=dict(mit=10), props=[GMO, tay("mit", 466, 62, "R")], sfx=[("wash", 0.2), ("tick", 1.7)]),
    C("S16c", "mit", "Tí ơi... nhẫn của anh Bo đâu rồi?", 0.2, 4, [0.6], emo=dict(mit=WW, ti=WU), lean=dict(mit=0), props=[GMO, tay("mit", 466, 62, "R")], mood="hoang"),
    C("S16c", "ti", "Chị cất vàng trong gạo hả? Vậy mà em ăn năm chén!", 0.25, 12, [0.2], emo=dict(ti=WW), props=[GMO, giu("ti", 0, 320, 70), giu("mit", 0, 280)], sfx=[("gasp", 0.0)], mood="hoang"),
    Z("S16d", 2.4, None, set="bep_gao", cam="drift", nhac="vui", am="night", cast=dict(mit=[660, 590, 0.58], ti=[1270, 610, 0.52]), cos=dict(mit="apron", ti="main"), emo=dict(mit=WW, ti=WU), anim=dict(mit="shiver", ti="hop"), props=[PR("mamgao", at=[960, 800], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=16), tay("mit", 260, 300, "R"), tay("ti", 0, 320, w=80), PR("gaomo", at=[1640, 716], s=1.0)], sfx=[("wash", 0.1), ("wash", 0.9), ("wash", 1.6)]),
    C("S16d", "ti", "Khoan. Hồi sáng chị xúc gạo cho ai?", 0.15, 0, [0.5], anim=dict(mit="", ti=""), emo=dict(ti=("half", "up"), mit=W), props=[PR("mamgao", at=[960, 800], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=16), tay("ti", 200, 60, "R"), PR("gaomo", at=[1640, 716], s=1.0)], mood="nghi"),
    Z("S16d", 1.5, None, emo=dict(mit=WW, ti=WW), props=[PR("mamgao", at=[960, 800], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=16), PR("gaomo", at=[1640, 716], s=1.0)], sfx=[("tick", 0.2), ("tick", 0.9)]),
    C("S16d", "mit", "Trời ơi, nồi cháo!", 0.05, 16, [0.2], emo=dict(mit=WW), props=[PR("mamgao", at=[960, 800], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=16), PR("gaomo", at=[1640, 716], s=1.0), tay("mit", 0, 60, w=190)], sfx=[("gasp", 0.0)], mood="hoang"),
    Z("S16e", 2.2, None, set="bep_com5", cam="drift", nhac="vui", am="night", cast=dict(mit=[1000, 420, 0.6]), cos=dict(mit="apron"), emo=dict(mit=WW), go=dict(mit=[330, 556, 0.6]), mv=0.7, props=[PR("hopdo", at=[620, 634], to=[640, 868], spin=360, s=1.15, a=2), PR("hatgao", on="mit", dx=0, dy=0, a=12)], sfx=[("step", 0.0), ("bonk", 0.4), ("hit", 1.5)]),

    # ===== 17. Lá thư dưới lớp lót: cảnh lặng
    Z("S17", 2.2, None, set="bep_gao", cam="push", nhac="lang", am="night", cast=dict(mit=[900, 570, 0.62]), cos=dict(mit="apron"), emo=dict(mit=("open", "up")), props=[PR("hopdo", at=[1180, 846], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=12), PR("thugap", on="mit", dx=0, dy=250, s=1.7, h="LR", w=80)]),
    C("S17b", "bo", "Anh biết thế nào vợ cũng mở.", 0.6, -10, ngoai=True, set="thu_bo", cam="push", nhac="lang", am="night", cast=dict(mit=P(-900)), cos=dict(mit="apron"), emo=dict(mit=N), mood="diu"),
    C("S17b", "bo", "Nhẫn của vợ anh đem theo. Tối nào nhớ quá, anh lấy ra ngó.", 0.4, -12, [0.6, 0.3], ngoai=True, mood="diu"),
    Z("S17c", 2.2, None, set="nha_tro", cam="push", nhac="lang", am="night", cast=dict(bo=NGOI), cos=CK, emo=dict(bo=("down", "up")), props=[PR("nhan5", on="bo", dx=10, dy=205, a=1, s=1.8, h="LR", w=52, hy=44)], sfx=[("sparkle", 0.6)]),
    C("S17d", "bo", "Vợ cứ giận anh đi. Giận thì ngày nó qua lẹ hơn nhớ.", 0.8, -14, [0.7], ngoai=True, set="nhan_bo", cam="push", nhac="lang", am="night", cast=dict(bo=P(-900)), cos=CK, emo=dict(bo=N), mood="buon"),
    Z("S17e", 3.4, None, set="bep_gao", cam="push", nhac="lang", am="night", cast=dict(mit=[960, 560, 0.62]), cos=dict(mit="apron"), emo=dict(mit=CR), props=[PR("hopdo", at=[1240, 846], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=10), PR("thugap", on="mit", dx=0, dy=230, s=1.6, h="LR", w=46)], sfx=[("heart", 0.6), ("heart", 1.9)]),
    C("S17e", "mit", "Đồ khờ. Giận cũng lâu y chang à.", 1.4, -16, [0.8], emo=dict(mit=HW), props=[PR("hopdo", at=[1240, 846], s=1.0), PR("hatgao", on="mit", dx=0, dy=0, a=10), PR("thugap", on="mit", dx=0, dy=230, s=1.6, h="LR", w=46)], mood="nung"),

    # ===== 18. Con hẻm: ăn rồi
    Z("S18", 1.7, None, set="hem_dem", cam="drift", nhac="len", am="night", cast=dict(ti=P(-280, 0.54), tu=P(1300)), cos=dict(ti="main", tu="main"), emo=dict(ti=WW, tu=UP), go=dict(ti=P(930, 0.54)), mv=1.1, props=[PR("quan", on="tu", dx=0, dy=0)], sfx=[("step", 0.0), ("step", 0.4), ("bonk", 1.0)]),
    C("S18", "ti", "Bà ơi! Bà có lỡ ăn trúng chiếc nhẫn hông?", 0.35, 8, [0.2], go=dict(ti=P(860, 0.54)), mv=0.3, props=[PR("quan", on="tu", dx=0, dy=0)], mood="hoang"),
    C("S18", "tu", "Ăn rồi.", 0.3, 0, emo=dict(tu=HF), props=[PR("quan", on="tu", dx=0, dy=0)]),
    Z("S18", 2.4, None, emo=dict(ti=WW, tu=HU), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="tu", dx=-250, dy=190, s=1.5, h="L", hy=44), PR("drop", on="ti", dx=170, dy=-110, s=1.6)], sfx=[("freeze", 0.0), ("sparkle", 1.3)]),
    C("S18", "ti", "Hết hồn! Con tưởng phải chờ tới mai.", 0.6, 0, [0.3], emo=dict(ti=HW, tu=("half", "angry")), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="tu", dx=-250, dy=190, s=1.5, h="L", hy=44), giu("ti", 0, 260)], mood="don"),

    # ===== 19. Nhẫn về
    C("S19", "tu", "Con kiếm cái này phải hông? Chút xíu nữa là bà nuốt rồi.", 0.25, 0, [0.35], set="bep_gao", cam="drift", nhac="am", am="night", cast=dict(mit=P(700), tu=P(1230), ti=P(1580, S)), cos=dict(mit="apron", tu="main", ti="main"), emo=dict(mit=WW, tu=HU, ti=H), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="tu", dx=-250, dy=190, s=1.5, h="L", hy=44), PR("hatgao", on="mit", dx=0, dy=0, a=10)], mood="nghi"),
    Z("S19", 2.0, None, go=dict(mit=P(935)), mv=0.4, emo=dict(mit=CR, tu=HN), lean=dict(mit=10), props=[PR("quan", on="tu", dx=0, dy=0), PR("hatgao", on="mit", dx=0, dy=0, a=10), tay("mit", 330, 200, "R"), tay("mit", 250, 330, "L")], sfx=[("hit", 0.3), ("heart", 0.8)]),
    C("S19", "mit", "Bà hết bệnh rồi hả bà?", 0.2, -4, emo=dict(mit=W), go=dict(mit=P(830)), mv=0.5, lean=dict(mit=0), props=[PR("quan", on="tu", dx=0, dy=0), PR("hatgao", on="mit", dx=0, dy=0, a=6)], mood="nung"),
    C("S19", "tu", "Cháo có vàng, hổng hết sao được.", 0.4, 0, emo=dict(tu=H, mit=H), props=[PR("quan", on="tu", dx=0, dy=0), PR("hatgao", on="mit", dx=0, dy=0, a=6)], mood="vui"),
    Z("S19b", 3.0, None, set="bep_gao", cam="push", nhac="am", am="night", cast=dict(tu=[960, 430, 0.8]), cos=dict(tu="main"), emo=dict(tu=("half", "up")), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="tu", dx=-300, dy=60, s=1.6, h="L", hy=44)], sfx=[("sparkle", 0.6), ("heart", 1.8)]),
    C("S19b", "tu", "Thằng Bo đọc chữ này, nó khóc ngập nhà.", 0.35, -6, emo=dict(tu=HW), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="tu", dx=-300, dy=60, s=1.6, h="L", hy=44)], mood="diu"),
    C("S19c", "mit", "Con kê thau sẵn rồi bà. Ủa, còn Chú Ba đâu?", 0.25, 0, [0.4], set="bep_gao", cam="drift", nhac="am", am="night", cast=dict(mit=P(790), tu=P(1230)), cos=dict(mit="apron", tu="main"), emo=dict(mit=HN, tu=HN), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="mit", dx=170, dy=150, s=1.4, h="R", hy=40)], mood="nung"),
    C("S19c", "tu", "Ổng chạy về tắt bếp. Chạy từ trưa tới giờ.", 0.5, 0, [0.4], emo=dict(tu=("half", "up"), mit=HU), props=[PR("quan", on="tu", dx=0, dy=0), PR("nhan5", on="mit", dx=170, dy=150, s=1.4, h="R", hy=40)], mood="lanh"),
    Z("S19d", 2.6, None, set="bep_gao", cam="push", nhac="am", am="night", cast=dict(mit=P(960)), cos=dict(mit="apron"), emo=dict(mit=("down", "up")), props=[PR("hopdo", on="mit", dx=0, dy=250, a=1, s=1.7, h="LR", w=86)], sfx=[("pop", 0.4), ("sparkle", 0.9)]),

    # ===== 20. Quán cơm: thiếu người ngồi ngó
    Z("S20", 2.3, None, set="quan_com", cam="drift", nhac="am", am="night", tr="fade", cast=dict(bo=[1030, 430, 0.6]), cos=CK, emo=dict(bo=HF), anim=dict(bo="nod"), props=[PR("chop", on="bo", dx=-120, dy=170, s=0.8, h="L", hy=40)], sfx=[("dish", 0.3)]),
    C("S20", "bo", "Cá này ngon. Mà hổng bằng cá kho của vợ.", 0.45, -8, [0.5], anim=dict(bo=""), emo=dict(bo=("down", "worry")), props=[PR("chop", on="bo", dx=-150, dy=230, s=0.8, h="L", hy=40)], mood="buon"),
    C("S20", "bo", "Hổng có ai ngồi ngó mình, chờ mình khen.", 0.8, -12, [0.4], emo=dict(bo=D), props=[PR("chop", on="bo", dx=-150, dy=230, s=0.8, h="L", hy=40)], mood="buon"),

    # ===== 21. Phòng trọ: đọc trước một ngày
    Z("S21", 2.6, None, set="nha_tro", cam="drift", nhac="am", am="night", cast=dict(bo=NGOI), cos=CK, emo=dict(bo=("half", "worry")), props=[VALI, PR("vo3", at=[1020, 536], s=0.95), giu("bo", 0, 280, 40)], sfx=[("tick", 0.2), ("tick", 1.0), ("tick", 1.8)]),
    Z("S21", 1.4, None, emo=dict(bo=("wide", "up")), props=[VALI, PR("vo", on="bo", dx=-20, dy=230, s=1.7, h="LR", w=80), PR("thugap", on="bo", dx=150, dy=190, s=1.2)], sfx=[("whoosh", 0.1), ("pop", 0.6)]),
    C("S21b", "mit", "Ngày ba. Em có giận gì thì giờ cũng hết rồi. Về lẹ đi chồng.", 0.6, -10, [0.5, 0.6], ngoai=True, set="giay3", cam="push", nhac="am", am="night", cast=dict(bo=P(-900)), cos=CK, emo=dict(bo=N), mood="nung"),
    Z("S21c", 1.9, None, set="nha_tro", cam="drift", nhac="am", am="night", cast=dict(bo=NGOI), cos=CK, emo=dict(bo=WU), go=dict(bo=P(940, 0.62)), mv=0.5, props=[VALI, aok("bo", 0, 280)], sfx=[("hit", 0.2), ("whoosh", 0.7)]),
    C("S21c", "bo", "Đọc trước một ngày thì về trước một ngày!", 0.3, 12, emo=dict(bo=H), props=[PR("vali", on="bo", dx=240, dy=290, s=0.85, h="R", hy=-160), aok("bo", -120, 270, "L", hx=0)], mood="vui"),
    Z("S21c", 1.1, None, go=dict(bo=P(2300, 0.62)), mv=1.0, props=[PR("vali", on="bo", dx=240, dy=290, s=0.85, h="R", hy=-160), aok("bo", -120, 270, "L", hx=0)], sfx=[("step", 0.0), ("step", 0.4), ("creak", 0.7)]),

    # ===== 22. Xe đêm
    Z("S22", 2.6, None, set="xe_kho", cam="drift", nhac="am", am="car", tr="fade", cast=dict(bo=[400, 500, 0.82]), cos=CK, emo=dict(bo=HN), props=[PR("phone", on="bo", dx=170, dy=190, a=1, s=1.0, h="R", hy=40), tay("bo", -40, 262, "L")], sfx=[("beep", 2.0)]),
    C("S22", "bo", "Coi hình vợ riết hết pin luôn.", 0.4, 0, emo=dict(bo=HF), props=[PR("dttat", on="bo", dx=170, dy=190, s=1.0, h="R", hy=40), tay("bo", -40, 262, "L")], mood="don"),
    C("S22b", "bo", "Bác tài ơi, sáng mai tới nhà con kịp hông bác? Mai kỷ niệm ngày cưới con.", 0.3, 0, [0.4], set="xe_kho", cam="drift", nhac="am", am="car", cast=dict(bo=[400, 500, 0.82]), cos=CK, emo=dict(bo=UP), props=[tay("bo", -40, 262, "L")], mood="diu"),
    C("S22b", "tai", "Trời hổng mưa thì kịp.", 0.5, 0, ngoai=True, emo=dict(bo=HN), props=[tay("bo", -40, 262, "L")]),
    Z("S22c", 2.2, None, set="xe_giot", cam="push", nhac="am", am="car", cast=dict(bo=[400, 500, 0.82]), cos=CK, emo=dict(bo=WU), props=[tay("bo", -40, 262, "L")], sfx=[("tick", 0.3), ("tick", 0.8), ("tick", 1.2)]),
    Z("S22d", 2.6, None, set="xe_mua", cam="drift", nhac="am", am="rain", tr="flash", cast=dict(bo=[400, 500, 0.82]), cos=CK, emo=dict(bo=WW), props=[tay("bo", -40, 262, "L")], sfx=[("thunder", 0.0)]),

    # ===== 23. Chốt, sáng bão
    C("S23", "ba", "A lô. Bão vô sớm. Bà con ai ở đâu ở yên đó.", 0.3, 0, [0.4, 0.4], set="chot_bao", cam="drift", nhac="nhe", am="rain", tr="fade", card="SÁNG THỨ TƯ", cast=dict(ba=P(690), tu=P(2250)), cos=dict(ba="main", tu="main"), emo=dict(ba=W, tu=N), phone=True, props=[PR("mic", on="ba", dx=-70, dy=180, s=1.5, h="L", hy=60)]),
    Z("S23", 1.9, None, go=dict(tu=P(1240)), mv=1.0, emo=dict(ba=WU, tu=HF), props=[PR("nonla", on="tu", dx=0, dy=-110, s=1.0), PR("aomua", on="tu", dx=-40, dy=290, s=1.3, h="LR", w=70)], sfx=[("creak", 0.0), ("wind", 0.2), ("step", 0.6)]),
    C("S23b", "tu", "Nói xong nhớ tắt loa nghen ông.", 0.3, 0, set="chot_bao_tat", cam="push", nhac="nhe", am="rain", cast=dict(ba=P(760), tu=P(1200)), cos=dict(ba="main", tu="main"), emo=dict(tu=("half", "up"), ba=WW), props=[PR("nonla", on="tu", dx=0, dy=-110, s=1.0), PR("aomua", on="tu", dx=-40, dy=290, s=1.3, h="LR", w=70)], sfx=[("beep", 0.0)], mood="nghi"),
    C("S23b", "ba", "Tắt rồi. Lần này... tắt thiệt rồi.", 0.3, -8, [0.4, 0.6], emo=dict(ba=HW), props=[PR("nonla", on="tu", dx=0, dy=-110, s=1.0), PR("aomua", on="tu", dx=-40, dy=290, s=1.3, h="LR", w=70)], mood="don"),
    Z("S23b", 2.8, None, go=dict(tu=P(1120)), mv=0.5, emo=dict(ba=("wide", "none"), tu=HN), props=[PR("nonla", on="ba", dx=0, dy=-120, s=1.0), tay("tu", -330, -60, "L"), PR("aomua", on="tu", dx=60, dy=290, s=1.2, h="R", hx=30)], sfx=[("pop", 0.3), ("heart", 0.9), ("heart", 1.8)]),

    # ===== 24. Bếp nhà, ngày bão
    Z("S24", 2.4, None, set="bep_bao", cam="drift", nhac="lang", am="rain", tr="fade", cast=dict(mit=[800, 420, 0.6]), cos=dict(mit="dress"), emo=dict(mit=HN), props=[PR("ricecv", at=[400, 716], s=1.15), giu("mit", 0, 280)], sfx=[("wind", 0.2)]),
    C("S24", "mit", "Chồng đi vắng thì mình ăn kỷ niệm với nhau nha.", 0.5, -8, emo=dict(mit=HW), lean=dict(mit=-6), props=[PR("ricecv", at=[400, 716], s=1.15), giu("mit", 0, 280)], mood="nung"),
    C("S24", "mit", "Nghe máy đi chồng. Em hết giận rồi nè.", 0.4, -6, [0.5], emo=dict(mit=W), lean=dict(mit=0), props=[PR("ricecv", at=[400, 716], s=1.15), dt("mit")], sfx=[("nav", 0.0)], mood="nung"),
    C("S24", "td", "Thuê bao quý khách vừa gọi hiện không liên lạc được.", 0.4, 0, props=[PR("ricecv", at=[400, 716], s=1.15), dt("mit")], scr="goi", scrn="Chồng yêu", scrw="td", phone=True, emo=dict(mit=WU)),
    C("S24", "mit", "Chắc chồng đang tắm. Tắm... hơi lâu.", 0.6, -10, [0.6, 0.8], emo=dict(mit=("half", "worry")), props=[PR("ricecv", at=[400, 716], s=1.15), PR("phone", on="mit", dx=20, dy=240, s=0.8, h="LR", w=40)], mood="don"),
    Z("S24b", 1.6, None, set="bep_bao", cam="push", nhac="lang", am="rain", cast=dict(mit=[800, 420, 0.6]), cos=dict(mit="dress"), emo=dict(mit=W), props=[dt("mit")], scr="goi", scrn="Nhà trọ", scrw="tro", sfx=[("nav", 0.2)]),
    C("S24b", "tro", "Anh Bo hả cô? Ảnh trả phòng hồi tối rồi. Nói về cho kịp bữa nay.", 0.4, 0, [0.35, 0.4], props=[dt("mit")], scr="goi", scrn="Nhà trọ", scrw="tro", phone=True),
    Z("S24b", 3.0, None, emo=dict(mit=("wide", "worry")), props=[PR("phone", on="mit", dx=60, dy=300, s=0.8, h="R", hy=20)], sfx=[("heart", 0.3), ("heart", 1.2), ("heart", 2.1)]),
    C("S24c", "ti", "Chị ơi, cầu ngập rồi! Xe đứng hết bên kia sông!", 0.8, 12, [0.2], set="bep_bao", cam="drift", nhac="lang", am="rain", cast=dict(mit=[800, 420, 0.6], ti=[2250, 470, 0.54]), cos=dict(mit="dress", ti="main"), emo=dict(mit=WW, ti=WW), go=dict(ti=[1590, 470, 0.54]), mv=0.5, props=[PR("drop", on="ti", dx=-190, dy=-60, s=1.6), PR("drop", on="ti", dx=190, dy=-60, s=1.6), PR("phone", on="mit", dx=60, dy=300, s=0.8, h="R", hy=20)], sfx=[("thunder", 0.0)], mood="hoang"),
    Z("S24d", 3.6, None, set="bep_bao", cam="push", nhac="lang", am="rain", cast=dict(mit=[620, 520, 0.62]), cos=dict(mit="dress"), emo=dict(mit=("down", "worry")), lean=dict(mit=-8), props=[PR("ricecv", at=[360, 716], s=1.15), tay("mit", -330, 252, "L")]),
    C("S24d", "mit", "Em mới đếm tới bốn mươi tám tiếng thôi. Ai biểu chồng về sớm chi.", 1.0, -14, [0.9], emo=dict(mit=CR), props=[PR("ricecv", at=[360, 716], s=1.15), tay("mit", -330, 252, "L")], mood="buon"),
    Z("S24e", 4.2, None, set="bep_tat", cam="push", cf=[1150, 700], cz=1.12, nhac="lang", am="rain", cast=dict(mit=[620, 520, 0.62]), cos=dict(mit="dress"), emo=dict(mit=("open", "worry")), props=[PR("ricecv", at=[360, 716], s=1.15, sau=1)], sfx=[("power", 0.0), ("thunder", 0.6)], endq="TẬP SAU: BO ĐANG Ở ĐÂU?"),
]
hoan_thien(PHIM, {"S16", "S3", "S1c", "S4b", "S5b", "S6b", "S8b", "S10b", "S11b", "S13b", "S14c", "S17b", "S17d", "S21b", "S22", "S22b", "S22c", "S22d"}, {"S7", "S7b", "S10", "S10c", "S20"})
