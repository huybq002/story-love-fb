import React from "react";
import { rc, ci, el, tx, heart, poly, shad, LINE, FONT } from "./Sets";
import type { SetOut } from "./Sets";

/** Bối cảnh khổ ngang 1920x1080 cho phim dài. Sàn ở y=800. */
const W = 1920, H = 1080, FL = 800;
const BG: React.FC<{ id: string; a: string; b: string; h?: number }> = ({ id, a, b, h = FL }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect width={W} height={h} fill={`url(#${id})`} /></>
);
const floor = (c1: string, c2: string, lines = true) => <>
  <rect y={FL} width={W} height={H - FL} fill={c1} />
  {lines && Array.from({ length: 16 }).map((_, i) => <line key={i} x1={i * 130} y1={FL} x2={i * 130 + (i - 7.5) * 60} y2={H} stroke={c2} strokeWidth="5" />)}
  <line x1="0" y1={FL} x2={W} y2={FL} stroke={LINE} strokeWidth="8" />
</>;
const win = (x: number, y: number, w: number, h: number, sky = "#bfe6ff", night = false) => <g>
  {rc(x - 12, y - 12, w + 24, h + 24, "#f4ead6", 10)}{rc(x, y, w, h, sky, 0, 6)}
  {night && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={x + 30 + (i * 53) % (w - 40)} cy={y + 30 + (i * 37) % (h - 60)} r={3} fill="#fff" />)}
  <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#f4ead6" strokeWidth="10" /><line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#f4ead6" strokeWidth="10" />
</g>;
const plant = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {poly("-40,0 40,0 30,-70 -30,-70", "#d8794a", 6)}
  {[-50, -20, 10, 40].map((a, i) => <ellipse key={i} cx={a * 0.7} cy={-120 - (i % 2) * 30} rx={16} ry={52} transform={`rotate(${a} ${a * 0.3} -70)`} fill="#4cae5c" stroke={LINE} strokeWidth="5" />)}
</g>;
const door = (x: number, y: number, w: number, h: number, c: string, label?: string, open = false) => <g>
  {rc(x - 14, y - 14, w + 28, h + 14, "#f4ead6", 8)}{rc(x, y, w, h, c, 4, 7)}
  {open && poly(`${x},${y} ${x + w * 0.35},${y + 20} ${x + w * 0.35},${y + h - 10} ${x},${y + h}`, "#ffe9a0", 0, 0.5)}
  {rc(x + w * 0.12, y + h * 0.1, w * 0.76, h * 0.34, "#00000022", 6, 5)}{rc(x + w * 0.12, y + h * 0.52, w * 0.76, h * 0.38, "#00000022", 6, 5)}
  {ci(x + w - 22, y + h * 0.52, 8, "#f2c14e", 4)}
  {label && <>{rc(x + w / 2 - 38, y - 70, 76, 44, "#f4ead6", 8)}{tx(x + w / 2, y - 36, 34, label, "#3a1a10", "#f4ead6")}</>}
</g>;
const box = (x: number, y: number, w: number, h: number, f: number, shake = true) => {
  const s = shake && f % 70 < 10 ? Math.sin(f * 2.6) * 6 : 0;
  return <g transform={`translate(${x + s} ${y})`}>
    {rc(0, 0, w, h, "#d9a45f", 6, 8)}{rc(w / 2 - 28, 0, 56, h, "#f2dfa4", 0, 0)}
    {rc(w * 0.12, h * 0.55, w * 0.34, h * 0.26, "#fff", 4, 5)}{tx(w * 0.29, h * 0.72, 26, "BO", "#222", "#fff")}
    {tx(w * 0.7, h * 0.3, 34, "DỄ VỠ", "#c62828", "#d9a45f")}
    {heart(w * 0.78, h * 0.62, 26, "#e04a6a")}
    {shake && f % 70 < 10 && tx(w / 2, -22, 40, "ting ting ♪", "#ffe36a", "#6e1414")}
  </g>;
};
const cake = (x: number, y: number, s = 1, bite = false) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {el(0, 40, 150, 24, "#f5d0dc")}
  <path d="M0 110 C-170 30 -120 -90 0 -40 C120 -90 170 30 0 110Z" fill="#ff8fb0" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
  <path d="M-110 -20 Q-60 -10 -30 -30 M30 -30 Q70 -10 110 -20" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
  {bite ? <>{ci(-96, 20, 40, "#f4ead6", 0)}{ci(-70, 60, 30, "#f4ead6", 0)}</> : null}
  {tx(0, 14, 28, bite ? "Cảm ơn   ♥ Lan" : "Cảm ơn Bo ♥ Lan", "#6b2a1a", "#ffd0e0")}
  {heart(0, -62, 20, "#d83a5a")}
