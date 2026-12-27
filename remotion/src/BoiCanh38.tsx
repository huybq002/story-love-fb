import React from "react";
import type { SetOut } from "./Sets";
import { SETS3 } from "./BoiCanh";
import { Nen, CuaSo, KhungAnh, Ke, DenTha, MatBan, Khoi, net, rc, ci, el, tx, heart, LINE } from "./Kit";
import { San, Tham, sao, quang } from "./BoiCanhThem";
import { NetTay } from "./Tay";
import { Char } from "./CharOtter";
import { poseOf } from "./rig";
import type { Eyes, Brow } from "./Char";

/** Tap 38-42: boi canh va dao cu. Vi tri chuan: TRAI (290,870), PHAI (790,870), mat ban 1230, phu de 1520.
 *  DAU38: ve trong toa do dau (goc = tam dau), kem @bo / @mit. PHU38: ve tren cung (lop toi, mat sang trong toi). */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const NAU = "#c9946a", TIM = "#c8b4ee";
const Nguoi: React.FC<{ ai: "h" | "w"; x: number; y: number; sc: number; mat?: Eyes; may?: Brow; nhin?: [number, number]; mo?: number; tilt?: number }> = ({ ai, x, y, sc, mat = "open", may = "none", nhin = [0, 0], mo = 0, tilt = 0 }) => <Char khoi who={ai} x={x} y={y} sc={sc} mouth={mo} pose={poseOf(mat, may, nhin)} tilt={tilt} shadowY={null} />;
const day = (d: string, c: string, w = 14) => <>{net(d, LINE, w + 10)}{net(d, c, w)}</>;
const hinh = (d: string, fill: string, w = 9) => <path d={d} fill={fill} stroke={LINE} strokeWidth={w} strokeLinejoin="round" />;
const lap = (f: number, x: number, y: number, k = 1, p = 0) => <path transform={`translate(${x} ${y}) scale(${k * Math.abs(Math.sin(f * 0.12 + p))})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} />;

// =============================== TAP 38: AI BAM NOI COM
/** Noi com dien. (x,y) = giua day noi. den: den do; mo: mo nap, thay gao song; khoi; keo: dan bang keo len nut. */
const Noi: React.FC<{ f: number; x: number; y: number; k?: number; den?: boolean; mo?: boolean; khoi?: boolean; keo?: boolean }> = ({ f, x, y, k = 1, den, mo, khoi, keo }) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {khoi && <Khoi f={f} x={0} y={-272} />}
  {rc(-196, -150, 50, 40, "#e86a7a", 14, 8)}{rc(146, -150, 50, 40, "#e86a7a", 14, 8)}
  {!mo && <>{hinh("M-166 -190 Q-150 -262 0 -266 Q150 -262 166 -190Z", "#fff4ec")}{rc(-34, -290, 68, 30, "#e86a7a", 12, 8)}{net("M-110 -216 Q-80 -240 -30 -244", "#ffffff", 10)}</>}
  {hinh("M-168 -190 H168 L152 -22 Q150 0 128 0 H-128 Q-150 0 -152 -22Z", "#ff9aa8", 10)}
  {mo ? <>{el(0, -190, 168, 58, "#fff4ec", 10)}{el(0, -184, 140, 44, "#cfe8f4", 7)}{Array.from({ length: 34 }).map((_, i) => { const g = i * 2.4, r = Math.sqrt((i + 0.5) / 34); return <ellipse key={i} cx={Math.cos(g) * 120 * r} cy={-180 + Math.sin(g) * 34 * r} rx={9} ry={5} transform={`rotate(${i * 47} ${Math.cos(g) * 120 * r} ${-180 + Math.sin(g) * 34 * r})`} fill="#fffef6" stroke="#b8a890" strokeWidth={2.5} />; })}{net("M-70 -204 Q-40 -214 -6 -210", "#fff", 7)}</> : rc(-172, -204, 344, 30, "#fff4ec", 14, 8)}
  {rc(-92, -146, 184, 116, "#fff4ec", 22, 8)}{ci(-46, -88, 19, den ? "#ff3a3a" : "#b8a8a8", 6)}{den && <>{ci(-46, -88, 38, "#ff5a5a55", 0)}{ci(-52, -94, 6, "#fff", 0)}</>}{rc(-8, -114, 82, 52, den ? "#ffb03a" : "#ffd45e", 14, 7)}
  {keo && <>{[34, -34].map((g) => <g key={g} transform={`rotate(${g} 33 -88)`}>{rc(-62, -106, 190, 36, "#f8ecc0", 4, 6)}</g>)}</>}
</g>;
const dia = (x: number, y: number, k: number, r: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${k})`}>{el(0, 0, 170, 50, "#fff", 9)}{el(0, -4, 128, 34, "#eef4fa", 4)}{r}</g>;
const ca = <g>{hinh("M-96 -14 Q-20 -64 66 -18 L112 -44 Q100 -12 114 18 L66 -2 Q-20 34 -96 -14Z", "#d8864a", 8)}{ci(-62, -18, 7, LINE, 0)}{net("M-24 -34 q12 18 0 34 M8 -36 q12 18 0 34", "#8a4a2a", 6)}</g>;
const rau = <g>{[[-60, -14], [-16, -30], [34, -22], [68, -8], [4, -6]].map(([x, y], i) => <g key={i}>{hinh(`M${x - 34} ${y + 8} q10 -40 42 -34 q30 10 22 36 q-34 16 -64 -2Z`, i % 2 ? "#6ab85a" : "#8ad07a", 6)}</g>)}</g>;
const monAn = (f: number, kh = true) => <>{dia(170, 1380, 0.95, ca)}{dia(905, 1380, 0.95, rau)}{kh && <Khoi f={f} x={170} y={1310} />}</>;
const tuongCom = (f: number) => <>
  <Nen id="bct" a="#ffe0b8" b="#f0a888" tuong="mat" /><CuaSo f={f} x={90} y={320} w={270} h={250} troi="dem" rem="#e88a6a" /><Ke x={720} y={520} w={300} n={4} seed={3} /><DenTha x={540} y={300} mau="#ff7a6a" />
</>;
const banCom: Fn = (f) => ({ back: tuongCom(f), front: <><MatBan mau="#c9824e" />{monAn(f)}</> });
/** Bep voi noi com o giua ke. gio: chieu | toi. Noi la dao cu "noi". */
const bepNau = (id: string, toi: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a={toi ? "#c8d8e8" : "#fff0c0"} b={toi ? "#8aa0c4" : "#ffc890"} tuong={toi ? "mat" : "nang"} />
  {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 10 }).map((__, c) => <g key={`${r}${c}`} opacity={0.5}>{rc(c * 110 - 10, 880 + r * 110, 108, 108, (r + c) % 2 ? (toi ? "#b0c4dc" : "#ffe0a8") : (toi ? "#c4d4e8" : "#fff0cc"), 6, 4)}</g>))}
  <CuaSo f={f} x={390} y={310} w={300} h={260} troi={toi ? "dem" : "chieu"} rem="#6ab09a" /><Ke x={60} y={560} w={270} n={3} seed={2} />
  {hinh("M770 250 H980 L1030 470 H720Z", "#d8dce8")}{rc(710, 466, 330, 40, "#eef0f6", 10, 8)}{toi && quang(`${id}q`, 540, 700, 520, "#fff0b0", 0.45)}
