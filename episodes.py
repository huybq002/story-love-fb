"""6 tap, moi tap MOT DINH DANG khac nhau (khong con khuon A-B-C-D-E):
 ep1 game show | ep2 goi dien chia doi man hinh | ep3 hai hinh the chat, gan nhu khong thoai | ep4 trinh tham doc thoai noi tam |
 ep5 diep vien nua dem (thi tham) | ep6 dung phim nhieu moc gio roi dao vai.
Moi canh tu khai bao khung hinh tren dong dau tien cua canh: set, cam, h/w=[x,y,scale] hoac [x0,y0,s0,x1,y1,s1], card, tr, ...
Chu y: tranh dau '...' (edge-tts loi)."""
VOICE = {
    "w": dict(rate="+0%", pitch="+8Hz", vol="+0%"),
    "h": dict(rate="-5%", pitch="-12Hz", vol="+0%"),
    "g": dict(rate="+0%", pitch="+0Hz", vol="+0%"),
}
HOST = dict(rate="+8%", pitch="+22Hz", vol="+15%")
SWEET_W = dict(rate="+0%", pitch="+20Hz", vol="+0%")
FAST_H = dict(rate="+25%", pitch="+10Hz", vol="+10%")
SAD_H = dict(rate="-25%", pitch="-20Hz", vol="-10%")
FLAT_H = dict(rate="-10%", pitch="-12Hz", vol="+0%")
FLAT_W = dict(rate="-8%", pitch="+4Hz", vol="-5%")
WH_H = dict(rate="-12%", pitch="-8Hz", vol="-35%")
WH_W = dict(rate="-12%", pitch="+8Hz", vol="-35%")
NARR = dict(rate="-6%", pitch="-18Hz", vol="-5%")
SOFT_H = dict(rate="-12%", pitch="-14Hz", vol="-10%")
SLEEP_H = dict(rate="-30%", pitch="-24Hz", vol="-25%")
CONF_H = dict(rate="+5%", pitch="-6Hz", vol="+10%")
WINDY_W = dict(rate="+8%", pitch="+22Hz", vol="+30%")
MUMBLE_H = dict(rate="-15%", pitch="-6Hz", vol="-5%")
SHOUT_W = dict(rate="+10%", pitch="+30Hz", vol="+40%")


def L(scene, who, text, pad=0.4, style=None, **kw):
    d = dict(scene=scene, who=who, text=text, pad=pad, **(style or VOICE[who]))
    d.update(kw)
    return d


def Z(scene, dur, cap=None, pad=0.0, **kw):
    """Dong cam: khong thoai, chi hinh + SFX + chu."""
    return dict(scene=scene, who="-", text="", dur=dur, pad=pad, cap=cap, **kw)


AMB = {("ep5", "A"): "night", ("ep5", "B"): "night", ("ep5", "E"): "night", ("ep6", "B"): "traffic", ("ep6", "D"): "night", ("ep1", "C"): "crowd", ("ep2", "C"): "hum",
       ("ep7", "B"): "wash", ("ep9", "A"): "rain", ("ep9", "B"): "rain", ("ep9", "C"): "rain", ("ep10", "A"): "car", ("ep10", "B"): "car", ("ep11", "A"): "night", ("ep11", "B"): "heart", ("ep11", "C"): "night"}

TWO_W, TWO_H = [300, 880, 0.88], [790, 880, 0.88]

