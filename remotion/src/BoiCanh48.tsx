import React from "react";
import type { SetOut } from "./Sets";
import { Nen, KhungAnh, net, rc, ci, el, tx, heart, LINE } from "./Kit";

/** Tap 48 (giao thua): ban cong dem, phong ngu sang / toi gia / rem rot. Vi tri: Bo ben trai, Mit ben phai. */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const mod = (a: number, n: number) => ((a % n) + n) % n;
const hinh = (d: string, fill: string, w = 9) => <path d={d} fill={fill} stroke={LINE} strokeWidth={w} strokeLinejoin="round" />;
const tia = (x: number, y: number, r: number, c: string, w = 9, n = 10) => <g>{Array.from({ length: n }).map((_, i) => { const g = (i / n) * Math.PI * 2; return <g key={i}>{net(`M${x + Math.cos(g) * r * 0.45} ${y + Math.sin(g) * r * 0.45} L${x + Math.cos(g) * r} ${y + Math.sin(g) * r}`, c, w)}</g>; })}{ci(x, y, r * 0.14, "#fff", 0)}</g>;

// =============================== BAN CONG DEM GIAO THUA
const banCong48 = (no: boolean): Fn => (f) => ({ back: <>
  <Nen id="bc48" a="#1c1d52" b="#6a4a8a" />
  {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={40 + ((i * 89) % 640)} r={3 + (i % 3)} fill="#fff" opacity={0.35 + 0.4 * Math.abs(Math.sin(f * 0.06 + i))} />)}
  {!no && <g>{ci(920, 300, 66, "#fff3c0", 0)}{ci(896, 286, 58, "#2e2a66", 0)}</g>}
  {no && ([[200, 420, 190, "#ffd45e", 0], [880, 380, 170, "#ff6a8a", 11], [540, 300, 210, "#6ad0ff", 22], [330, 640, 120, "#8ae07a", 5], [800, 680, 130, "#c9a0ff", 28]] as const).map(([x, y, r, c, d], i) => { const k = mod(f + d, 34) / 34; return <g key={i} opacity={1 - k * k}>{tia(x, y, r * (0.25 + 0.75 * sm(k * 1.6)), c, 12 * (1 - k) + 4, 12)}</g>; })}
  {/* pho xa (nhat) roi day nha gan */}
  <path d="M0 1010 V860 h90 v-70 h70 v120 h80 v-60 h110 v90 h70 v-150 h90 v110 h100 v-70 h80 v90 h90 v-140 h80 v100 h120 V1100 H0Z" fill="#46427e" />
  <path d="M0 1120 V960 l90 -60 l90 60 v-30 h110 v60 l110 -80 l110 80 h90 v-70 h120 v90 l100 -70 l100 70 h80 v-50 h80 v170 H0Z" fill="#332f66" />
  {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={30 + i * 68} y={990 + (i % 3) * 30} width={24} height={30} rx={4} fill="#ffd87a" opacity={(i + Math.floor(f / 30)) % 5 ? 0.9 : 0.3} />)}
  {/* day den treo */}
  {net("M-20 200 Q270 300 540 220 Q810 300 1100 190", LINE, 6)}{[60, 190, 320, 450, 640, 770, 900, 1020].map((x, i) => <g key={x}>{ci(x, 240 + Math.sin((x / 1080) * Math.PI * 4) * -0 + (i % 2 ? 26 : 8), 17, ["#ffd45e", "#ff8a9a", "#7ad0ff", "#9ae07a"][i % 4], 5)}</g>)}
  {/* lan can va ghe dai */}
  {rc(-20, 1110, 1120, 30, "#e8c8a0", 12, 8)}{Array.from({ length: 12 }).map((_, i) => <g key={i}>{rc(10 + i * 96, 1140, 26, 200, "#d8b088", 8, 6)}</g>)}
  <rect y={1330} width={1080} height={600} fill="#8a6a7a" />
  {Array.from({ length: 6 }).map((_, i) => <g key={i}>{net(`M${-40 + i * 230} 1920 L${160 + i * 160} 1330`, "#745668", 6)}</g>)}
  {rc(70, 1060, 940, 70, "#c9824e", 26, 9)}{rc(70, 1150, 940, 60, "#c9824e", 24, 9)}
  {[110, 940].map((x) => <g key={x}>{rc(x, 1040, 34, 380, "#a86a3a", 10, 8)}</g>)}
  {rc(50, 1236, 980, 74, "#e0a060", 26, 10)}
</>, front: <></> });