</g>;

const hallBase = (id: string, f: number, extra?: React.ReactNode, am = true): SetOut => ({
  back: <>
    <BG id={id} a={am ? "#ffe9c4" : "#c8d2f0"} b={am ? "#ffd9a8" : "#a8b4e0"} />
    {rc(0, 640, W, 160, "#e8c89a", 0, 0)}{rc(0, 636, W, 8, "#b88a5a", 0, 0)}
    {win(1580, 150, 220, 300, am ? "#bfe6ff" : "#f9b56b")}
    {door(240, 250, 230, 550, "#6e8fd8", "12", true)}{door(780, 250, 230, 550, "#d8946e", "13")}
    {rc(1060, 330, 220, 140, "#fff", 8)}{tx(1170, 420, 40, "NGÕ CÁ", "#1a6aa8", "#fff")}
    {plant(700, 800, 1)}{plant(1840, 800, 1.1)}
    {floor("#c9a06a", "#b88a55")}
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={100 + i * 280} y1={FL} x2={100 + i * 280 + 10} y2={H} stroke="#b88a55" strokeWidth="4" />)}
    {extra}
  </>,
});
const hall = (f: number) => hallBase("hl1", f, box(1330, 380, 330, 420, f));
const hall_am = (f: number) => hallBase("hl2", f, <>{shad(1500, 810, 150)}</>, true);

const hall_cake = (f: number): SetOut => {
  const h = hallBase("hl3", f);
  return { back: h.back, front: <>{rc(1650, 600, 120, 200, "#d9a45f", 6)}{rc(1590, 580, 240, 30, "#f4ead6", 8)}{cake(1710, 520, 0.5, true)}</> };
};
const kitchen = (f: number): SetOut => ({
  back: <>
    <BG id="kt" a="#fff0cf" b="#ffe1a6" />
    {win(220, 150, 300, 260, "#bfe6ff")}
    {rc(700, 120, 520, 120, "#e8a860", 8)}{[0, 1, 2].map((i) => rc(716 + i * 168, 134, 152, 92, "#f6c27d", 6, 5))}
    {rc(1500, 160, 260, 640, "#e8eef6", 14)}{rc(1500, 160, 260, 250, "#d6e2f0", 14)}{rc(1730, 220, 12, 70, "#8a96a8", 4, 3)}{rc(1730, 470, 12, 90, "#8a96a8", 4, 3)}
    {rc(1530, 190, 90, 40, "#ffd45a", 6, 4)}{tx(1575, 220, 24, "NHÀ", "#6b3a2a", "#ffd45a")}
    {rc(560, 520, 820, 280, "#d99a5a", 10)}{rc(540, 500, 860, 40, "#f4ead6", 8)}
    {[0, 1, 2].map((i) => rc(590 + i * 260, 570, 240, 200, "#eeb675", 6, 5))}
    {floor("#e3b578", "#c99a5e")}
    {rc(1000, 430, 70, 70, "#fff", 8)}{rc(1010, 440, 50, 18, "#6b3a2a", 4, 0)}
    {[0, 1].map((i) => <path key={i} d={`M${1030 + i * 14} 400 q-14 -26 0 -46 q14 -20 0 -40`} fill="none" stroke="#fff" strokeWidth="6" opacity={0.7} strokeLinecap="round" transform={`translate(0 ${Math.sin(f * 0.1 + i) * 6})`} />)}
  </>,
  front: box(780, 440, 330, 420, f, f % 140 < 12),
});

const desk = (f: number): SetOut => ({
  back: <>
    <BG id="dk" a="#efe3ff" b="#d9c8f5" />
    {win(1360, 140, 400, 330, "#bfe6ff")}
    {rc(100, 130, 300, 200, "#fff", 8)}{[0, 1, 2, 3].map((i) => <g key={i}>{rc(120 + (i % 2) * 140, 150 + Math.floor(i / 2) * 90, 120, 70, ["#ff8ac8", "#ffe36a", "#7ad0ff", "#8aff9a"][i], 6, 4)}</g>)}
    {rc(700, 120, 420, 220, "#fff6e0", 10)}{tx(910, 200, 44, "LOGO TRÀ SỮA", "#a8326e", "#fff6e0")}{ci(910, 270, 40, "#e6a85a")}{tx(910, 282, 26, "TRÀ", "#fff", "#8a5a2a")}
    {floor("#b894e0", "#a07ad0")}
    {rc(560, 560, 800, 36, "#f4ead6", 8)}{rc(600, 596, 40, 204, "#c9a06a", 4)}{rc(1280, 596, 40, 204, "#c9a06a", 4)}
    {rc(700, 330, 300, 200, "#1a1a2a", 12)}{rc(716, 346, 268, 160, "#fff6f9", 6, 0)}{el(850, 436, 70, 50, "#fff0d8", 6)}<path d="M800 420 q50 -50 100 0" fill="none" stroke="#c9a06a" strokeWidth="5" />{[-20, 0, 20].map((x) => <line key={x} x1={850 + x} y1="395" x2={850 + x} y2="420" stroke="#c9a06a" strokeWidth="5" />)}{tx(850, 520, 24, "BÁNH BAO?", "#c62828", "#fff6f9")}
    {rc(830, 530, 40, 30, "#8a8aa0", 4)}
    {plant(480, 800, 1)}
  </>,
});