EPISODES = {
    # ---------------------------------------------------------------- tap 1: GAME SHOW "Doan y vo" (chong chu dong, khong thua)
    "ep1": [
        L("A", "w", "Chào mừng đến chương trình Đoán Ý Vợ! Câu hỏi đầu tiên: em có mập lên không?", 0.35, HOST, set="gameshow", cam="push", w=[300, 880, 0.88], h=[790, 900, 0.8], card="ĐOÁN Ý VỢ", cardc="#ff9acb", tr="fade", eW="happy", bW="up", eH="wide", bH="worry", mood="vui"),
        L("A", "h", "Cho anh gọi điện thoại cho người thân!", 0.3, FAST_H, eW="happy", eH="wide", bH="worry", mood="hoang"),
        L("A", "w", "Người thân của anh là em. Mười giây, bắt đầu!", 0.3, HOST, eW="happy", bW="up", eH="wide", bH="worry", sfx=[("ding", 1.9)], mood="vui"),
        L("B", "h", "Vậy anh hỏi ý kiến khán giả!", 0.5, FAST_H, set="quizclose", cam="push", h=[540, 820, 1.25], ah="shiver", dim=0.4, tr="wipe", cy=1800, eH="wide", bH="worry", sfx=[("tick", 0.1), ("tick", 0.9), ("tick", 1.7)], mood="hoang"),
        Z("C", 1.9, "Khán giả: ĐẸP! ĐẸP! ĐẸP!", set="audience", cam="shake", tr="flash", cy=1650, cs=82, cc="#ffe36a", sfx=[("cheer", 0.0)]),
        L("D", "h", "Đáp án cuối cùng: em là người đẹp nhất mà anh từng thấy.", 0.3, CONF_H, set="confetti", cam="push", w=[300, 880, 0.88], h=[790, 880, 0.88], tr="flash", eH="happy", bH="up", eW="happy", sfx=[("sparkle", 2.6)], mood="diu"),
        L("D", "w", "Chính xác! Anh thắng một ly trà sữa.", 0.35, SWEET_W, eW="happy", eH="happy", sfx=[("ding", 0.1)], mood="vui"),
        L("D", "h", "Vậy anh mời em hả?", 0.5, FLAT_H, eW="happy", eH="half", bH="worry", mood="nung"),
        L("E", "w", "Câu hỏi hai: tối nay mình ăn gì?", 0.3, SHOUT_W, set="question2", cam="slam", h=[540, 880, 1.2], tr="flash", eH="wide", bH="worry", sfx=[("buzz", 0.0)], mood="gian"),
        L("E", "h", "Cho anh đổi sang chương trình khác.", 1.0, SAD_H, eH="cry", bH="worry", mood="buon"),
    ],
    # ---------------------------------------------------------------- tap 2: GOI DIEN chia doi man hinh, chong noi doi vo dung truoc cua
    "ep2": [
        L("A", "w", "Anh ơi, anh đang ở đâu đó?", 0.3, None, set=["home_nightP", "office_deskP"], w=[540, 470, 0.8], h=[540, 440, 0.78], card="22:30", cardc="#9ad8ff", tr="fade", bW="worry", eW="open", mood="nung"),
        L("A", "h", "Anh đang trên đường về.", 0.4, FLAT_H, eH="half", bH="worry", sfx=[("type", 0.6)]),
        L("B", "w", "Sao em nghe tiếng bàn phím vậy?", 0.35, None, set=["home_nightP", "office_deskP"], w=[540, 470, 0.8], h=[540, 440, 0.78], ah="shiver", bW="up", eW="open", eH="wide", mood="nghi"),
        L("B", "h", "Đó là tiếng mưa rơi.", 0.35, FAST_H, eH="wide", bH="worry", sfx=[("type", 0.4)], mood="hoang"),
        L("B", "w", "Trời đâu có mưa mà?", 0.35, SWEET_W, eW="angry", bW="angry", eH="wide", mood="nghi"),
        L("B", "h", "Mưa đá.", 0.5, FAST_H, eH="wide", bH="worry", sfx=[("pop", 0.1)], mood="hoang"),
        L("C", "w", "Anh tới ngã tư nào rồi?", 0.3, None, set="lobby", cam="panR", w=[110, 980, 0.78, 560, 980, 0.78], aw="walk", hold="w", tr="wipe", eW="open", bW="up", mood="nghi"),
        L("C", "h", "Anh, anh sắp tới nơi rồi!", 0.3, FAST_H, phone=True, eW="open", bW="up", mood="hoang"),
        L("C", "w", "Anh nói dối dở quá. Em đang đứng ở sảnh công ty anh nè.", 0.5, SWEET_W, eW="happy", bW="up", sfx=[("ding", 2.2)], mood="gian"),
        L("D", "w", "Anh đi chậm quá, em tới trước rồi.", 0.3, None, set="corridor_door", cam="drift", w=[250, 940, 0.88], h=[830, 940, 0.88], tr="flash", eW="happy", eH="wide", bH="worry", sfx=[("knock", 0.0)], mood="vui"),
        L("D", "h", "Anh, anh đang tăng tốc!", 0.5, FAST_H, ah="hop", eH="wide", bH="worry", eW="happy", mood="hoang"),
        L("E", "w", "Thôi ăn cơm đi, em ngồi chờ anh làm xong.", 0.35, SWEET_W, set="office_night", cam="pull", w=[300, 860, 0.88], h=[790, 860, 0.88], tr="fade", eW="happy", eH="open", mood="diu"),
        L("E", "h", "Em chờ anh thật hả?", 0.3, None, eW="happy", eH="wide", bH="up", mood="nung"),
        L("E", "w", "Ừ. Nhưng lần sau nói thật nhé.", 0.3, SWEET_W, eW="happy", eH="wide", mood="diu"),
        L("E", "h", "Dạ. Anh thương em nhất.", 1.0, SOFT_H, eW="happy", eH="happy", mood="diu"),
    ],
    # ---------------------------------------------------------------- tap 3: HAI HINH THE CHAT, gan nhu khong thoai, chong chu dong, vo binh tinh
    "ep3": [
        L("A", "w", "Anh ơi, đóng giúp em cái đinh lên tường nhé.", 0.3, None, set="paintwall", cam="push", w=TWO_W, h=TWO_H, card="CHỦ NHẬT", cardc="#9be08a", tr="fade", eW="open", bW="up", mood="nung"),
        L("A", "h", "Để anh. Chuyện nhỏ!", 0.4, CONF_H, eH="happy", bH="up", eW="open", mood="vui"),
        Z("B", 1.6, "Lần 1: trúng ngón tay", set="paintwall", cam="slam", h=[540, 820, 1.3], ah="hop", cy=1500, cs=84, cc="#ffe36a", tr="cut", eH="wide", bH="worry", pop=["BỐP!", 540, 480], sfx=[("hit", 0.0), ("boing", 0.25)]),
        Z("C", 1.9, "Lần 2: trúng ống nước!", set="pipe_burst", cam="shake", tr="flash", cy=1500, cs=84, cc="#ffe36a", sfx=[("hit", 0.0), ("water", 0.15)]),
        L("D", "h", "Lần ba chắc không sao đâu.", 0.4, FAST_H, set="blackout", cam="still", w=[300, 900, 0.85], h=[790, 900, 0.85], eH="wide", eW="wide", bH="worry", bW="worry", tr="cut", sfx=[("power", 0.0)], mood="hoang"),
        L("D", "w", "Anh đừng đóng nữa!", 0.5, SHOUT_W, eW="angry", bW="angry", mood="gian"),
        L("E", "w", "Em dán cái móc xong rồi nè.", 0.3, SWEET_W, set="finalhook", cam="pull", w=TWO_W, h=TWO_H, tr="fade", eW="happy", eH="wide", bH="worry", mood="vui"),
        L("E", "h", "Em có cái đó từ bao giờ?", 0.3, FLAT_H, eH="wide", bH="worry", eW="happy", sfx=[("splash", 0.2)], mood="nghi"),
        L("E", "w", "Từ trước khi anh nói để anh.", 1.0, SWEET_W, eW="happy", eH="happy", mood="lanh"),
    ],
    # ---------------------------------------------------------------- tap 4: TRINH THAM, thoai noi tam cua chong, vo cung quen
    "ep4": [
        L("A", "w", "Anh nhớ hôm nay là ngày gì không?", 0.3, None, set="nook", cam="drift", w=[300, 830, 0.88], h=[790, 830, 0.88], card="SÁNG THỨ BA", cardc="#ffe36a", tr="fade", eW="happy", bW="up", mood="nung"),
        L("A", "h", "Hôm nay hả?", 0.4, FAST_H, eH="wide", bH="worry", eW="happy", mood="hoang"),
        L("B", "h", "Báo động đỏ. Phải đoán ra trước khi em nổi giận.", 0.4, NARR, set="nook", cam="slam", h=[540, 780, 1.4], dim=0.55, tr="wipe", cc="#9ad8ff", eH="wide", bH="worry", sfx=[("tick", 0.2), ("tick", 1.0)]),
        L("C", "h", "Manh mối một: em mặc váy đỏ. Manh mối hai: em nấu món cá kho.", 0.4, NARR, set="corkboard", cam="panR", tr="flash", cc="#ffe36a", sfx=[("type", 0.0)]),
        L("D", "h", "Ngày mười hai tháng mười hai. Không có gì đặc biệt cả!", 0.4, FAST_H, set="calpages", cam="push", tr="wipe", cc="#e84a4a", sfx=[("whoosh", 0.0), ("whoosh", 1.6)], mood="hoang"),
        L("E", "h", "Ngày mình gặp nhau!", 0.3, FAST_H, set="nook", cam="panL", w=[300, 830, 0.88], h=[790, 830, 0.88], tr="wipe", eH="wide", bH="worry", eW="half", mood="hoang"),
        L("E", "w", "Sai.", 0.4, FLAT_W, eW="half", eH="wide", sfx=[("buzz", 0.0)], mood="lanh"),
        L("E", "h", "Ngày cưới!", 0.3, FAST_H, eH="wide", bH="worry", eW="half", mood="hoang"),
        L("E", "w", "Cũng sai.", 0.5, FLAT_W, eW="half", sfx=[("buzz", 0.0)], mood="lanh"),
        L("F", "w", "Thật ra em cũng quên mất.", 0.4, SWEET_W, set="candle", cam="push", w=[300, 890, 0.88], h=[790, 890, 0.88], tr="fade", eW="open", bW="worry", eH="wide", mood="diu"),
        L("F", "h", "Vậy hôm nay là ngày mình cùng quên.", 0.4, SOFT_H, eH="happy", eW="open", bW="worry", mood="diu"),
        L("F", "w", "Thế thì ăn mì gói mừng nhé.", 1.0, SWEET_W, eW="happy", eH="happy", sfx=[("ding", 0.1)], mood="vui"),
    ],
    # ---------------------------------------------------------------- tap 5: DIEP VIEN nua dem, hai nguoi cung len lut
    "ep5": [
        L("A", "h", "Nhiệm vụ: lấy miếng pizza cuối cùng.", 0.5, WH_H, set="hall_night", cam="panR", h=[160, 900, 0.7, 900, 900, 0.7], ah="sneak", tr="fade", cy=1450, eH="half", bH="worry", sfx=[("step", 0.0)]),
        L("B", "w", "Anh ngủ rồi, an toàn.", 0.5, WH_W, set="kitchen_dark", cam="panL", w=[920, 950, 0.7, 230, 950, 0.7], aw="sneak", tr="wipe", cy=1450, eW="half", bW="worry", sfx=[("step", 0.0)]),
        L("C", "h", "Em đi uống nước hả?", 0.35, WH_H, set="fridge_glow", cam="push", w=[790, 820, 1.0], h=[300, 820, 1.0], tr="flash", eH="wide", bH="worry", eW="wide", bW="worry", sfx=[("gasp", 0.0)]),
        L("C", "w", "Ừ. Còn anh?", 0.35, WH_W, eW="wide", eH="wide", bW="worry"),
        L("C", "h", "Anh cũng đi uống nước.", 0.5, WH_H, eH="wide", bH="worry", eW="wide"),
        Z("D", 2.0, "Chỉ còn đúng một miếng.", set="fridge_inside", cam="push", tr="cut", cy=1700, cs=74, cc="#e84a4a", sfx=[("sparkle", 0.2)]),
        L("E", "w", "Chia đôi nhé.", 0.4, WH_W, set="floorshare", cam="pull", w=[340, 950, 0.82], h=[760, 950, 0.82], tr="fade", eW="happy", eH="happy"),
        L("E", "h", "Ngày mai ăn kiêng.", 0.4, WH_H, eH="happy", eW="happy"),
        L("E", "w", "Ừ, ngày mai.", 1.0, WH_W, eW="happy", eH="happy", sfx=[("ding", 0.1)]),
    ],
    # ---------------------------------------------------------------- tap 6: DUNG PHIM nhieu moc gio, roi vai o cuoi
    "ep6": [
        L("A", "w", "Anh có yêu em không?", 0.3, SWEET_W, set="kitchen_am", cam="drift", w=[290, 860, 0.85], h=[790, 860, 0.85], card="7:00 SÁNG", cardc="#ffe36a", tr="fade", eW="open", bW="up", eH="wide", sfx=[("sizzle", 0.0)], mood="nung"),
        L("A", "h", "Có. Em đứng xa ra, trứng cháy rồi!", 0.5, FAST_H, eH="wide", bH="worry", eW="open", mood="hoang"),
        L("B", "w", "Anh có yêu em không?", 0.3, WINDY_W, set="ride", cam="hand", w=[320, 860, 0.78], h=[740, 840, 0.78], card="12:30 TRƯA", cardc="#9ad8ff", tr="wipe", eW="open", bW="up", eH="wide", sfx=[], mood="nung"),
        L("B", "h", "Có! Đang có xe tải!", 0.5, FAST_H, eH="wide", bH="worry", sfx=[("honk", 0.3)], mood="hoang"),
        L("C", "w", "Anh có yêu em không?", 0.3, None, set="bath", cam="push", h=[540, 780, 1.25], w=[930, 1100, 0.5], card="9:00 TỐI", cardc="#ffb3c1", tr="wipe", eW="open", bW="up", eH="half", bH="worry", mood="don"),
        L("C", "h", "Cóoơ ừ ừ.", 0.6, MUMBLE_H, eH="half", bH="worry"),
        L("D", "w", "Anh có yêu em không?", 0.4, WH_W, set="bed3am", cam="still", w=[300, 880, 0.85], h=[780, 880, 0.85], ah="sleep", card="3:00 SÁNG", cardc="#7dffb0", tr="wipe", eW="wide", bW="up", eH="happy", mood="don"),
        L("D", "h", "Có. Khò khò.", 0.6, SLEEP_H, eH="happy", sfx=[("snore", 0.1)]),
        L("E", "h", "Em ơi, em có yêu anh không?", 0.4, None, set="tvcorner", cam="drift", h=[300, 930, 0.85], w=[790, 930, 0.85], lookH=[22, 0], lookW=[0, -28], card="SÁNG HÔM SAU", cardc="#ffe36a", tr="fade", eH="open", bH="worry", eW="half", mood="nung"),
        L("E", "w", "Ừ ừ.", 0.5, FLAT_W, eW="half", eH="open", bH="worry", mood="lanh"),
        L("E", "h", "Em nghe anh hỏi chưa?", 0.4, None, eH="wide", bH="worry", eW="half", mood="don"),
        L("E", "w", "Đợi em xem hết tập này đã.", 0.6, FLAT_W, eW="half", eH="down", bH="worry", mood="lanh"),
        L("F", "h", "Thì ra cảm giác nó như vậy.", 0.7, SOFT_H, set="tvcorner", cam="slam", h=[540, 860, 1.3], w=[940, 1250, 0.5], lookW=[-18, 0], tr="cut", eH="half", bH="worry", eW="open", mood="diu"),
        L("F", "w", "Anh vừa nói gì cơ?", 0.4, SWEET_W, eW="wide", eH="half", bH="worry", mood="nung"),
        L("F", "h", "Anh yêu em.", 1.0, SOFT_H, eH="happy", eW="happy", sfx=[("ding", 0.1)], mood="diu"),
    ],
    # ---------------------------------------------------------------- tap 7 (v2): BAN TIN (hook: tat quay trong may giat; dao chieu: tat nam trong tui phong vien)
    "ep7": [
        L("H", "w", "Tin nóng: một chiếc tất mất tích bí ẩn trong đêm!", 0.2, None, set="sockspin", cam="push", hook="TẤT ĐI ĐÂU?", tr="flash", sfx=[("slap", 0.0), ("wash", 0.3)]),
        L("A", "w", "Phóng viên Bo, anh ăn tối chưa?", 0.2, None, set="newsdesk", cam="push", w=[540, 900, 0.92], card="BẢN TIN 19 GIỜ", cardc="#ff9a9a", tr="wipe", eW="happy", bW="up", mood="vui", sfx=[("ding", 0.0)]),
        Z("A", 1.2, None, eW="happy", bW="up", pop=["♥", 760, 760]),
        L("A", "h", "Em hỏi trực tiếp luôn hả? Anh chưa ăn.", 0.25, None, phone=True, eH="happy", bH="up"),
        L("B", "h", "Tôi đang ở trước máy giặt, nghi phạm đang xoay rất nhanh!", 0.25, None, set="livewash", cam="hand", h=[790, 900, 0.9], ah="shiver", tr="flash", eH="wide", bH="worry", mood="hoang", sfx=[("wash", 0.2)]),
        L("B", "w", "Anh có thấy dấu vân tay nào không?", 0.25, None, mood="nghi"),
        L("B", "h", "Không. Chỉ có một cái tất đang bơi.", 0.25, None, eH="open", bH="worry"),
        Z("B", 1.3, None, eH="wide", bH="worry", sfx=[("splash", 0.0)]),
        L("B", "w", "Bo! Anh có sao không?", 0.3, None, mood="hoang"),
        L("B", "h", "Anh ổn. Có điều chỉ còn một chiếc tất, và nó là tất của anh.", 0.3, None, eH="open", bH="worry", sfx=[("pop", 3.0)]),
        L("C", "w", "Vậy chiếc tất kia nằm ở đâu?", 0.25, None, set="newsend", cam="push", w=[300, 880, 0.88], h=[790, 900, 0.88], tr="wipe", eW="angry", bW="angry", eH="wide", bH="worry", mood="lanh", sfx=[("buzz", 0.0)]),
        Z("C", 1.5, None, eW="angry", bW="angry", eH="wide", bH="worry", pop=["TẤT!", 540, 640], sfx=[("pop", 0.1)]),
        L("C", "h", "Tôi xin rút lại bản tin.", 0.4, None, eH="cry", bH="worry", mood="buon"),
        L("D", "w", "Phạt: tuần này anh giặt, em phơi. Cùng nhau.", 0.3, None, set="newsend", cam="push", w=[430, 880, 0.9], h=[660, 900, 0.9], tr="fade", eW="happy", bW="up", eH="happy", bH="up", mood="diu", sfx=[("sparkle", 1.8)]),
        Z("D", 1.8, None, eW="happy", eH="happy", pop=["♥", 540, 640], endq="Nhà bạn ai giặt, ai phơi đồ?"),
    ],
    # ---------------------------------------------------------------- tap 8 (v2): PHIEN TOA (hook: bua CHAT; dao chieu: nhan chung la loi yeu cua tham phan)
    "ep8": [
        L("A", "w", "Bị cáo Bo, anh có nhận tội không?", 0.2, None, set="courtroom", cam="push", w=[540, 760, 0.82], h=[540, 1370, 0.66], hook="5 NGÀY CHƯA RỬA CHÉN", eW="angry", bW="angry", eH="open", bH="worry", mood="lanh", sfx=[("gavel", 0.0)]),
        L("A", "h", "Tôi xin phản đối!", 0.2, None, eH="wide", bH="worry", ah="hop", eW="angry", bW="angry", mood="hoang", sfx=[("gasp", 0.0)]),
        L("A", "w", "Phản đối vì lý do gì?", 0.25, None, eW="angry", bW="angry", eH="wide", mood="nghi"),
        L("A", "h", "Vì anh có nhân chứng.", 0.35, None, eH="happy", bH="up", eW="wide"),
        L("B", "w", "Mời nhân chứng.", 0.25, None, set="fridge_note", cam="push", h=[160, 900, 0.78], w=[920, 900, 0.78], tr="wipe", eW="angry", bW="angry", eH="happy", bH="up", sfx=[("gavel", 0.0)]),
        Z("B", 1.1, None, eH="happy", bH="up", eW="wide", sfx=[("pop", 0.1)]),
        L("B", "h", "Ngày một. Em viết: để đó, anh yêu, hôm nay em rửa.", 0.3, None, eH="happy", bH="up", eW="wide", sfx=[("ding", 3.2)]),
        Z("B", 1.4, None, eW="happy", bW="worry", eH="happy", pop=["♥", 860, 700], sfx=[("sparkle", 0.1)]),
        L("B", "w", "Phản đối của bị cáo, được chấp nhận.", 0.3, None, eW="happy", bW="up", eH="happy", mood="diu"),
        L("B", "h", "Vậy tôi vô tội!", 0.3, None, eH="happy", bH="up", eW="happy", ah="hop", mood="vui"),
        L("C", "w", "Nhưng từ ngày hai đến ngày năm, tờ giấy không còn nữa.", 0.25, None, set="dishtower", cam="drift", w=[925, 900, 0.76], h=[150, 900, 0.76], tr="flash", eW="angry", bW="angry", eH="wide", bH="worry", mood="nghi", sfx=[("dish", 3.4)]),
        L("C", "h", "Anh quên đọc, vì anh bận ngắm em rửa chén.", 0.3, None, eH="happy", bH="up", eW="wide", mood="diu"),
        Z("C", 1.2, None, eW="happy", bW="up", eH="happy", pop=["CỐC!", 540, 700], sfx=[("bonk", 0.1)]),
        L("D", "w", "Phiên tòa bế mạc. Án phạt: cùng rửa.", 0.25, None, set="sinkwash", cam="push", h=[450, 880, 0.9], w=[650, 880, 0.9], tr="fade", eW="happy", bW="up", eH="happy", mood="diu", sfx=[("gavel", 0.2), ("water", 1.8)]),
        Z("D", 1.6, None, eW="happy", eH="happy", pop=["♥", 540, 640], sfx=[("pop", 0.3)]),
        L("D", "h", "Anh nhận án. Tù chung thân nhé?", 0.4, None, eH="happy", bH="up", eW="happy", mood="vui", sfx=[("gavel", 2.4)]),
        Z("D", 1.2, None, eW="happy", eH="happy", endq="Nhà bạn ai rửa chén nhiều hơn?"),
    ],
    # ---------------------------------------------------------------- tap 9 (v2): PHIM CAM (hook: tieng set + loi hua; dao chieu: Mit co du tu sang)
    "ep9": [
        Z("A", 2.2, "Chiều mưa. Em đứng chờ anh.", set="eave_rain", cam="push", w=[360, 900, 0.9], bw=True, hook="MỘT LỜI HỨA DƯỚI MƯA", tr="flash", cc="#ffe36a", eW="open", bW="worry", sfx=[("thunder", 0.0)]),
        Z("A", 1.6, None, eW="happy", bW="up", pop=["♥", 460, 640], sfx=[("pop", 0.3)]),
        Z("A", 2.2, "Anh đã hứa đón em.", cc="#ff8ac8", eW="half", bW="worry"),
        Z("A", 1.0, None, eW="half", bW="worry"),
        Z("B", 2.2, "Anh mang dù rồi mà!", set="street_run", cam="hand", h=[100, 960, 0.9, 900, 960, 0.9], ah="walk", bw=True, tr="wipe", cc="#7ad0ff", eH="wide", bH="worry", sfx=[("wind", 0.0), ("thunder", 0.8)]),
        Z("B", 1.6, None, eH="wide", bH="worry", sfx=[("splash", 0.4), ("boing", 0.9)]),
        Z("B", 2.2, "Dù đang bay về phía chân trời.", cc="#ffe36a", eH="cry", bH="worry"),
        Z("B", 1.0, None, eH="cry", bH="worry"),
        Z("C", 2.0, "Em có dù từ sáng.", set="shared_umb", cam="push", w=[400, 900, 0.9, 440, 900, 0.9], h=[700, 900, 0.9, 660, 900, 0.9], bw=True, tr="flash", cc="#ff8ac8", eW="happy", bW="up", eH="wide", bH="worry"),
        Z("C", 2.0, "Sao em không nói sớm?", cc="#7ad0ff", eW="happy", eH="happy", bH="up"),
        Z("C", 2.2, "Vì em muốn xem anh chạy.", cc="#ff8ac8", eW="happy", eH="happy", sfx=[("sparkle", 0.3)]),
        Z("C", 2.0, None, eW="happy", eH="happy", pop=["♥", 540, 560]),
        Z("C", 2.6, "Hai người ướt, một chiếc dù, không ai than.", cc="#ffe36a", eW="happy", eH="happy"),
        Z("C", 1.8, "HẾT ♥", cc="#ffe36a", eW="happy", eH="happy", endq="Bạn nói sớm về cái dù hay giữ bí mật?"),
    ],
    # ---------------------------------------------------------------- tap 10 (v2): GPS = giong vo (hook: GPS goi anh yeu; dao chieu: GPS noi cau chua thu)
    "ep10": [
        L("A", "g", "Anh yêu, quẹo phải.", 0.2, None, set="car_int", cam="hand", w=[790, 900, 0.88], h=[300, 900, 0.88], hook="GPS NÀY NÓI GIỌNG VỢ", tr="flash", eH="wide", eW="open", sfx=[("nav", 0.0)]),
        L("A", "h", "Sao GPS giống giọng em?", 0.2, None, eH="wide", bH="worry", mood="hoang"),
        L("A", "w", "Em cài đó. Để anh nghe lời em cả ngày.", 0.25, None, eW="happy", bW="up", eH="wide", mood="vui"),
        L("A", "h", "Anh biết đường tắt.", 0.2, None, eH="wide", bH="worry", eW="angry", mood="hoang", sfx=[("honk", 0.3)]),
        L("A", "g", "Em bảo quẹo phải mà.", 0.25, None, eH="wide", eW="angry", sfx=[("nav", 0.0)]),
        L("A", "w", "Em thề em không thu câu đó.", 0.3, None, eW="wide", bW="worry", eH="wide", bH="worry"),
        L("B", "g", "Đang tính lại lộ trình. Anh yêu, quay đầu.", 0.2, None, set="rotary", cam="drift", tr="wipe", sfx=[("nav", 0.0), ("honk", 1.8)]),
        L("B", "w", "Một, hai, ba. Vòng thứ ba rồi nè.", 0.25, None, mood="vui"),
        L("B", "h", "Anh chỉ nghe lời em khi em gọi anh yêu thôi.", 0.25, None, mood="diu"),
        L("B", "g", "Anh yêu, quẹo phải.", 0.25, None, sfx=[("nav", 0.0)]),
        Z("B", 1.0, None, sfx=[("honk", 0.2), ("whoosh", 0.3)]),
        L("C", "g", "Bạn đã đến nơi. Anh yêu, em cũng yêu anh.", 0.25, None, set="market", cam="push", w=[790, 900, 0.88], h=[300, 900, 0.88], tr="flash", eW="wide", eH="wide", bH="up", sfx=[("nav", 0.0), ("ding", 2.2)]),
        L("C", "h", "Em thu câu này lúc nào vậy?", 0.25, None, eH="happy", bH="up", eW="wide"),
        L("C", "w", "Câu đó em chưa thu. GPS tự nói.", 0.3, None, eW="happy", bW="worry", eH="happy", mood="vui"),
        Z("C", 1.8, None, eW="happy", eH="happy", pop=["♥", 540, 640], sfx=[("sparkle", 0.2)]),
        L("C", "g", "Anh yêu, quẹo phải.", 0.4, None, eW="happy", eH="happy", sfx=[("nav", 0.0)], endq="Bạn muốn GPS nói bằng giọng ai?"),
    ],
    # ---------------------------------------------------------------- tap 11 (v2): KINH DI NHAI (hook: bong den tren tuong; dao chieu: con gian thu hai, chong bao ve vo)
    "ep11": [
        Z("H", 1.5, None, set="shadowwall", cam="push", hook="CÓ GÌ ĐÓ TRONG NHÀ BẾP", tr="flash", sfx=[("thunder", 0.0), ("heart", 0.4)]),
        L("A", "w", "Anh nghe thấy không? Có tiếng gì đó.", 0.25, WH_W, set="bedroom_moon", cam="push", w=[790, 900, 0.85], h=[300, 900, 0.85], tr="flash", eW="wide", bW="worry", eH="wide", aw="shiver", mood="hoang", sfx=[("heart", 0.2)]),
        L("A", "h", "Em ở yên đây, anh đi xem.", 0.25, WH_H, eH="half", bH="worry", eW="wide", mood="diu"),
        Z("A", 1.3, None, eW="wide", bW="worry", eH="half", bH="worry", sfx=[("squeak", 0.2)]),
        L("A", "w", "Anh cẩn thận nhé.", 0.25, WH_W, eW="happy", bW="worry", eH="happy"),
        L("A", "h", "Nếu anh không về, em nhớ chuẩn bị bữa sáng.", 0.3, WH_H, eH="happy", bH="up", eW="wide"),
        Z("B", 1.4, None, set="hall_flash", cam="push", h=[540, 900, 0.9], ah="walk", tr="wipe", eH="wide", bH="worry", sfx=[("creak", 0.0), ("step", 0.2)]),
        L("B", "h", "Nếu anh không về, đừng mở tủ lạnh.", 0.3, WH_H, eH="wide", bH="worry", sfx=[("thunder", 1.5)]),
        Z("F", 1.7, None, set="hall_flash", cam="drift", w=[660, 900, 0.8], h=[430, 900, 0.8], tr="flash", eW="happy", bW="worry", eH="wide", bH="worry", pop=["♥", 540, 640], sfx=[("pop", 0.3)]),
        L("C", "w", "Anh đi trước nhé.", 0.25, WH_W, set="kitchen_roach", cam="drift", w=[740, 880, 0.88], h=[290, 980, 0.75], tr="flash", eW="half", bW="worry", eH="wide", bH="worry", ah="shiver", sfx=[("gasp", 0.0)]),
        L("C", "h", "Là con gián. Nó có cánh.", 0.25, WH_H, eH="cry", bH="worry", ah="shiver", mood="buon"),
        L("C", "w", "Vậy để em.", 0.35, None, eW="angry", bW="angry", mood="gian"),
        Z("D", 1.6, None, set="roach_hit", cam="shake", w=[740, 880, 0.88], h=[290, 980, 0.75], tr="flash", eW="angry", bW="angry", eH="wide", bH="worry", pop=["BỐP!", 540, 760], sfx=[("whoosh", 0.0), ("slap", 0.14)]),
        L("E", "w", "Xong rồi.", 0.3, None, set="roach2", cam="push", w=[740, 880, 0.88], h=[290, 980, 0.75], tr="wipe", eW="happy", bW="up", eH="happy", sfx=[("sparkle", 0.1)]),
        Z("E", 1.0, None, eW="happy", eH="wide", bH="worry", sfx=[("heart", 0.0)]),
        L("E", "h", "Anh bảo vệ em!", 0.2, None, eH="wide", bH="worry", ah="hop", eW="wide", sfx=[("boing", 0.0)]),
        L("E", "w", "Anh sợ nhất mà.", 0.3, None, eW="happy", bW="up", eH="wide", mood="vui"),
        L("E", "h", "Nên anh mới phải ôm em.", 0.5, None, eH="happy", bH="up", eW="happy", sfx=[("sparkle", 0.4)]),
        Z("E", 1.2, None, eW="happy", eH="happy", pop=["♥", 540, 640], endq="Nhà bạn ai đối phó với gián?"),
    ],
}

