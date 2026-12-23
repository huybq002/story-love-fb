"""PHIM DÀI tập 3 "Đo ngón tay". Kịch bản chữ: PHIM-DAI-NHA-RAI-CA-TAP-3.md."""
from films import L, Z, P, PR

N, HN, H, W, WW, WU = ("open", "none"), ("happy", "none"), ("happy", "up"), ("open", "worry"), ("wide", "worry"), ("wide", "up")
HF, HU, D, A, CR = ("half", "none"), ("half", "up"), ("down", "worry"), ("angry", "angry"), ("cry", "worry")
S = 0.55

# đạo cụ lặp lại
def vong(on, dx, dy, s=1.25): return PR("sizer", on=on, dx=dx, dy=dy, s=s)
def hop(x, y=755): return PR("parcel", at=[x, y])
def chi(on, dx, dy, s=0.9): return PR("thread", on=on, dx=dx, dy=dy, s=s)
def hanh(on, dx, dy): return PR("scallion", on=on, dx=dx, dy=dy, s=1.1)
BAO_TI = PR("bun", on="ti", dx=0, dy=85, s=0.85)
GAO = PR("rice", at=[1060, 720])
CHAN = PR("blanket", at=[520, 725])
BAN = PR("table", at=[900, 690])
BOT = PR("dough", at=[900, 672])
BANH_TIM = PR("heartbun", at=[900, 628], s=1.0)
QUAY = PR("bunstall", at=[225, 742], s=0.75)
TAPE = PR("tape", on="mit", dx=-95, dy=-55, s=1.15)