</>, front: <><MatBan mau={toi ? "#a87858" : "#c9824e"} />{!toi && <g transform="translate(-60 60)">{hinh("M20 1160 H236 L224 1262 H34Z", "#5a6a9a")}{rc(6, 1144, 244, 28, "#7a8aba", 12, 8)}{ci(128, 1132, 16, "#ffd45e", 7)}</g>}</> });
/** Ca xom luc khuya: den tat tung nha, nha minh (giua) cuoi cung. Khong co nguoi. */
const xomTat: Fn = (f) => { const tat = (i: number) => f > 8 + i * 6; const NHA = [[-40, 760, 0], [860, 720, 1], [170, 620, 2], [690, 600, 3], [400, 780, 5]] as const; return { back: <>
  <Nen id="xtt" a="#1a1c4c" b="#5a5aa0" />{sao(f, 26, 520)}{quang("xttr", 830, 330, 260, "#fff0b8", 0.7)}{ci(830, 330, 66, "#fff6cf", 0)}
  {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{rc(i * 200 - 60, 700 + (i % 2) * 70, 190, 600, "#2e3070", 4, 0)}</g>)}
  {NHA.map(([x, y, i]) => { const s = !tat(i), minh = i === 5, w = minh ? 330 : 270; return <g key={i}>{rc(x, y, w, 620, minh ? "#d88a7a" : ["#6a70b0", "#7a68a8", "#5a78a8", "#80709c"][i % 4], 6, 10)}{hinh(`M${x - 34} ${y + 10} L${x + w / 2} ${y - 130} L${x + w + 34} ${y + 10}Z`, minh ? "#b8506a" : "#40407c")}
    {[0, 1].map((k) => <g key={k}>{s && ci(x + w * (0.28 + k * 0.44), y + 130, 84, "#ffe08a44", 0)}{rc(x + w * (0.28 + k * 0.44) - 44, y + 80, 88, 100, s ? "#ffe08a" : "#23244e", 8, 8)}{net(`M${x + w * (0.28 + k * 0.44)} ${y + 80} v100`, LINE, 6)}</g>)}
    {rc(x + w / 2 - 50, y + 270, 100, 200, s ? "#c88a5a" : "#3a3458", 8, 8)}{minh && heart(x + w / 2, y + 30, 22, "#ffd0d8")}</g>; })}
</>, front: <>{rc(-20, 1250, 1120, 700, "#3a3c70", 0, 9)}<path d="M430 1254 H700 L860 1940 H260Z" fill="#54568c" /><rect width={1080} height={1920} fill="#0a0a2a" opacity={0.42 * sm((f - 38) / 5)} /></> }; };
/** Ban com thap nen. Noi com dan bang keo nam giua. */
const banNen: Fn = (f) => ({ back: tuongCom(f), front: <>
  <defs><radialGradient id="nenq" gradientUnits="userSpaceOnUse" cx={540} cy={1010} r={820}><stop offset="0" stopColor="#ffb050" stopOpacity={0.12} /><stop offset="0.5" stopColor="#2a1840" stopOpacity={0.4} /><stop offset="1" stopColor="#140c2c" stopOpacity={0.86} /></radialGradient></defs>
  <MatBan mau="#9a6240" />{monAn(f, false)}<Noi f={f} x={540} y={1425} k={0.8} keo /><rect width={1080} height={1920} fill="url(#nenq)" />
  <g transform="translate(540 1212)">{quang("nenl", 0, -160, 190, "#ffe08a", 0.8)}{rc(-20, -110, 40, 120, "#fff6e0", 8, 8)}{net("M0 -112 V-126", LINE, 6)}<path transform={`rotate(${Math.sin(f * 0.4) * 6}) scale(${1 + Math.sin(f * 0.7) * 0.06})`} d="M0 -206 Q34 -158 0 -122 Q-34 -158 0 -206Z" fill="#ffb03a" stroke="#e8703a" strokeWidth={6} />{ci(0, -146, 9, "#fff6b0", 0)}</g>
</> });
const noi: P = (f, lf, a) => <Noi f={f} x={540} y={1275} den={a === "sang" || a === "khoi" || (a === "bat!" && lf > 6) || (a === "bat") || (a === "tat!" && lf < 7)} khoi={a === "khoi"} />;
const noiMo: P = (f) => <Noi f={f} x={540} y={1352} k={1.2} mo />;
const napNoi: P = (_f) => <g transform="translate(925 1140) rotate(24)">{hinh("M-120 30 Q-108 -46 0 -50 Q108 -46 120 30Z", "#fff4ec")}{rc(-26, -72, 52, 26, "#e86a7a", 10, 7)}</g>;
/** Chen khong va doi dua Bo cam. */
const chenDua: P = () => <g>{day("M196 1060 L250 1180 M232 1050 L262 1180", "#e8b060", 8)}{hinh("M160 1150 H330 Q322 1240 274 1250 H216 Q168 1240 160 1150Z", "#fff")}{net("M172 1182 H318", "#6a9ad8", 9)}</g>;
/** Bung reo. */
const otOt2: P = (f, lf) => <g>{[[170, 1130, -8, 0], [760, 1140, 8, 22]].map(([x, y, g, d], i) => lf > d && <g key={i} transform={`rotate(${g + Math.sin(f * 0.7 + i) * 5} ${x} ${y})`}>{tx(x + 70, y, 76, "ỌT ỌT", "#fff3b0", "#5a2a1a")}</g>)}</g>;
/** Doi dua gap ca luc an duoi nen. */
const gapCa: P = (f) => <g>{[[330, 1], [750, -1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${1130 + Math.sin(f * 0.2 + i * 2) * 14})`}>{day(`M${s * 8} 70 L${-s * 40} -40 M${s * 30} 66 L${-s * 24} -44`, "#e8b060", 7)}<g transform={`translate(${-s * 34} -52) scale(${s * 0.36} 0.4)`}>{ca}</g></g>)}</g>;

// =============================== LOP TOI VA MAT SANG (38, 39, 41)
const toi: P = (_f, lf, a) => <rect width={1080} height={1920} fill="#0c0e34" opacity={a === "!" ? 0.7 * sm(lf / 4) : a === "nhe" ? 0.42 : 0.7} />;
/** Hai con mat sang trong toi, ve chong len mat that. trai | phai | giua | len. */
const matToi: P = (f, _lf, a) => { const [x, y] = ({ trai: [-22, 0], phai: [22, 0], len: [0, -24], xuong: [0, 26] } as Record<string, [number, number]>)[a] ?? [0, 0]; const nhay = f % 70 > 66 ? 0.1 : 1; return <g>{[-74, 74].map((s) => <g key={s} transform={`translate(${s} 0) scale(1 ${nhay})`}><ellipse rx={60} ry={65} fill="#fff" stroke={LINE} strokeWidth={7} /><ellipse cx={x} cy={y} rx={18} ry={21} fill="#3d2018" />{ci(x - 6, y - 8, 7, "#fff", 0)}</g>)}</g>; };

// =============================== TAP 39: QUA NHAC NHA BEN
const MD = ["#ff5a9a", "#5ad0ff", "#ffe05a", "#8a6aff"];
const giuongNen = (f: number, id: string, a: string, b: string, go: string, on: boolean) => <>
  <Nen id={id} a={a} b={b} tuong="mat" /><CuaSo f={f} x={630} y={320} w={320} h={270} troi="dem" rem="#5a9ab8" />
  {on && <><rect x={630} y={320} width={320} height={270} rx={14} fill={MD[Math.floor(f / 8) % 4]} opacity={0.5} />{quang(`${id}n`, 790, 455, 460, MD[Math.floor(f / 8) % 4], 0.4)}{net("M790 320 V590 M630 455 H950", LINE, 9)}</>}
  {hinh("M50 1340 V840 Q50 690 220 690 Q540 600 860 690 Q1030 690 1030 840 V1340Z", go, 11)}{[200, 370, 540, 710, 880].map((x) => <g key={x}>{rc(x - 16, 740, 32, 520, "#ffffff22", 14, 0)}</g>)}
</>;
const phongOn: Fn = (f) => ({ back: giuongNen(f, "pon", "#6a7ac0", "#8a78b8", "#7a5a8a", true), front: null });
const phongIm: Fn = (f) => ({ back: giuongNen(f, "pim", "#6a7ac0", "#8a78b8", "#7a5a8a", false), front: null });
/** Khung hinh tren tuong: rung theo nhac | yen | roi! */
const khungTuong: P = (f, lf, a) => { const k = a === "roi!" ? Math.max(0, lf - 5) : a === "roi" ? 60 : 0; return <g transform={`translate(${a === "rung" ? Math.sin(f * 2.1) * 6 : 0} ${k * k * 1.6}) rotate(${a === "rung" ? Math.sin(f * 1.7) * 7 : k * 3} 230 400)`}>{net("M230 356 L150 400 M230 356 L310 400", LINE, 6)}<KhungAnh x={120} y={396} w={220} h={170} mau="#cfe4ff" /></g>; };
/** Hai cai goi bit tai (theo dau). */
const goiBit: P = (f) => <g>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 226} 0) rotate(${s * 8 + Math.sin(f * 0.8) * 3})`}>{hinh("M-54 -128 Q0 -146 54 -128 Q78 0 54 128 Q0 146 -54 128 Q-78 0 -54 -128Z", "#fff")}{net(`M${s * 26} -92 Q${s * 40} 0 ${s * 26} 92`, "#d8d8f0", 10)}</g>)}</g>;
const notNhac: P = (f) => <g>{[0, 1, 2, 3, 4].map((i) => { const k = mod(f * 0.018 + i / 5, 1), x = 760 - k * 640 + Math.sin(k * 9 + i) * 30, y = 520 - Math.sin(k * 3.1) * 180; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f * 0.2 + i) * 14})`} opacity={Math.min(1, (1 - k) * 4)}>{net("M0 0 V-74 M0 -74 q34 6 40 34", LINE, 22)}{net("M0 0 V-74 M0 -74 q34 6 40 34", MD[i % 4], 10)}<ellipse cx={-14} cy={4} rx={22} ry={16} transform="rotate(-20 -14 4)" fill={MD[i % 4]} stroke={LINE} strokeWidth={7} /></g>; })}</g>;
/** Tieng loa vong qua cua so. */
const loaVong: P = (f) => <g>{[0, 1, 2].map((i) => { const k = mod(f / 26 + i / 3, 1); return <g key={i} opacity={1 - k}>{net(`M${640 - k * 170} ${400 - k * 40} Q${590 - k * 220} ${456} ${640 - k * 170} ${512 + k * 40}`, "#fff", 12)}</g>; })}</g>;
/** Nut that men o co Bo (di voi capeH). */
const nutMen: P = () => <g>{hinh("M286 1040 L222 1010 Q206 1050 226 1086Z M286 1040 L356 1010 Q372 1050 352 1086Z", "#e8607a", 8)}{ci(288, 1046, 22, "#ff8aa0", 7)}</g>;
/** Goi om kep ben tay trai Mit. */
const gKep: P = (_f, _lf, a) => <g transform={a === "dung" ? "translate(1000 1130) rotate(8)" : "translate(676 1150) rotate(-10)"}>{hinh("M-58 -130 Q0 -152 58 -130 Q82 0 58 130 Q0 152 -58 130 Q-82 0 -58 -130Z", "#fff4c8")}{heart(0, -10, 24, "#ff9ab0")}</g>;
/** Toc roi (theo dau). */
const tocRoi: P = () => <g>{net("M-60 -196 q-30 -34 -64 -30 M-20 -204 q-10 -46 -44 -66 M22 -204 q14 -44 48 -56 M66 -194 q34 -26 66 -14 M-112 -170 q-40 -18 -66 0", LINE, 11)}</g>;
/** Cong nha ben. Cua o giua la dao cu cuaBen. */
const congBen = (id: string, sang: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a={sang ? "#ffb89a" : "#16184a"} b={sang ? "#ffeec0" : "#4a4a98"} />{sang ? <>{quang(`${id}s`, 900, 420, 360, "#fff0a0", 0.9)}{ci(900, 420, 70, "#fff3b0", 0)}</> : sao(f, 22, 420)}
  {[[-60, 500], [820, 470]].map(([x, y], i) => <g key={i}>{rc(x, y, 320, 800, sang ? ["#d8b8c8", "#c8c0dc"][i] : ["#3a3c7c", "#444088"][i], 4, 8)}{hinh(`M${x - 30} ${y + 8} L${x + 160} ${y - 130} L${x + 350} ${y + 8}Z`, sang ? "#a8788a" : "#2c2c64", 8)}{[0, 1].map((k) => <g key={k}>{rc(x + 56 + k * 124, y + 50, 84, 96, sang ? "#8a90b8" : "#24255a", 8, 7)}</g>)}</g>)}
  {rc(262, 380, 556, 860, sang ? "#ffd8a0" : "#7a5a98", 6, 10)}{hinh("M216 392 L540 190 L864 392Z", sang ? "#e8806a" : "#50387a", 11)}
  {rc(400, 392, 280, 120, sang ? "#c8d8e8" : MD[Math.floor(f / 7) % 4], 12, 9)}{net("M540 392 V512", LINE, 8)}{!sang && quang(`${id}n`, 540, 450, 330, MD[Math.floor(f / 7) % 4], 0.6)}
  {rc(-20, 1236, 1120, 700, sang ? "#d8b898" : "#4a4678", 0, 9)}{rc(330, 1206, 420, 60, sang ? "#f0d8b8" : "#6a6090", 8, 9)}{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.35}>{net(`M${-20 + i * 330} 1330 h240 M${120 + i * 330} 1440 h240 M${-60 + i * 330} 1620 h240`, LINE, 6)}</g>)}
</>, front: null });
/** Cua nha ben: dong | mo! / mo (anh den mau hat ra) | bang (dong, treo bang CHO TUI NGU). */
const cuaBen: P = (f, lf, a) => { const k = a === "mo!" ? sm((lf - 9) / 8) : a === "mo" ? 1 : 0, c = MD[Math.floor(f / 7) % 4]; return <g>{rc(400, 546, 280, 664, "#3a2450", 8, 11)}
  {k > 0 && <><rect x={406} y={552} width={268} height={652} fill={c} opacity={0.85 * k} />{net("M540 552 V600", LINE, 6)}{ci(540, 646, 48, "#e0e4f4", 7)}{net("M496 632 H584 M494 660 H586 M524 602 V690 M556 602 V690", "#8a90c0", 5)}{[0, 1, 2, 3].map((i) => <g key={i} opacity={k}>{ci(450 + mod(i * 61 + f * 3, 190), 740 + i * 100, 17, "#ffffffaa", 0)}</g>)}</>}
  {k < 1 && <g transform={`translate(680 0) scale(${1 - k * 0.86} 1) translate(-680 0)`}>{rc(400, 546, 280, 664, "#b8704a", 8, 11)}{rc(434, 700, 212, 200, "#c8845a", 8, 7)}{rc(434, 940, 212, 220, "#c8845a", 8, 7)}{ci(438, 920, 17, "#ffd45e", 6)}</g>}
  {a === "bang" && <g transform={`rotate(${Math.sin(f * 0.15) * Math.max(0, 7 - lf * 0.08)} 540 560)`}>{net("M540 552 L440 590 M540 552 L640 590", LINE, 7)}{rc(400, 584, 280, 84, "#fff8e0", 10, 9)}{tx(540, 644, 42, "CHO TUI NGỦ", "#e8405f", "#fff")}</g>}</g>; };
/** Anh den mau tu trong nha hat len nguoi dung ben trai cua. */
const anhMau: P = (f, lf) => <g opacity={sm((lf - 9) / 8)}><defs><linearGradient id="amg" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stopColor={MD[Math.floor(f / 7) % 4]} stopOpacity={0.3} /><stop offset="1" stopColor={MD[Math.floor(f / 7) % 4]} stopOpacity={0} /></linearGradient></defs><path d="M400 560 L120 620 V1300 L400 1200Z" fill="url(#amg)" /><path d="M400 1206 H680 L560 1420 H60Z" fill={MD[Math.floor(f / 7) % 4]} opacity={0.35} /></g>;
/** Cua so ca xom bat den lan luot. */
const denXom: P = (_f, lf) => <g>{[[-4, 550], [120, 550], [876, 520], [1000, 520]].map(([x, y], i) => lf > 34 + i * 7 && <g key={i}>{ci(x + 42, y + 48, 80, "#fff0a055", 0)}{rc(x, y, 84, 96, "#ffe05a", 8, 7)}{net(`M${x + 42} ${y} v96`, LINE, 6)}</g>)}</g>;
const phongKara: Fn = (f) => ({ back: <>
  <Nen id="pka" a="#4a2a7a" b="#a84a9a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M540 240 L${-200 + i * 480 + Math.sin(f * 0.06 + i) * 160} 1300 h200Z`} fill={MD[i]} opacity={0.22} />)}
  {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={mod(i * 173 + f * 2.4, 1140) - 30} cy={300 + (i * 137) % 900} r={15 + (i % 3) * 6} fill={MD[i % 4]} opacity={0.35} />)}
  {net("M540 0 V150", LINE, 8)}{ci(540, 206, 66, "#e0e4f4", 9)}{[-34, 0, 34].map((d) => <g key={d} opacity={0.5}>{net(`M${540 + d + Math.sin(f * 0.1) * 6} ${206 - Math.sqrt(3600 - d * d)} V${206 + Math.sqrt(3600 - d * d)} M${540 - Math.sqrt(3600 - d * d)} ${206 + d} H${540 + Math.sqrt(3600 - d * d)}`, "#8a90c0", 5)}</g>)}
  {rc(230, 312, 620, 300, "#2a2438", 22, 12)}{rc(254, 336, 572, 252, "#3a5ad8", 10, 6)}{tx(540, 500, 124, "12 ĐIỂM", "#ffe05a", "#1a1a4a")}{tx(540, 562, 44, "THUA CẢ CON DẾ", "#fff", "#1a1a4a")}
  {[60, 1020].map((x) => <g key={x}>{rc(x - 90, 560, 180, 640, "#3a3448", 16, 11)}{ci(x, 720, 62 + Math.abs(Math.sin(f * 0.3)) * 5, "#6a6488", 9)}{ci(x, 720, 24, "#2a2438", 6)}{ci(x, 960, 74 + Math.abs(Math.sin(f * 0.3)) * 7, "#6a6488", 9)}{ci(x, 960, 30, "#2a2438", 6)}</g>)}
  <San mau="#7a4a9a" /><Tham mau="#e85a9a" nhat="#ffb0d0" />
