import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Ke, DenTha, Cay, Sofa, MatBan, Khoi, net, rc, ci, el, tx, heart, LINE } from "./Kit";
import { San, Tham, sao, quang } from "./BoiCanhThem";
import { PROPS6 } from "./BoiCanh29";
import { NetTay } from "./Tay";
import { Char } from "./CharOtter";
import { poseOf } from "./rig";
import type { Eyes, Brow } from "./Char";

/** Tap 33-37: boi canh va dao cu. Vi tri chuan: TRAI (290,870), PHAI (790,870), mat ban 1230, phu de 1520.
 *  DAU33: ve trong toa do dau (goc = tam dau), phai kem @bo / @mit. */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const NAU = "#c9946a", TIM = "#c8b4ee";
/** Nhan vat dung yen, ve trong man hinh hoac o xa. */
const Nguoi: React.FC<{ ai: "h" | "w" | "me"; x: number; y: number; sc: number; mat?: Eyes; may?: Brow; nhin?: [number, number]; mo?: number; tilt?: number }> = ({ ai, x, y, sc, mat = "open", may = "none", nhin = [0, 0], mo = 0, tilt = 0 }) => <Char khoi who={ai} x={x} y={y} sc={sc} mouth={mo} pose={poseOf(mat, may, nhin)} tilt={tilt} shadowY={null} />;
const day = (d: string, c: string, w = 14) => <>{net(d, LINE, w + 10)}{net(d, c, w)}</>;

// =============================== TAP 33: MINH QUEN GI HONG TA
const nhaPho = (x: number, i: number) => <g key={i} transform={`translate(${x} 0)`}>{rc(0, 470 + (i % 2) * 60, 300, 740, ["#ffd0a8", "#c8e4b8", "#ffc0c8", "#b8d8f0"][i % 4], 4, 8)}<path d={`M-20 ${480 + (i % 2) * 60} L150 ${370 + (i % 2) * 60} L320 ${480 + (i % 2) * 60}Z`} fill={["#d8705a", "#5aa088", "#b86a8a", "#5a80b8"][i % 4]} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{rc(40, 580, 90, 110, "#eaf6ff", 8, 7)}{rc(170, 580, 90, 110, "#eaf6ff", 8, 7)}{net("M85 580 V690 M215 580 V690", LINE, 5)}{rc(90, 860, 120, 340, "#a8683e", 8, 8)}{ci(186, 1030, 9, "#ffd45e", 4)}</g>;
const pho = (id: string, f: number, o: number, chu: string, chieu = false) => ({ back: <>
  <Nen id={id} a={chieu ? "#ffb48a" : "#a8e0f8"} b={chieu ? "#ffe8b0" : "#fff0c8"} />{ci(880, chieu ? 420 : 330, 70, "#fff3a0", 0)}{quang(`${id}s`, 880, 330, 220, "#fff6c0", 0.7)}
  {[0, 1, 2].map((i) => { const x = mod(i * 480 + o * 0.1 + f * 0.4, 1440) - 220; return <g key={i} opacity={0.9}>{el(x, 330 + i * 50, 90, 26, "#fff", 0)}{el(x + 40, 312 + i * 50, 56, 30, "#fff", 0)}</g>; })}
  {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = mod(i * 230 + o * 0.3, 1610) - 260; return <g key={i} opacity={0.6}>{rc(x, 520 + (i % 3) * 60, 180, 700, ["#c8d8e8", "#d8d0e8", "#d0e4dc"][i % 3], 4, 5)}</g>; })}
  {[0, 1, 2, 3].map((i) => nhaPho(mod(i * 400 + o, 1600) - 420, i))}
  {(() => { const x = mod(700 + o, 1600) - 300; return <g>{net(`M${x} 1200 V420`, LINE, 24)}{net(`M${x} 1200 V420`, "#98a0b0", 11)}{rc(x - 130, 420, 260, 110, "#2a6ac0", 14, 9)}{tx(x, 500, 68, chu, "#fff", "#1a3a70")}</g>; })()}
  {rc(-10, 1190, 1100, 70, "#d8ccc0", 0, 8)}{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={mod(i * 150 + o, 1350) - 140} y={1198} width={6} height={56} fill={LINE} opacity={0.35} />)}
  <rect y={1256} width={1080} height={700} fill="#8a8698" /><rect y={1256} width={1080} height={26} fill="#5a5668" opacity={0.4} />
  {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={mod(i * 320 + o * 1.3, 1600) - 300} y={1720} width={180} height={20} rx={10} fill="#fff" opacity={0.8} />)}{chieu && <rect width={1080} height={1920} fill="#ff8a4a" opacity={0.16} />}