# ===================== TAP 12-16 (KICH-BAN-TAP-12-16.md)
NEWAMB = {("ep13", "A"): "crowd", ("ep13", "B"): "crowd", ("ep13", "C"): "crowd", ("ep13", "D"): "crowd", ("ep14", "A"): "hum", ("ep14", "B"): "hum", ("ep14", "C"): "hum", ("ep14", "D"): "hum",
          ("ep15", "A"): "night", ("ep15", "D"): "night", ("ep16", "A"): "night", ("ep16", "B"): "hum", ("ep16", "C"): "hum"}
AMB.update(NEWAMB)
WH = lambda who: dict(WH_W if who == "w" else WH_H)
EPISODES.update({
    # ---- tap 12: VLOG huong dan (Bo noi voi may quay)
    "ep12": [
        L("A", "h", "Chào cả nhà! Hôm nay anh dạy cách đoán vợ đang giận hay đang đói.", 0.3, None, set="vlogA", cam="push", h=[540, 900, 1.0], hook="BO SỐNG SÓT 10 NĂM NHỜ 3 BÍ KÍP NÀY", tr="flash", eH="happy", bH="up", mood="vui"),
        L("B", "h", "Bí kíp một: vợ nói hông sao là có sao, mà sao to lắm.", 0.3, None, set="vlogB", cam="drift", h=[360, 900, 0.95], w=[880, 940, 0.55], tr="wipe", eH="open", bH="up", eW="half", bW="angry", mood="don"),
        L("B", "w", "Chồng ơi, chồng nói gì đó hen?", 0.3, None, eW="happy", bW="up", eH="wide", bH="worry", mood="nung", w=[880, 940, 0.55]),
        L("B", "h", "Dạ! Anh... khen vợ đẹp á!", 0.3, None, eH="wide", bH="worry", ah="shiver", mood="hoang", sfx=[("pop", 0.2)]),
        L("C", "h", "Bí kíp hai: vợ im lặng thì rút lui. Cãi là tự đào mồ chôn mình.", 0.3, None, set="vlogC", cam="push", h=[330, 900, 0.95], w=[850, 940, 0.62], tr="wipe", eH="half", bH="worry", eW="happy", mood="nghi"),
        L("C", "w", "Chồng ơi, ăn cá kho nè. Em kho hơi mặn xíu à.", 0.3, None, eW="happy", bW="up", mood="nung", sfx=[("ding", 0.0)]),
        L("C", "h", "Bí kíp ba: vợ nấu thì ăn hết, khen nữa. Ngon dữ vậy vợ ơi!", 0.3, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 1.8)]),
        L("D", "w", "Em quay nãy giờ rồi nha chồng. Chú Ba đang xem nè.", 0.3, None, set="vlogD", cam="push", h=[290, 900, 0.9], w=[790, 930, 0.8], hold="w", tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="gian", sfx=[("ping", 0.3)]),
        Z("D", 1.0, None, eH="wide", bH="worry", eW="happy", pop=["LIVE!", 540, 700], sfx=[("gasp", 0.0)]),
        L("D", "h", "Chết anh rồi...", 0.5, None, eH="cry", bH="worry", ah="shiver", mood="buon", endq="Bí kíp nào bạn đã dùng thử rồi?"),
    ],
    # ---- tap 13: BINH LUAN VIEN the thao, tranh remote
    "ep13": [
        L("A", "g", "Trực tiếp chung kết thế kỷ! Bo vào cuộc bằng cú với tay qua gối!", 0.25, HOST, set="arena0", cam="push", h=[290, 960, 0.85], w=[790, 960, 0.85], hook="CHUNG KẾT THẾ KỶ: AI ĐƯỢC CẦM REMOTE?", tr="flash", eH="angry", bH="angry", eW="angry", bW="angry", sfx=[("cheer", 0.0), ("whoosh", 1.2)]),
        L("A", "g", "Mít phản công bằng cú bĩu môi!", 0.25, HOST, eW="half", bW="angry", eH="wide", bH="worry", sfx=[("hit", 0.4)]),
        L("B", "w", "Chồng ơi, nhường em xem phim hen. Một tập thôi hà.", 0.3, None, set="arena0", cam="drift", h=[290, 960, 0.85], w=[790, 960, 0.85], tr="wipe", eW="happy", bW="up", eH="open", bH="worry", mood="nung"),
        L("B", "h", "Dạ vợ, vợ cầm đi.", 0.3, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("ding", 0.2)]),
        L("C", "g", "Bo đầu hàng nhanh hơn dự kiến. Đúng là chồng ngoan!", 0.25, HOST, set="arena1", cam="push", h=[290, 960, 0.85], w=[790, 960, 0.85], tr="flash", eW="happy", eH="wide", sfx=[("cheer", 0.0), ("ding", 0.5)]),
        L("C", "w", "Chồng giấu gì dưới gối vậy chồng?", 0.3, None, eW="half", bW="angry", eH="wide", bH="worry", mood="nghi"),
        L("C", "h", "Anh... giấu cái gối thôi mà vợ.", 0.3, None, eH="wide", bH="worry", ah="shiver", mood="hoang", sfx=[("squeak", 0.3)]),
        Z("C", 1.4, None, eW="angry", bW="angry", eH="wide", bH="worry", pop=["VAR!", 540, 640], sfx=[("whistle", 0.0), ("pop", 0.3)]),
        L("D", "w", "Chồng thích xem bóng thì nói một tiếng. Em xin remote là để bật bóng cho chồng đó.", 0.3, None, set="arenaTV", cam="push", h=[290, 960, 0.85], w=[790, 960, 0.85], tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="nung"),
        L("D", "h", "Vợ ơi, vợ là nhất. Anh chịu thua cả đời.", 0.3, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 0.6)]),
        L("D", "g", "Tỉ số một một. Hòa. Hai bên cùng thắng!", 0.4, HOST, eH="happy", eW="happy", sfx=[("whistle", 0.0), ("cheer", 0.6)], endq="Nếu là bạn, bạn nhường hay giữ remote?"),
    ],
    # ---- tap 14: LOA THONG MINH phan xu
    "ep14": [
        L("A", "w", "Loa ơi, cá kho mặn hay vừa?", 0.3, None, set="speakerDay", cam="push", h=[250, 900, 0.8], w=[830, 900, 0.8], hook="LOA THÔNG MINH PHÁN: AI ĐÚNG?", tr="flash", eW="happy", bW="up", eH="open", bH="worry", mood="nung"),
        L("A", "h", "Loa, đừng nghe bà xã, anh chưa nếm mà!", 0.3, None, eH="wide", bH="worry", eW="half", mood="hoang", ah="shiver"),
        L("A", "g", "Đã nhận câu hỏi. Đang tính. Vợ luôn đúng. Xin hết.", 0.3, None, eH="wide", eW="happy", sfx=[("nav", 0.0)]),
        L("B", "h", "Loa này bị mua chuộc rồi!", 0.3, None, set="speakerDay", cam="drift", h=[250, 900, 0.8], w=[830, 900, 0.8], tr="wipe", eH="angry", bH="angry", eW="happy", mood="gian"),
        L("B", "g", "Cảm ơn bà chủ đã sạc đầy pin cho tôi.", 0.3, None, eW="happy", eH="wide", sfx=[("ding", 0.1)]),
        L("B", "w", "Chồng hỏi loa nữa đi, em nghe hen.", 0.3, None, eW="happy", bW="up", eH="open", bH="worry", mood="nung"),
        L("C", "h", "Loa, vợ anh đang nghĩ gì vậy?", 0.3, WH_H, set="speakerDay", cam="push", h=[250, 900, 0.8], w=[830, 900, 0.8], tr="wipe", eH="open", bH="worry", eW="half", mood="don"),
        L("C", "g", "Đang nghĩ... tối nay ăn gì.", 0.3, None, eW="happy", eH="wide", sfx=[("nav", 0.0)]),
        L("C", "h", "Vợ nghĩ gì anh cũng chiều hết nha.", 0.3, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 0.8)]),
        L("D", "g", "Báo cáo: bà chủ đặt hàng nhẫn lúc ba giờ sáng.", 0.3, None, set="speakerRing", cam="slam", h=[250, 900, 0.8], w=[830, 900, 0.8], tr="flash", eH="wide", bH="worry", eW="wide", bW="worry", sfx=[("ding", 0.0), ("gasp", 1.2)]),
        L("D", "w", "Loa nói lung tung á chồng.", 0.25, None, eW="wide", bW="worry", eH="wide", mood="hoang", ah="shiver"),
        L("D", "h", "Nhẫn nào vậy vợ?", 0.25, None, eH="wide", bH="up", eW="wide", mood="nghi"),
        L("D", "w", "Nhẫn... dây chun buộc tóc, chồng ơi.", 0.5, None, eW="happy", bW="worry", eH="wide", mood="nung", endq="Bạn nghĩ loa nói thật hay nói đùa?"),
    ],
    # ---- tap 15: CO TICH ru ngu
    "ep15": [
        L("A", "w", "Nằm xuống nghe cổ tích nè chồng. Ngày xưa có chàng hoàng tử ếch...", 0.3, SOFT_H if False else dict(rate="-8%", pitch="+8Hz", vol="-10%"), set="bedStory", cam="push", h=[290, 1000, 0.8], w=[790, 1000, 0.8], cH="pj", cW="pj", hook="ĐÊM NAY BO SẼ HÓA THÀNH... ẾCH?", tr="flash", eW="happy", eH="half", bH="worry", ah="sleep", mood="nung"),
        L("B", "w", "Công chúa hôn lên má chàng ếch. Ủa, hổng đổi gì hết.", 0.3, None, set="lotusPond", cam="push", h=[270, 960, 0.8], w=[800, 960, 0.8], cH="", cW="dress", tH="hue-rotate(95deg) saturate(1.6)", tr="wipe", eW="happy", bW="up", eH="wide", bH="worry", mood="vui"),
        Z("B", 1.3, None, eW="happy", eH="wide", bH="worry", pop=["CHỤT!", 540, 700], sfx=[("pop", 0.1), ("boing", 0.4)]),
        L("B", "h", "Ủa, hôn xong mà anh vẫn là ếch?", 0.3, None, eH="wide", bH="worry", eW="happy", ah="hop", mood="hoang"),
        L("B", "w", "Vì chàng quên rửa chén. Hoàng tử mà hổng rửa chén thì ở lại hồ sen.", 0.3, None, eW="happy", bW="up", eH="cry", mood="nung"),
        L("C", "h", "Công chúa ơi, cho hoàng tử thêm một cơ hội nghen!", 0.3, None, set="castleSink", cam="drift", h=[270, 960, 0.8], w=[800, 960, 0.8], cW="dress", tH="hue-rotate(95deg) saturate(1.6)", tr="wipe", eH="happy", bH="worry", eW="happy", mood="diu", sfx=[("water", 0.0)]),
        L("C", "w", "Rửa sạch bong hen, hoàng tử rửa xong em thương hà.", 0.3, None, eW="happy", bW="up", eH="happy", mood="nung", sfx=[("sparkle", 0.8)]),
        L("D", "w", "Hoàng tử ngủ ngon. Mai rửa chén nha.", 0.4, dict(rate="-12%", pitch="+8Hz", vol="-30%"), set="bedStory", cam="push", h=[290, 1000, 0.8], w=[790, 1000, 0.8], cH="pj", cW="pj", tr="fade", eW="happy", eH="half", ah="sleep", mood="diu"),
        L("D", "h", "Dạ... công chúa...", 0.8, dict(rate="-30%", pitch="-24Hz", vol="-25%"), eH="half", bH="none", eW="happy", ah="sleep", mood="diu", sfx=[("snore", 0.3)], endq="Tối nay bạn cần ai ru ngủ?"),
    ],
    # ---- tap 16: NOIR trinh tham
    "ep16": [
        L("A", "w", "Đêm ấy, mùi cá kho còn vương trong bếp. Nhưng đĩa đã trống.", 0.3, WH_W, set="noirDark", cam="push", h=[290, 920, 0.8], w=[790, 920, 0.8], hook="MIẾNG CÁ CUỐI CÙNG ĐÃ BIẾN MẤT...", tr="flash", bw=True, eW="half", bW="angry", eH="half", sfx=[("thunder", 0.0)], mood="don"),
        L("B", "w", "Chồng ơi, anh ở đâu lúc mười một giờ?", 0.3, WH_W, set="noirDark", cam="slam", h=[290, 920, 0.8], w=[790, 920, 0.8], bw=True, tr="wipe", eW="half", bW="angry", eH="wide", bH="worry", mood="nghi"),
        L("B", "h", "Anh... đang ngủ, vợ yêu.", 0.3, WH_H, eH="wide", bH="worry", ah="shiver", mood="hoang"),
        L("C", "w", "Ngủ mà khóe miệng còn hạt cơm?", 0.3, WH_W, set="noirDark", cam="push", h=[290, 920, 0.8], w=[790, 920, 0.8], bw=True, tr="wipe", eW="half", bW="angry", eH="wide", bH="worry", mood="nghi", sfx=[("hit", 0.6)]),
        L("C", "h", "Anh ăn mơ á.", 0.25, WH_H, eH="cry", bH="worry", ah="shiver", mood="hoang"),
        L("C", "w", "Khai đi, em nương tay.", 0.25, WH_W, eW="half", bW="angry", mood="gian"),
        L("C", "h", "Tại cá kho vợ nấu ngon quá, anh hổng cưỡng nổi.", 0.4, WH_H, eH="cry", bH="worry", mood="buon"),
        L("D", "w", "Em giấu cả hộp cá để dành cho chồng. Chồng ăn lén miếng nhỏ, bỏ lỡ miếng to rồi.", 0.3, SWEET_W, set="noirColor", cam="push", h=[290, 920, 0.8], w=[790, 920, 0.8], tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="nung", sfx=[("sparkle", 0.2)]),
        L("D", "h", "Vợ ơi, cho anh xin lỗi!", 0.3, None, eH="cry", bH="worry", ah="hop", mood="buon", sfx=[("boing", 0.0)]),
        L("D", "w", "Thôi, lần sau xin phép nghen chồng.", 0.4, None, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640], sfx=[("sparkle", 0.3)], endq="Bạn có hay ăn lén cá của vợ chồng không?"),
    ],
})

