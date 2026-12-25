import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Ke, DenTha, Cay, MatBan, Khoi, net, rc, ci, el, tx, heart, LINE } from "./Kit";
import { San, Tham, sao, quang } from "./BoiCanhThem";
import { NetTay } from "./Tay";

/** Tap 29-32: boi canh va dao cu. Vi tri chuan: TRAI (290,870), PHAI (790,870), mat ban 1230, phu de 1520.
 *  DAU29: dao cu doi tren dau / nam tren mat, ve trong toa do dau (goc = tam dau) nen nghieng theo dau; phai kem @bo / @mit.
 *  PHU29: lop phu ve sau cung (bong toi, vet den). */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const TIM = "#c8b4ee", NAU = "#c9946a";

// =============================== TAP 29: GI CUNG DUOC A
/** Pho an dem troi ngang (xe chay sang TRAI nen pho troi sang PHAI). off = quang duong da di (px). */
const quanAn = (x: number, i: number, chu: string, to = false) => {
  const w = to ? 640 : 380, C = ["#e8604a", "#3a9a8a", "#d88a2a", "#7a5ac8"][i % 4];
  return <g key={`${chu}${x}`} transform={`translate(${x} 0)`}>
    {rc(-w / 2, 520, w, 680, ["#ffd9a0", "#ffe6b8", "#ffcf98", "#ffe0c0"][i % 4], 4, 8)}{rc(-w / 2 + 34, 660, w - 68, 420, "#fff3cf", 8, 7)}
    {Array.from({ length: to ? 5 : 3 }).map((_, k) => <g key={k}>{net(`M${-w / 2 + 80 + k * 110} 640 V700`, LINE, 6)}{ci(-w / 2 + 80 + k * 110, 722, 24, "#fff0a0", 6)}</g>)}
    {rc(-w / 2 + 20, 1040, w - 40, 160, C, 8, 8)}
    {Array.from({ length: to ? 8 : 5 }).map((_, k, A) => { const q = (w + 40) / A.length; return <path key={k} d={`M${-w / 2 - 20 + k * q} 510 h${q} v84 q${-q / 2} 46 ${-q} 0Z`} fill={k % 2 ? "#fff4e4" : C} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />; })}
    {to ? <>{rc(-300, 300, 600, 190, C, 26, 11)}{rc(-280, 320, 560, 150, "none", 18, 5)}{tx(0, 434, 116, chu, "#fff6c8", "#5a1a1a")}{[-300, 300].map((q) => ci(q, 395, 16, "#ffe36a", 5))}</>
      : <>{rc(-140, 380, 280, 120, C, 18, 9)}{tx(0, 464, 72, chu, "#fff6c8", "#5a1a1a")}</>}
  </g>;
};
const pho = (id: string, f: number, off: number, bien?: { chu: string; d: number }) => ({
  back: <>
    <Nen id={id} a="#1f1a52" b="#c8607a" />{sao(f, 14, 260)}{quang(`${id}q`, 540, 900, 700, "#ffb060", 0.5)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = mod(i * 220 + off * 0.18, 1540) - 230; return <g key={i}>{rc(x, 300 + (i % 3) * 70, 190, 900, ["#3a3076", "#4a3a88", "#33296a"][i % 3], 4, 6)}{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={x + 30 + (k % 2) * 76} y={340 + (i % 3) * 70 + Math.floor(k / 2) * 90} width={46} height={54} rx={5} fill={(k + i) % 3 ? "#ffd070" : "#241c58"} />)}</g>; })}
    {["CHÈ", "ỐC", "MÌ", "XÔI"].map((c, i) => { const x = mod(i * 470 + off, 1880) - 400; return bien && Math.abs(x - (540 - bien.d)) < 520 ? null : quanAn(x, i, c); })}
    {bien && quanAn(540 - bien.d, bien.chu === "BÚN BÒ" ? 0 : 1, bien.chu, true)}
    {rc(-10, 1190, 1100, 70, "#a898b0", 0, 8)}{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={mod(i * 150 + off, 1350) - 140} y={1198} width={6} height={56} fill={LINE} opacity={0.4} />)}
    <rect y={1256} width={1080} height={700} fill="#4a4460" /><rect y={1256} width={1080} height={30} fill="#2a2444" opacity={0.6} />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={mod(i * 320 + off * 1.3, 1600) - 300} y={1700} width={180} height={20} rx={10} fill="#ffe9a8" opacity={0.8} />)}
  </>, front: null,
});
const phoDem: Fn = (f) => pho("phd", f, f * 26);
/** Xe chay toi truoc mot quan roi thang lai. */
const toi = (chu: string): Fn => (f) => { const D = 1250, k = Math.min(1, f / 26), d = D * (1 - k) * (1 - k); return pho(`ph${chu.length}`, f, D - d, { chu, d }); };
/** Duong vang, cua cuon dong het; v = toc do dat xe. */
const vang = (v: number): Fn => (f) => { const o = f * v; return {
  back: <>
    <Nen id="phv" a="#12123c" b="#5a4a86" />{sao(f, 24, 420)}{quang("phvT", 860, 330, 240, "#fff0b8")}{ci(860, 330, 58, "#fff6cf", 0)}{ci(880, 346, 14, "#f0dfa0", 0)}
    {[0, 1, 2, 3].map((i) => { const x = mod(i * 420 + o, 1680) - 420; return <g key={i}>{rc(x, 500 + (i % 2) * 50, 420, 700, ["#5a5090", "#66589c", "#50468a", "#5e5296"][i], 0, 8)}{rc(x + 50, 740, 320, 460, "#8a86a8", 6, 8)}{Array.from({ length: 8 }).map((_, k) => <rect key={k} x={x + 58} y={780 + k * 50} width={304} height={6} fill={LINE} opacity={0.35} />)}{rc(x + 40, 610 + (i % 2) * 20, 340, 80, "#3e3672", 10, 7)}{rc(x + 180, 1130, 60, 26, "#d8b050", 6, 6)}</g>; })}
    {rc(-10, 1190, 1100, 70, "#7a7098", 0, 8)}<rect y={1256} width={1080} height={700} fill="#393456" />
    {[0, 1].map((i) => { const x = mod(i * 860 + 120 + o, 1720) - 320; return <g key={i}><path d={`M${x + 90} 420 L${x - 170} 1290 H${x + 400} L${x + 150} 420Z`} fill="#fff0a8" opacity={0.16} />{net(`M${x} 1200 V430 Q${x} 370 ${x + 70} 370`, LINE, 26)}{net(`M${x} 1200 V430 Q${x} 370 ${x + 70} 370`, "#8a8ab0", 12)}{el(x + 110, 380, 56, 22, "#fff3b0", 7)}</g>; })}
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={mod(i * 320 + o * 1.3, 1600) - 300} y={1700} width={180} height={20} rx={10} fill="#ffe9a8" opacity={0.5} />)}
  </>, front: null,
}; };
/** Xe hu tieu go le duong, ban inox thap. */
const xeHuTieu: Fn = (f) => ({
  back: <>
    <Nen id="xht" a="#241c58" b="#e8806a" />{sao(f, 12, 260)}{quang("xhtq", 540, 640, 620, "#ffc870", 0.65)}
    {[[-20, 420], [250, 350], [640, 400], [880, 330]].map(([x, y], i) => <g key={i}>{rc(x, y, 230, 860, i % 2 ? "#4a3a88" : "#3a3076", 4, 6)}{[0, 1, 2, 3].map((k) => <rect key={k} x={x + 38 + (k % 2) * 86} y={y + 50 + Math.floor(k / 2) * 100} width={50} height={58} rx={5} fill={(k + i) % 3 ? "#ffd070" : "#241c58"} />)}</g>)}
    <San mau="#8a7a98" gach />
    {rc(180, 640, 720, 560, "#c83a3a", 20, 11)}{rc(214, 690, 200, 250, "#d8f0fa", 12, 8)}{rc(664, 690, 200, 250, "#d8f0fa", 12, 8)}{[270, 360, 720, 810].map((x) => <g key={x}>{net(`M${x} 696 V750`, LINE, 6)}{el(x, 786, 28, 40, "#e8a860", 6)}</g>)}
    {rc(440, 700, 200, 240, "#c8d0dc", 16, 9)}{el(540, 702, 96, 24, "#f0e0c0", 8)}<Khoi f={f} x={540} y={660} />{rc(214, 980, 650, 60, "#ffd45e", 8, 7)}
    {net("M200 640 V470 M880 640 V470", LINE, 20)}{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${150 + i * 112} 440 h112 v74 q-56 42 -112 0Z`} fill={i % 2 ? "#fff4e4" : "#e8604a"} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}
    {rc(210, 290, 660, 160, "#d8403a", 22, 11)}{tx(540, 402, 98, "HỦ TIẾU GÕ", "#fff3b0", "#5a1a1a")}
    {[120, 960].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f * 0.05 + i) * 4} ${x} 0)`}>{net(`M${x} 0 V360`, LINE, 7)}{quang(`xhd${i}`, x, 400, 130, "#fff0a0", 0.7)}{ci(x, 400, 34, "#fff3a0", 7)}</g>)}
  </>, front: <MatBan mau="#8a9cb0" vien="#dce8f0" />,
});
/** Xe may nhin ngang, dau xe ben TRAI, ve TRUOC hai nguoi (che chan). "" chay | dung | khuc = rung khuc khuc | dat = dich sang trai de day. */
const xeMay: P = (f, _lf, a) => {
  const di = a !== "dung" && a !== "khuc", dx = a === "dat" ? -150 : 0, dy = a === "khuc" ? Math.sin(f * 2.2) * 9 : a === "" ? Math.sin(f * 0.9) * 4 : 0, q = a === "dat" ? -f * 4 : di ? -f * 30 : 0;
  const banh = (x: number) => <g transform={`translate(${x} 1392)`}>{ci(0, 0, 88, "#3a3448", 10)}{ci(0, 0, 54, "#d8dce8", 7)}<g transform={`rotate(${q})`}>{net("M-48 0 H48 M0 -48 V48 M-34 -34 L34 34 M34 -34 L-34 34", LINE, 6)}</g>{ci(0, 0, 14, "#ffd45e", 6)}</g>;
  return <g transform={`translate(${dx} ${dy})`}>
    {el(540, 1484, 440, 20, "#1a1434", 0)}{banh(232)}{banh(850)}
    {net("M232 1392 L292 1120", LINE, 34)}{net("M232 1392 L292 1120", "#c8ccd8", 16)}
    {net("M760 1390 L950 1360 L1004 1350", LINE, 32)}{net("M770 1388 L950 1360 L1000 1351", "#c8ccd8", 16)}{a === "khuc" && [0, 1, 2].map((i) => { const k = ((f + i * 7) % 21) / 21; return <circle key={i} cx={1010 + k * 60} cy={1340 - k * 90} r={18 + k * 34} fill="#d8d0e0" opacity={0.8 - k * 0.8} />; })}
    <path d="M262 1110 Q330 1096 352 1180 L388 1310 Q430 1352 520 1340 L610 1330 Q640 1236 700 1226 H930 Q1000 1236 990 1282 Q880 1290 800 1350 Q700 1410 560 1400 H420 Q330 1396 306 1300Z" fill="#ff7a6a" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <path d="M640 1300 Q760 1262 940 1262" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
    {rc(436, 1200, 480, 56, "#4a4058", 28, 9)}{net("M470 1216 H870", "#8a80a0", 8)}
    <path d="M196 1130 Q200 1066 282 1066 Q344 1070 346 1134 L300 1180 H220Z" fill="#ff9a8a" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{el(208, 1128, 26, 34, "#fff6c0", 8)}
    {a !== "dat" && a !== "khuc" && <path d="M196 1100 L-60 1010 V1300 L196 1160Z" fill="#fff3b0" opacity={0.3} />}
    {net("M262 1080 L236 1046 M300 1080 L330 1046", LINE, 20)}{rc(196, 1028, 62, 28, "#3a3448", 14, 6)}{rc(312, 1028, 62, 28, "#3a3448", 14, 6)}
  </g>;
};
/** Mu bao hiem (toa do dau). */
const nonBH: P = (_f, _lf, a) => { const c = a === "mit" ? "#ff9ac0" : "#5aa8e8"; return <g><path d="M-214 -76 C-214 -190 -120 -246 0 -246 C120 -246 214 -190 214 -76 Q0 -128 -214 -76Z" fill={c} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-150 -170 Q-100 -216 -30 -222" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} />{net("M-216 -74 Q0 -128 216 -74", "#fff", 14)}
  {a === "mit" && <g transform="translate(0 -66)"><path d="M0 -186 L-70 -236 Q-90 -190 -70 -146 Z M0 -186 L70 -236 Q90 -190 70 -146 Z" fill="#ffd45e" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{ci(0, -188, 18, "#f2a93a", 6)}</g>}</g>; };