</>, front: null });
/** Dau hem: xe vua ra toi thi thang lai. */
const dauHem: Fn = (f) => { const k = Math.min(1, f / 34); return pho("dhm", f, 900 - 900 * (1 - k) * (1 - k), "HẺM 33"); };
/** Duong bo bien: bien, dua, lan can, troi vun vut. */
const duongBien: Fn = (f) => { const o = f * 20; return { back: <>
  <Nen id="dbn" a="#7ad4f4" b="#e4f8f4" />{ci(230, 350, 78, "#fff3a0", 0)}{quang("dbns", 230, 350, 260, "#fff6c0", 0.8)}
  {[0, 1, 2].map((i) => { const x = mod(i * 480 + f, 1440) - 220; return <g key={i}>{el(x, 380 + i * 60, 100, 28, "#fff", 0)}{el(x + 44, 360 + i * 60, 60, 34, "#fff", 0)}</g>; })}
  {rc(-10, 700, 1100, 400, "#3ab0d8", 0, 0)}<rect y={700} width={1080} height={70} fill="#6acce8" />{Array.from({ length: 14 }).map((_, i) => <g key={i}>{net(`M${mod(i * 170 + f * (2 + i % 3), 1240) - 100} ${790 + (i * 67) % 260} q24 -18 48 0 t48 0`, "#d8f6ff", 8)}</g>)}
  {(() => { const x = mod(f * 1.5, 1400) - 160; return <g><path d={`M${x} 690 h120 l-24 40 h-72Z`} fill="#e8604a" stroke={LINE} strokeWidth={6} /><path d={`M${x + 56} 684 V580 L${x + 116} 680Z`} fill="#fff" stroke={LINE} strokeWidth={6} /></g>; })()}
  <path d="M-10 1080 Q270 1050 540 1080 T1090 1070 V1210 H-10Z" fill="#ffe6b0" stroke={LINE} strokeWidth={7} />
  {[0, 1].map((i) => { const x = mod(i * 800 + o * 0.7, 1600) - 260; return <g key={i}>{day(`M${x} 1200 Q${x - 30} 850 ${x + 60} 520`, "#b8804e", 26)}{[-150, -115, -70, -25, 20, 60].map((g) => <path key={g} transform={`rotate(${g + Math.sin(f * 0.1 + g) * 4} ${x + 60} 520)`} d={`M${x + 60} 520 q90 -60 200 10 q-110 -10 -200 -10Z`} fill={g % 2 ? "#5ab85a" : "#7ad06a"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />)}{ci(x + 44, 546, 20, "#a8683e", 6)}{ci(x + 82, 550, 20, "#a8683e", 6)}</g>; })}
  {rc(-10, 1130, 1100, 26, "#fff", 0, 7)}{Array.from({ length: 8 }).map((_, i) => <g key={i}>{rc(mod(i * 180 + o, 1440) - 160, 1120, 34, 100, "#fff", 6, 7)}</g>)}
  <rect y={1206} width={1080} height={750} fill="#8a8698" /><rect y={1206} width={1080} height={30} fill="#5a5668" opacity={0.4} />
  {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={mod(i * 320 + o * 1.5, 1600) - 300} y={1720} width={180} height={20} rx={10} fill="#fff" opacity={0.8} />)}
</>, front: null }; };
/** Mat tien nha minh. cua: "dong" | "mo" (mo toang) */
const matTien = (id: string, trua: boolean, cua: "dong" | "mo", giua = false): Fn => (f) => { const x = giua ? 540 : 860; return { back: <>
  <Nen id={id} a={trua ? "#8ad4f4" : "#ffe0c0"} b={trua ? "#fff6c8" : "#fff0d8"} />{ci(150, 320, trua ? 86 : 60, "#fff3a0", 0)}{quang(`${id}s`, 150, 320, trua ? 340 : 220, "#fff6b0", 0.9)}
  {[-60, 170, 980].map((q, i) => <g key={q}>{ci(q, 640 + i * 20, 130, "#9ad08a", 0)}{ci(q + 110, 700, 100, "#8ac47a", 0)}</g>)}
  {rc(60, 560, 1000, 660, "#fff0c8", 4, 10)}<path d="M-20 580 L200 380 H920 L1140 580Z" fill="#d8705a" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />{[440, 500].map((y, i) => <g key={y} opacity={0.4}>{net(`M${150 - i * 60} ${y} H${930 + i * 60}`, LINE, 6)}</g>)}
  {giua ? <><CuaSo f={f} x={120} y={680} w={190} h={210} troi="ngay" /><CuaSo f={f} x={790} y={680} w={190} h={210} troi="ngay" /></> : <CuaSo f={f} x={150} y={660} w={230} h={210} troi="ngay" />}
  {rc(x - 130, 640, 260, 560, "#8a5230", 10, 10)}
  {cua === "dong" ? <>{rc(x - 108, 664, 216, 536, "#5aa08a", 6, 8)}{rc(x - 78, 700, 156, 190, "#7ac0a8", 8, 6)}{rc(x - 78, 930, 156, 230, "#7ac0a8", 8, 6)}{ci(x - 84, 920, 14, "#ffd45e", 5)}</>
    : <>{rc(x - 108, 664, 216, 536, "#ffcf8a", 6, 8)}<rect x={x - 104} y={1060} width={208} height={136} fill="#c08a58" />{rc(x - 60, 760, 90, 80, "#fff", 6, 6)}{heart(x - 15, 800, 18, "#ff8aa8")}{rc(x - 40, 960, 120, 100, "#e08a5a", 20, 7)}
      <path d={`M${x + 108} 664 L${x + 108 + 96 + Math.sin(f * 0.12) * 12} 700 V1246 L${x + 108} 1200Z`} fill="#5aa08a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{ci(x + 184, 960, 12, "#ffd45e", 5)}</>}
  {rc(x - 60, 584, 120, 48, "#2a6ac0", 8, 6)}{tx(x, 622, 38, "33", "#fff", "#1a3a70")}
  {rc(-10, 1200, 1100, 760, trua ? "#e8d0a8" : "#d8c4ac", 0, 8)}{rc(x - 190, 1196, 380, 46, "#c8b8b0", 8, 8)}{rc(x - 230, 1240, 460, 46, "#d8cac0", 8, 8)}
  {[[80, 1400], [900, 1440], [300, 1640], [760, 1680]].map(([q, y], i) => <ellipse key={i} cx={q} cy={y} rx={70} ry={12} fill="#a88a68" opacity={0.35} />)}<Cay f={f} x={giua ? 1030 : 560} y={1230} />
</>, front: null }; };
/** Can o khoa: khoa ky, quan ba vong xich. */
const oKhoa: Fn = (f) => ({ back: <>
  <Nen id="okh" a="#7ac0a8" b="#4a9080" tuong="mat" />{rc(-20, 300, 520, 1500, "#5aa08a", 0, 12)}{rc(580, 300, 520, 1500, "#5aa08a", 0, 12)}{rc(500, 200, 80, 1700, "#8a5230", 0, 12)}{rc(60, 380, 360, 400, "#7ac0a8", 14, 9)}{rc(660, 380, 360, 400, "#7ac0a8", 14, 9)}
  {[700, 870, 1040].map((y, j) => <g key={y} transform={`translate(0 ${Math.sin(f * 0.3 + j) * 5}) rotate(${[-6, 4, -3][j]} 540 ${y})`}>{Array.from({ length: 13 }).map((_, i) => <ellipse key={i} cx={40 + i * 84} cy={y} rx={i % 2 ? 50 : 40} ry={i % 2 ? 24 : 12} fill="none" stroke={LINE} strokeWidth={26} />)}{Array.from({ length: 13 }).map((_, i) => <ellipse key={`b${i}`} cx={40 + i * 84} cy={y} rx={i % 2 ? 50 : 40} ry={i % 2 ? 24 : 12} fill="none" stroke="#c8d0dc" strokeWidth={13} />)}</g>)}
  <g transform={`rotate(${Math.sin(f * 0.35) * 5} 540 760)`}><path d="M440 900 V800 Q440 690 540 690 Q640 690 640 800 V900" fill="none" stroke={LINE} strokeWidth={56} /><path d="M440 900 V800 Q440 690 540 690 Q640 690 640 800 V900" fill="none" stroke="#c8d0dc" strokeWidth={34} />{rc(370, 890, 340, 290, "#ffc84a", 40, 14)}{rc(400, 920, 280, 40, "#ffe08a", 18, 0)}{ci(540, 1020, 36, LINE, 0)}<path d="M520 1030 h40 l14 90 h-68Z" fill={LINE} /></g>
</>, front: null });
/** Chong hanh ly cot tren yen (ve sau lung): vali, noi com, day chang. */
const hanhLy: P = (f, _lf, a) => <g transform={`translate(${a === "sau" ? "330 40" : "0 0"}) rotate(${Math.sin(f * 0.25) * 1.6} 590 1200)`}>{rc(470, 900, 240, 280, "#5a80c8", 24, 10)}{rc(486, 690, 210, 200, "#e86a6a", 20, 10)}{net("M560 690 V660 H630 V690", LINE, 14)}<path d="M506 690 V600 Q506 560 591 560 Q676 560 676 600 V690Z" fill="#e8ecf4" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{el(591, 566, 84, 20, "#c8d0dc", 8)}{ci(591, 540, 13, "#4a4058", 5)}{ci(591, 640, 16, "#ff6a5a", 5)}</g>;
/** Phao vit. "" ngoi tren yen gat gu | gan = sat mat Bo | dat = duoi dat (them so de dich ngang: dat200) */
const vit = (f: number, gat = true) => <g><g transform="translate(0 150)">{el(0, 60, 170, 84, "#ffd83a", 10)}{el(0, 36, 96, 34, "#e8b020", 8)}<path d="M120 20 Q196 -10 200 -60 Q210 40 150 76Z" fill="#ffd83a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>
  <g transform={gat ? `rotate(${Math.sin(f * 0.3) * 7} 0 150)` : undefined}><path d="M-52 180 Q-40 90 -74 40 H64 Q36 110 60 180Z" fill="#ffd83a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{ci(-6, 10, 92, "#ffd83a", 10)}<path d="M-86 6 Q-150 0 -170 26 Q-150 56 -84 46Z" fill="#ff8a3a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{net("M-160 27 H-92", LINE, 5)}{ci(-40, -18, 19, "#fff", 6)}{ci(-46, -18, 9, "#2a1a14", 0)}{el(-6, 34, 22, 12, "#ffab6a", 0)}<path d="M-6 -80 q-6 -40 20 -44 M10 -82 q10 -30 34 -24" fill="none" stroke={LINE} strokeWidth={8} strokeLinecap="round" /></g></g>;
const phaoVit: P = (f, lf, a) => { if (a.startsWith("dat")) { const k = a.endsWith("!") ? sm(lf / 14) : 1, x = +(a.replace("!", "").slice(3) || 300); return <g transform={`translate(${lerp(575, x, k)} ${lerp(880, x > 800 ? 1270 : 1130, k) - Math.sin(k * Math.PI) * 120}) scale(${lerp(0.7, 0.8, k)})`}>{vit(f, false)}</g>; }
  const k = a === "gan" ? sm(lf / 14) : 0; return <g transform={`translate(${lerp(575, 612, k)} ${lerp(896, 880, k)}) scale(${lerp(0.66, 0.94, k)})`}>{vit(f, a !== "gan")}</g>; };
const chai = <g>{rc(-34, -58, 68, 120, "#ff9a3a", 16, 8)}{rc(-20, -86, 40, 30, "#fff", 8, 7)}{ci(0, 0, 22, "#ffe36a", 5)}{net("M-22 38 H22", "#fff", 8)}</g>;
/** Chai kem chong nang trong tay trai Mit (@mit). */
const chaiKem: P = () => <g transform="translate(650 1090) rotate(-10)">{chai}</g>;
/** Kem trang boc ca mat (toa do dau). */
const kemTrang: P = () => <g fill="#fff" stroke="#d8d8e8" strokeWidth={5}><path d="M-196 40 Q-190 100 -130 112 Q-104 78 -132 52 Q-160 30 -196 40Z" /><path d="M196 40 Q190 100 130 112 Q104 78 132 52 Q160 30 196 40Z" /><path d="M-96 -96 Q-60 -144 0 -136 Q70 -146 100 -96 Q60 -76 0 -84 Q-60 -74 -96 -96Z" /><path d="M-22 30 Q0 -2 22 30 Q16 44 0 42 Q-16 44 -22 30Z" /><path d="M-44 118 Q0 146 44 118 Q40 152 0 156 Q-40 152 -44 118Z" /></g>;
/** Day rang quan eo hai dua (ve truoc xe). ! = dang quan */
const dayRang: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 16) : 1; return <g>{[1060, 1106].map((y, i) => <g key={y}><path d={`M286 ${y} Q560 ${y + 46} 876 ${y}`} fill="none" stroke={LINE} strokeWidth={28} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0, k * 1.6 - i * 0.6)} 2`} /><path d={`M286 ${y} Q560 ${y + 46} 876 ${y}`} fill="none" stroke="#ff9a3a" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0, k * 1.6 - i * 0.6)} 2`} /></g>)}{k > 0.95 && <g>{ci(580, 1106, 24, "#ff9a3a", 7)}{day("M566 1120 Q520 1170 500 1150 M594 1120 Q630 1176 656 1150", "#ff9a3a", 10)}</g>}</g>; };
/** Xe yen dai cho do, dau xe ben TRAI, ve TRUOC nguoi ngoi. Yen x 345-1030, mat yen y 1200, tay lai (157|273, 1077).
 *  Cho ngoi: Bo CHO_LAI [420,887,0.78] (sau tay lai), phao vit va hanh ly o giua (655), Mit cuoi yen [885,887,0.78] hoac sat lung Bo [735,887,0.78]. "" chay | dung */
const xeCho: P = (f, _lf, a) => { const di = a !== "dung", q = di ? -f * 30 : 0;
  const banh = (x: number) => <g transform={`translate(${x} 1392)`}>{ci(0, 0, 88, "#3a3448", 10)}{ci(0, 0, 54, "#d8dce8", 7)}<g transform={`rotate(${q})`}>{net("M-48 0 H48 M0 -48 V48 M-34 -34 L34 34 M34 -34 L-34 34", LINE, 6)}</g>{ci(0, 0, 14, "#ffd45e", 6)}</g>;
  return <g transform={`translate(0 ${di ? Math.sin(f * 0.9) * 4 : 0})`}>{el(550, 1484, 490, 20, "#1a1434", 0)}{banh(150)}{banh(930)}
    {net("M150 1392 L222 1150", LINE, 34)}{net("M150 1392 L222 1150", "#c8ccd8", 16)}{net("M840 1390 L1000 1364 L1040 1354", LINE, 32)}{net("M850 1388 L1000 1364 L1036 1355", "#c8ccd8", 16)}
    <path d="M192 1145 Q258 1130 276 1206 L300 1310 Q320 1346 360 1336 Q376 1240 440 1226 H1000 Q1066 1236 1054 1282 Q960 1290 890 1350 Q790 1410 650 1400 H350 Q262 1396 236 1300Z" fill="#ff7a6a" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M450 1300 Q700 1262 1000 1262" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
    {rc(345, 1200, 690, 56, "#4a4058", 28, 9)}{net("M380 1216 H990", "#8a80a0", 8)}
    <g transform="translate(-70 35)"><path d="M196 1130 Q200 1066 282 1066 Q344 1070 346 1134 L300 1180 H220Z" fill="#ff9a8a" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{el(208, 1128, 26, 34, "#fff6c0", 8)}{net("M262 1080 L236 1046 M300 1080 L330 1046", LINE, 20)}{rc(196, 1028, 62, 28, "#3a3448", 14, 6)}{rc(312, 1028, 62, 28, "#3a3448", 14, 6)}</g></g>; };