# ===================== TAP 17 (thu nghiem) KICH-BAN-TAP-17-21.md
AMB.update({("ep17", s): "hum" for s in "ABCDE"})
EPISODES["ep17"] = [
    L("A", "w", "Em tuyên bố: món này một sao.", 0.35, None, set="review0", cam="slam", h=[290, 920, 0.8], w=[790, 920, 0.8], hook="VÌ SAO MÍT CHẤM 1 SAO RỒI ĂN HẾT SẠCH ĐĨA?", tr="flash", eW="half", bW="angry", eH="wide", bH="worry", mood="gian", sfx=[("hit", 0.0), ("buzz", 0.5)]),
    L("A", "w", "Quý vị thân mến, hôm nay em review món trứng chiên của ông xã.", 0.3, SWEET_W, cam="push", eW="happy", bW="up", eH="wide", bH="worry", mood="vui"),
    L("A", "w", "Vỏ ngoài than. Bên trong chưa chín. Hậu vị... khói.", 0.3, None, eW="half", bW="angry", eH="wide", bH="worry", mood="nghi", sfx=[("buzz", 0.0)]),
    L("B", "h", "Đó là phong cách Bắc Âu, vợ ơi.", 0.3, None, set="review1", cam="drift", h=[290, 920, 0.8], w=[790, 920, 0.8], tr="wipe", eH="open", bH="worry", eW="half", mood="hoang", ah="shiver"),
    L("B", "w", "Một sao. Vì chồng đã cố gắng.", 0.3, None, eW="happy", bW="none", eH="wide", bH="worry", mood="nung", sfx=[("ding", 0.2)]),
    L("B", "h", "Cho anh xin nửa sao đi mà, tội chồng.", 0.3, None, eH="cry", bH="worry", eW="happy", mood="buon", ah="hop"),
    L("C", "w", "Nửa sao thì đổi bằng một cái ôm nha. Hai cái cũng được hôngggg.", 0.3, None, set="review25", cam="push", h=[290, 920, 0.8, 410, 920, 0.8], w=[790, 920, 0.8, 670, 920, 0.8], tr="wipe", eW="happy", bW="up", eH="wide", bH="worry", mood="nung", sfx=[("pop", 0.3)]),
    L("C", "h", "Ôm nè. Ôm luôn cả ngày cũng được.", 0.4, None, eH="happy", bH="up", eW="happy", mood="diu", pop=["♥", 540, 640], sfx=[("sparkle", 0.2)]),
    L("D", "w", "Chồng biết hông, hôm nào em dậy trễ, chồng cũng lặng lẽ đứng bếp.", 0.3, dict(rate="-10%", pitch="+6Hz", vol="-10%"), set="review3", cam="push", h=[400, 920, 0.85], w=[680, 920, 0.85], tr="fade", eW="happy", bW="up", eH="happy", mood="diu"),
    L("D", "h", "Anh nấu dở, nhưng nghĩ tới vợ ăn, anh thấy bếp ấm lắm.", 0.3, dict(rate="-10%", pitch="-12Hz", vol="-10%"), eH="happy", bH="up", eW="happy", mood="diu"),
    L("D", "w", "Vậy ba sao! Chồng nấu bằng tình thương mà.", 0.5, None, eW="happy", bW="up", eH="happy", mood="nung", sfx=[("ding", 0.2), ("sparkle", 0.8)]),
    L("E", "h", "Ủa vợ, đĩa trứng đâu rồi?", 0.3, None, set="review5", cam="slam", h=[290, 920, 0.8], w=[790, 920, 0.8], tr="flash", eH="wide", bH="worry", eW="happy", mood="hoang", sfx=[("gasp", 0.0)]),
    L("E", "w", "Trứng dở, nhưng em ăn hết vì thương chồng á.", 0.8, None, eW="happy", bW="up", eH="wide", bH="worry", ah="hop", aw="hop", mood="nung", pop=["♥", 540, 640], sfx=[("sparkle", 0.3)], endq="Món chồng/vợ nấu dở nhất bạn từng ăn là gì?"),
]

