import React from "react";
import { G, RG, rc, ci, el, tx, heart, poly, shad, LINE, FONT } from "./Sets";
import type { SetOut } from "./Sets";

type Fn = (f: number) => SetOut;

// ---------- tap 12: vlog huong dan ----------
const vlogF = (label: string, live = false, plate = false): Fn => (f) => ({
  back: <>
    <G id={`vg${label.length}${live ? "L" : ""}`} a="#ffe2ef" b="#ffc6dc" />
    {rc(60, 380, 300, 560, "#d9a066", 14)}
    {[0, 1, 2].map((i) => <g key={i}>{rc(80, 410 + i * 180, 260, 150, "#f4d6a8", 8, 6)}{[0, 1, 2, 3, 4].map((k) => rc(96 + k * 48, 424 + i * 180 + (k % 2) * 14, 36, 122 - (k % 2) * 14, ["#ff6a8a", "#6ad0ff", "#ffd45e", "#8ae07a", "#c9a0ff"][(k + i) % 5], 4, 5))}</g>)}
    {ci(930, 500, 150, "none", 0)}
    <circle cx={900} cy={520} r={118} fill="none" stroke="#fff" strokeWidth={34} opacity={0.95} />
    <circle cx={900} cy={520} r={118} fill="none" stroke="#ffe9a0" strokeWidth={10} opacity={0.9} />
    {rc(890, 640, 20, 420, "#555", 6, 6)}
    {rc(900, 60, 150, 54, "#fff", 14)}{ci(930, 87, 14, f % 30 < 18 ? "#ff3a3a" : "#7a1a1a", 0)}{tx(1000, 106, 38, "REC", "#c01818", "#fff")}
    {rc(180, 1260, 700, 130, "#ff6a9a", 20)}{tx(530, 1352, 62, label, "#fff", "#7a1a3a")}
  </>,
  front: <>
    {rc(0, 1240, 1080, 700, "#d9a066", 0, 0)}{rc(0, 1232, 1080, 22, "#f4cf94", 0, 6)}
    {ci(180, 1230, 46, "#fff", 8)}{rc(222, 1200, 20, 26, "#fff", 8, 6)}
    {rc(930, 1160, 20, 80, "#444", 4, 6)}{ci(940, 1150, 34, "#333", 6)}
    {plate && <g>{el(540, 1236, 150, 36, "#fff", 8)}{el(540, 1226, 100, 18, "#ffb04a", 0)}</g>}
    {live && <g>
      {[0, 1, 2].map((i) => { const y = 1480 + i * 110 - ((f * 1.5) % 40); return <g key={i}>{rc(120 + i * 70, y, 640, 84, "#fff", 40, 6)}{tx(440 + i * 70, y + 58, 40, ["Chú Ba: Hay quá!", "Bà Tư: Bo ơi con xong rồi", "Tí: Anh Bo ơi!"][i], "#d83a7a", "#fff")}</g>; })}
      {rc(30, 1950, 1, 1, "#fff", 0, 0)}{rc(60, 56, 200, 70, "#e83a3a", 16)}{tx(160, 108, 50, "LIVE", "#fff", "#7a1010")}
    </g>}
  </>,
});

// ---------- tap 13: san dau gianh remote ----------
const arenaF = (sb: string, tv = false): Fn => (f) => ({
  back: <>
    <G id={`ar${sb.length}${tv ? "t" : ""}`} a="#14194a" b="#2a2f7a" />
    {[0, 1, 2].map((i) => poly(`${160 + i * 380},0 ${60 + i * 380},900 ${260 + i * 380},900`, "#fff", 0, 0.1 + 0.04 * Math.sin(f * 0.1 + i)))}
    {Array.from({ length: 18 }).map((_, i) => ci(30 + i * 62, 760 + (i % 3) * 10 + Math.sin(f * 0.3 + i) * 4, 28, ["#ff6a8a", "#ffd45e", "#6ad0ff"][i % 3], 5))}
    {rc(190, 140, 700, 170, "#111", 22)}{tx(540, 262, 110, sb, "#ffe36a", "#7a5a10")}
    {tv && <g>{rc(160, 340, 760, 380, "#222", 22)}{rc(190, 370, 700, 320, "#3a9a4a", 10, 0)}<line x1="540" y1="370" x2="540" y2="690" stroke="#fff" strokeWidth="6" />{ci(540, 530, 52, "none", 0)}<circle cx="540" cy="530" r="52" fill="none" stroke="#fff" strokeWidth="6" />{ci(300 + (f * 3) % 400, 560 + Math.sin(f * 0.2) * 30, 18, "#fff", 4)}{tx(540, 740, 48, "TRỰC TIẾP: BÓNG ĐÁ", "#fff", "#c01818")}</g>}
    {rc(0, 1020, 1080, 900, "#2e8a46", 0, 0)}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 270} y={1020} width={135} height={900} fill="#37a053" opacity={0.6} />)}
    <line x1="0" y1="1100" x2="1080" y2="1100" stroke="#fff" strokeWidth="8" />
  </>,
  front: <>
    {rc(60, 1190, 960, 340, "#c8553a", 60)}{rc(60, 1170, 960, 90, "#e07050", 40)}
    {rc(130, 1330, 800, 20, "#a63e28", 10, 0)}
    {tx(540, 1620, 54, "SOFA ARENA", "#ffe36a", "#7a3a10")}
  </>,
});

