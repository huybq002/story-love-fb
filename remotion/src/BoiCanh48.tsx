import React from "react";
import type { SetOut } from "./Sets";
import { Nen, KhungAnh, DenTha, Sofa, Ke, net, rc, ci, el, tx, heart, LINE } from "./Kit";

/** Tap 48 (vo the het doi): phong khach coi tivi, ban cong phao hoa, goc treo lich, cua phong ngu. Bo ben trai, Mit ben phai. */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const mod = (a: number, n: number) => ((a % n) + n) % n;
const hinh = (d: string, fill: string, w = 9) => <path d={d} fill={fill} stroke={LINE} strokeWidth={w} strokeLinejoin="round" />;
const tia = (x: number, y: number, r: number, c: string, w = 9, n = 10) => <g>{Array.from({ length: n }).map((_, i) => { const g = (i / n) * Math.PI * 2; return <g key={i}>{net(`M${x + Math.cos(g) * r * 0.45} ${y + Math.sin(g) * r * 0.45} L${x + Math.cos(g) * r} ${y + Math.sin(g) * r}`, c, w)}</g>; })}{ci(x, y, r * 0.14, "#fff", 0)}</g>;
const san = (mau: string, ke: string, y = 1180) => <g><rect y={y} width={1080} height={1920 - y} fill={mau} />{[y + 100, y + 240, y + 420, y + 620].map((v) => <g key={v}>{net(`M0 ${v} H1080`, ke, 6)}</g>)}</g>;
const xy = (a: string) => a.split("_").map((v) => parseInt(v, 10));

// =============================== BOI CANH
const phongTV48: Fn = () => ({ back: <>
  <Nen id="tv48" a="#f7d9c4" b="#c99ab0" tuong="mat" />
  <KhungAnh x={60} y={480} w={220} h={180} mau="#ffe0ea" />
  <DenTha x={170} y={200} mau="#ffb05a" />
  {/* cua so dem ben phai */}
  {rc(810, 400, 220, 280, "#2a2f6a", 14, 10)}{[[850, 450], [960, 430], [990, 560], [870, 600]].map(([x, y]) => <g key={x}>{ci(x, y, 5, "#fff", 0)}</g>)}
  {/* tu va tivi */}
  {rc(300, 728, 480, 120, "#a8744a", 18, 10)}{net("M540 736 V840", LINE, 8)}{ci(500, 788, 11, "#ffd45e", 5)}{ci(580, 788, 11, "#ffd45e", 5)}
  {rc(330, 470, 420, 260, "#3a3450", 26, 12)}{rc(352, 492, 376, 216, "#16204a", 14, 6)}
  {san("#b88a6a", "#a67858", 1200)}
  <Sofa mau="#7a9ac8" dem="#94b0d8" />
</>, front: <></> });
const banCong48: Fn = (f) => ({ back: <>
  <Nen id="bc48" a="#1c1d52" b="#6a4a8a" />
  {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={40 + ((i * 89) % 640)} r={3 + (i % 3)} fill="#fff" opacity={0.35 + 0.4 * Math.abs(Math.sin(f * 0.06 + i))} />)}
  {([[200, 420, 190, "#ffd45e", 0], [880, 380, 170, "#ff6a8a", 11], [540, 300, 210, "#6ad0ff", 22], [330, 640, 120, "#8ae07a", 5], [800, 680, 130, "#c9a0ff", 28]] as const).map(([x, y, r, c, d], i) => { const k = mod(f + d, 34) / 34; return <g key={i} opacity={1 - k * k}>{tia(x, y, r * (0.25 + 0.75 * sm(k * 1.6)), c, 12 * (1 - k) + 4, 12)}</g>; })}
  {/* pho xa (nhat) roi day nha gan */}
  <path d="M0 1010 V860 h90 v-70 h70 v120 h80 v-60 h110 v90 h70 v-150 h90 v110 h100 v-70 h80 v90 h90 v-140 h80 v100 h120 V1100 H0Z" fill="#46427e" />
  <path d="M0 1120 V960 l90 -60 l90 60 v-30 h110 v60 l110 -80 l110 80 h90 v-70 h120 v90 l100 -70 l100 70 h80 v-50 h80 v170 H0Z" fill="#332f66" />
  {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={30 + i * 68} y={990 + (i % 3) * 30} width={24} height={30} rx={4} fill="#ffd87a" opacity={(i + Math.floor(f / 30)) % 5 ? 0.9 : 0.3} />)}
  {net("M-20 200 Q270 300 540 220 Q810 300 1100 190", LINE, 6)}{[60, 190, 320, 450, 640, 770, 900, 1020].map((x, i) => <g key={x}>{ci(x, 240 + (i % 2 ? 26 : 8), 17, ["#ffd45e", "#ff8a9a", "#7ad0ff", "#9ae07a"][i % 4], 5)}</g>)}
  {rc(-20, 1110, 1120, 30, "#e8c8a0", 12, 8)}{Array.from({ length: 12 }).map((_, i) => <g key={i}>{rc(10 + i * 96, 1140, 26, 200, "#d8b088", 8, 6)}</g>)}
  <rect y={1330} width={1080} height={600} fill="#8a6a7a" />
  {Array.from({ length: 6 }).map((_, i) => <g key={i}>{net(`M${-40 + i * 230} 1920 L${160 + i * 160} 1330`, "#745668", 6)}</g>)}
