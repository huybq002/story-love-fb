import React from "react";
import { random } from "remotion";

/** Moi "set" la mot boi canh cua mot canh. Khong set nao dung o hai tap.
 * back = sau nhan vat, front = truoc nhan vat, f = khung hinh trong canh.
 * Set co hau to "P" la set cho man chia doi: ve trong khung 1080x960. */
export type SetOut = { back: React.ReactNode; front?: React.ReactNode };
type Fn = (f: number) => SetOut;

const LINE = "#6b3a2a";
const FONT = "Arial, 'Segoe UI', sans-serif";

const G: React.FC<{ id: string; a: string; b: string; h?: number }> = ({ id, a, b, h = 1920 }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect width="1080" height={h} fill={`url(#${id})`} /></>
);
const RG: React.FC<{ id: string; cx: number; cy: number; r: number; c: string; o?: number }> = ({ id, cx, cy, r, c, o = 0.6 }) => (
  <><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={r}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
    <rect width="1080" height="1920" fill={`url(#${id})`} /></>
);
const rc = (x: number, y: number, w: number, h: number, fill: string, rx = 0, sw = 8) =>
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const ci = (x: number, y: number, r: number, fill: string, sw = 8) =>
  <circle cx={x} cy={y} r={r} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const el = (x: number, y: number, rx: number, ry: number, fill: string, sw = 8) =>
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const tx = (x: number, y: number, s: number, t: string, fill = "#fff", stroke = "#502814", rot = 0) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={fill} stroke={stroke} strokeWidth={s * 0.14} paintOrder="stroke"
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{t}</text>;
const heart = (x: number, y: number, r: number, fill = "#ff78a0", rot = 0) =>
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 30})`} fill={fill} d="M0 30 C-45 -5 -30 -40 0 -18 C30 -40 45 -5 0 30Z" />;
const loop = (f: number, speed: number, off: number, span: number) => (f * speed + off) % span;
const poly = (pts: string, fill: string, sw = 8, op = 1) => <polygon points={pts} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} opacity={op} />;


// ---- vat the dung chung, co do sang toi va bong de bot "phang" ----
const shad = (x: number, y: number, rx: number, op = 0.22) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.1} fill="#000" opacity={op} />;
const wheel = (x: number, y: number, r: number, f: number, sp = 0.5) => (
  <g>
    {ci(x, y, r, "#23232b", 8)}{ci(x, y, r * 0.64, "#c9ccd6", 5)}
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x} y1={y} x2={x + r * 0.58 * Math.cos(f * sp + k * 1.2566)} y2={y + r * 0.58 * Math.sin(f * sp + k * 1.2566)} stroke="#7a7f90" strokeWidth={r * 0.07} strokeLinecap="round" />)}
    {ci(x, y, r * 0.17, "#444", 4)}
    <path d={`M${x - r * 0.86} ${y - r * 0.18} A${r * 0.88} ${r * 0.88} 0 0 1 ${x - r * 0.2} ${y - r * 0.86}`} fill="none" stroke="#fff" strokeWidth={r * 0.05} opacity="0.28" strokeLinecap="round" />
  </g>
);
const pizza = (x: number, y: number, s: number, rot = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -120 L-72 100 Q0 138 72 100Z" fill="#ffd45a" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />
    <path d="M-72 100 Q0 138 72 100 L66 80 Q0 112 -66 80Z" fill="#d9954a" stroke={LINE} strokeWidth="5" strokeLinejoin="round" />
    <path d="M-30 -30 Q-26 -6 -36 14 M20 -50 Q26 -20 16 0" fill="none" stroke="#fff0a0" strokeWidth="9" strokeLinecap="round" />
    {ci(-14, 8, 17, "#d8402a", 4)}{ci(22, 44, 16, "#d8402a", 4)}{ci(-34, 62, 15, "#d8402a", 4)}{ci(-6, -52, 12, "#d8402a", 4)}
    <path d="M-10 70 Q-8 96 -18 104" fill="none" stroke="#ffe36a" strokeWidth="9" strokeLinecap="round" />
  </g>
);
const trophy = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -90 L70 -90 Q72 24 0 44 Q-72 24 -70 -90Z" fill="#ffd45a" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
    <path d="M-70 -70 Q-124 -70 -104 -20 Q-92 6 -58 6 M70 -70 Q124 -70 104 -20 Q92 6 58 6" fill="none" stroke="#e8b020" strokeWidth="14" strokeLinecap="round" />
    {rc(-14, 40, 28, 50, "#e8b020", 4, 6)}{rc(-62, 90, 124, 28, "#b08a20", 10, 6)}{rc(-44, 118, 88, 20, "#7a5a10", 6, 6)}
    <path d="M-44 -70 Q-48 -10 -20 18" fill="none" stroke="#fff6c0" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
    <polygon transform="translate(0 -34)" points="0,-24 7,-8 24,-8 10,2 15,19 0,9 -15,19 -10,2 -24,-8 -7,-8" fill="#fff" stroke={LINE} strokeWidth="4" />
  </g>
);
const hammer = (x: number, y: number, s: number, rot: number) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {rc(-12, -20, 24, 250, "#c88a50", 10)}{rc(-14, 150, 28, 80, "#8a5a30", 10, 6)}
    {rc(-70, -62, 140, 62, "#8f95a3", 10)}{rc(-70, -62, 40, 62, "#6b7080", 10, 6)}<path d="M70 -52 L110 -64 L110 -8 L70 -10Z" fill="#6b7080" stroke={LINE} strokeWidth="6" />
    <line x1="-52" y1="-48" x2="30" y2="-48" stroke="#fff" strokeWidth="6" opacity="0.5" strokeLinecap="round" />
  </g>
);
const noodle = (x: number, y: number, s: number, f: number, label = "MÌ") => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {shad(0, 130, 100, 0.25)}
    <path d="M-90 -10 L90 -10 L62 124 Q0 138 -62 124Z" fill="#ff8a3a" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
    <path d="M-80 30 L80 30 L72 74 L-72 74Z" fill="#ffe36a" />{tx(0, 66, 40, label, "#c8281a", "#ffe36a")}
    <ellipse cx="0" cy="-10" rx="90" ry="22" fill="#fff3d8" stroke={LINE} strokeWidth="7" />
    <ellipse cx="0" cy="-10" rx="72" ry="15" fill="#e8b868" />
    <path d="M-60 -16 Q-30 -34 0 -16 Q30 -2 60 -18" fill="none" stroke="#ffd98a" strokeWidth="7" strokeLinecap="round" />
    <path d="M40 -14 Q120 -40 96 -92 Q74 -50 36 -26Z" fill="#fff" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />
    <line x1="-28" y1="-70" x2="22" y2="2" stroke="#c88a50" strokeWidth="9" strokeLinecap="round" /><line x1="-8" y1="-76" x2="40" y2="-4" stroke="#c88a50" strokeWidth="9" strokeLinecap="round" />
    {[0, 1, 2].map((k) => { const p = loop(f, 1.5, k * 25, 75); return <g key={k} opacity={Math.max(0, 0.7 - p / 100)}>{ci(-24 + k * 24 + Math.sin(f * 0.15 + k) * 8, -50 - p * 1.3, 15 + p * 0.1, "#fff", 0)}</g>; })}
  </g>
);
const popcorn = (x: number, y: number, s: number, c: string) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }).map((_, k) => <g key={k}>{ci(-62 + k * 15 + (k % 2) * 6, -22 - (k % 3) * 14 - (k % 4) * 4, 22, "#fff6d0", 4)}{ci(-56 + k * 15 + (k % 2) * 6, -28 - (k % 3) * 14 - (k % 4) * 4, 7, "#ffe9a0", 0)}</g>)}
    <path d="M-92 0 L92 0 L66 100 Q0 112 -66 100Z" fill={c} stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
    {[-52, -17, 18, 53].map((bx, i) => <path key={i} d={`M${bx} 6 L${bx * 0.78} 98`} stroke="#fff" strokeWidth="14" opacity="0.55" />)}
    <path d="M-80 12 Q-90 40 -62 70" fill="none" stroke="#fff" strokeWidth="6" opacity="0.4" strokeLinecap="round" />
  </g>
);

// =============================================================== TAP 1: game show "Doan y vo"
const gameshow: Fn = (f) => ({
  back: <>
    <G id="gsh" a="#3a1070" b="#150535" />
    {[[200, -150], [540, 0], [880, 150]].map(([x, dx], i) => <g key={i}>{poly(`${x - 30},0 ${x + 30},0 ${x + dx + 230},1300 ${x + dx - 230},1300`, "#fff", 0, 0.08 + 0.05 * Math.sin(f * 0.2 + i * 2))}</g>)}
    {rc(150, 70, 780, 300, "#0a0a1a", 24, 10)}{tx(540, 235, 100, "ĐOÁN Ý VỢ", `hsl(${(f * 7) % 360} 90% 65%)`, "#1a0a30")}{tx(540, 335, 40, "TRỰC TIẾP", "#ff5a7a", "#1a0a30")}
    {Array.from({ length: 11 }).map((_, i) => ci(90 + i * 90, 430, 17, (i + Math.floor(f / 6)) % 2 ? "#ffe36a" : "#ff5a9a", 0))}
    <rect y="1250" width="1080" height="670" fill="#2a2050" />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 216} y1="1250" x2={540 + (i - 2.5) * 520} y2="1920" stroke="#4a3a80" strokeWidth="6" />)}
    {tx(300, 1340, 40, "DẪN CHƯƠNG TRÌNH", "#ffe36a", "#1a0a30")}
  </>,
  front: <>{rc(610, 1190, 360, 460, "#2a6ad8", 20)}{rc(640, 1210, 300, 18, "#5aa0ff", 6, 0)}{tx(790, 1350, 52, "THÍ SINH", "#fff", "#10306a")}</>,
});

const quizclose: Fn = (f) => {
  const n = Math.max(1, 5 - Math.floor(f / 24));
  return {
    back: <>
      <G id="qzc" a="#0b1a4a" b="#050c26" />
      {Array.from({ length: 14 }).map((_, i) => { const a0 = (i / 14) * Math.PI * 2 + f * 0.004, a1 = a0 + 0.22; return <polygon key={i} points={`540,800 ${540 + 2400 * Math.cos(a0)},${800 + 2400 * Math.sin(a0)} ${540 + 2400 * Math.cos(a1)},${800 + 2400 * Math.sin(a1)}`} fill="#1d3a8a" opacity="0.6" />; })}
      {ci(920, 250, 120, "#111", 10)}<circle cx="920" cy="250" r="100" fill="none" stroke="#ff5a5a" strokeWidth="18" strokeDasharray={`${(((f % 24) / 24) * 628)} 628`} transform="rotate(-90 920 250)" />{tx(920, 290, 120, `${n}`, "#fff", "#000")}
      {[0, 1, 2].map((i) => <g key={i}>{rc(40 + i * 340, 1500, 320, 140, i === 2 && f % 20 < 10 ? "#ffe36a" : "#2a4aaa", 26)}{tx(200 + i * 340, 1585, 38, ["A: Không mập", "B: Hơi mập", "C: Rất mập"][i], i === 2 && f % 20 < 10 ? "#222" : "#fff", "#0b1a4a")}</g>)}
      {[60, 1020].map((x, i) => <g key={i}>{ci(x, 1000, 22, f % 12 < 6 ? "#ff2a3a" : "#7a1018", 0)}{ci(x, 1100, 22, f % 12 < 6 ? "#7a1018" : "#ff2a3a", 0)}</g>)}
    </>,
  };
};

const audience: Fn = (f) => ({
  back: <>
    <G id="aud" a="#1a0f33" b="#3a1a5a" />
    {[0, 1].map((i) => <g key={i}>{poly(`${200 + i * 680},0 ${260 + i * 680},0 ${540 + Math.sin(f * 0.1 + i * 3) * 300},1400 ${300 + Math.sin(f * 0.1 + i * 3) * 300},1400`, "#fff", 0, 0.1)}</g>)}
    {tx(540, 250, 90, "KHÁN GIẢ", "#ffe36a", "#1a0f33")}
    {[0, 1, 2].map((r) => Array.from({ length: 6 }).map((_, i) => {
      const x = 90 + i * 180 + (r % 2) * 70, y = 880 + r * 270, s = 1 + r * 0.18, sw = Math.sin(f * 0.25 + i + r) * 9;
      const colors = ["#ff5a7a", "#ffe36a", "#6ac8ff", "#9be08a", "#c48aff", "#ff9a4a"];
      return <g key={`${r}${i}`}>
        <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw} 0 0)`}>{rc(-4, -280, 8, 290, "#c9a070", 2, 0)}{rc(-86, -380, 172, 110, colors[(i + r) % 6], 12)}{tx(-16, -300, 56, "ĐẸP", "#fff", "#502814")}{heart(58, -325, 22, "#fff")}</g>
        <g transform={`translate(${x} ${y}) scale(${s})`}>{ci(0, 0, 54, "#241240", 0)}{rc(-64, 48, 128, 170, "#241240", 52, 0)}</g>
      </g>;
    }))}
  </>,
});