// =============================== PHONG NGU: rem = mo | dong | rot
const CS = { x: 392, y: 540, w: 296, h: 450 };
const remVai = (x: number, w: number) => <g>{hinh(`M${x} ${CS.y - 26} H${x + w} Q${x + w - 10} ${CS.y + 240} ${x + w} ${CS.y + CS.h + 30} H${x} Q${x + 12} ${CS.y + 240} ${x} ${CS.y - 26}Z`, "#e8707a", 9)}{[0.3, 0.64].map((k) => <g key={k}>{net(`M${x + w * k} ${CS.y} V${CS.y + CS.h}`, "#c0505e", 9)}</g>)}</g>;
const phong48 = (rem: "mo" | "dong" | "rot" | "mat"): Fn => (f) => { const toi = rem === "dong"; return { back: <>
  <Nen id={`p48${rem}`} a="#ffe8c8" b="#f8c098" tuong="nang" />
  <KhungAnh x={800} y={390} w={210} h={170} mau="#ffe0ea" />
  {rc(CS.x, CS.y, CS.w, CS.h, "#a8e0f8", 14, 10)}{ci(CS.x + 210, CS.y + 110, 62, "#fff3a0", 0)}{ci(CS.x + 210, CS.y + 110, 92, "#fff3a055", 0)}
  <path d={`M${CS.x + 24} ${CS.y + 300} q10 -46 56 -36 q26 -42 66 -4 q44 -4 40 40Z`} fill="#fff" />
  {net(`M${CS.x + CS.w / 2} ${CS.y} V${CS.y + CS.h} M${CS.x} ${CS.y + CS.h / 2} H${CS.x + CS.w}`, LINE, 9)}{rc(CS.x - 18, CS.y + CS.h - 4, CS.w + 36, 24, "#d9a066", 8)}
  {rem === "mo" && <>{remVai(CS.x - 50, 74)}{remVai(CS.x + CS.w - 24, 74)}</>}
  {rem === "dong" && <>{remVai(CS.x - 20, 172)}{remVai(CS.x + 146, 172)}</>}
  {(rem === "mo" || rem === "dong") && rc(CS.x - 74, CS.y - 50, CS.w + 148, 26, "#b8864e", 12, 8)}
  {rem !== "dong" && <g opacity={rem === "rot" || rem === "mat" ? 0.5 : 0.28}><path d={`M${CS.x} ${CS.y} L${CS.x + CS.w} ${CS.y} L1080 1500 L520 1500Z`} fill="#fff6b0" /><path d={`M${CS.x} ${CS.y} L${CS.x + CS.w} ${CS.y} L560 1500 L0 1500Z`} fill="#fff6b0" /></g>}
  {rem === "rot" && <g>{hinh(`M${CS.x - 60} ${CS.y - 30} L${CS.x + 340} ${CS.y + 150} Q${CS.x + 300} ${CS.y + 420} ${CS.x + 350} 1200 H${CS.x - 80} Q${CS.x - 30} ${CS.y + 300} ${CS.x - 60} ${CS.y - 30}Z`, "#e8707a", 10)}{[20, 130, 240].map((d) => <g key={d}>{net(`M${CS.x + d} ${CS.y + d * 0.42} Q${CS.x + d - 40} ${CS.y + 380} ${CS.x + d + 10} 1180`, "#c0505e", 10)}</g>)}{net(`M${CS.x - 80} ${CS.y - 40} L${CS.x + 360} ${CS.y + 158}`, LINE, 34)}{net(`M${CS.x - 80} ${CS.y - 40} L${CS.x + 360} ${CS.y + 158}`, "#b8864e", 20)}</g>}
  <rect y={1180} width={1080} height={760} fill="#c99a6a" />{[1280, 1420, 1600, 1800].map((y) => <g key={y}>{net(`M0 ${y} H1080`, "#b4855a", 6)}</g>)}
  {/* dau giuong */}
  {hinh("M560 1300 V960 Q560 900 620 900 H1040 Q1100 900 1100 960 V1300Z", "#d8945a", 11)}
</>, front: <>
  {hinh("M430 1210 Q600 1168 780 1206 Q930 1170 1100 1204 V1600 H430 Q400 1400 430 1210Z", "#ff9aa8", 10)}{net("M440 1260 Q610 1222 780 1256 Q930 1224 1100 1256", "#fff", 26)}
  {[[560, 1380], [800, 1400], [990, 1360], [680, 1520], [900, 1530]].map(([x, y], i) => <g key={i} opacity={0.65}>{heart(x, y, 22, "#fff")}</g>)}
  {toi && <rect width="1080" height="1920" fill="#14103a" opacity={0.36} />}
</> }; };