</>, front: <></> });
const gocLich48: Fn = () => ({ back: <>
  <Nen id="gl48" a="#ffe6c8" b="#f4b8a0" tuong="nang" />
  <DenTha x={930} y={180} mau="#ff8a5a" />
  <KhungAnh x={60} y={430} w={200} h={170} mau="#e0f0ff" />
  <Ke x={780} y={520} w={250} n={3} seed={4} />
  {san("#c99a6a", "#b4855a")}
</>, front: <></> });
const cuaPhong48: Fn = () => ({ back: <>
  <Nen id="cp48" a="#f8d8c0" b="#d8a0a8" tuong="mat" />
  <KhungAnh x={640} y={440} w={240} h={190} mau="#ffe0ea" />
  <DenTha x={800} y={180} mau="#ffb05a" />
  {/* cua mo vo phong ngu toi */}
  {rc(20, 430, 350, 870, "#b8784a", 20, 11)}{rc(48, 460, 294, 840, "#2e2a58", 8, 8)}
  {rc(90, 540, 150, 170, "#3a4288", 10, 7)}{ci(196, 590, 34, "#fff3c0", 0)}{ci(182, 582, 30, "#3a4288", 0)}
  {hinh("M48 1090 Q190 1040 342 1096 V1300 H48Z", "#6a5a98", 8)}{rc(70, 1040, 120, 60, "#a898c8", 26, 7)}
  {san("#b88a6a", "#a67858", 1300)}
</>, front: <></> });

// =============================== DAO CU
/** tv48:so[>so] so dem nguoc tren tivi ("5>3" chay dan). 0 = no phao hoa trong man hinh va ngoai cua so. */
const tv48: P = (f, lf, a) => { const [s, t] = a.split(">").map(Number); const n = Number.isNaN(t) || t === undefined ? s : Math.max(t, s - Math.floor(lf / 9));
  return <g>{n > 0 ? tx(540, 660, 170, String(n), n <= 3 ? "#ff6a5a" : "#ffe36a", "#000")
    : <g>{[[470, 570, "#ffd45e", 0], [610, 610, "#ff6a8a", 9], [540, 650, "#6ad0ff", 17], [920, 500, "#ffd45e", 4], [900, 590, "#8ae07a", 15]].map(([x, y, c, d], i) => { const k = mod(f + (d as number), 24) / 24; return <g key={i} opacity={1 - k * k}>{tia(x as number, y as number, 30 + 50 * sm(k * 1.5), c as string, 9)}</g>; })}{tx(540, 620, 74, "1 / 1", "#fff", "#000")}</g>}</g>; };
