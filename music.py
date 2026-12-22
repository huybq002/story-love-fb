"""Nhac nen tong hop cho tung tap (numpy, khong dung file ngoai). Moi tap: tiet tau, giong, giai dieu, nhac cu rieng.
Moi canh co the doi mau nhac / tat bot lop (d trong, b bass, c hop am, m giai dieu, p pad, t tick) de nhac theo dien bien.
Nhac tu ha nho khi co loi thoai (ducking)."""
import numpy as np

SR = 24000
_N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def hz(name):
    n = name[0]; r = name[1:]; acc = 0
    while r and r[0] in "#b": acc += 1 if r[0] == "#" else -1; r = r[1:]
    m = 12 * (int(r) + 1) + _N[n] + acc
    return 440.0 * 2 ** ((m - 69) / 12)


def T(d): return np.arange(int(SR * d)) / SR


# ------------------------------------------------------------------ nhac cu
def inst(kind, f, d, v=1.0):
    d = max(d, 0.08); t = T(d + 0.5)
    if kind == "marimba":
        y = np.sin(2 * np.pi * f * t) * np.exp(-5 * t) + 0.35 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-16 * t)
    elif kind == "pluck":
        y = sum(np.sin(2 * np.pi * h * f * t) * np.exp(-(2.5 + 2.2 * h) * t) / h for h in range(1, 6))
    elif kind == "bass":
        y = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(4 * np.pi * f * t) + 0.2 * np.sin(6 * np.pi * f * t)) * np.exp(-2.2 * t / max(d, 0.2))
        y *= np.minimum(1, t / 0.012)
    elif kind == "epiano":
        y = np.sin(2 * np.pi * f * t + 1.6 * np.exp(-4 * t) * np.sin(2 * np.pi * f * t)) * np.exp(-1.6 * t / max(d, 0.3))
        y += 0.12 * np.sin(2 * np.pi * 7 * f * t) * np.exp(-22 * t)
    elif kind == "brass":
        y = sum(np.sin(2 * np.pi * h * f * t) / h for h in range(1, 9)) * np.minimum(1, t / 0.03) * np.exp(-3 * np.maximum(0, t - d) / 0.2)
        y *= 0.5
    elif kind == "wah":  # trombone hai huoc
        vib = 1 + 0.02 * np.sin(2 * np.pi * 6 * t)
        y = sum(np.sin(2 * np.pi * h * f * vib * t) / h for h in range(1, 7)) * np.minimum(1, t / 0.04) * 0.5
    elif kind == "pad":
        y = sum(np.sin(2 * np.pi * f * (1 + dt) * t) for dt in (-0.004, 0, 0.004)) / 3 + 0.4 * np.sin(np.pi * f * t)
        y *= np.minimum(1, t / 0.4) * np.exp(-2 * np.maximum(0, t - d) / 0.4)
    elif kind == "bell":
        y = np.sin(2 * np.pi * f * t) * np.exp(-3.5 * t) + 0.3 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-6 * t) + 0.15 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-10 * t)
    elif kind == "uke":
        y = sum(np.sin(2 * np.pi * h * f * t) * np.exp(-(3 + 1.8 * h) * t) / h ** 1.2 for h in range(1, 5)); y *= np.minimum(1, t / 0.004)
    elif kind == "piano":
        y = sum(np.sin(2 * np.pi * h * f * t) * np.exp(-(1.6 + 1.5 * h) * t) / h ** 1.1 for h in range(1, 7)) * np.minimum(1, t / 0.003)
        y += 0.4 * np.sin(2 * np.pi * f * 1.004 * t) * np.exp(-2.2 * t)
    elif kind == "vibes":
        y = np.sin(2 * np.pi * f * t) * np.exp(-1.8 * t) * (1 + 0.25 * np.sin(2 * np.pi * 5 * t)) + 0.2 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-8 * t)
    else:
        y = np.sin(2 * np.pi * f * t) * np.exp(-3 * t)
    return (y * v).astype(np.float32)


def kick(v=1.0):
    t = T(0.25); ph = 2 * np.pi * np.cumsum(120 * np.exp(-25 * t) + 45) / SR
    return (np.sin(ph) * np.exp(-12 * t) * v).astype(np.float32)


def snare(v=1.0):
    t = T(0.2); r = np.random.RandomState(2).randn(len(t))
    return ((r * np.exp(-22 * t) * 0.6 + np.sin(2 * np.pi * 190 * t) * np.exp(-25 * t) * 0.5) * v).astype(np.float32)


def hat(v=0.5):
    t = T(0.06); r = np.random.RandomState(3).randn(len(t)); r = r - np.convolve(r, np.ones(5) / 5, "same")
    return (r * np.exp(-60 * t) * v).astype(np.float32)


def wood(v=0.8):
    t = T(0.08); return (np.sin(2 * np.pi * 880 * t) * np.exp(-45 * t) * v + np.sin(2 * np.pi * 1320 * t) * np.exp(-60 * t) * v * 0.4).astype(np.float32)


def shaker(v=0.4):
    t = T(0.09); r = np.random.RandomState(5).randn(len(t)); r = r - np.convolve(r, np.ones(4) / 4, "same")
    return (r * np.sin(np.pi * t / 0.09) * v * 0.7).astype(np.float32)