const officeBase = (id: string) => <>
  <BG id={id} a="#eaf4ff" b="#cfe3f5" />
  {win(1300, 120, 520, 330, "#bfe6ff")}
  {[0, 1, 2, 3, 4].map((i) => rc(1330 + i * 90, 300 + (i * 37) % 90, 60, 150 - (i * 37) % 90, "#8ab4d8", 0, 0))}
  {rc(120, 170, 250, 160, "#fff", 8)}{tx(245, 220, 30, "BÁO CÁO", "#c62828", "#fff")}{tx(245, 265, 40, "17:00", "#3a1a10", "#fff")}{tx(245, 305, 22, "HẠN CHÓT", "#c62828", "#fff")}
  {ci(760, 140, 70, "#fff", 8)}<line x1="760" y1="140" x2="760" y2="96" stroke="#333" strokeWidth="8" strokeLinecap="round" /><line x1="760" y1="140" x2="796" y2="140" stroke="#333" strokeWidth="8" strokeLinecap="round" />
  {floor("#a8b8c8", "#8a9aaa")}
</>;
/** Văn phòng sếp: bàn sếp ở trước, sếp ngồi sau bàn; chỗ trống bên phải cho Bo đứng. */
const office_boss = (f: number): SetOut => ({
  back: <>{officeBase("ofb")}{plant(1620, 800, 1.1)}</>,
  front: <>
    {rc(330, 640, 800, 30, "#b07a45", 8)}{rc(350, 670, 760, 130, "#9a6a3a", 6)}{rc(380, 700, 330, 80, "#8a5a2a", 6, 5)}{rc(760, 700, 330, 80, "#8a5a2a", 6, 5)}
    {rc(430, 612, 150, 30, "#ffe36a", 6, 5)}{tx(505, 636, 20, "SẾP HÀ", "#3a1a10", "#ffe36a")}
    {rc(900, 590, 70, 50, "#bfe6ff", 8)}{rc(1000, 612, 90, 28, "#f4ead6", 4, 5)}
  </>,
});
/** Chỗ Bo: bàn Bo ở trước, Bo ngồi sau bàn; Lan đứng bên trái. */
const office = (f: number): SetOut => ({
  back: <>{officeBase("of")}{rc(1440, 380, 240, 170, "#1a1a2a", 10)}{rc(1452, 392, 216, 130, "#7ad0ff", 4, 0)}{rc(560, 260, 160, 120, "#cfe3d0", 8)}{plant(480, 800, 1)}</>,
  front: <>
    {rc(1300, 640, 600, 30, "#c99a5a", 8)}{rc(1320, 670, 560, 130, "#b58a4a", 6)}{rc(1350, 700, 250, 80, "#a07a3a", 6, 5)}
    {rc(1740, 612, 100, 28, "#ffe36a", 4, 4)}{rc(1320, 602, 90, 38, "#7aa24a", 8)}
  </>,
});
const office2 = office;

