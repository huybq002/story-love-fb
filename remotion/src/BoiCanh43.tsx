import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Ke, DenTha, MatBan, Khoi, net, rc, ci, el, tx, heart, LINE } from "./Kit";
import { San, Tham, sao, quang } from "./BoiCanhThem";
import { NetTay } from "./Tay";
import { Char } from "./CharOtter";
import { poseOf } from "./rig";
import type { Eyes, Brow } from "./Char";

/** Tap 43-47: boi canh va dao cu. Vi tri chuan: TRAI (290,870), PHAI (790,870), mat ban 1230, phu de 1520, the cau hoi cuoi y 285-500.
 *  DAU43: ve trong toa do dau (goc = tam dau), kem @bo / @mit. */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const NAU = "#c9946a", TIM = "#c8b4ee";
const hinh = (d: string, fill: string, w = 9) => <path d={d} fill={fill} stroke={LINE} strokeWidth={w} strokeLinejoin="round" />;
const day = (d: string, c: string, w = 14) => <>{net(d, LINE, w + 10)}{net(d, c, w)}</>;
const nhay = (f: number, p = 0) => ((f + p) % 74 > 70 ? 0.1 : 1);
const Nguoi: React.FC<{ ai: "h" | "w"; x: number; y: number; sc: number; mat?: Eyes; may?: Brow; nhin?: [number, number]; mo?: number; tilt?: number; an?: boolean; chop?: number }> = ({ ai, x, y, sc, mat = "open", may = "none", nhin = [0, 0], mo = 0, tilt = 0, an, chop = 1 }) => <Char khoi who={ai} x={x} y={y} sc={sc} mouth={mo} pose={poseOf(mat, may, nhin)} tilt={tilt} blink={chop} anTay={an ? [true, true] : undefined} shadowY={null} />;
const tay = (x1: number, y1: number, x2: number, y2: number, sc: number, mau = NAU, cong = 24) => <NetTay d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + cong} ${x2} ${y2}`} x={x2} y={y2} mau={mau} sc={sc} />;
const maymay = "M-120 50 Q-172 40 -160 -10 Q-150 -60 -100 -56 Q-84 -112 -20 -108 Q40 -118 66 -72 Q132 -80 142 -24 Q176 10 142 44 Q130 64 100 56 Q60 80 20 58 Q-30 84 -66 58 Q-96 70 -120 50Z";
const mayHong = (x: number, y: number, k: number, c = "#ffe4f2") => <g transform={`translate(${x} ${y}) scale(${k})`}><path d={maymay} fill={c} /></g>;

// =============================== TO HU TIEU (43, 46)
/** (x,y) = day to. muc 0..1; trung: hai cai trung; g: nghieng. */
const To: React.FC<{ f: number; x: number; y: number; k?: number; muc?: number; trung?: boolean; khoi?: boolean; g?: number; mau?: string; bong?: boolean }> = ({ f, x, y, k = 1, muc = 1, trung, khoi, g = 0, mau = "#5a9ad8", bong }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>
  {khoi && <Khoi f={f} x={0} y={-176} />}
  {hinh("M-150 -130 H150 Q142 -22 62 0 H-62 Q-142 -22 -150 -130Z", "#fff", 10)}{net("M-136 -84 Q0 -58 136 -84", mau, 12)}{[-70, 0, 70].map((d) => <g key={d}>{ci(d, -44 + Math.abs(d) * -0.08, 9, mau, 0)}</g>)}
  {el(0, -130, 150, 40, "#fff", 9)}{el(0, -126, 128, 29, muc > 0 ? "#f0b870" : "#eef4fa", 5)}
  {muc > 0 && <g transform={`translate(0 ${(1 - muc) * 10}) scale(${0.55 + muc * 0.45})`} style={{ transformOrigin: "0px -126px" }}>
    {[[-60, 0], [-20, 8], [24, 4], [62, 0], [0, -10]].map(([a, b], i) => <g key={i}>{net(`M${a - 38} ${-126 + b} q18 -20 38 0 t38 0`, "#fffbe8", 9)}{net(`M${a - 38} ${-120 + b} q18 -20 38 0 t38 0`, "#e8c890", 3)}</g>)}
    {trung ? [-46, 44].map((d) => <g key={d}>{el(d, -136, 46, 24, "#fff", 6)}{el(d, -140, 21, 13, "#ffb52e", 4)}</g>) : <>{el(-44, -138, 34, 16, "#e88a7a", 5)}{el(36, -140, 32, 15, "#e88a7a", 5)}{ci(-2, -132, 13, "#7ac05a", 4)}</>}
    {[[-84, -122], [82, -120], [10, -112]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#5aa04a" />)}
  </g>}
  {bong && [[-90, -160], [96, -170], [0, -196]].map(([a, b], i) => <path key={i} transform={`translate(${a} ${b}) scale(${Math.abs(Math.sin(f * 0.14 + i))})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} />)}
</g>;
/** to:x_y_muc(0-100)_co[_trung][_khoi][_bong] */
const to: P = (f, _lf, a) => { const s = a.split("_"), [x = 540, y = 1350, m = 100, k = 90] = s.slice(0, 4).map(Number); return <To f={f} x={x} y={y} muc={m / 100} k={k / 100} trung={s.includes("trung")} khoi={s.includes("khoi")} bong={s.includes("bong")} />; };
/** To dang hup, ke duoi cam (@bo / @mit theo vi tri chuan). */
const toHup = (cx: number): P => (f, lf) => <To f={f} x={cx} y={1200 + Math.sin(f * 0.4) * 5} k={0.86} muc={Math.max(0, 0.6 - lf / 40)} g={0} />;
const toOm = (cx: number): P => (f, _lf, a) => <To f={f} x={cx} y={1262} k={0.86} khoi={!a.includes("lanh")} trung={a.includes("trung")} muc={a.includes("het") ? 0 : 1} />;
const Dua: React.FC<{ x: number; y: number; g: number; k?: number; soi?: number; f?: number }> = ({ x, y, g, k = 1, soi, f = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{day("M-10 0 L-4 -230 M14 4 L10 -230", "#e8b060", 8)}{soi ? <g transform={`translate(3 -222) rotate(${-g})`}>{[-22, -6, 10, 24].map((d, i) => <g key={i}>{net(`M${d} -8 q${Math.sin(f * 0.3 + i) * 10} ${soi / 2} 0 ${soi}`, LINE, 13)}{net(`M${d} -8 q${Math.sin(f * 0.3 + i) * 10} ${soi / 2} 0 ${soi}`, "#fffbe8", 7)}</g>)}</g> : null}</g>;

// =============================== TAP 43: GIAN TRONG MO
/** Doi dua Mit cam o tay trai (@mit). */
const dua43: P = (f) => <Dua f={f} x={676} y={1168} g={-10} k={0.82} />;
const giuongSang: Fn = (f) => ({ back: <>
  <Nen id="gs43" a="#fff0c8" b="#ffd0a8" tuong="nang" /><CuaSo f={f} x={110} y={320} w={300} h={260} rem="#ff9a8a" /><KhungAnh x={700} y={350} w={240} h={180} mau="#ffe0ea" />
  {hinh("M40 1340 V830 Q40 700 200 690 Q540 610 880 690 Q1040 700 1040 830 V1340Z", "#d8945a", 11)}{[150, 345, 540, 735, 930].map((x) => <g key={x}>{rc(x - 60, 760, 120, 460, "#e8aa6e", 26, 7)}</g>)}
</>, front: <>{hinh("M-20 1240 Q540 1200 1100 1240 V1940 H-20Z", "#ff9aa8", 10)}{net("M-20 1290 Q540 1250 1100 1290", "#fff", 28)}{[[120, 1420], [400, 1390], [700, 1390], [960, 1420], [260, 1640], [820, 1640]].map(([x, y], i) => <g key={i} opacity={0.6}>{heart(x, y, 24, "#fff")}</g>)}</> });
const goiNgang = (x: number, y: number, c: string, g: number) => <g transform={`translate(${x} ${y}) rotate(${g})`}>{hinh("M-76 -50 Q0 -66 76 -50 Q92 0 76 50 Q0 66 -76 50 Q-92 0 -76 -50Z", c)}{net("M-50 28 Q0 38 50 28", "#ffffffaa", 8)}</g>;
/** Tuong goi giua hai dua. 4 = san | xay! = vua dat xong cai cuoi. sofa: goi sofa. */
const tuongGoi: P = (_f, lf, a) => { const so = a.includes("sofa"), mau = so ? ["#7ab8e0", "#ffd45e", "#7ab8e0", "#ffd45e"] : ["#fff", "#cfe4ff", "#fff", "#ffe0ea"]; return <g>{mau.map((c, i) => <g key={i}>{goiNgang(540 + (i % 2 ? 7 : -7), 1206 - i * 104 - (a.includes("!") && i === 3 ? 120 * (1 - sm(lf / 8)) : 0), c, i % 2 ? 4 : -3)}</g>)}</g>; };
/** Gian: ba lan khoi nho tren dau (theo dau). */
const boc: P = (f) => <g>{[-90, 0, 90].map((x, i) => { const k = mod(f / 30 + i / 3, 1); return <g key={i} opacity={1 - k} transform={`translate(${x} ${-232 - k * 70}) scale(${0.8 + k * 0.7})`}>{el(0, 0, 38, 28, "#fff", 7)}</g>; })}</g>;
/** Trong mo: may hong. ban: co ban may phia truoc. */
const moMay = (id: string, ban: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a="#d8b8ff" b="#ffd0e4" />{sao(f, 22, 700)}
  {[[180, 420, 1.5], [860, 520, 1.3], [520, 640, 1.7], [60, 860, 1.6], [1020, 880, 1.6]].map(([x, y, k], i) => <g key={i}>{mayHong(x + Math.sin(f * 0.025 + i) * 26, y, k, i % 2 ? "#ffeaf6" : "#f8dcf4")}</g>)}
  {[[150, 330], [930, 350], [540, 310]].map(([x, y], i) => <g key={i} transform={`translate(0 ${Math.sin(f * 0.06 + i * 2) * 12})`}>{heart(x, y, 26, "#ff9ac8")}</g>)}
  {[0, 1, 2, 3, 4].map((i) => <g key={i}>{mayHong(i * 260 + 20 + Math.sin(f * 0.02 + i) * 14, 1230 + (i % 2) * 24, 1.7, "#fff0fa")}</g>)}<rect y={1270} width={1080} height={660} fill="#fff0fa" />
</>, front: <>{ban && <>{hinh("M-20 1262 Q120 1214 270 1246 Q400 1206 540 1244 Q690 1206 820 1246 Q960 1214 1100 1262 V1940 H-20Z", "#ffd8ec", 10)}{net("M-20 1310 Q120 1262 270 1294 Q400 1254 540 1292 Q690 1254 820 1294 Q960 1262 1100 1310", "#fff", 14)}</>}{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.9}>{mayHong(i * 330 + 40, 1800 + (i % 2) * 40, 2, "#ffffff")}</g>)}</> });
/** Dam may hong nho tren dau: dau hieu "ong Bo trong mo" (theo dau). */
const mayDau: P = (f) => <g transform={`translate(0 ${-244 + Math.sin(f * 0.12) * 6}) scale(0.62)`}><path d={maymay} fill="#ff9ad0" stroke={LINE} strokeWidth={13} strokeLinejoin="round" /></g>;
const BoMo: React.FC<{ f: number; x: number; y: number; sc: number; mat: string }> = ({ f, x, y, sc, mat }) => { const M = ({ cuoi: ["happy", "up"], hoang: ["wide", "worry"], xin: ["half", "worry"], them: ["wide", "worry"] } as Record<string, [Eyes, Brow]>)[mat] ?? ["happy", "up"], cui = mat === "xin"; return <g>
  <Nguoi ai="h" x={x} y={y} sc={sc} mat={M[0]} may={M[1]} nhin={cui ? [0, 28] : [-16, 6]} an chop={nhay(f)} tilt={cui ? -5 : 0} /><g transform={`translate(${x} ${y}) scale(${sc})`}>{mayDau(f, 0, "")}</g>
  {cui ? <>{tay(x - 104 * sc, y + 225 * sc, x - 14 * sc, y + 300 * sc, sc)}{tay(x + 104 * sc, y + 225 * sc, x + 14 * sc, y + 300 * sc, sc)}</> : <><To f={f} x={x} y={y + 392 * sc} k={0.86 * sc} muc={mat === "them" ? 0 : 1} khoi={mat !== "them"} />{tay(x - 104 * sc, y + 225 * sc, x - 118 * sc, y + 320 * sc, sc)}{tay(x + 104 * sc, y + 225 * sc, x + 118 * sc, y + 320 * sc, sc)}</>}
</g>; };
/** boMo:mat_x_y_co */
const boMo: P = (f, _lf, a) => { const [m, x = 800, y = 880, k = 90] = a.split("_"); return <BoMo f={f} mat={m} x={+x} y={+y} sc={+k / 100} />; };
/** Goi Bo cam trong mo: cam | dap! (go len dau ong kia o ben phai). */
const gOm: P = (f, lf, a) => { const k = a === "dap!" ? sm((lf - 4) / 6) * (1 - 0.5 * sm((lf - 16) / 10)) : 0; const x = lerp(490, 712, k), y = lerp(1130, 592, k); return <g><g transform={`translate(${x} ${y}) rotate(${lerp(6, 74, k) + (k > 0.9 ? Math.sin(f * 1.4) * 4 : 0)})`}>{hinh("M-62 -110 Q0 -130 62 -110 Q84 0 62 110 Q0 130 -62 110 Q-84 0 -62 -110Z", "#ffd45e")}{heart(0, 0, 24, "#fff")}</g>{tay(384, 1072, x - 44, y + 24, 0.9, NAU, 30)}
  {a === "dap!" && lf > 9 && lf < 24 && [0, 1, 2, 3, 4].map((i) => <g key={i}>{net(`M${800 + Math.cos(-2.6 + i * 0.52) * 150} ${670 + Math.sin(-2.6 + i * 0.52) * 90} l${Math.cos(-2.6 + i * 0.52) * 60} ${Math.sin(-2.6 + i * 0.52) * 60}`, "#ffe05a", 14)}</g>)}</g>; };