/** Dong ho xang tut ve het. */
const kimXang: P = (f, lf) => { const g = lerp(40, -62, sm(lf / 16)) + (lf > 16 ? Math.sin(f * 1.3) * 3 : 0), p = sm(lf / 6); return <g transform={`translate(540 450) scale(${p})`}>
  {ci(0, 0, 176, "#fff8ec", 12)}<path d="M-120 40 A128 128 0 0 1 120 40" fill="none" stroke="#d8d0c8" strokeWidth={26} strokeLinecap="round" /><path d="M-120 40 A128 128 0 0 1 -92 -60" fill="none" stroke="#f04a4a" strokeWidth={26} strokeLinecap="round" />
  <g transform={`rotate(${g} 0 30)`}>{net("M0 30 V-76", "#d83a3a", 16)}</g>{ci(0, 30, 20, LINE, 0)}{tx(0, 122, 50, "HẾT XĂNG", "#f04a4a", "#fff")}</g>; };
/** Tieng bung keu. */
const otOt: P = (f) => <g>{[[270, 1150, 104, 0], [500, 1070, 84, 9]].map(([x, y, s, d], i) => <g key={i} transform={`rotate(${Math.sin(f * 0.6 + d) * 8} ${x} ${y})`}>{tx(x, y, s, "ỌT...", "#fff3b0", "#5a2a1a")}</g>)}</g>;
const dua = (x1: number, y1: number, x2: number, y2: number) => <g>{[-9, 9].map((d) => <g key={d}>{net(`M${x1 + d} ${y1 + d} L${x2 + d * 2.2} ${y2}`, LINE, 20)}{net(`M${x1 + d} ${y1 + d} L${x2 + d * 2.2} ${y2}`, "#e8b060", 9)}</g>)}</g>;
/** Doi dua cua Mit (kem @mit va tay:mit). lau = lau dua | gio = gio len doa. */
const doiDua: P = (f, _lf, a) => a === "gio" ? <g transform={`rotate(${Math.sin(f * 0.5) * 9} 640 800)`}>{dua(650, 860, 560, 600)}</g> : <g><g>{dua(650, 1150, 930, 1110)}</g><path transform={`translate(${Math.sin(f * 0.5) * 44} 0)`} d="M740 1096 h90 l14 90 h-112Z" fill="#fff" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>;
/** Ong dua va hu ot tren ban. */
const ongDua: P = () => <g>{[-24, -8, 8, 24].map((d, i) => <g key={d}>{net(`M${540 + d * 0.7} 1220 L${540 + d * 1.7} ${1080 + (i % 2) * 16}`, LINE, 17)}{net(`M${540 + d * 0.7} 1220 L${540 + d * 1.7} ${1080 + (i % 2) * 16}`, "#e8b060", 8)}</g>)}{rc(496, 1170, 88, 124, "#5ab0a0", 14, 8)}{net("M504 1206 H576", "#fff", 9)}</g>;
/** To hu tieu boc khoi. ! = dat xuong ban. */
export const toNuoc = (f: number, x: number, y: number, k = 1, loai = 0) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  <Khoi f={f} x={0} y={-110} />{el(0, -60, 166, 46, "#fff", 9)}{el(0, -58, 142, 34, loai ? "#f0c070" : "#f6d890", 5)}
  {net("M-90 -56 q22 -20 44 0 t44 0 M-60 -44 q22 -18 44 0 t44 0", "#fffbe8", 11)}{el(62, -64, 36, 15, "#e88a7a", 5)}{el(20, -74, 30, 12, "#f0a898", 5)}{[-70, -20, 100].map((d, i) => <ellipse key={i} cx={d} cy={-70 + i * 6} rx={14} ry={7} fill="#6ab850" stroke={LINE} strokeWidth={4} />)}
  <path d="M-166 -56 Q-150 74 -66 88 H66 Q150 74 166 -56 Q0 6 -166 -56Z" fill="#fff" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M-140 0 Q0 52 140 0", loai ? "#e8604a" : "#5a8ad8", 12)}</g>;