const confetti: Fn = (f) => ({
  back: <>
    <G id="cnf" a="#4a0a22" b="#240512" />
    {rc(0, 0, 240, 1920, "#c0262d", 0)}{rc(840, 0, 240, 1920, "#c0262d", 0)}
    {[0, 1, 2, 3].map((i) => <g key={i}><line x1={60 + i * 55} y1="0" x2={60 + i * 55} y2="1920" stroke="#8a1a22" strokeWidth="10" /><line x1={880 + i * 55} y1="0" x2={880 + i * 55} y2="1920" stroke="#8a1a22" strokeWidth="10" /></g>)}
    {rc(236, 0, 14, 1920, "#ffd45a", 0, 0)}{rc(830, 0, 14, 1920, "#ffd45a", 0, 0)}
    <ellipse cx="540" cy="1420" rx="470" ry="100" fill="#ffe36a" opacity="0.22" />
    {Array.from({ length: 46 }).map((_, i) => <g key={i} transform={`translate(${random(`cx${i}`) * 1080} ${loop(f, 5 + (i % 5), i * 70, 2100) - 100}) rotate(${f * 8 + i * 30})`}>{rc(-9, -15, 18, 30, ["#ffe36a", "#ff5a9a", "#6ac8ff", "#9be08a", "#fff"][i % 5], 0, 0)}</g>)}
  </>,
  front: <>{shad(540, 1585, 150, 0.3)}{trophy(540, 1470, 1.15)}{rc(430, 1590, 220, 44, "#8a3a2a", 8)}{tx(540, 1625, 28, "THẮNG", "#ffe36a", "#3a1a10")}</>,
});