# ===================== TAP 18-21 (KICH-BAN-TAP-17-21.md, ban 4)
AMB.update({("ep18", s): "crowd" for s in "ABC"}); AMB.update({("ep18", "D"): "hum"}); AMB.update({("ep19", s): "hum" for s in "ABCD"}); AMB.update({("ep20", s): "hum" for s in "ABCD"}); AMB.update({("ep21", s): "hum" for s in "ABCD"})
HP = lambda: dict(h=[290, 920, 0.8], w=[790, 920, 0.8])
SOFTW = dict(rate="-10%", pitch="+6Hz", vol="-10%")
SOFTH = dict(rate="-10%", pitch="-12Hz", vol="-10%")
EPISODES["ep18"] = [
    L("A", "g", "Cảnh báo! Ví tiền của Bo sắp hấp hối!", 0.25, HOST, set="storeA", cam="slam", capeH="#e83a3a", hook="BO SẮP PHÁ SẢN VÌ MỘT HỘP SON", tr="flash", eH="wide", bH="worry", eW="wide", **HP(), sfx=[("hit", 0.0), ("buzz", 0.1), ("whoosh", 1.4)]),
    L("A", "g", "Thành phố ngập trong khuyến mãi! Chỉ một siêu nhân cứu được ví tiền!", 0.25, HOST, cam="push", eH="wide", bH="worry", eW="wide", sfx=[("cheer", 0.5)]),
    L("A", "h", "Đừng sợ, vợ yêu! Siêu Nhân Đi Chợ đến đây!", 0.3, None, eH="happy", bH="up", eW="happy", mood="vui", ah="hop", sfx=[("sparkle", 0.4)]),
    L("B", "w", "Chồng ơi, hộp son này giảm sâu nè. Mua cho em đi mà, hen hen.", 0.3, None, set="storeA", cam="drift", capeH="#e83a3a", **HP(), tr="wipe", eW="happy", bW="up", eH="open", bH="worry", mood="nung", aw="hop"),
    L("B", "h", "Giảm sâu... là kẻ thù số một của ví anh.", 0.3, None, eH="wide", bH="worry", eW="happy", mood="hoang", ah="shiver"),
    L("B", "w", "Chồng hổng thương em rồi. Hứ.", 0.3, None, eW="half", bW="angry", eH="wide", bH="worry", mood="gian", sfx=[("hit", 0.1)]),
    L("B", "h", "Thương! Mua! Anh mua cả quầy luôn!", 0.3, None, eH="cry", bH="worry", eW="half", mood="hoang", ah="hop", sfx=[("boing", 0.0)]),
    L("C", "g", "Siêu nhân thua trận đầu. Ví tiền hấp hối.", 0.3, HOST, set="storeA", cam="push", capeH="#e83a3a", **HP(), tr="wipe", eH="cry", bH="worry", eW="happy", sfx=[("buzz", 0.0)]),
    L("C", "w", "Em đùa xíu thôi. Mình mua đồ ăn tối thôi, chồng ơi.", 0.3, SOFTW, eW="happy", bW="up", eH="wide", bH="worry", mood="nung"),
    L("C", "h", "Anh keo kiệt, nhưng với vợ thì anh chưa tiếc bao giờ.", 0.3, SOFTH, eH="happy", bH="up", eW="happy", mood="diu"),
    L("C", "w", "Em biết. Nên em mới tiếc giùm chồng nè.", 0.4, SOFTW, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640], sfx=[("sparkle", 0.3)]),
    L("D", "w", "Em có thẻ thành viên, giảm thêm nữa. Chồng khỏi lo nha.", 0.3, None, set="storeB", cam="slam", capeH="#e83a3a", **HP(), tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="nung", sfx=[("cash", 0.1), ("ding", 0.8)]),
    L("D", "h", "Vậy... anh vừa cứu ai vậy?", 0.3, None, eH="wide", bH="worry", eW="happy", mood="hoang", ah="shiver"),
    L("D", "g", "Cứu nhầm người. Nhưng siêu nhân được vợ thương.", 0.8, HOST, eH="happy", eW="happy", sfx=[("sparkle", 0.2)], endq="Bạn là người đi chợ hay người cầm ví?"),
]
EPISODES["ep19"] = [
    L("A", "w", "Điểm yếu lớn nhất của anh là gì? Trả lời thật.", 0.3, None, set="hrA", cam="slam", **HP(), cH="work", cW="dress", hook="CÂU HỎI CUỐI KHIẾN BO ĐỎ MẶT", tr="flash", eW="half", bW="angry", eH="wide", bH="worry", mood="nghi", sfx=[("hit", 0.0), ("tick", 0.5)]),
    L("A", "h", "Quên ngày kỷ niệm, với ăn lén cá. Mạnh thì anh rửa chén, khen vợ.", 0.3, None, eH="wide", bH="worry", eW="half", mood="hoang", ah="shiver"),
    L("A", "w", "Vậy sao em nên tuyển anh nè?", 0.3, None, eW="happy", bW="up", eH="open", bH="worry", mood="nung"),
    L("A", "h", "Vì anh thử việc mười năm rồi, vợ đuổi hoài hổng được.", 0.3, None, eH="happy", bH="up", eW="wide", mood="vui", sfx=[("pop", 0.3)]),
    L("B", "w", "Lương anh mong muốn bao nhiêu? Nói nhỏ nhỏ thôi hen.", 0.3, None, set="hrA", cam="drift", **HP(), cH="work", cW="dress", tr="wipe", eW="happy", bW="up", eH="open", bH="worry", mood="nung", aw="hop"),
    L("B", "h", "Dạ, lương là nụ cười của vợ.", 0.4, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 0.3)]),
    L("C", "w", "Chồng ơi, hồi đó chồng nộp đơn mà run, còn nhớ hông?", 0.3, SOFTW, set="hrA", cam="push", h=[400, 920, 0.85], w=[680, 920, 0.85], cH="work", cW="dress", tr="fade", eW="happy", bW="up", eH="happy", mood="diu"),
    L("C", "h", "Nhớ. Anh sợ vợ từ chối. Giờ anh vẫn sợ... sợ vợ buồn.", 0.3, SOFTH, eH="happy", bH="worry", eW="happy", mood="diu"),
    L("C", "w", "Chồng đâu cần sợ. Em chọn rồi mà. Ngoéo tay nè.", 0.5, SOFTW, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640], sfx=[("sparkle", 0.4)]),
    L("D", "w", "Chúc mừng! Hợp đồng trọn đời, hổng có quyền nghỉ việc.", 0.3, None, set="hrB", cam="slam", **HP(), cH="work", cW="dress", tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="vui", pop=["ĐẬU!", 540, 700], sfx=[("stamp", 0.0), ("cheer", 0.4)]),
    L("D", "h", "Dạ... có phụ cấp cá kho không vợ?", 0.3, None, eH="wide", bH="up", eW="happy", mood="nung", ah="hop"),
    L("D", "w", "Có. Thêm một cái hôn mỗi tháng.", 0.8, None, eW="happy", bW="up", eH="happy", mood="nung", pop=["♥", 540, 640], sfx=[("sparkle", 0.2)], endq="Bạn sẽ khai điểm yếu nào khi phỏng vấn?"),
]
EPISODES["ep20"] = [
    L("A", "w", "Chồng ơi... tấm cuối cùng này, chồng chụp lúc nào vậy?", 0.4, SOFTW, set="albumA", cam="slam", **HP(), hook="TẤM ẢNH CUỐI CÙNG KHIẾN MÍT RƠI NƯỚC MẮT", tr="flash", eW="wide", bW="worry", eH="happy", mood="diu", sfx=[("hit", 0.0), ("sparkle", 0.6)]),
    L("A", "w", "Mà thôi, lật từ đầu đi mà. Mười năm trước chồng ngố lắm.", 0.3, None, cam="push", eW="happy", bW="up", eH="open", bH="worry", mood="nung", aw="hop"),
    L("A", "h", "Hồi đó anh run quá, nhìn như bị bắt cóc.", 0.3, None, eH="wide", bH="worry", eW="happy", mood="hoang", ah="shiver"),
    L("A", "w", "Còn em hồi đó đẹp hông?", 0.3, None, eW="happy", bW="up", eH="open", mood="nung"),
    L("A", "h", "Đẹp. Mà hồi đó... đẹp hơn xíu.", 0.3, None, eH="half", bH="worry", eW="wide", mood="don"),
    L("A", "w", "Hứ. Chồng nói lại coi!", 0.3, None, eW="half", bW="angry", eH="wide", bH="worry", mood="gian", sfx=[("hit", 0.1)]),
    L("A", "h", "Hồi đó đẹp, giờ đẹp hơn. Vợ càng lớn càng đẹp nghen.", 0.3, None, eH="happy", bH="up", eW="half", mood="diu", sfx=[("sparkle", 1.5)]),
    L("B", "w", "Ủa, tấm này em ngủ, chồng chụp lén thật hả?", 0.3, None, set="albumB", cam="drift", h=[330, 920, 0.82], w=[750, 920, 0.82], tr="wipe", eW="wide", bW="worry", eH="happy", mood="nghi"),
    L("B", "h", "Ừ. Anh muốn nhớ vợ ngủ hiền cỡ nào.", 0.4, SOFTH, eH="happy", bH="up", eW="happy", mood="diu"),
    L("C", "w", "Mười năm trôi nhanh ghê. Em hổng tiếc ngày nào hết.", 0.3, SOFTW, set="albumB", cam="push", h=[400, 920, 0.85], w=[680, 920, 0.85], tr="fade", eW="happy", bW="up", eH="happy", mood="diu"),
    L("C", "h", "Có ngày cơm khê, có ngày cãi nhau. Nhưng ngày nào cũng có vợ.", 0.5, SOFTH, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 0.4)]),
    L("D", "h", "Anh mua sẵn cuốn album mới rồi. Mười năm nữa mình chụp tiếp.", 0.3, None, set="albumC", cam="slam", h=[360, 920, 0.85], w=[720, 920, 0.85], tr="flash", eH="happy", bH="up", eW="wide", bW="worry", mood="diu", sfx=[("ding", 0.2), ("sparkle", 1.2)]),
    L("D", "w", "Chồng chuẩn bị từ bao giờ vậy?", 0.3, SOFTW, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640]),
    L("D", "h", "Từ tấm ảnh đầu tiên.", 0.9, SOFTH, eH="happy", bH="up", eW="happy", mood="diu", endq="Bạn nhớ nhất tấm ảnh nào của hai người?"),
]
EPISODES["ep21"] = [
    L("A", "w", "Bác sĩ ơi, em sắp không qua khỏi!", 0.3, None, set="clinicA", cam="slam", **HP(), cH="work", cW="pj", hook="BỆNH LẠ: CHỈ CÓ ĐÚNG 1 CÁCH CHỮA", tr="flash", eW="wide", bW="worry", eH="wide", bH="worry", mood="hoang", aw="hop", sfx=[("hit", 0.0), ("gasp", 0.3)]),
    L("A", "h", "Bình tĩnh, bệnh nhân Mít. Em đau chỗ nào?", 0.3, None, cam="push", eH="half", bH="angry", eW="wide", mood="don"),
    L("A", "w", "Bác sĩ ơi, em đau tim... mỗi lần hổng thấy chồng nè.", 0.3, None, eW="happy", bW="up", eH="wide", bH="worry", mood="nung", aw="hop"),
    L("A", "h", "Một trăm hai mươi nhịp. Chẩn đoán: thiếu vitamin chồng.", 0.3, None, eH="wide", bH="worry", eW="happy", mood="nghi", sfx=[("heart", 0.0)]),
    L("B", "w", "Thuốc chữa là gì hả bác sĩ?", 0.3, None, set="clinicA", cam="drift", **HP(), cH="work", cW="pj", tr="wipe", eW="happy", bW="up", eH="half", mood="nung"),
    L("B", "h", "Mỗi ngày một cái ôm, ba lần, sau bữa ăn.", 0.3, None, eH="happy", bH="up", eW="happy", mood="vui", sfx=[("pop", 0.2)]),
    L("B", "w", "Kê thêm liều tối nay được hông? Xíu xíu thôi mà.", 0.3, None, eW="happy", bW="up", eH="wide", bH="worry", mood="nung", aw="hop"),
    L("C", "h", "Thật ra anh cũng bệnh. Hôm nào về trễ, anh nhớ nhà tới nghẹn.", 0.4, SOFTH, set="clinicA", cam="push", h=[400, 920, 0.85], w=[680, 920, 0.85], cH="work", cW="pj", tr="fade", eH="happy", bH="worry", eW="happy", mood="diu"),
    L("C", "w", "Vậy bác sĩ cũng thiếu vitamin vợ rồi nè.", 0.5, SOFTW, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640], sfx=[("sparkle", 0.3)]),
    L("D", "w", "Mạch bác sĩ loạn nhịp. Đơn thuốc: ôm em ngay.", 0.3, None, set="clinicB", cam="slam", h=[380, 920, 0.85], w=[700, 920, 0.85], cH="work", cW="pj", tr="flash", eW="happy", bW="up", eH="wide", bH="worry", mood="nung", sfx=[("ding", 0.1), ("heart", 0.8)]),
    L("D", "h", "Thuốc tự điều chế, dùng ngay.", 0.4, None, eH="happy", bH="up", eW="happy", mood="diu", sfx=[("sparkle", 0.3)]),
    L("D", "w", "Liều này uống xong khỏi bệnh luôn.", 0.9, SOFTW, eW="happy", bW="up", eH="happy", mood="diu", pop=["♥", 540, 640], endq="Bạn đang thiếu vitamin gì từ người ấy?"),
]