/** ut48:x_y ngon ut gio len o dau ban tay (mau Mit). */
const ut48: P = (f, _lf, a) => { const [x, y] = xy(a); const l = Math.sin(f * 0.5) * 5; return <g>{net(`M${x} ${y - 14} Q${x - 10} ${y - 66} ${x + l} ${y - 112}`, LINE, 46)}{net(`M${x} ${y - 14} Q${x - 10} ${y - 66} ${x + l} ${y - 112}`, "#c8b4ee", 29)}{ci(x, y, 34, "#c8b4ee", 9)}</g>; };
/** ngoeo48:x_y hai ngon ut moc nhau. */
const ngoeo48: P = (f, _lf, a) => { const [x, y] = xy(a); const t = `M${x - 34} ${y - 4} Q${x + 30} ${y - 38} ${x + 24} ${y + 12}`, p = `M${x + 34} ${y + 6} Q${x - 30} ${y + 40} ${x - 24} ${y - 12}`;
  return <g transform={`translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})`}>{net(t, LINE, 30)}{net(t, "#c9946a", 17)}{net(p, LINE, 30)}{net(p, "#c8b4ee", 17)}{heart(x, y - 62 - Math.abs(Math.sin(f * 0.2)) * 10, 24, "#ff6a8a")}</g>; };
/** dia48:x_y dia mut dua (x,y = giua dia). */
const dia48: P = (_f, _lf, a) => { const [x, y] = xy(a); return <g>{el(x, y, 108, 34, "#fff8ec", 10)}{([[-60, -14, "#ff9ab4", -24], [-24, -26, "#fff", 14], [16, -22, "#9ae07a", -10], [52, -12, "#ffd45e", 26], [-6, -6, "#ff9ab4", 40]] as const).map(([dx, dy, c, g], i) => <g key={i} transform={`rotate(${g} ${x + dx} ${y + dy})`}>{rc(x + dx - 34, y + dy - 11, 68, 22, c, 11, 6)}</g>)}</g>; };
/** mieng48:x_y mot soi mut dang dut (tu tay sang phai). */
const mieng48: P = (f, _lf, a) => { const [x, y] = xy(a); const d = Math.sin(f * 0.35) * 6; return <g transform={`translate(${d} 0) rotate(-10 ${x} ${y})`}>{rc(x, y - 15, 104, 30, "#ff9ab4", 15, 8)}{net(`M${x + 14} ${y - 4} H${x + 80}`, "#fff", 8)}</g>; };
/** lich48:ngay|xe|tet cuon lich treo tuong giua hai nguoi. */
const lich48: P = (f, lf, a) => { const tet = a === "tet", xe = a === "xe";
  const so = xe ? String(Math.min(31, 2 + Math.floor(lf / 3))) : "1";
  return <g transform={`translate(${xe ? Math.sin(f * 2.2) * 6 : 0} 0)`}>
    {net("M540 300 L420 360 M540 300 L660 360", LINE, 7)}{ci(540, 298, 12, "#ffd45e", 6)}
    {rc(360, 340, 360, 380, "#fffdf6", 20, 11)}{rc(360, 340, 360, 96, "#e8505a", 20, 11)}
    {tx(540, 408, 58, tet ? "ÂM LỊCH" : xe ? "THÁNG 1" : "THÁNG 1", "#fff", LINE)}
    {tet ? <g>{tx(540, 602, 140, "TẾT", "#d8303a", LINE)}{[[420, 660], [660, 660], [540, 672]].map(([x, y]) => <g key={x}>{ci(x, y, 20, "#ffd45e", 7)}{ci(x, y, 6, "#e8505a", 0)}</g>)}</g>
      : <g>{tx(540, 592, 170, so, "#3a3450", "#fff")}{!xe && <g>{rc(386, 626, 308, 68, "#ffe9a0", 20, 7)}{tx(540, 674, 42, "24 tháng 11 âm", "#8a4a20", "#fff")}</g>}</g>}
  </g>; };