/** Do cot giua yen (sau lung nguoi). sau = doi ra cuoi yen, nhuong cho Mit. */
const doCho: P = (f, _lf, a) => <g transform={`translate(${a === "sau" ? 940 : 655} 1206) scale(0.8) translate(-590 -1184)`}>{hanhLy(f, 0, "")}</g>;
/** Phao vit cot tren yen giua hai nguoi. "" gat gu | chom = xe thang gap, vit chom toi sat mat Bo | dat = Bo be xuong dat canh banh sau (co giu nguyen) | nha = bi bo quen truoc them (canh xeXa:hai). */
const vitCho: P = (f, lf, a) => { if (a === "nha") return <g transform="translate(850 1196) scale(0.46)">{vit(f, false)}</g>; if (a === "dat") return <g transform="translate(965 1318) scale(0.6)">{vit(f, false)}</g>; const k = a === "chom" ? sm(lf / 12) : 0; return <g transform={`translate(${lerp(662, 640, k)} ${lerp(1036, 985, k)}) rotate(${-10 * k}) scale(0.6)`}>{vit(f, !k)}</g>; };
/** Day rang quan eo hai dua dang ngoi xeCho (Bo 420, Mit 735). ! = dang quan */
const dayCho: P = (f, lf, a) => <g transform="translate(90 190) scale(0.835)">{dayRang(f, lf, a)}</g>;
/** Xe dung truoc nha (thu nho): xeDau = do sau lung, xeTruoc = than xe va phao vit. Bo ngoi [295,1055,0.585], Mit ngoi [644,1055,0.585]. */
const XD = "translate(-20 390) scale(0.75)";
const xeDau: P = () => <g transform={XD}>{doCho(0, 0, "")}</g>;
const xeTruoc: P = (f) => <g transform={XD}>{xeCho(f, 0, "dung")}{vitCho(f, 0, "")}</g>;
/** Xe chay khuat dan ve ben trai. mot = Bo di mot minh (con do); hai = du hai dua, khong phao vit. */
const xeXa: P = (f, lf, a) => { const mot = a === "mot", k = sm(lf / (mot ? 34 : 70)), s = lerp(mot ? 0.7 : 0.62, mot ? 0.5 : 0.3, k);
  const tayLai = [[157, 330], [273, 366]].map(([x, v]) => <NetTay key={x} d={`M${v} 1062 Q${(x + v) / 2} 1130 ${x} 1077`} x={x} y={1077} mau={NAU} sc={0.78} />);
  return <g transform={`translate(${lerp(mot ? -60 : 260, mot ? -900 : -60, k)} ${lerp(440, mot ? 560 : 800, k) + Math.sin(f * 0.8) * 4}) scale(${s})`}>
  {doCho(f, 0, mot ? "" : "sau")}{!mot && <><Nguoi ai="w" x={735} y={887} sc={0.78} mat="happy" may="up" /><g transform="translate(735 887) scale(0.78)">{kemTrang(f, 0, "")}{PROPS6.nonBH(f, 0, "mit")}</g></>}
  <Nguoi ai="h" x={420} y={887} sc={0.78} mat="happy" may="up" /><g transform="translate(420 887) scale(0.78)">{PROPS6.nonBH(f, 0, "bo")}</g>
  {mot ? vitCho(f, 0, "") : dayCho(0, 0, "")}{xeCho(f, 0, "")}{tayLai}</g>; };

// =============================== TAP 34: CO NAM CHUC A
/** Goc tu ao, guong dung, giay goi day san. */
const gocTuAo: Fn = (f) => ({ back: <>
  <Nen id="gta" a="#e4dcf8" b="#c0b0e4" tuong="nang" />{rc(-40, 400, 360, 810, "#b8804e", 14, 11)}{rc(-10, 440, 140, 730, "#d09a68", 10, 8)}{rc(150, 440, 150, 730, "#7a5238", 8, 8)}{net("M156 500 H296", "#c8d0dc", 12)}{[[172, "#ff9ab0"], [208, "#8ad0ff"], [244, "#ffe08a"]].map(([x, c]) => <path key={x as number} d={`M${x} 520 h36 l8 220 h-52Z`} fill={c as string} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />)}{ci(116, 800, 12, "#ffd45e", 5)}
  {rc(640, 370, 380, 840, "#d8a050", 190, 12)}{rc(676, 406, 308, 780, "#d8f0fa", 154, 8)}<path d="M720 1120 L860 440 H920 L790 1130Z" fill="#fff" opacity={0.45} />
  <San mau="#c8a08a" /><Tham mau="#a880d0" nhat="#dcc8f4" />
  {[[120, 1370, "#ff9ab0"], [330, 1450, "#fff0c0"], [900, 1390, "#ff9ab0"], [720, 1460, "#fff0c0"]].map(([x, y, c], i) => <g key={i} transform={`rotate(${i * 40} ${x} ${y})`}><path d={`M${(x as number) - 60} ${(y as number) - 20} l40 -26 l44 14 l36 -10 l-8 46 l-40 26 l-60 -8Z`} fill={c as string} stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>)}
</>, front: null });
const LAY = [["MẸ LẤY", "2 CÁI"], ["DÌ BA LẤY", "5 CÁI"], ["CẢ XÓM LẤY", "23 CÁI"]];
/** Can tin nhan nhay len (chua thay ai gui). */
const tinDat: Fn = (f) => ({ back: <>
  <Nen id="tdt" a="#dcefff" b="#a8cdf0" />{LAY.map(([a, b], i) => { const k = sm((f - 2 - i * 14) / 7); return <g key={i} opacity={k} transform={`translate(540 ${560 + i * 250}) scale(${0.7 + 0.3 * k})`}>{rc(-410, -100, 820, 200, i === 2 ? "#ffd0dc" : "#fff", 60, 10)}{tx(-120, 24, 70, a, "#3a2a4a", "#fff")}{tx(250, 28, 88, b, "#e8405f", "#fff")}</g>; })}
</>, front: null });
/** Lat bai: do la trang ghi chu Bo tu go. */
const ghiChuBo: Fn = (f) => ({ back: <>
  <Nen id="gcb" a="#ffe8b8" b="#f4b878" />{quang("gcbq", 540, 820, 640, "#fff", 0.6)}
  <g transform={`rotate(${-4 + Math.sin(f * 0.08)} 540 860)`}>{rc(210, 330, 660, 1020, "#3a3448", 60, 14)}{rc(244, 372, 592, 936, "#fffbe8", 34, 7)}<path d="M248 520 V406 Q248 376 278 376 H802 Q832 376 832 406 V520Z" fill="#ffc84a" stroke={LINE} strokeWidth={7} />{tx(540, 470, 62, "GHI CHÚ CỦA BO", "#5a2a1a", "#fff0c0")}
    {LAY.map(([a, b], i) => <g key={i}>{tx(540, 640 + i * 170, 58, `${a} ${b}`, "#3a2a4a", "#fff")}{net(`M300 ${682 + i * 170} H780`, "#e0c890", 6)}</g>)}{tx(540, 1180, 60, "HI HI HI", "#e8405f", "#fff")}{f % 24 < 14 && net("M690 1130 V1190", "#e8405f", 9)}</g>
  <NetTay d="M-40 1600 Q80 1300 220 1150" x={224} y={1140} mau={NAU} sc={2} /><NetTay d="M1120 1600 Q1010 1300 868 1100" x={864} y={1090} mau={NAU} sc={2} />
</>, front: null });
/** Phong khach: ban go, ke, den. */
const banTinh: Fn = (f) => ({ back: <>
  <Nen id="btn" a="#ffe8c8" b="#f4bc90" tuong="mat" /><CuaSo f={f} x={90} y={310} w={290} h={280} troi="ngay" rem="#7a9ae0" /><Ke x={620} y={450} w={380} n={5} seed={2} /><KhungAnh x={720} y={490} w={190} h={130} /><DenTha x={510} y={270} mau="#7a9ae0" />
</>, front: <MatBan mau="#b8764a" vien="#f0bf88" /> });
/** Hien nha: lan can, chau cay to o giua (che cay can cau), may ngoai troi. */
const hienCau: Fn = (f) => ({ back: <>
  <Nen id="hcu" a="#a8e0f8" b="#e4f8d8" />{ci(860, 340, 64, "#fff3a0", 0)}{[0, 1].map((i) => <g key={i}>{el(200 + i * 460 + Math.sin(f * 0.01 + i) * 30, 370 + i * 60, 110, 30, "#fff", 0)}</g>)}{[-40, 180, 420, 680, 940].map((x, i) => <g key={x}>{ci(x + 60, 860 + (i % 2) * 40, 170, i % 2 ? "#9ad48a" : "#86c67a", 0)}</g>)}
  {[70, 1010].map((x) => <g key={x}>{rc(x - 30, 260, 60, 960, "#fff0d8", 6, 9)}</g>)}{rc(-20, 220, 1120, 70, "#d8705a", 6, 10)}
  {rc(-20, 940, 1120, 34, "#fff", 10, 8)}{Array.from({ length: 13 }).map((_, i) => <g key={i}>{rc(-10 + i * 90, 974, 26, 230, "#fff", 6, 6)}</g>)}<San mau="#d8a888" gach />
</>, front: null });
/** Mac gia tho ra sau lung Mit (@mit). */
const macGia: P = (f) => <g transform={`rotate(${Math.sin(f * 0.22) * 6} 890 1070)`}>{net("M886 1072 Q900 1066 916 1092", LINE, 7)}<path d="M896 1098 L926 1084 H1066 V1184 H926 L896 1168Z" fill="#fff" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{ci(918, 1134, 9, LINE, 0)}{tx(996, 1152, 50, "950K", "#e8304a", "#fff")}</g>;
/** Bong Mit trong guong: thay lung ao va mac gia (ve sau nhan vat). */
const guongLung: P = (f) => <g><clipPath id="glg"><rect x={680} y={410} width={300} height={772} rx={150} /></clipPath><g clipPath="url(#glg)" opacity={0.92}><path d="M770 960 Q880 900 990 960 L1030 1190 H730Z" fill="#3ab8a8" stroke={LINE} strokeWidth={9} />{el(885, 790, 178, 160, "#c8b4ee", 9)}<path d="M885 636 l-60 -44 q-20 44 0 84Z M885 636 l60 -44 q20 44 0 84Z" fill="#ffd45e" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>
  <g transform={`rotate(${Math.sin(f * 0.22) * 5} 884 940)`}>{net("M884 936 V958", LINE, 6)}{rc(774, 956, 212, 80, "#fff", 12, 8)}{tx(880, 1014, 56, "950K", "#e8304a", "#fff")}</g></g>;