# ===================== TAP 17 BAN THU: "Meo an do" - cau ngan, nhieu nhip khong loi, khan gia thay truoc Bo
# Moi cau tu khai hanh dong (ah/aw), can canh (foc) va so mieng trung da mat (bites).
AMB.update({("ep17b", s): "hum" for s in "ABCD"})
_BO, _MIT = [285, 890, 0.96], [795, 890, 0.96]
_CW, _CH = [795, 970, 1.5], [285, 970, 1.5]      # can canh Mit / Bo
_CP = [700, 1060, 1.35]                            # can canh dia trung + Mit
EPISODES["ep17b"] = [
    Z("A", 0.85, safe=True, set="bepSang0", cam="still", foc=_CP, h=_BO, w=_MIT, order="hw", bites=0, bite="w", eW="open", lookW=[-10, 16], hook="1 SAO MÀ HẾT SẠCH?", sfx=[("crush", 0.42)]),
    L("B", "w", "Một sao!", 0.15, set="bepSang1", cam="slam", h=_BO, w=_MIT, order="hw", tr="flash", bites=1, aw="jump", ah="shiver", eW="half", bW="angry", eH="wide", bH="worry", lookH=[14, 0], sfx=[("stamp", 0.1)]),
    L("B", "h", "Hả? Anh dậy từ năm giờ sáng đó!", 0.15, cam="hand", bites=1, ah="lean", eH="wide", bH="worry", eW="half", mood=None),
    L("B", "w", "Ngoài thì cháy. Trong thì sống.", 0.1, foc=_CW, cam="push", bites=1, eW="half", bW="angry", aw="nod"),
    L("B", "h", "Chia đôi ra là chín vừa mà vợ!", 0.1, foc=_CH, cam="push", bites=1, eH="happy", bH="up", ah="jump"),
    Z("B", 0.9, foc=_CW, cam="still", bites=1, eW="half", bW="none", lookW=[-18, 4], sfx=[("tick", 0.1), ("tick", 0.5)]),
    L("B", "h", "Để anh đi lấy muối.", 0.0, cam="still", bites=1, eH="open", bH="worry", eW="half", ah="nod"),
    Z("B", 0.75, cam="still", bites=1, h=[-340, 890, 0.96], eW="open", bW="up", lookW=[-22, 0], sfx=[("step", 0.05), ("step", 0.35)]),
    Z("B", 0.9, foc=_CP, cam="still", bites=1, bite="w", eW="wide", bW="up", lookW=[-22, 0], sfx=[("crush", 0.45)]),
    Z("B", 0.8, foc=_CP, cam="still", bites=2, chew="w", puff="w", eW="happy", bW="up", sfx=[("squeak", 0.1)]),
    L("B", "h", "Ủa, trứng nhỏ lại hả?", 0.1, cam="push", bites=2, h=_BO, eH="wide", bH="up", lookH=[16, 24], eW="open", lookW=[20, -18], sfx=[("step", 0.0)]),
    L("B", "w", "Trứng nguội nó co lại đó.", 0.1, foc=_CW, bites=2, eW="open", bW="up", lookW=[20, -18]),
    Z("B", 0.9, foc=_CH, cam="push", bites=2, eH="half", bH="none", lookH=[20, 0], sfx=[("tick", 0.1), ("tick", 0.5)]),
    L("B", "h", "Còn tiêu nữa. Đợi anh.", 0.0, cam="still", bites=2, eH="half", eW="happy", ah="nod"),
    Z("B", 0.7, cam="still", bites=2, h=[-340, 890, 0.96], eW="open", bW="up", lookW=[-22, 0], sfx=[("step", 0.05), ("step", 0.35)]),
    Z("B", 0.9, foc=_CP, cam="still", bites=2, bite="w", eW="happy", bW="up", sfx=[("crush", 0.42)]),
    Z("B", 0.8, foc=_CP, cam="still", bites=3, chew="w", puff="w", aw="hop", eW="happy", bW="up", sfx=[("squeak", 0.1)]),
    L("C", "h", "Dở vậy... mai anh hổng nấu nữa.", 0.1, SOFT_H, set="bepSang1", cam="still", foc=[285, 970, 1.35], h=_BO, w=_MIT, order="hw", tr="wipe", bites=3, ah="sink", eH="half", bH="worry", lookH=[0, 26], eW="wide", mood="buon"),
    Z("C", 0.9, foc=_CW, cam="slam", bites=3, puff="w", eW="wide", bW="worry", lookW=[-14, 0], sfx=[("freeze", 0.0)]),
    L("C", "w", "Ơ... đừng mà chồng!", 0.1, cam="hand", bites=3, aw="lean", ah="sink", eW="wide", bW="worry", eH="half", bH="worry", lookH=[0, 26]),
    L("C", "w", "Em chê để mai anh nấu lại mà.", 0.3, SOFTW, foc=[795, 970, 1.35], cam="push", bites=3, eW="half", bW="worry", lookW=[-8, 26], ah="sink", eH="half", bH="worry"),
    L("C", "h", "Vậy... ngon hay dở?", 0.35, foc=[285, 970, 1.35], cam="push", bites=3, eH="wide", bH="up", lookH=[18, 0], eW="half", bW="worry"),
    L("C", "w", "Dở.", 0.45, foc=_CW, cam="still", bites=3, eW="half", bW="none", lookW=[-18, 0], sfx=[("bonk", 0.55)]),
    L("C", "w", "Mà em ghiền.", 0.5, SOFTW, cam="push", bites=3, w=[690, 890, 0.96], aw="lean", eW="happy", bW="up", eH="happy", bH="up", ah="jump", mood="nung", sfx=[("sparkle", 0.4)]),
    L("D", "h", "Ủa? Đĩa trứng đâu rồi?", 0.1, set="bepSang1", cam="slam", h=_BO, w=_MIT, order="hw", tr="flash", bites=4, puff="w", ah="jump", eH="wide", bH="up", lookH=[16, 24], eW="open", lookW=[20, -20], sfx=[("gasp", 0.0)]),
    Z("D", 0.9, foc=_CW, cam="push", bites=4, chew="w", puff="w", eW="open", bW="up", lookW=[22, -20], sfx=[("crush", 0.2)]),
    L("D", "w", "Mèo ăn đó.", 0.1, foc=_CW, cam="still", bites=4, eW="open", bW="up", lookW=[22, -20]),
    L("D", "h", "Nhà mình đâu có mèo.", 0.1, foc=_CH, cam="push", bites=4, eH="half", bH="none", lookH=[20, 0]),
    Z("D", 0.9, cam="still", bites=4, eH="half", lookH=[20, 0], eW="wide", bW="worry", lookW=[-14, 0], sfx=[("tick", 0.1), ("tick", 0.5)]),
    L("D", "w", "Meo... meo...", 1.9, cam="drift", bites=4, h=[330, 890, 0.96], w=[740, 890, 0.96], aw="lean", eW="happy", bW="up", eH="happy", bH="worry", sfx=[("pop", 0.1)], endq="Nhà bạn ai hay ăn vụng nhất?"),
]

