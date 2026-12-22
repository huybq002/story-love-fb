import React from "react";
import { random } from "remotion";
import { G, RG, rc, ci, el, tx, heart, poly, LINE } from "./Sets";
import type { SetOut } from "./Sets";
import { Char } from "./CharOtter";

/** Boi canh + dao cu cho loat tap 18-21 ban 5. Bo cuc: chu hook 275-470, mat nhan vat ~700-1040, mat ban 1230, phu de 1470. */
type Fn = (f: number) => SetOut;
const ln = (d: string, c = LINE, w = 8) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const ease = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const floorF = (y: number, a: string, b: string) => <>{rc(0, y, 1080, 1920 - y, a, 0, 0)}{rc(0, y - 8, 1080, 24, b, 0, 6)}</>;
const bottle = (x: number, y: number, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {rc(-16, -112, 32, 34, "#c0392b", 6, 6)}<path d="M-18 -78 H18 V-52 Q46 -40 46 -6 V92 H-46 V-6 Q-46 -40 -18 -52Z" fill="#a8541a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{rc(-46, 4, 92, 56, "#ffe9b0", 0, 5)}{tx(0, 42, 26, "MẮM", "#a01818", "#fff")}
</g>;
const cup = (x: number, y: number, f: number) => <g transform={`translate(${x} ${y})`}>
  <path d="M52 -30 q58 0 48 44 q-10 34 -56 26" fill="none" stroke={LINE} strokeWidth={26} /><path d="M52 -30 q58 0 48 44 q-10 34 -56 26" fill="none" stroke="#fff" strokeWidth={11} />
  <path d="M-62 -52 H62 L48 62 H-48Z" fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><ellipse cx={0} cy={-52} rx={62} ry={15} fill="#b8743a" stroke={LINE} strokeWidth={7} />
  {[0, 1, 2].map((i) => <path key={i} d={`M${-28 + i * 28} ${-84 - ((f * 1.2 + i * 18) % 46)} q-12 -18 0 -36 q12 -18 0 -36`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />)}
</g>;

// ================= TAP 18
const COLS = ["#ff6a8a", "#6ad0ff", "#ffd45e", "#8ae07a", "#c9a0ff", "#ff9a5a"];
const shelf = (y: number, seed: number, from = 0) => <g>{Array.from({ length: 9 }).map((_, i) => i < from ? null : rc(12 + i * 120, y + 34 + ((i + seed) % 3) * 16, 96, 130 - ((i + seed) % 3) * 16, COLS[(i + seed) % 6], 12, 6))}{rc(-10, y + 162, 1100, 26, "#a8845a", 0, 7)}</g>;
const sieuThi: Fn = (f) => ({
  back: <>
    <G id="st18" a="#eef7ff" b="#d4e6f4" />
    {poly("60,120 1020,120 990,235 90,235", "#e83a3a", 8)}{tx(540, 205, 78, "GIẢM GIÁ HẾT", "#fff", "#7a1010")}
    {shelf(330, 1, 3)}{shelf(560, 0, 3)}{shelf(790, 4)}{shelf(1000, 2)}
    {rc(-10, 492, 400, 26, "#a8845a", 0, 7)}{bottle(110, 392, 1)}{bottle(230, 392, 1)}
    {rc(40, 530, 260, 84, "#ffe36a", 12, 7)}{tx(170, 592, 54, "20.000Đ", "#c01818", "#fff")}
    {[0, 1, 2, 3].map((i) => ci(140 + i * 270, 262 + Math.sin(f * 0.1 + i) * 5, 12, "#ffd45e", 5))}
  </>,
  front: <>{floorF(1330, "#e6d6b6", "#f4e8cc")}</>,
});
const quayTinh: Fn = () => ({
  back: <>
    <G id="qt18" a="#fff1dc" b="#ffd9b8" />
    {rc(340, 90, 400, 130, "#2a7a5a", 18)}{tx(540, 180, 70, "QUẦY 1", "#fff", "#103a2a")}
    {shelf(330, 3)}{shelf(540, 5)}
  </>,
  front: <>{floorF(1230, "#5a6474", "#8a96a8")}{rc(60, 1300, 960, 60, "#3a4252", 14)}{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={110 + i * 80} y1={1306} x2={90 + i * 80} y2={1354} stroke="#5a6474" strokeWidth={8} />)}</>,
});
const bepChieu: Fn = (f) => ({
  back: <>
    <G id="bc18" a="#ffe2c4" b="#ffc49a" />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} x2={1080} y1={700 + i * 80} y2={700 + i * 80} stroke="#fff" strokeWidth={5} opacity={0.35} />)}
    {rc(60, 300, 330, 300, "#7a6ab8", 16)}{ci(290, 390, 40, "#fff3c0", 0)}{ln("M225 300 V600 M60 450 H390", LINE, 9)}{rc(40, 596, 370, 26, "#d9a066", 8)}
    {rc(560, 300, 460, 26, "#d9a066", 8)}{[0, 1, 2, 3].map((i) => rc(590 + i * 108, 220 + (i % 2) * 14, 78, 80 - (i % 2) * 14, COLS[i], 10, 6))}
    {[0, 1, 2].map((i) => <g key={i} transform={`rotate(${Math.sin(f * 0.05 + i) * 4} ${650 + i * 140} 380)`}>{ln(`M${650 + i * 140} 380 V460`, "#555", 9)}{ci(650 + i * 140, 500, 42, ["#8a8a9a", "#c0703a", "#8a8a9a"][i], 7)}</g>)}
  </>,
  front: <>{floorF(1230, "#c9824e", "#f0bf88")}</>,
});
/** Mon hang: moi muc them mot nhom; dau "!" = nhom cuoi dang roi vao xe. */
const item = (k: number, x: number, y: number) => {
  const c = COLS[k % 6];
  switch (k % 7) {
    case 0: return <g key={k} transform={`translate(${x} ${y})`}>{rc(-58, -50, 116, 100, c, 16, 7)}{tx(0, 16, 40, "SNACK", "#fff", "#7a1a3a")}</g>;
    case 1: return <g key={k} transform={`translate(${x} ${y}) rotate(-12)`}>{el(0, 0, 74, 28, "#6ab0e0", 7)}{ln("M-20 -20 Q10 -50 34 -14", "#2a5a8a", 13)}</g>;
    case 2: return <g key={k} transform={`translate(${x} ${y})`}>{ci(0, 0, 54, "#fff", 7)}{ci(0, 0, 19, "#d8c8b0", 6)}</g>;
    case 3: return <g key={k} transform={`translate(${x} ${y}) rotate(8)`}><path d="M-34 -48 L-80 -20 L-60 18 L-42 6 V56 H42 V6 L60 18 L80 -20 L34 -48 Q0 -22 -34 -48Z" fill="#8ae07a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>;
    case 4: return <g key={k} transform={`translate(${x} ${y})`}>{rc(-46, -64, 92, 128, "#c9a0ff", 12, 7)}{ci(0, 0, 24, "#fff", 5)}</g>;
    case 5: return <g key={k} transform={`translate(${x} ${y}) rotate(-6)`}>{rc(-76, -34, 152, 68, "#ff9a5a", 12, 7)}{tx(0, 14, 36, "BÁNH", "#fff", "#7a3a10")}</g>;
    default: return <g key={k} transform={`translate(${x} ${y})`}>{rc(-32, -70, 64, 134, "#6ad0ff", 22, 7)}{rc(-18, -92, 36, 26, "#fff", 6, 6)}</g>;
  }
};
const CART: number[][][] = [[[1, 430, 1130]], [[0, 560, 1120], [2, 670, 1130], [4, 350, 1110], [5, 480, 1060]], [[3, 620, 1040], [6, 730, 1080], [7, 400, 1010], [9, 530, 985]]];
const cart = (f: number, lf: number, a: string) => {
  const n = parseInt(a), drop = a.includes("!");
  const sh = drop && lf > 7 && lf < 16 ? Math.sin(lf * 2) * 7 : 0;
  return <g transform={`translate(${sh} 0)`}>
    {ln("M250 1090 L190 1040 H120", "#6a7484", 20)}
    {CART.slice(0, n).map((grp, gi) => grp.map(([k, x, y], i) => { const p = drop && gi === n - 1 ? ease((lf - i * 4) / 9) : 1; return <g key={`${gi}${i}`} transform={`translate(${(1 - p) * 240} ${(1 - p) * -420})`} opacity={p > 0 ? 1 : 0}>{item(k, x, y)}</g>; }))}
    <path d="M240 1090 H840 L790 1340 H300Z" fill="#dbe4ee" opacity={0.78} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={340 + i * 100} y1={1096} x2={365 + i * 88} y2={1334} stroke="#8a96a6" strokeWidth={7} />)}<line x1={262} x2={820} y1={1200} y2={1200} stroke="#8a96a6" strokeWidth={7} />
    {ci(360, 1386, 38, "#444", 8)}{ci(730, 1386, 38, "#444", 8)}{ci(360, 1386, 12, "#ccc", 0)}{ci(730, 1386, 12, "#ccc", 0)}
  </g>;
};
const PILE: number[][] = [[0, 470, 1175], [5, 610, 1190], [4, 560, 1080], [1, 470, 1090], [2, 620, 1040], [3, 480, 1010], [6, 565, 930], [7, 480, 920], [5, 560, 840], [2, 500, 780], [0, 570, 730], [1, 530, 660]];
const bowG = (x: number, y: number, k: number) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0 L-78 -54 Q-100 -4 -78 44Z M0 0 L78 -54 Q100 -4 78 44Z" fill="#ff5a6a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{ci(0, 0, 20, "#fff", 7)}</g>;
const pile = (f: number, lf: number, a: string) => <g transform={`rotate(${Math.sin(f * 0.09) * 1.2} 540 1230)`}>
  {PILE.map(([k, x, y], i) => <g key={i}>{item(k, x, y)}</g>)}
  {a === "bow" && bowG(540, 1290 - ease(lf / 10) * 0 - (1 - ease(lf / 12)) * 200, 1.1)}