def put(buf, x, t):
    i = int(t * SR)
    if i < 0 or i >= len(buf): return
    n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n]


# ------------------------------------------------------------------ du lieu giai dieu (8 o/bar, None = nghi)
def S(s): return [None if w == "." else w for w in s.split()]


def C(*chords):  # moi hop am: (o bat dau, [nots], so phach)
    return list(chords)


CFG = {
    # --- TAP 1: game show, vui, tuoi, C truong, 128 bpm, marimba + brass stab
    "ep1": dict(bpm=128, final="sting",
        pat={"main": dict(
            chords=[[(1, "C4 E4 G4", 0.5), (3, "C4 E4 G4", 0.5), (5, "C4 E4 G4", 0.5)], [(1, "C4 E4 A4", 0.5), (3, "C4 E4 A4", 0.5), (5, "C4 E4 A4", 0.5)],
                    [(1, "C4 F4 A4", 0.5), (3, "C4 F4 A4", 0.5), (5, "C4 F4 A4", 0.5)], [(1, "B3 D4 G4", 0.5), (3, "B3 D4 G4", 0.5), (5, "B3 D4 G4", 0.5), (7, "D4 G4 B4", 0.4)]],
            bass=[S("C2 . C3 . G2 . C3 ."), S("A1 . A2 . E2 . A2 ."), S("F1 . F2 . C2 . F2 ."), S("G1 . G2 . D2 . G2 B2")],
            mel=[S("E5 G5 C6 G5 E5 G5 E5 ."), S("E5 A5 C6 A5 E5 A5 E5 ."), S("F5 A5 C6 A5 F5 A5 C6 ."), S("D5 G5 B5 G5 D5 G5 B5 D6")],
            drums="rock", ins=dict(c="brass", b="bass", m="marimba")),
          "tense": dict(chords=[[(0, "D3 A3", 4)]], bass=[S("D2 . D2 . D2 . D2 .")], mel=[S(". . . . . . . .")], drums="pulse", ins=dict(c="pad", b="bass", m="bell"))},
        scenes={"A": ("main", "dbcm"), "B": ("tense", "bpt"), "C": ("main", "dbcm"), "D": ("main", "dbcm"), "E": ("tense", "b")}),
    # --- TAP 2: lo-fi dem khuya, F truong jazz, 80 bpm, epiano + vibes
    "ep2": dict(bpm=80, final="Fmaj", swing=0.12,
        pat={"main": dict(
            chords=[[(0, "A3 C4 E4 G4", 4)], [(0, "G3 B3 D4 E4", 2), (4, "C4 E4 G4 A4", 2)], [(0, "F3 A3 C4 E4", 4)], [(0, "E3 G3 Bb3 D4", 2), (4, "A3 C4 E4 G4", 2)]],
            bass=[S("F2 . . . C3 . . ."), S("E2 . . . A2 . . ."), S("D2 . . . A2 . . ."), S("G2 . . . C3 . . .")],
            mel=[S("A4 . C5 . . G4 . ."), S(". E5 . D5 C5 . . ."), S("A4 . . C5 . D5 . ."), S("C5 . . . . . . .")],
            drums="lofi", ins=dict(c="epiano", b="bass", m="vibes")),
          "tender": dict(
            chords=[[(0, "F3 A3 C4 E4", 4)], [(0, "G3 B3 D4 F4", 4)], [(0, "E3 G3 B3 D4", 4)], [(0, "A3 C4 E4 G4", 4)]],
            bass=[S("F2 . . . . . C3 ."), S("G2 . . . . . D3 ."), S("E2 . . . . . B2 ."), S("A2 . . . . . E3 .")],
            mel=[S("C5 . E5 . A5 . G5 ."), S("B4 . D5 . G5 . F5 ."), S("G4 . B4 . E5 . D5 ."), S("E5 . . . C5 . . .")],
            drums="lofi", ins=dict(c="epiano", b="bass", m="bell"))},
        scenes={"A": ("main", "dbcm"), "B": ("main", "dbcm"), "C": ("main", "bc"), "D": ("main", "bcm"), "E": ("tender", "bcmp")}),
    # --- TAP 3: hai hinh the chat, mo "nhon nhip" kieu hoat hinh, A thu, 112 bpm, pizz + woodblock
    "ep3": dict(bpm=112, final="Amaj",
        pat={"main": dict(
            chords=[[(1, "C4 E4", 0.3), (3, "C4 E4", 0.3), (5, "C4 E4", 0.3), (7, "C4 E4", 0.3)], [(1, "B3 D4 G#3", 0.3), (3, "B3 D4 G#3", 0.3), (5, "B3 D4 G#3", 0.3), (7, "B3 D4 G#3", 0.3)],
                    [(1, "C4 E4", 0.3), (3, "C4 E4", 0.3), (5, "C4 E4", 0.3), (7, "C4 E4", 0.3)], [(1, "B3 D4 G#3", 0.3), (3, "B3 D4 G#3", 0.3), (5, "A3 C4 E4", 0.3), (7, "A3 C4 E4", 0.3)]],
            bass=[S("A2 . E3 . A2 . E3 ."), S("E2 . B2 . E2 . B2 ."), S("A2 . E3 . A2 . E3 ."), S("E2 . B2 . A2 . E3 .")],
            mel=[S("A4 . C5 . B4 . A4 ."), S("G#4 . B4 . A4 . . ."), S("E4 . G4 . F4 . E4 ."), S("D#4 . F#4 . E4 . . .")],
            drums="wood", ins=dict(c="pluck", b="pluck", m="marimba")),
          "tiptoe": dict(chords=[[(0, "E3 B3", 4)]], bass=[S("E2 . . . . . . .")], mel=[S(". . . . . . . .")], drums="none", ins=dict(c="pad", b="bass", m="bell")),
          "happy": dict(
            chords=[[(1, "C4 E4 G4", 0.5), (3, "C4 E4 G4", 0.5), (5, "C4 E4 G4", 0.5), (7, "C4 E4 G4", 0.5)], [(1, "B3 D4 G4", 0.5), (3, "B3 D4 G4", 0.5), (5, "B3 D4 G4", 0.5), (7, "B3 D4 G4", 0.5)],
                    [(1, "C4 F4 A4", 0.5), (3, "C4 F4 A4", 0.5), (5, "C4 F4 A4", 0.5), (7, "C4 F4 A4", 0.5)], [(1, "C4 E4 G4", 0.5), (3, "B3 D4 G4", 0.5), (4, "C4 E4 G4", 1.5)]],
            bass=[S("C2 . G2 . C2 . G2 ."), S("G1 . D2 . G1 . D2 ."), S("F1 . C2 . F1 . C2 ."), S("C2 . G2 . C2 . . .")],
            mel=[S("E5 . G5 . C6 . G5 ."), S("D5 . G5 . B5 . G5 ."), S("C5 . F5 . A5 . F5 ."), S("E5 . G5 . C6 . . .")],
            drums="wood", ins=dict(c="pluck", b="pluck", m="marimba"))},
        scenes={"A": ("main", "dbcm"), "B": ("main", ""), "C": ("main", "dbc"), "D": ("tiptoe", "bp"), "E": ("happy", "dbcm")}),
    # --- TAP 4: noir trinh tham, D thu, 88 bpm, bass di bo + vibes, cuoi chuyen sang ngot
    "ep4": dict(bpm=88, final="Fmaj",
        pat={"main": dict(
            chords=[[(0, "D3 F3 A3 C4", 4)], [(0, "Bb2 D3 F3 A3", 4)], [(0, "G2 Bb2 D3 F3", 4)], [(0, "A2 C#3 E3 G3", 4)]],
            bass=[S("D2 . F2 . A2 . C3 ."), S("Bb1 . D2 . F2 . A2 ."), S("G1 . Bb1 . D2 . F2 ."), S("A1 . C#2 . E2 . G2 .")],
            mel=[S("D5 . F5 . A5 . G5 F5"), S(". . D5 . F5 . E5 ."), S("Bb4 . D5 . G5 . F5 ."), S("E5 . G5 . A5 . . .")],
            drums="brush", ins=dict(c="epiano", b="bass", m="vibes")),
          "tense": dict(chords=[[(0, "D3 A3 C4", 4)]], bass=[S("D2 . . . D2 . . .")], mel=[S(". . . . . . . .")], drums="pulse", ins=dict(c="pad", b="bass", m="bell")),
          "sweet": dict(
            chords=[[(0, "F3 A3 C4 E4", 4)], [(0, "Bb3 D4 F4 A4", 4)], [(0, "C4 E4 G4 Bb4", 4)], [(0, "F3 A3 C4 E4", 4)]],
            bass=[S("F2 . . . C3 . . ."), S("Bb1 . . . F2 . . ."), S("C2 . . . G2 . . ."), S("F2 . . . C3 . . .")],
            mel=[S("A4 . C5 . F5 . E5 ."), S("D5 . F5 . A5 . G5 ."), S("E5 . G5 . C6 . Bb5 ."), S("A5 . . . F5 . . .")],
            drums="brush", ins=dict(c="epiano", b="bass", m="bell"))},
        scenes={"A": ("main", "c"), "B": ("tense", "bpd"), "C": ("main", "dbcm"), "D": ("main", "dbc"), "E": ("main", "dbcm"), "F": ("sweet", "bcmp")}),
    # --- TAP 5: diep vien nua dem, E thu, 100 bpm, pizz + tick, nhac im lang gan nhu chi con bass
    "ep5": dict(bpm=100, final="Gmaj",
        pat={"main": dict(
            chords=[[(0, "E3 B3", 4)], [(0, "E3 B3", 4)], [(0, "C3 G3", 4)], [(0, "B2 F#3", 4)]],
            bass=[S("E2 . E2 . G2 . E2 ."), S("E2 . E2 . F#2 . G2 ."), S("C2 . C2 . E2 . C2 ."), S("B1 . B1 . D#2 . B1 .")],
            mel=[S(". . . . B4 . . ."), S(". . . . . . G4 ."), S(". . E5 . . . . ."), S("D#5 . . . . . . .")],
            drums="tick", ins=dict(c="pad", b="pluck", m="bell")),
          "sus": dict(chords=[[(0, "E3 Bb3", 4)]], bass=[S("E2 . . . . . E2 .")], mel=[S(". . . . . . . .")], drums="pulse", ins=dict(c="pad", b="bass", m="bell")),
          "soft": dict(
            chords=[[(0, "G3 B3 D4", 4)], [(0, "E3 G3 B3", 4)], [(0, "C3 E3 G3", 4)], [(0, "D3 F#3 A3", 4)]],
            bass=[S("G2 . . . D3 . . ."), S("E2 . . . B2 . . ."), S("C2 . . . G2 . . ."), S("D2 . . . A2 . . .")],
            mel=[S("B4 . D5 . G5 . D5 ."), S("G4 . B4 . E5 . B4 ."), S("E4 . G4 . C5 . G4 ."), S("F#4 . A4 . D5 . . .")],
            drums="none", ins=dict(c="epiano", b="bass", m="bell"))},
        scenes={"A": ("main", "btm"), "B": ("main", "btm"), "C": ("sus", "bpd"), "D": ("sus", "p"), "E": ("soft", "bcmp")}),
    # --- TAP 6: acoustic am ap, G truong, 96 bpm, ukulele + chuong, doi theo gio trong ngay
    "ep6": dict(bpm=96, final="Gmaj",
        pat={"main": dict(
            chords=[[(0, "B3 D4 G4", 1), (2, "B3 D4 G4", 1), (3, "B3 D4 G4", 1), (5, "B3 D4 G4", 1), (6, "B3 D4 G4", 1)], [(0, "A3 D4 F#4", 1), (2, "A3 D4 F#4", 1), (3, "A3 D4 F#4", 1), (5, "A3 D4 F#4", 1), (6, "A3 D4 F#4", 1)],
                    [(0, "G3 B3 E4", 1), (2, "G3 B3 E4", 1), (3, "G3 B3 E4", 1), (5, "G3 B3 E4", 1), (6, "G3 B3 E4", 1)], [(0, "G3 C4 E4", 1), (2, "G3 C4 E4", 1), (3, "G3 C4 E4", 1), (5, "G3 C4 E4", 1), (6, "G3 C4 E4", 1)]],
            bass=[S("G2 . . . D3 . . ."), S("D2 . . . A2 . . ."), S("E2 . . . B2 . . ."), S("C2 . . . G2 . . .")],
            mel=[S("B4 D5 G5 . D5 . B4 ."), S("A4 D5 F#5 . D5 . A4 ."), S("G4 B4 E5 . B4 . G4 ."), S("E5 . D5 . C5 . . .")],
            drums="shake", ins=dict(c="uke", b="bass", m="bell")),
          "lullaby": dict(chords=[[(0, "G3 B3 D4", 4)]], bass=[S("G2 . . . . . . .")], mel=[S("G5 B5 D6 B5 G5 B5 D6 .")], drums="none", ins=dict(c="pad", b="bass", m="bell")),
          "lively": dict(
            chords=[[(0, "B3 D4 G4", 1), (1, "B3 D4 G4", 1), (2, "B3 D4 G4", 1), (3, "B3 D4 G4", 1), (4, "B3 D4 G4", 1), (5, "B3 D4 G4", 1), (6, "B3 D4 G4", 1), (7, "B3 D4 G4", 1)]] * 2 +
                   [[(0, "G3 C4 E4", 1), (1, "G3 C4 E4", 1), (2, "G3 C4 E4", 1), (3, "G3 C4 E4", 1), (4, "G3 C4 E4", 1), (5, "G3 C4 E4", 1), (6, "G3 C4 E4", 1), (7, "G3 C4 E4", 1)]] +
                   [[(0, "A3 D4 F#4", 1), (1, "A3 D4 F#4", 1), (2, "A3 D4 F#4", 1), (3, "A3 D4 F#4", 1), (4, "D4 F#4 A4", 1), (5, "D4 F#4 A4", 1), (6, "D4 F#4 A4", 1), (7, "D4 F#4 A4", 1)]],
            bass=[S("G2 . G2 . D3 . D3 ."), S("G2 . G2 . D3 . D3 ."), S("C2 . C2 . G2 . G2 ."), S("D2 . D2 . A2 . A2 .")],
            mel=[S("D5 G5 B5 G5 D5 G5 B5 G5"), S("D5 G5 B5 G5 A5 G5 B5 D6"), S("E5 G5 C6 G5 E5 G5 C6 G5"), S("F#5 A5 D6 A5 F#5 A5 D6 .")],
            drums="rock", ins=dict(c="uke", b="bass", m="marimba"))},
        scenes={"A": ("main", "bcm"), "B": ("lively", "dbcm"), "C": ("main", "bc"), "D": ("lullaby", "mpb"), "E": ("main", "bcm"), "F": ("main", "bcmp")}),
    # --- TAP 7: ban tin truyen hinh, C truong, 100 bpm, brass fanfare + marimba
    "ep7": dict(bpm=100, final="Cmaj",
        pat={"main": dict(
            chords=[[(0, "C4 E4 G4", 0.5), (2, "C4 E4 G4", 0.5), (4, "C4 E4 G4", 0.5), (6, "E4 G4 C5", 0.5)], [(0, "C4 F4 A4", 0.5), (2, "C4 F4 A4", 0.5), (4, "C4 F4 A4", 0.5), (6, "F4 A4 C5", 0.5)],
                    [(0, "B3 D4 G4", 0.5), (2, "B3 D4 G4", 0.5), (4, "B3 D4 G4", 0.5), (6, "D4 G4 B4", 0.5)], [(0, "C4 E4 G4", 0.5), (2, "B3 D4 G4", 0.5), (4, "C4 E4 G4", 1.0)]],
            bass=[S("C2 . G2 . C3 . G2 ."), S("F2 . C3 . F2 . C3 ."), S("G2 . D3 . G2 . D3 ."), S("C2 . G2 . C3 . . .")],
            mel=[S("G5 . E5 . C5 E5 G5 ."), S("A5 . F5 . C5 F5 A5 ."), S("B5 . G5 . D5 G5 B5 ."), S("C6 . . . . . . .")],
            drums="rock", ins=dict(c="brass", b="bass", m="marimba"))},
        scenes={"H": ("main", "dbm"), "A": ("main", "dbcm"), "B": ("main", "dbm"), "C": ("main", "bcm"), "D": ("main", "bcm")}),
    # --- TAP 8: phien toa, G truong, 84 bpm, pad nhu organ + chuong, vui nghiem
    "ep8": dict(bpm=84, final="Gmaj",
        pat={"main": dict(
            chords=[[(0, "G3 B3 D4", 4)], [(0, "C4 E4 G4", 4)], [(0, "D4 F#4 A4", 4)], [(0, "G3 B3 D4", 4)]],
            bass=[S("G2 . . . D3 . . ."), S("C2 . . . G2 . . ."), S("D2 . . . A2 . . ."), S("G2 . D3 . G2 . . .")],
            mel=[S("D5 . . . B4 . D5 ."), S("E5 . . . G5 . E5 ."), S("F#5 . . . A5 . F#5 ."), S("G5 . . . . . . .")],
            drums="brush", ins=dict(c="pad", b="bass", m="bell")),
          "warm": dict(
            chords=[[(0, "G3 B3 D4 E4", 4)], [(0, "C4 E4 G4 A4", 4)], [(0, "D4 F#4 A4 B4", 4)], [(0, "G3 B3 D4", 4)]],
            bass=[S("G2 . . . D3 . . ."), S("C2 . . . G2 . . ."), S("D2 . . . A2 . . ."), S("G2 . . . . . . .")],
            mel=[S("B4 . D5 . G5 . D5 ."), S("C5 . E5 . A5 . E5 ."), S("D5 . F#5 . B5 . F#5 ."), S("G5 . . . . . . .")],
            drums="none", ins=dict(c="epiano", b="bass", m="vibes"))},
        scenes={"A": ("main", "dbcm"), "B": ("main", "dbm"), "C": ("main", "bcm"), "D": ("warm", "bcmp")}),
    # --- TAP 9: phim cam, F truong, 120 bpm, piano rap hat co (khong loi thoai)
    "ep9": dict(bpm=120, final="Fmaj",
        pat={"main": dict(
            chords=[[(1, "A3 C4", 0.3), (3, "A3 C4", 0.3), (5, "A3 C4", 0.3), (7, "A3 C4", 0.3)], [(1, "A3 D4", 0.3), (3, "A3 D4", 0.3), (5, "G3 Bb3", 0.3), (7, "G3 Bb3", 0.3)],
                    [(1, "A3 C4", 0.3), (3, "A3 C4", 0.3), (5, "A3 C4", 0.3), (7, "A3 C4", 0.3)], [(1, "G3 B3 D4", 0.3), (3, "G3 B3 D4", 0.3), (5, "A3 C4", 0.3), (7, "A3 C4", 0.3)]],
            bass=[S("F2 . C3 . F2 . C3 ."), S("D2 . A2 . G2 . D3 ."), S("F2 . C3 . F2 . C3 ."), S("G2 . D3 . C3 . . .")],
            mel=[S("A4 C5 F5 C5 A4 C5 F5 ."), S("D5 F5 A5 F5 G5 Bb5 D6 ."), S("C5 F5 A5 F5 C5 F5 A5 ."), S("G5 B5 D6 B5 C6 . . .")],
            drums="none", ins=dict(c="piano", b="piano", m="piano")),
          "sad": dict(
            chords=[[(0, "D3 F3 A3", 4)], [(0, "Bb2 D3 F3", 4)], [(0, "G2 Bb2 D3", 4)], [(0, "A2 C#3 E3", 4)]],
            bass=[S("D2 . . . A2 . . ."), S("Bb1 . . . F2 . . ."), S("G1 . . . D2 . . ."), S("A1 . . . E2 . . .")],
            mel=[S("A4 . D5 . F5 . E5 ."), S("D5 . F5 . Bb5 . A5 ."), S("G5 . Bb5 . D6 . C6 ."), S("A5 . . . . . . .")],
            drums="none", ins=dict(c="piano", b="piano", m="piano"))},
        scenes={"A": ("sad", "bcm"), "B": ("main", "bcm"), "C": ("main", "bcm")}),
    # --- TAP 10: duong truong, C truong, 108 bpm, uke + marimba, khi roi cong gian
    "ep10": dict(bpm=108, final="Cmaj",
        pat={"main": dict(
            chords=[[(0, "E4 G4 C5", 1), (2, "E4 G4 C5", 1), (4, "E4 G4 C5", 1), (6, "E4 G4 C5", 1)], [(0, "F4 A4 C5", 1), (2, "F4 A4 C5", 1), (4, "F4 A4 C5", 1), (6, "F4 A4 C5", 1)],
                    [(0, "D4 G4 B4", 1), (2, "D4 G4 B4", 1), (4, "D4 G4 B4", 1), (6, "D4 G4 B4", 1)], [(0, "E4 G4 C5", 1), (2, "E4 G4 C5", 1), (4, "E4 G4 C5", 1), (6, "E4 G4 C5", 1)]],
            bass=[S("C2 . G2 . C3 . G2 ."), S("F2 . C3 . F2 . C3 ."), S("G2 . D3 . G2 . D3 ."), S("C2 . G2 . C3 . . .")],
            mel=[S("E5 G5 C6 G5 E5 G5 C6 ."), S("F5 A5 C6 A5 F5 A5 C6 ."), S("D5 G5 B5 G5 D5 G5 B5 ."), S("C6 . G5 . E5 . C5 .")],
            drums="shake", ins=dict(c="uke", b="bass", m="marimba")),
          "lively": dict(
            chords=[[(0, "E4 G4 C5", 1), (1, "E4 G4 C5", 1), (2, "E4 G4 C5", 1), (3, "E4 G4 C5", 1), (4, "E4 G4 C5", 1), (5, "E4 G4 C5", 1), (6, "E4 G4 C5", 1), (7, "E4 G4 C5", 1)]] * 2 +
                   [[(0, "F4 A4 C5", 1), (1, "F4 A4 C5", 1), (2, "F4 A4 C5", 1), (3, "F4 A4 C5", 1), (4, "D4 G4 B4", 1), (5, "D4 G4 B4", 1), (6, "D4 G4 B4", 1), (7, "D4 G4 B4", 1)]] * 2,
            bass=[S("C2 . C2 . G2 . G2 ."), S("C2 . C2 . G2 . G2 ."), S("F2 . F2 . C3 . C3 ."), S("G2 . G2 . D3 . D3 .")],
            mel=[S("C5 E5 G5 E5 C5 E5 G5 E5"), S("C5 E5 G5 C6 G5 E5 C5 ."), S("F5 A5 C6 A5 F5 A5 C6 ."), S("G5 B5 D6 B5 G5 B5 D6 .")],
            drums="rock", ins=dict(c="uke", b="bass", m="marimba"))},
        scenes={"A": ("main", "dbcm"), "B": ("lively", "dbcm"), "C": ("main", "bcm")}),
    # --- TAP 11: kinh di nhai, A thu, 90 bpm, drone + chuong tha, tim dap
    "ep11": dict(bpm=90, final="sting",
        pat={"dark": dict(
            chords=[[(0, "A2 E3 A3", 4)], [(0, "A2 E3 A3", 4)], [(0, "F2 C3 F3", 4)], [(0, "E2 B2 E3", 4)]],
            bass=[S("A1 . . . A1 . . ."), S("A1 . . . A1 . . ."), S("F1 . . . F1 . . ."), S("E1 . . . E1 . . .")],
            mel=[S(". . . . E5 . . ."), S(". . . . . . D#5 ."), S(". . C5 . . . . ."), S("B4 . . . . . . .")],
            drums="pulse", ins=dict(c="pad", b="bass", m="bell")),
          "bump": dict(
            chords=[[(0, "A2 E3 A3", 4)]], bass=[S("A1 . A1 . A1 . A1 ."), S("A1 . A1 . A1 . Bb1 ."), S("A1 . A1 . Bb1 . B1 ."), S("C2 . C2 . C#2 . D2 .")],
            mel=[S(". . . . . . . .")], drums="pulse", ins=dict(c="pad", b="bass", m="bell"))},
        scenes={"H": ("dark", "bp"), "A": ("dark", "bpm"), "B": ("bump", "bpd"), "F": ("dark", "bpm"), "C": ("dark", "bpmd"), "D": ("bump", "b"), "E": ("dark", "bpm")}),
}

