"""FILE MẪU phim dài 16:9 (2 cảnh rút từ tập 2, chỉ để học cách viết). Tập thật: chép sang phim/film3.py, biến PHIM.
Thử:  python3 tools/dung.py kiem phim/_mau.py   và   python3 tools/dung.py xem phim/_mau.py
KHUNG 1920x1080, sàn y=800. P(x, cỡ): đứng tại x (giữ 250..1670). go=dict(bo=P(900)), mv=1.0: đi tới đó trong 1 giây.
DÒNG ĐẦU MỖI CẢNH khai: set, cam, cast (ai có mặt), cos (trang phục), emo, nhac, am; thêm card (thẻ nơi chốn), tr (fade|flash|wipe) nếu cần.
Các dòng sau chỉ ghi thứ THAY ĐỔI. emo, anim, lean giữ nguyên tới khi đổi; props phải ghi lại nếu còn cầm trên tay, props=[] là cất đi.
nhac: vui | nhe | len (rón rén) | am (ấm) | lang (lắng) | im.   am: hum | night | traffic | tea | gold | rain | crowd.
Quay lại một nơi đã quay: đặt TÊN CẢNH MỚI (B1, B2), không dùng lại tên cũ.
Tên bối cảnh, đạo cụ, trang phục có thật: python3 tools/dung.py ten"""
from films import L, Z, P, PR

PHIM = [
    # ---- A: trên phố, trước tiệm vàng (chọn cảnh không có biển hiệu ở giữa phía trên, vì chữ hook nằm ở đó). Ai muốn gì: Mít muốn biết Bo mua cho ai. Cái gì cản: chỉ đứng ngoài nhìn vào.
    L("A", "ba", "Tiệm Vàng Ánh Vàng. Nhận đặt làm theo yêu cầu.", 0.3, set="street", cam="push", nhac="nhe", am="traffic",
      cast=dict(ba=P(420), ti=P(760, 0.5), mit=P(1130)), cos=dict(ba="main", ti="main", mit="dress"),
      emo=dict(ba=("open", "none"), mit=("open", "worry"), ti=("happy", "up")), hook="CHỒNG MUA VÀNG CHO AI?", mood="nghi"),
    L("A", "mit", "Tiệm vàng. Chồng em mua vàng cho ai trời?", 0.3, emo=dict(mit=("wide", "worry")), mood="hoang"),
    Z("A", 1.6, "(Tí nhích sát lại, bụng kêu rột rột)", emo=dict(ti=("wide", "up"), mit=("half", "none")), go=dict(ti=P(840, 0.5)), mv=0.8),
    # ---- B: trong tiệm. NHƯNG: người xem biết điều Mít không biết.
    L("B", "vang", "Chú Bo, cỡ nhẫn của cô nhà mình, chú đo chưa?", 0.3, set="goldshop", cam="drift", nhac="am", am="gold", tr="fade",
      cast=dict(vang=P(1300), bo=P(640)), cos=dict(vang="main", bo="work"), emo=dict(vang=("happy", "none"), bo=("open", "worry")), mood="vui"),
    L("B", "bo", "Dạ bác, cho con thêm thời gian. Vợ con tinh lắm.", 0.4, emo=dict(bo=("happy", "worry")), mood="diu"),
    Z("B", 1.8, "(Bác Vàng đưa cái kẹp cá. Bo mắt sáng rỡ)", props=[PR("hairclip", on="bo", dx=170, dy=170, s=1.3)], emo=dict(bo=("happy", "up")), sfx=[("sparkle", 0.3)]),
    L("B", "bo", "Quà tạm, vợ vui là được.", 2.6, props=[PR("hairclip", on="bo", dx=170, dy=170, s=1.3)], emo=dict(bo=("happy", "none")), mood="diu",
      endq="TẬP SAU: BO ĐO NGÓN TAY VỢ BẰNG CÁCH NÀO?"),
]