const question2: Fn = (f) => ({
  back: <>
    {Array.from({ length: 20 }).map((_, i) => { const a0 = (i / 20) * Math.PI * 2 + f * 0.015, a1 = a0 + Math.PI / 20; return <polygon key={i} points={`540,860 ${540 + 2600 * Math.cos(a0)},${860 + 2600 * Math.sin(a0)} ${540 + 2600 * Math.cos(a1)},${860 + 2600 * Math.sin(a1)}`} fill={i % 2 ? "#150000" : "#a3001c"} />; })}
    <g transform={`translate(540 330) scale(${1 + 0.06 * Math.sin(f * 0.5)})`}>{tx(0, 0, 250, "CÂU 2", "#ffe36a", "#000", -5)}</g>
    {[100, 980].map((x, i) => <g key={i}>{ci(x, 140, 60, f % 10 < 5 ? "#ff2a3a" : "#8a1018", 8)}</g>)}
  </>,
});

// =============================================================== TAP 2: cuoc goi 3 gio (chia doi man hinh)
const home_nightP: Fn = (f) => ({
  back: <>
    <G id="hnp" a="#2d2a6a" b="#1c1a48" h={960} />
    {rc(60, 90, 260, 330, "#0f1236", 18)}{ci(190, 210, 50, "#fff7c0", 0)}{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)}>{ci(100 + i * 55, 140 + (i % 2) * 120, 5, "#fff", 0)}</g>)}
    {rc(330, 470, 480, 240, "#efe8ff", 70)}
    {rc(80, 520, 230, 96, "#05050f", 12, 6)}{tx(195, 592, 66, "22:30", "#7dffb0", "#064")}
    <RGLamp />{rc(910, 360, 18, 320, "#7a5a3a", 6)}{poly("850,240 990,240 1030,370 810,370", "#ffcf70")}
  </>,
  front: <>{rc(0, 720, 1080, 260, "#7a6ad8", 50)}{[0, 1, 2, 3].map((i) => <line key={i} x1={140 + i * 270} y1="740" x2={140 + i * 270} y2="960" stroke="#5a4ab8" strokeWidth="10" />)}</>,
});
const RGLamp: React.FC = () => <><defs><radialGradient id="lg" cx="0.9" cy="0.4" r="0.5"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs><rect width="1080" height="960" fill="url(#lg)" /></>;

const office_deskP: Fn = (f) => ({
  back: <>
    <G id="odp" a="#e8eef5" b="#c9d4e2" h={960} />
    {rc(700, 60, 300, 260, "#14204a", 10)}{Array.from({ length: 14 }).map((_, i) => rc(716 + (i % 7) * 40, 80 + Math.floor(i / 7) * 100 + (i % 3) * 10, 18, 26, random(`wl${i}${Math.floor(f / 30)}`) > 0.4 ? "#ffe36a" : "#33406a", 2, 0))}
    {ci(300, 160, 72, "#fff")}<line x1="300" y1="160" x2="300" y2="110" stroke={LINE} strokeWidth="9" /><line x1="300" y1="160" x2={300 + 40 * Math.sin(f * 0.1)} y2={160 - 40 * Math.cos(f * 0.1)} stroke="#e84a4a" strokeWidth="6" />
    {rc(780, 430, 220, 170, "#222", 12)}{rc(796, 446, 188, 130, "#6ac8ff", 6, 0)}{[0, 1, 2, 3].map((i) => <line key={i} x1="810" y1={470 + i * 26} x2={810 + 120 - (i % 2) * 40} y2={470 + i * 26} stroke="#fff" strokeWidth="6" />)}
  </>,
  front: <>
    {rc(0, 700, 1080, 260, "#9a6a3a", 0)}
    {[0, 1, 2, 3, 4].map((i) => <g key={i}>{rc(50 + (i % 2) * 6, 640 - i * 22 + 80, 230, 26, "#fff", 4, 5)}</g>)}
    {[0, 1].map((i) => <g key={i}>{rc(420 + i * 90, 640, 56, 70, "#fff", 8)}{rc(430 + i * 90, 650, 36, 14, "#6b3a2a", 4, 0)}</g>)}
  </>,
});

const lobby: Fn = (f) => {
  const fl = Math.max(1, 12 - Math.floor(f / 18)), open = Math.max(0, Math.min(1, (f - 150) / 30));
  return {
    back: <>
      <G id="lby" a="#1b2a4a" b="#0e1830" />
      {[0, 1, 2].map((i) => el(180 + i * 360, 80, 120, 30, "#fff6c0", 0))}
      {rc(40, 1100, 420, 260, "#c9a46a", 16)}{tx(250, 1250, 56, "LỄ TÂN", "#fff", "#5a3a1a")}
      {rc(580, 310, 460, 820, "#6a7488", 14)}{rc(600, 330, 420, 780, "#fff3c0", 6)}{rc(610 - open * 90, 340, 200, 760, "#c8d0dc", 4, 6)}{rc(810 + open * 90, 340, 200, 760, "#c8d0dc", 4, 6)}{poly("640,360 700,360 660,1080 620,1080", "#fff", 0, 0.35)}{rc(1050, 640, 24, 120, "#333", 8, 5)}{ci(1062, 676, 7, f % 40 < 20 ? "#ff5a3a" : "#7a2a1a", 0)}{ci(1062, 724, 7, "#ffe36a", 0)}
      {rc(690, 220, 240, 90, "#111", 12)}{tx(810, 295, 70, `${fl}`, "#ff5a3a", "#300")}
      <rect y="1250" width="1080" height="670" fill="#d8d0c0" />{Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 180} y1="1250" x2={540 + (i - 3) * 380} y2="1920" stroke="#b0a890" strokeWidth="6" />)}
      {rc(930, 1180, 110, 160, "#8a5a3a", 10)}{[0, 1, 2].map((i) => el(985 + (i - 1) * 40, 1160 - (i % 2) * 40, 48, 70, "#4a9a4a"))}
    </>,
  };
};

const corridor_door: Fn = (f) => ({
  back: <>
    <G id="cdr" a="#2f3a52" b="#1b2336" />
    {poly("0,1250 1080,1250 1080,1920 0,1920", "#4a5470", 0)}{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 154} y1="1250" x2={540 + (i - 3.5) * 520} y2="1920" stroke="#3a4460" strokeWidth="6" />)}
    {rc(370, 250, 340, 960, "#6e4a30", 6)}{rc(420, 320, 240, 290, "#ffe9a0", 8)}{poly("430,1210 650,1210 820,1920 260,1920", "#ffe9a0", 0, 0.25 + 0.05 * Math.sin(f * 0.3))}
    {rc(440, 660, 200, 70, "#eee", 8)}{tx(540, 712, 40, "KẾ TOÁN", "#333", "#eee")}{rc(430, 60, 220, 90, "#1a8a4a", 12)}{tx(540, 125, 50, "LỐI RA", "#fff", "#0a4a24")}
  </>,
});