</>, front: null });
const Mic: React.FC<{ x: number; y: number; g?: number; k?: number }> = ({ x, y, g = 0, k = 1 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{hinh("M-24 -10 H24 L16 130 H-16Z", "#4a4468")}{ci(0, -44, 46, "#c8cce0", 9)}{net("M-34 -60 Q0 -40 34 -60 M-40 -34 Q0 -12 40 -34 M0 -88 V-2", "#7a80a0", 5)}{rc(-28, -14, 56, 18, "#ffd45e", 6, 6)}{ci(0, 50, 9, "#ff5a5a", 4)}</g>;
/** chung = hai dua gianh, o giua; bo = tren tay Bo (@bo), keu = Bo dua len mieng. */
const mic: P = (f, _lf, a) => a === "chung" ? <Mic x={540 + Math.sin(f * 0.5) * 22} y={1050} g={Math.sin(f * 0.5) * 12} k={1.1} /> : a === "keu" ? <Mic x={452} y={1056} g={-24} /> : <Mic x={440} y={1120} g={16} />;

// =============================== TAP 40: LUI CHUT NUA CHONG
const huong = (x: number, y: number, k: number, g = 0) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{day("M0 60 Q8 200 0 520", "#5aa04a", 18)}{hinh("M4 260 Q90 200 140 260 Q80 320 4 280Z M-2 360 Q-90 300 -140 360 Q-80 420 -2 384Z", "#7ac05a", 8)}{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} transform={`rotate(${i * 30})`} cx={0} cy={-84} rx={26} ry={48} fill={i % 2 ? "#ffd23a" : "#ffbe2a"} stroke={LINE} strokeWidth={6} />)}{ci(0, 0, 56, "#8a5a34", 8)}{[[-18, -12], [16, -16], [0, 14], [-24, 18], [26, 12]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#5a3820" />)}</g>;
const vuonHoa: Fn = (f) => ({ back: <>
  <Nen id="vhd" a="#8ad8f8" b="#fff6cc" />{quang("vhdm", 850, 330, 300, "#fff3a0", 0.9)}{ci(850, 330, 74, "#ffe36a", 0)}{[0, 1].map((i) => <g key={i}>{el(230 + i * 380 + Math.sin(f * 0.02 + i) * 24, 370 + i * 50, 120, 32, "#fff", 0)}{el(280 + i * 380 + Math.sin(f * 0.02 + i) * 24, 346 + i * 50, 66, 36, "#fff", 0)}</g>)}
  <path d="M-10 760 Q240 600 520 720 Q800 610 1090 730 V1300 H-10Z" fill="#b8e0a0" /><path d="M-10 860 Q300 760 600 850 Q860 780 1090 860 V1300 H-10Z" fill="#8acc7a" />
  {Array.from({ length: 13 }).map((_, i) => <g key={i} opacity={0.75}>{ci(i * 90, 850 + (i % 3) * 22, 28, "#ffd23a", 5)}{ci(i * 90, 850 + (i % 3) * 22, 11, "#8a5a34", 0)}</g>)}
  {[[40, 720, 0.92], [190, 620, 0.98], [1030, 740, 0.9], [600, 800, 0.66]].map(([x, y, k], i) => <g key={i}>{huong(x, y, k, Math.sin(f * 0.05 + i) * 3)}</g>)}
  {rc(-20, 1210, 1120, 740, "#9ad07a", 0, 8)}<path d="M330 1216 H900 L1100 1940 H120Z" fill="#e8cc98" />{[[80, 1330], [990, 1300], [60, 1600], [1010, 1560]].map(([x, y], i) => <g key={i}>{net(`M${x} ${y} q-12 -30 -26 -40 M${x} ${y} v-50 M${x} ${y} q12 -30 26 -40`, "#5aa04a", 10)}</g>)}
</>, front: <>{[[-10, 1190, 0.72], [130, 1290, 0.6]].map(([x, y, k], i) => <g key={i}>{huong(x, y, k, Math.sin(f * 0.05 + i * 2) * 4)}</g>)}</> });
const Ong: React.FC<{ f: number; x: number; y: number; k?: number; s?: number }> = ({ f, x, y, k = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${k * s} ${k})`}>{[-24, 14].map((g, i) => <ellipse key={i} transform={`rotate(${g + Math.sin(f * 1.6) * 14} 0 -20)`} cx={i * 14 - 6} cy={-46} rx={18} ry={32} fill="#e8f6ff" stroke={LINE} strokeWidth={5} />)}<ellipse rx={46} ry={33} fill="#ffd23a" stroke={LINE} strokeWidth={7} />{net("M-6 -30 V30 M-26 -24 V24", LINE, 11)}{ci(24, -6, 7, LINE, 0)}{net("M18 10 q8 8 16 0", LINE, 5)}{net("M-46 0 l-16 0", LINE, 8)}</g>;
/** dau = mot con tren dau (@bo) | bay! = ca bay tu bui hoa vot ra | ruot = ruot theo hai dua. */
const ong: P = (f, lf, a) => a === "dau" ? <Ong f={f} x={250} y={636 + Math.sin(f * 0.2) * 5} /> : <g>{Array.from({ length: 8 }).map((_, i) => { if (a === "ruot") return <Ong key={i} f={f + i} x={90 + (i % 4) * 120 + Math.sin(f * 0.4 + i) * 26} y={560 + Math.floor(i / 4) * 80 + Math.cos(f * 0.5 + i * 2) * 34} k={0.85} />; const k = sm((lf - 6 - i * 2) / 16), g = -2.9 + i * 0.36; return k > 0 && <Ong key={i} f={f + i} x={190 + Math.cos(g) * 330 * k + Math.sin(f * 0.5 + i) * 14} y={1000 + Math.sin(g) * 540 * k} k={0.5 + 0.4 * k} s={i > 4 ? 1 : -1} />; })}</g>;
/** Mat hoa che truoc nguc Bo khi lot vo bui. */
const buiHoa: P = (f) => <g>{[[90, 1130, 0.62], [270, 1180, 0.66], [440, 1150, 0.58]].map(([x, y, k], i) => <g key={i}>{huong(x, y, k, Math.sin(f * 0.6 + i * 2) * 8)}</g>)}</g>;
const vienCo = (f: number, id: string, chay: boolean): SetOut => { const o = chay ? f * 22 : 0; return { back: <>
  <Nen id={id} a="#9ae0f0" b="#fff2d8" />{[0, 1, 2].map((i) => <g key={i}>{el(mod(i * 420 - o * 0.1 + 100, 1300) - 110, 340 + i * 44, 110, 30, "#fff", 0)}</g>)}
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{ci(mod(i * 210 - o * 0.3, 1470) - 190, 760, 170, i % 2 ? "#b0e0a8" : "#a0d8a0", 0)}</g>)}
  {[0, 1, 2, 3].map((i) => { const x = mod(i * 380 - o * 0.7 + (chay ? 0 : 200), 1520) - 220; return <g key={i}>{rc(x - 20, 760, 40, 440, "#a8784a", 8, 8)}{ci(x, 660, 150, "#6ac07a", 9)}{ci(x - 50, 610, 44, "#8ad494", 0)}{ci(x + 60, 700, 26, "#8ad494", 0)}</g>; })}
  {rc(-20, 1190, 1120, 760, "#a8d88a", 0, 8)}{rc(-20, 1270, 1120, 330, "#f0d8b0", 0, 8)}{Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={mod(i * 190 - o, 1330) - 120} cy={1330 + (i % 3) * 90} rx={26} ry={9} fill="#d8b888" />)}
</>, front: null }; };
const congVienChay: Fn = (f) => vienCo(f, "cvc", true);
/** Cong vien co xe kem ben TRAI, sau lung Bo. */
const congVien: Fn = (f) => { const n = vienCo(f, "cv", false); return { back: <>{n.back}
  {rc(-60, 960, 330, 290, "#ffb0c8", 18, 11)}{rc(-60, 1040, 330, 40, "#fff", 0, 7)}{ci(30, 1280, 56, "#5a5068", 11)}{ci(30, 1280, 20, "#e8e8f0", 7)}{ci(210, 1280, 56, "#5a5068", 11)}{ci(210, 1280, 20, "#e8e8f0", 7)}
  {net("M-20 960 V440 M240 960 V440", LINE, 20)}{net("M-20 960 V440 M240 960 V440", "#fff", 8)}{hinh("M-70 450 Q110 270 290 450Z", "#ff7a9a", 11)}{hinh("M20 446 Q60 330 110 300 Q160 330 200 446Z", "#fff", 7)}{[-40, 30, 110, 190, 260].map((x) => ci(x, 452, 24, "#fff", 7))}
  <g transform="translate(120 600)">{hinh("M-36 -10 L0 90 L36 -10Z", "#e8b060")}{ci(0, -34, 46, "#fff0f4", 9)}</g></>, front: null }; };
/** Cay kem up nguoc tren dau (theo dau). ! = vua lat xuong. */
const kemUp: P = (_f, lf, a) => { const k = a === "!" ? sm((lf - 8) / 7) : 1; return k <= 0 ? null : <g transform={`translate(${lerp(-150, -20, k)} ${lerp(-420, 0, k * k)}) rotate(${lerp(-150, 8, k)} 0 -230)`}>{hinh("M-150 -140 Q-146 -238 0 -244 Q146 -238 150 -140 Q134 -100 116 -140 Q94 -84 66 -140 Q40 -106 14 -140 Q-16 -76 -48 -140 Q-80 -104 -104 -140 Q-132 -96 -150 -140Z", "#ffd0dc")}{hinh("M-62 -232 L0 -400 L62 -232Z", "#e8b060")}{net("M-34 -262 L16 -356 M34 -262 L-16 -356", "#b8804a", 6)}{ci(-60, -196, 7, "#ff5a8a", 0)}{ci(40, -186, 7, "#5ab0ff", 0)}{ci(-4, -166, 7, "#ffd23a", 0)}</g>; };
const nuocNho: P = (f) => <g>{[[-190, -90, 0], [-90, -190, 0.4], [120, -170, 0.7], [210, -40, 0.2]].map(([x, y, p], i) => { const k = mod(f / 34 + p, 1); return <g key={i} opacity={1 - k} transform={`translate(${x * (1 + k * 0.14)} ${y + k * 150})`}>{hinh("M0 -26 Q22 8 0 18 Q-22 8 0 -26Z", "#9ad8ff", 5)}</g>; })}</g>;
/** Dien thoai Bo gio len chup (mat lung may quay ra). chop! = nhay den. */
const dtChup: P = (_f, lf, a) => <g transform="translate(500 1062) rotate(8)">{rc(-44, -84, 88, 168, "#4a5a8a", 18, 9)}{rc(-32, -72, 34, 46, "#2a2438", 10, 5)}{ci(-15, -58, 8, "#8ad0ff", 0)}{a === "chop!" && lf < 8 && ci(-15, -58, 70 - lf * 7, "#ffffffcc", 0)}</g>;
/** Nhu dtChup nhung ve SAU lung va sau mep cau, dung luc Bo rot xuong ao. */
const dtRoi: P = () => <g><NetTay d="M344 1110 Q420 1170 474 1086" x={474} y={1086} mau={NAU} />{dtChup(0, 0, "")}</g>;
/** Mep cau ao buoi chieu: ben TRAI la nuoc, cau tu x=250. Bo dung o [420,...]. */
const mepCau: Fn = (f) => { const n = SETS3.aoChieu(f); return { back: n.back, front: <>
  <defs><linearGradient id="mcn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a878" /><stop offset="1" stopColor="#b85a68" /></linearGradient></defs>
  <path d={`M-20 1300 ${Array.from({ length: 8 }).map((_, i) => `q35 ${Math.sin(f * 0.12 + i) * 9 - 14} 70 0`).join(" ")} V1940 H-20Z`} fill="url(#mcn)" stroke={LINE} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.6} transform={`translate(${Math.sin(f * 0.05 + i) * 18} ${1390 + i * 120})`}>{net("M20 0 q30 -14 60 0 t60 0", "#ffe0c0", 7)}</g>)}
  {rc(296, 1330, 40, 620, "#8a5438", 6, 9)}{rc(250, 1240, 900, 96, "#c07a50", 10, 10)}{rc(280, 1336, 860, 620, "#a8643e", 0, 9)}{[0, 1, 2, 3].map((i) => <g key={i}>{net(`M290 ${1470 + i * 130} H1090`, "#7a4a2a", 7)}</g>)}{[420, 600, 780, 960].map((x) => <g key={x}>{net(`M${x} 1246 V1330`, "#7a4a2a", 7)}</g>)}
  <rect width={1080} height={1920} fill="#ff9a4a" opacity={0.1} /></> }; };
/** Toe nuoc, roi canh tay Bo gio dien thoai khoi mat nuoc. */
const tayNoi: P = (f, lf0, a) => { const lf = a === "yen" ? lf0 + 24 : lf0; const k = sm((lf - 6) / 12), y = 1330 - 270 * k + Math.sin(f * 0.15) * 6; return <g><clipPath id="tnc"><rect x={-20} y={0} width={1100} height={1306} /></clipPath><g clipPath="url(#tnc)">{net(`M150 1420 Q120 ${y + 160} 160 ${y + 40}`, LINE, 24)}{net(`M150 1420 Q120 ${y + 160} 160 ${y + 40}`, NAU, 9)}<g transform={`translate(172 ${y - 40}) rotate(10)`}>{rc(-46, -88, 92, 176, "#4a5a8a", 18, 9)}{rc(-33, -74, 36, 48, "#2a2438", 10, 5)}{ci(-15, -58, 9, "#8ad0ff", 0)}{lf > 30 && lf < 38 && ci(-15, -58, 90 - (lf - 30) * 9, "#ffffffdd", 0)}</g>{ci(160, y + 44, 30, NAU, 9)}</g>
  {el(160, 1318, 92 + Math.sin(f * 0.2) * 8, 17, "#ffe0c0aa", 0)}{[0, 1, 2].map((i) => { const b = mod(f / 30 + i / 3, 1); return <g key={i} opacity={1 - b}>{ci(60 + i * 90, 1340 - b * 60, 12 + i * 3, "#fff4e8", 5)}</g>; })}
  {lf < 12 && Array.from({ length: 9 }).map((_, i) => { const t = lf / 12, g = -2.8 + i * 0.3; return <g key={i} opacity={1 - t}>{ci(160 + Math.cos(g) * 230 * t, 1300 + Math.sin(g) * 300 * t + t * t * 120, 18, "#fff0e0", 5)}</g>; })}</g>; };
/** Can tam hinh: Mit cuoi hip mat, nhin tu duoi nuoc len. Khong co nhan vat khac. */
const anhCuoi: Fn = (f) => ({ back: <>
  <Nen id="ac" a="#e8c8e8" b="#a890c8" />
  <g transform={`rotate(-3 540 900) translate(540 880) scale(${1 + Math.min(f, 80) * 0.0008}) translate(-540 -880)`}>{rc(110, 330, 860, 1130, "#fff", 18, 11)}<clipPath id="acp"><rect x={156} y={376} width={768} height={940} rx={8} /></clipPath><g clipPath="url(#acp)">
    <rect x={150} y={370} width={780} height={950} fill="#ff9a6a" /><rect x={150} y={370} width={780} height={500} fill="#ffb87a" /><circle cx={760} cy={560} r={300} fill="#ffe08a" opacity={0.6} />{ci(760, 560, 96, "#fff3b0", 0)}<g transform="rotate(9 540 860)"><Nguoi ai="w" x={500} y={840} sc={1.28} mat="happy" may="up" mo={0.75} tilt={-8} /></g>
    {hinh("M130 1250 Q230 1200 330 1246 T540 1240 T760 1250 T960 1230 V1340 H130Z", "#7ab8d8")}{[[230, 470, 1.3], [860, 900, 1], [250, 1080, 0.9], [880, 1130, 1.2]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>{hinh("M0 -26 Q22 8 0 18 Q-22 8 0 -26Z", "#c8ecff", 5)}</g>)}</g>
    {heart(540, 1388, 34, "#ff8aa8")}</g>{[[130, 300], [950, 380], [960, 1480], [120, 1500]].map(([x, y], i) => <g key={i}>{lap(f, x, y, 1.2, i)}</g>)}
</>, front: null });
/** Phong ngu buoi toi, giuong nhin ngang: Bo ngoi truoc, Mit ngoi sau. */
const phongSay: Fn = (f) => ({ back: <>
  <Nen id="psy" a="#ffd8c8" b="#e8a0a0" tuong="mat" /><CuaSo f={f} x={100} y={320} w={280} h={260} troi="dem" rem="#8a9ad8" /><KhungAnh x={470} y={360} w={200} h={160} mau="#d8f0d0" /><DenTha x={860} y={310} mau="#ffb03a" /><San mau="#c08a78" />{quang("psyq", 860, 620, 460, "#fff0b0", 0.5)}
  {hinh("M700 1300 V640 Q880 560 1100 640 V1300Z", "#a8683e", 11)}{hinh("M660 1040 Q860 960 1090 1040 V1230 H660Z", "#fff")}
</>, front: <>{hinh("M-20 1262 Q540 1226 1100 1262 V1440 H-20Z", "#8ab8e0", 10)}{net("M-20 1300 Q540 1266 1100 1300", "#fff", 22)}{rc(-20, 1430, 1120, 90, "#a8683e", 8, 10)}</> });
const khanDau: P = (f) => <g transform={`rotate(${Math.sin(f * 0.7) * 6} 290 740)`}>{hinh("M110 800 Q120 640 290 634 Q460 640 470 800 L492 900 Q440 880 424 800 Q290 712 156 800 Q140 880 88 900Z", "#fff6d8")}{net("M170 708 Q290 656 410 708", "#ffb07a", 17)}</g>;
/** Khan trum kin hai dua, chi chua hai cai dau. ! = vua khep lai. (Bo [430,1000,.9], Mit [690,820,.92]) */
const khanOm: P = (f, lf, a) => { const k = a === "!" ? sm((lf - 14) / 16) : 1, r = lerp(170, 0, k); return <g opacity={Math.min(1, k * 3)}>{hinh(`M${170 - r} 1440 Q${170 - r} 1230 ${290 - r} 1182 Q430 1236 560 1184 Q600 1070 672 1036 Q740 1062 792 1036 Q${900 + r} 1070 ${926 + r} 1240 L${950 + r} 1440Z`, "#fff6d8", 10)}{net(`M${214 - r} 1390 H${930 + r}`, "#ffb07a", 22)}{net("M560 1200 Q590 1290 570 1360 M330 1220 Q310 1290 330 1350 M800 1130 Q830 1240 810 1350", "#e0cfa8", 8)}{heart(700, 1270 + Math.sin(f * 0.1) * 3, 26, "#ff9ab0")}</g>; };
/** Dien thoai nam tren nem truoc mat Bo, hinh Mit. */
const dtNem: P = () => <g transform="translate(150 1290) rotate(-12)">{rc(-56, -92, 112, 176, "#4a5a8a", 18, 9)}{rc(-44, -78, 88, 148, "#ffb87a", 8, 5)}<g transform="translate(0 -10)">{ci(0, 0, 32, TIM, 6)}{net("M-16 -2 q6 -10 12 0 M4 -2 q6 -10 12 0 M-10 12 q10 10 20 0", LINE, 5)}{hinh("M0 -30 L-20 -44 V-22Z M0 -30 L20 -44 V-22Z", "#ffd45e", 5)}</g></g>;

// =============================== TAP 41: MOT CON MUOI
/** Con muoi to bang trai chanh, mat tron. */
const Muoi: React.FC<{ f: number; x: number; y: number; k?: number; ngu?: boolean; g?: number; s?: number }> = ({ f, x, y, k = 1, ngu, g = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k * s} ${k})`}>
  {[-1, 1].map((i) => <ellipse key={i} transform={`rotate(${i * 34 + (ngu ? 0 : Math.sin(f * 1.9) * 20)} 6 -16)`} cx={6 + i * 6} cy={-60} rx={20} ry={44} fill="#e4f4ff" stroke={LINE} strokeWidth={5} opacity={0.94} />)}
  {net("M-6 26 l-14 34 M10 28 l0 36 M24 22 l16 32", LINE, 6)}
  <ellipse cx={34} cy={12} rx={44} ry={23} transform="rotate(16 34 12)" fill="#8a90b0" stroke={LINE} strokeWidth={7} />{net("M36 -6 l-5 34 M56 2 l-6 30", "#e8ecf8", 7)}
  {net("M-46 16 L-84 34", LINE, 8)}{ci(-20, 0, 38, "#9aa2c4", 7)}
  {ngu ? net("M-46 0 q10 11 20 0 M-14 0 q10 11 20 0", LINE, 6) : <>{ci(-34, -8, 17, "#fff", 5)}{ci(-4, -8, 17, "#fff", 5)}{ci(-36, -6, 8, LINE, 0)}{ci(-6, -6, 8, LINE, 0)}</>}
  {ci(-44, 16, 6, "#ff9ab0", 0)}{ci(8, 16, 6, "#ff9ab0", 0)}{net("M-28 -36 q-6 -20 -20 -24 M-10 -37 q2 -20 14 -26", LINE, 5)}
</g>;
/** x_y = lo lung | x_y_x2_y2! = bay tu dau toi dau. */
const muoi: P = (f, lf, a) => { const n = a.replace("!", "").split("_").map(Number), k = n.length > 2 ? sm(lf / 14) : 0; const x = lerp(n[0], n[2] ?? n[0], k), y = lerp(n[1], n[3] ?? n[1], k); return <Muoi f={f} x={x + Math.sin(f * 0.21) * 26} y={y + Math.sin(f * 0.34) * 18 - Math.sin(k * Math.PI) * 60} s={n[2] > n[0] ? -1 : 1} />; };
/** Muoi dau tren dau nhan vat: tran | mui | no (nup sau cai no). */
const muoiDau: P = (f, _lf, a) => a === "mui" ? <Muoi f={f * 0.1} x={12} y={24} k={0.82} /> : a === "no" ? <Muoi f={f * 0.1} x={20} y={-262 + Math.sin(f * 0.1) * 5} k={0.85} /> : <Muoi f={f * 0.1} x={12} y={-112} k={0.9} />;
const voVe: P = (f) => <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${i ? 8 : -8} ${330 + i * 420} 640)`} opacity={0.6 + 0.4 * Math.sin(f * 0.4 + i * 3)}>{tx(330 + i * 420, 620, 62, "VO VE...", "#e8ecff", "#3a3a70")}</g>)}</g>;
const nenMuoi = (f: number, id: string) => <>
  <Nen id={id} a="#ffe0c0" b="#f4b8a0" tuong="mat" /><KhungAnh x={420} y={350} w={240} h={180} mau="#d8ecff" /><CuaSo f={f} x={740} y={320} w={250} h={250} troi="dem" rem="#7ab8a0" />
  {net("M110 0 V330", LINE, 8)}{hinh("M20 430 Q30 320 110 316 Q190 320 200 430Z", "#ffb84a", 10)}{net("M150 430 V640", LINE, 6)}{ci(150, 652, 15, "#ff7a8a", 6)}
  {rc(30, 720, 1020, 640, "#c8845a", 60, 11)}{[0, 1, 2].map((i) => <g key={i}>{rc(80 + i * 316, 770, 290, 460, "#d89a6e", 30, 7)}</g>)}
</>;
const giuongMuoi: Fn = (f) => ({ back: <>{nenMuoi(f, "gmu")}{quang("gmuq", 110, 440, 420, "#fff2b0", 0.6)}</>, front: null });
/** Nem giuong khi hai dua dung len tren. */
const nemDung: P = () => <g>{hinh("M10 1270 Q540 1236 1070 1270 L1100 1500 H-20Z", "#fff", 10)}{hinh("M-20 1370 Q200 1320 420 1376 Q600 1330 800 1380 Q960 1330 1100 1376 V1940 H-20Z", "#8ac8b0", 10)}{net("M-10 1420 Q200 1370 420 1426 Q600 1380 800 1430 Q960 1380 1090 1426", "#fff", 24)}{[[120, 1560], [380, 1660], [640, 1600], [900, 1660]].map(([x, y], i) => <g key={i} opacity={0.6}>{heart(x, y, 24, "#fff")}</g>)}</g>;
/** Men dap: mep tren o y. */
const menXanh: P = (_f, _lf, a) => { const [t = 1100, d = 0] = a.split("_").map(Number); return <g><path d={`M10 ${t + 30} Q170 ${t - 34} 330 ${t + 8} Q440 ${t + 40} 540 ${t + 24} Q640 ${t + 40} 750 ${t + 8} Q910 ${t - 34} 1070 ${t + 30} L1100 1940 H-20Z`} fill="#8ac8b0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" clipPath={d ? `url(#mx${t})` : undefined} />{d > 0 && <><clipPath id={`mx${t}`}><rect x={-60} y={0} width={1200} height={d} /></clipPath>{net(`M-10 ${d} H1090`, LINE, 10)}{net(`M0 ${d - 26} H1080`, "#fff", 18)}</>}{net(`M22 ${t + 90} Q170 ${t + 26} 330 ${t + 68} Q440 ${t + 100} 540 ${t + 84} Q640 ${t + 100} 750 ${t + 68} Q910 ${t + 26} 1058 ${t + 90}`, "#fff", 30)}{[[130, 220], [400, 250], [680, 230], [940, 220]].map(([x, d], i) => <g key={i} opacity={0.6}>{heart(x, t + d, 24, "#fff")}</g>)}</g>; };
/** Chiec dep Bo cam. cao = gio len | thap = ha xuong ngang hong. */
const depBo: P = (_f, _lf, a) => <g transform={a === "thap" ? "translate(474 1190) rotate(150)" : "translate(510 760) rotate(14)"}>{hinh("M-44 60 Q-60 -110 0 -128 Q60 -110 44 60 Q0 86 -44 60Z", "#5ab0e8")}{day("M-40 -20 Q0 -84 0 -84 Q0 -84 40 -20", "#ffd45e", 12)}</g>;
const muiDo: P = (f) => <g>{ci(0, 50, 34 + Math.sin(f * 0.3) * 2, "#ff5a5a", 7)}{ci(-10, 40, 8, "#ffd0d0", 0)}</g>;
const saoDanh: P = (f) => <g>{[0, 1, 2, 3].map((i) => { const g = f * 0.16 + i * 1.57; return <path key={i} transform={`translate(${Math.cos(g) * 190} ${-240 + Math.sin(g) * 40}) scale(0.9)`} d="M0 -34 L10 -10 L36 -8 L16 8 L22 34 L0 20 L-22 34 L-16 8 L-36 -8 L-10 -10Z" fill="#ffe05a" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />; })}</g>;
const hoiThoi: P = (f, lf) => <g>{[0, 1, 2].map((i) => { const k = mod(lf / 16 + i / 3, 1); return <g key={i} opacity={1 - k}>{net(`M${470 + k * 130} ${905 - i * 26 - k * 40} q26 -16 52 0`, "#fff", 11)}</g>; })}</g>;
const sofaKhuya: Fn = (f) => ({ back: <>
  <Nen id="sfk" a="#a8b0e0" b="#7a88c0" tuong="mat" /><CuaSo f={f} x={390} y={320} w={300} h={260} troi="dem" rem="#e8b05a" /><Ke x={50} y={540} w={280} n={4} seed={2} />{rc(800, 330, 200, 200, "#fff", 100, 10)}{net("M900 430 V360 M900 430 L944 452", LINE, 11)}{ci(900, 430, 10, LINE, 0)}<San mau="#6a6a98" />
  {rc(20, 740, 1040, 560, "#e0a050", 80, 11)}{rc(80, 800, 450, 460, "#f0b868", 44, 8)}{rc(550, 800, 450, 460, "#f0b868", 44, 8)}
</>, front: <>{rc(40, 1400, 1000, 160, "#e0a050", 30, 11)}{rc(100, 1550, 70, 60, "#8a5a3a", 8, 9)}{rc(910, 1550, 70, 60, "#8a5a3a", 8, 9)}</> });
/** Tay ghe sofa, ve truoc men. */
const taySofa: P = () => <g>{[-50, 1010].map((x) => <g key={x}>{rc(x, 1010, 120, 560, "#e8ac58", 54, 11)}</g>)}</g>;
/** Trong tu ao, cua dong. */
const trongTu: Fn = () => ({ back: <>
  <Nen id="ttu" a="#8a5a44" b="#6a4034" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.5}>{net(`M${i * 210 + 10} 0 V1920`, "#4a2a22", 9)}</g>)}{rc(-20, 270, 1120, 34, "#d8b080", 12, 9)}
  {[[90, "#ff9ab0"], [260, "#8ac0f0"], [430, "#ffd45e"], [620, "#a8d88a"], [800, "#c8a8f0"], [970, "#ffb07a"]].map(([x, c], i) => <g key={i}>{net(`M${x} 304 v40 l-60 44 M${x} 344 l60 44`, LINE, 9)}{hinh(`M${+x - 64} 386 H${+x + 64} L${+x + 80} ${640 + (i % 3) * 60} H${+x - 80}Z`, c as string)}</g>)}
</>, front: <>{rc(-20, 1290, 1120, 650, "#5a3428", 0, 10)}{[[120, "#8ac0f0"], [420, "#ffd45e"], [740, "#ff9ab0"], [980, "#a8d88a"]].map(([x, c], i) => <g key={i}>{rc(+x - 130, 1310, 250, 60, c as string, 22, 8)}{rc(+x - 110, 1366, 230, 56, "#f4e8dc", 20, 8)}</g>)}</> });
/** Hai con mat nho xiu mo ra o giua (tren lop toi). */
const matNho: P = (f, lf, a) => { const k = a === "mo" ? (f % 50 > 46 ? 0.1 : 1) : sm((lf - 30) / 6); return k <= 0 ? null : <g transform={`translate(540 1090) scale(1.25 ${1.25 * k})`}>{[-22, 22].map((x) => <g key={x}>{ci(x, 0, 21, "#fff", 6)}{ci(x, 2, 9, LINE, 0)}</g>)}</g>; };
/** Hien khuya, chieu trai duoi san. Mung la dao cu "mung". */
const hienMung: Fn = (f) => ({ back: <>
  <Nen id="hmg" a="#141a4c" b="#4a5aa0" />{sao(f, 26, 520)}{quang("hmgt", 830, 380, 300, "#fff0b8", 0.8)}{ci(830, 380, 78, "#fff6cf", 0)}{ci(806, 364, 13, "#f0dfa0", 0)}
  {[-40, 170, 400, 640, 900].map((x, i) => <g key={x}>{ci(x + 70, 840 + (i % 2) * 40, 170, i % 2 ? "#2a4a6a" : "#24405e", 0)}</g>)}{Array.from({ length: 7 }).map((_, i) => <g key={i} opacity={0.35 + 0.6 * Math.abs(Math.sin(f * 0.07 + i * 1.3))}>{ci(80 + ((i * 247) % 920), 640 + ((i * 131) % 200), 9, "#f4ffb0", 0)}</g>)}
  {rc(-20, 900, 1120, 30, "#c8b8d8", 8, 8)}{Array.from({ length: 11 }).map((_, i) => <g key={i}>{rc(i * 108 - 8, 928, 24, 270, "#b0a0c8", 5, 7)}</g>)}
  {rc(-20, 1190, 1120, 750, "#7a5a78", 0, 9)}{[1290, 1420, 1560, 1700].map((y) => <g key={y} opacity={0.5}>{net(`M0 ${y} H1080`, "#5a3e5c", 7)}</g>)}{hinh("M60 1200 H1020 L1100 1580 H-20Z", "#e8c880", 9)}{net("M10 1540 H1070", "#e86a7a", 14)}
</>, front: null });
const mung: P = (f) => { const o = Math.sin(f * 0.05) * 8; return <g><path d={`M90 520 H990 L${1050 + o} 1440 Q800 1470 540 1440 Q280 1470 ${30 + o} 1440Z`} fill="#eaf4ff" fillOpacity={0.2} stroke="#eaf4ff" strokeWidth={9} strokeLinejoin="round" /><g opacity={0.28}>{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${90 + i * 75} 520 L${30 + i * 85 + o} 1440`} stroke="#fff" strokeWidth={3} />)}{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${86 - i * 5} ${590 + i * 72} H${996 + i * 5}`} stroke="#fff" strokeWidth={3} />)}</g>{net("M90 520 L-20 440 M990 520 L1100 440", "#eaf4ff", 9)}{rc(80, 500, 920, 34, "#ff9ab0", 14, 8)}</g>; };
/** Con muoi ngu mot minh giua giuong. */
const muoiNgu: Fn = (f) => ({ back: <>{nenMuoi(f, "mng")}{quang("mngq", 110, 440, 460, "#fff2b0", 0.6)}
  {hinh("M200 850 Q540 760 880 850 Q920 980 880 1130 Q540 1200 200 1130 Q160 980 200 850Z", "#fff", 10)}{net("M250 890 Q540 816 830 890", "#d8d8f0", 14)}
  <g transform={`translate(0 ${Math.sin(f * 0.11) * 5})`}><Muoi f={f} x={530} y={960} k={2.5} ngu g={6} /></g>
</>, front: <>{hinh("M10 1220 Q540 1170 1070 1220 L1100 1940 H-20Z", "#8ac8b0", 10)}{net("M10 1272 Q540 1222 1070 1272", "#fff", 30)}{[[130, 1420], [400, 1470], [680, 1440], [940, 1420]].map(([x, y], i) => <g key={i} opacity={0.6}>{heart(x, y, 26, "#fff")}</g>)}
  <g transform={`translate(0 ${Math.sin(f * 0.11) * 7})`}>{hinh("M470 1010 Q600 950 720 1010 L770 1180 Q600 1220 440 1170Z", "#ffb0c8")}{net("M474 1044 Q600 988 724 1044", "#fff", 15)}{heart(610, 1110, 24, "#fff")}</g>
  {[0, 1, 2].map((i) => { const k = mod(f / 60 + i / 3, 1); return <g key={i} opacity={1 - k}>{tx(660 + k * 170, 860 - k * 220, 56 + k * 40, "Z", "#fff", "#5a6ab0")}</g>; })}
</> });