const toHuTieu: P = (f, lf, a) => { const k = a === "!" ? sm(lf / 9) : 1; return <g transform={`translate(0 ${(1 - k) * -120})`} opacity={k}>{toNuoc(f, 540, 1262, 1.05)}</g>; };

// =============================== TAP 30: NGU ROI
const nenPhongNgu = (id: string, toiOm: boolean) => <>
  <Nen id={id} a={toiOm ? "#5a62a0" : "#ffe6b8"} b={toiOm ? "#444a88" : "#f4bc88"} tuong={toiOm ? "mat" : "nang"} /></>;
const cong = (x: number, y: number, bat: boolean, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>{rc(-70, -100, 140, 200, "#fff8ec", 20, 10)}{rc(-34, -62, 68, 124, "#e8dcc8", 12, 7)}{rc(-28, bat ? -56 : 4, 56, 54, bat ? "#ffd45e" : "#b8b0c0", 10, 6)}</g>;
/** Giuong nhin tu cuoi giuong: hai nguoi o [330,930] va [750,930], dap dao cu chanGiuong. */
const giuong = (toiOm: boolean): Fn => (f) => ({
  back: <>
    {nenPhongNgu(toiOm ? "gt" : "gs", toiOm)}<KhungAnh x={110} y={400} w={210} h={170} />{toiOm ? <CuaSo f={f} x={420} y={310} w={260} h={260} troi="dem" rem="#8a8ad0" /> : <><DenTha x={540} y={330} mau="#ffb03a" />{quang("gsd", 540, 420, 420, "#fff6c0", 0.7)}</>}
    {cong(930, 470, !toiOm)}
    {rc(40, 700, 1000, 640, "#a8683e", 70, 11)}{rc(90, 756, 900, 500, "#c0804e", 46, 7)}{[0, 1, 2, 3, 4].map((i) => ci(180 + i * 180, 730, 11, "#ffd45e", 5))}
  </>, front: null,
});
/** Goi ke dau: 2 = du hai cai, 1 = Bo da nem goi cua minh. Ve sau lung. */
const goiKe: P = (_f, _lf, a) => <g>{(a === "1" ? [760] : [320, 760]).map((x) => <g key={x}><path d={`M${x - 250} 830 Q${x} 780 ${x + 250} 830 Q${x + 280} 960 ${x + 250} 1080 Q${x} 1120 ${x - 250} 1080 Q${x - 280} 960 ${x - 250} 830Z`} fill="#fff" stroke={LINE} strokeWidth={9} /><path d={`M${x - 210} 860 Q${x} 818 ${x + 210} 860`} fill="none" stroke="#d8d8f0" strokeWidth={12} strokeLinecap="round" /></g>)}</g>;
/** Chan chung, mep tren o y; "y,yCu" = keo tu yCu toi y. */
const chanGiuong: P = (_f, lf, a) => { const [y, c] = a.split(",").map(Number), t = c ? lerp(c, y, sm(lf / 18)) : y; return <g>
  <path d={`M10 ${t + 30} Q170 ${t - 34} 330 ${t + 8} Q440 ${t + 40} 540 ${t + 24} Q640 ${t + 40} 750 ${t + 8} Q910 ${t - 34} 1070 ${t + 30} L1100 1940 H-20Z`} fill="#7a9ae0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
  {net(`M22 ${t + 90} Q170 ${t + 26} 330 ${t + 68} Q440 ${t + 100} 540 ${t + 84} Q640 ${t + 100} 750 ${t + 68} Q910 ${t + 26} 1058 ${t + 90}`, "#fff", 34)}
  {[[150, 190], [400, 230], [660, 210], [930, 190], [260, 640], [540, 700], [840, 640], [120, 740], [980, 760]].map(([x, d], i) => <g key={i} opacity={0.75}>{ci(x, t + d, 15, "#ffe9a8", 0)}{ci(x + 9, t + d - 5, 13, "#7a9ae0", 0)}</g>)}
</g>; };
/** Goi Bo quang vong qua dau Mit, dap truot cong tac roi rot sau giuong. */
const goiNem: P = (_f, lf) => { const k = Math.min(1, lf / 15), r = Math.max(0, lf - 15), x = lerp(330, 830, k) + r * 5, y = lerp(900, 330, Math.sin((k * Math.PI) / 2)) + (r > 0 ? r * r * 1.9 : 0); return <g transform={`translate(${x} ${y}) rotate(${lf * 17})`}><path d="M-120 -70 Q0 -96 120 -70 Q142 0 120 70 Q0 96 -120 70 Q-142 0 -120 -70Z" fill="#fff" stroke={LINE} strokeWidth={9} /><path d="M-90 -40 Q0 -62 90 -40" fill="none" stroke="#d8d8f0" strokeWidth={11} strokeLinecap="round" /></g>; };
/** Giac mo cua Mit: hai to pho bay tren may. */
const mongPho: Fn = (f) => ({
  back: <>
    <Nen id="mph" a="#b8a0f0" b="#ffd0e4" />{Array.from({ length: 12 }).map((_, i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f * 0.12 + i * 1.7)}>{net(`M${(i * 397) % 1040 + 6} ${280 + (i * 233) % 800} h28 m-14 -14 v28`, "#fff", 8)}</g>)}
    {quang("mphq", 300, 800, 460, "#fff6c0", 0.9)}
    {[[250, 660, 0], [330, 1080, 1.8]].map(([x, y, p], i) => <g key={i} transform={`translate(0 ${Math.sin(f * 0.1 + p) * 20})`}>
      {[-1, 1].map((s) => <path key={s} transform={`translate(${x + s * 170} ${y - 20}) scale(${s} 1) rotate(${Math.sin(f * 0.5) * 16})`} d="M0 0 Q30 -84 104 -90 Q92 -56 110 -36 Q74 -28 70 -2 Q34 0 0 26Z" fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}{toNuoc(f, x, y, 1.12, 1)}</g>)}
  </>,
  front: <>{[[-20, 1400, 190], [220, 1440, 210], [480, 1420, 200], [760, 1370, 240], [1040, 1420, 200]].map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(f * 0.03 + i) * 12} cy={y} r={r} fill="#fff" opacity={0.96} />)}<rect y={1430} width={1080} height={500} fill="#fff" /><rect y={1430} width={1080} height={500} fill="#e8d8ff" opacity={0.6} /></>,
});
const gheGo = (x: number, y: number, g = 0) => <g transform={`translate(${x} ${y}) rotate(${g})`}>{net("M-70 0 V150 M70 0 V150 M-70 0 V-190 M70 0 V-190", LINE, 30)}{net("M-70 0 V150 M70 0 V150 M-70 0 V-190 M70 0 V-190", "#d8944e", 14)}{rc(-86, -180, 172, 54, "#e8a860", 12, 8)}{rc(-86, -100, 172, 44, "#e8a860", 12, 8)}{rc(-96, -14, 192, 40, "#e8a860", 12, 9)}</g>;
/** Goc cua co cong tac to; cai goi Bo nem con nam duoi san, cai ghe dung cho lat nua. */
const gocCongTac: Fn = () => ({
  back: <>
    {nenPhongNgu("gct", false)}{rc(700, 400, 360, 800, "#b98a5e", 14, 11)}{rc(740, 450, 280, 300, "#c89a6e", 12, 7)}{rc(740, 800, 280, 340, "#c89a6e", 12, 7)}{ci(730, 800, 20, "#ffd45e", 6)}
    {cong(400, 640, true, 1.5)}<KhungAnh x={60} y={370} w={190} h={230} mau="#cfe4ff" /><San mau="#c89878" /><Tham mau="#7a9ae0" nhat="#c8d8f8" />
    {gheGo(150, 1130)}
    <path d="M330 1300 Q450 1262 580 1300 Q606 1350 580 1396 Q450 1424 330 1396 Q306 1350 330 1300Z" fill="#fff" stroke={LINE} strokeWidth={9} />{net("M360 1324 Q450 1300 550 1324", "#d8d8f0", 11)}
  </>, front: null,
});
/** Phong toi nhin rong: giuong ben TRAI (Bo o [270,930]), loi di ben PHAI co cai ghe. */
const phongDem: Fn = (f) => ({
  back: <>
    {nenPhongNgu("pdm", true)}<CuaSo f={f} x={600} y={330} w={320} h={300} troi="dem" rem="#8a8ad0" /><San mau="#8a7898" /><Tham mau="#6a7ac0" nhat="#a8b4e0" />
    {rc(-40, 760, 600, 560, "#a8683e", 60, 11)}{el(270, 960, 240, 110, "#fff", 9)}
  </>,
  front: <>
    <path d="M-20 1110 Q130 1060 270 1100 Q420 1060 570 1110 L590 1440 H-20Z" fill="#7a9ae0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{net("M-10 1160 Q130 1112 270 1152 Q420 1112 566 1160", "#fff", 30)}{[[90, 1290], [280, 1330], [460, 1270]].map(([x, y], i) => <g key={i} opacity={0.75}>{ci(x, y, 15, "#ffe9a8", 0)}{ci(x + 9, y - 5, 13, "#7a9ae0", 0)}</g>)}{rc(-20, 1420, 620, 56, "#a8683e", 14, 9)}
  </>,
});
/** Cai ghe giua loi di. va = bi dung, chao dao. */
const ghe: P = (_f, lf, a) => gheGo(690, 1250, a === "va" ? Math.sin(lf * 0.7) * Math.max(0, 16 - lf * 0.7) : 0);
/** Lop bong toi. "" = tat den | soi = vet den tu trong chan ra loi di (phongDem) | chan = den con hat trong chan (giuongToi) | tat = toi han. */
const bongToi: P = (f, lf, a) => { const o = a === "tat" ? lerp(0.5, 0.8, sm(lf / 10)) : 0.5, k = a === "soi" ? sm(lf / 8) : 1, r = Math.sin(f * 0.3) * 3; return <g>
  <defs><mask id="bt"><rect width={1080} height={1920} fill="#fff" />{a === "soi" && <path d={`M400 1150 L${lerp(420, 1700, k)} ${lerp(1150, 720, k) + r} V${lerp(1160, 1780, k)}Z`} fill="#000" />}{a === "chan" && <circle cx={420} cy={1130} r={300} fill="url(#btr)" />}</mask>
    <radialGradient id="btr"><stop offset="0.2" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient>
    <linearGradient id="btl"><stop offset="0" stopColor="#fff3b0" stopOpacity={0.75} /><stop offset="1" stopColor="#fff3b0" stopOpacity={0.12} /></linearGradient></defs>
  <rect x={-200} y={-200} width={1500} height={2400} fill="#0e1248" opacity={o} mask="url(#bt)" />
  {a === "soi" && <><path d={`M400 1150 L${lerp(420, 1700, k)} ${lerp(1150, 720, k) + r} V${lerp(1160, 1780, k)}Z`} fill="url(#btl)" />{ci(400, 1150, 20, "#fffbe0", 6)}</>}
  {a === "chan" && quang("btc", 420, 1130, 280, "#fff3b0", 0.75)}
</g>; };
/** Net mat cuoi con sang trong toi (toa do dau). */
const matCuoi: P = (_f, lf) => <g opacity={sm((lf - 4) / 10)}>{[-74, 74].map((x) => <path key={x} d={`M${x - 44} 22 Q${x} -38 ${x + 44} 22`} fill="none" stroke="#fff6d8" strokeWidth={15} strokeLinecap="round" />)}</g>;
/** He mot mat (toa do dau; nguoi dang nham). */
const heMat: P = (_f, lf) => { const k = sm(lf / 7); return <g><ellipse cx={74} cy={4} rx={62} ry={62} fill={NAU} /><ellipse cx={74} cy={0} rx={57} ry={Math.max(4, 60 * k)} fill="#fff" stroke={LINE} strokeWidth={8} />{k > 0.4 && <>{ci(92, 2, 20, "#3d2018", 0)}{ci(86, -7, 7, "#fff", 0)}</>}</g>; };
/** Ha mieng ngu that, co dai (toa do dau). */
const haMieng: P = (f) => { const k = 1 + Math.sin(f * 0.15) * 0.14; return <g>{el(0, 82, 46, 30, "#f6e4cf", 0)}<ellipse cx={0} cy={100} rx={30} ry={30 * k} fill="#8f2d38" stroke={LINE} strokeWidth={8} /><path d={`M26 112 Q46 ${150 + 10 * k} 34 ${164 + 10 * k} Q20 ${158 + 10 * k} 26 112Z`} fill="#a8dcff" stroke="#4a90c0" strokeWidth={5} /></g>; };
/** Quang mat vi met (toa do dau). */
const quangMat: P = () => <g>{[-74, 74].map((x) => <path key={x} d={`M${x - 50} 40 Q${x} 92 ${x + 50} 40 Q${x} 66 ${x - 50} 40Z`} fill="#7a5a80" opacity={0.6} />)}</g>;