# ===================== TAP 18-21 BAN 5 (KICH-BAN-TAP-18-21-v5.md)
_H, _W = [290, 870, 1.0], [790, 870, 1.0]
_FH, _FW = [290, 960, 1.45], [790, 960, 1.45]        # can canh Bo / Mit
_HW = dict(h=_H, w=_W, order="hw")
_OUTL, _OUTR = [-340, 870, 1.0], [1420, 870, 1.0]
AMB.update({("ep18b", "A"): "crowd", ("ep18b", "B"): "crowd", ("ep18b", "C"): "hum"})
AMB.update({("ep19b", s): "night" for s in "AB"}); AMB.update({("ep19s", s): "night" for s in "AB"})
AMB.update({("ep20b", s): "rain" for s in "ABCDEFGHIJKLM"}); AMB.update({("ep21b", s): "hum" for s in "ABCDEFGHI"})

_c18 = dict(cH="home", cW="dress")
EPISODES["ep18b"] = [
    L("A", "w", "Mua chai nước mắm thôi nha chồng.", 0.1, safe=True, set="sieuThi", cam="still", pr=["cart:0"], **_HW, **_c18, eW="happy", bW="up", eH="open", lookH=[14, 0], hook="ĐI MUA 1 CHAI NƯỚC MẮM", mood=None),
    L("A", "h", "Một chai thôi đó.", 0.1, foc=_FH, cam="push", pr=["cart:0"], eH="half", bH="up", lookH=[16, 0], eW="happy"),
    Z("A", 1.1, cam="still", pr=["cart:1!"], ah="away", eH="open", lookH=[-24, -20], eW="wide", bW="up", lookW=[-20, 10], sfx=[("bonk", 0.3)]),
    L("A", "h", "Nước mắm hai chục, rẻ ghê.", 0.0, foc=[330, 800, 1.3], cam="still", pr=["cart:1"], ah="away", eH="open", bH="up", lookH=[-24, -20], eW="open", lookW=[0, -20]),
    Z("A", 1.3, cam="still", pr=["cart:2!"], ah="away", aw="hop", eH="open", lookH=[-24, -20], eW="happy", bW="up", sfx=[("bonk", 0.28), ("pop", 0.42), ("bonk", 0.56), ("slap", 0.7)]),
    Z("A", 1.0, foc=[740, 1010, 1.3], cam="still", pr=["cart:3!"], ah="away", aw="hop", eH="open", lookH=[-24, -20], eW="happy", bW="up", sfx=[("bonk", 0.28), ("pop", 0.42), ("slap", 0.56), ("squeak", 0.7)]),
    L("A", "h", "Ủa, sao xe nặng vậy?", 0.1, cam="hand", pr=["cart:3"], ah="lean", eH="wide", bH="worry", lookH=[14, 26], eW="open", lookW=[0, -24], sfx=[("creak", 0.0)]),
    L("A", "w", "Tại bánh xe cũ đó chồng.", 0.1, foc=_FW, cam="still", pr=["cart:3"], eW="open", bW="up", lookW=[16, -26]),
    Z("A", 0.9, foc=_FH, cam="push", pr=["cart:3"], eH="half", bH="none", lookH=[20, 0], sfx=[("tick", 0.1), ("tick", 0.5)]),
    Z("B", 1.2, set="quayTinh", cam="pull", h=[222, 900, 0.9], w=[858, 900, 0.9], order="hw", **_c18, tr="wipe", pr=["pile"], eH="wide", bH="worry", lookH=[14, -30], eW="happy", bW="up", sfx=[("beep", 0.2), ("beep", 0.5), ("beep", 0.8)]),
    L("B", "h", "Vợ... mua gì dữ vậy?", 0.1, cam="hand", pr=["pile"], ah="shiver", mkH="sweat", eH="wide", bH="worry", lookH=[14, -30], eW="open"),
    L("B", "w", "Dép cho chồng. Dép kia mòn rồi.", 0.15, foc=[800, 980, 1.4], cam="push", pr=["pile"], eW="open", bW="up", lookW=[-16, 0]),
    L("B", "w", "Áo cho chồng. Áo kia rách nách.", 0.1, foc=[800, 980, 1.4], cam="still", pr=["pile"], aw="nod", eW="half", bW="none", lookW=[-20, 6]),
    Z("B", 1.1, foc=[250, 1040, 1.45], cam="push", pr=["pile"], mkH="hole", eH="wide", bH="up", lookH=[-26, 30], sfx=[("squeak", 0.25)]),
    L("B", "h", "Còn đồ của em đâu?", 0.2, SOFT_H, cam="still", pr=["pile"], mkH="hole", eH="open", bH="worry", lookH=[20, 0], eW="wide", bW="up"),
    L("B", "w", "Em quên mất tiêu.", 0.35, SOFTW, foc=[800, 980, 1.4], cam="push", pr=["pile"], aw="no", eW="happy", bW="worry", mood=None),
    Z("B", 1.5, cam="still", pr=["pile:bow"], mkH="hole", ah="lean", eH="happy", bH="up", eW="wide", bW="up", lookW=[-14, 26], sfx=[("beep", 0.45), ("sparkle", 0.6)]),
    Z("C", 1.3, set="bepChieu", cam="still", **_HW, cH="home", cW="dress", bowW="#ff5a6a", tr="fade", pr=["pot"], aw="spin", eW="happy", bW="up", eH="happy", bH="up", sfx=[("sparkle", 0.2)]),
    L("C", "h", "Vợ ơi, nước mắm đâu?", 0.15, cam="still", bowW="#ff5a6a", pr=["pot:open"], eH="open", bH="up", lookH=[16, 0], eW="happy", sfx=[("dish", 0.0)]),
    Z("C", 1.2, cam="slam", bowW="#ff5a6a", pr=["pot:x"], eH="wide", bH="up", lookH=[18, 0], eW="wide", bW="worry", lookW=[-18, 0], sfx=[("freeze", 0.0), ("tick", 0.6), ("tick", 0.9)]),
    L("C", "w", "Mua chai nước mắm thôi nha chồng.", 1.7, cam="push", bowW="#ff5a6a", pr=["pot:x"], aw="lean", ah="no", eW="happy", bW="up", eH="half", bH="worry", endq="Bạn đi siêu thị hay quên món gì?", endq2="Gửi cho người hay mua dư nè ♥", sfx=[("pop", 0.1)]),
]

_c19 = dict(cH="pj", cW="pj")
_M = "machine:"
_A19 = [
    L("A", "w", "Máy này, nói dối là nó kêu.", 0.1, safe=True, set="phongToi", cam="push", **_HW, **_c19, pr=[_M + "off"], eW="half", bW="angry", lookW=[-16, 0], eH="wide", bH="up", lookH=[14, 24], hook="NÓI DỐI LÀ NÓ KÊU", mood=None),
    L("A", "h", "Anh có gì mà sợ.", 0.0, foc=_FH, cam="push", pr=[_M + "off"], eH="half", bH="up", lookH=[14, 0]),
    Z("A", 0.8, cam="shake", pr=[_M + "on"], ah="jump", eH="wide", bH="worry", lookH=[12, 24], eW="half", bW="angry", lookW=[-16, 0], sfx=[("te", 0.0)]),
]
_BEO = [
    L("A", "w", "Em có mập lên hông?", 0.1, foc=_FW, cam="push", pr=[_M + "off"], eW="open", bW="up", lookW=[-18, 0], mood=None),
    Z("A", 1.4, foc=_FH, cam="push", pr=[_M + "off"], ah="shiver", mkH="sweat", eH="wide", bH="worry", lookH=[0, 0], sfx=[("tick", 0.1), ("tick", 0.45), ("tick", 0.8), ("tick", 1.15)]),
    L("A", "h", "Hông. Em vừa xinh.", 0.0, cam="still", pr=[_M + "off"], mkH="sweat", eH="wide", bH="worry", lookH=[14, 0], eW="open", bW="up", mood=None),
    Z("A", 1.1, cam="still", pr=[_M + "off"], mkH="sweat", eH="wide", bH="up", lookH=[16, 28], eW="wide", bW="up", lookW=[-16, 28], sfx=[("tick", 0.2), ("tick", 0.6)]),
    Z("A", 0.9, cam="still", pr=[_M + "ok"], aw="hop", eW="happy", bW="up", eH="happy", bH="worry", sfx=[("ding", 0.0)]),
]
_GIAN = [
    L("A", "h", "Tới lượt em. Em giận anh hông?", 0.1, foc=_FH, cam="push", pr=[_M + "off"], eH="open", bH="up", lookH=[18, 0], eW="wide"),
    L("A", "w", "Hông. Em bình thường.", 0.0, foc=_FW, cam="still", pr=[_M + "off"], eW="half", bW="none", lookW=[20, -10]),
    Z("A", 1.2, cam="shake", pr=[_M + "on"], aw="jump", eW="wide", bW="worry", lookW=[-14, 26], eH="half", bH="up", lookH=[18, 0], sfx=[("te", 0.0), ("te", 0.42)]),
]
_KET19 = [
    L("B", "w", "Hứ. Em hết thương chồng rồi.", 0.0, cam="still", pr=[_M + "off"], aw="away", eW="half", bW="angry", lookW=[20, 0], eH="open", bH="worry", lookH=[14, 0]),
    Z("B", 1.5, cam="shake", pr=[_M + "smoke"], aw="jump", eW="wide", bW="worry", lookW=[-14, 26], eH="wide", bH="up", lookH=[14, 24], sfx=[("te", 0.0), ("te", 0.45), ("te", 0.9)]),
    Z("B", 2.7, cam="push", pr=[_M + "smoke"], aw="lean", ah="lean", eW="happy", bW="worry", eH="happy", bH="up", sfx=[("te", 0.0), ("te", 0.45), ("sparkle", 0.9), ("te", 1.2)], endq='Gửi cho người hay nói "Em bình thường"', endq2="Bạn dám hỏi người ấy câu gì?"),
]
EPISODES["ep19b"] = _A19 + [
    L("A", "w", "Tối qua ai ăn hết chè?", 0.1, foc=_FW, cam="push", pr=[_M + "off"], eW="half", bW="angry", lookW=[-18, 0]),
    L("A", "h", "Chắc... con mèo.", 0.0, foc=_FH, cam="still", pr=[_M + "off"], mkH="sweat", eH="open", bH="up", lookH=[-20, -20]),
    Z("A", 0.8, cam="shake", pr=[_M + "on"], ah="jump", eH="wide", bH="worry", mkH="sweat", eW="half", bW="angry", lookW=[-16, 0], sfx=[("te", 0.0)]),
] + _BEO + _GIAN + [
    L("A", "h", "Giận chuyện gì, nói anh nghe.", 0.2, SOFT_H, cam="push", pr=[_M + "off"], ah="lean", eH="open", bH="worry", lookH=[18, 0], eW="half", bW="worry", lookW=[0, 28]),
    L("A", "w", "Hôm qua chồng ngủ trước em.", 0.2, SOFTW, foc=_FW, cam="push", pr=[_M + "off"], eW="half", bW="worry", lookW=[0, 28]),
    L("A", "w", "Em chưa kịp kể chuyện mà.", 0.4, SOFTW, foc=_FW, cam="still", pr=[_M + "off"], eW="open", bW="worry", lookW=[-14, 22]),
    Z("B", 1.0, set="phongAm", cam="still", h=_H, w=_W, order="hw", **_c19, tr="fade", pr=[_M + "off"], eH="happy", bH="up", eW="wide", bW="worry", lookW=[-14, 0], sfx=[("tick", 0.0)]),
    L("B", "h", "Giờ kể đi. Anh thức.", 0.3, SOFT_H, cam="push", pr=[_M + "off"], h=[370, 870, 1.0], ah="lean", eH="open", bH="up", lookH=[18, 0], eW="open", bW="up", lookW=[-14, 0]),
    Z("B", 1.0, foc=_FW, cam="push", pr=[_M + "off"], eW="happy", bW="up", sfx=[("heart", 0.1)]),
] + _KET19
# ban ngan ~20 giay cua tap 19
EPISODES["ep19s"] = _A19 + _BEO + _GIAN + [dict(_KET19[0], set="phongAm", h=_H, w=_W, order="hw", **_c19)] + _KET19[1:]