// =============================== TAP 42: EM CO GI KHAC HONG
/** Cai kep do do tren tai Bo (theo dau, tai phia vo). */
const kepDo: P = (f) => <g transform={`translate(226 -44) rotate(${24 + Math.sin(f * 0.16) * 4})`}>{hinh("M-32 -104 H-8 L2 34 H-22Z", "#ff4a4a", 8)}{hinh("M32 -104 H8 L-2 34 H22Z", "#e83a3a", 8)}{rc(-26, -46, 52, 22, "#e8ecf4", 8, 6)}</g>;
/** Not ruoi tren ma Mit (theo dau). */
const notRuoi: P = () => <g>{ci(-138, 92, 9, "#5a2a34", 0)}</g>;
const sanPhoi: Fn = (f) => ({ back: <>
  <Nen id="spo" a="#9adcf8" b="#fff4d0" />{quang("spos", 180, 340, 320, "#fff3a0", 0.9)}{ci(180, 340, 74, "#ffe36a", 0)}{[0, 1].map((i) => <g key={i}>{el(520 + i * 330 + Math.sin(f * 0.02 + i) * 22, 350 + i * 60, 120, 32, "#fff", 0)}</g>)}
  <path d="M-10 820 Q260 700 540 790 Q820 700 1090 800 V1300 H-10Z" fill="#b0dca0" />{rc(700, 560, 420, 680, "#ffdcb0", 4, 9)}{hinh("M650 572 L910 420 L1130 540 V572Z", "#e8806a", 10)}{rc(850, 640, 150, 150, "#c8e8f8", 10, 8)}
  {Array.from({ length: 9 }).map((_, i) => <g key={i}>{hinh(`M${i * 84 - 40} 1230 V970 L${i * 84 - 4} 930 L${i * 84 + 32} 970 V1230Z`, "#fff", 8)}</g>)}{rc(-20, 1040, 720, 26, "#fff", 0, 7)}
  {rc(-20, 1210, 1120, 740, "#a0d488", 0, 8)}{[[90, 1330], [960, 1300], [200, 1620], [860, 1640]].map(([x, y], i) => <g key={i}>{net(`M${x} ${y} q-12 -30 -26 -40 M${x} ${y} v-50 M${x} ${y} q12 -30 26 -40`, "#5aa04a", 10)}</g>)}
</>, front: null });
/** Day phoi ngang nguc, do phoi phia truoc. Cai khan giua: giu | roi! */
const dayPhoi: P = (f, lf, a) => { const w = (i: number) => Math.sin(f * 0.07 + i) * 8, r = a === "roi!" ? Math.max(0, lf - 6) : 0; return <g>{net("M-20 1086 Q540 1130 1100 1086", LINE, 9)}
  <g transform={`translate(${w(0)} 0)`}>{hinh("M10 1094 H150 L156 1330 H4Z", "#ffd45e")}{net("M8 1270 H154", "#fff", 16)}</g>
  <g transform={`translate(${w(2)} 0)`}>{hinh("M930 1098 H1060 L1096 1160 L1050 1186 V1320 H936 V1186 L896 1160Z", "#ff9ab0")}{heart(994, 1220, 24, "#fff")}</g>
  {a === "roi" ? <g>{hinh("M322 1452 Q300 1396 366 1390 Q392 1340 452 1366 Q520 1326 560 1376 Q628 1370 640 1412 Q672 1448 622 1456Z", "#8ac0f0")}{net("M372 1396 Q420 1420 410 1448 M468 1372 Q520 1400 500 1450 M560 1382 Q590 1410 580 1450", "#5a90c8", 7)}{net("M340 1438 H400 M420 1440 H490 M512 1440 H570 M594 1440 H628", "#fff", 9)}</g> : <g transform={`translate(${r * 2} ${Math.min(290, r * r * 2.2)}) scale(1 ${1 - Math.min(0.7, r * 0.05)})`} style={{ transformOrigin: "480px 1110px" }}>{hinh("M360 1106 H600 L608 1340 H352Z", "#8ac0f0")}{net("M356 1290 H604 M356 1260 H604", "#fff", 10)}</g>}
  {[60, 110, 960, 1030].map((x) => <g key={x}>{rc(x - 8, 1074, 16, 44, "#e8b060", 4, 5)}</g>)}</g>; };