// =============================== TAP 31: BUA NAY HONG HOI
/** Goc trang diem canh cua ra vo. */
const gocTrangDiem: Fn = (f) => ({
  back: <>
    <Nen id="gtd" a="#ffe0e8" b="#f4b8c4" tuong="mat" />{rc(-60, 420, 260, 800, "#b98a5e", 14, 11)}{rc(-30, 480, 190, 300, "#c89a6e", 12, 7)}{rc(-30, 830, 190, 340, "#c89a6e", 12, 7)}{ci(172, 820, 20, "#ffd45e", 6)}
    {rc(560, 420, 470, 830, "#fff4e4", 60, 12)}{rc(598, 458, 394, 760, "#d4ecf8", 44, 8)}<path d="M640 1180 L800 470 H880 L720 1180Z" fill="#fff" opacity={0.4} />
    {[[590, 520], [590, 690], [590, 860], [1000, 520], [1000, 690], [1000, 860], [700, 432], [890, 432]].map(([x, y], i) => <g key={i}>{quang(`gtd${i}`, x, y, 62, "#fff0a0", 0.5 + 0.2 * Math.sin(f * 0.1 + i))}{ci(x, y, 22, "#fff6c8", 6)}</g>)}
  </>,
  front: <><MatBan mau="#d88a9a" vien="#ffd8dc" />
    {rc(912, 1150, 50, 130, "#d8404a", 8, 7)}{rc(918, 1108, 38, 50, "#ff7a8a", 12, 6)}{rc(985, 1190, 80, 96, "#c8a0f0", 16, 7)}{rc(1006, 1150, 38, 44, "#ffd45e", 8, 6)}
    {el(830, 1300, 82, 28, "#fff0f4", 8)}{el(830, 1294, 58, 17, "#ffc8a8", 5)}</>,
});
/** Dong ho treo tuong to. "gio" hoac "gioCu>gioMoi" (dang 1800, 1830, 1900) = kim quay veo. */
const dongHoTreo: P = (_f, lf, a) => { const ph = (s: string) => +s.slice(0, -2) * 60 + +s.slice(-2), [c, m] = a.split(">"), k = m ? sm(lf / 26) : 1, t = m ? lerp(ph(c), ph(m), k) : ph(c), quay = m ? (1 - k) * 0 : 0; return <g transform="translate(400 460)">
  {ci(0, 0, 142, "#fff8ec", 14)}{ci(0, 0, 120, "#fffdf6", 5)}{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`rotate(${i * 30})`}>{net(`M0 -108 V${i % 3 ? -96 : -84}`, LINE, i % 3 ? 7 : 11)}</g>)}
  <g transform={`rotate(${(t / 60) * 30})`}>{net("M0 14 V-56", LINE, 18)}</g><g transform={`rotate(${t * 6 + quay})`}>{net("M0 18 V-92", "#e8505a", 11)}</g>{ci(0, 0, 13, LINE, 0)}