/** Goi Bo om tren sofa. */
const gLong: P = () => <g transform="translate(290 1186) rotate(-6)">{hinh("M-118 -66 Q0 -84 118 -66 Q140 0 118 66 Q0 84 -118 66 Q-140 0 -118 -66Z", "#ffd45e")}{heart(0, 0, 26, "#fff")}</g>;
const bep43 = (id: string, chieu: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a={chieu ? "#ffd8b0" : "#e0f4f0"} b={chieu ? "#f8a890" : "#b8e0d8"} tuong="nang" /><CuaSo f={f} x={390} y={310} w={300} h={260} troi={chieu ? "chieu" : "ngay"} rem="#ffb84a" /><Ke x={50} y={540} w={260} n={3} seed={4} /><Ke x={770} y={540} w={260} n={3} seed={2} />
  {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 11 }).map((__, c) => <g key={`${r}${c}`} opacity={0.4}>{rc(c * 100 - 10, 800 + r * 100, 98, 98, (r + c) % 2 ? "#fff" : (chieu ? "#ffc8a0" : "#a8dcd0"), 6, 4)}</g>))}
</>, front: <MatBan mau="#d8945a" vien="#ffd8a0" /> });
/** Khoi thom luon qua mat Mit. */
const muiThom: P = (f) => <g>{[0, 1].map((i) => <g key={i} opacity={0.75}>{net(`M${590 + i * 26} ${1130 - i * 20} q40 ${-40 + Math.sin(f * 0.2 + i) * 14} 20 -90 q-20 -50 40 -80`, "#fff", 12)}</g>)}</g>;
const sofa43 = (id: string, chieu: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a={chieu ? "#ffd0a0" : "#e4f0ff"} b={chieu ? "#f09a88" : "#b8d0f0"} tuong="nang" /><CuaSo f={f} x={370} y={300} w={340} h={280} troi={chieu ? "chieu" : "ngay"} rem="#8ac8a8" /><Ke x={40} y={540} w={240} n={3} seed={1} /><DenTha x={900} y={300} mau="#ffb03a" /><San mau={chieu ? "#c88468" : "#c8a07a"} />
  {rc(20, 760, 1040, 560, "#58a890", 80, 11)}{rc(80, 820, 450, 440, "#74c0a8", 44, 8)}{rc(550, 820, 450, 440, "#74c0a8", 44, 8)}
</>, front: <>{rc(40, 1262, 1000, 190, "#66b49c", 40, 11)}{net("M540 1272 V1440", LINE, 8)}{rc(-40, 1010, 120, 470, "#58a890", 50, 11)}{rc(1000, 1010, 120, 470, "#58a890", 50, 11)}{rc(110, 1450, 60, 60, "#8a5a3a", 8, 9)}{rc(910, 1450, 60, 60, "#8a5a3a", 8, 9)}</> });
/** Chu Z bay len khi ngu (theo dau). */
const ngay: P = (f) => <g>{[0, 1, 2].map((i) => { const k = mod(f / 50 + i / 3, 1); return <g key={i} opacity={1 - k}>{tx(150 + k * 60, -190 - k * 150, 56 + k * 30, "Z", "#fff", "#5a6ab0")}</g>; })}</g>;
/** Mit dut Bo: doi dua gap mi tu trai qua. */
const duaDut: P = (f) => <g transform={`translate(${Math.sin(f * 0.18) * 6} 0)`}><Dua f={f} x={590} y={1130} g={-66} k={1.05} soi={64} /></g>;
/** Bong bong mo: ong Bo mo om to khong, nhin them. */
const bongMo: P = (f, lf) => { const k = sm(lf / 12); return <g opacity={k}>{ci(420, 806, 13, "#fff", 7)}{ci(452, 770, 20, "#fff", 7)}<g transform={`translate(560 668) scale(${0.94 * k})`}><g transform="scale(1.5 1.14)"><path d={maymay} fill="#fff6fc" stroke={LINE} strokeWidth={8} /></g><g transform="translate(0 -26)"><BoMo f={f} x={0} y={0} sc={0.36} mat="them" /></g></g></g>; };

// =============================== TAP 44: AI CAM CHIA KHOA
const themNen = (f: number, id: string, toi: boolean) => <>
  <Nen id={id} a={toi ? "#20225a" : "#ffb890"} b={toi ? "#6a60a8" : "#ffe8b8"} />{toi ? sao(f, 18, 330) : <>{quang(`${id}s`, 160, 360, 300, "#fff0a0", 0.9)}{ci(160, 360, 64, "#fff3b0", 0)}</>}
  {rc(80, 400, 920, 830, toi ? "#8a7aa8" : "#ffe0b0", 6, 10)}{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.3}>{net(`M80 ${520 + i * 140} H1000`, LINE, 5)}</g>)}{hinh("M20 412 L540 170 L1060 412Z", toi ? "#6a3e6a" : "#e8705a", 11)}
  {rc(110, 620, 150, 190, toi ? "#ffe08a" : "#c8e8f4", 10, 9)}{net("M185 620 V810 M110 715 H260", LINE, 7)}{rc(820, 620, 150, 190, toi ? "#ffe08a" : "#c8e8f4", 10, 9)}{net("M895 620 V810 M820 715 H970", LINE, 7)}
  {rc(-20, 1226, 1120, 720, toi ? "#5a5488" : "#d8b490", 0, 9)}{rc(230, 1200, 620, 60, toi ? "#8a80a8" : "#f0d8b8", 8, 9)}{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.3}>{net(`M${-20 + i * 330} 1340 h240 M${120 + i * 330} 1450 h240 M${-60 + i * 330} 1630 h240`, LINE, 6)}</g>)}
  {toi && quang(`${id}d`, 540, 470, 330, "#ffe08a", 0.7)}{ci(540, 452, 26, toi ? "#fff3b0" : "#fff", 7)}
</>;
const themChieu: Fn = (f) => ({ back: themNen(f, "tch", false), front: null });
const themToi: Fn = (f) => ({ back: themNen(f, "tto", true), front: null });
/** Cua nha minh: dong | mo! (he vo trong) | mo | sam! (gio dong lai) | sam. Rong 320-760. */
const cuaNha: P = (_f, lf, a) => { const k = a === "mo!" ? sm((lf - 8) / 10) : a === "mo" ? 1 : a === "sam!" ? 1 - sm((lf - 10) / 4) : 0, r = a === "sam!" && lf > 14 && lf < 24 ? Math.sin(lf * 3) * 5 : 0; return <g transform={`translate(${r} 0)`}>{rc(320, 500, 440, 710, "#7a4a34", 8, 11)}
  {k > 0 && <><rect x={330} y={510} width={420} height={696} fill="#ffe4a8" />{rc(330, 1060, 420, 146, "#c8906a", 0, 6)}{rc(560, 760, 150, 120, "#fff", 8, 7)}{heart(635, 818, 24, "#ff8aa8")}</>}
  <g transform={`translate(750 0) scale(${1 - k * 0.8} 1) translate(-750 0)`}>{rc(330, 510, 420, 696, "#5aa088", 8, 10)}{rc(376, 560, 328, 250, "#74b8a0", 12, 8)}{rc(376, 860, 328, 290, "#74b8a0", 12, 8)}{ci(368, 836, 22, "#ffd45e", 7)}{heart(540, 690, 40, "#ffd0d8")}</g>
  {a === "sam!" && lf > 4 && lf < 20 && [0, 1, 2].map((i) => <g key={i}>{net(`M${80 + lf * 26} ${620 + i * 170} q60 -40 120 0 t120 0`, "#ffffffcc", 12)}</g>)}</g>; };