FINAL = {"Cmaj": ["C3 E3 G3 C4"], "Fmaj": ["F3 A3 C4 F4"], "Gmaj": ["G3 B3 D4 G4"], "Amaj": ["A3 C#4 E4 A4"], "sting": []}


def build_music(eid, total, scenes, end_t, voice_env=None):
    """scenes: [(ten, t0, t1)], end_t: giay ket thuc loi thoai cuoi. Tra ve mang float32 dai (total+1.5)*SR."""
    cfg = CFG[eid]; bpm = cfg["bpm"]; beat = 60.0 / bpm; slot = beat / 2; swing = cfg.get("swing", 0.0)
    out = np.zeros(int((total + 1.5) * SR), np.float32)

    def sc_at(t):
        for n, a, b in scenes:
            if a <= t < b: return n
        return scenes[-1][0]

    nb = int(end_t / (4 * beat)) + 2
    for bar in range(nb):
        for sl in range(8):
            t = bar * 4 * beat + sl * slot + (swing * slot if sl % 2 else 0)
            if t >= end_t: continue
            pname, lay = cfg["scenes"][sc_at(t)]
            p = cfg["pat"][pname]; bi = bar % len(p["bass"])
            ins = p["ins"]
            if "b" in lay and p["bass"][bi][sl]:
                put(out, inst(ins["b"], hz(p["bass"][bi][sl]), slot * 1.6, 0.55), t)
            if "m" in lay and p["mel"][bi][sl]:
                put(out, inst(ins["m"], hz(p["mel"][bi][sl]), slot * 1.4, 0.42), t)
            if "c" in lay or ("p" in lay and ins["c"] == "pad"):
                for (s0, notes, dur) in p["chords"][bi % len(p["chords"])]:
                    if s0 != sl: continue
                    for nt in notes.split():
                        put(out, inst(ins["c"], hz(nt), dur * beat if dur >= 1 else dur, 0.22), t)
            dr = p["drums"]
            if "d" in lay or "t" in lay:
                b8 = sl
                if dr == "rock" and "d" in lay:
                    if b8 in (0, 4): put(out, kick(0.7), t)
                    if b8 in (2, 6): put(out, snare(0.5), t)
                    put(out, hat(0.25 if sl % 2 else 0.18), t)
                elif dr == "lofi" and "d" in lay:
                    if b8 == 0 or b8 == 5: put(out, kick(0.55), t)
                    if b8 in (2, 6): put(out, snare(0.3), t)
                    put(out, hat(0.15), t)
                elif dr == "wood" and "d" in lay:
                    if b8 in (2, 6): put(out, wood(0.55), t)
                    if sl % 2: put(out, shaker(0.25), t)
                elif dr == "brush" and "d" in lay:
                    if b8 == 0: put(out, kick(0.35), t)
                    if b8 in (2, 6): put(out, hat(0.28), t)
                    if sl % 2: put(out, shaker(0.18), t)
                elif dr == "shake" and "d" in lay:
                    put(out, shaker(0.32 if sl % 2 else 0.22), t)
                    if b8 in (0, 4): put(out, kick(0.35), t)
                elif dr == "pulse":
                    if b8 == 0: put(out, kick(0.8), t)
                    if b8 == 1: put(out, kick(0.4), t)
                    if b8 == 4: put(out, kick(0.8), t)
                    if b8 == 5: put(out, kick(0.4), t)
                elif dr == "tick" and "t" in lay:
                    if b8 % 2 == 0: put(out, wood(0.4), t)
    fin = cfg["final"]
    if fin == "sting":
        for k, (nm, d) in enumerate((("C4", 0.28), ("B3", 0.28), ("Bb3", 0.28), ("A3", 0.9))):
            put(out, inst("wah", hz(nm), d, 0.7), end_t + 0.1 + k * 0.3)
    else:
        for nt in FINAL[fin][0].split():
            put(out, inst("pad", hz(nt), 1.2, 0.3), end_t + 0.1)
            put(out, inst("bell", hz(nt) * 2, 1.0, 0.18), end_t + 0.1)
    # cua so: vao nhe 0.4s
    out *= np.minimum(1, np.arange(len(out)) / (0.4 * SR))
    pk = float(np.abs(out).max()) or 1.0
    out = out / pk * 0.5
    if voice_env is not None:
        n = min(len(out), len(voice_env)); out[:n] *= (1 - 0.68 * np.clip(voice_env[:n], 0, 1))
    return out