</g>; };
/** Lo cuon toc (toa do dau). */
const loCuon: P = () => <g>{[-62, -38, 38, 62].map((g, i) => <g key={g} transform={`rotate(${g}) translate(0 -208)`}>{rc(-46, -34, 92, 62, i % 2 ? "#ff8ab0" : "#7ad0c8", 26, 8)}{net("M-24 -30 V24 M0 -30 V24 M24 -30 V24", LINE, 5)}</g>)}</g>;
/** Co ma Mit cam tay phai (@mit, tay:mit:-/150,150~). Khung = dung im. */
const coMa: P = (f, _lf, a) => { const d = a === "khung" ? 0 : Math.sin(f * 0.7 + 2) * 14; return <g transform={`translate(0 ${d})`}>{net("M944 1024 L966 936", LINE, 26)}{net("M944 1024 L964 942", "#ffd45e", 12)}<path d="M940 944 L992 956 Q1010 890 972 872 Q936 884 940 944Z" fill="#ff9ab4" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{a !== "khung" && [0, 1, 2].map((i) => { const k = ((f + i * 6) % 18) / 18; return <circle key={i} cx={960 + Math.cos(i * 2.1) * (30 + k * 60)} cy={890 + Math.sin(i * 2.1) * (24 + k * 50)} r={12 - k * 6} fill="#ffc0d0" opacity={1 - k} />; })}</g>; };
/** To bap rang trong long (@bo hoac @mit; cho chuan la nguoi ben TRAI). an = co hat bay len mieng. */
const bapRang: P = (f, _lf, a) => <g transform={a === "thap" ? "translate(0 90)" : undefined}>
  {[[-96, 0], [-60, -26], [-20, -40], [24, -42], [64, -26], [98, 0], [-40, -4], [4, -10], [48, -2]].map(([x, y], i) => <g key={i} transform={`translate(${290 + x} ${1150 + y})`}>{ci(-13, 0, 19, "#fff6d0", 5)}{ci(13, -3, 19, "#fff6d0", 5)}{ci(0, -15, 18, "#fffbe8", 5)}{ci(0, 2, 8, "#ffcf5a", 0)}</g>)}
  <path d="M150 1156 H430 L396 1300 H184Z" fill="#fff" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M196 1160 h40 l4 136 h-26Z M272 1160 h38 l-4 136 h-28Z M348 1160 h38 l-20 136 h-24Z" fill="#f0505a" />
  {a === "an" && (() => { const k = (f % 16) / 16; return <g transform={`translate(${lerp(352, 300, k)} ${lerp(1100, 985, k)})`}>{ci(-9, 0, 15, "#fff6d0", 5)}{ci(9, 0, 15, "#fffbe8", 5)}</g>; })()}