// ---------- tap 14: loa thong minh ----------
const speakerF = (mode: "day" | "ring"): Fn => (f) => ({
  back: <>
    <G id={`sp${mode}`} a={mode === "ring" ? "#233a62" : "#fff1d6"} b={mode === "ring" ? "#3a5a8a" : "#ffd9a0"} />
    {rc(60, 160, 300, 330, mode === "ring" ? "#101a3a" : "#bfe6ff", 20)}{mode === "ring" ? <>{ci(210, 300, 60, "#ffe9a0", 6)}</> : <line x1="210" y1="160" x2="210" y2="490" stroke={LINE} strokeWidth="8" />}
    {rc(760, 240, 260, 250, "#f4d6a8", 14)}{[0, 1].map((i) => ci(840 + i * 100, 360, 40, "#ff8a5a", 6))}
    {mode === "ring" && <g>{rc(250, 520, 580, 150, "#102a4a", 24)}<rect x="250" y="520" width="580" height="150" rx="24" fill="none" stroke="#5ae0ff" strokeWidth="6" />{tx(540, 586, 40, "03:00 SÁNG", "#5ae0ff", "#103a5a")}{tx(540, 644, 46, "ĐƠN HÀNG: NHẪN", "#ffe36a", "#5a3a10")}</g>}
  </>,
  front: <>
    {rc(0, 1220, 1080, 700, "#c98a52", 0, 0)}{rc(0, 1212, 1080, 22, "#f0bf88", 0, 6)}
    {[0, 1, 2].map((i) => <circle key={i} cx={540} cy={1160} r={96 + ((f * 2 + i * 26) % 80)} fill="none" stroke="#5ae0ff" strokeWidth={5} opacity={0.55 - ((f * 2 + i * 26) % 80) / 160} />)}
    {rc(470, 1050, 140, 180, "#2a2f45", 44)}{rc(480, 1060, 120, 24, "#5ae0ff", 12, 0)}{ci(540, 1130, 14, f % 20 < 10 ? "#5ae0ff" : "#2a8aa8", 0)}
    {el(180, 1226, 120, 30, "#fff", 8)}{el(900, 1226, 120, 30, "#fff", 8)}
    {tx(540, 1380, 56, "LOA XÍU XÌU", "#5ae0ff", "#103a5a")}
  </>,
});