const caRot = (x: number, y: number, g: number, k = 1) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{net("M-60 0 q-24 -20 -40 -14 M-60 0 h-46 M-60 0 q-24 20 -40 14", "#5aa04a", 10)}{hinh("M-62 -24 Q20 -30 84 0 Q20 30 -62 24Z", "#ff9a4a", 8)}{net("M-30 -18 v14 M6 -16 v12", "#d86a2a", 5)}</g>;
const boRau = (x: number, y: number, g: number, k = 1) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{[-50, -18, 16, 48].map((d, i) => <g key={i}>{hinh(`M${d * 0.4} 30 Q${d - 40} -60 ${d} -120 Q${d + 40} -60 ${d * 0.4} 30Z`, i % 2 ? "#6ab85a" : "#8ad07a", 7)}</g>)}{hinh("M-24 24 L-34 84 H34 L24 24Z", "#d8f0b8", 7)}{rc(-34, 14, 68, 24, "#ff7a8a", 8, 6)}</g>;
const caTuoi = (x: number, y: number, g: number, k = 1) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{hinh("M-90 0 Q-20 -58 66 -12 L112 -44 Q98 0 112 44 L66 12 Q-20 58 -90 0Z", "#8ab8e0", 8)}{ci(-54, -8, 9, LINE, 0)}{net("M-26 -26 q14 26 0 52", LINE, 6)}</g>;
const Gio: React.FC<{ x: number; y: number; g?: number; k?: number; day?: boolean }> = ({ x, y, g = 0, k = 1, day: d }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{net("M-80 -50 Q-70 -170 0 -170 Q70 -170 80 -50", LINE, 24)}{net("M-80 -50 Q-70 -170 0 -170 Q70 -170 80 -50", "#e87a8a", 11)}{d && <>{caRot(-20, -56, -64, 0.9)}{ci(44, -62, 30, "#d8a0d8", 7)}</>}{hinh("M-108 -52 H108 L86 84 H-86Z", "#ff9aa8", 10)}{net("M-100 -6 H100 M-94 40 H94", "#fff", 10)}</g>;
/** Bo om bo rau va con ca ben trai (tay trai). */
const rauCa: P = () => <g>{boRau(200, 1120, -14, 0.95)}{caTuoi(258, 1206, 10, 0.92)}</g>;
/** Gio di cho Mit xach (ben phai nguoi Mit). */
const gioCho: P = (f) => <Gio x={905} y={1270 + Math.sin(f * 0.15) * 4} k={0.86} day />;
const doRoi = (k: number) => <>{[["c", 380, 1370, 14, 0], ["h", 500, 1392, 0, 1], ["d", 640, 1380, -12, 2], ["m", 760, 1392, 70, 3]].map(([t, x, y, g, i]) => { const q = sm(k * 1.6 - (i as number) * 0.18), X = lerp(700, x as number, q), Y = lerp(1130, y as number, q * q); return <g key={t} opacity={q > 0 ? 1 : 0}>{t === "c" ? caRot(X, Y, g as number, 1.1) : t === "h" ? <>{ci(X, Y - 6, 38, "#d8a0d8", 8)}{net(`M${X} ${Y - 44} v-22 M${X - 18} ${Y - 34} q18 30 0 62 M${X + 18} ${Y - 34} q-18 30 0 62`, "#a868a8", 6)}</> : t === "d" ? <g transform={`translate(${X} ${Y}) rotate(${g})`}>{hinh("M-76 14 Q-84 -22 -30 -22 Q60 -28 78 0 Q80 26 40 26 H-50 Q-72 26 -76 14Z", "#5ab0e8")}{day("M-6 -24 Q30 -58 52 -14", "#ffd45e", 12)}</g> : <g transform={`translate(${X} ${Y}) rotate(${g})`}>{net("M0 -10 V70", LINE, 20)}{net("M0 -10 V70", "#dfe6ee", 9)}{el(0, -34, 26, 34, "#dfe6ee", 8)}</g>}</g>; })}</>;
/** Mit doc nguoc cai gio, do roi xuong them. */
const gioDoc: P = (f, lf) => <g>{doRoi(lf / 24)}<Gio x={720} y={1080 + Math.sin(f * 0.9) * 12} g={180} k={0.86} /></g>;
/** Do cho nam tren them. */
const doCho: P = () => <g>{doRoi(9)}{boRau(170, 1330, 74, 0.86)}{caTuoi(250, 1396, 4, 0.8)}<Gio x={900} y={1350} k={0.8} /></g>;
const hongNha: Fn = (f) => ({ back: <>
  <Nen id="hng" a="#ffc89a" b="#ffeec0" />{rc(-20, 250, 1120, 980, "#ffe0b0", 0, 9)}{hinh("M-20 250 H1100 V340 H-20Z", "#e8705a", 10)}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.28}>{net(`M0 ${440 + i * 135} H1080`, LINE, 5)}</g>)}
  {rc(402, 520, 276, 360, "#fff", 12, 11)}{rc(428, 546, 224, 312, "#8a6a78", 6, 8)}{hinh("M428 546 H652 V600 Q600 640 560 596 Q520 640 480 596 Q450 636 428 606Z", "#ffb0c0", 7)}
  <g>{rc(690, 520, 60, 360, "#fff", 8, 9)}{rc(704, 540, 32, 320, "#c8e8f4", 4, 6)}</g>
  {rc(-20, 1210, 1120, 740, "#a0d080", 0, 8)}{Array.from({ length: 12 }).map((_, i) => <g key={i}>{net(`M${40 + i * 92} ${1230 + (i % 3) * 60} q-12 -30 -26 -40 M${40 + i * 92} ${1230 + (i % 3) * 60} v-50 M${40 + i * 92} ${1230 + (i % 3) * 60} q12 -30 26 -40`, "#5aa04a", 10)}</g>)}
  {quang("hngs", 980, 420, 420, "#fff0a0", 0.5)}
</>, front: null });
/** Bo ket cua so nhin tu ngoai: chi con cai mong va cai duoi. vo! = vua chui vo | lac | keo (duoi bi keo qua phai). */
const mongBo: P = (f, lf, a) => { const k = a === "vo!" ? sm(lf / 12) : 1, w = Math.sin(f * (a === "keo" ? 1.1 : 0.45)) * (a === "keo" ? 5 : 12), D = (1 - k) * 300; return <g><g transform={`translate(0 ${D}) rotate(${w * 0.3} 540 860)`}>
  {a === "keo" ? day("M600 1080 Q690 1130 768 1078", NAU, 42) : <g transform={`rotate(${w * 0.9} 600 1080)`}>{day("M600 1080 Q650 1160 700 1140 Q742 1124 730 1084", NAU, 38)}</g>}
  {hinh("M410 868 Q396 1010 430 1080 Q470 1140 540 1140 Q610 1140 650 1080 Q684 1010 670 868Z", NAU, 10)}{net("M452 920 Q444 990 462 1040", "#e4b890", 13)}</g>
  {rc(390, 850, 300, 36, "#fff", 10, 10)}</g>; };
const saoTe: P = (f) => <g>{[0, 1, 2, 3].map((i) => { const g = f * 0.16 + i * 1.57; return <path key={i} transform={`translate(${Math.cos(g) * 190} ${-240 + Math.sin(g) * 40}) scale(0.9)`} d="M0 -34 L10 -10 L36 -8 L16 8 L22 34 L0 20 L-22 34 L-16 8 L-36 -8 L-10 -10Z" fill="#ffe05a" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />; })}</g>;
const Chia: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}>{ci(-74, 0, 40, "none", 20)}<circle cx={-74} cy={0} r={40} fill="none" stroke="#ffd45e" strokeWidth={9} />{[-8, 20].map((g) => <g key={g} transform={`rotate(${g} -40 0)`}>{hinh("M-36 -14 H74 V14 H62 V30 H46 V14 H30 V26 H16 V14 H-36Z", g > 0 ? "#ffc83a" : "#e8eef4", 7)}{ci(-30, 0, 24, g > 0 ? "#ffc83a" : "#e8eef4", 7)}{ci(-34, 0, 8, "#8a6a78", 4)}</g>)}{heart(-84, 62, 26, "#ff6a8a")}</g>;
const banChia = (x: number) => <>{rc(x - 220, 1290, 440, 44, "#c8824e", 16, 10)}{rc(x - 180, 1334, 36, 130, "#a8683e", 8, 9)}{rc(x + 144, 1334, 36, 130, "#a8683e", 8, 9)}<Chia x={x} y={1256} k={1.05} /></>;
/** Phong khach nhin tu trong. lo: da mat khung cua so. Cua so ben trai (120-540, 470-880). */
const khach44 = (id: string, lo: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a="#d8e8ff" b="#a8c0e8" tuong="nang" />
  {lo ? <>{hinh("M96 470 L160 440 L250 462 L340 436 L430 464 L520 440 L566 480 L550 580 L574 690 L548 790 L570 890 L470 916 L380 892 L270 918 L180 894 L92 908 L112 780 L88 660 L110 560Z", "#b8785a", 9)}{hinh("M124 492 L330 476 L534 498 L528 868 L330 880 L130 866Z", "#ffc890", 7)}{ci(430, 590, 46, "#fff0b0", 0)}</> : <>{rc(98, 448, 464, 454, "#fff", 14, 11)}{rc(126, 476, 408, 398, "#ffc890", 6, 8)}{ci(430, 570, 46, "#fff0b0", 0)}</>}
  <Ke x={650} y={520} w={360} n={4} seed={3} /><KhungAnh x={710} y={570} w={220} h={160} mau="#ffe0ea" /><San mau="#c89a78" /><Tham mau="#e88a9a" nhat="#ffc8d0" />
</>, front: banChia(330) });
const khachTrong = khach44("kht", false), khachLo = khach44("khl", true);
/** Dau Bo lo ra o cua so (nhin tu trong): thay | noi | cuoi | keo. Noi thi mieng tu may. */
const boKet: P = (f, lf, a) => { const [m, noi] = a.split("_"), M = ({ thay: ["wide", "up"], buon: ["half", "worry"], cuoi: ["happy", "worry"], keo: ["wide", "worry"] } as Record<string, [Eyes, Brow]>)[m] ?? ["open", "none"], keo = m === "keo", y = 690 + (keo ? Math.sin(f * 1.1) * 5 : 0), v = m === "thay" ? Math.sin(f * 0.6) * 22 : Math.sin(f * 0.16) * 8;
  return <g><clipPath id="bkc"><rect x={0} y={380} width={620} height={494} /></clipPath><g clipPath="url(#bkc)"><Nguoi ai="h" x={330 + (keo ? 14 : 0)} y={y} sc={0.8} mat={M[0]} may={M[1]} nhin={m === "thay" ? [0, 26] : [16, 4]} an chop={nhay(f)} mo={noi && lf < 34 ? 0.15 + 0.75 * Math.abs(Math.sin(f * 0.5)) : keo ? 0.5 : 0} /></g>{rc(84, 872, 492, 34, "#fff", 10, 10)}
    {keo ? <>{tay(262, 880, 606, 1036 + Math.sin(f * 1.1) * 5, 0.8, NAU, 50)}{tay(410, 880, 610, 996 + Math.sin(f * 1.1) * 5, 0.8, NAU, 20)}</> : <>{tay(262, 880, 250 - v * 0.4, 1070 + v, 0.8)}{tay(410, 880, 420 + v * 0.4, 1070 - v, 0.8)}</>}</g>; };