// =============================== DAO CU
/** dh48:x_y_HHMM[>HHMM] dong ho treo nho; kim quay veo khi doi gio. */
const dh48: P = (_f, lf, a) => { const s = a.split("_"), x = +s[0], y = +s[1], [c, m] = s[2].split(">"); const ph = (v: string) => +v.slice(0, -2) * 60 + +v.slice(-2), t = m ? ph(c) + (ph(m) - ph(c)) * sm(lf / 26) : ph(c);
  return <g transform={`translate(${x} ${y})`}>{ci(0, 0, 96, "#d9a066", 10)}{ci(0, 0, 78, "#fffdf6", 7)}{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`rotate(${i * 30})`}>{net(`M0 -70 V${i % 3 ? -64 : -56}`, LINE, i % 3 ? 5 : 9)}</g>)}<g transform={`rotate(${(t / 60) * 30})`}>{net("M0 8 V-38", LINE, 14)}</g><g transform={`rotate(${t * 6})`}>{net("M0 10 V-60", "#e8505a", 9)}</g>{ci(0, 0, 9, LINE, 0)}</g>; };
/** Non tiec chop nhon (toa do dau), lech ve ben trai de khong de no. */
const nonTiec: P = (_f, _lf, a) => <g transform={`translate(${a === "bo" ? 0 : -118} ${a === "bo" ? -196 : -170}) rotate(${a === "bo" ? 4 : -26})`}>
  {hinh("M-66 8 L0 -138 L66 8 Q0 30 -66 8Z", "#6ad0ff", 9)}{[[-18, -44], [20, -20], [-4, -84]].map(([x, y], i) => <g key={i}>{ci(x, y, 11, ["#ffd45e", "#ff6a8a", "#fff"][i], 4)}</g>)}{ci(0, -142, 20, "#ffd45e", 7)}</g>;
/** Ken giay thoi (toa do dau): tu mieng Bo dai ra ben phai. toe! = vua thoi. */
const kenThoi: P = (f, _lf, a) => { const k = a === "ngam" ? 0.25 : 0.55 + 0.45 * Math.abs(Math.sin(f * 0.22)), x = 40 + 210 * k;
  return <g>{hinh(`M14 84 L${x} 58 V128 L14 100Z`, "#ff6a8a", 8)}{[0.3, 0.62].map((t) => <g key={t}>{net(`M${14 + (x - 14) * t} ${84 - 26 * t} V${100 + 28 * t}`, "#fff", 10)}</g>)}{ci(x + 14, 93, 34, "#ffd45e", 8)}{ci(x + 14, 93, 13, "#ff6a8a", 4)}
    {a !== "ngam" && k > 0.8 && [-40, 0, 40].map((d) => <g key={d}>{net(`M${x + 62} ${93 + d} l34 ${d * 0.4}`, "#ffd45e", 9)}</g>)}</g>; };
/** Ken giay cam tren tay phai Bo (@bo, tay:bo:-/170,300). */
const kenTay: P = () => <g transform="translate(466 1162) rotate(-24)">{hinh("M0 -12 L120 -36 V36 L0 12Z", "#ff6a8a", 8)}{net("M46 -20 V20 M82 -27 V27", "#fff", 10)}{ci(132, 0, 32, "#ffd45e", 8)}{ci(132, 0, 12, "#ff6a8a", 4)}</g>;
/** Duoi Bo keo ra truoc cho Mit om (toa do man hinh). */
const duoiOm: P = () => <g>{net("M392 1186 Q520 1270 626 1190 Q684 1148 708 1096", LINE, 76)}{net("M392 1186 Q520 1270 626 1190 Q684 1148 708 1096", "#c9946a", 58)}</g>;
/** Ghe dau go: ghe48:x_y (x giua, y mat ghe). */
const ghe48: P = (_f, _lf, a) => { const [x, y] = a.split("_").map(Number); return <g>{net(`M${x - 74} ${y} L${x - 92} ${y + 130} M${x + 74} ${y} L${x + 92} ${y + 130}`, LINE, 34)}{net(`M${x - 74} ${y} L${x - 92} ${y + 130} M${x + 74} ${y} L${x + 92} ${y + 130}`, "#c9824e", 18)}{net(`M${x - 84} ${y + 76} H${x + 84}`, LINE, 22)}{rc(x - 110, y - 22, 220, 46, "#e0a060", 20, 9)}</g>; };
/** Ro thua lat up, cam tren tay (x,y = giua ro). */
const ro = (x: number, y: number, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {hinh("M-100 34 Q-96 -66 0 -66 Q96 -66 100 34Z", "#8ad8c0", 10)}{el(0, 34, 102, 26, "#6ac0a8", 9)}
  {([[-56, -6], [-20, -34], [22, -36], [58, -10], [-28, 6], [18, 4]] as const).map(([a, b], i) => <g key={i}>{ci(a, b, 11, "#fff6b0", 5)}</g>)}</g>;
/** Den pin chia len (x,y = giua than). */
const den = (x: number, y: number) => <g transform={`translate(${x} ${y})`}>{rc(-30, -20, 60, 108, "#ffd45e", 16, 9)}{hinh("M-48 -62 H48 L32 -18 H-32Z", "#e8a83a", 9)}{el(0, -62, 48, 14, "#fff6b0", 7)}{ci(0, 26, 11, "#e8505a", 5)}</g>;
/** roDen:x_y[_chi] : ro va den pin chieu len, dom phao hoa tren tran. chi! = chum sang khi keu chiu dung. */
const roDen: P = (f, lf, a) => { const [x, y] = a.split("_").map((v) => parseInt(v, 10)), no = a.includes("!");
  const dom = [[120, 250], [280, 420], [430, 210], [620, 360], [770, 230], [930, 440], [210, 540], [860, 610], [540, 480], [1000, 260]];
  return <g>
    <path d={`M${x - 40} ${y + 40} L${x - 420} 150 H${x + 420} L${x + 40} ${y + 40}Z`} fill="#fff6b0" opacity={0.16} />
    {dom.map(([a2, b2], i) => { const k = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.16 + i * 1.7)); return <g key={i} opacity={k}>{ci(a2 + Math.sin(f * 0.05 + i) * 14, b2, 26 * k, ["#fff6b0", "#ff9ab4", "#9ae0ff", "#b8f098"][i % 4], 0)}</g>; })}
    {no && ([[320, 360, "#ffd45e", 6], [760, 420, "#ff6a8a", 18]] as const).map(([cx, cy, c, d], i) => { const k = mod(lf - d, 30) / 30; return lf > d ? <g key={i} opacity={1 - k}>{tia(cx, cy, 60 + 110 * sm(k * 1.5), c, 12, 11)}</g> : null; })}
    {ro(x, y)}{den(x, y + 130)}</g>; };