/** Bep buoi trua: tu lanh ben TRAI, ban bep phia truoc co thot rau. */
const bepTrua: Fn = (f) => ({ back: <>
  <Nen id="btr" a="#e8fce0" b="#b8e0c0" tuong="nang" /><CuaSo f={f} x={480} y={310} w={300} h={260} rem="#ffb84a" /><Ke x={820} y={540} w={230} n={3} seed={1} />
  {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 9 }).map((__, c) => <g key={`${r}${c}`} opacity={0.5}>{rc(260 + c * 100, 800 + r * 100, 98, 98, (r + c) % 2 ? "#d8f0d8" : "#f4fff0", 6, 4)}</g>))}
</>, front: <>
  {rc(-40, 380, 230, 1000, "#b8e4f0", 30, 11)}{net("M-40 760 H190", LINE, 10)}{rc(140, 560, 22, 130, "#fff", 10, 7)}{rc(140, 820, 22, 170, "#fff", 10, 7)}{heart(60, 640, 28, "#ff8aa8")}{rc(20, 480, 80, 70, "#fff6b0", 4, 6)}
  <MatBan mau="#e0a868" vien="#fff0d0" /></> });
/** Thot, rau va con dao Mit xat (@mit). */
const thotRau: P = (f) => <g>{rc(620, 1256, 350, 60, "#e8c088", 16, 9)}{[0, 1, 2, 3].map((i) => <g key={i}>{ci(660 + i * 34, 1240, 26, "#ff9a4a", 7)}{ci(660 + i * 34, 1240, 11, "#ffc88a", 0)}</g>)}{hinh("M792 1262 Q788 1206 866 1210 Q920 1216 946 1248 L936 1262Z", "#ff9a4a", 8)}{net("M946 1246 q22 -20 34 -14 M944 1252 h36", "#5aa04a", 9)}<g transform={`translate(0 ${-Math.abs(Math.sin(f * 0.5)) * 26}) rotate(8 880 1200)`}>{hinh("M868 1170 H744 Q742 1216 776 1222 H868Z", "#e8eef4", 8)}{rc(866, 1172, 78, 30, "#8a5a3a", 12, 8)}</g></g>;
/** Mat Bo nhin: dien thoai co hinh Mit canh Mit that. Khong co nhan vat khac. */
const soHinh: Fn = (f) => ({ back: <>
  <Nen id="soh" a="#e8fce0" b="#b8e0c0" tuong="nang" /><CuaSo f={f} x={640} y={310} w={300} h={250} rem="#ffb84a" />
  <Nguoi ai="w" x={800} y={900} sc={0.98} mat="open" nhin={[Math.sin(f * 0.1) * 6, 10]} tilt={3} />{ci(660, 984, 9, "#5a2a34", 0)}<MatBan mau="#e0a868" vien="#fff0d0" />
  <g transform="translate(0 0)">{thotRau(f, 0, "")}</g>
  <g transform={`translate(${Math.sin(f * 0.16) * 12} ${Math.sin(f * 0.11) * 8}) rotate(-3 280 900)`}>{net("M60 1900 Q60 1560 130 1360", LINE, 26)}{net("M60 1900 Q60 1560 130 1360", NAU, 10)}{rc(50, 560, 470, 830, "#3a3448", 50, 12)}<clipPath id="sohp"><rect x={82} y={610} width={406} height={720} rx={18} /></clipPath><g clipPath="url(#sohp)"><rect x={80} y={600} width={420} height={740} fill="#ffd8e4" /><circle cx={285} cy={900} r={260} fill="#fff0f4" /><Nguoi ai="w" x={285} y={950} sc={0.8} mat="open" nhin={[0, 0]} tilt={3} />{heart(150, 690, 26, "#ff8aa8")}{heart(420, 720, 20, "#ff8aa8")}{ci(173, 1020, 7, "#5a2a34", 0)}</g>{ci(130, 1350, 32, NAU, 9)}</g>
  {rc(462, 1452, 156, 4, "none", 0, 0)}{tx(560, 760, 170, "?", "#ffd45e", "#5a2a1a")}
</>, front: null });
/** Hien nha buoi chieu; nang tren vach bo tu vang qua cam trong 70 khung. giu = da cam san. */
const hienNang = (id: string, giu: boolean): Fn => (f) => { const k = giu ? 1 : sm(f / 64); return { back: <>
  <Nen id={id} a="#ffe8b8" b="#ffd090" /><rect width={1080} height={1240} fill="#ff8a5a" opacity={0.42 * k} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} opacity={0.4}>{net(`M0 ${360 + i * 130} H1080`, "#c88a5a", 6)}</g>)}
  <path d={`M${80 + k * 420} 270 h330 l-90 930 h-330Z`} fill={k > 0.5 ? "#ffc07a" : "#fff6c8"} opacity={0.75} />{net(`M${245 + k * 420} 270 l-90 930`, "#c88a5a", 9)}{net(`M${50 + k * 420} 620 h330`, "#c88a5a", 9)}
  <KhungAnh x={440} y={350} w={200} h={150} mau="#ffe0b0" />{[[60, 1190], [1020, 1190]].map(([x, y], i) => <g key={i}>{[-30, 0, 30].map((g) => <ellipse key={g} transform={`rotate(${g + Math.sin(f * 0.05 + i) * 3} ${x} ${y - 110})`} cx={x} cy={y - 190} rx={32} ry={96} fill={g ? "#6ab85a" : "#8ad07a"} stroke={LINE} strokeWidth={7} />)}{hinh(`M${x - 66} ${y - 120} H${x + 66} L${x + 48} ${y + 10} H${x - 48}Z`, "#5a90c0")}</g>)}
  <San mau="#d89868" y={1190} /><rect y={1190} width={1080} height={740} fill="#ff8a5a" opacity={0.25 * k} />