const shelves = (id: string, night: boolean) => <>
  <BG id={id} a={night ? "#2a2440" : "#fff0d0"} b={night ? "#1a1430" : "#ffd9a0"} />
  {[0, 1].map((r) => <g key={r}>{rc(60, 220 + r * 180, 760, 16, "#9a6a3a", 4)}
    {Array.from({ length: 11 }).map((_, i) => rc(80 + i * 66, 140 + r * 180 + ((i * 13) % 20), 48, 80 - ((i * 13) % 20), ["#e86a5a", "#5ab4e8", "#ffd45a", "#8ad86a", "#c88ae8"][(i + r) % 5], 6, 4))}</g>)}
  {rc(60, 580, 760, 16, "#9a6a3a", 4)}{Array.from({ length: 7 }).map((_, i) => ci(120 + i * 100, 556, 28, ["#e86a5a", "#8ad86a", "#ffd45a"][i % 3], 5))}
  {rc(900, 90, 360, 120, "#c62828", 14)}{tx(1080, 170, 60, "TẠP HÓA", "#fff6c0", "#6e1414")}
  <g transform="translate(1500 280)">{ci(0, 0, 100, night ? "#4a4a60" : "#e8eef6", 8)}{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-50} rx={26} ry={52} fill="#9fb4d8" stroke={LINE} strokeWidth="5" transform={`rotate(${i * 90} 0 0)`} />)}</g>
  {floor(night ? "#4a3a5a" : "#d9b07a", night ? "#3a2a4a" : "#c0965f")}
  {rc(900, 520, 860, 280, "#b8793a", 10)}{rc(880, 500, 900, 40, "#e8c89a", 8)}{rc(1580, 380, 120, 120, "#fff", 8)}{tx(1640, 450, 28, "CASH", "#2a7a3a", "#fff")}
</>;
const grocery = (f: number): SetOut => ({
  back: <>{shelves("gr1", false)}
    {rc(1790, 300, 130, 500, "#bfe6ff", 10)}</>,
  front: <>{box(900, 520, 300, 340, f, f % 160 < 8)}</>,
});
const grocery_cake = (f: number): SetOut => ({
  back: <>{shelves("gr2", false)}
    {rc(1790, 300, 130, 500, "#bfe6ff", 10)}</>,
  front: <>{rc(930, 760, 320, 40, "#d9a45f", 6)}{cake(1090, 700, 1.1)}
</>,
});
const grocery_cake2 = (f: number): SetOut => { const o = grocery_cake(f); return { back: o.back, front: <>{rc(930, 760, 320, 40, "#d9a45f", 6)}{cake(1090, 700, 1.1, true)}</> }; };
const grocery_night = (f: number): SetOut => ({
  back: <>{shelves("gr3", true)}{win(1650, 150, 200, 280, "#241a48", true)}{rc(1050, 380, 500, 120, "#ffe9a0", 10, 0)}</>,
  front: <>{rc(1100, 740, 110, 100, "#f6c27d", 8)}
</>,
});

const dining = (f: number): SetOut => ({
  back: <>
    <BG id="dn" a="#4a2a3a" b="#2e1828" />
    {win(1380, 140, 400, 330, "#1a2048", true)}
    <defs><radialGradient id="dnl" cx="0.5" cy="0.45" r="0.5"><stop offset="0" stopColor="#ffd890" stopOpacity="0.6" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></radialGradient></defs>
    <rect width={W} height={H} fill="url(#dnl)" />
    {rc(180, 150, 280, 200, "#6e3a4a", 8)}{heart(320, 250, 60, "#ff8ac8")}{ci(760, 170, 70, "#fff6e0", 8)}<line x1="760" y1="170" x2="760" y2="120" stroke="#333" strokeWidth="7" strokeLinecap="round" /><line x1="760" y1="170" x2={760 + 36 * Math.cos((f * 0.5) / 5)} y2={170 + 36 * Math.sin((f * 0.5) / 5)} stroke="#333" strokeWidth="6" strokeLinecap="round" />
    {floor("#6e4a4a", "#5a3a3a")}
  </>,
  front: <>
    {rc(520, 660, 880, 36, "#f4ead6", 10)}{rc(560, 696, 40, 104, "#8a5a3a", 4)}{rc(1320, 696, 40, 104, "#8a5a3a", 4)}
    {el(800, 648, 90, 18, "#fff")}{el(1120, 648, 90, 18, "#fff")}{el(800, 638, 40, 10, "#e8883a", 5)}
    {el(960, 640, 70, 14, "#fff")}<path d="M900 636 q40 -40 80 0" fill="#c97a4a" stroke={LINE} strokeWidth="5" />
    {[0, 1].map((i) => <g key={i}>{rc(1000 + i * 90 - 10, 580, 20, 66, "#ffe9d0", 4, 4)}<ellipse cx={1000 + i * 90} cy={568 + Math.sin(f * 0.3 + i) * 2} rx={9} ry={16} fill="#ffb02a" stroke="#ff7a1a" strokeWidth="3" /></g>)}
  </>,
});