const office_night: Fn = (f) => ({
  back: <>
    <G id="ofn" a="#121a2e" b="#0a1020" />
    {rc(100, 120, 880, 520, "#0c1430", 14)}{Array.from({ length: 28 }).map((_, i) => rc(120 + (i % 14) * 60, 460 - ((i * 37) % 280), 34, 40 + ((i * 37) % 280), "#1c2a58", 0, 0))}{Array.from({ length: 36 }).map((_, i) => <g key={i} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.04 + i))}>{ci(130 + (i % 12) * 72, 200 + Math.floor(i / 12) * 110, 5, "#ffe36a", 0)}</g>)}
    <RG id="ofl" cx={540} cy={1100} r={620} c="#ffcf70" o={0.45} />
  </>,
  front: <>
    {rc(0, 1250, 1080, 300, "#8a5a30", 0)}{rc(0, 1240, 1080, 36, "#a8743a", 0)}
    {rc(400, 1130, 280, 130, "#ffb347", 22)}{rc(390, 1110, 300, 36, "#ff8a2a", 14)}{tx(540, 1218, 54, "CƠM", "#fff", "#7a3a10")}
    {[0, 1, 2].map((i) => <g key={i} opacity={Math.max(0, 0.7 - loop(f, 1, i * 30, 90) / 120)}>{ci(470 + i * 70 + Math.sin(f * 0.15 + i) * 14, 1090 - loop(f, 2.2, i * 30, 90) * 3, 24, "#fff", 0)}</g>)}
  </>,
});

// =============================================================== TAP 3: phong khach bua -> dong dinh
const paintwall: Fn = (f) => ({
  back: <>
    <G id="pwl" a="#fff4e0" b="#f2dfc0" />
    {rc(0, 160, 1080, 1090, "#cfe6d8", 0, 0)}{rc(0, 1180, 1080, 70, "#fff", 0)}
    <circle cx="540" cy="360" r="58" fill="none" stroke="#e84a4a" strokeWidth="8" strokeDasharray="16 12" transform={`rotate(${f} 540 360)`} />{ci(540, 360, 9, "#222", 0)}{tx(540, 260, 52, "đóng ở đây", "#7a6a5a", "#cfe6d8", -3)}
    <rect y="1250" width="1080" height="670" fill="#b88858" />{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 216} y1="1250" x2={540 + (i - 2.5) * 600} y2="1920" stroke="#9a6e44" strokeWidth="6" />)}
    {rc(70, 1000, 160, 20, "#a8703a", 4)}{rc(80, 1020, 16, 230, "#a8703a", 4)}{rc(204, 1020, 16, 230, "#a8703a", 4)}{rc(86, 960, 140, 40, "#3a7ac8", 8)}
  </>,
  front: <>
    {shad(900, 1470, 160, 0.28)}{rc(790, 1350, 230, 118, "#d8402a", 14)}{rc(790, 1350, 230, 34, "#e85a3a", 14)}<line x1="790" y1="1396" x2="1020" y2="1396" stroke={LINE} strokeWidth="6" />{rc(886, 1384, 28, 28, "#ffd45a", 6, 5)}
    {rc(850, 1308, 110, 52, "none", 16, 9)}
    {shad(240, 1440, 120, 0.25)}{hammer(250, 1420, 0.55, -78)}
    {[0, 1, 2].map((i) => <g key={i}>{rc(140 + i * 46, 1450 + (i % 2) * 14, 10, 34, "#9aa0ac", 2, 3)}{rc(134 + i * 46, 1446 + (i % 2) * 14, 22, 8, "#9aa0ac", 2, 3)}</g>)}
  </>,
});

const pipe_burst: Fn = (f) => ({
  back: <>
    <G id="ppb" a="#cfe0e8" b="#a8c4d0" />
    {Array.from({ length: 80 }).map((_, i) => <g key={i}>{rc((i % 8) * 135, Math.floor(i / 8) * 196, 135, 196, "#e8f4f8", 0, 5)}</g>)}
    {rc(0, 760, 1080, 110, "#9aa0ac", 0)}{rc(500, 800, 80, 16, "#555", 3, 0)}{rc(536, 770, 8, 90, "#444", 2, 0)}
    {Array.from({ length: 24 }).map((_, i) => { const p = ((f * 0.05 + i / 24) % 1), s = (i % 2 ? 1 : -1) * (0.4 + (i % 5) * 0.2); return <g key={i} opacity={1 - p * 0.6}>{ci(540 + s * 360 * p, 810 - 520 * p + 1200 * p * p, 16 - p * 6, "#5ac0ff", 0)}</g>; })}
    {el(540, 1780, Math.min(560, 40 + f * 8), 80, "#5ac0ff")}{tx(540, 300, 130, "BÙM!", "#ffe36a", "#6e1414", -6)}
  </>,
});

const blackout: Fn = (f) => ({
  back: <>
    <G id="blk3" a="#10101c" b="#06060e" />
    {poly("60,1700 300,1500 880,360 1040,900", "#fff6c0", 0, 0.16 + 0.04 * Math.sin(f * 0.6))}
  </>,
  front: <>
    <defs><radialGradient id="dkh" gradientUnits="userSpaceOnUse" cx="540" cy="900" r="620"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.93" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#dkh)" />
    {tx(540, 330, 70, "⚡ MẤT ĐIỆN ⚡", "#ffe36a", "#000")}
  </>,
});

const finalhook: Fn = (f) => ({
  back: <>
    <G id="fhk" a="#fff4e0" b="#f2dfc0" />
    {rc(0, 160, 1080, 1090, "#cfe6d8", 0, 0)}{rc(0, 1180, 1080, 70, "#fff", 0)}
    <g transform="rotate(-2 540 330)">{rc(380, 190, 320, 270, "#d9a93a", 12)}{rc(404, 214, 272, 222, "#ffe0ea", 6, 5)}{ci(480, 330, 44, "#c9946a", 5)}{ci(600, 330, 44, "#c8b4ee", 5)}{heart(540, 410, 24)}</g>
    {rc(520, 160, 40, 34, "#fff", 8, 5)}
    <rect y="1250" width="1080" height="670" fill="#8fd0e8" opacity="0.95" />
    {[0, 1, 2].map((i) => { const p = ((f * 0.03 + i / 3) % 1); return <ellipse key={i} cx="540" cy="1500" rx={80 + p * 420} ry={14 + p * 60} fill="none" stroke="#fff" strokeWidth="6" opacity={1 - p} />; })}
    <g transform={`translate(${300 + Math.sin(f * 0.05) * 30} ${1640 + Math.sin(f * 0.1) * 6})`}>{rc(-110, -50, 220, 100, "#d8402a", 16)}{rc(-40, -90, 80, 34, "none", 12, 8)}</g>
  </>,
});