</g>;
const pot = (f: number, lf: number, a: string) => { const o = a === "open" ? ease(lf / 10) : 0; return <g>
  {o > 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${490 + i * 50} ${1080 - ((f * 1.6 + i * 24) % 70)} q-14 -22 0 -44 q14 -22 0 -44`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} />)}
  <path d="M390 1150 H690 V1260 Q690 1310 640 1310 H440 Q390 1310 390 1260Z" fill="#c0504a" stroke={LINE} strokeWidth={9} />{rc(340, 1170, 56, 34, "#8a3a34", 12)}{rc(684, 1170, 56, 34, "#8a3a34", 12)}
  <g transform={`translate(${o * -130} ${o * -70}) rotate(${o * -24} 540 1140)`}><path d="M380 1150 Q540 1070 700 1150Z" fill="#d8706a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{ci(540, 1096, 18, "#5a2a24", 7)}</g>
</g>; };

// ================= TAP 19
const phongToi: Fn = (f) => ({
  back: <>
    <G id="pt19" a="#1c1636" b="#3a2a52" />
    {rc(80, 330, 230, 290, "#2a2148", 10)}{rc(110, 360, 170, 230, "#3a2f60", 6, 5)}{rc(800, 330, 200, 240, "#2a2148", 10)}{ln("M820 420 H980 M820 490 H980", "#4a3f70", 8)}
    <polygon points="450,250 630,250 1010,1250 70,1250" fill="#ffe9a0" opacity={0.22 + 0.02 * Math.sin(f * 0.6)} />
    {ln("M540 0 V190", "#111", 12)}<path d="M440 260 Q450 180 540 176 Q630 180 640 260Z" fill="#e8b83a" stroke={LINE} strokeWidth={9} />{el(540, 262, 78, 18, "#fffbe0", 6)}
  </>,
  front: <>{floorF(1230, "#5a3a4a", "#8a5a6a")}<ellipse cx={540} cy={1330} rx={470} ry={90} fill="#ffe9a0" opacity={0.14} /></>,
});
const phongAm: Fn = (f) => ({
  back: <>
    <G id="pa19" a="#ffdcae" b="#ffb98a" /><RG id="ga19" cx={910} cy={420} r={620} c="#fff3b0" o={0.75} />
    {rc(70, 300, 300, 310, "#2a2f6a", 14)}{ci(280, 390, 38, "#fff3c0", 0)}{[[120, 360], [170, 480], [310, 520]].map(([x, y], i) => ci(x, y, 5, "#fff", 0))}{ln("M220 300 V610 M70 455 H370", LINE, 9)}
    {rc(420, 330, 210, 170, "#fff", 10)}{heart(525, 420, 44, "#ff8aa8")}
    {rc(902, 470, 18, 700, "#8a5a3a", 6, 6)}<path d="M810 480 L850 310 H970 L1010 480Z" fill="#ffd45e" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  </>,
  front: <>{floorF(1230, "#b8703a", "#e8a86a")}</>,
});
const machine = (f: number, lf: number, a: string) => {
  const on = a.startsWith("on") || a === "smoke", off = a.startsWith("on") ? parseInt(a.slice(2) || "0") : 0, t = lf - off, live = on && t >= 0;
  const j = live && (a === "smoke" || t < 16) ? Math.sin(f * 3.1) * 12 : 0, jy = a === "smoke" ? -Math.abs(Math.sin(f * 0.5)) * 55 : 0;
  const bulb = live && (a === "smoke" ? f % 6 < 4 : true) ? "#ff3a3a" : a === "ok" ? "#5ae07a" : "#6a2a34";
  return <g transform={`translate(${j} ${jy})`}>
    {live && <circle cx={540} cy={1052} r={120 + Math.sin(f) * 10} fill="#ff3a3a" opacity={0.28} />}
    {rc(400, 1110, 280, 180, "#9ab0c4", 22, 9)}{rc(424, 1134, 140, 84, "#10241c", 10, 7)}
    <polyline fill="none" stroke={live ? "#ff6a6a" : "#5aff8a"} strokeWidth={6} points={Array.from({ length: 12 }).map((_, i) => `${434 + i * 11},${1176 + Math.sin(f * 0.6 + i * 1.7) * (live ? 28 : 6)}`).join(" ")} />
    {ci(622, 1168, 27, "#fff", 7)}<line x1={622} y1={1168} x2={622 + Math.cos(live ? -0.4 : -2.4) * 20} y2={1168 + Math.sin(live ? -0.4 : -2.4) * 20} stroke="#c01818" strokeWidth={6} strokeLinecap="round" />
    {rc(424, 1234, 232, 40, "#ffe36a", 8, 6)}{tx(540, 1265, 27, "MÁY NÓI THẬT", "#7a3a10", "#fff")}
    {rc(504, 1090, 72, 24, "#5a6a7a", 6, 6)}<path d="M506 1092 V1052 Q506 1016 540 1016 Q574 1016 574 1052 V1092Z" fill={bulb} stroke={LINE} strokeWidth={8} />
    {a === "smoke" && [0, 1, 2, 3].map((i) => { const k = (f * 3 + i * 40) % 160; return <circle key={i} cx={430 + i * 72 + Math.sin(f * 0.1 + i) * 14} cy={1100 - k} r={18 + k * 0.22} fill="#c8c0cc" opacity={0.6 * (1 - k / 160)} />; })}
    {live && (a === "smoke" || t < 18) && tx(540, a === "smoke" ? 592 - jy : 985 - Math.min(20, t * 3), a === "smoke" ? 110 : 130, a === "smoke" ? "TÈ TÈ TÈ!" : "TÈ!", "#ffe36a", "#b01818", -5 + Math.sin(f) * 3)}
  </g>;
};

// ================= TAP 20
const phongMua: Fn = (f) => ({
  back: <>
    <G id="pm20" a="#dfe6ee" b="#f0d8c4" /><RG id="gm20" cx={880} cy={560} r={520} c="#ffe2a0" o={0.7} />
    {rc(90, 270, 470, 350, "#7a96b0", 16)}{Array.from({ length: 16 }).map((_, i) => { const y = (f * 9 + i * 71) % 330; return <line key={i} x1={112 + i * 27} y1={280 + y} x2={106 + i * 27} y2={Math.min(612, 316 + y)} stroke="#d8ecff" strokeWidth={5} opacity={0.75} strokeLinecap="round" />; })}
    {ln("M325 270 V620 M90 445 H560", LINE, 9)}<path d="M80 255 q50 180 -14 380 M570 255 q-50 180 14 380" fill="none" stroke="#e8a0a8" strokeWidth={42} strokeLinecap="round" />
    {rc(700, 330, 280, 220, "#fff", 12)}{rc(722, 352, 236, 176, "#ffd9e4", 6, 5)}{heart(840, 440, 46, "#ff8aa8")}
    {rc(30, 900, 1020, 380, "#c8787a", 60)}{rc(80, 960, 440, 320, "#d88c8c", 40)}{rc(560, 960, 440, 320, "#d88c8c", 40)}
  </>,
  front: <>{floorF(1250, "#d8a878", "#eac79c")}<ellipse cx={540} cy={1420} rx={620} ry={150} fill="#f4e4d0" stroke={LINE} strokeWidth={7} /></>,
});
const mini = (x: number, y: number, k: number, blur = false) => <g transform={`translate(${x} ${y})`}>{rc(-62, -52, 124, 104, "#fff", 4, 5)}{rc(-52, -42, 104, 70, ["#8ad0f0", "#ffd0a0", "#c8b8e8", "#b8e0a8"][k % 4], 2, 0)}{ci(blur ? -14 : 0, 0, 24, "#c8b4ee", 4)}<path d="M-14 -24 L0 -18 L14 -24 V-10 L0 -16 L-14 -10Z" fill="#ffd45e" />{!blur && <>{ci(-8, 2, 4, LINE, 0)}{ci(9, 2, 4, LINE, 0)}</>}</g>;
const album = (f: number, lf: number, a: string) => { const p = a === "flip" ? ease(lf / 14) : 1; return <g>
  <path d="M170 1190 Q360 1140 540 1190 Q720 1140 910 1190 V1400 Q720 1350 540 1400 Q360 1350 170 1400Z" fill="#8a4a5a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  <path d="M190 1180 Q365 1132 540 1180 V1382 Q365 1334 190 1382Z M890 1180 Q715 1132 540 1180 V1382 Q715 1334 890 1382Z" fill="#fff8ea" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
  {mini(300, 1258, 0)}{mini(446, 1262, 1)}{mini(634, 1262, 2)}{mini(780, 1258, 3)}
  {p < 1 && <path d={`M540 1180 Q${540 + 175 * Math.cos(p * Math.PI)} ${1132 - Math.sin(p * Math.PI) * 120} ${540 + 350 * Math.cos(p * Math.PI)} ${1180 - Math.sin(p * Math.PI) * 60} V${1382 - Math.sin(p * Math.PI) * 60} Q${540 + 175 * Math.cos(p * Math.PI)} ${1334 - Math.sin(p * Math.PI) * 120} 540 1382Z`} fill="#fff2d8" stroke={LINE} strokeWidth={7} />}
</g>; };
const photo = (id: string, kids: (f: number) => React.ReactNode, cap: string, rot = -2): Fn => (f) => ({
  back: <>
    <G id={`ph${id}`} a="#c98a5a" b="#a8683e" />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} x2={1080} y1={150 + i * 330} y2={170 + i * 330} stroke="#8a5230" strokeWidth={6} opacity={0.5} />)}
    <g transform={`rotate(${rot} 540 860)`}>
      <rect x={118} y={318} width={860} height={1020} fill="#000" opacity={0.2} />{rc(100, 300, 860, 1020, "#fffdf6", 10, 9)}
      <clipPath id={`pc${id}`}><rect x={150} y={350} width={760} height={790} /></clipPath><g clipPath={`url(#pc${id})`}>{kids(f)}</g><rect x={150} y={350} width={760} height={790} fill="none" stroke={LINE} strokeWidth={7} />
      {tx(530, 1250, 62, cap, "#8a4a5a", "#fffdf6")}
    </g>
  </>,
});
const anhBien = photo("b", (f) => <>{rc(100, 300, 860, 480, "#9ae0ff", 0, 0)}{ci(780, 470, 70, "#ffe36a", 0)}{rc(100, 760, 860, 160, "#3aa8d8", 0, 0)}{rc(100, 900, 860, 300, "#ffe2a0", 0, 0)}{ln(`M150 820 q40 -24 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`, "#fff", 9)}<Char who="w" cos="dress" x={530} y={760} sc={1.15} eyes="happy" brow="up" mouth={0.6} /></>, "Đi biển nè!");
const anhKem = photo("k", () => <>{rc(100, 300, 860, 900, "#ffd0dc", 0, 0)}{[0, 1, 2, 3, 4].map((i) => ci(210 + i * 160, 440 + (i % 2) * 70, 30, "#fff", 0))}<Char who="w" cos="home" x={530} y={770} sc={1.3} eyes="wide" brow="up" mouth={0} puff={0.9} />{poly("650,1010 740,1010 695,1150", "#e0a45a", 7)}{ci(695, 985, 54, "#ff9ac0", 7)}{el(560, 880, 34, 15, "#ff9ac0", 0)}</>, "Kem dính mũi", 3);
const anhNgu = photo("n", () => <>{rc(100, 300, 860, 900, "#8a86c8", 0, 0)}{el(530, 860, 420, 230, "#fff", 8)}<g transform="rotate(16 530 760)"><Char who="w" cos="pj" x={530} y={770} sc={1.25} pose={{ lid: 1, wide: 0, happy: 0, cry: 0, angry: 0, worry: 0, up: 0, lookX: 0, lookY: 0 }} mouth={0.75} /></g><path d="M590 915 q34 60 6 110 q-30 -40 -6 -110" fill="#bfe8ff" stroke="#6ab0d8" strokeWidth={5} />{tx(800, 520, 90, "Z z", "#fff", "#4a46a0", 12)}</>, "Đẹp nhất năm", -3);
const anhNgonTay = photo("t", () => <>{rc(100, 300, 860, 900, "#b8e4a8", 0, 0)}{ci(300, 480, 90, "#6ab85a", 0)}{ci(860, 500, 120, "#6ab85a", 0)}<Char who="w" cos="home" x={660} y={770} sc={1.15} eyes="happy" brow="up" mouth={0.4} />
  <g transform="rotate(24 260 800)" style={{ filter: "blur(4px)" }}><rect x={120} y={430} width={300} height={900} rx={150} fill="#c9946a" stroke="#6b3a2a" strokeWidth={9} /><path d="M190 600 Q190 480 270 480 Q350 480 350 600 Q270 630 190 600Z" fill="#f6e4cf" stroke="#a87a55" strokeWidth={6} /></g></>, "Có chồng rồi đó", 2);
const nhoe = <>{rc(100, 300, 860, 900, "#e8c8b0", 0, 0)}{rc(130, 860, 800, 340, "#c8787a", 50, 0)}
  <g style={{ filter: "blur(5px)" }}><Char who="h" cos="home" x={330} y={740} sc={0.98} eyes="wide" brow="worry" mouth={0.9} /><g opacity={0.35} transform="translate(60 -16)"><Char who="w" cos="home" x={701} y={720} sc={0.95} rot={-72} eyes="wide" brow="worry" mouth={0.8} /></g><Char who="w" cos="home" x={700} y={730} sc={0.95} rot={-72} eyes="wide" brow="worry" mouth={0.9} /></g>
  {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={760 + i * 10} x2={900} y1={440 + i * 50} y2={430 + i * 50} stroke="#fff" strokeWidth={9} opacity={0.7} strokeLinecap="round" />)}</>;