# --- PHIM DAI: dung lai giai dieu am ap cua tap 2, doi phoi theo canh
CFG["film1"] = dict(CFG["ep2"], final="Fmaj", scenes={
    "O": ("main", "dbcm"), "O2": ("main", "dbcm"), "K1": ("main", "bc"), "K2": ("main", "bcm"), "K3": ("main", "bcm"), "K4": ("main", "dbcm"), "K1h": ("tender", "bcmp"), "N3": ("tender", "pm"), "D0": ("tender", "bc"), "D2": ("tender", "bcm"), "G3": ("main", "bcm"), "H3": ("main", "dbcm"), "W": ("main", "bc"),
    "F1": ("main", "dbc"), "F2": ("main", "dbcm"), "G1": ("main", "bc"), "G2": ("main", "bcm"), "D1": ("tender", "bcmp"), "N1": ("tender", "p"), "N2": ("tender", "pm"),
    "H1": ("main", "dbcm"), "H2": ("main", "dbcm"), "B": ("tender", "bcmp"), "T": ("tender", "bcm")})

_SNEAK = dict(chords=[[(0, "F3 A3", 2), (4, "F3 Ab3", 2)], [(0, "Bb2 D3", 2), (4, "C3 E3", 2)]], bass=[S("F2 . . F2 . . C3 ."), S("Bb1 . . Bb1 . . C2 .")],
              mel=[S(". . A4 . . . C5 ."), S(". . . D5 . . . .")], drums="wood", ins=dict(c="pluck", b="pluck", m="marimba"))