/** Hop giay vua boc trong tay Mit (@mit). dat = duoi san. */
const hopAo: P = (_f, _lf, a) => <g transform={a === "dat" ? "translate(-30 210)" : a === "yen" ? "translate(60 230)" : undefined}><path d="M650 1090 L620 1040 L700 1030 L720 1090Z M930 1090 L960 1040 L880 1030 L860 1090Z" fill="#ffd8e4" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{rc(650, 1090, 280, 160, "#ff9ab8", 10, 10)}{rc(770, 1090, 40, 160, "#fff0c0", 0, 6)}{heart(870, 1180, 22, "#fff")}</g>;
const lapLanh: P = (f) => <g>{[[640, 1000], [940, 1010], [700, 1210], [890, 1200], [980, 1120], [620, 1130]].map(([x, y], i) => { const k = Math.abs(Math.sin(f * 0.14 + i * 1.3)); return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} />; })}</g>;
/** Dien thoai cam tay, quay lung ve nguoi xem. Kem @bo (tay phai) hoac @mit (tay trai): bo | mit; caoMit = Mit gio cao. */
const canCauSau: P = (f, lf, a) => canCau(f, lf, a);
const dt: P = (f, _lf, a) => { const [x, y] = ({ bo: [404, 1060], mit: [676, 1060], cao: [990, 1130] } as Record<string, number[]>)[a] ?? [404, 1060]; return <g transform={`translate(${x} ${y}) rotate(${a === "bo" ? 10 : a === "cao" ? 14 : -10})`}>{rc(-50, -88, 100, 176, a === "bo" ? "#4a5a8a" : "#ff9ab8", 20, 9)}{rc(-34, -72, 34, 46, "#2a2438", 12, 5)}{ci(-17, -58, 7, "#8ad0ff", 0)}{heart(8, 28, 20, "#fff")}{a === "cao" && [0, 1, 2].map((i) => <g key={i} opacity={Math.abs(Math.sin(f * 0.2 + i))}>{net(`M${64 + i * 18} ${-50 + i * 6} q14 26 0 52`, "#ffd45e", 9)}</g>)}</g>; };
/** Dien thoai ap tai (toa do dau): bo = tai phai, mit = tai trai. bit! = */
const dtTai: P = (_f, _lf, a) => <g transform={a === "bo" ? "translate(214 60) rotate(-12)" : "translate(-214 60) rotate(12)"}>{rc(-38, -96, 76, 170, a === "bo" ? "#4a5a8a" : "#ff9ab8", 20, 9)}{rc(-22, -80, 28, 40, "#2a2438", 10, 5)}</g>;
/** May tinh bam so dai ngoang, ve giua ban. */
const mayTinh: P = (f, lf, a) => { const s = "28.500.000", n = a === "xong" ? s.length : Math.min(s.length, Math.floor(lf / 3) + 1); return <g transform="translate(-100 0)">{rc(330, 1130, 420, 110, "#d8f0c8", 14, 10)}{tx(540, 1210, 72, s.slice(0, n), lf > 30 && f % 10 < 5 ? "#e8304a" : "#2a4a2a", "#d8f0c8")}<path d="M330 1236 H750 L790 1420 H290Z" fill="#5a6488" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <g key={`${r}${c}`}>{rc(356 - r * 9 + c * (94 + r * 5), 1256 + r * 52, 74, 38, c === 3 ? "#ff9a5a" : "#fff", 10, 6)}</g>))}</g>; };
/** To nam chuc trong tay phai Bo (@bo, tay:bo:-/210,250). */
const toTien: P = (f) => <g transform={`translate(520 1090) rotate(${-8 + Math.sin(f * 0.3) * 3})`}>{rc(-120, -66, 240, 130, "#ffb0c0", 8, 9)}{rc(-102, -48, 204, 94, "none", 6, 5)}{tx(0, 22, 66, "50K", "#a8304a", "#ffe4ea")}</g>;
/** Chau cay to giua hien, can cau moi thut ra. lo! = Mit vach la, can cau lo han. */
const canCau: P = (f, lf, a) => { const k = a === "lo!" ? sm(lf / 12) : a === "lo" ? 1 : 0; return <g>
  <clipPath id="ccg"><rect x={300} y={-300} width={640} height={1480} /></clipPath><g clipPath="url(#ccg)"><g transform={`translate(${k * -8} ${(1 - k) * 800}) rotate(${lerp(4, 9, k)} 540 1240)`}>{day("M540 1240 L548 380", "#ff5a4a", 16)}{day("M541 1160 L543 960", "#2a3448", 26)}{ci(580, 1010, 40, "#c8d0dc", 9)}{ci(580, 1010, 14, "#ffd45e", 6)}{net("M548 384 Q640 520 600 640", "#fff", 5)}{ci(600, 652, 20, "#ff5a4a", 6)}<path d="M580 652 a20 20 0 0 1 40 0Z" fill="#fff" stroke={LINE} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} transform={`translate(${520 + i * 34} ${520 + i * 120}) scale(${Math.abs(Math.sin(f * 0.13 + i))})`} d="M0 -30 L7 -7 L30 0 L7 7 L0 30 L-7 7 L-30 0 L-7 -7Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} />)}</g></g>
  {[-52, -24, 6, 34, 60].map((g, i) => <path key={g} transform={`rotate(${g * (1 + k * 0.5) + Math.sin(f * 0.05 + i) * 2} 540 1200)`} d="M540 1200 Q470 1080 540 940 Q610 1080 540 1200Z" fill={i % 2 ? "#6ab85a" : "#8ad07a"} stroke={LINE} strokeWidth={8} />)}
  <path d="M440 1180 H640 L612 1370 H468Z" fill="#d8704a" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{rc(428, 1166, 224, 40, "#e8906a", 12, 9)}</g>; };

// =============================== TAP 35: DANG GIAN MA ME GOI
/** Phong khach buoi toi, sofa, ban thap phia truoc dat dien thoai. */
const sofaToi: Fn = (f) => ({ back: <>
  <Nen id="sft" a="#f8d8c0" b="#d89a90" tuong="mat" /><CuaSo f={f} x={90} y={310} w={290} h={280} troi="dem" rem="#c86a7a" /><KhungAnh x={480} y={350} w={220} h={180} /><DenTha x={860} y={300} mau="#ffb03a" /><San mau="#b88878" />{quang("sftq", 860, 500, 420, "#fff0b0", 0.5)}<Sofa mau="#5a90a8" dem="#7ab0c4" />
</>, front: <>{rc(-20, 1340, 1120, 620, "#b8764a", 0, 10)}{rc(-20, 1320, 1120, 40, "#f0bf88", 10, 9)}</> });
const goi1 = (x: number, y: number, r: number, c: string, i = 0) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-110 -58 Q0 -84 110 -58 Q136 0 110 58 Q0 84 -110 58 Q-136 0 -110 -58Z" fill={c} stroke={LINE} strokeWidth={9} />{heart(0, 0, 20, "#ffffffaa")}</g>;
const MG = ["#ffd45e", "#ff9ab0", "#8ad0c0", "#c0a8f0", "#ffb07a"];
/** Buc tuong goi giua hai dua: so goi (4, 5); "5!" = cai tren cung dang dat xuong; bay! = goi bay tu tung. */
const tuongGoi: P = (f, lf, a) => a === "bay!" ? <g>{MG.map((c, i) => { const t = lf / 26, d = [-1, 1, -1, 1, 1][i]; if (i === 2) { const p = sm(t / 0.8); return t > 0.8 ? null : goi1(lerp(540, 330, p), lerp(994, 300, p) - Math.sin(p * Math.PI) * 60, lerp(0, 378, p), c, i); } return t > 1.5 ? null : goi1(540 + d * t * (500 + i * 70), 1230 - i * 118 - Math.sin(Math.min(1, t) * 2.4) * (260 + i * 30) + t * t * 420, lf * 14 * d, c, i); })}</g>
  : <g>{MG.slice(0, +a[0]).map((c, i) => goi1(540 + (i % 2) * 10 - 5, 1230 - i * 112 - (a.endsWith("!") && i === +a[0] - 1 ? (1 - sm(lf / 10)) * 170 : 0), (i % 2 ? 3 : -3) + Math.sin(f * 0.1 + i), c, i))}</g>;