</>, front: null }; };
/** Hai cai ghe con hai dua ngoi doi dien (ve sau lung). */
const gheCon: P = () => <g>{[290, 790].map((x) => <g key={x}>{day(`M${x - 100} 1270 L${x - 116} 1370 M${x + 100} 1270 L${x + 116} 1370`, "#6a9ac8", 16)}{rc(x - 150, 1240, 300, 50, "#8ab8e0", 18, 10)}</g>)}</g>;
/** Ro do duoi dat giua hai ghe. bo! = dien thoai roi vo, khan day len | day = da day. */
const roKhan: P = (_f, lf, a) => { const k = a === "bo!" ? sm(lf / 14) : 0, d = a === "day" ? 1 : a === "bo!" ? sm((lf - 18) / 12) : 0; return <g transform="translate(540 1390)">
  {el(0, -96, 138, 34, "#a8703e", 8)}{hinh("M-100 -100 Q-60 -150 0 -124 Q60 -160 100 -100Z", "#ff9ab0", 7)}
  {a === "bo!" && k < 1 && <g transform={`translate(${lerp(-130, 0, k)} ${lerp(-300, -110, k)}) rotate(${k * 80})`}>{rc(-36, -66, 72, 132, "#4a5a8a", 14, 8)}</g>}
  {d > 0 && <g transform={`translate(0 ${(1 - d) * -110})`} opacity={d}>{hinh("M-146 -92 Q-90 -160 0 -140 Q90 -160 146 -92 Q100 -60 60 -88 Q0 -50 -60 -86 Q-100 -56 -146 -92Z", "#8ac0f0")}</g>}
  {hinh("M-140 -90 H140 L112 60 H-112Z", "#e8b870", 10)}{[-50, -14, 22].map((y) => <g key={y}>{net(`M${-130 + (y + 50) * 0.18} ${y} H${130 - (y + 50) * 0.18}`, "#a8703e", 6)}</g>)}{[-80, -28, 28, 80].map((x) => <g key={x}>{net(`M${x} -84 L${x * 0.84} 56`, "#a8703e", 6)}</g>)}</g>; };