// ---------- tap 15: co tich ----------
const bedStory: Fn = (f) => ({
  back: <>
    <G id="bs" a="#2a2a6a" b="#4a3a8a" />
    {rc(120, 200, 340, 420, "#101a4a", 26)}{ci(290, 380, 82, "#ffe9a0", 6)}{ci(262, 360, 70, "#101a4a", 0)}
    {[0, 1, 2, 3, 4, 5].map((i) => ci(500 + i * 90, 240 + (i % 3) * 60 + Math.sin(f * 0.1 + i) * 4, 8, "#ffe9a0", 0))}
    {rc(0, 620, 1080, 560, "#7a4a8a", 0, 0)}{rc(120, 560, 840, 120, "#c18a52", 20)}
  </>,
  front: <>
    {rc(0, 1170, 1080, 750, "#e8a0b8", 0, 0)}{rc(0, 1160, 1080, 40, "#fff", 0, 6)}
    {[0, 1, 2, 3].map((i) => heart(150 + i * 260, 1400 + (i % 2) * 60, 40, "#fff", i * 8))}
    {tx(540, 1640, 56, "CỔ TÍCH ĐÊM KHUYA", "#ffe36a", "#4a2a6a")}
  </>,
});
const lotusPond: Fn = (f) => ({
  back: <>
    <G id="lp" a="#bfe6ff" b="#fff3d8" />
    {ci(180, 240, 96, "#ffe36a", 0)}
    {poly("700,700 700,420 760,380 760,300 820,260 880,300 880,380 940,420 940,700", "#ffb8d0", 8)}{rc(740, 520, 160, 180, "#f4a0c0", 10, 6)}
    {[0, 1, 2, 3].map((i) => <g key={i}>{rc(30 + i * 60, 560 - i * 40, 14, 160 + i * 40, "#4cae5c", 4, 4)}{el(37 + i * 60, 556 - i * 40, 20, 40, "#8a4a2a", 6)}</g>)}
    {rc(0, 760, 1080, 1200, "#6ad0e0", 0, 0)}
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={100 + i * 220 + Math.sin(f * 0.05 + i) * 10} cy={900 + (i % 2) * 40} rx={90} ry={18} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />)}
  </>,
  front: <>
    {el(300, 1250, 260, 70, "#58b86a", 8)}{el(790, 1280, 280, 76, "#58b86a", 8)}
    {el(300, 1240, 60, 14, "#3a8a4a", 0)}
    {heart(180, 1420, 36, "#ff8ab0", 0)}{heart(940, 1460, 44, "#ff8ab0", 20)}
    {tx(540, 1640, 56, "HỒ SEN THẦN TIÊN", "#fff", "#2a7a5a")}
  </>,
});
const castleSink: Fn = (f) => ({
  back: <>
    <G id="cs" a="#c8b8f0" b="#f4e0ff" />
    {rc(60, 120, 360, 520, "#9a8ac8", 12)}{[0, 1].map((i) => rc(60 + i * 200, 70, 120, 90, "#9a8ac8", 6))}{rc(150, 300, 180, 260, "#ffe9a0", 90)}
    {rc(680, 240, 320, 420, "#bfe6ff", 20)}{line()}
    {Array.from({ length: 14 }).map((_, i) => { const y = 1500 - ((f * 1.6 + i * 110) % 1100); return ci(80 + ((i * 197) % 900), y, 22 + (i % 4) * 10, "#fff", 4); })}
  </>,
  front: <>
    {rc(0, 1220, 1080, 700, "#fff", 0, 0)}{rc(0, 1210, 1080, 30, "#9ad8ff", 0, 6)}
    {[0, 1, 2, 3, 4, 5].map((i) => ci(80 + i * 180, 1230 + (i % 2) * -22, 60 + (i % 3) * 14, "#fff", 6))}
    {rc(420, 1360, 240, 190, "#fff", 18)}{tx(540, 1480, 46, "CHÉN", "#6ad0ff", "#fff")}
    {tx(540, 1700, 54, "BẾP LÂU ĐÀI", "#7a4ab8", "#fff")}
  </>,
});
const line = () => <line x1="840" y1="240" x2="840" y2="660" stroke={LINE} strokeWidth="6" />;

// ---------- tap 16: noir ----------
const noirF = (color: boolean): Fn => (f) => ({
  back: <>
    <G id={`nr${color ? "c" : "b"}`} a={color ? "#ffe2b8" : "#2a2a3a"} b={color ? "#ffc888" : "#3a3a4a"} />
    {!color && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => poly(`${i * 150},0 ${i * 150 + 70},0 ${i * 150 + 260},1500 ${i * 150 + 190},1500`, "#fff", 0, 0.13))}
    {rc(60, 160, 300, 420, color ? "#bfe6ff" : "#1a1a28", 12)}{[0, 1, 2, 3].map((i) => <line key={i} x1="60" y1={230 + i * 90} x2="360" y2={230 + i * 90} stroke={color ? "#fff" : "#555"} strokeWidth="8" />)}
    {poly("540,720 360,1300 720,1300", "#ffe9a0", 0, color ? 0 : 0.28)}
    {rc(520, 560, 24, 170, "#555", 6, 6)}{poly("470,560 590,560 560,510 500,510", "#e8a02a", 6)}
  </>,
  front: <>
    {rc(0, 1230, 1080, 700, color ? "#c98a52" : "#444", 0, 0)}{rc(0, 1222, 1080, 20, color ? "#f0bf88" : "#777", 0, 6)}
    {el(540, 1250, 150, 34, color ? "#fff" : "#ddd", 8)}{color ? <g>{el(540, 1240, 100, 16, "#ffb04a", 0)}<path d="M470 1236 q70 -50 140 0 q-70 50 -140 0Z" fill="#ffd45e" stroke={LINE} strokeWidth="5" /></g> : <path d="M470 1244 l50 -12 l-50 -12 M520 1232 h70" fill="none" stroke="#999" strokeWidth="6" />}
    {color && <g>{rc(780, 1170, 200, 70, "#fff", 12)}{tx(880, 1226, 38, "CÁ KHO", "#c0392b", "#fff")}</g>}
  </>,
});