/** Goi nam la liet hai ben (ve sau lung); roi! = cai cuoi rot trung dau Bo. */
const goiRai: P = () => <g>{goi1(110, 1290, -18, MG[0], 0)}{goi1(980, 1290, 14, MG[1], 1)}{goi1(1010, 900, 60, MG[3], 2)}</g>;
/** Goi xanh vang len mac tren cay man cua (ngay tren dau Bo), cuoi tap moi rot. ! = vua bay toi */
const goiKet: P = (f, lf, a) => a === "!" && lf < 21 ? null : goi1(330, 300, 18 + Math.sin(f * 0.12) * 5, MG[2]);
const goiRoi: P = (_f, lf) => { const t = lf / 9, r = Math.max(0, lf - 9); const y = r > 0 ? -262 - Math.abs(Math.sin(r * 0.32)) * 40 * Math.max(0, 1 - r / 24) : lerp(-695, -250, t * t); return <g transform={`translate(0 ${y})`}>{goi1(0, 0, 8, MG[2])}</g>; };
/** Dien thoai dung tren ban, lung quay ve nguoi xem. reo | sang | toi */
const dtBan: P = (f, _lf, a) => { const on = a !== "toi"; return <g transform={a === "reo" || a === "rung" ? `translate(${Math.sin(f * 2.4) * 7} 0) rotate(${Math.sin(f * 2.1) * 3} 540 1330) translate(540 1356) scale(0.75) translate(-540 -1356)` : "translate(540 1356) scale(0.75) translate(-540 -1356)"}>{on && quang("dtbq", 540, 1200, 240, "#bfe8ff", 0.4)}{rc(462, 1140, 156, 216, "#3a3448", 26, 10)}{rc(482, 1160, 48, 64, "#1a1628", 16, 6)}{ci(506, 1180, 10, "#8ad0ff", 0)}{ci(506, 1206, 8, "#5a6a8a", 0)}{heart(566, 1290, 22, "#ff9ab0")}<path d="M440 1364 L470 1320 H610 L640 1364Z" fill="#d8944e" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{a === "reo" && <g transform="translate(540 1356) scale(1.33) translate(-540 -1330)"><path d="M390 1096 H690 V960 H390Z M510 1090 L540 1130 L570 1090" fill="#fff" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{rc(394, 964, 292, 128, "#fff", 0, 0)}{tx(540, 1052, 76, "MẸ GỌI", "#e8405f", "#fff")}</g>}{a === "reo" && [-1, 1].map((s) => [0, 1].map((i) => <g key={`${s}${i}`} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.4 + i))}>{net(`M${540 + s * (104 + i * 34)} ${1180 - i * 14} q${s * 22} 40 0 ${84 + i * 24}`, "#ff6a5a", 10)}</g>))}</g>; };
/** Man hinh goi video: me to, khung nho co hai dua. */
const manMe = (id: string, mat: Eyes, may: Brow, hai: "cuoi" | "lo" | "hoang", noi = true, va = false): Fn => (f) => { const mo = noi && f < 40 ? 0.18 + 0.4 * Math.abs(Math.sin(f * 0.5)) : 0; return { back: <>
  <Nen id={id} a="#fff0c8" b="#f0b880" tuong="nang" /><Ke x={60} y={520} w={420} n={5} seed={1} /><CuaSo f={f} x={640} y={330} w={300} h={250} troi="dem" rem="#7ab88a" />{rc(-20, 1240, 1120, 700, "#d8a070", 0, 10)}{rc(-20, 1216, 1120, 40, "#fff0d8", 8, 9)}
  <Nguoi ai="me" x={540} y={880} sc={1.25} mat={mat} may={may} mo={mo} nhin={[0, 0]} tilt={Math.sin(f * 0.12) * 3} />
  {va && <g transform={`rotate(${Math.sin(f * 0.35) * 10} 860 1200)`}>{day("M820 1250 L900 900", "#d8944e", 20)}{el(910, 860, 74, 54, "#c8d0dc", 10)}{el(910, 850, 46, 28, "#e8f0f8", 6)}<NetTay d="M680 1180 Q760 1300 846 1140" x={846} y={1136} mau="#b8a4d8" sc={1.3} /></g>}
  {rc(290, 1290, 260, 150, "#c8606a", 24, 10)}{el(420, 1290, 140, 34, "#e8a070", 9)}<Khoi f={f} x={420} y={1260} />
</>, front: <>
  {rc(0, 0, 1080, 1920, "none", 0, 0)}<path d="M-20 -20 H1100 V1940 H-20Z M40 230 Q40 170 100 170 H980 Q1040 170 1040 230 V1690 Q1040 1750 980 1750 H100 Q40 1750 40 1690Z" fillRule="evenodd" fill="#2a2438" /><path d="M40 230 Q40 170 100 170 H980 Q1040 170 1040 230 V1690 Q1040 1750 980 1750 H100 Q40 1750 40 1690Z" fill="none" stroke={LINE} strokeWidth={10} />
  {rc(70, 210, 190, 84, "#e8405f", 40, 7)}{tx(165, 270, 52, "MẸ", "#fff", "#8a1a30")}
  <clipPath id={`${id}p`}><rect x={690} y={1190} width={310} height={250} rx={28} /></clipPath><g clipPath={`url(#${id}p)`}><rect x={690} y={1190} width={310} height={250} fill="#d89a90" />
    <Nguoi ai="h" x={785} y={1330} sc={0.36} mat={hai === "cuoi" ? "happy" : hai === "lo" ? "open" : "wide"} may={hai === "cuoi" ? "up" : "worry"} nhin={hai === "lo" ? [18, 0] : [0, 0]} /><Nguoi ai="w" x={908} y={1330} sc={0.36} mat={hai === "cuoi" ? "happy" : hai === "lo" ? "half" : "wide"} may={hai === "cuoi" ? "up" : "worry"} /></g>{rc(690, 1190, 310, 250, "none", 28, 9)}
  {ci(540, 1640, 56, "#e8405f", 8)}{day("M508 1650 Q540 1620 572 1650", "#fff", 14)}
</> }; };
/** Me up may xuong ban: man hinh toi thui nhung cuoc goi con dang chay. */
const manToi: Fn = (f) => ({ back: <>
  <rect width={1080} height={1920} fill="#0e0c18" /><path d="M-20 -20 H1100 V1940 H-20Z M40 230 Q40 170 100 170 H980 Q1040 170 1040 230 V1690 Q1040 1750 980 1750 H100 Q40 1750 40 1690Z" fillRule="evenodd" fill="#3a3450" />
  {rc(330, 610, 420, 130, "#1e3a2c", 64, 7)}{f % 20 < 13 && ci(396, 675, 19, "#4ae08a", 0)}{tx(570, 698, 62, "05:12", "#8affb8", "#0e2418")}{tx(540, 860, 66, "ĐANG GỌI: MẸ", "#e8e4f4", "#0e0c18")}{ci(540, 1640, 56, "#e8405f", 8)}{day("M508 1650 Q540 1620 572 1650", "#fff", 14)}
</>, front: null });
/** Toi qua: ban com day long ban, dong ho 11 gio, den vang. */
const comToiQua: Fn = (f) => ({ back: <>
  <Nen id="ctq" a="#4a4a80" b="#2e2c5c" tuong="mat" /><CuaSo f={f} x={90} y={320} w={280} h={270} troi="mua" rem="#6a5a9a" /><DenTha x={560} y={270} mau="#ffb03a" />{quang("ctqq", 560, 800, 620, "#ffd890", 0.45)}
  {ci(840, 420, 118, "#fff8ec", 13)}{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`rotate(${i * 30} 840 420)`}>{net("M840 330 V342", LINE, i % 3 ? 6 : 10)}</g>)}<g transform="rotate(330 840 420)">{net("M840 432 V366", LINE, 16)}</g>{net("M840 434 V346", "#e8505a", 10)}{ci(840, 420, 11, LINE, 0)}
</>, front: <><MatBan mau="#8a5a4a" vien="#c89a78" />{el(300, 1330, 236, 52, "#fff", 9)}<path d="M80 1320 Q100 1090 300 1080 Q500 1090 520 1320 Q300 1372 80 1320Z" fill="#8ad0a0" fillOpacity={0.5} stroke={LINE} strokeWidth={9} />{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.6}>{net(`M${120 + i * 100} ${1190 + (i % 3 ? -40 : 30)} Q${180 + i * 60} 1240 ${140 + i * 108} 1336`, "#fff", 5)}</g>)}{ci(300, 1072, 17, "#ffd45e", 7)}</> });
/** Tay Bo vong sau lung Mit, ban tay dat len vai ngoai (@mit). */
const tayOm: P = () => <NetTay d="M840 1046 Q900 1040 908 1112" x={906} y={1118} mau={NAU} />;
/** Mat Mit sung (toa do dau). */
const matSung: P = () => <g>{[-74, 74].map((x) => <path key={x} d={`M${x - 54} 42 Q${x} 104 ${x + 54} 42 Q${x} 74 ${x - 54} 42Z`} fill="#ff7a90" opacity={0.75} stroke="#d85a78" strokeWidth={4} />)}</g>;

