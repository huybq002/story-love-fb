"""5 tap rai ca (chong Bo nau, vo Mit tim). Moi tap: 5 canh wide/close/burst/panic/twist. Chu y: tranh dau '...' (edge-tts loi)."""
VOICE = {
    "w": dict(rate="+0%", pitch="+8Hz", vol="+0%"),
    "h": dict(rate="-5%", pitch="-12Hz", vol="+0%"),
}
SHOUT = dict(rate="+10%", pitch="+30Hz", vol="+40%")
FAST_H = dict(rate="+25%", pitch="+10Hz", vol="+10%")
SAD_H = dict(rate="-25%", pitch="-20Hz", vol="-10%")
SWEET_W = dict(rate="+0%", pitch="+20Hz", vol="+0%")
FLAT_H = dict(rate="-10%", pitch="-12Hz", vol="+0%")


def L(scene, layout, who, text, pad=0.4, style=None, **kw):
    d = dict(scene=scene, layout=layout, who=who, text=text, pad=pad, **(style or VOICE[who]))
    d.update(kw)
    return d


EPISODES = {
    "ep1": [  # Map len roi ha
        L("A", "wide", "w", "Anh ơi, em thấy dạo này em mập lên rồi hả?", 0.35, eH="half", eW="open", bW="up", prop=["", "phone"], bg=["#ffecaf", "#f0e0a0"], set="fitting"),
        L("B", "close", "h", "Ừ ừ.", 0.5, FLAT_H, focus="h", eH="down", prop=["VIDEO MÈO", "phone"], bg=["#bed7f5", "#7896d2"], set="glow"),
        L("C", "burst", "w", "ANH NÓI GÌ CƠ?!", 0.4, SHOUT, focus="w", eW="angry", big=["ANH NÓI", "GÌ CƠ?!"], set="scaleburst"),
        L("D", "panic", "h", "Ý anh là, mập, mập đáng yêu!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="mirror"),
        L("E", "twist", "w", "Vậy mai mua trà sữa cho em nha!", 0.25, SWEET_W, focus="w", eW="happy", eH="wide", bH="worry", prop=["0đ", "card"], bg=["#ffcde1", "#ff96be"], set="teashop"),
        L("E", "twist", "h", "Dạ.", 1.0, SAD_H, eW="happy", eH="cry", bH="worry"),
    ],
    "ep2": [  # Thuc khuya
        L("A", "wide", "w", "Dạo này em mệt quá, không hiểu sao luôn.", 0.35, eW="half", eH="open", bW="worry", bg=["#4a4f8f", "#3a3f7a"], floor="#5a5f9f", set="bedroom"),
        L("B", "close", "h", "Chắc em ngủ không đủ giấc đó.", 0.4, focus="h", eH="open", bH="worry", bg=["#bed7f5", "#7896d2"], set="lamp"),
        L("C", "close", "w", "Đủ chứ, em mới ngủ lúc ba giờ sáng thôi.", 0.4, SWEET_W, focus="w", eW="happy", prop=["TIKTOK", "phone"], bg=["#1a1a3a", "#3a2a5a"], set="blanket"),
        L("D", "panic", "h", "BA GIỜ SÁNG Á?!", 0.4, SHOUT, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="alarm"),
        L("E", "twist", "w", "Ơ, có video mèo dễ thương mà.", 0.3, SWEET_W, focus="w", eW="happy", eH="open", bH="worry", prop=["3:00", "card"], bg=["#2b2f6b", "#7a4fb0"], set="tent"),
        L("E", "twist", "h", "Thôi, cho anh xem chung.", 1.0, FLAT_H, eW="happy", eH="happy"),
    ],
    "ep3": [  # Dong dinh
        L("A", "wide", "w", "Anh ơi, đóng giúp em cái đinh lên tường với.", 0.35, eH="half", eW="open", bW="up", prop=["", "phone"], bg=["#d8f0ff", "#b8dcf0"], set="livingwall"),
        L("B", "close", "h", "Tí nữa.", 0.5, FLAT_H, focus="h", eH="down", prop=["GAME", "phone"], bg=["#bed7f5", "#7896d2"], set="gamescreen"),
        L("C", "burst", "w", "TÍ NỮA LÀ BAO LÂU?!", 0.4, SHOUT, focus="w", eW="angry", big=["TÍ NỮA LÀ", "BAO LÂU?!"], set="hammerburst"),
        L("D", "panic", "h", "Đóng liền! Anh đóng liền đây!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="ladder"),
        L("E", "twist", "w", "Ngoan lắm. Còn cái tủ nữa nha!", 0.3, SWEET_W, focus="w", eW="happy", eH="wide", bH="worry", prop=["12 việc", "card"], bg=["#ffe2b0", "#ffa86e"], set="fullwall"),
        L("E", "twist", "h", "Dạ.", 1.0, SAD_H, eW="happy", eH="cry", bH="worry"),
    ],
    "ep4": [  # Ngay ky niem
        L("A", "wide", "w", "Anh còn nhớ hôm nay là ngày gì không?", 0.35, eH="half", eW="open", bW="up", bg=["#ffe8d0", "#f2d0b0"], set="dinner"),
        L("B", "close", "h", "Ờ, ngày thứ Ba?", 0.5, focus="h", eH="wide", bH="worry", bg=["#fff0c8", "#f0c878"], set="calendar"),
        L("C", "burst", "w", "NGÀY KỶ NIỆM!", 0.4, SHOUT, focus="w", eW="angry", big=["NGÀY", "KỶ NIỆM!"], set="heartburst"),
        L("D", "panic", "h", "Anh nhớ mà! Nhớ từ sáng rồi!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="pockets"),
        L("E", "twist", "w", "Vậy quà của em đâu?", 0.3, SWEET_W, focus="w", eW="open", bW="angry", eH="wide", bH="worry", prop=["0 quà", "card"], bg=["#f0d0ff", "#c890f0"], set="cake"),
        L("E", "twist", "h", "Quà là anh đây.", 1.0, SAD_H, eW="angry", bW="angry", eH="cry", bH="worry"),
    ],
    "ep5": [  # An kieng
        L("A", "wide", "w", "Từ mai em ăn kiêng nha, anh nhớ nhắc em.", 0.35, eH="half", eW="open", bW="up", prop=["", "phone"], bg=["#e4f6d4", "#c8e8b0"], set="kitchen"),
        L("B", "close", "h", "Ừ, em giỏi quá.", 0.5, FLAT_H, focus="h", eH="half", bg=["#bed7f5", "#7896d2"], set="stove"),
        L("C", "close", "w", "Hôm nay là ngày cuối được ăn thả ga!", 0.4, SWEET_W, focus="w", eW="happy", prop=["TRÀ SỮA", "card"], bg=["#ffd9e8", "#ff9cc0"], set="fridgenight"),
        L("D", "panic", "h", "Hôm qua em cũng nói vậy mà?!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="redcalendar"),
        L("E", "twist", "w", "ANH NÓI GÌ CƠ?!", 0.3, SHOUT, focus="w", eW="angry", bW="angry", eH="wide", bH="worry", prop=["450k", "card"], bg=["#ffb0a0", "#ff6e5a"], set="bill"),
        L("E", "twist", "h", "Dạ, không có gì.", 1.0, SAD_H, eW="angry", bW="angry", eH="cry", bH="worry"),
    ],
    "ep6": [  # Anh co yeu em khong
        L("A", "wide", "w", "Anh ơi, anh có yêu em không?", 0.35, eH="half", eW="open", bW="up", prop=["", "phone"], bg=["#ffe3ec", "#f5c6d8"], set="tvroom"),
        L("B", "close", "h", "Có.", 0.5, FLAT_H, focus="h", eH="down", prop=["BÓNG ĐÁ", "phone"], bg=["#bed7f5", "#7896d2"], set="pitch"),
        L("C", "burst", "w", "ANH TRẢ LỜI QUA LOA!", 0.4, SHOUT, focus="w", eW="angry", big=["TRẢ LỜI", "QUA LOA!"], set="storm"),
        L("D", "panic", "h", "Anh yêu em nhất trên đời! Nhất luôn!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", bg=["#d7f5d7", "#8cc8a0"], set="wedding"),
        L("E", "twist", "w", "Ngoan lắm. Mười phút nữa em hỏi lại nha!", 0.3, SWEET_W, focus="w", eW="happy", eH="wide", bH="worry", prop=["99 lần", "card"], bg=["#ffcde1", "#ff96be"], set="tally"),
        L("E", "twist", "h", "Dạ, anh chờ.", 1.0, SAD_H, eW="happy", eH="cry", bH="worry"),
    ],
}
