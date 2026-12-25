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
    "ep1": [  # Map len roi ha: phong thay do -> tiem tra sua
        L("A", "wide", "w", "Anh ơi, em thấy dạo này em mập lên rồi hả?", 0.35, eH="half", eW="open", bW="worry", set="dressing", cam="push", prop=["", "phone"],
          pos={"w": [260, 985, 0.8], "h": [790, 1010, 0.75]}, ev=[["zip", 0.1], ["sigh", 2.8], ["phone", 0, 700, 1180, 0.36, ""]]),
        L("B", "close", "h", "Ừ ừ.", 0.5, FLAT_H, focus="h", eH="down", set="plain", bg=["#1a2040", "#2a3a6a"], cam="push",
          ev=[["glow", 0, 540, 880, 1.1, "cyan"], ["phone", 0, 330, 1480, 1, "MEOW"], ["meow", 0.2], ["meow", 1.1]]),
        L("C", "burst", "w", "ANH NÓI GÌ CƠ?!", 0.4, SHOUT, focus="w", eW="angry", big=["ANH NÓI", "GÌ CƠ?!"],
          ev=[["scaleFly", 0.15, 0, 520, 1.0], ["whoosh", 0.15], ["steam", 0.3, 200, 820, 1.2], ["steam", 0.3, 880, 820, 1.2]]),
        L("D", "panic", "h", "Ý anh là, mập, mập đáng yêu!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", set="plain", bg=["#d7f5d7", "#8cc8a0"], cam="pull",
          ev=[["phoneDrop", 0.2, 420, 1180, 1.0], ["clatter", 0.85]]),
        L("E", "twist", "w", "Vậy mai mua trà sữa cho em nha!", 0.25, SWEET_W, focus="w", eW="happy", eH="wide", bH="worry", set="cafe", cam="push", shadow=1480, prop=["0đ", "card"],
          ev=[["boba", 0, 470, 1180, 0.9], ["slurp", 0.6], ["flies", 0, 790, 1530, 1]]),
        L("E", "twist", "h", "Dạ.", 1.0, SAD_H, eW="happy", eH="cry", bH="worry"),
    ],
    "ep2": [  # Thuc khuya: phong ngu dem -> binh minh
        L("A", "wide", "w", "Dạo này em mệt quá, không hiểu sao luôn.", 0.35, eW="half", eH="half", bW="worry", set="bedNight", cam="pull", kW=1, kH=0.6, amb=["cricket"],
          pos={"w": [330, 950, 0.8], "h": [800, 1090, 0.72, True]}, ev=[["zzz", 0, 830, 1000, 1], ["yawn", 0.5]]),
        L("B", "close", "h", "Chắc em ngủ không đủ giấc đó.", 0.4, focus="h", eH="open", bH="worry", set="plain", bg=["#2a2f5a", "#5a4a7a"], cam="push", kH=0.8, amb=["tick"],
          ev=[["glow", 0, 540, 880, 1.1, "warm"], ["thermo", 0.3, 430, 1150, 1]]),
        L("C", "close", "w", "Đủ chứ, em mới ngủ lúc ba giờ sáng thôi.", 0.4, SWEET_W, focus="w", eW="happy", set="plain", bg=["#0a0a1a", "#1a1a3a"], cam="push", kW=1,
          ev=[["vignette", 0, 540, 880, 500], ["glow", 0, 540, 1150, 1.0, "cyan"], ["phone", 0, 330, 1480, 1, "TIKTOK"], ["clock", 0, 900, 640, 0.42, "3:00"], ["hearts", 0.6, 700, 860, 1], ["giggle", 0.9]]),
        L("D", "panic", "h", "BA GIỜ SÁNG Á?!", 0.4, SHOUT, focus="h", eH="wide", bH="worry", set="plain", bg=["#3a1a4a", "#6a2a6a"], cam="pull", kH=0.8,
          ev=[["clock", 0.05, 540, 360, 1.15, "3:00"], ["bell", 0.1]]),
        L("E", "twist", "w", "Ơ, có video mèo dễ thương mà.", 0.3, SWEET_W, focus="w", eW="happy", eH="open", bH="worry", set="bedDawn", cam="push", kW=1, kH=1,
          pos={"w": [330, 980, 1.0], "h": [760, 1060, 0.85]}, ev=[["catIcons", 0.2, 540, 900, 1], ["chirp", 0.6], ["hearts", 1.0, 330, 760, 1]]),
        L("E", "twist", "h", "Thôi, cho anh xem chung.", 1.0, FLAT_H, eW="happy", eH="happy"),
    ],
    "ep3": [  # Dong dinh: phong khach -> tuong day khung
        L("A", "wide", "w", "Anh ơi, đóng giúp em cái đinh lên tường với.", 0.35, eH="half", eW="open", bW="up", set="livingTV", cam="pan", amb=["tv"],
          pos={"w": [300, 980, 0.8], "h": [810, 1010, 0.78]}, ev=[["hammer", 0, 420, 1100, 0.8, "idle"], ["controller", 0, 740, 1200, 0.45], ["game", 0.3], ["game", 1.9]]),
        L("B", "close", "h", "Tí nữa.", 0.5, FLAT_H, focus="h", eH="down", set="plain", bg=["#101830", "#2a3a70"], cam="push",
          ev=[["glow", 0, 540, 880, 1.1, "blue"], ["controller", 0, 540, 1560, 1.3], ["game", 0.1], ["game", 0.9]]),
        L("C", "burst", "w", "TÍ NỮA LÀ BAO LÂU?!", 0.4, SHOUT, focus="w", eW="angry", big=["TÍ NỮA LÀ", "BAO LÂU?!"], bg=["#ff8a50", "#ffb070"],
          ev=[["hammer", 0.05, 820, 700, 2.0, "swing"], ["shock", 0.4, 540, 1100, 1.5, "BỐP!"], ["hit", 0.4]]),
        L("D", "panic", "h", "Đóng liền! Anh đóng liền đây!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", set="plain", bg=["#cfe3f5", "#b4cfe8"], cam="push",
          ev=[["ladder", 0, 200, 1100, 1.0], ["bonk", 0.5], ["stars", 0.55, 560, 1020, 1.2], ["nailFly", 0.5, 640, 1000, 1]]),
        L("E", "twist", "w", "Ngoan lắm. Còn cái tủ nữa nha!", 0.3, SWEET_W, focus="w", eW="happy", eH="wide", bH="worry", set="wallFull", cam="push", shadow=1480,
          ev=[["checklist", 0, 640, 580, 0.8, "12 VIỆC"], ["toolPile", 0, 790, 1540, 1.2], ["clatter", 0.9]]),
        L("E", "twist", "h", "Dạ.", 1.0, SAD_H, eW="happy", eH="cry", bH="worry"),
    ],
    "ep4": [  # Ngay ky niem: nha hang lang man
        L("A", "wide", "w", "Anh còn nhớ hôm nay là ngày gì không?", 0.35, eH="open", eW="open", bW="up", set="restaurant", cam="push",
          pos={"w": [270, 960, 0.75], "h": [830, 985, 0.75, True]}, ev=[["sigh", 1.5]]),
        L("B", "close", "h", "Ờ, ngày thứ Ba?", 0.5, focus="h", eH="wide", bH="worry", set="plain", bg=["#f4e9d8", "#d8c2a0"], cam="push", look="sweep", amb=["tick"],
          ev=[["calendar", 0, 860, 330, 1.1, "THỨ BA"]]),
        L("C", "burst", "w", "NGÀY KỶ NIỆM!", 0.4, SHOUT, focus="w", eW="angry", big=["NGÀY", "KỶ NIỆM!"], bg=["#c0283c", "#e0485c"],
          ev=[["heartBreak", 0.35, 540, 1100, 1.1], ["glass", 0.35]]),
        L("D", "panic", "h", "Anh nhớ mà! Nhớ từ sáng rồi!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", set="plain", bg=["#d7f5d7", "#8cc8a0"], cam="push",
          ev=[["pocket", 0.3, 540, 1180, 1.0], ["whoosh", 0.3]]),
        L("E", "twist", "w", "Vậy quà của em đâu?", 0.3, SWEET_W, focus="w", eW="half", bW="angry", eH="wide", bH="worry", set="restaurant", cam="pull",
          pos={"w": [300, 985, 0.95], "h": [800, 1010, 0.78]}, ev=[["cake", 0, 540, 1560, 0.75], ["giftBow", 0, 800, 862, 0.8], ["violin", 0.4], ["smoke", 1.5, 540, 1480], ["puff", 1.5]]),
        L("E", "twist", "h", "Quà là anh đây.", 1.0, SAD_H, eW="half", bW="angry", eH="cry", bH="worry"),
    ],
    "ep5": [  # An kieng: bep -> tu lanh nua dem
        L("A", "wide", "w", "Từ mai em ăn kiêng nha, anh nhớ nhắc em.", 0.35, eH="half", eW="open", bW="up", set="kitchen", cam="pan", amb=["water"],
          pos={"w": [470, 980, 0.8], "h": [880, 1000, 0.78, True]}, ev=[["chop", 0.4], ["chop", 0.9], ["chop", 1.6]]),
        L("B", "close", "h", "Ừ, em giỏi quá.", 0.5, FLAT_H, focus="h", eH="half", set="plain", bg=["#ffe6b0", "#f0b060"], cam="push", amb=["sizzle"],
          ev=[["pan", 0, 540, 1560, 1.0], ["steam", 0.2, 300, 1400, 1.3]]),
        L("C", "close", "w", "Hôm nay là ngày cuối được ăn thả ga!", 0.4, SWEET_W, focus="w", eW="happy", set="plain", bg=["#050a14", "#0a1a2a"], cam="push", kW=0.5, amb=["hum"],
          ev=[["vignette", 0, 540, 880, 520], ["glow", 0, 150, 950, 1.6, "cyan"], ["food", 0, 540, 1480, 1.3], ["crunch", 0.7]]),
        L("D", "panic", "h", "Hôm qua em cũng nói vậy mà?!", 0.4, FAST_H, focus="h", eH="wide", bH="worry", set="plain", bg=["#d7f5d7", "#8cc8a0"], cam="push",
          ev=[["calendar", 0, 860, 330, 1.1, "NGÀY CUỐI|7"], ["pen", 0.2], ["pen", 0.45], ["pen", 0.7], ["pen", 0.95], ["pen", 1.2]]),
        L("E", "twist", "w", "ANH NÓI GÌ CƠ?!", 0.3, SHOUT, focus="w", eW="angry", bW="angry", eH="wide", bH="worry", set="diner", cam="push",
          ev=[["plates", 0, 560, 1450, 0.8, "6"], ["bill", 0.3, 790, 1490, 1.0, "450K"], ["print", 0.3]]),
        L("E", "twist", "h", "Dạ, không có gì.", 1.0, SAD_H, eW="angry", bW="angry", eH="cry", bH="worry"),
    ],
}