// =============================== TAP 36: MOT SOI MOT NGAN
const vuon = (f: number) => <>{[-40, 180, 420, 680, 940].map((x, i) => <g key={x}>{ci(x + 60, 820 + (i % 2) * 50, 180, i % 2 ? "#a4d890" : "#8ccc80", 0)}</g>)}{[[120, 1010], [330, 1040], [760, 1030], [970, 1000]].map(([x, y], i) => <g key={i} transform={`rotate(${Math.sin(f * 0.06 + i) * 5} ${x} ${y + 100})`}>{net(`M${x} ${y + 110} V${y}`, "#5a9a4a", 10)}{[0, 1, 2, 3, 4].map((n) => <g key={n}>{ci(x + Math.cos(n * 1.257) * 22, y + Math.sin(n * 1.257) * 22, 18, ["#ff9ab0", "#ffe08a", "#fff", "#c8a8ff"][i], 5)}</g>)}{ci(x, y, 12, "#ff9a3a", 4)}</g>)}</>;
/** Hien nha nang som, giay hoa. mua = troi do mua. */
const hienTre = (mua: boolean): Fn => (f) => ({ back: <>
  <Nen id={mua ? "htm" : "htn"} a={mua ? "#7a92a8" : "#b8e8f8"} b={mua ? "#a8b8bc" : "#fff4cc"} />{!mua && <>{ci(250, 380, 70, "#fff3a0", 0)}{quang("htns", 250, 380, 300, "#fff6b0", 0.9)}</>}{mua && [0, 1, 2].map((i) => <g key={i}>{el(160 + i * 380, 350 + (i % 2) * 40, 190, 60, "#5a6a80", 0)}</g>)}
  {vuon(f)}{mua && <><rect y={280} width={1080} height={900} fill="#4a5a78" opacity={0.3} />{Array.from({ length: 40 }).map((_, i) => { const y = (f * 34 + i * 97) % 1000 + 250, x = (i * 137) % 1080; return <g key={i}>{net(`M${x} ${y} l-14 60`, "#dcecff", 6)}</g>; })}</>}
  {rc(-20, 1100, 1120, 30, "#d8a878", 8, 8)}{[60, 1020].map((x) => <g key={x}>{rc(x - 26, 260, 52, 950, "#d8a878", 6, 9)}</g>)}{rc(-20, 226, 1120, 66, "#b8705a", 6, 10)}{[160, 340, 520, 700, 880].map((x, i) => <g key={x}>{net(`M${x} 290 v${50 + (i % 2) * 40}`, "#5a9a4a", 8)}{ci(x, 356 + (i % 2) * 40, 24, "#e88ac8", 6)}{ci(x + 22, 330 + (i % 2) * 40, 18, "#f0a8d8", 5)}</g>)}
  <San mau={mua ? "#a89890" : "#e0b890"} />{mua && f < 5 && <rect width={1080} height={1920} fill="#fff" opacity={0.7} />}
</>, front: null });
/** Trong nha luc mua, den am. */
const phongTru: Fn = (f) => ({ back: <>
  <Nen id="ptr" a="#f8e0c0" b="#d8a88c" tuong="mat" /><CuaSo f={f} x={610} y={300} w={330} h={270} troi="mua" rem="#7a9ac0" /><Ke x={70} y={440} w={360} n={4} seed={3} /><DenTha x={500} y={270} mau="#ff9a5a" />{quang("ptrq", 500, 600, 520, "#fff0b0", 0.45)}<San mau="#b88a70" /><Tham mau="#c8705a" nhat="#f0b8a0" />
</>, front: null });
/** Nhin tu trong guong: Mit o PHAI, giuong co Bo ngu phia sau ben TRAI ([250,930,0.8]). */
const guongDem: Fn = (f) => ({ back: <>
  <Nen id="gdm" a="#5a5a98" b="#3e3c78" tuong="mat" /><CuaSo f={f} x={380} y={330} w={260} h={250} troi="dem" rem="#8a7ac0" />{quang("gdmq", 800, 800, 560, "#ffd8a0", 0.55)}<San mau="#7a6890" />{rc(-60, 760, 560, 560, "#a8683e", 50, 11)}{el(250, 970, 220, 96, "#fff", 9)}
  <Nguoi ai="h" x={250} y={940} sc={0.8} mat="sleep" /><path d="M-20 1100 Q120 1060 250 1092 Q390 1060 500 1100 L520 1420 H-20Z" fill="#7a9ae0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{net("M-10 1146 Q120 1108 250 1140 Q390 1108 502 1146", "#fff", 26)}
</>, front: <>
  <path d="M-20 -20 H1100 V1940 H-20Z M50 760 Q50 190 540 190 Q1030 190 1030 760 V1380 H50Z" fillRule="evenodd" fill="#c88a5a" /><path d="M50 760 Q50 190 540 190 Q1030 190 1030 760 V1380 H50Z" fill="none" stroke={LINE} strokeWidth={14} /><path d="M50 760 Q50 190 540 190 Q1030 190 1030 760" fill="none" stroke="#ffd45e" strokeWidth={7} transform="translate(-22 -26) scale(1.04)" />
  {rc(-20, 1370, 1120, 50, "#f0bf88", 8, 10)}{rc(-20, 1416, 1120, 520, "#b8764a", 0, 10)}{rc(150, 1290, 60, 90, "#ff9ab8", 12, 8)}{rc(162, 1254, 36, 40, "#ffd45e", 8, 6)}
</> });
/** Ben giuong ban dem: Bo ngu ben TRAI ([290,900,0.95]), chan ve bang chanKhuya. */
const giuongKhuya: Fn = (f) => ({ back: <>
  <Nen id="gkh" a="#5a5a98" b="#3e3c78" tuong="mat" /><CuaSo f={f} x={620} y={320} w={290} h={270} troi="dem" rem="#8a7ac0" /><KhungAnh x={130} y={400} w={200} h={160} /><San mau="#7a6890" />{quang("gkhq", 900, 900, 520, "#ffd8a0", 0.45)}{rc(-60, 720, 680, 600, "#a8683e", 60, 11)}{el(290, 940, 256, 116, "#fff", 9)}
</>, front: null });
const chanKhuya: P = () => <g><path d="M-20 1110 Q140 1060 290 1096 Q460 1060 620 1110 L640 1450 H-20Z" fill="#7a9ae0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{net("M-10 1162 Q140 1112 290 1148 Q460 1112 622 1162", "#fff", 30)}{rc(-20, 1430, 680, 56, "#a8683e", 14, 9)}</g>;
const xu = (x: number, y: number, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>{ci(0, 0, 44, "#ffd45e", 9)}{ci(0, 0, 30, "#ffe48a", 5)}{tx(0, 15, 40, "1K", "#a86a1a", "#fff0b0")}</g>;
/** Dong xu roi vo long ban tay Bo; tay Bo nam lai. (tay phai Bo ngua tren chan) */
const xuTay: P = (_f, lf) => { const k = sm((lf - 6) / 12), n = sm((lf - 34) / 10); return <g><NetTay d="M400 1130 Q470 1230 520 1216" x={520} y={1206} mau={NAU} sc={1.5} />{n < 1 && <g opacity={1 - n}>{xu(520, lerp(1070, 1186, k), 0.9)}</g>}{n > 0 && <g opacity={n}>{ci(520, 1196, 42, NAU, 11)}{net("M494 1180 q10 16 0 30 M516 1174 q10 18 0 38 M538 1180 q10 16 0 30", LINE, 7)}</g>}</g>; };
/** Ban nho va ly dung xu. so xu = 0..9; them "!" = mot dong dang roi vo. Vi tri: phai (ben Mit) | trai (ben Bo). */
const lyXu: P = (_f, lf, a) => { const [n0, b] = a.replace("!", "").split("-"), n = +n0, x = b === "trai" ? 130 : b === "keo" ? (a.endsWith("!") ? lerp(950, 130, sm(lf / 18)) : 130) : 950, k = a.endsWith("!") && b !== "keo" ? Math.min(1, lf / 9) : 1; return <g>
  {net(`M${x - 70} 1240 L${x - 84} 1430 M${x + 70} 1240 L${x + 84} 1430`, LINE, 26)}{net(`M${x - 70} 1240 L${x - 84} 1430 M${x + 70} 1240 L${x + 84} 1430`, "#c8864e", 11)}{rc(x - 116, 1220, 232, 34, "#e8a860", 12, 9)}
  {k < 1 && xu(x, lerp(880, 1110, k * k), 0.8)}{Array.from({ length: Math.min(6, n) }).map((_, i) => <g key={i}>{el(x + (i % 2) * 16 - 8, 1196 - i * 19, 40, 15, "#ffd45e", 6)}</g>)}
  <path d={`M${x - 66} 1090 H${x + 66} L${x + 52} 1220 H${x - 52}Z`} fill="#d8f0fa" fillOpacity={0.55} stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>; };
const soi = (d: string, bac: boolean, w = 9) => <>{net(d, bac ? "#6a7088" : LINE, w + 7)}{net(d, bac ? "#f4f8ff" : "#8a5a38", w)}</>;
/** Nhip gio cao, kep soi toc bac (@mit; tay:mit:-/190,-150). khong = nhip khong. */
const nhip: P = (f, lf, a) => {
  if (a === "nho" || a === "giu") { const k = a === "nho" ? sm((lf - 3) / 5) : 1, hx = 440, hy = lerp(690, 610, k);   // toa do khung, Mit [690,830,0.92]: nhip cham dau Bo roi giat len
    return <g transform="translate(100 40)"><g transform={`translate(${hx} ${hy}) rotate(${16 + Math.sin(f * 0.25) * 2})`}>{soi(`M0 122 q${lerp(4, 20, k)} 34 2 64 q-16 24 6 ${lerp(20, 44, k)}`, true)}{day("M0 0 Q-24 60 -4 126 M0 0 Q24 60 4 126", "#c8d0dc", 10)}</g><NetTay d={`M594 1037 Q560 830 ${hx} ${hy}`} x={hx} y={hy} mau={TIM} sc={0.92} /></g>; }
  if (a === "tay") return <g transform="translate(267 1166) rotate(200)">{day("M0 0 Q-20 -46 -3 -96 M0 0 Q20 -46 3 -96", "#c8d0dc", 9)}</g>;
  const x = a === "bo" ? 530 : 1030, y = 800; return <g transform={`rotate(${a === "bo" ? -14 : 14} ${x} ${y})`}>{day(`M${x} ${y} Q${x - 26} ${y - 70} ${x - 4} ${y - 140} M${x} ${y} Q${x + 26} ${y - 70} ${x + 4} ${y - 140}`, "#c8d0dc", 10)}{a === "" && <g transform={`rotate(${Math.sin(f * 0.3) * 8} ${x} ${y - 140})`}>{soi(`M${x} ${y - 136} q34 -44 6 -84 q-24 -34 10 -70`, true)}</g>}</g>; };
/** Nam toc nau trong tay phia xa Bo (@mit, tay:mit:-/150,268). */
const namToc: P = () => <g>{[-50, -34, -18, 0, 16, 32, 48].map((g, i) => <g key={g} transform={`rotate(${g} 940 1120)`}>{soi(`M940 1120 q${i % 2 ? 12 : -12} -44 0 -94`, false, 8)}</g>)}</g>;
/** Bo gio nam toc len soi: mot soi bac, chin soi nau (tay:bo:-/... tu ve). */
const soiToc: P = (f) => <g transform={`translate(540 1120)`}>{quang("sst", 0, -110, 200, "#fff6c0", 0.45)}{[-64, -50, -36, -22, -8, 22, 36, 50, 64].map((g, i) => <g key={g} transform={`rotate(${g})`}>{soi(`M0 0 q${i % 2 ? 18 : -18} -80 0 -170`, false, 10)}</g>)}<g transform="rotate(7)">{soi("M0 0 q20 -90 0 -220", true, 13)}<path transform={`translate(4 -236) scale(${Math.abs(Math.sin(f * 0.15))})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} /></g><NetTay d="M-150 90 Q-70 110 0 14" x={0} y={8} mau={NAU} sc={1.15} /></g>;
/** Soi bac duy nhat tren dau Mit (toa do dau). */
const tocBac: P = (f, lf) => { const k = sm(lf / 10); return <g opacity={k}>{soi("M62 -190 q34 -40 8 -84 q-18 -34 22 -62", true, 11)}<path transform={`translate(98 -346) scale(${0.4 + 0.6 * Math.abs(Math.sin(f * 0.12))})`} d="M0 -30 L7 -7 L30 0 L7 7 L0 30 L-7 7 L-30 0 L-7 -7Z" fill="#fff6b0" stroke="#e8b040" strokeWidth={4} /></g>; };
/** Cai no Mit thao ra cam trong tay (@mit). */
const noCam: P = () => <g transform="translate(650 1090)"><path d="M0 0 L-78 -54 Q-100 -4 -78 44Z M0 0 L78 -54 Q100 -4 78 44Z" fill="#ffd45e" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{ci(0, 0, 20, "#f2a93a", 6)}</g>;
/** Ghe dau thap Bo / Mit ngoi. x theo nguoi: @bo hoac @mit. */
const gheDau: P = (_f, _lf, a) => { const x = a === "mit" ? 790 : 290; return <g>{net(`M${x - 84} 1290 L${x - 96} 1362 M${x + 84} 1290 L${x + 96} 1362`, LINE, 32)}{net(`M${x - 84} 1290 L${x - 96} 1362 M${x + 84} 1290 L${x + 96} 1362`, "#d8944e", 15)}{rc(x - 130, 1262, 260, 46, "#e8a860", 16, 10)}</g>; };
/** Ly xu Mit om chay mua (@mit). */
const lyOm: P = () => <g>{[0, 1, 2].map((i) => <g key={i}>{el(650 + (i % 2) * 14 - 7, 1160 - i * 18, 38, 14, "#ffd45e", 6)}</g>)}<path d="M586 1056 H714 L700 1184 H600Z" fill="#d8f0fa" fillOpacity={0.55} stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>;
/** Moi dua doi mot cai ghe up nguoc che mua (toa do dau, mat ghe y -262): hai tay giu mep ghe. */
const doiGhe: P = (f) => <g>{rc(-168, -288, 336, 50, "#e8a860", 16, 11)}{[-1, 1].map((k) => <g key={k}>{net(`M${k * 110} -288 L${k * 132} -420`, LINE, 32)}{net(`M${k * 110} -288 L${k * 132} -420`, "#d8944e", 15)}</g>)}{[-80, 0, 80].map((x, i) => <g key={x} opacity={((f + i * 4) % 9) / 9}>{net(`M${x} -304 l-12 -26 M${x} -304 l14 -24`, "#dcecff", 7)}</g>)}</g>;

// =============================== TAP 37: TOI DAU HEM ROI
/** Tiem hot toc: guong, ke, cot den xoay, ghe da do. */
const tiemToc: Fn = (f) => ({ back: <>
  <Nen id="tth" a="#d8f0ec" b="#98ccc8" tuong="mat" />{rc(250, 330, 580, 560, "#fff", 40, 12)}{rc(284, 364, 512, 492, "#cfeaf6", 26, 8)}<path d="M340 840 L480 380 H550 L410 840Z M600 840 L720 420 H750 L640 840Z" fill="#fff" opacity={0.45} />
  <g>{rc(904, 340, 100, 360, "#fff", 20, 10)}<clipPath id="ttc"><rect x={910} y={390} width={88} height={260} /></clipPath><g clipPath="url(#ttc)">{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M900 ${330 + i * 50 + (f * 2) % 100 - 60} l110 -50 v25 l-110 50Z`} fill={i % 2 ? "#e8404a" : "#3a6ad0"} />)}</g>{rc(896, 330, 116, 56, "#c8d0dc", 16, 9)}{rc(896, 650, 116, 56, "#c8d0dc", 16, 9)}</g>
  {rc(40, 440, 170, 20, "#b8764a", 6, 7)}{[[70, "#ff9ab0"], [116, "#8ad0ff"], [160, "#ffe08a"]].map(([x, c]) => <g key={x as number}>{rc(x as number, 350, 34, 90, c as string, 10, 7)}</g>)}
  <San mau="#e8e4dc" gach />{rc(300, 760, 480, 540, "#c83a42", 70, 12)}{rc(340, 800, 400, 420, "#e05a5a", 50, 7)}{rc(210, 1090, 120, 60, "#c83a42", 26, 10)}{rc(750, 1090, 120, 60, "#c83a42", 26, 10)}{rc(500, 1290, 80, 150, "#c8d0dc", 8, 10)}{el(540, 1450, 190, 34, "#a8b0bc", 10)}
  {[[240, 1420], [330, 1480], [760, 1440], [860, 1500], [420, 1540]].map(([x, y], i) => <g key={i} transform={`rotate(${i * 50} ${x} ${y})`}>{net(`M${x} ${y} q20 -26 44 -6 M${x + 10} ${y + 18} q24 -14 44 4`, "#8a5a38", 11)}</g>)}