/** dem48: so nhay khi Bo dem ngon tay. */
const dem48: P = (_f, lf) => { const n = Math.min(36, 1 + Math.floor(lf * 0.9)); return <g>{tx(170, 720, 90, `${n}…`, "#fff", LINE)}</g>; };
/** giay48: to lich bay day nha, rot chat duoi san (tranh mat hai nguoi). */
const giay48: P = (f, lf, a) => { const bay = a !== "nam";
  return <g>{Array.from({ length: 30 }).map((_, i) => { const cot = [60, 130, 520, 570, 1000, 940][i % 6], k = bay ? mod(lf * 14 + i * 137, 1150) : 1150, nam = k > 900 || !bay;
    const h = (n: number) => { const v = Math.sin(i * n) * 43758.5453; return v - Math.floor(v); }, x = nam ? 50 + h(12.9898) * 980 : cot + Math.sin((lf + i * 9) * 0.2) * 40, y = nam ? 1270 + h(78.233) * 160 : 420 + k * 0.9;
    return !bay || lf * 3 > i ? <g key={i} transform={`rotate(${nam ? (i * 47) % 50 - 25 : (f * 9 + i * 40) % 360} ${x} ${y})`}>{rc(x - 38, y - 46, 76, 92, "#fffdf6", 8, 6)}{rc(x - 38, y - 46, 76, 24, "#e8505a", 8, 6)}</g> : null; })}</g>; };
/** toTet:x_y to lich ghi TET Bo gio len. */
const toTet: P = (f, _lf, a) => { const [x, y] = xy(a); return <g transform={`rotate(${-8 + Math.sin(f * 0.4) * 4} ${x} ${y})`}>{rc(x - 90, y - 100, 180, 196, "#fffdf6", 16, 10)}{rc(x - 90, y - 100, 180, 46, "#e8505a", 14, 8)}{tx(x, y + 44, 74, "TẾT", "#d8303a", LINE)}</g>; };
/** goi48:x_y cai goi to om ngang hong. */
const goi48: P = (_f, _lf, a) => { const [x, y] = xy(a); const d = `M${x - 124} ${y - 82} Q${x} ${y - 112} ${x + 124} ${y - 82} Q${x + 152} ${y} ${x + 124} ${y + 82} Q${x} ${y + 112} ${x - 124} ${y + 82} Q${x - 152} ${y} ${x - 124} ${y - 82}Z`;
  return <g transform={`rotate(-12 ${x} ${y})`}>{hinh(d, "#bfe4ff", 11)}{[-56, 0, 56].map((k) => <g key={k}>{net(`M${x + k} ${y - 86} Q${x + k + 12} ${y} ${x + k} ${y + 86}`, "#fff", 22)}</g>)}{[[-124, -82], [124, -82], [-124, 82], [124, 82]].map(([u, v]) => <g key={`${u}${v}`}>{ci(x + u, y + v, 15, "#7ab8e8", 7)}</g>)}</g>; };
/** duoiKeo48:x1_y1_x2_y2 duoi Bo bi keo dai toi tay Mit. */
const duoiKeo48: P = (f, lf, a) => { const [x1, y1, x2, y2] = xy(a); const d = `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 46 - sm(lf / 14) * 40 + Math.sin(f * 0.5) * 6} ${x2} ${y2}`; return <g>{net(d, LINE, 74)}{net(d, "#c9946a", 56)}</g>; };

export const SETS10: Record<string, Fn> = { phongTV48, banCong48, gocLich48, cuaPhong48 };
export const PROPS10: Record<string, P> = { tv48, ut48, ngoeo48, dia48, mieng48, lich48, dem48, giay48, toTet, goi48, duoiKeo48 };
/** ve sau lung nhan vat. */
export const SAU48 = ["tv48", "lich48", "giay48"];
/** ve theo dau (@bo / @mit). */
export const DAU48: string[] = [];
export const _k = [el, ci];