/** Nhin tu trong guong phong tam: vien guong la khung hinh. */
const guongTam: Fn = (f) => ({ back: <>
  <Nen id="gta" a="#d0f0f4" b="#98cce0" />{Array.from({ length: 8 }).map((_, r) => Array.from({ length: 7 }).map((__, c) => <g key={`${r}${c}`} opacity={0.55}>{rc(c * 164 - 20, 260 + r * 130, 160, 126, (r * 3 + c) % 5 ? "#e4f8fa" : "#b8e4ee", 8, 4)}</g>))}
  {net("M640 330 H1020", LINE, 16)}{net("M640 330 H1020", "#e8ecf4", 7)}{hinh("M700 336 H930 V600 H700Z", "#ffd0dc")}{net("M700 560 H930", "#fff", 14)}<DenTha x={300} y={290} mau="#fff0b0" />
</>, front: <>
  <path d="M-20 -20 H1100 V1940 H-20Z M70 400 Q70 240 230 240 H850 Q1010 240 1010 400 V1290 H70Z" fillRule="evenodd" fill="#7ab8c8" /><path d="M70 1290 V400 Q70 240 230 240 H850 Q1010 240 1010 400 V1290" fill="none" stroke={LINE} strokeWidth={34} /><path d="M70 1290 V400 Q70 240 230 240 H850 Q1010 240 1010 400 V1290" fill="none" stroke="#fff4d8" strokeWidth={16} />
  <path d="M120 560 L300 270 H380 L120 700Z" fill="#fff" opacity={0.25} />{rc(-20, 1280, 1120, 680, "#f4f8fc", 0, 10)}{rc(-20, 1280, 1120, 46, "#fff", 10, 9)}{el(540, 1440, 300, 60, "#c8e4f0", 9)}{rc(515, 1330, 50, 90, "#c0c8d8", 14, 8)}
  {rc(120, 1200, 90, 116, "#ffb84a", 14, 9)}{day("M150 1206 L136 1110", "#6ab8f0", 12)}{rc(870, 1220, 70, 96, "#ff9ab0", 16, 9)}{rc(886, 1194, 38, 30, "#fff", 8, 7)}{ci(970, 1290, 24, "#c8f0d8", 7)}</> });