// ---------- tap 17: review mon an ----------
const star = (x: number, y: number, r: number, on: boolean) => <path transform={`translate(${x} ${y}) scale(${r / 40})`} d="M0 -40 L12 -12 L42 -10 L18 8 L26 38 L0 20 L-26 38 L-18 8 L-42 -10 L-12 -12Z" fill={on ? "#ffd45e" : "#e8dcc8"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />;
const reviewF = (stars: number, warm = false, empty = false): Fn => (f) => ({
  back: <>
    <G id={`rv${stars}${warm ? "w" : ""}`} a={warm ? "#ffd9b0" : "#ffeccf"} b={warm ? "#ffb88a" : "#ffd29a"} />
    {[0, 1, 2].map((i) => <g key={i}><line x1={180 + i * 360} y1="0" x2={180 + i * 360} y2={110 + i % 2 * 30} stroke={LINE} strokeWidth="6" />{poly(`${120 + i * 360},${150 + i % 2 * 30} ${240 + i * 360},${150 + i % 2 * 30} ${210 + i * 360},${100 + i % 2 * 30} ${150 + i * 360},${100 + i % 2 * 30}`, "#ff8a5a", 7)}{ci(180 + i * 360, 164 + i % 2 * 30, 14, "#fff3a0", 0)}</g>)}
    {rc(190, 330, 700, 190, "#2a1a14", 26)}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${i < stars && warm === false && f < 0 ? 0 : 0})`}>{star(280 + i * 130, 425 + (i < stars ? Math.sin(f * 0.25 + i) * 5 : 0), 50, i < stars)}</g>)}
    {tx(540, 570, 40, "BẢNG CHẤM SAO CỦA MÍT", "#fff", "#7a3a10")}
    {rc(40, 620, 220, 280, "#d9a066", 12)}{[0, 1].map((i) => ci(150, 700 + i * 110, 36, i ? "#8ae07a" : "#ff8a8a", 6))}
    {rc(830, 620, 210, 280, "#d9a066", 12)}{[0, 1].map((i) => rc(860, 650 + i * 120, 150, 80, "#f4d6a8", 8, 5))}
  </>,
  front: <>
    {rc(0, 1230, 1080, 700, "#c98a52", 0, 0)}{rc(0, 1222, 1080, 22, "#f0bf88", 0, 6)}
    {rc(0, 1244, 1080, 150, "#fff", 0, 0)}<rect x="0" y="1244" width="1080" height="150" fill="#ff8a8a" opacity="0.25" />
    {empty ? <g>{el(540, 1236, 150, 34, "#fff", 8)}<path d="M470 1236 q70 -30 140 0" fill="none" stroke="#d8c8b0" strokeWidth="5" /></g> : <g>{el(540, 1236, 150, 34, "#fff", 8)}{el(540, 1226, 98, 20, "#3a2a24", 0)}{ci(520, 1222, 22, "#ffd45e", 4)}{[0, 1, 2].map((i) => <path key={i} d={`M${500 + i * 36} ${1180 - (f * 1.2 + i * 20) % 50} q-12 -20 0 -40`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />)}</g>}
    {warm && [0, 1, 2, 3].map((i) => heart(120 + i * 280, 1500 + (i % 2) * 50 - ((f * 1.2 + i * 40) % 60), 34, "#ff78a0", i * 10))}
    {tx(540, 1640, 54, "NHÀ HÀNG BO MÍT", "#ffe36a", "#7a3a10")}
  </>,
});

export const NEW_SETS: Record<string, Fn> = {
  vlogA: vlogF("BÍ KÍP ĐOÁN VỢ"), vlogB: vlogF("BÍ KÍP SỐ 1"), vlogC: vlogF("BÍ KÍP SỐ 2 + 3", false, true), vlogD: vlogF("LIVE", true),
  arena0: arenaF("BO 0 - 0 MÍT"), arena1: arenaF("BO 0 - 1 MÍT"), arenaTV: arenaF("BO 1 - 1 MÍT", true),
  speakerDay: speakerF("day"), speakerRing: speakerF("ring"),
  bedStory, lotusPond, castleSink,
  noirDark: noirF(false), noirColor: noirF(true),
  review0: reviewF(0), review1: reviewF(1), review25: reviewF(2), review3: reviewF(3, true), review5: reviewF(5, true, true),
};