_c20 = dict(cH="home", cW="home")
_AN = dict(cam="drift", tr="flash")
EPISODES["ep20b"] = [
    L("A", "w", "Ủa, sao hổng có tấm nào có chồng?", 0.1, SOFTW, safe=True, set="phongMua", cam="push", **_HW, **_c20, pr=["album"], eW="wide", bW="worry", lookW=[-10, 28], eH="open", bH="up", lookH=[14, 26], hook="SAO ẢNH KHÔNG CÓ CHỒNG?"),
    Z("B", 0.95, set="anhBien", **_AN, sfx=[("slap", 0.0)]),
    Z("C", 0.95, set="anhKem", **_AN, sfx=[("slap", 0.0)]),
    Z("D", 1.2, set="anhNgu", **_AN, sfx=[("slap", 0.0), ("snore", 0.2)]),
    L("E", "w", "Tấm này xóa liền cho em!", 0.1, set="phongMua", cam="shake", **_HW, **_c20, pr=["album"], aw="jump", eW="wide", bW="angry", lookW=[-16, 0], eH="happy", bH="up"),
    L("E", "h", "Tấm đó anh thích nhất.", 0.3, foc=_FH, cam="push", pr=["album"], eH="happy", bH="up", mood=None),
    Z("E", 1.2, cam="still", pr=["album:flip"], eW="half", bW="none", lookW=[-10, 28], eH="open", lookH=[14, 26], sfx=[("slap", 0.1)]),
    L("E", "w", "Chồng đâu?", 0.15, foc=_FW, cam="push", pr=["album"], eW="open", bW="worry", lookW=[-18, 0]),
    L("E", "h", "Có mà. Tấm này nè.", 0.1, cam="still", pr=["album"], ah="lean", eH="open", bH="up", lookH=[12, 28], eW="wide", bW="up", lookW=[-10, 28]),
    Z("F", 1.3, set="anhNgonTay", **_AN, sfx=[("pop", 0.1)]),
    L("G", "w", "Ngón tay hả?", 0.1, set="phongMua", cam="still", **_HW, **_c20, pr=["album"], eW="half", bW="none", lookW=[-18, 0], eH="open", bH="up"),
    L("G", "h", "Ngón tay anh đó. Đẹp trai hông?", 0.2, foc=_FH, cam="push", pr=["album"], eH="happy", bH="up", ah="nod"),
    Z("G", 0.8, cam="still", pr=["album"], aw="hop", eW="happy", bW="up", eH="happy", bH="up", sfx=[("squeak", 0.1)]),
    Z("G", 1.3, foc=_FW, cam="push", pr=["album"], eW="half", bW="worry", lookW=[-6, 28]),
    L("G", "w", "Sao chồng hổng nói em chụp cho?", 0.35, SOFTW, foc=_FW, cam="still", pr=["album"], eW="open", bW="worry", lookW=[-18, 0]),
    L("G", "h", "Anh lo nhìn em, quên mất.", 0.7, SOFT_H, foc=_FH, cam="push", pr=["album"], eH="open", bH="up", lookH=[18, 0]),
    Z("H", 0.9, set="phongMua", cam="still", **_HW, **_c20, pr=["album"], aw="jump", eW="wide", bW="angry", eH="wide", bH="up", lookH=[18, 0], sfx=[("boing", 0.0)]),
    L("I", "w", "Ngồi yên đó. Mười giây!", 0.0, set="phongMua", cam="still", h=[330, 870, 1.0], w=[800, 870, 1.0], order="hw", **_c20, tr="wipe", pr=["camera:10"], eW="happy", bW="up", eH="wide", bH="worry", lookH=[10, 20], sfx=[("beep", 0.1), ("beep", 0.6), ("beep", 1.1)]),
    Z("I", 0.75, cam="hand", w=[1000, 870, 1.0], pr=["camera:3"], aw="walk", eW="happy", bW="up", eH="happy", bH="up", sfx=[("beep", 0.0), ("beep", 0.35)]),
    Z("I", 0.6, cam="shake", w=[720, 850, 1.0], pr=["camera:1"], aw="fly", ah="jump", eW="wide", bW="worry", eH="wide", bH="worry", sfx=[("whoosh", 0.0), ("gasp", 0.1)]),
    Z("J", 1.7, set="anhNhoe", cam="drift", tr="flash", sfx=[("shutter", 0.0), ("bonk", 0.25)]),
    L("K", "h", "Xấu quá. Chụp lại nha?", 0.2, set="phongMua", cam="still", h=[330, 870, 1.0], w=[750, 870, 1.0], order="hw", **_c20, eH="half", bH="worry", lookH=[14, 20], eW="open", lookW=[-10, 24]),
    L("K", "w", "Hông. Tấm này có chồng mà.", 0.5, SOFTW, cam="push", aw="lean", eW="happy", bW="up", eH="wide", bH="up", lookH=[18, 0]),
    Z("L", 3.0, set="anhDan", cam="still", tr="fade", sfx=[("stamp", 0.1), ("sparkle", 0.4)], endq="Nhà bạn ai toàn đứng sau máy ảnh?", endq2="Gửi cho người chụp hình cho bạn ♥"),
]

_c21 = dict(cH="pj", cW="home")
_BL = "blanket:1090"
EPISODES["ep21b"] = [
    L("A", "h", "Khụ khụ... vợ ơi, anh yếu lắm rồi.", 0.1, safe=True, set="phongNgu", cam="push", **_HW, **_c21, pr=[_BL, "table"], ah="shiver", eH="half", bH="worry", lookH=[12, -6], eW="half", bW="none", lookW=[-16, 0], hook="37 ĐỘ MÀ ĐÒI TRĂN TRỐI"),
    Z("B", 0.8, set="nk37", cam="push", sfx=[("beep", 0.1)]),
    L("C", "w", "Ba mươi bảy độ.", 0.1, set="phongNgu", cam="still", foc=_FW, **_HW, **_c21, pr=[_BL, "table"], eW="half", bW="none", lookW=[-18, 0], mood=None),
    L("C", "h", "Cao lắm hả em?", 0.1, foc=_FH, cam="push", pr=[_BL, "table"], eH="wide", bH="worry", lookH=[16, 0]),
    L("C", "w", "Bình thường.", 0.2, foc=_FW, cam="still", pr=[_BL, "table"], eW="half", bW="none", lookW=[-18, 0]),
    Z("C", 0.9, cam="still", pr=["blanket:1010,1090", "table"], eH="half", bH="none", lookH=[-18, 0], eW="half", sfx=[("tick", 0.1), ("tick", 0.5)]),
    L("C", "h", "Anh để lại cho em... đống chén.", 0.1, SOFT_H, foc=_FH, cam="push", pr=["blanket:1010", "table"], eH="half", bH="worry", lookH=[0, -24]),
    L("C", "w", "Vậy trà sữa em uống hết nha.", 0.0, cam="still", pr=["blanket:1010", "table"], aw="away", eW="happy", bW="up", eH="half", bH="worry"),
    L("C", "h", "Trà sữa hả?", 0.0, cam="slam", pr=["blanket:1180,1010", "table"], ah="spring", eH="wide", bH="up", lookH=[18, 0], eW="half", sfx=[("boing", 0.0)]),
    Z("C", 0.9, cam="still", pr=["blanket:1180", "table"], eH="wide", bH="worry", lookH=[14, 0], eW="half", bW="angry", lookW=[-20, 0], sfx=[("tick", 0.1), ("tick", 0.5)]),
    L("C", "h", "Khụ... khụ...", 0.15, cam="still", pr=["blanket:1040,1180", "table"], ah="sink", eH="half", bH="worry", lookH=[0, 0], eW="half", bW="angry", lookW=[-20, 0]),
    Z("C", 1.0, cam="hand", pr=["blanket:1080", "table"], aw="jump", eW="cry", bW="worry", eH="wide", bH="up", lookH=[18, 0], sfx=[("sneeze", 0.0)]),
    L("D", "w", "Chồng ơi... ba mươi chín độ.", 0.0, SOFTW, set="nk39", cam="shake", tr="flash", sfx=[("beep", 0.0), ("beep", 0.18), ("beep", 0.36)]),
    L("E", "h", "Nằm xuống! Đừng nhúc nhích!", 0.0, set="phongNgu", cam="hand", **_HW, **_c21, pr=["blanket:1240", "table"], ah="spring", eH="wide", bH="angry", lookH=[18, 0], eW="half", bW="worry", tr="flash", sfx=[("boing", 0.0)]),
    Z("F", 0.8, set="phongNgu", cam="still", w=_H, h=_W, order="wh", **_c21, tr="wipe", pr=["blanket:1030", "table"], eW="half", bW="worry", eH="wide", bH="worry", lookH=[-18, 0], ah="hop", sfx=[("whoosh", 0.0)]),
    Z("F", 0.55, cam="still", h=_OUTR, pr=["blanket:1030", "table"], eW="open", bW="worry", lookW=[20, 0], sfx=[("step", 0.0)]),
    L("F", "h", "Chén anh rửa. Nhà anh lau.", 0.1, cam="still", h=_W, pr=["blanket:1030", "khan", "chao", "table"], eH="wide", bH="angry", lookH=[-16, 0], eW="wide", bW="up", lookW=[18, 0], sfx=[("step", 0.0)]),
    L("F", "h", "Em khỏe là anh khỏe liền.", 0.4, SOFT_H, foc=_FW, cam="push", pr=["blanket:1030", "khan", "chao", "table"], eH="open", bH="up", lookH=[-18, 0]),
    Z("F", 0.9, foc=_FH, cam="push", pr=["blanket:1030", "khan", "chao", "table"], eW="open", bW="worry", lookW=[18, -4], sfx=[("heart", 0.0)]),
    Z("F", 1.0, cam="still", h=_OUTR, pr=["blanket:1030", "khan", "table"], eW="open", bW="up", lookW=[22, 0], sfx=[("step", 0.0), ("dish", 0.5), ("water", 0.5)]),
    Z("G", 1.8, set="phongNgu", cam="push", foc=[520, 1000, 1.3], w=_H, cW="home", tr="wipe", pr=["blanket:1090", "khan", "tra:out"], aw="nod", eW="happy", bW="up", sfx=[("splash", 0.1), ("squeak", 0.7)]),
    Z("H", 1.3, set="phongNgu", cam="still", w=_H, h=[850, 870, 1.0], order="wh", **_c21, pr=["blanket:1090", "khan", "tra"], eW="wide", bW="worry", lookW=[20, 0], eH="half", bH="none", lookH=[-22, 26], sfx=[("freeze", 0.0), ("tick", 0.6)]),
    L("H", "h", "Vợ... trà mấy độ vậy?", 0.1, foc=[790, 960, 1.35], cam="push", pr=["blanket:1090", "khan", "tra"], eH="half", bH="up", lookH=[-22, 0], eW="wide", bW="worry", lookW=[20, 0]),
    Z("H", 0.6, foc=_FH, cam="still", pr=["blanket:930,1090", "khan"], eW="wide", bW="worry", lookW=[20, 0], sfx=[("squeak", 0.0)]),
    L("H", "w", "Khụ... khụ...", 1.9, cam="push", pr=["blanket:930", "khan", "tra"], aw="shiver", eW="wide", bW="worry", lookW=[18, 0], eH="happy", bH="worry", ah="no", endq="Nhà bạn ai hay giả bệnh nhất?", endq2="Gửi liền cho người đó nè ♥"),
]

# ===================== TAP 22 TRO DI: moi tap mot file tap/epNN.py (bien TAP, viet bang kit.py). File bat dau bang "_" la mau, khong dung thanh tap.
import glob as _glob, os as _os, importlib.util as _iu
def nap_tap(duong_dan):
    sp = _iu.spec_from_file_location("tap_" + _os.path.basename(duong_dan)[:-3], duong_dan); m = _iu.module_from_spec(sp); sp.loader.exec_module(m)
    return m.TAP
def dang_ky(ma, lines):
    EPISODES[ma] = lines
    AMB.update({(ma, l["scene"]): l["am"] for l in lines if l.get("am")})
for _p in sorted(_glob.glob(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "tap", "ep*.py"))): dang_ky(_os.path.basename(_p)[:-3], nap_tap(_p))