// =============================================================== TAP 4: trinh tham "ngay ky niem"
const nook: Fn = (f) => ({
  back: <>
    <G id="nok" a="#fff3d0" b="#ffe0a0" />
    {rc(60, 100, 380, 460, "#bfe6ff", 16)}<line x1="250" y1="100" x2="250" y2="560" stroke={LINE} strokeWidth="8" /><line x1="60" y1="330" x2="440" y2="330" stroke={LINE} strokeWidth="8" />
    {poly(`60,100 440,100 ${760 + Math.sin(f * 0.04) * 40},1250 ${300 + Math.sin(f * 0.04) * 40},1250`, "#fff6a0", 0, 0.3)}
    {rc(20, 80, 60, 500, "#ff9a8a", 12)}{rc(420, 80, 60, 500, "#ff9a8a", 12)}
    {rc(780, 300, 220, 250, "#fff", 10)}{tx(890, 400, 40, "THÁNG", "#e84a4a", "#fff")}{tx(890, 480, 90, "12", "#6b3a2a", "#fff")}
    <rect y="1260" width="1080" height="660" fill="#c9a070" />
  </>,
  front: <>
    {rc(0, 1180, 1080, 420, "#fff", 0)}{Array.from({ length: 12 }).map((_, i) => Array.from({ length: 4 }).map((__, j) => ((i + j) % 2 ? <g key={`${i}${j}`}>{rc(i * 90, 1180 + j * 100, 90, 100, "#ff8a8a", 0, 0)}</g> : null)))}
    <line x1="0" y1="1180" x2="1080" y2="1180" stroke={LINE} strokeWidth="8" />
    {rc(120, 1100, 90, 100, "#9ad8ff", 14)}{rc(850, 1100, 90, 100, "#ffd45a", 14)}
    {[0, 1].map((i) => <g key={i} opacity={0.6}>{ci((i ? 895 : 165) + Math.sin(f * 0.2 + i) * 10, 1050 - loop(f, 1.5, i * 30, 60), 16, "#fff", 0)}</g>)}
    {rc(480, 1130, 120, 90, "#fff", 18)}{heart(540, 1100, 30)}
  </>,
});

const corkboard: Fn = (f) => {
  const pts: [number, number][] = [[200, 520], [540, 400], [880, 560], [320, 1000], [760, 1060], [540, 1500]];
  return {
    back: <>
      <rect width="1080" height="1920" fill="#b98a52" />
      {Array.from({ length: 160 }).map((_, i) => <g key={i}>{ci(random(`ck${i}`) * 1080, random(`cl${i}`) * 1920, 5 + random(`cr${i}`) * 8, "#a0743e", 0)}</g>)}
      {pts.map(([x, y], i) => <g key={i} transform={`rotate(${(i % 3 - 1) * 5} ${x} ${y})`}>{rc(x - 110, y - 130, 220, 260, "#fff", 4)}{rc(x - 90, y - 110, 180, 180, ["#ffb3c1", "#bfe6ff", "#d8f5c0", "#ffe9a0", "#e0c8ff", "#ffd0a0"][i], 2, 4)}{tx(x, y - 10, 100, "?", "#6b3a2a", "#fff")}{ci(x, y - 134, 12, "#e84a4a", 4)}</g>)}
      {pts.slice(0, -1).map(([x, y], i) => { const [x2, y2] = pts[i + 1]; const len = Math.hypot(x2 - x, y2 - y); return <line key={i} x1={x} y1={y - 134} x2={x2} y2={y2 - 134} stroke="#e8222a" strokeWidth="6" strokeDasharray={`${len}`} strokeDashoffset={Math.max(0, len - f * 24 + i * 70)} />; })}
      {[["VÁY ĐỎ", 120, 160], ["MÓN CÁ KHO", 700, 140], ["HOA?", 440, 1250]].map(([t, x, y], i) => <g key={i} transform={`rotate(${i * 7 - 6} ${x} ${y})`}>{rc(x as number, y as number, 270, 100, "#ffe36a", 4, 5)}{tx((x as number) + 135, (y as number) + 68, 42, t as string, "#6b3a2a", "#ffe36a")}</g>)}
      <g transform={`rotate(${Math.sin(f * 0.08) * 6} 540 0)`}><line x1="540" y1="0" x2="540" y2="140" stroke={LINE} strokeWidth="8" />{poly("460,140 620,140 680,260 400,260", "#3a3a4a")}{poly("420,260 660,260 960,1300 120,1300", "#fff6a0", 0, 0.12)}</g>
    </>,
  };
};

const calpages: Fn = (f) => {
  const k = f % 40, flip = k < 12 ? 1 - k / 12 : 0;
  return {
    back: <>
      <G id="cpg" a="#e8f0ff" b="#c8d8f0" />
      {rc(120, 300, 840, 1180, "#fff", 30)}{rc(120, 300, 840, 170, "#e84a4a", 30)}{tx(540, 430, 110, "THÁNG 12", "#fff", "#7a1a1a")}
      {Array.from({ length: 35 }).map((_, i) => <g key={i}>{tx(190 + (i % 7) * 116, 590 + Math.floor(i / 7) * 160, 60, `${(i % 31) + 1}`, "#6b3a2a", "#fff")}</g>)}
      {ci(190 + 4 * 116, 590 + 1 * 160 - 20, 62 + 6 * Math.sin(f * 0.3), "none", 0)}<circle cx={190 + 4 * 116} cy={590 + 160 - 20} r={64 + 6 * Math.sin(f * 0.3)} fill="none" stroke="#e8222a" strokeWidth="12" />
      {flip > 0.02 && <g transform={`translate(0 300) scale(1 ${flip})`}>{rc(120, 0, 840, 1180, "#f4f4ff", 30)}</g>}
    </>,
  };
};

const candle: Fn = (f) => ({
  back: <>
    <G id="cdl" a="#1a1020" b="#0a0610" />
    {Array.from({ length: 12 }).map((_, i) => <g key={i} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.1 + i))}>{ci(40 + i * 90, 120 + (i % 3) * 36, 12, ["#ffd27a", "#ff9aa8", "#9ad8ff"][i % 3], 0)}</g>)}
    <path d="M40 90 Q540 220 1040 90" fill="none" stroke="#5a4a3a" strokeWidth="6" />{tx(540, 340, 66, "MỪNG NGÀY CÙNG QUÊN", "#ffe36a", "#1a1020")}
    <RG id="cdr2" cx={540} cy={1180} r={560} c="#ffcf70" o={0.4} />
  </>,
  front: <>
    {rc(0, 1250, 1080, 400, "#5a3a2a", 0)}{rc(0, 1244, 1080, 22, "#7a5238", 0, 0)}
    {[490, 590].map((x, i) => <g key={i}>{rc(x - 14, 1130, 28, 130, "#fff", 6, 5)}<ellipse cx={x} cy={1100 + Math.sin(f * 0.9 + i) * 3} rx="17" ry={36 + Math.sin(f * 1.3 + i) * 6} fill="#ffb347" stroke="#ff7a00" strokeWidth="4" /></g>)}
    {noodle(170, 1300, 1.05, f)}{noodle(900, 1300, 1.05, f + 20)}
  </>,
});