/** Khung cua so deo ngang bung nhu cai phao (@bo). */
const khungDeo: P = (f) => <g transform={`translate(0 -24) rotate(${Math.sin(f * 0.5) * 3} 290 1180)`}>{hinh("M96 1120 L60 1176 V1226 L112 1160Z M484 1120 L520 1176 V1226 L468 1160Z", "#fff", 9)}{rc(48, 1172, 484, 62, "#fff", 12, 10)}{net("M70 1190 H510", "#c8d4e4", 7)}{hinh("M150 1172 L174 1136 L204 1172Z M380 1172 L402 1132 L436 1172Z", "#c8e8f4", 6)}</g>;
/** Can chot cua: tay Bo gat xuong. Khong co nhan vat. */
const chotCua: Fn = (f) => { const k = sm((f - 6) / 8); return { back: <>
  <Nen id="cht" a="#8ad0b8" b="#5aa088" />{rc(-20, -20, 660, 1960, "#74b8a0", 0, 12)}{rc(60, 200, 440, 620, "#8ac8b0", 30, 10)}{rc(60, 1000, 440, 800, "#8ac8b0", 30, 10)}{rc(640, -20, 70, 1960, "#4a8870", 0, 10)}{rc(710, -20, 420, 1960, "#ffe4a8", 0, 10)}
  {rc(420, 700, 260, 480, "#ffd45e", 40, 12)}{ci(550, 1080, 26, LINE, 0)}{rc(540, 1080, 20, 60, LINE, 6, 0)}{rc(660, 790, 60 + k * 110, 70, "#e8eef4", 12, 11)}
  <g transform={`translate(550 850) rotate(${lerp(-90, 0, k)})`}>{ci(0, 0, 62, "#ffe89a", 11)}{rc(-26, -26, 190, 52, "#e8b040", 24, 11)}</g>
  {(() => { const g = lerp(-1.57, 0, k), x = 550 + Math.cos(g) * 130, y = 850 + Math.sin(g) * 130; return <>{net(`M1120 1500 Q960 1200 ${x + 40} ${y + 30}`, LINE, 40)}{ci(x + 20, y + 14, 66, NAU, 14)}</>; })()}
  {f > 14 && [0, 1, 2, 3].map((i) => <g key={i}>{net(`M${800 + Math.cos(-1.4 + i * 0.6) * 80} ${760 + Math.sin(-1.4 + i * 0.6) * 80} l${Math.cos(-1.4 + i * 0.6) * 60} ${Math.sin(-1.4 + i * 0.6) * 60}`, "#fff", 16)}</g>)}
</>, front: null }; };
/** Canh cuoi: hai cai dau ket chung mot lo cua so. Khong them nhan vat. */
const haiKet: Fn = (f) => { const r = Math.sin(f * 0.8) * (f % 50 < 16 ? 7 : 0), c = nhay(f), e: [Eyes, Brow] = f < 34 ? ["wide", "worry"] : ["happy", "worry"]; return { back: <>
  <Nen id="hkt" a="#a8b8e0" b="#7a88c0" tuong="mat" />
  {hinh("M40 560 L160 520 L320 550 L470 516 L640 552 L800 518 L950 548 L1040 530 L1050 680 L1024 800 L1056 930 L1036 1040 L880 1064 L700 1034 L540 1066 L360 1036 L200 1062 L40 1040 L56 900 L28 760Z", "#b8785a", 10)}{hinh("M74 588 L540 566 L1010 584 L1006 1004 L540 1020 L78 1006Z", "#2a2c66", 8)}<clipPath id="hkc"><path d="M60 480 H1020 V1006 H60Z" /></clipPath>
  <g clipPath="url(#hkc)"><Nguoi ai="h" x={318 + r} y={806} sc={0.96} mat={e[0]} may={e[1]} nhin={[18, 6]} an chop={c} tilt={5} /><Nguoi ai="w" x={764 + r} y={806} sc={0.96} mat={e[0]} may={e[1]} nhin={[-18, 6]} an chop={nhay(f, 20)} tilt={-5} /></g>
  {hinh("M30 1012 L200 1000 L400 1016 L620 1000 L860 1016 L1052 1002 V1060 L880 1072 L700 1050 L540 1074 L360 1050 L200 1070 L30 1056Z", "#d8987a", 9)}
  {tay(222, 1030, 190, 1150, 0.96)}{tay(410, 1030, 430 + r, 1150, 0.96)}{tay(664, 1030, 640 + r, 1150, 0.96, TIM)}{tay(858, 1030, 890, 1150, 0.96, TIM)}
</>, front: <><San mau="#9a7a88" y={1240} /><g transform="translate(860 1400) rotate(-7)">{rc(-150, -110, 300, 210, "none", 12, 40)}<rect x={-150} y={-110} width={300} height={210} rx={12} fill="none" stroke="#fff" strokeWidth={22} /></g>{banChia(330)}</> }; };