const bedroom = (f: number, open = false, day = false): SetOut => ({
  back: <>
    <BG id={day ? "bd3" : open ? "bd2" : "bd1"} a={day ? "#ffe9d0" : "#1a2048"} b={day ? "#ffd8c8" : "#2e2a5a"} />
    {win(1350, 120, 400, 330, day ? "#bfe6ff" : "#0e1440", !day)}{ci(1560, 220, day ? 56 : 40, day ? "#ffd45a" : "#fff6c0", 0)}
    {!day && <rect width={W} height={H} fill="#0a0a30" opacity={open ? 0.35 : 0.2} />}
    {floor(day ? "#c89a7a" : "#4a3a5a", day ? "#b08060" : "#3a2a4a", false)}
    {rc(150, 460, 700, 340, "#8a6aa0", 14)}{rc(150, 380, 90, 420, "#6a4a80", 12)}{rc(240, 470, 580, 130, "#e8d8f0", 20)}{rc(240, 590, 580, 210, "#ff8ac8", 14, 7)}
    {rc(900, 560, 170, 240, "#c9a06a", 8)}{rc(920, 520, 130, 40, "#f4ead6", 8)}
    {rc(1130, 420, 360, 380, "#b88a5a", 12)}
    {[0, 1, 2].map((i) => <g key={i}>{rc(1150, 440 + i * 120, 320, 104, i === 2 && open ? "#ffe9a0" : "#d9a85a", 8, 6)}{rc(1290, 480 + i * 120, 40, 14, "#6b3a2a", 6, 0)}</g>)}
    {open && <>{rc(1130, 545, 360, 10, "#6b3a2a", 0, 0)}{poly("1150,680 1470,680 1520,800 1100,800", "#ffe9a0", 0, 0.28)}
      {rc(1190, 690, 100, 54, "#4a8ad8", 4, 5)}{tx(1240, 724, 18, "SỔ TK", "#fff", "#2a5aa8")}
      <g transform="translate(1340 700) rotate(-8)">{rc(0, 0, 100, 70, "#fff6c0", 4, 5)}{tx(50, 24, 14, "BIÊN NHẬN", "#c62828", "#fff6c0")}{tx(50, 44, 14, "ÁNH VÀNG", "#a07a10", "#fff6c0")}{tx(50, 62, 12, "T12", "#3a1a10", "#fff6c0")}</g></>}
  </>,
});
const bedroom_open = (f: number) => bedroom(f, true);
const bedroom_day = (f: number) => bedroom(f, false, true);