</>, front: null });
/** Toc xu nua dau trai, nua kia lang o (toa do dau). */
const tocDo: P = (f) => <g>{[[-206, -74, 54], [-176, -140, 62], [-116, -196, 68], [-44, -226, 66], [-150, -210, 60], [-84, -262, 62], [-14, -206, 40]].map(([x, y, r], i) => <g key={i}>{ci(x + Math.sin(f * 0.2 + i) * 3, y, r, "#7a4a2c", 9)}</g>)}{[[-190, -100, 46], [-130, -180, 60], [-60, -216, 58], [-104, -220, 54]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8a5a38" />)}{[[-170, -150], [-100, -230], [-60, -190], [-130, -190]].map(([x, y], i) => <g key={i}>{net(`M${x} ${y} q16 -20 34 0`, "#5a3018", 7)}</g>)}
  {net("M60 -166 Q130 -146 168 -92", "#fff", 14)}<path transform={`translate(150 -168) scale(${0.5 + 0.5 * Math.abs(Math.sin(f * 0.12))})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff" stroke="#e8b040" strokeWidth={4} /></g>;
/** Tay tho hot toc thò vo tu ngoai khung, cam tong do. */
const tongDo: P = (f) => { const d = Math.sin(f * 2.4) * 4; return <g transform={`translate(${d} ${Math.sin(f * 0.2) * 26})`}><NetTay d="M1120 420 Q960 440 850 560" x={846} y={566} mau="#9eaabc" sc={1.5} /><g transform="rotate(38 800 610)">{rc(764, 540, 72, 150, "#3a3448", 18, 9)}{rc(758, 690, 84, 30, "#c8d0dc", 4, 7)}{net("M766 726 V740 M784 726 V740 M802 726 V740 M820 726 V740 M836 726 V740", LINE, 6)}{ci(800, 590, 11, "#ff5a5a", 4)}</g>{day("M1130 408 Q1040 412 962 452", "#fff", 62)}{[0, 1, 2].map((i) => <ellipse key={`n${i}`} cx={826 - i * 15} cy={562 + i * 24} rx={27} ry={15} transform={`rotate(38 ${826 - i * 15} ${562 + i * 24})`} fill="#9eaabc" stroke={LINE} strokeWidth={8} />)}{[0, 1, 2].map((i) => { const k = ((f + i * 7) % 20) / 20; return <g key={i} opacity={1 - k}>{net(`M${730 - i * 20} ${700 + k * 160} q14 -16 28 0`, "#8a5a38", 9)}</g>; })}</g>; };
/** Mit nam dai tren sofa: than nam ngang va mep dem che than dung. Mit dung o [270,1000,0.9]. */
const namSofa: P = (f) => <g><path d={`M850 1200 Q960 1190 1000 ${1110 + Math.sin(f * 0.1) * 12} Q1040 1090 1036 1130 Q1010 1250 860 1256Z`} fill="#c8b4ee" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M250 1270 Q240 1150 380 1140 Q640 1090 830 1170 Q930 1216 880 1276Z" fill="#c8b4ee" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M400 1262 Q420 1180 560 1172 Q700 1170 760 1262Z" fill="#fbefff" />{rc(30, 1240, 1020, 130, "#e87a8a", 40, 11)}{rc(56, 1236, 480, 76, "#f49aa8", 30, 8)}{rc(544, 1236, 480, 76, "#f49aa8", 30, 8)}</g>;
/** Goi ke dau (ve sau lung). */
const goiKeSofa: P = () => goi1(200, 1130, -30, "#ffd45e");
/** Vat khan choang bay sau lung khi chay (@bo). */
const khanBay: P = (f) => <g><path d={`M200 1060 Q60 ${1090 + Math.sin(f * 0.6) * 30} -20 ${1010 + Math.sin(f * 0.6 + 1) * 40} L-30 ${1190 + Math.sin(f * 0.6 + 2) * 40} Q90 1240 210 1230Z`} fill="#fff" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d={`M130 ${1090 + Math.sin(f * 0.6) * 14} L120 1220`} stroke="#8ad0e8" strokeWidth={18} /></g>;
/** Sofa nha minh, phia sau la bep trong tron, noi up nguoc. */
const bepLanh: Fn = (f) => ({ back: <>
  <Nen id="bln" a="#e8f0f0" b="#b0ccd0" tuong="nang" />{rc(40, 330, 460, 170, "#a8c4c8", 10, 9)}{net("M270 330 V500", LINE, 7)}{rc(40, 640, 560, 260, "#d8e4e4", 6, 9)}{rc(20, 610, 600, 40, "#fff", 8, 9)}{[150, 330].map((x) => <g key={x}><path d={`M${x - 66} 608 L${x - 54} 530 H${x + 54} L${x + 66} 608Z`} fill="#98a4b4" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{rc(x - 16, 512, 32, 20, "#5a6478", 6, 6)}</g>)}
  <CuaSo f={f} x={690} y={320} w={270} h={240} troi="chieu" rem="#e8a04a" />
  <San mau="#c8a890" /><Tham mau="#e8a04a" nhat="#fce0b0" /><Sofa mau="#e87a8a" dem="#f49aa8" />
</>, front: null });
/** Dua leo dan mat (toa do dau). so lat con lai: 5 | 4 */
const duaLeo: P = (_f, _lf, a) => <g>{[[160, 62], [-84, -118], [86, -118], [0, -152], [-160, 62]].slice(0, +(a || 5)).map(([x, y], i) => <g key={i}>{ci(x, y, 44, "#6ab84a", 7)}{ci(x, y, 33, "#d8f4b0", 0)}{[0, 1, 2, 3, 4].map((n) => <g key={n} transform={`rotate(${n * 72 + i * 20} ${x} ${y})`}><ellipse cx={x} cy={y - 17} rx={4} ry={8} fill="#a8d070" /></g>)}</g>)}</g>;
const latDua = (x: number, y: number, r = 0) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{el(0, 0, 50, 22, "#6ab84a", 7)}{el(0, -4, 38, 14, "#d8f4b0", 0)}</g>;
/** Lat dua leo rot tu tran Mit xuong quay. */
const duaRoi: P = (_f, lf, a) => { const k = a === "!" ? Math.min(1, lf / 12) : 1; return latDua(lerp(655, 650, k), lerp(940, 1216, k * k), (1 - k) * 200); };
/** Pho chieu Bo chay bo (troi sang TRAI: Bo chay sang phai). */
const phoChay: Fn = (f) => pho("pcy", f, 4000 - f * 24, "HẺM 37", true);
/** Quan com tam via he: bang hieu, bep nuong khoi, quay inox. */
const quanCom: Fn = (f) => ({ back: <>
  <Nen id="qcm" a="#ffd8a0" b="#f0a070" />{[[-20, 480], [250, 420], [800, 450]].map(([x, y], i) => <g key={i} opacity={0.75}>{rc(x, y, 280, 780, ["#e8b890", "#d8a8a0", "#e0b0b0"][i], 4, 6)}</g>)}
  {rc(110, 560, 860, 660, "#fff0d0", 6, 10)}{rc(170, 660, 740, 330, "#8a5a44", 10, 8)}{[260, 400, 680, 820].map((x, i) => <g key={x}>{net(`M${x} 664 V720`, LINE, 7)}<path d={`M${x - 40} 722 Q${x} 700 ${x + 40} 722 Q${x + 50} 800 ${x} 830 Q${x - 50} 800 ${x - 40} 722Z`} fill={i % 2 ? "#c8583a" : "#d8704a"} stroke={LINE} strokeWidth={8} /></g>)}
  {rc(420, 1040, 240, 170, "#5a5468", 10, 9)}{net("M440 1040 H640 M440 1062 H640", "#ff8a3a", 9)}<Khoi f={f} x={540} y={1010} /><Khoi f={f + 20} x={500} y={960} />
  {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${60 + i * 120} 510 h120 v80 q-60 46 -120 0Z`} fill={i % 2 ? "#fff4e4" : "#3a9a6a"} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}{rc(170, 330, 740, 180, "#3a9a6a", 24, 11)}{tx(540, 454, 112, "CƠM TẤM", "#fff3b0", "#12402a")}<San mau="#c8a898" gach />
</>, front: <MatBan mau="#a8b4c0" vien="#e8f0f4" /> });
/** Ban nhua via he truoc quan, chieu ta. */
const banQuan: Fn = (f) => ({ back: <>
  <Nen id="bqn" a="#ff9a7a" b="#ffd8a0" />{ci(540, 560, 130, "#fff0a0", 0)}{quang("bqns", 540, 560, 400, "#fff0a0", 0.7)}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{rc(-40 + i * 200, 620 + (i % 3) * 70, 180, 600, ["#c87a80", "#b86a7a", "#d08a80"][i % 3], 4, 6)}{[0, 1, 2, 3].map((k) => <rect key={k} x={-10 + i * 200 + (k % 2) * 72} y={670 + (i % 3) * 70 + Math.floor(k / 2) * 100} width={42} height={54} rx={5} fill="#ffe08a" />)}</g>)}
  {net("M-10 400 Q270 520 540 420 T1090 400", LINE, 6)}{[90, 250, 410, 670, 830, 990].map((x, i) => <g key={x}>{quang(`bq${i}`, x, 480, 60, "#fff0a0", 0.6)}{ci(x, 470 + (i % 2) * 8, 20, "#fff3a0", 6)}</g>)}<San mau="#b89088" gach />{[150, 930].map((x) => <g key={x}>{rc(x - 80, 1270, 160, 40, "#e8505a", 12, 9)}{net(`M${x - 60} 1310 L${x - 74} 1440 M${x + 60} 1310 L${x + 74} 1440`, LINE, 24)}</g>)}