PHIM = [
    # ===== 1. Hành lang sáng thứ bảy
    L("S1", "mit", "Vòng đo nhẫn... Ông xã tính cưới em thêm lần nữa hả trời?", 0.4, set="hall2", cam="push", nhac="len", am="hum",
      cast=dict(mit=P(960), ti=P(1520), bo=P(-300)), cos=dict(mit="home", ti="main", bo="home"), emo=dict(mit=H, ti=N, bo=W),
      hook="VỢ BIẾT HẾT, CHỒNG HỔNG HAY", props=[vong("mit", -170, 200), hop(1200)], sfx=[("sparkle", 0.2)], mood="vui"),
    L("S1", "bo", "Chết anh rồi, thứ hai sếp đòi họp riêng!", 0.25, emo=dict(bo=WW, mit=WW), go=dict(bo=P(440)), mv=1.0, sfx=[("creak", 0.0)],
      props=[vong("mit", -170, 200), hop(1200), PR("phone", on="bo", dx=150, dy=230, s=0.75)], mood="hoang"),
    Z("S1", 1.4, "(Mít nhét vội vòng đo vô hộp)", go=dict(mit=P(1130)), mv=0.6, props=[hop(1130), PR("phone", on="bo", dx=150, dy=230, s=0.75)], sfx=[("whoosh", 0.1), ("hit", 0.7)], emo=dict(mit=("happy", "worry"))),
    L("S1", "ti", "Ủa, hộp này chị khui hồi nãy rồi mà?", 0.2, emo=dict(ti=N, mit=WW), mood="vui"),
    Z("S1", 1.2, "(Mít nhét nguyên cái bánh bao vô miệng Tí)", go=dict(mit=P(1240)), mv=0.4, props=[hop(1130), BAO_TI], emo=dict(ti=WU, mit=("happy", "angry")), sfx=[("pop", 0.3)]),
    L("S1", "bo", "Khui cái gì vợ?", 0.25, emo=dict(bo=N), mood="nghi"),
    L("S1", "mit", "Khui bánh á. Thằng nhỏ há miệng là em đút liền.", 0.3, emo=dict(mit=HN), mood="nung"),
    L("S1", "mit", "Hàng của chồng nè. Em ngoan lắm, hổng đụng miếng nào hết.", 0.3, emo=dict(mit=H, bo=N), go=dict(mit=P(900)), mv=0.9, props=[hop(1130), BAO_TI, TAPE], mood="nung"),
    L("S1", "bo", "Vợ ngoan mà sao tóc dính băng keo vậy?", 0.25, emo=dict(bo=("half", "up"), mit=WW), go=dict(bo=P(530)), mv=0.8),
    L("S1", "mit", "Mốt mới đó chồng. Đẹp hông nè?", 0.35, emo=dict(mit=H), lean=dict(mit=8), pop=["♥", 900, 330], mood="nung"),
    L("S1", "bo", "Đẹp. Vợ anh dán giấy kiếng lên cũng đẹp.", 0.3, emo=dict(bo=H), lean=dict(mit=0, bo=6), mood="diu"),
    Z("S1", 1.9, "(Bo ôm hộp chuồn vô bếp)", go=dict(bo=P(-330)), mv=1.8, lean=dict(bo=0), props=[PR("parcel", on="bo", dx=60, dy=250, s=1.5), BAO_TI, TAPE], emo=dict(mit=HF, bo=H), sfx=[("step", 0.2)]),
    L("S1", "ti", "Chị ơi, há miệng mắc quai. Quai này giá ba cái bánh.", 0.5, emo=dict(ti=("half", "up"), mit=A), props=[BAO_TI, TAPE], pop=["3 CÁI!", 1520, 320], mood="vui"),

    # ===== 2. Bếp: bác Vàng ra hạn
    Z("S2", 1.3, None, set="kitchen2", cam="push", nhac="vui", am="hum", card="TRONG BẾP", tr="wipe", cast=dict(bo=P(640), mit=P(2250)), cos=dict(bo="home", mit="home"),
      emo=dict(bo=H, mit=N), scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", sfx=[("ring", 0.1)]),
    L("S2", "vang", "Chú Bo, đo chưa? Tối mai tui đổ khuôn đó.", 0.3, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", phone=True),
    L("S2", "bo", "Dạ cho con trễ một bữa được hông bác?", 0.3, emo=dict(bo=WW), scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang"),
    L("S2", "vang", "Trễ một bữa là qua Tết mới có nhẫn.", 0.4, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", phone=True),
    Z("S2", 1.9, "(Ngó ngăn kéo thứ ba, lắc đầu. Ngó hũ gạo, gật đầu)", emo=dict(bo=("half", "worry")), props=[GAO, vong("bo", 190, 170)], anim=dict(bo="nod"), sfx=[("tick", 0.3), ("ding", 1.6)]),
    L("S2", "bo", "Ngăn kéo thứ ba hết linh rồi. Gửi ông hũ gạo giữ giùm.", 0.4, emo=dict(bo=H), anim=dict(bo=""), go=dict(bo=P(820)), mv=1.0, mood="vui"),
    Z("S2", 1.8, "(Mít đứng ngay cửa, thấy hết trơn)", go=dict(mit=P(1520)), mv=1.2, props=[GAO], emo=dict(mit=H, bo=HN), sfx=[("creak", 0.0), ("sparkle", 1.2)], lean=dict(mit=-6)),
    L("S2", "mit", "Chồng ơi, trưa nay ngủ với em một giấc hen?", 0.3, go=dict(mit=P(1340)), mv=1.0, emo=dict(mit=HU, bo=WW), lean=dict(mit=0), mood="nung"),
    L("S2", "bo", "Ngủ trưa hả? Trời độ anh rồi!", 0.25, emo=dict(bo=H), anim=dict(bo="hop"), mood="vui"),
    L("S2", "mit", "Trời độ cái gì dạ?", 0.25, emo=dict(mit=("half", "angry")), anim=dict(bo=""), mood="nghi"),
    L("S2", "bo", "Độ... cho anh được nằm kế vợ.", 0.5, emo=dict(bo=("happy", "worry"), mit=H), pop=["♥", 1080, 300], mood="diu"),

    # ===== 3. Ngủ trưa: đo hụt
    Z("S3", 1.3, "(Trưa. Bo rón rén, tay cầm vòng đo)", set="bedroom_day", cam="drift", nhac="len", am="hum", card="BUỔI TRƯA", tr="fade", cast=dict(mit=P(520, S), bo=P(1300, S)), cos=dict(mit="home", bo="home"),
      emo=dict(mit=HN, bo=N), anim=dict(mit="sleep", bo="sneak"), go=dict(bo=P(960, S)), mv=1.4, props=[CHAN, vong("bo", -170, 230)], sfx=[("step", 0.2)]),
    L("S3", "bo", "Ngủ rồi. Ngón áp út ơi, cho anh mượn xíu.", 0.3, emo=dict(bo=("half", "up")), anim=dict(bo=""), mood="diu"),
    Z("S3", 1.4, "(Mít trở mình, giấu tay trái xuống gối)", go=dict(mit=P(420, S)), mv=0.5, lean=dict(mit=-10), emo=dict(bo=WW), sfx=[("whoosh", 0.1)]),
    L("S3", "mit", "Chồng ơi... trà sữa... bảy chục phần trăm đường...", 0.4, props=[CHAN, vong("bo", -170, 230), PR("zzz", on="mit", dx=110, dy=-130, s=1.7)], lean=dict(mit=0), emo=dict(bo=("half", "none")), mood="diu"),
    L("S3", "mit", "Ngón nào cũng của chồng hết á...", 0.3, emo=dict(bo=("happy", "up"), mit=H), mood="nung", pop=["♥", 960, 320]),
    Z("S3", 2.2, "(Mít chụp luôn vòng đo, ôm vô lòng, hé một mắt cười)", emo=dict(mit=("half", "up"), bo=WW), go=dict(mit=P(520, S)), mv=0.4, props=[CHAN, vong("mit", 90, 230)], anim=dict(bo="shiver"), sfx=[("pop", 0.2), ("sparkle", 1.6)]),
    L("S3", "bo", "Mất đồ nghề rồi. Cái khó ló cái khôn, khôn ơi ló lẹ đi.", 0.3, emo=dict(bo=D), anim=dict(bo=""), mood="don"),
    L("S3", "bo", "Hổng đo được thì mình lấy dấu!", 0.5, emo=dict(bo=WU), anim=dict(bo="hop"), pop=["BỘT!", 960, 300], sfx=[("ding", 0.2)], mood="vui"),

    # ===== 4. Bếp: dấu tay, Tí đem hấp
    L("S4", "bo", "Vợ ơi, anh phụ vẽ logo nè. In tay vô bột làm mẫu hen.", 0.3, set="kitchen2", cam="push", nhac="vui", am="hum", card="BUỔI CHIỀU", tr="wipe", cast=dict(bo=P(560), mit=P(1240), ti=P(2250)), cos=dict(bo="home", mit="apron", ti="main"),
      emo=dict(bo=H, mit=N, ti=N), props=[BAN, BOT], mood="vui"),
    L("S4", "mit", "Trời đất, chồng ai mà siêng đột xuất dễ thương vậy?", 0.3, emo=dict(mit=("half", "up")), mood="nung"),
    L("S4", "mit", "In một mình quê lắm, chồng in chung với em đi.", 0.3, emo=dict(mit=H), go=dict(mit=P(1180)), mv=0.6, mood="nung"),
    Z("S4", 2.1, "(Hai bàn tay ấn xuống bột, ngón út chạm nhau)", go=dict(bo=P(670), mit=P(1130)), mv=1.0, emo=dict(bo=HN, mit=HN), lean=dict(bo=8, mit=-8), sfx=[("heart", 1.0), ("sparkle", 1.4)], pop=["♥", 900, 320]),
    Z("S4", 2.1, "(Bo quay đi lấy thước. Tí bê nguyên thớt bột đi hấp)", go=dict(bo=P(330), mit=P(1200), ti=P(1600)), mv=1.0, lean=dict(bo=0, mit=0), props=[BAN, PR("dough", on="ti", dx=-170, dy=230, s=0.9)], emo=dict(ti=H, mit=N), sfx=[("step", 0.2)]),
    L("S4", "ti", "Đầu bếp tập sự thấy bột để không là đứng ngồi hổng yên.", 0.3, props=[BAN, PR("steamer", at=[900, 640])], go=dict(ti=P(1500)), mv=0.8, sfx=[("sizzle", 0.0)], mood="vui"),
    L("S4", "bo", "Dấu tay của tao!", 0.25, emo=dict(bo=WW, mit=WW), go=dict(bo=P(560)), mv=0.5, anim=dict(bo="shiver"), sfx=[("gasp", 0.0)], mood="hoang"),
    L("S4", "ti", "Dạ nó nở rồi anh. Ngón tay giờ bự bằng trái chuối.", 0.3, emo=dict(ti=("half", "up")), anim=dict(bo=""), mood="vui"),
    Z("S4", 2.1, "(Mít giở nắp xửng. Hai dấu tay nở ra một trái tim)", props=[BAN, BANH_TIM], emo=dict(mit=WU, bo=WU, ti=H), sfx=[("sparkle", 0.3), ("sparkle", 1.2)], pop=["♥", 900, 330]),
    L("S4", "mit", "Chồng ơi coi nè, hai tay mình nở ra trái tim luôn.", 0.4, emo=dict(mit=H, bo=HN), mood="nung"),
    L("S4", "ti", "Em đem ra chợ bán thử nha. Hai ngàn một trái tim.", 0.3, emo=dict(ti=H, bo=WW), mood="vui"),
    L("S4", "bo", "Bột nở, vòng mất. Đành đi hỏi người lớn.", 0.4, emo=dict(bo=D), mood="don"),

    # ===== 5. Tạp hóa
    L("S5", "ba", "Anh thương... anh thương... ăn cơm chưa.", 0.3, set="grocery2", cam="push", nhac="nhe", am="hum", card="TIỆM BÀ TƯ", tr="fade", cast=dict(ba=P(420), bo=P(900), tu=P(1460)), cos=dict(ba="main", bo="home", tu="main"),
      emo=dict(ba=D, bo=N, tu=HF), props=[PR("news", on="ba", dx=0, dy=295, s=0.85), PR("greens", on="tu", dx=-150, dy=250)], mood="don"),
    L("S5", "ba", "Anh thương... tiền điện tháng này.", 0.4, emo=dict(ba=WW, bo=("half", "up")), mood="don"),
    L("S5", "ba", "Cậu Bo, lại đây. Đo tay người ta mà người ta hổng hay, làm sao?", 0.3, emo=dict(ba=W, bo=N), go=dict(bo=P(800)), mv=0.8, mood="nghi"),
    L("S5", "bo", "Trời, con cũng đang chết vì chuyện đó. Chú đo ai?", 0.3, emo=dict(bo=WU), mood="hoang"),
    L("S5", "ba", "Đo giùm... một người bạn. Bạn hay lặt rau.", 0.3, emo=dict(ba=("down", "up"), bo=("half", "up")), mood="diu"),
    Z("S5", 1.9, "(Bó rau rớt cái bịch. Bà Tư giả bộ ngoáy tai)", props=[PR("news", on="ba", dx=0, dy=295, s=0.85), PR("greens", at=[1300, 640], to=[1300, 800])], emo=dict(tu=WU), anim=dict(tu="shiver"), sfx=[("hit", 0.9)]),
    L("S5", "bo", "Bà Tư ơi, có cách nào đo tay êm êm hông bà?", 0.3, emo=dict(bo=H, tu=HF), anim=dict(tu=""), go=dict(bo=P(960)), mv=0.8, mood="diu"),
    L("S5", "tu", "Hả? Đo gạo hả?", 0.25, emo=dict(tu=("half", "up")), lean=dict(tu=-8), mood="vui"),
    L("S5", "bo", "Sao bà biết hũ gạo!", 0.25, emo=dict(bo=WW), anim=dict(bo="shiver"), sfx=[("gasp", 0.0)], pop=["!!!", 960, 310], mood="hoang"),
    L("S5", "tu", "Hũ gạo nào? Bà nói đong gạo. Cái thằng giấu đầu lòi đuôi.", 0.3, emo=dict(tu=A, bo=("down", "worry")), anim=dict(bo=""), lean=dict(tu=0), mood="lanh"),
    L("S5", "tu", "Muốn đo thì nắm tay. Đàn ông khờ là có tay mà hổng chịu nắm.", 0.3, emo=dict(tu=("half", "angry"), ba=WW, bo=WU), mood="diu"),
    L("S5", "ba", "Chiều nay... chợ... rau... bà đi hông?", 0.3, emo=dict(ba=("down", "worry")), go=dict(bo=P(820)), mv=0.6, anim=dict(ba="shiver"), mood="don"),
    L("S5", "tu", "Rủ cho đàng hoàng coi.", 0.4, emo=dict(tu=HU), mood="lanh"),
    L("S5", "ba", "Đi chợ chiều với tôi.", 0.4, emo=dict(ba=("open", "up")), anim=dict(ba=""), props=[PR("news", on="ba", dx=0, dy=330, s=0.6), PR("greens", at=[1300, 800])], sfx=[("heart", 0.2)], mood="diu"),
    L("S5", "tu", "Ừ. Có bấy nhiêu mà ấp úng nửa đời người.", 0.5, emo=dict(tu=H, ba=H, bo=H), pop=["♥", 940, 300], mood="nung"),

    # ===== 6. Chợ chiều
    L("S6", "mit", "Lâu lắm chồng mới dắt em đi chợ á. Nắm tay em đi nè.", 0.3, set="market", cam="push", nhac="vui", am="crowd", card="CHỢ CHIỀU", tr="wipe",
      cast=dict(ti=P(455, S), bo=P(700, S), mit=P(970, S), tu=P(1300, S), ba=P(1620, S)), cos=dict(ti="main", bo="home", mit="dress", tu="main", ba="main"),
      emo=dict(ti=H, bo=N, mit=H, tu=N, ba=W), props=[QUAY, hanh("bo", -150, 250), hanh("ba", 150, 250)], mood="nung"),
    L("S6", "bo", "Nắm liền. Nắm chặt cho khỏi ai giành.", 0.3, emo=dict(bo=H), go=dict(bo=P(760, S)), mv=0.6, lean=dict(bo=6, mit=-6), mood="diu"),
    L("S6", "ti", "Bánh trái tim hết sạch rồi chị ơi! Người ta đòi đặt thêm!", 0.3, emo=dict(ti=WU), anim=dict(ti="hop"), sfx=[("cash", 0.1)], mood="vui"),
    L("S6", "mit", "Trời, vậy là logo của em có người thương rồi.", 0.4, emo=dict(mit=H), anim=dict(ti=""), lean=dict(bo=0, mit=0), mood="vui"),
    L("S6", "ba", "Bà Tư... tôi... anh thương... bó rau này.", 0.3, emo=dict(ba=("down", "up"), tu=WU), anim=dict(ba="shiver"), props=[QUAY, hanh("bo", -150, 250), hanh("ba", 150, 250), PR("greens", on="ba", dx=-140, dy=240)], mood="don"),
    L("S6", "tu", "Thương thì trả tiền đi.", 0.4, emo=dict(tu=HF, ba=W), anim=dict(ba=""), mood="lanh"),
    Z("S6", 2.2, "(Mít nháy mắt. Hai ông cúi lựa hành, hai bà đổi chỗ)", emo=dict(mit=HU, tu=H, bo=("down", "none"), ba=("down", "none")), go=dict(mit=P(1300, S), tu=P(1000, S)), mv=1.6, props=[QUAY, hanh("bo", 150, 240), hanh("ba", -150, 240)], sfx=[("whoosh", 0.4), ("step", 0.6)]),
    L("S6", "bo", "Ủa, tay vợ bữa nay sao nhăn vậy ta?", 0.3, emo=dict(bo=("half", "up")), lean=dict(bo=6), mood="nghi"),
    L("S6", "tu", "Nhăn cái đầu mày!", 0.35, emo=dict(tu=A, bo=WW), anim=dict(tu="shiver"), lean=dict(bo=-8), sfx=[("bonk", 0.0)], pop=["BỐP!", 900, 300], mood="gian"),
    L("S6", "ba", "Tay bà bữa nay mướt quá. Anh thương... cọng hành.", 0.3, emo=dict(ba=H, mit=WU), anim=dict(tu=""), lean=dict(bo=0, ba=-6), mood="diu"),
    L("S6", "mit", "Chú Ba, con là Mít nè chú.", 0.4, emo=dict(mit=("half", "up"), ba=WW), lean=dict(ba=6), sfx=[("boing", 0.0)], mood="vui"),

    # ===== 7. Trú mưa
    Z("S7", 2.1, "(Sấm nổ, mưa đổ ào. Hai cọng hành trôi mất tiêu)", set="market_rain", cam="shake", nhac="nhe", am="rain", card="TRÚ MƯA", tr="flash",
      cast=dict(bo=P(360, S), ba=P(660, S), tu=P(1140, S), mit=P(1480, S)), cos=dict(bo="home", ba="main", tu="main", mit="dress"), emo=dict(bo=WW, ba=WW, tu=N, mit=W),
      props=[PR("scallion", at=[700, 880], to=[60, 960], rot=80, s=1.2), PR("scallion", at=[900, 930], to=[250, 1000], rot=110, s=1.2)], sfx=[("thunder", 0.0), ("splash", 0.8)]),
    L("S7", "tu", "Con biết nó mua cái gì rồi, phải hông?", 0.3, cam="drift", emo=dict(tu=("half", "up"), mit=WU, bo=D, ba=D), props=[], lean=dict(tu=8), mood="nghi"),
    L("S7", "tu", "Bà đi guốc trong bụng tụi bây.", 0.3, emo=dict(tu=HN), mood="diu"),
    L("S7", "mit", "Bà giữ kín giùm nha. Con thương cái mặt ảnh lúc tưởng con hổng biết.", 0.4, emo=dict(mit=H), lean=dict(mit=-6), mood="nung"),
    L("S7", "tu", "Con giả vờ, bà cũng giả vờ. Đàn bà mà.", 0.4, emo=dict(tu=HU, mit=H), lean=dict(tu=0, mit=0), sfx=[("sparkle", 0.6)], mood="vui"),
    L("S7", "ba", "Tôi thương... cái dù này quá.", 0.3, emo=dict(ba=("down", "up"), tu=WU), go=dict(ba=P(820, S)), mv=1.0, props=[PR("umbrella", on="ba", dx=130, dy=60)], mood="don"),
    L("S7", "tu", "Lần thứ năm rồi nha ông. Câu kia tôi chờ tới tháng mười hai thôi.", 0.3, emo=dict(tu=("half", "angry"), ba=WW), mood="lanh"),
    Z("S7", 2.2, "(Chú Ba che hết dù cho Bà Tư, mình đứng ướt nhẹp)", go=dict(ba=P(780, S)), mv=0.8, props=[PR("umbrella", at=[1080, 625], s=0.62), PR("drop", on="ba", dx=0, dy=-90, s=1.6)], emo=dict(tu=H, ba=HN, mit=H), sfx=[("heart", 0.6)]),

    # ===== 8. Ban công: cảnh lặng
    L("S8", "bo", "Vợ ơi, anh làm cái gì cũng vụng ha.", 0.4, set="balcony_night", cam="push", cf=[980, 560], cz=1.12, nhac="lang", am="night", card="BAN CÔNG · TỐI", tr="fade",
      cast=dict(bo=P(780, 0.72), mit=P(1380, 0.72)), cos=dict(bo="home", mit="home"), emo=dict(bo=D, mit=W), mood="buon"),
    L("S8", "mit", "Ai dám nói chồng em vụng?", 0.4, emo=dict(mit=("open", "angry")), go=dict(mit=P(1240, 0.72)), mv=0.8, mood="nung"),
    L("S8", "bo", "Anh. Muốn làm cho vợ một chuyện đẹp thiệt đẹp mà hổng xong.", 0.3, emo=dict(mit=W), mood="buon"),
    L("S8", "bo", "Hồi đó đã hổng lo được cho vợ. Giờ cũng vậy.", 0.6, emo=dict(bo=CR), mood="buon"),
    Z("S8", 2.1, "(Mít ngồi sát lại, dựa đầu lên vai chồng)", go=dict(mit=P(1080, 0.72)), mv=1.4, lean=dict(mit=-10), emo=dict(mit=HN, bo=D)),
    L("S8", "bo", "Thôi để anh khai luôn. Tiệm Ánh Vàng, anh đặt...", 0.2, emo=dict(bo=("down", "up")), mood="don"),
    Z("S8", 2.4, "(Mít bịt miệng chồng. Hai người nhìn nhau thiệt lâu)", go=dict(mit=P(1020, 0.72)), mv=0.4, lean=dict(mit=-4), emo=dict(bo=WU, mit=H), props=[PR("heart", at=[900, 270], s=1.6)], sfx=[("pop", 0.1), ("heart", 1.2)]),
    L("S8", "mit", "Đừng nói. Em thích chờ.", 0.4, props=[], go=dict(mit=P(1100, 0.72)), mv=0.8, emo=dict(bo=N), mood="diu"),
    L("S8", "bo", "Vợ hổng tò mò hả?", 0.4, emo=dict(bo=("open", "up")), mood="diu"),
    L("S8", "mit", "Tò mò muốn xỉu. Mà chờ chồng thì em chờ được.", 0.4, emo=dict(mit=H, bo=("happy", "worry")), lean=dict(mit=-8), mood="nung"),
    L("S8", "bo", "Chuyện này tốt lắm, tốt như...", 0.25, emo=dict(bo=H), mood="diu"),
    L("S8", "mit", "Cá kho của em. Biết rồi, nói hoài.", 0.7, emo=dict(mit=("half", "up"), bo=H), pop=["♥", 900, 320], mood="vui"),

    # ===== 9. Sợi chỉ đỏ
    L("S9", "mit", "Chồng cột lại cho em một lần đi.", 0.4, set="balcony_night", cam="push", cf=[960, 610], cz=1.25, nhac="am", am="night", tr="fade",
      cast=dict(bo=P(760, 0.72), mit=P(1160, 0.72)), cos=dict(bo="home", mit="home"), emo=dict(bo=N, mit=H), props=[PR("tin", on="mit", dx=110, dy=270), chi("mit", -190, 240, 1.2)], mood="diu"),
    L("S9", "bo", "Chỉ gì mà cũ xì vậy vợ?", 0.3, emo=dict(bo=("half", "up")), mood="nghi"),
    L("S9", "mit", "Nhìn kỹ coi.", 0.3, emo=dict(mit=HN), mood="diu"),
    Z("S9", 2.2, "(Bo cầm sợi chỉ, sững người)", props=[PR("tin", on="mit", dx=110, dy=270), chi("bo", 170, 240, 1.2)], emo=dict(bo=WU, mit=H), sfx=[("sparkle", 0.4)]),
    L("S9", "bo", "...Sợi hồi đám cưới. Vợ còn giữ hả?", 0.4, emo=dict(bo=("open", "worry")), mood="buon"),
    L("S9", "mit", "Chiếc nhẫn đầu tiên của em mà, bỏ sao được.", 0.6, emo=dict(mit=H, bo=CR), mood="diu"),
    Z("S9", 2.4, "(Bo quấn chỉ quanh ngón vợ, tay run run)", go=dict(bo=P(820, 0.72), mit=P(1120, 0.72)), mv=1.2, lean=dict(bo=8, mit=-6), props=[PR("tin", on="mit", dx=110, dy=270), chi("mit", -180, 250, 1.0), PR("drop", on="bo", dx=60, dy=40)], emo=dict(bo=CR, mit=HN), anim=dict(bo="shiver"), sfx=[("heart", 0.8)]),
    L("S9", "mit", "Mưa tạnh rồi mà sao tay em ướt ta?", 0.3, anim=dict(bo=""), emo=dict(mit=("open", "up")), mood="nung"),
    L("S9", "bo", "Nước mưa còn đọng đó vợ.", 0.4, emo=dict(bo=("happy", "worry")), props=[PR("tin", on="mit", dx=110, dy=270), chi("mit", -180, 250, 1.0)], mood="diu"),
    Z("S9", 1.9, "(Bo bấm móng tay làm dấu, mèo mù vớ cá rán)", emo=dict(bo=WU, mit=HF), pop=["✓", 960, 320], sfx=[("ding", 0.2)]),
    L("S9", "bo", "Vợ ơi, anh thương vợ nhất trần đời.", 0.3, emo=dict(bo=H, mit=H), mood="diu"),
    L("S9", "mit", "Em cũng vậy. Thương cái ông vụng nhất xóm.", 0.7, emo=dict(mit=H), lean=dict(mit=-10), pop=["♥", 960, 300], mood="nung"),

    # ===== 10. Đêm: Mít đo chồng
    Z("S10", 1.6, None, set="bedroom", cam="push", nhac="len", am="night", card="NỬA ĐÊM", tr="fade", cast=dict(bo=P(520, S), mit=P(1060, S)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=HN, mit=HU), anim=dict(bo="sleep"), props=[CHAN, PR("zzz", on="bo", dx=110, dy=-130, s=1.5), vong("mit", -170, 220)], sfx=[("snore", 0.2)]),
    L("S10", "mit", "Tới phiên chồng nha. Nằm yên cho em.", 0.3, go=dict(mit=P(900, S)), mv=1.2, anim=dict(mit="sneak"), mood="nung"),
    Z("S10", 2.2, "(Mít xỏ vòng đo. Bo nắm luôn tay vợ, ngủ tiếp)", anim=dict(mit=""), props=[CHAN, PR("zzz", on="bo", dx=110, dy=-130, s=1.5), vong("bo", 200, 230)], emo=dict(mit=H), sfx=[("tick", 0.4), ("tick", 0.9), ("heart", 1.6)]),
    L("S10", "mit", "Bác Vàng ơi, bác làm thêm cho con một chiếc nữa.", 0.3, props=[CHAN, PR("zzz", on="bo", dx=110, dy=-130, s=1.5), PR("phone", on="mit", dx=150, dy=130, s=0.75)], emo=dict(mit=H), mood="diu"),
    L("S10", "vang", "Trời đất, nửa đêm! Cho ai nữa?", 0.3, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", phone=True),
    L("S10", "mit", "Cho chồng con. Bác đừng nói ảnh nha.", 0.3, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", mood="nung"),
    L("S10", "vang", "Chồng dặn giấu vợ, vợ dặn giấu chồng. Tui mệt tim quá.", 0.4, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", phone=True),
    L("S10", "vang", "Rồi khắc chữ gì?", 0.4, scr="gold", scrn="Tiệm Ánh Vàng", scrw="vang", phone=True),
    Z("S10", 2.2, "(Mít che miệng thì thầm vô máy...)", go=dict(mit=P(940, S)), mv=0.6, emo=dict(mit=("happy", "worry")), lean=dict(mit=8), sfx=[("heart", 1.0)]),
    L("S10", "vang", "Chà. Ổng đọc chữ này chắc ổng khóc.", 0.4, emo=dict(mit=H), phone=True),
    L("S10", "bo", "Vợ hổng hay gì hết...", 0.4, emo=dict(mit=WU), lean=dict(mit=0), mood="diu"),
    L("S10", "mit", "Ừa, em hổng hay gì hết. Ngủ đi chồng yêu.", 0.4, emo=dict(mit=H), mood="nung"),
    Z("S10", 2.2, "(Mít cột sợi chỉ đỏ lên ngón chồng, rồi rúc vô ngủ)", go=dict(mit=P(850, S)), mv=1.2, lean=dict(mit=-10), props=[CHAN, PR("zzz", on="bo", dx=110, dy=-130, s=1.5), chi("bo", 190, 240, 1.1)], emo=dict(mit=HN), sfx=[("sparkle", 0.5)]),

    # ===== 11. Công ty, thứ hai
    Z("S11", 1.6, None, set="office_boss", cam="push", nhac="nhe", am="hum", card="SÁNG THỨ HAI", tr="fade", cast=dict(ha=P(700, 0.6), bo=P(1420, 0.6)), cos=dict(ha="main", bo="work"),
      emo=dict(ha=H, bo=W), props=[PR("cookie", on="ha", dx=0, dy=90, s=0.9), PR("folder", on="ha", dx=170, dy=240), chi("bo", -100, 260, 0.8)], sfx=[("crush", 0.3)]),
    L("S11", "ha", "Báo cáo bốn giờ năm mươi chín của cậu, tôi đọc hai lần.", 0.3, props=[PR("folder", on="ha", dx=170, dy=240), chi("bo", -100, 260, 0.8)], emo=dict(ha=HF, bo=WW)),
    L("S11", "ha", "Từ hôm nay, tôi muốn cậu làm trưởng nhóm.", 0.4, emo=dict(ha=H, bo=WU), sfx=[("ding", 0.6)]),
    Z("S11", 1.9, "(Bo đứng bật dậy, cười toe, bấm số gọi vợ)", emo=dict(bo=H), anim=dict(bo="hop"), props=[PR("folder", on="ha", dx=170, dy=240), chi("bo", -100, 260, 0.8), PR("phone", on="bo", dx=150, dy=220, s=0.85)], sfx=[("sparkle", 0.3), ("beep", 1.2)], pop=["!", 1420, 300]),
    L("S11", "ha", "Khoan. Lửa thử vàng, gian nan thử sức.", 0.3, anim=dict(bo=""), emo=dict(ha=("half", "angry"), bo=WW), sfx=[("freeze", 0.0)]),
    L("S11", "bo", "Vàng gì ạ? Sếp cũng biết chuyện vàng hả?", 0.3, emo=dict(bo=WU), anim=dict(bo="shiver"), mood="hoang"),
    L("S11", "ha", "Tôi nói công việc. Tháng mười hai cậu đi công tác liên tục.", 0.3, anim=dict(bo=""), emo=dict(ha=N, bo=W)),
    L("S11", "ha", "Chuyến đầu vào tuần thứ hai. Mai trả lời tôi.", 0.3, emo=dict(bo=WW)),
    Z("S11", 2.2, "(Sếp ra ngoài. Điện thoại Bo reo: vợ gọi)", go=dict(ha=P(-450, 0.6)), mv=1.6, emo=dict(bo=D), sfx=[("step", 0.2), ("ring", 1.6)], props=[chi("bo", -100, 260, 0.8), PR("phone", on="bo", dx=150, dy=220, s=0.85)]),
    L("S11", "mit", "Chồng ơi, tuần thứ hai tháng mười hai nhớ để trống nha.", 0.4, scr="wife", scrn="Vợ yêu", scrw="mit", phone=True, mood="nung", nhac="lang"),
    L("S11", "mit", "Em để dành tiền đặt bàn rồi. Kỷ niệm cưới mình đó.", 0.3, scr="wife", scrn="Vợ yêu", scrw="mit", phone=True, mood="nung"),
    Z("S11", 2.6, "(Bo nhìn sợi chỉ trên tay mình thiệt lâu)", emo=dict(bo=CR), sfx=[("heart", 0.6), ("heart", 1.8)], props=[chi("bo", -100, 230, 1.3), PR("phone", on="bo", dx=150, dy=220, s=0.85)]),
    L("S11", "bo", "...Ừ. Anh nhớ mà.", 3.4, emo=dict(bo=("happy", "worry")), mood="buon", endq="TẬP SAU: BO CHỌN GHẾ TRƯỞNG NHÓM HAY NGÀY KỶ NIỆM?"),
]
# tiếng bước chân cho các lần di chuyển
for _l in PHIM:
    if _l.get("go") and not _l.get("sfx"):
        _l["sfx"] = [("step", 0.1)]

# ===== NHỊP VÀ CẢM XÚC TỪNG CÂU (tools/dien.py đọc nhiều lần rồi chọn).
# Theo số dòng trong ảnh xem trước: (nghỉ sau câu, âm lượng %, {khoá thêm}).
# Khoảng lặng giữa hai câu = nghỉ sau câu + 0.15 giây; số âm là nói chen vào liền.
def _(*g, cue=None, mood=None): return dict(nghi=list(g) or None, **({"cue": cue} if cue else {}), **({"mood": mood} if mood else {}))
NHIP = {
    1: (0.5, 0, _(0.6, cue=None)), 2: (0.05, 12, _()), 4: (-0.05, 0, _()), 6: (0.2, 0, _()), 7: (0.35, 0, _()), 8: (0.1, 0, _()),
    9: (0.3, 0, _()), 10: (0.35, 0, _(cue="cuoi")), 11: (0.5, -8, _()), 13: (0.8, 0, _(0.5)),
    15: (0.45, 0, _(0.45)), 16: (0.2, -8, _(mood="hoang")), 17: (0.6, 0, _()), 19: (0.4, 0, _(0.45)),
    21: (0.1, 0, _()), 22: (0.35, 10, _(0.25)), 23: (0.65, 0, _()), 24: (0.6, -8, _(0.75)),
    26: (0.4, -35, _(0.45)), 28: (0.6, -30, _(0.8, 0.8)), 29: (0.3, -30, _()), 31: (0.5, -10, _(0.5, cue="thodai")), 32: (0.4, 12, _()),
    33: (0.35, 0, _(0.35)), 34: (0.15, 0, _()), 35: (0.1, 0, _()), 38: (-0.05, 0, _()), 39: (-0.05, 20, _()), 40: (0.3, 0, _()),
    42: (0.25, 0, _()), 43: (0.2, 0, _()), 44: (0.5, -10, _(0.5)),
    45: (0.6, 0, _(0.75, 0.75)), 46: (0.45, 0, _(0.8)), 47: (0.1, 0, _()), 48: (0.35, 0, _()), 49: (0.5, -12, _(0.75, 0.45)),
    51: (0.25, -8, _()), 52: (-0.1, 8, _()), 53: (0.45, 20, _()), 54: (0.45, 0, _(0.45, 0.3)), 55: (0.7, 0, _(0.5)),
    56: (0.5, -8, _(0.7, 0.65, 0.65)), 57: (0.7, 0, _()), 58: (0.8, 12, _(mood="gian")), 59: (0.7, -5, _(0.6)),
    60: (0.05, 0, _()), 61: (0.15, 0, _()), 62: (0.3, 12, _(0.3)), 63: (0.45, 0, _()), 64: (0.25, -5, _(0.7, 0.6, 0.7)), 65: (0.5, 0, _()),
    67: (-0.1, 0, _()), 68: (0.7, 30, _()), 69: (-0.05, 0, _(0.45, 0.75)), 70: (0.6, 0, _()),
    72: (0.45, -5, _()), 73: (0.25, 0, _()), 74: (0.35, -8, _()), 75: (0.4, 0, _()), 76: (0.45, 0, _(0.85)), 77: (0.6, 0, _(0.45)),
    79: (0.5, -18, _()), 80: (0.25, 8, _(mood="gian")), 81: (0.6, -15, _(0.55)), 82: (1.2, -22, _(0.8, cue="thodai")),
    84: (-0.1, -10, _(0.4)), 86: (0.6, -28, _(0.7, mood="diu")), 87: (0.3, -20, _()), 88: (0.5, -10, _(0.45)),
    89: (-0.12, 0, _()), 90: (0.7, 0, _(0.3, cue="cuoi")),
    91: (0.4, -10, _()), 92: (0.3, -5, _()), 93: (0.5, -18, _()), 95: (0.9, -20, _(0.35)), 96: (1.2, -15, _()),
    98: (0.5, -10, _()), 99: (0.3, -20, _()), 101: (0.8, -12, _()), 102: (0.9, -5, _(0.6, cue="cuoi")),
    104: (0.4, -25, _()), 106: (0.2, -20, _()), 107: (0.15, 15, _(mood="gian")), 108: (0.2, -20, _()), 109: (0.4, 0, _(0.45)), 110: (0.2, 0, _()),
    112: (0.8, -5, _(0.6)), 113: (0.7, -35, _()), 114: (0.6, -25, _(0.55)),
    117: (0.5, 0, _()), 118: (0.3, 0, _()), 120: (0.15, 8, _(0.6)), 121: (0.2, 0, _(0.35)), 122: (0.35, 0, _()), 123: (0.6, 0, _(0.5)),
    125: (0.45, 0, _()), 126: (1.0, -5, _(0.45)), 128: (3.4, -22, _(0.9)),
}
for _i, _l in enumerate(PHIM, 1):
    if not _l.get("text"): continue
    _pad, _vol, _them = NHIP[_i]
    _l.update(dien=True, pad=_pad, vol=f"{_vol:+d}%", **_them)