</g>;
/** Goc thiep cuoi tho ra duoi to bap (@bo). */
const thiepLo: P = (f) => <g transform={`rotate(${13 + Math.sin(f * 0.3) * 2} 440 1210)`}>{rc(330, 1130, 210, 150, "#ff6a88", 12, 9)}{rc(346, 1146, 178, 118, "#ffe4ea", 8, 5)}{heart(486, 1200, 22, "#f04a6a")}</g>;
/** Can tam thiep. */
const thiepCuoi: Fn = (f) => ({
  back: <>
    <Nen id="tcu" a="#ffd0dc" b="#f090a8" />{quang("tcuq", 540, 800, 700, "#fff", 0.6)}
    <g transform={`rotate(${-3 + Math.sin(f * 0.08) * 1.2} 540 820)`}>{rc(130, 480, 820, 700, "#ff6a88", 30, 13)}{rc(170, 520, 740, 620, "#fffaf4", 20, 7)}{rc(196, 546, 688, 568, "none", 14, 5)}
      {tx(540, 700, 112, "TIỆC CƯỚI", "#e8405f", "#fff")}{heart(540, 800, 46, "#ff6a88")}{net("M260 800 H450 M630 800 H820", "#f0b04a", 10)}{tx(540, 1010, 186, "8 GIỜ", "#3a2a4a", "#fff")}
      {[[200, 560], [880, 560], [200, 1096], [880, 1096]].map(([x, y], i) => <g key={i}>{[0, 1, 2, 3, 4].map((n) => <g key={n}>{ci(x + Math.cos(n * 1.257) * 24, y + Math.sin(n * 1.257) * 24, 20, "#ffb0c4", 5)}</g>)}{ci(x, y, 14, "#ffd45e", 5)}</g>)}</g>
    <NetTay d="M1120 1500 Q1060 1240 930 1130" x={930} y={1130} mau={TIM} sc={2} /><NetTay d="M-40 1500 Q20 1240 150 1130" x={150} y={1130} mau={TIM} sc={2} />
  </>, front: null,
});
/** Hoi tuong: lan truoc toi noi thi tiec da tan. */
const tiecTan: Fn = (f) => ({
  back: <>
    <Nen id="ttn" a="#d8c8a8" b="#b09a88" tuong="mat" />
    {rc(170, 290, 740, 200, "#a85a78", 24, 11)}{tx(540, 428, 118, "TIỆC TÀN", "#fff0d0", "#4a1a30")}
    {net("M-10 540 Q180 660 360 560 Q540 680 720 560 Q900 660 1090 540", "#e8a0b0", 14)}{[90, 270, 450, 630, 810, 990].map((x, i) => <path key={x} d={`M${x - 28} ${592 + (i % 2) * 14} h56 l-28 66Z`} fill={["#ff9ab0", "#ffe08a", "#9ad8f0"][i % 3]} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />)}
    <San mau="#c0a890" gach />
    {[90, 990].map((x) => <g key={x}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${x + (i % 2) * 8 - 4} ${1180 - i * 84})`}>{rc(-86, -20, 172, 34, "#e86a6a", 10, 8)}{net("M-66 14 V70 M66 14 V70", LINE, 14)}</g>)}</g>)}
    {rc(440, 1010, 200, 190, "#fff", 8, 8)}{el(540, 1010, 116, 26, "#fff8ec", 8)}{el(540, 1000, 56, 13, "#e8d8c0", 5)}{[500, 560, 586].map((x, i) => <g key={x}>{ci(x, 998 - (i % 2) * 6, 7, "#d8944e", 3)}</g>)}
    <g transform={`translate(${Math.sin(f * 0.12) * 30} 0)`}>{net("M660 1230 q20 -24 44 0 q-6 26 -44 0", "#8a7a70", 7)}</g>
  </>, front: null,
});
/** Cua nha mo ra ngoai toi, moc ao, ke giay. */
const cuaNha: Fn = (f) => ({
  back: <>
    <Nen id="cnh" a="#ffe8c0" b="#f0c088" tuong="mat" />
    {rc(560, 360, 460, 850, "#b98a5e", 12, 12)}{rc(596, 396, 388, 814, "#2a2a6a", 6, 8)}<clipPath id="cnc"><rect x={600} y={400} width={380} height={806} /></clipPath>
    <g clipPath="url(#cnc)">{sao(f, 60, 700)}{quang("cnt", 900, 500, 160, "#fff0b8")}{ci(900, 500, 44, "#fff6cf", 0)}{rc(590, 860, 170, 400, "#4a4088", 0, 6)}{rc(800, 800, 200, 460, "#3e3478", 0, 6)}{[[620, 900], [690, 900], [840, 850], [920, 850], [840, 950]].map(([x, y], i) => <rect key={i} x={x} y={y} width={42} height={52} fill="#ffd86a" />)}<rect x={590} y={1130} width={400} height={90} fill="#6a6090" /></g>
    {rc(40, 470, 420, 30, "#a8683e", 10, 8)}{[100, 230, 360].map((x) => <g key={x}>{net(`M${x} 500 v30 q0 24 26 18`, LINE, 11)}</g>)}<path d="M96 540 q-50 40 -46 210 h150 q6 -170 -50 -210Z" fill="#5aa8d8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M230 544 L300 800", LINE, 14)}<path d="M236 548 L330 760 L270 784Z" fill="#ff7a8a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
    <San mau="#d0a07c" />{el(790, 1330, 260, 60, "#c8604a", 8)}{el(790, 1330, 200, 40, "#f0a080", 0)}{rc(20, 1080, 170, 130, "#b8804e", 10, 9)}{rc(36, 1130, 138, 14, LINE, 0, 0)}
  </>, front: null,
});
/** Bap rang dinh day nguoi Bo (@bo, cho chuan TRAI). */
const vunBap: P = () => <g>{[[206, 1090], [290, 1078], [374, 1090], [244, 1146], [336, 1150], [196, 1190], [388, 1196], [150, 900], [404, 770], [206, 740], [120, 1420], [330, 1450], [470, 1400]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47}) scale(1.15)`}>{ci(-10, 0, 15, "#fff6d0", 5)}{ci(10, -2, 15, "#fff6d0", 5)}{ci(0, -11, 14, "#fffbe8", 5)}{ci(0, 1, 6, "#ffcf5a", 0)}</g>)}</g>;