// =============================== TAP 45: DON MOT CHUT THOI
/** Thung giay viet chu BO. */
const Thung: React.FC<{ x: number; y: number; k?: number; con?: React.ReactNode }> = ({ x, y, k = 1, con }) => <g transform={`translate(${x} ${y}) scale(${k})`}>{hinh("M-150 -90 L-196 -140 L-60 -150 L0 -90Z M150 -90 L196 -140 L60 -150 L0 -90Z", "#d8a468")}{hinh("M-150 -92 H150 V-60 H-150Z", "#8a5a34", 6)}{con}{rc(-150, -76, 300, 196, "#e8bc84", 8, 10)}{tx(0, 58, 96, "BỎ", "#e8405f", "#fff")}</g>;
const Ao: React.FC<{ x: number; y: number; k?: number; g?: number }> = ({ x, y, k = 1, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{hinh("M-60 -100 L-20 -110 Q0 -88 20 -110 L60 -100 L124 -40 L84 0 L64 -18 V100 H-64 V-18 L-84 0 L-124 -40Z", "#7ab8e8")}{net("M-60 30 H60 M-60 64 H60", "#fff", 11)}{[[-26, -30, 17], [30, 6, 21], [-20, 74, 15]].map(([a, b, r], i) => <g key={i}><ellipse cx={a} cy={b} rx={r} ry={r * 0.86} fill="#4a4a78" stroke={LINE} strokeWidth={6} strokeDasharray="9 5" /></g>)}</g>;
const Ghe: React.FC<{ x: number }> = ({ x }) => <g>{rc(x - 84, 1010, 168, 270, "#e8a45e", 22, 10)}{rc(x - 56, 1044, 112, 110, "#ffd8a0", 14, 7)}{rc(x - 100, 1270, 200, 44, "#d88a4a", 14, 10)}{rc(x - 88, 1314, 30, 130, "#b8703a", 8, 9)}{rc(x + 58, 1314, 30, 130, "#b8703a", 8, 9)}</g>;
const khachGon: Fn = (f) => ({ back: <>
  <Nen id="kgn" a="#fff4d0" b="#ffdca0" tuong="nang" /><CuaSo f={f} x={390} y={300} w={300} h={270} rem="#e87a7a" /><Ke x={40} y={540} w={270} n={3} seed={2} /><KhungAnh x={770} y={370} w={230} h={170} mau="#ffe0ea" /><San mau="#d8a878" /><Tham mau="#8ac0d8" nhat="#c8e8f4" /><Ghe x={540} />
</>, front: null });
/** aoThung: ghe (mang tren ghe) | tay (Mit nhon len tren thung) | roi! (tha vo thung) */
const aoThung: P = (f, lf, a) => a === "ghe" ? <Ao x={540} y={1100} k={0.86} /> : a === "tay" ? <Ao x={520} y={1020 + Math.sin(f * 0.2) * 4} k={0.82} g={Math.sin(f * 0.2) * 5} /> : (() => { const k = sm(lf / 10); return <Ao x={lerp(520, 330, k)} y={lerp(1010, 1120, k * k)} k={lerp(0.82, 0.62, k)} g={-24 * k} />; })();
/** Thung Bo om truoc bung (@bo). ao = co cai ao trong thung. dat = de tren ban bep. */
const thungBo: P = (_f, _lf, a) => a === "dat" ? <Thung x={540} y={1330} k={0.86} /> : <Thung x={290} y={1186} k={0.84} con={a === "ao" ? <Ao x={20} y={-110} k={0.7} g={-14} /> : null} />;
/** Cay choi. (x, y) = giua can; len = long choi huong len. */
const Choi: React.FC<{ x: number; y: number; k?: number; g?: number; len?: boolean }> = ({ x, y, k = 1, g = 0, len }) => <g transform={`translate(${x} ${y}) rotate(${g + (len ? 180 : 0)}) scale(${k})`}>{day("M0 -330 V120", "#c8824e", 15)}{hinh("M-34 110 H34 L84 330 Q40 350 0 336 Q-40 350 -84 330Z", "#ffd45e", 10)}{net("M-20 170 L-46 316 M0 170 V320 M20 170 L46 316", "#d8a02a", 7)}{rc(-42, 100, 84, 40, "#e8405f", 10, 8)}</g>;
const choi: P = (f, _lf, a) => a === "len" ? <Choi x={540} y={990} k={0.98} len g={Math.sin(f * 0.08) * 2} /> : a === "dua" ? <Choi x={690} y={1060} k={0.9} g={12} /> : <Choi x={948} y={1060} k={0.98} />;
/** Khan cot dau Mit (theo dau), chua cai no. */
const khanCot: P = () => <g>{hinh("M-196 -112 Q-120 -196 0 -204 Q120 -196 196 -112 Q100 -150 0 -152 Q-100 -150 -196 -112Z", "#ff8aa0")}{[-110, -56, 56, 110].map((x) => <g key={x}>{ci(x, -170 + Math.abs(x) * 0.17, 9, "#fff", 0)}</g>)}{hinh("M184 -124 L250 -150 L236 -96Z M184 -120 L240 -66 L200 -60Z", "#ff8aa0", 8)}<path d="M0 -186 L-78 -240 Q-100 -190 -78 -142 Z M0 -186 L78 -240 Q100 -190 78 -142 Z" fill="#ffd45e" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{ci(0, -186, 20, "#f2a93a", 6)}</g>;
const Noi45: React.FC<{ x: number; y: number; k?: number; up?: boolean }> = ({ x, y, k = 1, up }) => <g transform={`translate(${x} ${y}) scale(${k} ${up ? -k : k})`}>{rc(-196, -52, 60, 34, "#5a5a78", 14, 9)}{rc(136, -52, 60, 34, "#5a5a78", 14, 9)}{hinh("M-140 -70 H140 L132 40 Q118 84 84 70 Q40 96 0 76 Q-60 100 -104 74 Q-132 60 -132 20Z", "#b8c4d8", 10)}{rc(-152, -88, 304, 30, "#d8e0ee", 14, 9)}{net("M-84 -10 q26 26 52 0 M40 20 q22 22 44 0", "#7a86a0", 9)}</g>;
const noiMop: P = (f) => <Noi45 x={480} y={1110 + Math.sin(f * 0.2) * 3} k={0.86} />;
/** Noi up tren dau Bo (theo dau). ! = vua up. */
const noiDoi: P = (_f, lf, a) => <g transform={`translate(0 ${a === "!" ? -130 * (1 - sm(lf / 8)) : 0}) rotate(-5)`}><Noi45 x={0} y={-224} k={0.98} up /></g>;
const bep45: Fn = (f) => ({ back: <>
  <Nen id="b45" a="#ffe8e0" b="#f8c0b8" tuong="nang" /><CuaSo f={f} x={80} y={320} w={270} h={250} rem="#7ac0a0" />{rc(560, 330, 460, 34, "#b8864e", 8, 9)}{[620, 760, 900].map((x, i) => <g key={x}>{net(`M${x} 364 V410`, LINE, 9)}{i === 1 ? <>{ci(x, 470, 58, "#5a6a8a", 9)}{net(`M${x} 528 V600`, LINE, 16)}</> : <>{rc(x - 44, 410, 88, 70, ["#ffb84a", "", "#7ab8e0"][i], 12, 9)}{net(`M${x} 480 V570`, LINE, 14)}</>}</g>)}
  {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 11 }).map((__, c) => <g key={`${r}${c}`} opacity={0.45}>{rc(c * 100 - 10, 800 + r * 100, 98, 98, (r + c) % 2 ? "#fff" : "#ffd0c8", 6, 4)}</g>))}
</>, front: <MatBan mau="#b8805a" vien="#ffd8b0" /> });
const Dieu: React.FC<{ x: number; y: number; k?: number; g?: number }> = ({ x, y, k = 1, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{day("M0 130 q30 40 0 80 q-30 40 0 80", "#ff7a9a", 8)}{hinh("M0 -140 L104 0 L0 140 L-104 0Z", "#ffd45e", 10)}{hinh("M0 -140 L104 0 H0Z", "#ff7a5a", 7)}{hinh("M0 140 L-104 0 H0Z", "#5ab0e8", 7)}{net("M0 -136 V136 M-100 0 H100", LINE, 7)}{hinh("M34 20 L74 30 L52 60 L30 48Z", "#6a4a5a", 6)}</g>;
const Du: React.FC<{ x: number; y: number; k?: number; g?: number }> = ({ x, y, k = 1, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{day("M0 -60 L20 60 L-10 150 q-6 40 -46 26", "#8a5a3a", 11)}{hinh("M-150 -50 Q-130 -170 0 -178 Q130 -170 150 -50 Q120 -80 96 -50 Q70 -86 44 -40 Q20 -84 0 -50 Q-26 -84 -50 -50 Q-76 -84 -100 -50 Q-124 -80 -150 -50Z", "#c8a0f0", 10)}{net("M0 -176 Q-46 -110 -50 -54 M0 -176 Q50 -110 44 -46", LINE, 6)}{net("M96 -54 l40 40", LINE, 8)}</g>;
const Vo: React.FC<{ x: number; y: number; k?: number; g?: number; a?: string; b?: string }> = ({ x, y, k = 1, g = 0, a = "#ff6a6a", b = "#fff" }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{hinh("M-34 -90 H40 V20 Q42 46 74 54 Q116 68 100 104 Q84 134 36 120 Q-36 100 -34 40Z", a)}<path d="M-30 -52 H38 M-30 -12 H38 M-32 30 H40" stroke={b} strokeWidth={15} fill="none" />{rc(-42, -108, 90, 32, b, 12, 8)}</g>;
const dieu: P = (f) => <Dieu x={440} y={1130 + Math.sin(f * 0.15) * 4} k={0.78} g={14} />;
const duGay: P = (f) => <Du x={650} y={1130 + Math.sin(f * 0.15 + 1) * 4} k={0.72} g={-8} />;
const Hop: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => <g>{rc(x, y, w, h, c, 8, 9)}{rc(x + w / 2 - 14, y, 28, h, "#ffffff88", 0, 0)}{rc(x, y, w, h, "none", 8, 9)}</g>;
/** Dong do cu cao dan sau lung (tren gac): 1 | 2. */
const donDo: P = (_f, lf, a) => { const k = sm(lf / 14); return <g><Hop x={-30} y={930} w={210} h={270} c="#e8bc84" /><Hop x={900} y={900} w={220} h={300} c="#d8a46e" />{(a !== "1") && <g transform={`translate(0 ${a === "2!" ? (1 - k) * -90 : 0})`} opacity={a === "2!" ? k : 1}><Hop x={-20} y={760} w={170} h={170} c="#8ac0d8" /><Hop x={920} y={740} w={180} h={160} c="#ff9ab0" /><Dieu x={90} y={660} k={0.6} g={-20} /><Vo x={985} y={650} k={0.72} g={12} /></g>}</g>; };
const gacMai = (id: string, toi: boolean): Fn => (f) => ({ back: <>
  <Nen id={id} a={toi ? "#5a4258" : "#e8b888"} b={toi ? "#8a5a5e" : "#c88a62"} />{rc(-20, 620, 1120, 640, toi ? "#7a5260" : "#d89c6e", 0, 8)}{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.35}>{net(`M0 ${760 + i * 120} H1080`, LINE, 6)}</g>)}
  {hinh("M-20 250 L540 250 L-20 860Z M1100 250 L540 250 L1100 860Z", toi ? "#4a3450" : "#b87a54", 10)}{[0, 1, 2].map((i) => <g key={i} opacity={0.5}>{net(`M${400 - i * 170} 250 L-20 ${710 - i * 185} M${680 + i * 170} 250 L1100 ${710 - i * 185}`, LINE, 8)}</g>)}
  {!toi && <>{ci(540, 420, 96, "#fff", 11)}{ci(540, 420, 76, "#bfe8ff", 7)}{net("M540 344 V496 M464 420 H616", LINE, 9)}<path d="M480 470 L250 1240 H760 L610 470Z" fill="#fff6c0" opacity={0.3} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.7}>{ci(400 + mod(i * 97 + f * 0.6, 300), 620 + mod(i * 131 + f * 0.8, 520), 6, "#fff8d0", 0)}</g>)}</>}
  <San mau={toi ? "#6a4450" : "#b87a50"} />
</>, front: null });
/** Cai den cu duoi san: tat | chop! | sang. Bat sang thi hien hai cai bong tren vach (bongDoi). */
const denCu: P = (f, lf, a) => { const s = a === "sang" || (a === "chop!" && (lf > 26 || (lf > 6 && Math.floor(lf / 4) % 2 === 0))); return <g transform="translate(540 1300)">{s && quang("dcq", 0, -60, 420, "#ffdf80", 0.7)}{rc(-60, 60, 120, 30, "#b8703a", 10, 9)}{rc(-14, 0, 28, 64, "#d8944a", 6, 8)}{hinh("M-96 6 L-56 -124 H56 L96 6Z", s ? "#ffe89a" : "#b8a088", 10)}{net("M-30 -110 L-54 -6 M30 -110 L54 -6", LINE, 5)}{hinh("M50 -40 l26 -8 l10 26 l-26 8Z", "#ff9ab0", 6)}{s && [0, 1, 2, 3, 4].map((i) => <g key={i}>{net(`M${Math.cos(-2.7 + i * 0.57) * 150} ${-60 + Math.sin(-2.7 + i * 0.57) * 130} l${Math.cos(-2.7 + i * 0.57) * 40} ${Math.sin(-2.7 + i * 0.57) * 40}`, "#fff3b0", 11)}</g>)}</g>; };
/** Hai cai bong tren vach. xa = con cach nhau | gan! = xich lai dinh nhau, thanh trai tim o giua. */
const bongDoi: P = (_f, lf, a) => { const k = a === "gan!" ? sm((lf - 6) / 14) : a === "gan" ? 1 : 0, d = lerp(290, 214, k), B = "#3a2440"; return <g opacity={0.62}>{quang("bdq", 540, 560, 560, "#ffdf90", 0.9)}{[-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * d} 590) scale(0.92) rotate(${-s * 7 * k})`}><path d="M-236 4 C-236 -132 -132 -204 0 -204 C132 -204 236 -132 236 4 C236 122 134 172 0 172 C-134 172 -236 122 -236 4Z" fill={B} /><path d="M-120 160 H120 L150 420 H-150Z" fill={B} />{s < 0 ? <path d="M-150 -190 H150 L140 -300 Q0 -330 -140 -300Z" fill={B} /> : <path d="M0 -186 L-88 -250 V-130Z M0 -186 L88 -250 V-130Z" fill={B} />}</g>)}</g>; };
const nenNgap = (f: number, id: string) => <><Nen id={id} a="#c8b8e8" b="#e8a8a8" tuong="mat" /><CuaSo f={f} x={390} y={300} w={300} h={270} troi="dem" rem="#e87a7a" /><Ke x={40} y={540} w={270} n={3} seed={2} /><KhungAnh x={770} y={370} w={230} h={170} mau="#ffe0ea" /></>;
/** Phong khach ngap do toi co. Dau hai dua o y ~860, do bat dau tu y ~1040. */
const khachNgap: Fn = (f) => ({ back: <>{nenNgap(f, "kng")}<Hop x={-40} y={880} w={180} h={300} c="#8ac0d8" /><Hop x={950} y={840} w={190} h={330} c="#ffb84a" /></>, front: <>
  <Hop x={-30} y={1090} w={300} h={320} c="#e8bc84" /><Hop x={840} y={1080} w={280} h={330} c="#d8a46e" /><Dieu x={330} y={1190} k={0.86} g={24} /><Du x={760} y={1190} k={0.84} g={-14} /><Hop x={90} y={1040} w={150} h={90} c="#ff9ab0" /><Vo x={920} y={1080} k={0.76} g={-20} /><Hop x={-20} y={1340} w={420} h={620} c="#7ab8a0" /><Hop x={680} y={1340} w={420} h={620} c="#c8a0f0" /><Hop x={440} y={1200} w={200} h={210} c="#8ad0b8" /><Ao x={740} y={1376} k={0.8} g={8} /><Vo x={930} y={1380} k={0.9} g={40} a="#5ab0e8" b="#ffe36a" />
  <Thung x={250} y={1376} k={0.98} /><rect y={1480} x={-20} width={1120} height={480} fill="#a87a68" stroke={LINE} strokeWidth={9} /></> });
/** Truoc cong sang hom sau: cay choi trong thung BO, hai dua lo dau o cua so (nguoi that dung [500,760,.6] va [830,760,.6]). */
const congBo: Fn = (f) => ({ back: <>
  <Nen id="cbo" a="#a8e0f8" b="#fff0c8" />{quang("cbos", 140, 380, 260, "#fff3a0", 0.9)}{ci(140, 380, 60, "#ffe36a", 0)}
  {rc(300, 420, 820, 830, "#ffe0b0", 6, 10)}{hinh("M230 432 L700 190 L1160 432Z", "#e8705a", 11)}{rc(336, 540, 680, 420, "#fff", 14, 11)}{rc(366, 568, 620, 370, "#7a5a78", 6, 8)}<Hop x={370} y={568} w={110} h={120} c="#8ac0d8" /><Hop x={860} y={568} w={120} h={110} c="#ffb84a" /><Dieu x={670} y={650} k={0.5} g={12} />
</>, front: <>
  {rc(336, 936, 680, 40, "#fff", 10, 11)}{rc(300, 976, 820, 274, "#ffe0b0", 0, 0)}{net("M300 976 V1250", LINE, 10)}<g transform="translate(0 10)"><Du x={420} y={960} k={0.42} g={-60} /><Vo x={680} y={960} k={0.56} g={20} /><Hop x={900} y={880} w={110} h={66} c="#ff9ab0" /></g>
  {rc(-20, 1236, 1120, 710, "#a8d488", 0, 9)}{hinh("M600 1240 H900 L1010 1940 H380Z", "#f0d8b0", 8)}{Array.from({ length: 11 }).map((_, i) => (i < 6 || i > 8) && <g key={i}>{hinh(`M${i * 104 - 20} 1390 V1120 L${i * 104 + 18} 1080 L${i * 104 + 56} 1120 V1390Z`, "#fff", 9)}</g>)}{rc(-20, 1180, 620, 30, "#fff", 0, 8)}{rc(910, 1180, 200, 30, "#fff", 0, 8)}
  <Thung x={205} y={1350} k={0.98} con={<Choi x={0} y={-330} k={0.98} len g={5 + Math.sin(f * 0.06) * 2} />} /></> });

// =============================== TAP 46: CHO EM MOT MIENG
const hemDemNen = (f: number, id: string) => <>
  <Nen id={id} a="#1e1c50" b="#6a5090" />{sao(f, 16, 420)}
  {rc(-20, 380, 330, 840, "#4a4080", 0, 9)}{rc(770, 340, 340, 880, "#54488c", 0, 9)}{[[40, 460], [180, 460], [830, 430], [970, 430], [970, 620]].map(([x, y], i) => <g key={i}>{rc(x, y, 90, 104, i % 2 ? "#ffd86a" : "#2a2458", 8, 7)}{net(`M${x + 45} ${y} v104`, LINE, 6)}</g>)}
  {net("M-10 400 Q540 520 1090 360", "#2a2050", 7)}<San mau="#6a5c90" gach />
</>;
const xeHT = (f: number, k: number) => <g transform={`translate(540 1200) scale(${k})`}>
  {quang("xhq", 0, -480, 520, "#ffd070", 0.75)}{rc(-226, -650, 18, 420, "#b8703a", 4, 8)}{rc(208, -650, 18, 420, "#b8703a", 4, 8)}{hinh("M-280 -640 L-230 -740 H230 L280 -640Z", "#e8505a", 10)}{[-210, -126, -42, 42, 126, 210].map((x, i) => <g key={i}>{hinh(`M${x - 42} -640 h84 q-6 46 -42 46 q-36 0 -42 -46Z`, i % 2 ? "#fff" : "#e8505a", 8)}</g>)}
  {ci(0, -474, 26, "#fff3a0", 7)}
  <Khoi f={f} x={-60} y={-390} /><Khoi f={f + 20} x={50} y={-400} />{hinh("M-140 -380 H140 L128 -236 H-128Z", "#c0c8d8", 10)}{rc(-154, -396, 308, 32, "#e0e6f0", 14, 9)}
  <g transform={`rotate(${Math.sin(f * 0.16) * 12} 60 -400)`}>{net("M60 -390 L120 -520", LINE, 20)}{net("M60 -390 L120 -520", "#dfe6ee", 8)}{net("M240 -400 Q200 -520 126 -524", LINE, 26)}{net("M240 -400 Q200 -520 126 -524", "#a8b0a8", 14)}{ci(120, -524, 26, "#a8b0a8", 8)}</g>
  {rc(-170, -590, 340, 84, "#fff6d0", 14, 9)}{tx(0, -530, 58, "HỦ TIẾU GÕ", "#d83a4a", "#fff")}
  {rc(-250, -240, 500, 230, "#5aa8b8", 16, 11)}{rc(-250, -240, 500, 44, "#8ad0dc", 14, 9)}{[-150, 0, 150].map((x) => <g key={x}>{rc(x - 56, -166, 112, 110, "#c8f0f4", 10, 8)}{el(x, -80, 36, 14, "#fff", 6)}</g>)}{ci(-160, 6, 50, "#4a4468", 11)}{ci(-160, 6, 17, "#e8e8f0", 7)}{ci(160, 6, 50, "#4a4468", 11)}{ci(160, 6, 17, "#e8e8f0", 7)}
</g>;
const xeHuTieu: Fn = (f) => ({ back: <>{hemDemNen(f, "xht")}{xeHT(f, 1.02)}</>, front: null });
/** Ban tay Bo giau sau lung gio hai ngon (ben TRAI nguoi Bo). ! = vua gio len. */
const haiNgon: P = (f, lf, a) => { const k = a === "!" ? sm(lf / 8) : 1; return <g transform={`translate(${lerp(180, 128, k)} ${lerp(1150, 1130, k)})`}>{net("M100 20 Q50 60 6 20", LINE, 13)}{day(`M-14 -14 L${-30 + Math.sin(f * 0.5) * 3} -78 M14 -16 L${30 + Math.sin(f * 0.5) * 3} -80`, NAU, 24)}{ci(0, 0, 36, NAU, 9)}{tx(4, 112, 66, "2 TÔ", "#ffe36a", "#5a2a1a")}</g>; };
const banNhua: Fn = (f) => ({ back: <>{hemDemNen(f, "bnh")}<g transform="translate(0 -130)">{xeHT(f, 0.86)}</g></>, front: <>{hinh("M10 1240 H1070 L1110 1330 H-30Z", "#ff6a6a", 11)}{net("M60 1266 H1020", "#ffb0a8", 11)}{rc(-20, 1330, 1120, 40, "#d84a50", 0, 10)}{rc(70, 1370, 60, 580, "#d84a50", 10, 10)}{rc(950, 1370, 60, 580, "#d84a50", 10, 10)}{rc(130, 1370, 820, 580, "#5a4c80", 0, 0)}
  <g transform="translate(980 1250)">{rc(-34, -110, 68, 110, "#e8303a", 14, 9)}{hinh("M-20 -110 L-8 -150 H8 L20 -110Z", "#5aa04a", 8)}</g></> });
/** Doi dua Bo gio (tay phai Bo). */
const duaBo: P = (f) => <Dua f={f} x={476} y={1106} g={18} k={0.86} />;
/** Soi hu tieu dai khong dut tu to len mieng Mit (@mit, to o x~690). */
const soiDai: P = (f) => <g>{[0, 14].map((d) => { const p = `M${790 + d * 0.4} ${962} Q${760 + Math.sin(f * 0.7) * 26 + d} 1040 ${745 + Math.sin(f * 0.7 + 1) * 18 + d} 1100 T${720 + d} 1220`; return <g key={d}>{net(p, LINE, 14)}{net(p, "#fffbe8", 8)}</g>; })}</g>;
/** Bung sau khi an: tron (Mit) | xep (Bo). Ve tren than (@). */
const bungTron: P = (f) => <g>{ci(790, 1186, 150 + Math.sin(f * 0.2) * 4, TIM, 10)}<ellipse cx={790} cy={1196} rx={106} ry={112} fill="#f4ecff" />{net("M784 1236 q6 8 12 0", LINE, 7)}{net("M700 1110 Q720 1070 760 1056", "#fff", 11)}</g>;
const bungXep: P = (f) => <g>{net("M250 1140 Q290 1170 330 1140 M256 1190 Q290 1214 324 1190", LINE, 8)}<g transform={`rotate(${-9 + Math.sin(f * 0.7) * 6} 150 1130)`}>{tx(150, 1100, 78, "ỌT ỌT", "#fff3b0", "#5a2a1a")}</g></g>;
const hemTrang: Fn = (f) => { const o = f * 5; return { back: <>
  <Nen id="htr" a="#20205c" b="#8a6aa8" />{sao(f, 26, 560)}{quang("htrm", 540, 470, 340, "#fff0b8", 0.9)}{ci(540, 470, 104, "#fff6cf", 0)}{ci(510, 446, 17, "#f0dfa0", 0)}{ci(572, 500, 24, "#f0dfa0", 0)}
  {[0, 1, 2, 3].map((i) => { const x = mod(i * 370 + o, 1480) - 330; return <g key={i}>{rc(x, 740 + (i % 2) * 70, 300, 500, i % 2 ? "#4c4488" : "#5a4a90", 4, 9)}{hinh(`M${x - 26} ${750 + (i % 2) * 70} L${x + 150} ${640 + (i % 2) * 70} L${x + 326} ${750 + (i % 2) * 70}Z`, "#382e6a", 9)}{rc(x + 100, 850 + (i % 2) * 60, 100, 100, i % 2 ? "#ffd86a" : "#2a2458", 8, 8)}</g>; })}
  {rc(-20, 1200, 1120, 750, "#7a6aa0", 0, 9)}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.35}>{net(`M${mod(i * 220 + o, 1320) - 160} ${1320 + (i % 3) * 110} h130`, LINE, 7)}</g>)}
</>, front: null }; };
const bepMi: Fn = (f) => ({ back: <>
  <Nen id="bmi" a="#ffdcb0" b="#e89a80" tuong="mat" /><CuaSo f={f} x={70} y={320} w={270} h={250} troi="dem" rem="#7a9ad8" /><DenTha x={540} y={320} mau="#5ab0a0" /><Ke x={740} y={540} w={290} n={4} seed={1} />{quang("bmiq", 540, 760, 560, "#fff0b0", 0.5)}
</>, front: <MatBan mau="#a8683e" vien="#e8b078" /> });
/** Bac them truoc nha, cua so sau lung ben PHAI co Mit ngo ra. */
const bacThem: Fn = (f) => ({ back: <>
  <Nen id="bth" a="#2a2868" b="#5a4a88" />{rc(-20, 250, 1120, 980, "#8a78a8", 0, 9)}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.26}>{net(`M0 ${380 + i * 140} H1080`, LINE, 5)}</g>)}{rc(40, 560, 250, 650, "#5aa088", 8, 10)}{rc(76, 610, 178, 230, "#74b8a0", 12, 8)}
  {quang("bthq", 770, 700, 460, "#ffe08a", 0.8)}{rc(510, 520, 520, 430, "#fff", 14, 11)}{rc(540, 548, 460, 374, "#ffe4a0", 6, 8)}<clipPath id="bthc"><rect x={544} y={552} width={452} height={366} /></clipPath><g clipPath="url(#bthc)"><Nguoi ai="w" x={780} y={780 + Math.sin(f * 0.12) * 6} sc={0.86} mat={f % 74 > 70 ? "half" : "wide"} may="up" nhin={[-18, 26]} an /></g>{rc(490, 916, 560, 38, "#fff", 10, 10)}
  {rc(-20, 1200, 1120, 750, "#5a5080", 0, 9)}{rc(-20, 1280, 1120, 70, "#9a8ab0", 6, 10)}{rc(-20, 1350, 1120, 120, "#7a6c98", 0, 9)}
</>, front: null });
/** Doi dua noi dai tu cua so tho xuong to cua Bo. */
const duaDai: P = (f, lf) => { const k = sm((lf - 20) / 24), x = lerp(700, 352, k), y = lerp(1000, 1146, k) + Math.sin(f * 0.2) * 6; return <g opacity={lf > 18 ? 1 : 0}>{day(`M850 900 L${x} ${y} M880 926 L${x + 14} ${y + 24}`, "#e8b060", 10)}{day("M850 900 L800 928 M880 926 L828 954", "#e8405f", 13)}{ci(864, 912, 26, TIM, 9)}</g>; };

// =============================== TAP 47: MUA ROI KIA
/** Dam may nho co mat. li | sang | cuoi | huyt; mua: dang mua, cao = chieu dai mua. */
const May: React.FC<{ f: number; x: number; y: number; k?: number; mat?: string; mua?: number; c?: string }> = ({ f, x, y, k = 1, mat = "li", mua = 0, c = "#8f9ccc" }) => <g transform={`translate(${x} ${y + Math.sin(f * 0.1 + x) * 7}) scale(${k})`}>
  {mua > 0 && Array.from({ length: 9 }).map((_, i) => { const q = mod(f * 13 + i * 67, mua); return <g key={i} opacity={1 - q / mua * 0.5}>{net(`M${-110 + i * 28} ${70 + q} l-5 34`, "#3f9be6", 11)}</g>; })}
  <path d={maymay} fill={c} stroke={LINE} strokeWidth={10 / Math.max(0.8, k)} strokeLinejoin="round" />{net("M-116 -14 Q-106 -40 -80 -38 M-46 -82 Q-20 -94 10 -86", "#ffffffcc", 11)}
  {mat === "cuoi" ? net("M-66 -4 q18 -26 36 0 M30 -4 q18 -26 36 0", LINE, 9) : <>{[-48, 48].map((d) => <g key={d}>{ci(d, -8, mat === "sang" ? 27 : 22, "#fff", 6)}{mat === "li" ? <>{ci(d, -2, 9, LINE, 0)}<rect x={d - 27} y={-34} width={54} height={22} fill={c} />{net(`M${d - 25} -12 H${d + 25}`, LINE, 7)}</> : <>{ci(d, -6, mat === "sang" ? 15 : 10, LINE, 0)}{ci(d - 5, -12, 6, "#fff", 0)}</>}</g>)}</>}
  {mat === "huyt" ? ci(0, 30, 11, "#8f2d38", 6) : mat === "li" ? net("M-14 32 H14", LINE, 8) : <path d="M-22 22 Q0 58 22 22Z" fill="#8f2d38" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />}{ci(-86, 18, 14, "#ff9ab0", 0)}{ci(86, 18, 14, "#ff9ab0", 0)}
</g>;
/** may:mat_x_y_co[_mua cao] hoac may:toi!_x_y_co = bay tu goc phai toi. */
const may: P = (f, lf, a) => { const [m0, x = 540, y = 560, k = 90, r = 0] = a.split("_"), bay = m0.endsWith(">"), m = m0.replace(">", ""), q = bay ? sm(lf / 16) : 1; return <May f={f} mat={m} x={lerp(1260, +x, q)} y={lerp(420, +y, q)} k={+k / 100} mua={q > 0.9 ? +r : 0} />; };
const giotMui: P = (_f, lf) => { const k = sm(lf / 6); return <g>{hinh(`M0 ${lerp(-300, 8, k)} q26 40 0 54 q-26 -14 0 -54Z`, "#8ad0ff", 7)}{lf > 6 && lf < 18 && [-1, 0, 1].map((s) => <g key={s}>{ci(s * lf * 4, 30 - Math.abs(Math.cos(s)) * lf * 3, 9, "#8ad0ff", 5)}</g>)}</g>; };
const DO: [number, string, number][] = [[80, "#ff9ab0", 0], [250, "#ffd45e", 1], [420, "#8ac0f0", 2], [660, "#a8d88a", 0], [830, "#ff8a6a", 1], [1000, "#c8a8f0", 2]];
/** Day phoi o phia sau: day | giat! (do bay het) | trong. */
const dayDo: P = (f, lf, a) => <g>{net("M-20 640 Q540 700 1100 640", LINE, 10)}{a !== "trong" && DO.map(([x, c, t], i) => { const g = a === "giat!" ? Math.max(0, lf - i * 2.4) : 0; return g < 9 && <g key={i} transform={`translate(${x + Math.sin(f * 0.09 + i) * 5} ${672 - Math.abs(x - 540) * 0.035 + g * 26}) rotate(${Math.sin(f * 0.09 + i) * 4 + g * 6})`} opacity={1 - g / 10}>{t === 0 ? hinh("M-60 0 H60 L104 50 L70 80 L60 66 V180 H-60 V66 L-70 80 L-104 50Z", c) : t === 1 ? <>{hinh("M-66 0 H66 L72 210 H-72Z", c)}{net("M-68 160 H68", "#fff", 14)}</> : <>{hinh("M-60 0 H60 L68 190 H14 L0 70 L-14 190 H-68Z", c)}</>}{rc(-50, -18, 15, 40, "#e8b060", 4, 5)}{rc(36, -18, 15, 40, "#e8b060", 4, 5)}</g>; })}</g>;
const sanThuongNen = (f: number, id: string, am: boolean, gio?: React.ReactNode) => <>
  <Nen id={id} a={am ? "#a8b4d0" : "#7ad0f8"} b={am ? "#d8dcec" : "#fff4cc"} />{!am && <>{quang(`${id}s`, 170, 380, 320, "#fff3a0", 0.95)}{ci(170, 380, 74, "#ffe36a", 0)}</>}{gio}
  {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{rc(i * 200 - 60, 860 + (i % 3) * 50, 190, 400, am ? ["#a8a8c8", "#98a0c4"][i % 2] : ["#ffd0b0", "#c8dcf0"][i % 2], 4, 7)}{hinh(`M${i * 200 - 80} ${866 + (i % 3) * 50} L${i * 200 + 35} ${800 + (i % 3) * 50} L${i * 200 + 150} ${866 + (i % 3) * 50}Z`, am ? "#8088ac" : "#f09a80", 7)}</g>)}
  {net("M20 640 V1200 M1060 640 V1200", LINE, 26)}{net("M20 640 V1200 M1060 640 V1200", am ? "#c8c8d8" : "#fff", 11)}{rc(-20, 1090, 1120, 130, am ? "#c8b8b8" : "#ffe4c8", 0, 10)}{rc(-20, 1066, 1120, 40, am ? "#dcd0d0" : "#fff4e0", 8, 9)}<San mau={am ? "#b09a9a" : "#e8b88a"} gach />
</>;
const stMay: Fn = (f) => ({ back: sanThuongNen(f, "stm", true), front: null });
const stNang: Fn = (f) => ({ back: sanThuongNen(f, "stn", false), front: null });
const mang = (x: number, y: number, k: number, seed = 0) => <g transform={`translate(${x} ${y}) scale(${k})`}>{hinh("M-190 120 Q-214 20 -130 0 Q-120 -70 -40 -56 Q10 -100 70 -60 Q150 -70 150 6 Q216 30 190 120Z", ["#8ac0f0", "#ffb0c4"][seed % 2], 10)}{hinh("M-130 4 Q-60 50 20 20 Q40 80 -30 110 Q-120 110 -130 4Z", "#ffd45e", 7)}{hinh("M60 -56 Q30 20 90 50 Q160 60 150 6 Q140 -66 60 -56Z", "#a8d88a", 7)}{net("M-150 80 Q-120 60 -96 90 M40 90 Q90 70 120 96", LINE, 7)}<Vo x={-150} y={70} k={0.44} g={20} a={seed ? "#5ab0e8" : "#ff6a6a"} /></g>;
/** Dong do om truoc nguc, toi cam (@bo / @mit). */
const omBo: P = (f) => mang(290, 1140 + Math.sin(f * 0.6) * 4, 0.92, 0);
const omMit: P = (f) => mang(790, 1140 + Math.sin(f * 0.6 + 1) * 4, 0.92, 1);
const khachNang: Fn = (f) => ({ back: <>
  <Nen id="kna" a="#e8fff0" b="#b8e8d0" tuong="nang" />{quang("knaq", 540, 440, 480, "#fff3a0", 0.8)}<CuaSo f={f} x={280} y={300} w={520} h={310} rem="#ffa8b8" />{ci(660, 392, 60, "#ffe36a", 0)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}>{net(`M${660 + Math.cos(i * 0.785 + f * 0.02) * 78} ${392 + Math.sin(i * 0.785 + f * 0.02) * 78} l${Math.cos(i * 0.785 + f * 0.02) * 22} ${Math.sin(i * 0.785 + f * 0.02) * 22}`, "#ffd23a", 9)}</g>)}<San mau="#d8a878" />
</>, front: null });
/** Dong do quang xuong ghe dai truoc mat. roi! */
const dongDo: P = (_f, lf, a) => { const k = a === "roi!" ? sm(lf / 8) : 1; return <g>{rc(150, 1290, 780, 130, "#e88a6a", 40, 11)}{rc(190, 1410, 50, 60, "#8a5a3a", 8, 9)}{rc(840, 1410, 50, 60, "#8a5a3a", 8, 9)}<g transform={`translate(0 ${(1 - k) * -170})`}>{mang(370, 1220, 0.86, 0)}{mang(710, 1220, 0.86, 1)}</g></g>; };
/** Sau canh cua san thuong: ben TRAI la trong nha (x < 560), ben PHAI la troi. */
const sauCua: Fn = (f) => ({ back: <>
  <Nen id="scu" a="#8ad8f8" b="#fff4d0" />{quang("scus", 960, 360, 260, "#fff3a0", 0.9)}{[0, 1, 2].map((i) => <g key={i}>{rc(560 + i * 200, 920 + (i % 2) * 50, 190, 340, ["#ffd0b0", "#c8dcf0"][i % 2], 4, 7)}</g>)}{rc(540, 1090, 560, 130, "#ffe4c8", 0, 10)}{rc(540, 1066, 560, 40, "#fff4e0", 8, 9)}{rc(540, 1200, 560, 740, "#e8b88a", 0, 8)}
  {rc(-20, 240, 580, 1700, "#c8a088", 0, 10)}{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.3}>{net(`M0 ${420 + i * 170} H550`, LINE, 6)}</g>)}{rc(-20, 1240, 580, 700, "#a87c68", 0, 9)}{rc(540, 240, 40, 1700, "#fff", 6, 10)}
</>, front: null });
/** Can cau treo chiec vo soc. (x1,y1) tay cam -> (x2,y2) ngon: canCau:x1_y1_x2_y2 */
const canCau: P = (f, _lf, a) => { const [x1 = 440, y1 = 1130, x2 = 830, y2 = 700] = a.split("_").map(Number), d = Math.sin(f * 0.14) * 12; return <g>{day(`M${x1 - 46} ${y1 + 50} Q${(x1 + x2) / 2 - 20} ${(y1 + y2) / 2 - 70} ${x2} ${y2}`, "#c8824e", 12)}{net(`M${x2} ${y2} Q${x2 + d} ${y2 + 40} ${x2 + d} ${y2 + 84}`, LINE, 6)}<Vo x={x2 + d - 6} y={y2 + 176} k={0.84} g={d * 0.6} /></g>; };
/** Vuon rau: hai dua di qua TRAI, luong da tuoi (ben phai) xanh, luong chua toi (ben trai) kho. */
const vuonRau: Fn = (f) => { const o = f * 4.6; return { back: <>
  <Nen id="vra" a="#8adcf8" b="#fff2c0" />{quang("vras", 900, 360, 280, "#fff3a0", 0.9)}{ci(900, 360, 66, "#ffe36a", 0)}<path d="M-10 820 Q260 700 540 790 Q820 700 1090 800 V1300 H-10Z" fill="#b8dca0" />{Array.from({ length: 12 }).map((_, i) => <g key={i}>{hinh(`M${mod(i * 110 + o * 0.5, 1320) - 120} 1090 V900 L${mod(i * 110 + o * 0.5, 1320) - 90} 866 L${mod(i * 110 + o * 0.5, 1320) - 60} 900 V1090Z`, "#fff", 7)}</g>)}
  {rc(-20, 1080, 1120, 870, "#c89a6a", 0, 9)}
</>, front: <>{rc(-20, 1230, 1120, 720, "#b88454", 0, 9)}{[0, 1].map((r) => Array.from({ length: 8 }).map((_, i) => { const x = mod(i * 180 + r * 90 + o, 1440) - 180, t = sm((x - 470) / 150), y = 1330 + r * 130; return <g key={`${r}${i}`} transform={`translate(${x} ${y})`}>{el(0, 14, 84, 22, t > 0.5 ? "#7a5236" : "#d8b088", 7)}{[-44, 0, 44].map((g) => <path key={g} transform={`rotate(${g * (1 - t) * 1.6 + g * 0.5 * t}) scale(${0.62 + t * 0.44})`} d="M0 10 Q-34 -44 0 -104 Q34 -44 0 10Z" fill={t > 0.5 ? (g ? "#6ab85a" : "#8ad07a") : "#c8b46a"} stroke={LINE} strokeWidth={7} />)}{t <= 0.5 && net("M-60 26 l20 -10 l14 12 l24 -14", LINE, 5)}</g>; }))}</> }; };
const roRau: P = (f) => <g transform={`translate(890 ${1190 + Math.sin(f * 0.3) * 4})`}>{boRau(-30, -70, -12, 0.7)}{boRau(34, -74, 14, 0.7)}{hinh("M-100 -40 H100 L78 70 H-78Z", "#e8b870", 10)}{net("M-92 -6 H92 M-86 32 H86", "#a8703e", 8)}</g>;
/** Hai cai ghe nam tren san thuong (sau lung). */
const gheNam: P = () => <g>{[250, 830].map((x, i) => <g key={x}>{hinh(`M${x - 190} 880 Q${x} 830 ${x + 190} 880 L${x + 210} 1380 H${x - 210}Z`, i ? "#ff9ab0" : "#8ac0f0", 11)}{[-90, 0, 90].map((d) => <g key={d}>{net(`M${x + d} 870 L${x + d * 1.15} 1370`, "#fff", 22)}</g>)}</g>)}</g>;
/** Mep ghe nam va goi ghe, che phan duoi than. */
const mepGhe: P = () => <g>{[250, 830].map((x, i) => <g key={x}>{rc(x - 226, 1330, 452, 84, i ? "#ff7a98" : "#5aa0e0", 30, 11)}</g>)}</g>;
const coVo: P = (f) => <g>{net("M480 1300 V720 H556", LINE, 26)}{net("M480 1300 V720 H556", "#c8824e", 12)}{net("M548 724 V760", LINE, 6)}<Vo x={542} y={850} k={0.8} g={Math.sin(f * 0.14) * 6} /></g>;
const toiTroi: P = (_f, lf, a) => <rect width={1080} height={1920} fill="#3a4478" opacity={0.36 * (a === "!" ? sm(lf / 24) : 1)} />;
const notHuyt: P = (f) => <g>{[0, 1, 2].map((i) => { const k = mod(f / 26 + i / 3, 1); return <g key={i} opacity={1 - k} transform={`translate(${720 + k * 200} ${600 - k * 120})`}>{net("M0 0 V-60 q26 4 32 26", LINE, 18)}{net("M0 0 V-60 q26 4 32 26", "#ffe36a", 8)}<ellipse cx={-10} cy={2} rx={17} ry={12} fill="#ffe36a" stroke={LINE} strokeWidth={6} /></g>; })}</g>;
/** Ca bay may keo toi, con nho dung giua. */
const bayMay: P = (f, lf) => { const k = sm(lf / 26), d = (1 - k) * 900; return <g><May f={f} x={170 + d} y={600} k={1.15} c="#8a94bc" mua={k > 0.95 ? 150 : 0} /><May f={f + 9} x={930 + d} y={580} k={1.25} c="#7a84b0" mua={k > 0.95 ? 150 : 0} /><May f={f + 5} x={350 + d} y={660} k={0.7} mat="sang" c="#a0a8cc" /><May f={f + 14} x={745 + d} y={670} k={0.66} mat="sang" c="#98a2c8" /><May f={f} x={540} y={600} k={0.86} mat="cuoi" /></g>; };

export const SETS9: Record<string, Fn> = { giuongSang43: giuongSang, moMay: moMay("mm1", true), moTrong: moMay("mm2", false), bepSang43: bep43("b43", false), bepNangChieu: bep43("b43c", true), sofaTrua: sofa43("sf1", false), sofaChieu: sofa43("sf2", true), themChieu, themToi, hongNha, khachTrong, khachLo, chotCua, haiKet, khachGon, bep45, gacMai: gacMai("gm1", false), gacToi: gacMai("gm2", true), khachNgap, congBo, xeHuTieu43: xeHuTieu, banNhua, hemTrang, bepMi, bacThem, stMay, stNang, khachNang, sauCua, vuonRau };
export const PROPS9: Record<string, P> = { dua43, to, toHupBo: toHup(290), toHupMit: toHup(790), toOmBo: toOm(290), toOmMit: toOm(790), tuongGoi43: tuongGoi, boc, mayDau, boMo, gOm, gLong, muiThom, ngay, duaDut, bongMo, cuaNha43: cuaNha, rauCa, gioCho, gioDoc, doCho43: doCho, mongBo, saoTe, boKet, khungDeo, aoThung, thungBo, choi, khanCot, noiMop, noiDoi, dieu, duGay, donDo, denCu, bongDoi, haiNgon, duaBo, soiDai, bungTron43: bungTron, bungXep, duaDai, may, giotMui, dayDo, omBo, omMit, dongDo, canCau43: canCau, roRau, gheNam, mepGhe, coVo, toiTroi, notHuyt, bayMay };
export const SAU43 = ["cuaNha43", "boMo", "boKet", "donDo", "bongDoi", "dayDo", "choi", "gheNam", "coVo", "bayMay"];
export const DAU43 = ["boc", "mayDau", "ngay", "saoTe", "khanCot", "noiDoi", "giotMui"];
export const PHU43 = ["toiTroi"];