/* Ban công buổi tối cho cảnh thân mật: lan can nằm SAU nhân vật để thấy rõ bàn tay. */
const balcony_night = (f: number): SetOut => ({
  back: <>
    <BG id="bln" a="#1c1f4e" b="#6a4a8a" h={H} />
    {ci(1520, 250, 90, "#fff6c0", 0)}{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={40 + ((i * 83) % 360)} r={3 + (i % 2)} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    {Array.from({ length: 16 }).map((_, i) => <g key={i}>{rc(i * 125, 470 + (i * 71) % 160, 100, 340, "#24204a", 0, 0)}{Array.from({ length: 4 }).map((_, j) => ((i * 7 + j * 3) % 3 ? <rect key={j} x={i * 125 + 16 + (j % 2) * 40} y={500 + (i * 71) % 160 + Math.floor(j / 2) * 60} width={22} height={28} fill="#ffe9a0" /> : null))}</g>)}
    {floor("#7a5a6a", "#5a3a4a", false)}
    {rc(0, 620, W, 24, "#e8d8c8", 8)}{Array.from({ length: 24 }).map((_, i) => rc(i * 84 + 20, 644, 14, 156, "#c8b8b0", 4, 4))}
    {plant(160, 800, 1.1)}{plant(1760, 800, 1)}
  </>,
});

const balcony = (f: number): SetOut => ({
  back: <>
    <BG id="bl" a="#7a5aa8" b="#ffb878" h={H} />
    {ci(1500, 560, 100, "#fff0b0", 0)}
    {Array.from({ length: 16 }).map((_, i) => <g key={i}>{rc(i * 125, 420 + (i * 71) % 180, 100, 400, "#3a2a5a", 0, 0)}{Array.from({ length: 6 }).map((_, j) => ((i * 7 + j * 3) % 4 ? <rect key={j} x={i * 125 + 16 + (j % 2) * 40} y={450 + (i * 71) % 180 + Math.floor(j / 2) * 60} width={22} height={28} fill="#ffe9a0" /> : null))}</g>)}
    {rc(0, 780, W, 300, "#7a5a4a", 0, 0)}{floor("#8a6a5a", "#6a4a3a", false)}
  </>,
  front: <>
    {rc(0, 640, W, 24, "#f4ead6", 8)}{Array.from({ length: 24 }).map((_, i) => rc(i * 84 + 20, 664, 14, 140, "#f4ead6", 4, 4))}
    {plant(160, 800, 1.1)}{plant(1760, 800, 1)}
    {[0, 1, 2].map((i) => <g key={i} opacity={0.8}>{heart(1100 + i * 90, 300 - ((f * 0.6 + i * 40) % 160), 14, "#ff8ac8")}</g>)}
  </>,
});


const city = (id: string, a: string, b: string, night = false) => <>
  <BG id={id} a={a} b={b} />
  {Array.from({ length: 9 }).map((_, i) => { const h = 260 + (i * 97) % 220; const x = i * 230 - 30; return <g key={i}>{rc(x, 800 - h, 200, h, ["#e8b88a", "#d8a0a0", "#a8c8d8", "#e8d09a"][i % 4], 0, 0)}
    {Array.from({ length: 4 }).map((_, j) => rc(x + 24 + (j % 2) * 84, 800 - h + 40 + Math.floor(j / 2) * 90, 60, 56, night ? "#ffe9a0" : "#bfe6ff", 4, 4))}</g>; })}
</>;

const street = (f: number): SetOut => ({
  back: <>
    {city("st", "#bfe6ff", "#fff1d0")}
    {rc(0, 780, W, 20, "#c8b8a0", 0, 0)}{floor("#d8c8a8", "#c8b898", false)}
    {rc(1400, 440, 340, 40, "#d84a3a", 8)}{tx(1570, 472, 30, "BÁNH BAO NÓNG", "#fff", "#8a1a1a")}
    {rc(1420, 480, 300, 40, "#f4ead6", 6)}{rc(1440, 520, 260, 280, "#e8c898", 8)}{ci(1500, 600, 42, "#fff6ea", 6)}{ci(1600, 600, 42, "#fff6ea", 6)}{ci(1550, 680, 42, "#fff6ea", 6)}
    {[0, 1].map((i) => <path key={i} d={`M${1500 + i * 100} 540 q-12 -20 4 -36`} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity={0.8} />)}
    {rc(1130, 330, 36, 470, "#6a6a78", 6)}{rc(1090, 310, 116, 36, "#6a6a78", 8)}{ci(1148, 296, 26, "#ffe9a0", 5)}
    {rc(180, 640, 150, 160, "#5a8a6a", 12)}{rc(170, 620, 170, 34, "#4a7a5a", 10)}
  </>,
});

const stool = (x: number) => <g>{rc(x - 40, 690, 80, 20, "#d8406a", 8)}{rc(x - 6, 710, 12, 90, "#8a5a3a", 3, 3)}</g>;
const teaTable = (x: number, y: number, cup = true) => <g>{el(x, y, 130, 22, "#fff", 8)}{rc(x - 10, y + 10, 20, 800 - y - 10, "#8a5a3a", 3, 3)}
  {cup && <g>{poly(`${x - 20},${y - 70} ${x + 20},${y - 70} ${x + 15},${y - 6} ${x - 15},${y - 6}`, "#f4e2c0", 5)}<line x1={x + 4} y1={y - 70} x2={x + 12} y2={y - 112} stroke="#ff6a8a" strokeWidth="8" strokeLinecap="round" />{[-6, 4, 0].map((dx, i) => ci(x + dx, y - 20 - i * 10, 5, "#3a2a2a", 0))}</g>}</g>;
const teashop = (f: number): SetOut => ({
  back: <>
    <BG id="ts" a="#ffe0ec" b="#ffc8dc" />
    {rc(100, 90, 520, 170, "#fff", 14)}{tx(360, 172, 46, "TRÀ SỮA", "#d8406a", "#fff")}{tx(360, 230, 26, "trân châu · hồng trà", "#a84060", "#fff")}
    {rc(1220, 70, 560, 360, "#fff0f6", 14)}{[0, 1, 2].map((i) => <g key={i}>{rc(1250, 100 + i * 100, 500, 74, "#ffd0e0", 8, 5)}{tx(1500, 150 + i * 100, 30, ["Trà đào · 25k", "Trân châu · 30k", "Matcha · 35k"][i], "#8a2a4a", "#ffd0e0")}</g>)}
    {[0, 1, 2].map((i) => <g key={i}>{ci(840 + i * 150, 120, 20, "#fff6c0", 5)}<line x1={840 + i * 150} y1="0" x2={840 + i * 150} y2="100" stroke="#6b3a2a" strokeWidth="5" />{poly(`${810 + i * 150},140 ${870 + i * 150},140 ${850 + i * 150},108 ${830 + i * 150},108`, "#ff8ab0", 5)}</g>)}
    {rc(660, 280, 500, 20, "#c88a5a", 5)}{[0, 1, 2, 3, 4].map((i) => rc(680 + i * 95, 230, 70, 50, ["#3a2a2a", "#f4e2c0", "#ffd0a0", "#3a2a2a", "#f4e2c0"][i], 6, 5))}
    {floor("#f4d0dc", "#e8b8cc")}
    {rc(560, 500, 700, 300, "#fff", 14)}{rc(560, 480, 700, 40, "#ff8ab0", 10)}
    {rc(620, 400, 110, 80, "#8ac8d8", 10)}{rc(1100, 380, 100, 100, "#d8406a", 10)}{ci(1150, 420, 18, "#fff", 4)}
    {[0, 1, 2, 3].map((i) => <g key={i}>{poly(`${770 + i * 80},430 ${816 + i * 80},430 ${810 + i * 80},480 ${776 + i * 80},480`, "#f4e2c0", 5)}</g>)}
    {teaTable(170, 650)}{stool(80)}{stool(260)}
    {teaTable(1650, 650)}{stool(1560)}{stool(1740)}
    {plant(1840, 800, 0.9)}
  </>,
});

const teashop_out = (f: number): SetOut => ({
  back: <>
    {city("tso", "#bfe6ff", "#fff1d0")}
    {floor("#d8c8a8", "#c8b898", false)}
    {rc(220, 220, 1480, 580, "#ffd0e0", 20)}{rc(260, 290, 1400, 270, "#fff5fa", 10)}
    {rc(700, 120, 520, 100, "#d8406a", 16)}{tx(960, 190, 56, "TRÀ SỮA", "#fff", "#8a1a40")}
    {rc(1080, 340, 440, 200, "#ffe0ec", 10)}{el(1180, 330, 40, 16, "#fff")}{poly("1150,340 1210,340 1204,420 1156,420", "#f4e2c0", 5)}
  </>,
  front: <>
    
    {rc(220, 220, 1480, 18, "#e8a0b8", 6, 0)}
    
  </>,
});

const goldshop = (f: number): SetOut => ({
  back: <>
    <BG id="gs" a="#9a2a3a" b="#c8444e" />
    {rc(140, 100, 560, 160, "#ffd45e", 14)}{tx(420, 190, 66, "ÁNH VÀNG", "#7a1a2a", "#ffd45e")}
    {rc(1180, 150, 520, 300, "#5a0e1a", 14)}{[0, 1, 2, 3].map((i) => <g key={i}>{ci(1260 + i * 120, 240, 34, "none", 9)}{ci(1260 + i * 120, 224, 14, "#e8f6ff", 4)}</g>)}
    {[0, 1, 2, 3].map((i) => rc(1220 + i * 120, 320, 90, 60, "#ffd45e", 6, 5))}
    {floor("#5a1a22", "#4a1018", false)}
  </>,
  front: <>
    {rc(120, 730, 1680, 100, "#e8c070", 14)}{rc(120, 720, 1680, 22, "#fff3d0", 8)}
    {poly("140,746 1780,746 1780,820 140,820", "#bfe6ff", 0, 0.3)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{ci(240 + i * 230, 782, 16, "none", 7)}{ci(240 + i * 230, 772, 7, "#e8f6ff", 3)}</g>)}
  </>,
});