// =============================== TAP 32: KEO DAU ROI VO
const tuHoc = (x: number, w: number, y: number) => <g>{rc(x, y + 20, w, 1920 - y, "#c8864e", 10, 10)}{rc(x - 16, y, w + 32, 40, "#f0bf88", 10, 9)}{[0, 1, 2].map((i) => <g key={i}>{rc(x + 30, y + 74 + i * 190, w - 60, 156, "#d89a60", 14, 8)}{rc(x + w / 2 - 50, y + 100 + i * 190, 100, 26, "#ffd45e", 12, 6)}</g>)}</g>;
/** May tinh nhin tu lung (Mit ngoi sau). */
const mayLung = (x: number, y: number) => <g><path d={`M${x - 180} ${y - 132} H${x + 180} L${x + 196} ${y} H${x - 196}Z`} fill="#a8b4c8" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{heart(x, y - 66, 24, "#ff9ab4")}{rc(x - 214, y - 6, 428, 30, "#c8d2e0", 12, 8)}</g>;
/** Ban lam viec o nha: tu hoc keo ben TRAI (mat tu 1150), ban va may tinh ben PHAI. */
const banLamViec: Fn = (f) => ({
  back: <>
    <Nen id="blv" a="#d8ecf4" b="#a8cce0" tuong="nang" /><CuaSo f={f} x={640} y={300} w={300} h={280} troi="ngay" rem="#5aa88a" /><Ke x={60} y={470} w={340} n={4} seed={1} />
    {net("M520 506 v24 q0 18 20 14", LINE, 12)}<San mau="#c89878" />
  </>,
  front: <>{rc(500, 1190, 620, 760, "#b8764a", 0, 10)}{rc(480, 1170, 640, 42, "#e8b078", 10, 9)}{net("M540 1300 H1060", "#8a5230", 7)}{mayLung(800, 1180)}{tuHoc(20, 430, 1150)}</>,
});
/** Goc tu nhin gan: ghe cua Bo ben TRAI, mat tu ben PHAI (1150). chieu = nang chieu. */
const tuGan = (chieu: boolean): Fn => (f) => ({
  back: <>
    <Nen id={chieu ? "tgc" : "tgn"} a={chieu ? "#ffd8a8" : "#d8f0e0"} b={chieu ? "#f0a078" : "#a4d0bc"} tuong="nang" />
    <CuaSo f={f} x={90} y={300} w={380} h={330} troi={chieu ? "chieu" : "ngay"} rem={chieu ? "#d8705a" : "#5aa88a"} /><KhungAnh x={650} y={340} w={240} h={200} mau="#ffe0b0" />
    <San mau="#c89878" /><Cay f={f} x={1010} y={1230} />
    {!chieu && <>{net("M130 1300 V900 M450 1300 V900", LINE, 34)}{net("M130 1300 V900 M450 1300 V900", "#d8944e", 16)}{rc(110, 890, 360, 80, "#e8a860", 24, 10)}{rc(110, 1010, 360, 60, "#e8a860", 20, 9)}</>}
  </>,
  front: chieu ? <>{tuHoc(240, 600, 1150)}</> : <>{rc(90, 1262, 400, 60, "#e8a860", 24, 10)}{net("M130 1322 V1500 M450 1322 V1500", LINE, 34)}{net("M130 1322 V1500 M450 1322 V1500", "#d8944e", 16)}{tuHoc(560, 480, 1150)}</>,
});
/** Phia ban cua Mit: ba ly Bo pha tu sang, nguoi ngat, giay ghi gio. */
const banMay: Fn = (f) => ({
  back: <>
    <Nen id="bmy" a="#ffe8d0" b="#f0b898" tuong="mat" /><CuaSo f={f} x={90} y={300} w={300} h={280} troi="chieu" rem="#d8705a" /><Ke x={600} y={440} w={400} n={5} seed={3} /><Ke x={600} y={620} w={400} n={5} seed={0} />
  </>, front: <MatBan mau="#b8764a" vien="#f0bf88" />,
});
const baLy: P = () => <g>{[["8 GIỜ", 130], ["10 GIỜ", 330], ["2 GIỜ", 530]].map(([t, x0], i) => { const x = x0 as number; return <g key={i}>
  {net(`M${x + 62} 1212 q48 0 40 38 q-10 30 -46 22`, LINE, 24)}{net(`M${x + 62} 1212 q48 0 40 38 q-10 30 -46 22`, "#fff", 9)}<path d={`M${x - 72} 1180 H${x + 72} L${x + 58} 1330 H${x - 58}Z`} fill={["#ffd0dc", "#cfe8ff", "#fff0b8"][i]} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{el(x, 1182, 72, 17, "#a8683e", 8)}
  <g transform={`rotate(${[-5, 4, -3][i]} ${x} 1270)`}>{rc(x - 74, 1220, 148, 96, "#fffbe0", 6, 6)}{tx(x, 1264, 42, t as string, "#5a3a2a", "#fffbe0")}{heart(x, 1292, 13, "#ff6a88")}</g></g>; })}</g>;