// =============================================================== TAP 5: nua dem do bang (kieu diep vien)
const hall_night: Fn = (f) => ({
  back: <>
    <G id="hln" a="#0e1430" b="#05081a" />
    {rc(380, 150, 320, 440, "#1a2a60", 14)}{ci(540, 300, 70, "#fff7c0", 0)}<line x1="540" y1="150" x2="540" y2="590" stroke="#05081a" strokeWidth="10" /><line x1="380" y1="370" x2="700" y2="370" stroke="#05081a" strokeWidth="10" />
    {poly("380,590 700,590 900,1250 180,1250", "#fff7c0", 0, 0.12)}
    {[60, 760].map((x, i) => <g key={i}>{rc(x, 420, 260, 700, "#1a2244", 8)}{ci(x + 220, 790, 12, "#ffd45a", 0)}</g>)}
    {[0, 1, 2, 3].map((i) => <g key={i}>{rc(330 + i * 110, 720, 90, 110, "#2a3560", 6, 4)}{heart(375 + i * 110, 775, 20, "#3a4a8a")}</g>)}
    <rect y="1250" width="1080" height="670" fill="#161c3a" />{rc(200, 1250, 680, 670, "#2a2f60", 0, 0)}{[0, 1, 2, 3].map((i) => <line key={i} x1={200 + i * 227} y1="1250" x2={200 + i * 227} y2="1920" stroke="#3a4080" strokeWidth="6" />)}
    {tx(540, 1620, 56, "00:30", "#7dffb0", "#063")}
  </>,
});

const kitchen_dark: Fn = (f) => ({
  back: <>
    <G id="kdk" a="#0c1a2a" b="#050d18" />
    {rc(80, 120, 260, 320, "#16306a", 14)}{ci(200, 250, 50, "#fff7c0", 0)}{poly("80,440 340,440 600,1250 -40,1250", "#fff7c0", 0, 0.08)}
    {rc(380, 80, 700, 260, "#1c2a44", 6)}{[0, 1, 2].map((i) => <line key={i} x1={613 + i * 233} y1="80" x2={613 + i * 233} y2="340" stroke="#0a1220" strokeWidth="8" />)}
    {rc(800, 330, 280, 930, "#1d2c44", 12)}<line x1="800" y1="760" x2="1080" y2="760" stroke="#0a1220" strokeWidth="8" />{rc(812, 345, 4, 900, "#6ac8ff", 0, 0)}
    {rc(0, 1250, 1080, 670, "#2a3550", 0)}{rc(0, 1250, 1080, 40, "#3a4a70", 0, 0)}
    {rc(40, 1120, 200, 130, "#3a4a70", 12)}{rc(280, 1160, 120, 90, "#3a4a70", 12)}
    {rc(430, 480, 300, 100, "#000", 10, 6)}{tx(580, 555, 76, f % 48 < 40 ? "00:31" : "00:3 ", "#ff5a3a", "#300")}
  </>,
});

const fridge_glow: Fn = (f) => ({
  back: <>
    <rect width="1080" height="1920" fill="#06101e" />
    <RG id="fgl" cx={540} cy={820} r={1100} c="#dff4ff" o={0.95} />
    {rc(-30, 0, 120, 1920, "#dfe8f0", 0)}{rc(990, 0, 120, 1920, "#dfe8f0", 0)}
    <ellipse cx="540" cy="1700" rx="700" ry="160" fill="#bfeaff" opacity={0.35 + 0.05 * Math.sin(f * 0.3)} />
    {Array.from({ length: 6 }).map((_, i) => <g key={i} opacity="0.5">{ci(120 + i * 170, 1750 - loop(f, 1.2, i * 90, 300), 30 + (i % 3) * 14, "#fff", 0)}</g>)}
  </>,
});

const fridge_inside: Fn = (f) => ({
  back: <>
    <G id="fri" a="#e8f6ff" b="#bfdcf0" />
    {[560, 1000, 1440].map((y, i) => <g key={i}>{rc(0, y, 1080, 26, "#9ab8d0", 0)}</g>)}
    {rc(70, 190, 160, 360, "#fff", 18)}{rc(70, 190, 160, 60, "#6ac8ff", 18)}{tx(150, 420, 34, "SỮA", "#2a6a9a", "#fff")}
    {[0, 1, 2].map((i) => ci(400 + i * 120, 480, 56, "#7ac860", 6))}{rc(800, 440, 220, 110, "#ffe9a0", 12)}{[0, 1, 2].map((i) => ci(850 + i * 60, 495, 20, "#fff", 4))}
    <RG id="fpz" cx={540} cy={900} r={420 + 40 * Math.sin(f * 0.3)} c="#ffe36a" o={0.8} />
    {shad(540, 1010, 280, 0.3)}{el(540, 960, 260, 56, "#fff")}{el(540, 956, 206, 36, "#e8eef8", 4)}
    <g transform={`translate(0 ${Math.sin(f * 0.2) * -5})`}>{pizza(540, 840, 1.15, 0)}</g>
    <g transform={`rotate(${-8 + Math.sin(f * 0.1) * 3} 150 80)`}>{rc(50, 90, 240, 120, "#fffbe8", 6, 6)}{tx(170, 150, 40, "ĂN KIÊNG", "#e84a4a", "#fffbe8")}{tx(170, 192, 30, "!!!", "#e84a4a", "#fffbe8")}</g>
    {rc(0, 1440, 1080, 26, "#9ab8d0", 0)}{rc(120, 1100, 200, 340, "#ffd0e0", 16)}{rc(700, 1200, 260, 240, "#fff", 16)}{tx(830, 1340, 44, "RAU", "#4a9a4a", "#fff")}
  </>,
});

const floorshare: Fn = (f) => ({
  back: <>
    <G id="fls" a="#131c30" b="#0a1020" />
    {poly("-20,260 560,760 640,1560 -20,1920", "#d8f0ff", 0, 0.28 + 0.03 * Math.sin(f * 0.3))}
    {rc(-30, 150, 90, 1770, "#dfe8f0", 0)}
    <rect y="1250" width="1080" height="670" fill="#1a2440" />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1="1250" x2={540 + (i - 4.5) * 360} y2="1920" stroke="#26325a" strokeWidth="6" />)}
    {tx(700, 260, 54, "ngày mai ăn kiêng", "#5a6aa0", "#131c30", -4)}
  </>,
  front: <>
    {shad(540, 1540, 260, 0.3)}{el(540, 1490, 240, 60, "#fff")}{el(540, 1486, 190, 38, "#e8eef8", 4)}
    {pizza(450, 1470, 0.42, -8)}{pizza(630, 1472, 0.42, 10)}
    {[0, 1, 2, 3, 4].map((i) => ci(330 + i * 90, 1560 + (i % 2) * 14, 6, "#f2d3a8", 0))}
  </>,
});