const goldshop_out = (f: number): SetOut => ({
  back: <>
    {city("gso", "#bfe6ff", "#fff1d0")}
    {floor("#d8c8a8", "#c8b898", false)}
    {rc(260, 180, 1400, 620, "#8a1a2a", 18)}{rc(380, 80, 1160, 140, "#ffd45e", 16)}{tx(960, 180, 84, "TIỆM VÀNG ÁNH VÀNG", "#7a1a2a", "#ffd45e")}
    {rc(340, 270, 760, 290, "#fff3d0", 10)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{ci(450 + i * 140, 440, 30, "none", 9)}{ci(450 + i * 140, 424, 12, "#e8f6ff", 4)}</g>)}
    {door(1200, 330, 340, 470, "#a8323a")}{rc(1300, 300, 140, 36, "#ffd45e", 8)}{tx(1370, 328, 24, "ĐANG MỞ", "#7a1a2a", "#ffd45e")}
  </>,
  front: <>
    
    {rc(320, 256, 800, 16, "#e8c070", 6, 0)}
  </>,
});

const hall2 = (f: number) => hallBase("hl4", f, <></>);
const kitchen2 = (f: number): SetOut => ({ back: kitchen(f).back });
const grocery2 = (f: number): SetOut => ({ back: grocery(f).back });