CFG["film2"] = dict(CFG["ep2"], final="Fmaj", pat=dict(CFG["ep2"]["pat"], sneak=_SNEAK), scenes={
    "S0": ("tender", "bcmp"), "S1": ("main", "dbcm"), "S2": ("main", "dbc"), "S3": ("sneak", "dbcm"), "S3f": ("sneak", ""), "S3g": ("sneak", "bcm"), "S4": ("main", "bcm"), "S4b": ("sneak", "bcm"), "S1p": ("sneak", ""), "S4c": ("main", "bcm"), "S5a": ("main", "dbcm"), "S5b": ("main", "bcm"), "S5c": ("main", "dbcm"), "S6c": ("tender", "pm"),
    "S5": ("main", "dbcm"), "S6": ("tender", "bcmp"), "S6b": ("tender", "bcmp"), "S7": ("main", "dbcm")})


# --- tap 12-16 (short moi): nhan ban cau hinh co san, doi tiet tau / mau nhac theo the loai
import copy as _cp
def _clone(src, bpm, scenes, final=None, swap=None):
    c = _cp.deepcopy(CFG[src]); c["bpm"] = bpm; c["scenes"] = scenes
    if final: c["final"] = final
    return c
CFG["ep12"] = _clone("ep10", 112, {"A": ("main", "dbcm"), "B": ("main", "dbcm"), "C": ("lively", "dbcm"), "D": ("main", "bc")}, "Cmaj")
CFG["ep13"] = _clone("ep1", 132, {"A": ("main", "dbcm"), "B": ("main", "bcm"), "C": ("main", "dbcm"), "D": ("main", "dbcm")}, "Cmaj")
CFG["ep14"] = _clone("ep3", 104, {"A": ("main", "dbcm"), "B": ("main", "dbc"), "C": ("main", "bcm"), "D": ("tiptoe", "bp")}, "Amaj")
CFG["ep15"] = _clone("ep6", 80, {"A": ("lullaby", "mpb"), "B": ("main", "bcm"), "C": ("lively", "bcm"), "D": ("lullaby", "mpb")}, "Gmaj")
CFG["ep16"] = _clone("ep5", 84, {"A": ("sus", "bpd"), "B": ("main", "btm"), "C": ("sus", "bpd"), "D": ("soft", "bcmp")}, "Gmaj")
CFG["ep17"] = _clone("ep8", 96, {"A": ("main", "dbcm"), "B": ("main", "dbm"), "C": ("main", "bcm"), "D": ("warm", "bcmp"), "E": ("main", "dbcm")}, "Gmaj")
CFG["ep18"] = _clone("ep10", 116, {"A": ("lively", "dbcm"), "B": ("main", "dbcm"), "C": ("main", "bcm"), "D": ("lively", "dbcm")}, "Cmaj")
CFG["ep19"] = _clone("ep8", 92, {"A": ("main", "dbm"), "B": ("main", "dbcm"), "C": ("warm", "bcmp"), "D": ("main", "dbcm")}, "Gmaj")
CFG["ep20"] = _clone("ep8", 78, {"A": ("main", "bcm"), "B": ("warm", "bcmp"), "C": ("warm", "mpb"), "D": ("warm", "bcmp")}, "Gmaj")
CFG["ep21"] = _clone("ep4", 88, {"A": ("main", "bcm"), "B": ("main", "dbcm"), "C": ("sweet", "bcmp"), "D": ("sweet", "bcmp")}, "Fmaj")
CFG["ep17b"] = _clone("ep8", 104, {"A": ("sneak", ""), "B": ("sneak", "dbcm"), "C": ("warm", "bcp"), "D": ("sneak", "bcm")}, "Gmaj")
CFG["ep17b"]["pat"]["sneak"] = _SNEAK

