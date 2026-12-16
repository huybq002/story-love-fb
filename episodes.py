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
    # ---------------------------------------------------------------- tap 7: BAN TIN TRUYEN HINH (tat mat tich -> phong vien chinh la thu pham)
    "ep7": [
        L("A", "w", "Thưa quý vị, một chiếc tất đã mất tích bí ẩn trong đêm.", 0.3, None, set="newsdesk", cam="push", w=[540, 900, 0.92], card="BẢN TIN 19 GIỜ", cardc="#ff9a9a", tr="fade", eW="happy", bW="up", mood="vui", sfx=[("ding", 0.0)]),
        L("A", "w", "Phóng viên Bo, tình hình hiện trường thế nào?", 0.4, None, eW="open", bW="up"),
        L("B", "h", "Tôi đang ở trước máy giặt, nghi phạm đang xoay rất nhanh!", 0.3, None, set="livewash", cam="hand", h=[790, 900, 0.9], ah="shiver", tr="wipe", eH="wide", bH="worry", mood="hoang", sfx=[("wash", 0.2)]),
        L("B", "w", "Anh có manh mối nào không?", 0.3, None, eH="wide", bH="worry", mood="nghi"),
        L("B", "h", "Có. Chỉ còn một chiếc tất, và nó là tất của tôi.", 0.4, None, eH="open", bH="worry", sfx=[("pop", 2.6)]),
        L("C", "w", "Vậy chiếc tất kia nằm trong túi áo anh.", 0.3, None, set="newsend", cam="push", w=[300, 880, 0.88], h=[790, 900, 0.88], tr="flash", eW="angry", bW="angry", eH="wide", bH="worry", mood="lanh", pop=["TẤT!", 540, 640], sfx=[("buzz", 0.0)]),
        L("C", "h", "Tôi xin rút lại bản tin.", 1.0, None, eH="cry", bH="worry", mood="buon"),
    ],
    # ---------------------------------------------------------------- tap 8: PHIEN TOA GIA DINH (vo la tham phan, chong nhan toi de duoc rua bang nuoc am)
    "ep8": [
        L("A", "w", "Bị cáo Bo bị cáo buộc không rửa chén năm ngày.", 0.3, None, set="courtroom", cam="push", w=[540, 760, 0.82], h=[540, 1370, 0.66], card="PHIÊN TÒA", cardc="#ffd45a", tr="fade", eW="angry", bW="angry", eH="open", bH="worry", mood="lanh", sfx=[("gavel", 0.1)]),
        L("A", "h", "Tôi xin phản đối!", 0.3, None, eH="wide", bH="worry", ah="hop", eW="angry", bW="angry", mood="hoang", sfx=[("gasp", 0.0)]),
        L("A", "w", "Phản đối vì lý do gì?", 0.4, None, eW="angry", bW="angry", eH="wide", mood="nghi"),
        L("B", "h", "Vì chén đó của em dùng, anh chỉ dùng ly.", 0.3, None, set="dishtower", cam="drift", h=[210, 900, 0.8], w=[870, 900, 0.8], tr="wipe", eH="wide", bH="worry", eW="open", mood="hoang", sfx=[("dish", 2.4)]),
        L("B", "w", "Ly cũng chưa rửa!", 0.5, None, eW="angry", bW="angry", eH="wide", mood="gian", sfx=[("gavel", 0.0)]),
        L("C", "h", "Vậy tôi xin nhận tội, đổi lại được rửa bằng nước ấm.", 0.3, None, set="sinkwash", cam="push", h=[300, 880, 0.88], w=[790, 880, 0.88], tr="flash", eH="cry", bH="worry", eW="open", sfx=[("water", 2.8)]),
        L("C", "w", "Chấp thuận. Phiên tòa bế mạc. Em rửa nốt phần còn lại.", 0.4, None, eW="happy", bW="up", eH="wide", mood="diu", sfx=[("gavel", 0.2)]),
        Z("C", 1.2, None, sfx=[("water", 0.0)]),
    ],
    # ---------------------------------------------------------------- tap 9: PHIM CAM den trang, chi co piano + chu (khong thoai)
    "ep9": [
        Z("A", 2.8, "Anh đã hứa đón em.", set="eave_rain", cam="push", w=[360, 900, 0.9], bw=True, card="CHIỀU MƯA", cardc="#ffffff", tr="fade", cc="#ff8ac8", eW="open", bW="worry", sfx=[("thunder", 0.3)]),
        Z("A", 2.0, "Mưa ngày càng nặng hạt.", cc="#ffe36a", eW="half", bW="worry"),
        Z("B", 2.6, "Anh mang dù rồi mà!", set="street_run", cam="hand", h=[100, 960, 0.9, 900, 960, 0.9], ah="walk", bw=True, tr="flash", cc="#7ad0ff", eH="wide", bH="worry", sfx=[("wind", 0.0), ("thunder", 0.8)]),
        Z("B", 1.8, "Dù đang bay về phía chân trời.", cc="#ffe36a", eH="cry", bH="worry"),
        Z("C", 2.4, "Em có dù từ sáng.", set="shared_umb", cam="push", w=[400, 900, 0.9], h=[700, 900, 0.9], bw=True, tr="wipe", cc="#ff8ac8", eW="happy", bW="up", eH="wide", bH="worry"),
        Z("C", 2.6, "Sao em không nói sớm?", cc="#7ad0ff", eW="happy", eH="happy", bH="up"),
        Z("C", 1.4, None, eW="happy", eH="happy", sfx=[("sparkle", 0.0)]),
    ],
    # ---------------------------------------------------------------- tap 10: TRONG XE + GIONG GPS (nguoi thu ba)
    "ep10": [
        L("A", "g", "Quẹo phải.", 0.3, None, set="car_int", cam="hand", w=[790, 900, 0.88], h=[300, 900, 0.88], card="TRÊN ĐƯỜNG", cardc="#ffd45a", tr="fade", eH="open", eW="open", sfx=[("nav", 0.0)]),
        L("A", "w", "Anh quẹo trái làm gì?", 0.3, None, eW="angry", bW="angry", eH="wide", bH="worry", mood="gian", sfx=[("honk", 0.3)]),
        L("A", "h", "Anh biết đường tắt.", 0.3, None, eH="wide", bH="worry", eW="angry", mood="hoang"),
        L("A", "g", "Đang tính lại lộ trình.", 0.5, None, eH="wide", eW="angry", sfx=[("nav", 0.0)]),
        L("B", "w", "Anh nói biết đường tắt hôm qua rồi.", 0.3, None, set="rotary", cam="drift", tr="wipe", mood="don", sfx=[("honk", 0.0)]),
        L("B", "h", "Hôm qua anh đi bộ.", 0.3, None, mood="hoang", sfx=[("honk", 1.0)]),
        L("B", "w", "Thôi để em lái, anh giữ GPS.", 0.5, None, mood="diu"),
        L("C", "g", "Bạn đã đến nơi.", 0.3, None, set="market", cam="push", w=[790, 900, 0.88], h=[300, 900, 0.88], tr="flash", eW="happy", eH="wide", bH="up", sfx=[("nav", 0.0), ("ding", 0.6)]),
        L("C", "h", "Đường tắt đó, anh nói rồi mà.", 0.4, None, eH="happy", bH="up", eW="half", mood="vui"),
        L("C", "w", "Ừ. Đường tắt dài hơn một tiếng.", 1.0, None, eW="happy", bW="up", eH="happy", mood="diu"),
    ],
    # ---------------------------------------------------------------- tap 11: KINH DI NHAI (vo la nguoi xu ly con gian)
    "ep11": [
        L("A", "w", "Anh nghe thấy không? Có tiếng gì đó.", 0.3, WH_W, set="bedroom_moon", cam="push", w=[790, 900, 0.85], h=[300, 900, 0.85], card="ĐÊM KHUYA", cardc="#9ad8ff", tr="fade", eW="wide", bW="worry", eH="wide", aw="shiver", mood="hoang", sfx=[("heart", 0.2), ("thunder", 1.6)]),
        L("A", "h", "Em ở yên đây, anh đi xem.", 0.5, WH_H, eH="half", bH="worry", eW="wide", mood="diu"),
        L("B", "h", "Nếu anh không về, đừng mở tủ lạnh.", 0.7, WH_H, set="hall_flash", cam="push", h=[540, 900, 0.9], ah="walk", tr="wipe", eH="wide", bH="worry", sfx=[("creak", 0.2), ("step", 0.0)]),
        L("C", "w", "Là con gián. Tụi nó có cánh.", 0.4, None, set="kitchen_roach", cam="drift", w=[740, 880, 0.88], h=[290, 980, 0.75], tr="flash", eW="half", bW="angry", eH="wide", bH="worry", ah="shiver", mood="lanh", sfx=[("gasp", 0.0)]),
        L("C", "h", "Cho anh hít thở một chút.", 0.3, None, eH="cry", bH="worry", ah="shiver", mood="buon"),
        L("C", "w", "Để em.", 0.4, None, eW="angry", bW="angry", mood="gian"),
        Z("D", 1.8, None, set="roach_hit", cam="shake", w=[740, 880, 0.88], h=[290, 980, 0.75], tr="flash", eW="angry", bW="angry", eH="wide", bH="worry", pop=["BỐP!", 540, 760], sfx=[("whoosh", 0.0), ("slap", 0.14)]),
        Z("D", 1.0, None, eW="happy", eH="wide", bH="worry"),
    ],
}