/* Chợ chiều: hai sạp ở hai bên, giữa để trống cho nhân vật; rainy = lúc đổ mưa, có mái hiên. */
const stall = (x: number, label: string, c: string, kind: "rau" | "ca") => <g>
  {rc(x + 20, 330, 20, 470, "#8a5a3a", 4, 4)}{rc(x + 440, 330, 20, 470, "#8a5a3a", 4, 4)}
  {poly(`${x - 20},340 ${x + 500},340 ${x + 460},250 ${x + 20},250`, c, 7)}
  {[0, 1, 2, 3, 4].map((i) => <g key={i}>{ci(x + 30 + i * 105, 340, 34, c, 6)}</g>)}
  {rc(x + 110, 262, 260, 62, "#fff6c0", 10, 5)}{tx(x + 240, 307, 40, label, "#6b2a1a", "#fff6c0")}
  {rc(x, 640, 480, 160, "#c99a5a", 10)}{rc(x - 10, 624, 500, 30, "#e8c89a", 8)}
  {kind === "rau" ? [0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{el(x + 40 + i * 66, 606 - (i % 2) * 14, 34, 24, ["#4cae5c", "#8ad86a", "#e86a5a", "#ffb02a"][i % 4], 5)}</g>)
    : [0, 1, 2, 3].map((i) => <g key={i}>{el(x + 70 + i * 110, 602, 48, 20, "#9fc4e8", 5)}{poly(`${x + 112 + i * 110},602 ${x + 140 + i * 110},584 ${x + 140 + i * 110},620`, "#9fc4e8", 5)}{ci(x + 46 + i * 110, 598, 4, "#222", 0)}</g>)}
</g>;
const market = (f: number): SetOut => ({
  back: <>
    <BG id="mk" a="#ffb878" b="#ffe9b8" />
    {ci(960, 430, 120, "#fff0b0", 0)}
    {city0()}
    <path d="M0 70 Q480 190 960 90 Q1440 190 1920 70" fill="none" stroke="#6b3a2a" strokeWidth="6" />
    {[1, 2, 3, 5, 6, 7].map((i) => <g key={i}>{ci(i * 240, 70 + 62 * Math.sin((Math.PI * (i % 4)) / 4) + 26 + Math.sin(f * 0.08 + i) * 3, 24, i % 2 ? "#e84a4a" : "#ffd45a", 5)}</g>)}
    {stall(60, "RAU TƯƠI", "#4a9a5a", "rau")}{stall(1380, "CÁ SÔNG", "#3a7ab8", "ca")}
    {floor("#c8a878", "#b89868", false)}
  </>,
});
const city0 = () => <>{Array.from({ length: 10 }).map((_, i) => rc(i * 200, 520 - ((i * 83) % 140), 180, 300 + ((i * 83) % 140), ["#e8b08a", "#d89a9a", "#c8a8b8"][i % 3], 0, 0))}</>;
const drops = (f: number, n: number, x0: number, x1: number, y0: number, o: number) => <g opacity={o}>
  {Array.from({ length: n }).map((_, i) => { const x = x0 + ((i * 137) % (x1 - x0)); const y = y0 + ((f * 26 + i * 91) % (H - y0)); return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#dff2ff" strokeWidth="5" strokeLinecap="round" />; })}
</g>;
const market_rain = (f: number): SetOut => ({
  back: <>
    <BG id="mkr" a="#4a5a7a" b="#8a9ab8" />
    {drops(f, 140, 0, W, 0, 0.55)}
    {rc(150, 250, 1620, 550, "#b88a68", 12)}{rc(230, 420, 420, 380, "#8a5a3a", 8)}{rc(1270, 420, 420, 260, "#ffe9a0", 8)}
    {floor("#8a7a6a", "#6a5a4a", false)}
    {el(300, 880, 180, 24, "#a8c8e8", 0)}{el(1560, 930, 220, 30, "#a8c8e8", 0)}
  </>,
  front: <>
    {poly("60,250 1860,250 1780,130 140,130", "#c8443a", 8)}
    {Array.from({ length: 15 }).map((_, i) => <g key={i}>{ci(120 + i * 120, 250, 46, i % 2 ? "#fff6e0" : "#c8443a", 6)}</g>)}
    {drops(f, 26, 0, 150, 300, 0.8)}{drops(f, 26, 1770, W, 300, 0.8)}
  </>,
});

export const FSETS: Record<string, (f: number) => SetOut> = {
  hall, hall_am, hall_cake, kitchen, desk, office, office2, office_boss, grocery, grocery_cake, grocery_cake2, grocery_night, dining, bedroom, bedroom_open, balcony, street, hall2, kitchen2, grocery2, teashop, teashop_out, goldshop, goldshop_out, market, market_rain, bedroom_day, balcony_night,
};