/** May tinh nhin nghieng tu phia Mit. gap! = gap lai. */
const lapTop: P = (_f, lf, a) => { const k = a === "gap!" ? sm(lf / 14) : a === "gap" ? 1 : 0, h = lerp(230, 14, k); return <g><path d={`M690 1300 L${lerp(720, 690, k)} ${1300 - h} H${lerp(1010, 1040, k)} L1040 1300Z`} fill="#a8b4c8" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{k < 0.6 && heart(865, 1300 - h / 2, 26, "#ff9ab4")}{rc(670, 1294, 390, 34, "#c8d2e0", 12, 9)}</g>; };
const hinhKeo = <g>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * 11})`}><path d="M-13 10 L0 -170 L13 10Z" fill="#dfe6f0" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>)}{[-1, 1].map((s) => <g key={`t${s}`}><ellipse cx={s * 40} cy={78} rx={36} ry={50} transform={`rotate(${s * -20} ${s * 40} 78)`} fill="none" stroke={LINE} strokeWidth={34} /><ellipse cx={s * 40} cy={78} rx={36} ry={50} transform={`rotate(${s * -20} ${s * 40} 78)`} fill="none" stroke="#f0404a" strokeWidth={18} /></g>)}{ci(0, 14, 14, "#ffd45e", 6)}</g>;
/** Cay keo do to. trai / phai / giua = nam tren mat tu; tay = trong tay phai Mit; xuong! = dat lai xuong giua. */
const keo: P = (_f, _lf, a) => a === "tay" ? <g transform="translate(925 1196) rotate(174)">{hinhKeo}</g> : <g transform={`translate(${a === "phai" ? 790 : a === "giua" ? 540 : 240} 1132) scale(1 0.74) rotate(82) scale(1.15)`}>{hinhKeo}</g>;
const hinhNon = <g><path d="M-190 60 L0 -120 L190 60 Q0 104 -190 60Z" fill="#f4e0a8" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M-142 30 Q0 62 142 30 M-94 -16 Q0 10 94 -16 M-48 -62 Q0 -46 48 -62" fill="none" stroke="#c8a050" strokeWidth={7} strokeLinecap="round" /></g>;
/** Non la. treo = tren moc; upTrai / upPhai / upGiua = up len keo (! = dang up); lat = trong tay trai Mit. */
const nonLa: P = (_f, lf, a) => { const D: Record<string, [number, number, number]> = { treo: [540, 596, 0], upTrai: [250, 1118, 0], upPhai: [790, 1118, 0], upGiua: [540, 1118, 0], lat: [560, 1100, -32] };
  const n = a.replace("!", ""), [x, y, r] = D[n], v = a.endsWith("!") ? (n === "upTrai" ? D.treo : n === "lat" ? D.upPhai : [760, 900, 20]) : D[n], k = a.endsWith("!") ? sm(lf / 13) : 1;
  return <g transform={`translate(${lerp(v[0], x, k)} ${lerp(v[1], y, k) - Math.sin(k * Math.PI) * 90}) rotate(${lerp(v[2], r, k)}) scale(${n === "treo" ? 0.76 : 1.05})`}>{hinhNon}</g>; };

export const SETS6: Record<string, Fn> = { phoDem, phoBunBo: toi("BÚN BÒ"), phoComTam: toi("CƠM TẤM"), phoVang: vang(0), phoVangDi: vang(5), xeHuTieu, giuongSang: giuong(false), giuongToi: giuong(true), mongPho, gocCongTac, phongDem, gocTrangDiem, thiepCuoi, tiecTan, cuaNha, banLamViec, gocTu: tuGan(false), gocTuChieu: tuGan(true), banMay };
export const PROPS6: Record<string, P> = { xeMay, nonBH, kimXang, otOt, doiDua, ongDua, toHuTieu, goiKe, chanGiuong, goiNem, ghe, bongToi, matCuoi, heMat, haMieng, quangMat, dongHoTreo, loCuon, coMa, bapRang, thiepLo, vunBap, baLy, lapTop, keo, nonLa };
export const SAU29 = ["goiKe", "goiNem", "dongHoTreo", "ghe"];
export const DAU29 = ["nonBH", "matCuoi", "heMat", "haMieng", "quangMat", "loCuon"];
export const PHU29 = ["bongToi", "matCuoi"];