// =============================================================== TAP 6: mot ngay bi hoi "co yeu em khong"
const kitchen_am: Fn = (f) => ({
  back: <>
    <G id="kam" a="#fff4d6" b="#ffe3a0" />
    {rc(560, 80, 440, 400, "#bfe6ff", 14)}{poly("560,80 1000,80 900,1250 300,1250", "#fff6a0", 0, 0.3)}
    {rc(0, 600, 1080, 360, "#f2e8c8", 0, 0)}{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 90} y1="600" x2={i * 90} y2="960" stroke="#e0d2a8" strokeWidth="5" />)}
    {rc(40, 130, 440, 230, "#8fc8a0", 10)}<rect y="1250" width="1080" height="670" fill="#e8c9a0" />
  </>,
  front: <>
    {rc(0, 1230, 1080, 300, "#c78d5a", 0)}{rc(0, 1224, 1080, 22, "#dba070", 0, 0)}
    {shad(790, 1262, 190, 0.3)}{rc(920, 1156, 190, 30, "#2a2a30", 14)}
    {el(790, 1180, 160, 44, "#2a2a30")}{el(790, 1176, 140, 34, "#3d3d46", 0)}
    <path d="M706 1170 Q690 1130 740 1128 Q790 1118 810 1140 Q850 1146 836 1178 Q800 1200 740 1196 Q706 1190 706 1170Z" fill="#fff" stroke="#c8c0b0" strokeWidth="4" />{ci(754, 1160, 20, "#ffb347", 0)}{ci(744, 1152, 7, "#ffe9a0", 0)}
    <path d="M826 1186 Q860 1170 874 1186 Q878 1204 846 1204 Q820 1200 826 1186Z" fill="#fff" stroke="#c8c0b0" strokeWidth="4" />{ci(850, 1188, 12, "#ffb347", 0)}
    {Array.from({ length: 7 }).map((_, i) => { const p = loop(f, 4, i * 60, 520); return <g key={i} opacity={Math.max(0, 0.75 - p / 700)}>{ci(760 + Math.sin(f * 0.1 + i) * 40 + i * 6, 1140 - p, 34 + p * 0.12, "#555", 0)}</g>; })}
  </>,
});

const ride: Fn = (f) => {
  const px = (sp: number, off: number, span: number) => -((f * sp + off) % span);
  return {
    back: <>
      <G id="rid" a="#8fd3ff" b="#e6f6ff" />
      {ci(880, 250, 130, "#fff6c0", 0)}{ci(880, 250, 92, "#ffe97a", 0)}
      {[0, 1, 2].map((i) => { const x = ((f * 1.1 + i * 520) % 1500) - 200; const y = 220 + i * 150; return <g key={i} opacity="0.95">{el(1080 - x, y, 120, 44, "#fff", 0)}{el(1080 - x - 70, y + 14, 80, 36, "#fff", 0)}{el(1080 - x + 70, y + 16, 90, 38, "#fff", 0)}</g>; })}
      {[0, 1].map((k) => <g key={k} transform={`translate(${px(2, k * 1080, 1080) + k * 0} 0)`}>
        {[[40, 340, 120], [180, 260, 90], [300, 400, 130], [460, 300, 100], [590, 460, 140], [760, 330, 110], [890, 420, 120], [1010, 290, 90]].map(([x, h, w], i) => <g key={i}>{rc(x as number, 1030 - (h as number), w as number, h as number, i % 2 ? "#9ab2d8" : "#8aa4cc", 0, 0)}{Array.from({ length: 6 }).map((_, wi) => rc((x as number) + 14 + (wi % 2) * 40, 1030 - (h as number) + 30 + Math.floor(wi / 2) * 60, 22, 30, wi % 3 ? "#d8ecff" : "#ffe9a0", 3, 0))}</g>)}
      </g>)}
      {[0, 1].map((k) => <g key={k} transform={`translate(${px(5, k * 1080, 1080) + k * 1080} 0)`}>{poly("0,1040 240,780 480,1040", "#8fd19a", 0)}{poly("400,1040 700,740 1000,1040", "#7cc488", 0)}{poly("900,1040 1100,860 1300,1040", "#8fd19a", 0)}</g>)}
      {rc(0, 1030, 1080, 70, "#d9d0bf", 0, 0)}<line x1="0" y1="1098" x2="1080" y2="1098" stroke={LINE} strokeWidth="8" />
      <rect y="1100" width="1080" height="820" fill="#4d4d5a" />
      <line x1="0" y1="1130" x2="1080" y2="1130" stroke="#fff" strokeWidth="10" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}>{rc(((i * 360 - f * 34) % 1800 + 1800) % 1800 - 360, 1430, 210, 24, "#fff", 8, 0)}</g>)}
      {[0, 1, 2].map((i) => { const x = ((i * 520 - f * 14) % 1560 + 1560) % 1560 - 240; return <g key={i}>{rc(x, 760, 20, 330, "#5a5a66", 4, 0)}{rc(x - 4, 748, 110, 18, "#5a5a66", 6, 0)}{rc(x + 80, 760, 50, 22, "#fff3a0", 8, 0)}{poly(`${x + 80},782 ${x + 130},782 ${x + 190},1040 ${x + 20},1040`, "#fff3a0", 0, 0.12)}</g>; })}
      {[0, 1, 2].map((i) => { const x = ((i * 520 + 260 - f * 14) % 1560 + 1560) % 1560 - 240; return <g key={i}>{rc(x, 900, 26, 150, "#7a5a3a", 6, 0)}{ci(x + 13, 860, 84, "#3f9a4c", 0)}{ci(x - 30, 900, 58, "#4aab58", 0)}{ci(x + 58, 902, 58, "#4aab58", 0)}{ci(x - 6, 826, 26, "#7ccf86", 0)}</g>; })}
      <g transform={`translate(${1400 - f * 21} 0)`}>
        {shad(350, 1196, 380)}
        {rc(250, 770, 480, 340, "#f4f4f8", 14)}{rc(250, 920, 480, 56, "#e8a020", 0, 0)}{tx(490, 890, 62, "RAU CỦ SẠCH", "#2a7a2a", "#f4f4f8")}
        {[0, 1, 2].map((i) => <line key={i} x1={320 + i * 150} y1="780" x2={320 + i * 150} y2="1100" stroke="#d6d6de" strokeWidth="6" />)}
        <path d="M0 1130 L0 980 Q0 940 40 934 L120 800 Q136 772 168 772 L250 772 L250 1130Z" fill="#e8483a" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
        <polygon points="46,940 128,812 220,812 220,940" fill="#bfe6ff" stroke={LINE} strokeWidth="6" />{poly("60,930 118,846 140,846 96,930", "#fff", 0, 0.55)}
        {rc(-14, 1086, 76, 44, "#3a3a44", 8)}{ci(22, 1030, 20, "#fff6a0", 5)}{rc(14, 976, 60, 40, "#c93a2e", 6, 5)}
        {rc(0, 1110, 730, 28, "#2d2d36", 4, 0)}{rc(218, 640, 20, 150, "#6a6a74", 6, 5)}
        {[0, 1, 2].map((k) => { const p = loop(f, 2, k * 30, 90); return <g key={k} opacity={Math.max(0, 0.7 - p / 130)}>{ci(228 + Math.sin(f * 0.1 + k) * 12, 640 - p * 1.4, 22 + p * 0.3, "#444", 0)}</g>; })}
        {wheel(110, 1146, 58, f, 0.3)}{wheel(430, 1146, 58, f, 0.3)}{wheel(590, 1146, 58, f, 0.3)}
      </g>
      {[0, 1, 2, 3].map((i) => <g key={i} opacity="0.5">{rc(((i * 330 - f * 60) % 1320 + 1320) % 1320 - 240, 1220 + i * 90, 200, 6, "#fff", 3, 0)}</g>)}
    </>,
    front: <>
      {shad(560, 1704, 520, 0.3)}
      {poly("960,1262 1400,1130 1400,1400 960,1290", "#fff6a0", 0, 0.22)}
      <path d="M126 1586 A134 134 0 0 1 394 1586" fill="none" stroke="#b3222a" strokeWidth="22" strokeLinecap="round" />
      <path d="M736 1586 A134 134 0 0 1 1004 1586" fill="none" stroke="#b3222a" strokeWidth="22" strokeLinecap="round" />
      {wheel(260, 1590, 108, f, 0.55)}{wheel(870, 1590, 108, f, 0.55)}
      {rc(70, 1556, 170, 28, "#9aa0ac", 12)}
      <path d="M168 1520 Q160 1250 330 1196 L620 1196 Q692 1204 702 1284 L692 1480Z" fill="#d8402a" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
      {rc(190, 1330, 490, 26, "#fff", 12, 0)}{rc(164, 1328, 22, 44, "#ff2a3a", 6, 5)}{rc(110, 1388, 70, 34, "#fff", 6, 4)}{tx(145, 1414, 22, "59-X1", "#333", "#fff")}
      <path d="M200 1260 Q250 1218 330 1214" fill="none" stroke="#fff" strokeWidth="9" opacity="0.4" strokeLinecap="round" />
      {rc(296, 1148, 340, 60, "#2a2a33", 28)}{rc(310, 1156, 300, 14, "#4a4a56", 7, 0)}
      {rc(560, 1424, 270, 40, "#b3222a", 16)}
      <path d="M756 1500 L788 1210 Q800 1156 850 1166 L912 1190 Q944 1270 930 1500Z" fill="#d8402a" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
      <path d="M800 1250 L822 1190" stroke="#fff" strokeWidth="9" opacity="0.4" strokeLinecap="round" />
      {rc(806, 1036, 24, 170, "#333", 8)}{rc(756, 1020, 150, 28, "#333", 14)}{ci(910, 1034, 16, "#555", 5)}
      <line x1="776" y1="1022" x2="742" y2="962" stroke="#333" strokeWidth="8" strokeLinecap="round" />{el(728, 946, 28, 18, "#cfe6ff")}
      {ci(930, 1268, 36, "#fff6a0", 6)}{ci(930, 1268, 16, "#fff", 0)}
      {[0, 1, 2].map((i) => <g key={i} opacity="0.5">{rc(((i * 420 - f * 70) % 1260 + 1260) % 1260 - 200, 1760 + i * 40, 260, 6, "#fff", 3, 0)}</g>)}
    </>,
  };
};