# --- tap 18-21 ban 5
def _sn(c): c["pat"]["sneak"] = _SNEAK; return c
CFG["ep18b"] = _sn(_clone("ep8", 108, {"A": ("sneak", "dbcm"), "B": ("warm", "bcp"), "C": ("sneak", "bcm")}, "Gmaj"))
CFG["ep19b"] = _sn(_clone("ep8", 100, {"A": ("sneak", "dbc"), "B": ("warm", "bcmp")}, "Gmaj"))
CFG["ep19s"] = _sn(_clone("ep8", 100, {"A": ("sneak", "dbc"), "B": ("warm", "bcmp")}, "Gmaj"))
CFG["ep20b"] = _sn(_clone("ep8", 80, {k: ("warm", "bcmp") for k in "ABCDEFGJKL"} | {"H": ("sneak", ""), "I": ("sneak", "dbcm")}, "Gmaj"))
CFG["ep21b"] = _sn(_clone("ep4", 96, {k: ("sneak", "bcm") for k in "ABCGH"} | {"D": ("sneak", ""), "E": ("sneak", "dbcm"), "F": ("sweet", "bcmp")}, "Fmaj"))

# --- tap viet bang kit.py: nhac tu sinh theo khoa "nhac" o dau moi canh
NHAC = {"len": ("sneak", "dbcm"), "nhe": ("sneak", "bcm"), "am": ("warm", "bcmp"), "lang": ("warm", "cp"), "im": ("sneak", "")}
def tu_dong(eid, lines):
    if eid in CFG: return
    sc = {l["scene"]: NHAC[l["nhac"]] for l in lines if l.get("nhac")}
    CFG[eid] = _sn(_clone("ep8", lines[0].get("bpm", 100), sc, "Gmaj"))

# --- phim dai tap 3 tro di: khoa "nhac" o dong dau moi canh
NHAC_PHIM = {"vui": ("main", "dbcm"), "nhe": ("main", "bcm"), "len": ("sneak", "dbcm"), "am": ("tender", "bcmp"), "lang": ("tender", "pm"), "im": ("sneak", "")}
def tu_dong_phim(eid, lines):
    if eid in CFG: return
    CFG[eid] = dict(CFG["film2"], scenes={l["scene"]: NHAC_PHIM[l["nhac"]] for l in lines if l.get("nhac")})