const anhNhoe = photo("x", () => nhoe, "???", -4);
const anhDan: Fn = (f) => { const o = photo("d", () => nhoe, "Có đủ hai đứa!", 1)(f); return { back: <>{rc(0, 0, 1080, 400, "#c98a5a", 0, 0)}<g transform="translate(0 170)">{o.back}{poly("440,268 620,256 628,330 448,342", "#ffe9a0", 5, 0.9)}{heart(880, 1240, 40, "#ff5a8a", 10)}</g></> }; };
const camera = (f: number, lf: number, a: string) => { const n = a === "x" ? 0 : Math.max(1, parseInt(a) - Math.floor(lf / 11)); return <g>
  {ln("M540 1330 L430 1700 M540 1330 L650 1700 M540 1330 V1700", "#3a3a48", 20)}
  {rc(420, 1150, 240, 180, "#4a4a5a", 24, 9)}{rc(500, 1118, 80, 36, "#6a6a7a", 8, 8)}{rc(448, 1180, 150, 116, "#bfe0f0", 8, 7)}{tx(523, 1268, 86, n ? String(n) : "!", "#c01818", "#fff")}{ci(630, 1190, 13, f % 10 < 5 ? "#ff3a3a" : "#5a1a1a", 5)}
</g>; };

// ================= TAP 21
const phongNgu: Fn = () => ({
  back: <>
    <G id="pn21" a="#cfe6e0" b="#e8f0dc" />
    {rc(600, 290, 400, 300, "#ffe2b0", 14)}{ci(800, 420, 60, "#ffd45e", 0)}{ln("M800 290 V590 M600 440 H1000", LINE, 9)}<path d="M590 275 q50 150 -10 330 M1010 275 q-50 150 10 330" fill="none" stroke="#8ab8d8" strokeWidth={36} strokeLinecap="round" />
    {rc(150, 330, 240, 170, "#fff", 10)}{heart(270, 420, 42, "#ff8aa8")}
    {rc(0, 1240, 1080, 700, "#d9b48a", 0, 0)}{rc(-20, 720, 620, 640, "#a8683e", 70)}{rc(20, 760, 540, 500, "#c08050", 50, 6)}<rect x={50} y={900} width={480} height={240} rx={90} fill="#fff" stroke={LINE} strokeWidth={8} />
  </>,
});
/** chan: tham so = mep tren cua chan (y) */
const blanket = (f: number, lf: number, a: string) => { const [y0, from] = a.split(",").map(Number); const y = from ? from + (y0 - from) * ease(lf / 10) : y0; const b = Math.sin(f * 0.1) * 4; return <g>
  <path d={`M-20 ${y + 40} Q60 ${y - 24 + b} 290 ${y + b} Q520 ${y - 24 + b} 610 ${y + 50} L640 1420 H-20Z`} fill="#7ab0e0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  <path d={`M-20 ${y + 40} Q60 ${y - 24 + b} 290 ${y + b} Q520 ${y - 24 + b} 610 ${y + 50} L613 ${y + 118} Q520 ${y + 44} 290 ${y + 68} Q60 ${y + 44} -20 ${y + 108}Z`} fill="#fff" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
  {[[90, 1220], [240, 1300], [400, 1210], [540, 1310], [120, 1370]].map(([x, yy], i) => yy > y + 110 ? <g key={i}>{ci(x, yy, 22, "#a8d0f0", 0)}</g> : null)}
  {rc(-20, 1400, 680, 60, "#a8683e", 14)}
</g>; };
const banNho = <g>{rc(660, 1212, 22, 210, "#8a5230", 4, 6)}{rc(772, 1212, 22, 210, "#8a5230", 4, 6)}{rc(630, 1190, 194, 26, "#a8683e", 8)}</g>;
const kidBan = (f: number) => <g>{banNho}{cup(716, 1130, f)}</g>;
const nhiet = (val: string, hot: boolean, f: number, x = 0, y = 0, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  <g transform="rotate(-18)">{rc(-390, -80, 640, 160, hot ? "#ff8a7a" : "#e8f4ff", 80, 10)}{rc(-240, -56, 340, 112, hot ? "#ffd0c0" : "#c8e0c0", 18, 8)}{tx(-70, 38, 108, val, hot ? "#c01818" : "#22382e", "#fff")}{ci(180, 0, 32, hot ? "#ff3a3a" : "#5ae07a", 8)}<path d="M250 -34 H340 Q380 0 340 34 H250Z" fill="#c8ccd6" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>
  {hot && f % 12 < 7 && [0, 1, 2].map((i) => <g key={i} transform={`rotate(${-60 + i * 40})`}>{ln("M0 -190 V-250", "#e83a3a", 18)}</g>)}
</g>;
const nhietSet = (id: string, val: string, hot: boolean): Fn => (f) => ({ back: <><G id={`nk${id}`} a={hot ? "#ffd8c0" : "#d8f0e8"} b={hot ? "#ff9a80" : "#a8d8c8"} />{Array.from({ length: 12 }).map((_, i) => <polygon key={i} points="540,860 480,-600 600,-600" fill="#fff" opacity={0.16} transform={`rotate(${i * 30 + f * 0.4} 540 860)`} />)}{nhiet(val, hot, f, 560 + (hot ? Math.sin(f * 2) * 8 : 0), 860, 1.15)}</> });
/** Mit nhung nhiet ke vao tra nong */
const traNong = (f: number, lf: number, a: string) => { const u = a === "out" ? ease(lf / 16) : 0; return <g>
  {banNho}
  <g transform={`translate(${712} ${1080 - u * 190}) rotate(${-28 - u * 20})`}>{rc(-22, -200, 44, 210, "#ff8a7a", 22, 7)}{rc(-13, -170, 26, 74, "#ffd0c0", 6, 4)}<path d="M-12 10 V44 Q0 62 12 44 V10Z" fill="#c8ccd6" stroke={LINE} strokeWidth={6} /></g>
  {cup(716, 1130, f)}
</g>; };
const chao = (f: number) => <g transform="translate(270 20)">{el(640, 1190, 86, 24, "#fff", 7)}<path d="M556 1190 Q566 1262 640 1264 Q714 1262 724 1190Z" fill="#8ac8e8" stroke={LINE} strokeWidth={8} />{[0, 1].map((i) => <path key={i} d={`M${620 + i * 40} ${1160 - ((f * 1.3 + i * 20) % 44)} q-12 -16 0 -32`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}</g>;
const khan = () => <g><path d="M200 716 Q290 690 380 716 L388 768 Q290 742 192 768Z" fill="#fff" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>;

export const SETS2: Record<string, Fn> = { sieuThi, quayTinh, bepChieu, phongToi, phongAm, phongMua, anhBien, anhKem, anhNgu, anhNgonTay, anhNhoe, anhDan, phongNgu, nk37: nhietSet("a", "37.0", false), nk39: nhietSet("b", "39.0", true) };
export const PROPS: Record<string, (f: number, lf: number, a: string) => React.ReactNode> = { cart, pile, pot, machine, album, camera, blanket, table: kidBan, tra: traNong, chao, khan };