const bath: Fn = (f) => ({
  back: <>
    <G id="bth" a="#d8f4f2" b="#b8e6e4" />
    {Array.from({ length: 12 }).map((_, i) => <line key={`a${i}`} x1={i * 90} y1="0" x2={i * 90} y2="1920" stroke="#a8d8d4" strokeWidth="5" />)}{Array.from({ length: 22 }).map((_, i) => <line key={`b${i}`} x1="0" y1={i * 90} x2="1080" y2={i * 90} stroke="#a8d8d4" strokeWidth="5" />)}
    {rc(160, 160, 760, 860, "#e8faff", 40)}{rc(180, 180, 720, 820, "#f4ffff", 30, 0)}{poly("240,220 330,220 220,640 160,640", "#fff", 0, 0.7)}
    {rc(940, 400, 110, 360, "#ffb3c1", 12)}{[0, 1, 2].map((i) => <line key={i} x1="950" y1={440 + i * 100} x2="1040" y2={440 + i * 100} stroke="#e88a9a" strokeWidth="6" />)}
  </>,
  front: <>
    {rc(60, 1430, 960, 360, "#fff", 80)}{rc(60, 1400, 960, 70, "#e8f4f4", 36)}{rc(480, 1340, 40, 90, "#c0c4d0", 8)}{rc(440, 1330, 130, 24, "#c0c4d0", 12)}
    {rc(140, 1330, 100, 80, "#ffe36a", 26)}{ci(250, 1340, 14, "#e84a4a", 0)}
    <g transform={`rotate(-12 540 940)`}>{rc(560, 925, 330, 30, "#6ac8ff", 14)}{rc(870, 920, 60, 40, "#fff", 10)}</g>
    {[0, 1, 2, 3].map((i) => ci(480 + i * 28 + Math.sin(f * 0.4 + i) * 4, 960 + (i % 2) * 18, 24 - i * 2, "#fff", 4))}
  </>,
});

const bed3am: Fn = (f) => ({
  back: <>
    <G id="b3a" a="#0a0d24" b="#05061a" />
    {rc(700, 160, 300, 420, "#111a44", 16)}{ci(850, 300, 60, "#fff7c0", 0)}{rc(70, 300, 280, 120, "#000", 14, 6)}{tx(210, 395, 92, "3:00", f % 40 < 34 ? "#7dffb0" : "#2a8a5a", "#063")}
    {rc(40, 740, 1000, 220, "#4a3a6a", 44)}{rc(100, 880, 330, 130, "#ccd0f0", 60)}{rc(640, 880, 330, 130, "#ccd0f0", 60)}
  </>,
  front: <>
    {rc(0, 1150, 1080, 420, "#3a3f8c", 70)}{[0, 1, 2, 3].map((i) => <line key={i} x1={160 + i * 250} y1="1170" x2={160 + i * 250} y2="1550" stroke="#262a68" strokeWidth="10" />)}
    {[0, 1, 2].map((i) => { const p = loop(f, 1.3, i * 40, 120); return <g key={i} opacity={Math.min(1, p / 20) * (1 - p / 120)}>{tx(930 + i * 30, 1050 - p * 3, 80 - i * 14, "Z", "#fff", "#1a1e50")}</g>; })}
  </>,
});

const tvcorner: Fn = (f) => ({
  back: <>
    <G id="tvc" a="#2a1f3a" b="#18102a" />
    {rc(240, 120, 600, 420, "#111", 26)}{rc(264, 144, 552, 372, `hsl(${330 + Math.sin(f * 0.05) * 20} 70% ${55 + 8 * Math.sin(f * 0.2)}%)`, 10, 0)}
    {heart(540, 320, 90 + 8 * Math.sin(f * 0.3), "#fff")}{ci(400, 410, 34, "#f6d8c0", 0)}{ci(680, 410, 34, "#f6d8c0", 0)}{tx(540, 500, 38, "TẬP 99", "#fff", "#7a1a4a")}
    <rect width="1080" height="1920" fill="#ff7ac0" opacity={0.05 + 0.03 * Math.sin(f * 0.3)} />
    {rc(60, 620, 110, 640, "#5a4a3a", 8)}{poly("20,620 210,620 170,480 60,480", "#ffcf70")}
  </>,
  front: <>
    {rc(0, 1280, 1080, 400, "#6a4a3a", 0)}{rc(0, 1274, 1080, 22, "#8a6248", 0, 0)}
    {popcorn(210, 1290, 0.95, "#ff8a8a")}{popcorn(540, 1300, 0.95, "#ffe36a")}{popcorn(870, 1290, 0.95, "#9ad8ff")}
  </>,
});

export const SETS: Record<string, Fn> = {
  gameshow, quizclose, audience, confetti, question2,
  home_nightP, office_deskP, lobby, corridor_door, office_night,
  paintwall, pipe_burst, blackout, finalhook,
  nook, corkboard, calpages, candle,
  hall_night, kitchen_dark, fridge_glow, fridge_inside, floorshare,
  kitchen_am, ride, bath, bed3am, tvcorner,
};