</>, front: <MatBan mau="#e86a5a" vien="#ffb0a0" /> });
/** Hai hop com. dong = nap dong tren quay; mo = mo ra an. */
const hopCom: P = (_f, _lf, a) => <g>{[300, 780].map((x) => a === "dong" ? <g key={x}>{rc(x - 120, 1190, 240, 90, "#fff", 14, 10)}<path d={`M${x - 130} 1196 L${x - 104} 1150 H${x + 104} L${x + 130} 1196Z`} fill="#f4f4f8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{rc(x - 24, 1186, 48, 26, "#ffd45e", 6, 6)}{heart(x, 1246, 18, "#ff8aa8")}</g>
  : <g key={x}><path d={`M${x - 150} 1230 H${x + 150} L${x + 124} 1322 H${x - 124}Z`} fill="#fff" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{el(x, 1230, 150, 36, "#fff", 9)}{el(x - 40, 1222, 76, 22, "#fffbe8", 5)}<path d={`M${x + 6} 1208 q60 -34 112 6 q-10 34 -60 32 q-50 -4 -52 -38Z`} fill="#b8623a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2].map((i) => <ellipse key={i} cx={x - 90 + i * 24} cy={1238} rx={13} ry={7} fill="#6ab850" stroke={LINE} strokeWidth={4} />)}</g>)}</g>;
/** Hop com om tren tay luc chay (@bo / @mit): bo | mit */
const hopTay: P = (_f, _lf, a) => { const x = a === "mit" ? 790 : 290; return <g>{rc(x - 110, 1120, 220, 90, "#fff", 14, 10)}<path d={`M${x - 120} 1126 L${x - 96} 1082 H${x + 96} L${x + 120} 1126Z`} fill="#f4f4f8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{rc(x - 24, 1114, 48, 26, "#ffd45e", 6, 6)}{heart(x, 1174, 18, "#ff8aa8")}</g>; };
/** Hai cai muong gap qua cho nhau: Bo dua trung, Mit dua bi (tay:bo:-/190,190 va tay:mit:-190,190/-). */
const gapQua: P = (_f, lf) => { const k = sm(lf / 22); return <g>{day(`M${lerp(440, 500, k)} 1060 L${lerp(520, 640, k)} 1010`, "#c8d0dc", 12)}<g transform={`translate(${lerp(540, 664, k)} 1000)`}>{el(0, 0, 50, 22, "#f0c890", 7)}{net("M-28 -4 q12 -12 24 0 t24 0 M-20 6 q12 -10 24 0", "#a8683e", 6)}</g>{day(`M${lerp(640, 580, k)} 1120 L${lerp(560, 440, k)} 1090`, "#c8d0dc", 12)}<g transform={`translate(${lerp(540, 416, k)} 1080)`}>{el(0, 0, 58, 24, "#fff", 7)}{ci(4, -8, 18, "#ffb03a", 5)}</g></g>; };
/** Man hinh chi Hai goi. */
const manChiHai: Fn = (f) => ({ back: <>
  <Nen id="mch" a="#ffb0a0" b="#e86a5a" />{quang("mchq", 540, 820, 640, "#fff", 0.5)}<g transform={`translate(${Math.sin(f * 2.2) * 8} 0) rotate(${Math.sin(f * 1.9) * 2} 540 900)`}>{rc(190, 330, 700, 1100, "#3a3448", 64, 14)}{rc(226, 370, 628, 1020, "#5a4a9a", 40, 7)}{ci(540, 570, 118, "#ffe08a", 10)}{tx(540, 602, 96, "HAI", "#a8503a", "#fff6d0")}{tx(540, 790, 104, "CHỊ HAI", "#fff", "#2a1a4a")}{rc(256, 860, 568, 220, "#fff", 40, 8)}{tx(540, 950, 76, "CẢ NHÀ", "#e8405f", "#fff")}{tx(540, 1040, 70, "CHỜ CƠM NÈ!", "#e8405f", "#fff")}{ci(390, 1250, 68, "#e8405f", 9)}{ci(690, 1250, 68, "#4ac06a", 9)}{day("M352 1262 Q390 1226 428 1262", "#fff", 15)}{day("M666 1228 Q660 1280 716 1278", "#fff", 15)}</g>
</>, front: null });

export const SETS7: Record<string, Fn> = { dauHem, oKhoa, nhaSang: matTien("nsg", false, "mo"), duongBien, nhaTrua: matTien("ntr", true, "mo"), nhaMo: matTien("nmo", true, "mo", true), gocTuAo, tinDat, ghiChuBo, banTinh, hienCau, sofaToi, meVui: manMe("mv", "happy", "up", "cuoi"), meLo: manMe("ml", "open", "worry", "lo"), meVa: manMe("mva", "happy", "up", "hoang", false, true), manToi, comToiQua, hienTre: hienTre(false), hienMua: hienTre(true), phongTru, guongDem, giuongKhuya, tiemToc, bepLanh, phoChay, quanCom, banQuan, manChiHai };
export const PROPS7: Record<string, P> = { hanhLy, goiKet, xeCho, doCho, vitCho, dayCho, xeTruoc, phaoVit, chaiKem, kemTrang, dayRang, xeDau, xeXa, macGia, guongLung, canCauSau, hopAo, lapLanh, dt, dtTai, mayTinh, toTien, canCau, tuongGoi, goiRai, goiRoi, dtBan, tayOm, matSung, chanKhuya, xuTay, lyXu, nhip, namToc, soiToc, tocBac, noCam, gheDau, lyOm, doiGhe, tocDo, tongDo, namSofa, goiKeSofa, khanBay, duaLeo, duaRoi, hopCom, hopTay, gapQua };
export const SAU33 = ["hanhLy", "doCho", "xeDau", "goiRai", "goiKet", "gheDau", "khanBay", "guongLung", "canCauSau", "goiKeSofa"];
export const DAU33 = ["kemTrang", "dtTai", "goiRoi", "matSung", "tocBac", "tocDo", "duaLeo", "doiGhe"];