/** Ban chai va bot (@bo, tay:bo). */
const banChai: P = (f) => <g transform={`translate(${Math.sin(f * 0.5) * 12} 0)`}>{day("M320 978 L470 1010", "#6ab8f0", 14)}{rc(286, 958, 60, 30, "#fff", 8, 7)}{[[262, 992, 16], [290, 1006, 20], [320, 1000, 14]].map(([x, y, r], i) => <g key={i}>{ci(x, y, r, "#fff", 5)}</g>)}</g>;
/** Khan che mat, chi chua hai con mat (theo dau). */
const khanChe: P = (f, _lf) => <g transform={`translate(0 ${Math.sin(f * 0.2) * 4})`}>{hinh("M-226 66 Q0 44 226 66 L214 306 Q0 330 -214 306Z", "#fff0a8")}{net("M-216 250 Q0 274 216 250", "#ff9ab0", 20)}</g>;

export const SETS8: Record<string, Fn> = { banCom, bepChieuNau: bepNau("bcn", false), bepToiNau: bepNau("btn", true), xomTat, banNen, phongOn, phongIm, congKhuya: congBen("cbk", false), congSang: congBen("cbs", true), phongKara, vuonHoa, congVienChay, congVien, mepCau, anhCuoi, phongSay, giuongMuoi, sofaKhuya, trongTu, hienMung, muoiNgu, sanPhoi, bepTrua, soHinh, hienNang: hienNang("hna", false), hienCam: hienNang("hca", true), guongTam };
export const PROPS8: Record<string, P> = { noi, noiMo, napNoi, chenDua, otOt2, gapCa, toi, matToi, khungTuong, goiBit, notNhac, loaVong, nutMen, gKep, cuaBen, anhMau, denXom, mic, ong, buiHoa, kemUp, nuocNho, dtChup, tayNoi, khanDau, khanOm, dtNem, muoi, muoiDau, voVe, nemDung, menXanh, depBo, muiDo, saoDanh, hoiThoi, matNho, mung, kepDo, dayPhoi, thotRau, gheCon, roKhan, banChai, khanChe, tocRoi, dtRoi, taySofa, notRuoi };
export const SAU38 = ["khungTuong", "cuaBen", "denXom", "gheCon", "ong", "dtRoi"];
export const DAU38 = ["matToi", "goiBit", "kemUp", "nuocNho", "muoiDau", "muiDo", "saoDanh", "kepDo", "khanChe", "tocRoi", "notRuoi"];
export const PHU38 = ["toi", "matToi", "matNho"];