/** roCao:x_y : chi cai ro (Bo quo trung rem). ro! = vung len. */
const roCao: P = (f, lf, a) => { const [x, y] = a.split("_").map((v) => parseInt(v, 10)); const k = a.includes("!") ? sm(lf / 8) : 1; return <g transform={`rotate(${(1 - k) * -60 + (a.includes("!") && lf < 18 ? Math.sin(f * 1.6) * 8 : 0)} ${x} ${y + 120})`}>{ro(x, y, 0.92)}</g>; };
/** Man cuoi: tieng keu chiu, dung nho xiu canh ro. */
const chiu: P = (f) => <g opacity={0.6 + 0.4 * Math.abs(Math.sin(f * 0.12))}>{tx(900, 800, 62, "chíu…", "#fff6b0", LINE)}</g>;
/** Keo rem vo: hai tam truot tu hai ben vao giua (ve sau nhan vat). */
const remKeo: P = (_f, lf) => { const k = sm(lf / 12), w = 74 + 98 * k; return <g>{remVai(CS.x - 50 + 30 * k, w)}{remVai(CS.x + CS.w + 50 - 30 * k - w, w)}</g>; };

/** Vet nang roi trung mui (toa do dau, @mit). */
const nangMui: P = (f) => <g opacity={0.75 + 0.25 * Math.sin(f * 0.4)}><circle cx={0} cy={52} r={44} fill="#fff6a0" opacity={0.6} />{[0, 1, 2, 3, 4, 5].map((i) => { const g = (i / 6) * Math.PI * 2; return <g key={i}>{net(`M${Math.cos(g) * 52} ${52 + Math.sin(g) * 52} l${Math.cos(g) * 26} ${Math.sin(g) * 26}`, "#ffd45e", 9)}</g>; })}</g>;
/** Thanh treo gac lai len cua so, hai tam rem keo vo giua. */
const remMoc: P = (_f, lf) => { const k = sm(lf / 20), w = 74 + 98 * k; return <g>{remVai(CS.x - 50 + 30 * k, w)}{remVai(CS.x + CS.w + 50 - 30 * k - w, w)}{rc(CS.x - 74, CS.y - 50, CS.w + 148, 26, "#b8864e", 12, 8)}</g>; };
export const SETS10: Record<string, Fn> = { banCong48: banCong48(false), banCong48no: banCong48(true), phong48sang: phong48("mo"), phong48toi: phong48("dong"), phong48rot: phong48("rot"), phong48mat: phong48("mat") };
export const PROPS10: Record<string, P> = { remKeo, remMoc, nangMui, dh48, nonTiec, kenThoi, kenTay, duoiOm, ghe48, roDen, roCao, chiu };
/** ve sau lung nhan vat. */
export const SAU48 = ["dh48", "ghe48", "remKeo", "remMoc"];
/** ve theo dau (@bo / @mit). */
export const DAU48 = ["nonTiec", "kenThoi", "nangMui"];
export const _k = [el];
