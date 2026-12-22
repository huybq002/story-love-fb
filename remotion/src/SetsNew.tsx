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

// ---------- tap 17 ban thu: bep luc sang som, bep con khoi, bang diem viet phan ----------
const bepSang = (stars: number): Fn => (f) => ({
  back: <>
    <G id="bsang" a="#ffe9c8" b="#ffcf9e" />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1="0" x2="1080" y1={760 + i * 80} y2={760 + i * 80} stroke="#fff" strokeWidth="5" opacity="0.35" />)}
    {rc(60, 250, 360, 340, "#ffb27a", 18)}{ci(240, 520, 78, "#ffe36a", 0)}{rc(60, 520, 360, 70, "#8ac07a", 0, 0)}
    <path d="M240 250 V590 M60 420 H420" stroke={LINE} strokeWidth="10" />{rc(40, 590, 400, 28, "#d9a066", 8)}
    <path d="M50 240 q60 150 -10 330 M430 240 q-60 150 10 330" fill="none" stroke="#ff8a9a" strokeWidth="38" strokeLinecap="round" />
    {rc(560, 260, 440, 250, "#3a5a4a", 14)}{tx(780, 335, 44, "MÍT CHẤM ĐIỂM", "#fff", "#22382e")}
    {[0, 1, 2, 3, 4].map((i) => <g key={i}>{star(620 + i * 80, 425, 32, i < stars)}</g>)}
    {rc(700, 720, 380, 60, "#8a8a9a", 10)}{rc(720, 780, 360, 480, "#f4f4f8", 12)}
    <path d="M800 700 h170 l-14 40 h-142z M970 708 h100" fill="#333" stroke="#333" strokeWidth="14" strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => { const k = ((f * 1.4 + i * 45) % 180); return <circle key={i} cx={880 + Math.sin((f + i * 30) * 0.06) * 24} cy={680 - k} r={22 + k * 0.2} fill="#7a7070" opacity={0.35 * (1 - k / 180)} />; })}
  </>,
  front: <>
    {rc(0, 1220, 1080, 720, "#d9905a", 0, 0)}{rc(0, 1212, 1080, 24, "#f4c18c", 0, 6)}
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${i * 160} 1420 l80 60 l80 -60`} fill="none" stroke="#fff" strokeWidth="8" opacity="0.35" />)}
  </>,
});

// ---------- tap 18: sieu thi ----------
const shelfRow = (y: number, seed: number) => <g>{rc(0, y + 150, 1080, 24, "#8a6a4a", 0, 6)}{Array.from({ length: 12 }).map((_, i) => rc(10 + i * 90, y + 40 + ((i + seed) % 3) * 12, 72, 110 - ((i + seed) % 3) * 12, ["#ff6a8a", "#6ad0ff", "#ffd45e", "#8ae07a", "#c9a0ff", "#ff9a5a"][(i + seed) % 6], 8, 5))}</g>;
const storeF = (checkout: boolean): Fn => (f) => ({
  back: <>
    <G id={`st${checkout ? "c" : "s"}`} a="#e8f4ff" b="#cfe3f4" />
    {!checkout && <>{shelfRow(380, 0)}{shelfRow(620, 2)}{shelfRow(860, 4)}</>}
    {checkout && <>{shelfRow(480, 1)}{rc(30, 640, 360, 200, "#ffd45e", 14)}{tx(210, 740, 42, "THANH TOÁN", "#7a1a2a", "#fff")}</>}
    {poly("40,150 1040,150 1010,290 70,290", "#e83a3a", 8)}{tx(540, 250, checkout ? 62 : 100, checkout ? "CẢM ƠN QUÝ KHÁCH" : "SALE 50%", "#fff", "#7a1010")}
    {Array.from({ length: 6 }).map((_, i) => ci(60 + i * 190, 300 + Math.sin(f * 0.08 + i) * 4, 10, "#ffd45e", 4))}
  </>,
  front: checkout ? <>
    {rc(0, 1210, 1080, 720, "#6a6a7a", 0, 0)}{rc(0, 1200, 1080, 26, "#9a9aaa", 0, 6)}
    {rc(560, 1100, 340, 110, "#2a2a3a", 16)}{rc(580, 1120, 300, 40, "#5ae0a0", 6, 0)}{tx(730, 1150, 34, "TỔNG: 0 ĐỒNG", "#103a2a", "#5ae0a0")}
    {rc(60, 1190, 460, 20, "#3a3a4a", 6, 5)}
    {tx(540, 1500, 54, "QUẦY THANH TOÁN", "#fff", "#2a2a3a")}
  </> : <>
    {rc(0, 1260, 1080, 660, "#e0d0b0", 0, 0)}
    {rc(150, 1150, 780, 220, "none", 18)}
    <rect x="150" y="1150" width="780" height="220" rx="18" fill="#cfd8e4" stroke={LINE} strokeWidth="8" opacity="0.88" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={210 + i * 100} y1="1160" x2={210 + i * 100} y2="1360" stroke="#8a96a6" strokeWidth="5" />)}
    {ci(260, 1420, 40, "#444", 8)}{ci(820, 1420, 40, "#444", 8)}
    {tx(540, 1600, 54, "SIÊU THỊ KHUYẾN MÃI", "#e83a3a", "#fff")}
  </>,
});

// ---------- tap 19: phong van HR ----------
const hrF = (stamp: boolean): Fn => (f) => ({
  back: <>
    <G id={`hr${stamp ? "s" : "n"}`} a="#e4efe8" b="#cfe0d4" />
    {rc(60, 200, 300, 420, "#bfe6ff", 12)}{[0, 1, 2, 3, 4].map((i) => <line key={i} x1="60" y1={250 + i * 80} x2="360" y2={250 + i * 80} stroke="#fff" strokeWidth="10" />)}
    {rc(560, 180, 460, 300, "#fff", 12)}{tx(790, 290, 52, "TUYỂN CHỒNG", "#c0392b", "#fff")}{tx(790, 360, 44, "NĂM THỨ 10", "#222", "#fff")}{tx(790, 430, 34, "Lương: nụ cười vợ", "#d83a7a", "#fff")}
    {rc(60, 680, 260, 240, "#a8845a", 12)}{[0, 1, 2].map((i) => rc(80, 700 + i * 70, 220, 56, "#c9a878", 6, 5))}
    {rc(780, 640, 260, 280, "#bfa070", 12)}{[0, 1, 2, 3].map((i) => rc(800 + (i % 2) * 110, 660 + Math.floor(i / 2) * 120, 100, 100, ["#ff8a8a", "#8ac8ff", "#ffe36a", "#8ae07a"][i], 8, 5))}
  </>,
  front: <>
    {rc(0, 1230, 1080, 700, "#9a6a3a", 0, 0)}{rc(0, 1222, 1080, 22, "#c99a6a", 0, 6)}
    {rc(70, 1290, 260, 90, "#fff", 10)}{tx(200, 1350, 44, "HR - MÍT", "#c0392b", "#fff")}
    {rc(400, 1150, 280, 80, "#fff", 6)}{[0, 1, 2].map((i) => <line key={i} x1="420" y1={1170 + i * 22} x2="660" y2={1170 + i * 22} stroke="#bbb" strokeWidth="5" />)}
    {stamp && <g transform="translate(540 1190) rotate(-14)">{rc(-130, -48, 260, 96, "none", 10, 12)}<rect x="-130" y="-48" width="260" height="96" rx="10" fill="none" stroke="#d81818" strokeWidth="12" />{tx(0, 22, 68, "ĐẬU", "#d81818", "#fff")}</g>}
    {rc(760, 1160, 200, 70, "#e83a3a", 12)}{rc(820, 1110, 80, 56, "#444", 10)}
    {tx(540, 1560, 54, "PHÒNG NHÂN SỰ BO MÍT", "#ffe36a", "#6a3a10")}
  </>,
});

// ---------- tap 20: album anh cuoi ----------
const albumF = (kind: "old" | "warm" | "new"): Fn => (f) => ({
  back: <>
    <G id={`al${kind}`} a={kind === "old" ? "#ffe9cf" : "#ffd9b0"} b={kind === "old" ? "#f4c99a" : "#f0b080"} />
    {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`rotate(${(i % 3 - 1) * 3} ${160 + (i % 3) * 300} ${300 + Math.floor(i / 3) * 250})`}>{rc(60 + (i % 3) * 330, 180 + Math.floor(i / 3) * 260, 220, 200, "#fff", 8)}{rc(78 + (i % 3) * 330, 198 + Math.floor(i / 3) * 260, 184, 150, ["#ffb8c8", "#bfe6ff", "#ffe36a", "#c9f0b0", "#e0c8ff", "#ffcf9a"][i], 4, 0)}{heart(170 + (i % 3) * 330, 273 + Math.floor(i / 3) * 260, 40, "#fff", 0)}</g>)}
    {kind !== "old" && [0, 1, 2, 3, 4].map((i) => heart(100 + i * 220, 750 - ((f * 1.1 + i * 50) % 130), 28, "#ff78a0", i * 12))}
  </>,
  front: <>
    {rc(0, 1220, 1080, 700, "#b8553a", 0, 0)}{rc(0, 1200, 1080, 60, "#d8704a", 30)}
    {kind === "new" ? <g>{rc(250, 1100, 580, 300, "#e84a8a", 22)}{tx(540, 1230, 64, "ALBUM MỚI", "#fff", "#7a1a4a")}{tx(540, 1310, 44, "còn trống, chờ 10 năm", "#ffe36a", "#7a1a4a")}{[0, 1, 2].map((i) => star(330 + i * 210, 1170, 20, true))}</g> : <g>{rc(160, 1110, 760, 290, "#fff", 16)}<line x1="540" y1="1110" x2="540" y2="1400" stroke={LINE} strokeWidth="8" />{rc(200, 1150, 300, 200, "#bfe6ff", 8, 5)}{rc(580, 1150, 300, 200, "#ffc8d8", 8, 5)}{tx(350, 1262, 44, "ẢNH CƯỚI", "#7a3a10", "#fff")}{heart(730, 1250, 46, "#ff78a0", 0)}</g>}
    {tx(540, 1620, 54, "ALBUM MƯỜI NĂM", "#ffe36a", "#6a2a10")}
  </>,
});

// ---------- tap 21: phong kham ----------
const clinicF = (heartMon: boolean): Fn => (f) => ({
  back: <>
    <G id={`cl${heartMon ? "h" : "n"}`} a="#e0f7f4" b="#c0e8e2" />
    {rc(60, 180, 260, 400, "#fff", 12)}{["E", "F P", "T O Z", "L P E D"].map((s, i) => tx(190, 250 + i * 90, 70 - i * 12, s, "#222", "#fff"))}
    {rc(430, 170, 600, 160, "#fff", 12)}{rc(450, 190, 120, 120, "#e83a3a", 10, 0)}<rect x="478" y="215" width="64" height="16" fill="#fff" /><rect x="502" y="191" width="16" height="64" fill="#fff" />{tx(790, 268, 52, "KHOA TÌNH CẢM", "#c0392b", "#fff")}
    {rc(780, 520, 250, 380, "#cfd8e4", 12)}{[0, 1].map((i) => rc(800, 540 + i * 180, 210, 150, "#fff", 8, 5))}
    {heartMon && <g>{rc(380, 420, 330, 170, "#0a1a2a", 14)}<polyline fill="none" stroke="#5aff8a" strokeWidth="6" points={Array.from({ length: 22 }).map((_, i) => `${400 + i * 14},${510 - (i % 7 === 3 ? 50 + Math.sin(f * 0.5) * 10 : i % 7 === 4 ? -30 : 0)}`).join(" ")} />{heart(660, 460, 26, "#ff78a0", 0)}</g>}
  </>,
  front: <>
    {rc(0, 1230, 1080, 700, "#7ac0c8", 0, 0)}{rc(0, 1222, 1080, 22, "#a8e0e4", 0, 6)}
    {rc(60, 1150, 300, 80, "#fff", 8)}{tx(210, 1206, 40, "BS BO", "#0a7a8a", "#fff")}
    <path d="M760 1210 q-60 -120 20 -140 q70 -10 60 60 q-10 50 -50 60" fill="none" stroke="#333" strokeWidth="10" strokeLinecap="round" />{ci(830, 1200, 22, "#c0c8d4", 6)}
    {rc(430, 1170, 160, 60, "#ffe36a", 8)}{tx(510, 1214, 34, "ĐƠN THUỐC", "#7a3a10", "#fff")}
    {heartMon && [0, 1, 2, 3].map((i) => heart(120 + i * 280, 1500 + (i % 2) * 40 - ((f * 1.2 + i * 40) % 60), 34, "#ff78a0", i * 10))}
    {tx(540, 1640, 54, "PHÒNG KHÁM BO MÍT", "#fff", "#0a5a6a")}
  </>,
});

export const NEW_SETS: Record<string, Fn> = {
  vlogA: vlogF("BÍ KÍP ĐOÁN VỢ"), vlogB: vlogF("BÍ KÍP SỐ 1"), vlogC: vlogF("BÍ KÍP SỐ 2 + 3", false, true), vlogD: vlogF("LIVE", true),
  arena0: arenaF("BO 0 - 0 MÍT"), arena1: arenaF("BO 0 - 1 MÍT"), arenaTV: arenaF("BO 1 - 1 MÍT", true),
  speakerDay: speakerF("day"), speakerRing: speakerF("ring"),
  bedStory, lotusPond, castleSink,
  noirDark: noirF(false), noirColor: noirF(true),
  storeA: storeF(false), storeB: storeF(true), hrA: hrF(false), hrB: hrF(true), albumA: albumF("old"), albumB: albumF("warm"), albumC: albumF("new"), clinicA: clinicF(false), clinicB: clinicF(true),
  bepSang0: bepSang(0), bepSang1: bepSang(1),
  review0: reviewF(0), review1: reviewF(1), review25: reviewF(2), review3: reviewF(3, true), review5: reviewF(5, true, true),
};
