import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Bang, Ke, DenTha, Cay, Sofa, MatBan, net, rc, ci, el, tx, LINE } from "./Kit";

/** Boi canh them cho tap 24-28 de moi tap di qua nhieu noi. Nguoi dung tren san: san bat dau o y=1190, chan o ~1290. */
type Fn = (f: number) => SetOut;
const DAM = "#4a1e30";
/** San van go (hoac gach) co bong o chan tuong. */
export const San: React.FC<{ mau: string; y?: number; gach?: boolean }> = ({ mau, y = 1190, gach }) => <g>
  {rc(-10, y, 1100, 1920 - y, mau, 0, 7)}
  <g stroke={DAM} strokeWidth={5} opacity={0.2}>{gach
    ? <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${y + 60 + i * i * 34 + i * 50} H1080`} />)}{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 170} ${y} L${540 + i * 330} 1920`} />)}</>
    : [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${y + 110 + i * 110} H1080 M${160 + (i % 2) * 380} ${y + i * 110} v110 M${720 + (i % 2) * 230} ${y + i * 110} v110`} />)}</g>
  <rect y={y + 4} width={1080} height={46} fill={DAM} opacity={0.14} />
</g>;
export const Tham: React.FC<{ mau: string; nhat: string }> = ({ mau, nhat }) => <g>{el(540, 1420, 500, 130, mau, 8)}{el(540, 1420, 430, 104, nhat, 0)}{el(540, 1420, 330, 76, mau, 0)}</g>;
export const sao = (f: number, n: number, h: number) => <g>{Array.from({ length: n }).map((_, i) => <g key={i} opacity={0.4 + 0.5 * Math.abs(Math.sin(f * 0.06 + i * 1.7))}>{ci((Math.abs(Math.sin(i * 12.99 + 1)) * 43758) % 1080, 30 + (Math.abs(Math.sin(i * 78.23 + 2)) * 23421) % h, i % 5 ? 4 : 7, "#fff", 0)}</g>)}</g>;
export const quang = (id: string, x: number, y: number, r: number, c: string, o = 0.55) => <><defs><radialGradient id={id}><stop offset="0.1" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
const long = (f: number, x: number, y: number, k = 1, mau = "#e8404a") => <g transform={`translate(${x} ${y}) rotate(${Math.sin(f * 0.05 + x) * 4}) scale(${k})`}>{net("M0 -300 V-70", LINE, 7)}{el(0, 0, 80, 74, mau, 9)}{net("M-34 -64 Q-52 0 -34 64 M34 -64 Q52 0 34 64", LINE, 5)}{rc(-34, -84, 68, 22, "#ffd45e", 8, 6)}{rc(-34, 62, 68, 22, "#ffd45e", 8, 6)}{net("M0 86 V140", "#ffd45e", 14)}</g>;
const boHoa = (x: number, y: number, hoa: string, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {[-32, -12, 12, 32].map((a) => <g key={a} transform={`rotate(${a} 0 -40)`}>{net("M0 -40 V-170", "#5a9a4a", 10)}{[0, 1, 2, 3, 4].map((n) => <g key={n}>{ci(Math.cos(n * 1.257) * 20, -186 + Math.sin(n * 1.257) * 20, 17, hoa, 5)}</g>)}{ci(0, -186, 11, "#ff9a3a", 4)}</g>)}
  <path d="M-56 -56 H56 L40 40 H-40Z" fill="#d8704a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
</g>;

// ---------------- tap 24
/** Hem dem co thung rac ben PHAI: Bo chay ra do rac. */
const hemDem: Fn = (f) => ({
  back: <>
    <Nen id="hem" a="#1b1a48" b="#5a4a80" />{sao(f, 14, 360)}
    {rc(-20, 300, 400, 900, "#6a5290", 0, 8)}{rc(740, 220, 380, 980, "#5c4886", 0, 8)}{rc(380, 560, 360, 640, "#3c3270", 0, 6)}
    {[[60, 400], [220, 400], [60, 600], [800, 330], [950, 330], [950, 540]].map(([x, y], i) => <g key={i}>{rc(x, y, 90, 110, i % 3 ? "#ffd86a" : "#2a2458", 8, 7)}{net(`M${x + 45} ${y} V${y + 110}`, LINE, 6)}</g>)}
    {net("M-10 480 Q540 620 1090 420", "#2a2050", 7)}{[[420, 562], [520, 566], [620, 558]].map(([x, y], i) => <path key={i} transform={`rotate(${Math.sin(f * 0.08 + i) * 5} ${x} ${y})`} d={`M${x - 34} ${y} h68 v84 h-68Z`} fill={["#ff9ac0", "#8ad0ff", "#ffe08a"][i]} stroke={LINE} strokeWidth={6} />)}
    <San mau="#7a6a98" gach />
    <path d="M560 640 L300 1300 H900 L640 640Z" fill="#fff0a8" opacity={0.2} />{net("M600 1200 V640 Q600 590 540 590", LINE, 26)}{net("M600 1200 V640 Q600 590 540 590", "#8a8ab0", 12)}{ci(540, 610, 28, "#fff3b0", 7)}
    {rc(760, 1010, 240, 270, "#4aa07a", 20, 10)}{net("M810 1070 V1230 M880 1070 V1230 M950 1070 V1230", "#2f7a58", 14)}
    {rc(740, 980, 280, 46, "#5cb88e", 16, 9)}
  </>, front: null,
});
/** San thuong dem: day phoi do, bon nuoc, nha thap tang: Bo cong Mit mot vong. */
const sanThuong: Fn = (f) => ({
  back: <>
    <Nen id="sth" a="#231f60" b="#f08a90" />{sao(f, 22, 520)}{quang("sthT", 200, 330, 260, "#fff0b8")}{ci(200, 330, 62, "#fff6cf", 0)}{ci(222, 350, 15, "#f0dfa0", 0)}
    {[[0, 860, 150], [180, 790, 130], [420, 830, 170], [640, 760, 130], [900, 800, 190]].map(([x, y, w], i) => <g key={i}>{rc(x, y, w, 500, "#4a3f88", 4, 6)}{[0, 1, 2, 3].map((k) => <g key={k}>{rc(x + 22 + (k % 2) * 58, y + 34 + Math.floor(k / 2) * 80, 32, 42, (k + i) % 3 ? "#ffd86a" : "#2a2460", 4, 4)}</g>)}</g>)}
    {net("M860 770 V1100 M1010 770 V1100 M860 940 L1010 1040", LINE, 16)}{rc(820, 560, 230, 230, "#8ac0e0", 30, 9)}{net("M826 630 H1044 M826 710 H1044", "#5a90b8", 10)}<path d="M810 570 Q935 470 1060 570Z" fill="#a8d8f0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    {rc(-20, 1060, 1120, 150, "#c890a8", 0, 9)}{rc(-20, 1036, 1120, 36, "#e8b8c4", 10, 8)}
    <San mau="#a87890" gach />
    {net("M40 1240 V560 M20 580 H90", LINE, 18)}{net("M50 590 Q300 660 820 600", "#fff", 6)}
    {[[130, "#ffe08a"], [250, "#8ad0ff"]].map(([x, c], i) => <path key={i} transform={`rotate(${Math.sin(f * 0.07 + i) * 5} ${x} 620)`} d={`M${x} 616 h84 v120 h-84Z`} fill={c as string} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />)}
  </>, front: null,
});

/** Bich rac da nam trong thung cua hemDem. */
export const racThung = (_f: number, lf: number) => { const k = Math.min(1, lf / 7); return <g><g transform={`translate(${(1 - k) * -170} ${-Math.sin(k * Math.PI) * 150})`}><path d="M800 1000 Q790 900 860 900 Q880 860 910 900 Q976 910 960 1000Z" fill="#3a3a48" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>{rc(740, 980, 280, 46, "#5cb88e", 16, 9)}</g>; };

// ---------------- tap 25
const xeMay = (x: number, y: number, mau: string) => <g transform={`translate(${x} ${y})`}>{ci(-62, 0, 30, "#4a4458", 7)}{ci(66, 0, 30, "#4a4458", 7)}<path d="M-92 -22 Q-60 -62 -6 -40 L30 -40 L52 -92 H76 L74 -20 Q20 -4 -20 -14Z" fill={mau} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{rc(-70, -74, 76, 22, "#4a4458", 10, 6)}{net("M48 -96 L30 -106", LINE, 9)}</g>;
/** Cung quan ca phe, nhin ra cua kinh va duong pho co xe chay. */
const cuaKinh: Fn = (f) => ({
  back: <>
    <Nen id="ckn" a="#f0d0ac" b="#d8a070" tuong="mat" />{rc(50, 270, 980, 860, "#a4dcf2", 24, 12)}<clipPath id="ckc"><rect x={56} y={276} width={968} height={848} rx={20} /></clipPath>
    <g clipPath="url(#ckc)">{el(250, 350, 90, 28, "#fff", 0)}{el(300, 330, 54, 28, "#fff", 0)}
      {[[40, 440, 240, "#ffc8a0"], [270, 380, 210, "#b8e0a8"], [470, 450, 230, "#ffb8c8"], [690, 390, 200, "#d0c0f0"], [880, 440, 200, "#ffe0a0"]].map(([x, y, w, c], i) => <g key={i}>{rc(x as number, y as number, w as number, 500, c as string, 0, 6)}{[0, 1].map((k) => <g key={k}>{rc((x as number) + 34 + k * 90, (y as number) + 50, 56, 66, "#fff6d8", 6, 5)}</g>)}<path d={`M${(x as number) + 10} ${(y as number) + 160} h${(w as number) - 20} l14 44 h${-(w as number) - 8}Z`} fill={i % 2 ? "#5ab0d8" : "#f07a6a"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /></g>)}
      <rect y={860} width={1080} height={300} fill="#a8a4b8" />{net("M40 980 h90 M230 980 h90 M420 980 h90 M610 980 h90 M800 980 h90", "#fff", 12)}{xeMay(((f * 5) % 1500) - 200, 920, "#f07a6a")}{xeMay(1280 - ((f * 4 + 500) % 1500), 1040, "#5ab0d8")}</g>
    {net("M540 270 V1130 M50 640 H1030", LINE, 12)}<path d="M120 1100 L330 300 H420 L210 1100Z M620 1100 L820 300 H860 L660 1100Z" fill="#fff" opacity={0.16} />
    {[[180, 1], [900, 2]].map(([x, s]) => <g key={x}>{net(`M${x} 0 V210`, LINE, 7)}{[-50, -18, 18, 50].map((a, i) => <path key={a} transform={`rotate(${a + Math.sin(f * 0.05 + i + s) * 3} ${x} 230)`} d={`M${x} 236 q-26 70 0 130 q26 -60 0 -130Z`} fill={i % 2 ? "#6ab85a" : "#8ad07a"} stroke={LINE} strokeWidth={6} />)}<path d={`M${x - 58} 200 H${x + 58} L${x + 40} 258 H${x - 40}Z`} fill="#d8704a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>)}
  </>, front: <MatBan mau="#8a5a3a" vien="#b8804e" />,
});
/** Quay tinh tien cua quan ca phe. */
const quayCaPhe: Fn = (f) => ({
  back: <>
    <Nen id="qcq" a="#d8ece0" b="#a8ccb8" tuong="mat" /><Bang x={330} y={290} w={420} h={130} chu="TÍNH TIỀN" nen="#c8503a" co={62} />
    <Ke x={40} y={470} w={260} n={3} seed={2} /><Ke x={790} y={470} w={260} n={3} seed={4} /><DenTha x={170} mau="#ffd45e" /><DenTha x={910} mau="#ffd45e" />
    {rc(400, 560, 280, 330, "#c8d0dc", 26, 10)}{rc(430, 590, 220, 80, "#4a5068", 12, 7)}{ci(480, 720, 26, "#ff6a5a", 7)}{ci(600, 720, 26, "#8ae07a", 7)}{net("M540 760 v50", LINE, 22)}{[0, 1].map((i) => <path key={i} d={`M${520 + i * 40} ${552 - ((f * 1.2 + i * 20) % 44)} q-12 -16 0 -32 q12 -16 0 -32`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
  </>, front: <MatBan mau="#c87a4a" vien="#ffd8a0" />,
});

// ---------------- tap 26
/** Cung cay cau, nhin nguoc vo bo: nha tranh, bui tre. */
const boTre: Fn = (f) => ({
  back: <>
    <Nen id="btr" a="#a4e2f4" b="#fff4d0" />{el(760, 340, 110, 32, "#fff", 0)}{el(810, 314, 60, 38, "#fff", 0)}
    <path d="M-10 700 Q260 520 560 640 Q820 520 1090 660 V900 H-10Z" fill="#b0e0a4" />
    {rc(330, 640, 420, 240, "#e8c088", 6, 9)}{rc(480, 700, 110, 180, "#9a6a44", 8, 8)}{rc(630, 700, 84, 80, "#6a5060", 6, 7)}<path d="M270 660 L390 470 H690 L810 660Z" fill="#d8a850" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />{net("M360 640 L430 490 M460 640 L490 490 M560 640 L560 490 M650 640 L630 490", "#a87a30", 7)}
    <rect y={870} width={1080} height={400} fill="#7cc46c" /><rect y={866} width={1080} height={12} fill={LINE} opacity={0.6} /><path d="M470 880 L380 1250 H740 L600 880Z" fill="#e8cc98" />
    {[40, 110, 190, 900, 980, 1050].map((x, i) => <g key={x} transform={`rotate(${(i < 3 ? -3 : 3) + Math.sin(f * 0.03 + i) * 1.6} ${x} 1240)`}>{net(`M${x} 1240 V${250 + (i % 3) * 60}`, LINE, 32)}{net(`M${x} 1240 V${250 + (i % 3) * 60}`, i % 2 ? "#6ab050" : "#8ac860", 18)}{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x} ${360 + k * 150 + (i % 3) * 30} q${k % 2 ? 60 : -60} -40 ${k % 2 ? 110 : -110} 8 q${k % 2 ? -60 : 60} 14 ${k % 2 ? -110 : 110} -8Z`} fill="#7cc058" stroke={LINE} strokeWidth={5} />)}</g>)}
  </>,
  front: <>{rc(-20, 1240, 1120, 700, "#b8804e", 0, 9)}{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect y={1244 + i * 130} width={1080} height={9} fill="#ffe2b8" opacity={0.5} />{net(`M0 ${1370 + i * 130} H1080`, "#7a4a2a", 7)}{ci(50, 1306 + i * 130, 9, "#7a4a2a", 0)}{ci(1030, 1306 + i * 130, 9, "#7a4a2a", 0)}</g>)}</>,
});

// ---------------- tap 27
/** Sap quan ao cho Tet. */
const choTet: Fn = (f) => ({
  back: <>
    <Nen id="cht" a="#8fdcf6" b="#ffe8c0" />
    {[[0, 520], [300, 470], [780, 500]].map(([x, y], i) => <g key={i}>{rc(x, y, 280, 700, ["#ffd8b0", "#f0c8d8", "#c8e4c0"][i], 0, 6)}</g>)}
    {rc(50, 560, 26, 640, "#9a6a44", 6, 7)}{rc(1004, 560, 26, 640, "#9a6a44", 6, 7)}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * 180} 400 h180 l0 150 q-90 70 -180 0Z`} fill={i % 2 ? "#fff" : "#f0605a"} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}{rc(-10, 376, 1100, 40, "#d8404a", 0, 8)}
    <Bang x={300} y={250} w={480} h={130} chu="CHỢ TẾT" nen="#ffd45e" mau="#c8303a" co={84} />{long(f, 130, 300, 0.8)}{long(f, 950, 300, 0.8)}
    {net("M80 660 H1000", LINE, 12)}{[[150, "#ff8ac8"], [860, "#6ad0ff"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 760) rotate(${Math.sin(f * 0.05 + i) * 3})`}>{net("M0 -96 V-60", LINE, 7)}<path d="M-60 -50 L-24 -66 Q0 -44 24 -66 L60 -50 L104 0 L72 30 L54 14 V130 H-54 V14 L-72 30 L-104 0Z" fill={c as string} stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>)}
    <San mau="#d8b890" gach />{boHoa(110, 1290, "#ffd21a", 1.1)}{boHoa(980, 1290, "#ff9ac0", 1.1)}
  </>, front: null,
});
const banh = (x: number, y: number, m1: string, m2: string) => <g>{rc(x - 80, y - 90, 160, 90, m1, 16, 8)}{net(`M${x - 72} ${y - 72} q18 26 36 0 t36 0 t36 0 t36 0`, m2, 16)}{ci(x, y - 104, 20, "#ff4a5a", 6)}</g>;
/** Tiem banh kem: tu kinh ben PHAI. */
const tiemBanh: Fn = (f) => ({
  back: <>
    <Nen id="tbh" a="#ffe4ec" b="#f8b8c8" tuong="mat" /><Bang x={250} y={270} w={580} h={140} chu="TIỆM BÁNH" nen="#a8506a" co={86} /><DenTha x={150} mau="#fff0b0" /><DenTha x={930} mau="#fff0b0" />
    <Ke x={60} y={620} w={300} n={3} seed={3} /><San mau="#f0d0c0" gach />
    {rc(560, 560, 480, 700, "#fff6ee", 26, 11)}{rc(590, 590, 420, 400, "#d8f0fa", 14, 8)}{rc(590, 780, 420, 18, "#b8864e", 4, 6)}{banh(700, 780, "#ffd8e4", "#ff6a9a")}{banh(900, 780, "#fff0c0", "#ffb03a")}{banh(700, 986, "#d8c0f0", "#8a6ac8")}{banh(900, 986, "#c8ecd0", "#5ab08a")}
    <path d="M610 980 L760 600 H820 L670 980Z" fill="#fff" opacity={0.35} />{rc(590, 1030, 420, 190, "#ffb0c8", 14, 8)}{tx(800, 1146, 62, "BÁNH KEM", "#fff", "#a8305a")}
    {[[470, 480], [510, 560]].map(([x, y], i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f * 0.15 + i * 2)}>{net(`M${x - 16} ${y} h32 M${x} ${y - 16} v32`, "#fff", 8)}</g>)}
  </>, front: null,
});

// ---------------- tap 28: Mit giau ly khap nha
const gocSofa: Fn = (f) => ({
  back: <>
    <Nen id="gsf" a="#dcefe4" b="#a8d4c4" tuong="nang" /><KhungAnh x={90} y={330} w={210} h={170} mau="#ffe0b0" /><KhungAnh x={340} y={290} w={160} h={210} mau="#ffd0dc" />
    <CuaSo f={f} x={680} y={320} w={290} h={270} troi="ngay" rem="#f0a04a" /><San mau="#d0a07c" /><Tham mau="#4a9a90" nhat="#b8e4d8" />
    <Sofa mau="#e08a5a" dem="#f0a878" /><Cay f={f} x={1010} y={1240} />
  </>, front: null,
});
const thung = (x: number, y: number, w: number, h: number, chu = "") => <g>{rc(x, y, w, h, "#d8a868", 8, 8)}{rc(x + w / 2 - 14, y, 28, h * 0.42, "#f0d8a0", 0, 5)}{chu && tx(x + w / 2, y + h * 0.8, 38, chu, "#7a4a2a", "#f8e4c0")}</g>;
const nhaKho: Fn = (f) => { const k = Math.sin(f * 0.04) * 5; return {
  back: <>
    <Nen id="nkh" a="#b8a8c8" b="#8a7898" tuong="mat" /><San mau="#9a7a70" />
    {[430, 700, 970].map((y) => <g key={y}>{rc(30, y, 420, 24, "#9a6a44", 4, 7)}{rc(640, y, 420, 24, "#9a6a44", 4, 7)}</g>)}{net("M40 330 V1200 M440 330 V1200 M650 330 V1200 M1050 330 V1200", LINE, 16)}
    {thung(66, 320, 150, 108, "TẾT")}{thung(240, 340, 180, 88)}{thung(80, 580, 190, 118, "SÁCH")}{thung(300, 610, 120, 88)}{thung(670, 330, 160, 98)}{thung(850, 310, 180, 118, "ĐỒ CŨ")}{thung(690, 610, 130, 88)}{thung(850, 580, 180, 118)}{thung(70, 850, 200, 118)}{thung(850, 850, 190, 118)}
    <g transform={`rotate(${k} 545 0)`}><path d="M500 300 L300 1200 H790 L590 300Z" fill="#fff0a8" opacity={0.26} />{net("M545 0 V230", LINE, 8)}{rc(520, 220, 50, 34, "#6a5a70", 6, 7)}{ci(545, 284, 38, "#fff3a0", 7)}</g>
    <path d="M1080 250 L960 250 M1080 250 L990 330 M1080 250 V360 M1010 250 Q1016 286 1046 286 Q1050 316 1080 316" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
  </>, front: null }; };
/** Bep ngay Tet: tu lanh dong ben TRAI trung cho voi dao cu tuLanh. */
const bepTet: Fn = (f) => ({
  back: <>
    <Nen id="btt" a="#fff2d4" b="#f8d8a0" />{Array.from({ length: 5 }).map((_, r) => <g key={r}>{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 124 + (r % 2) * 62 - 62} y={640 + r * 92} width={118} height={86} rx={8} fill={(i + r) % 4 ? "#fff" : "#ffd8c0"} opacity={0.6} />)}</g>)}
    <CuaSo f={f} x={400} y={320} w={270} h={250} troi="ngay" rem="#f0605a" /><Ke x={740} y={420} w={300} n={4} seed={1} />
    {net("M740 500 H1040", LINE, 12)}{[790, 890, 990].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f * 0.05 + i) * 3} ${x} 500)`}>{net(`M${x} 500 V570`, LINE, 10)}{i === 1 ? rc(x - 38, 570, 76, 56, "#f07a5a", 14, 8) : ci(x, 606, 38, i ? "#8aa0b8" : "#d8a050", 8)}</g>)}
    <San mau="#e0b080" gach />
    {rc(400, 960, 700, 290, "#6ab0a0", 10, 9)}{rc(380, 930, 740, 40, "#fff4e0", 10, 8)}{rc(440, 1000, 260, 220, "#84c8b8", 12, 7)}{rc(740, 1000, 260, 220, "#84c8b8", 12, 7)}{ci(670, 1110, 14, "#ffd45e", 5)}{ci(770, 1110, 14, "#ffd45e", 5)}
    {rc(30, 640, 330, 700, "#c8dcea", 30, 10)}{net("M34 880 H356", LINE, 8)}{rc(296, 730, 26, 110, "#8aa0b8", 12, 6)}{rc(296, 930, 26, 170, "#8aa0b8", 12, 6)}{long(f, 80, 330, 0.75)}
  </>, front: null,
});
/** Hien nha ngay Tet luc chieu xuong. */
const hienTet: Fn = (f) => ({
  back: <>
    <Nen id="htt" a="#ff9a7a" b="#ffe8b0" />{quang("httM", 540, 560, 380, "#fff0a0", 0.8)}{ci(540, 560, 84, "#fff0a0", 0)}
    {[[180, 400], [880, 450]].map(([x, y], i) => <g key={i} opacity={0.7} transform={`translate(${Math.sin(f * 0.015 + i) * 24} 0)`}>{el(x, y, 120, 24, "#ffd8c8", 0)}{el(x + 40, y - 18, 64, 24, "#ffd8c8", 0)}</g>)}
    <path d="M-10 760 Q200 620 420 720 Q660 600 1090 740 V1250 H-10Z" fill="#c8a07a" /><path d="M-10 860 Q300 760 600 850 Q860 780 1090 850 V1250 H-10Z" fill="#8ab868" stroke={LINE} strokeWidth={6} />
    {[300, 700].map((x, i) => <g key={x}>{rc(x, 760 + i * 20, 110, 90, "#fff0d8", 4, 6)}<path d={`M${x - 20} ${766 + i * 20} l75 -66 l75 66Z`} fill="#d8604a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>)}
    {rc(-20, 180, 1120, 60, "#b8703a", 0, 9)}{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 112 - 10} 60 h112 v130 q-56 44 -112 0Z`} fill={i % 2 ? "#d8604a" : "#e8785a"} stroke={LINE} strokeWidth={7} />)}{rc(20, 230, 44, 1020, "#b8703a", 6, 8)}{rc(1016, 230, 44, 1020, "#b8703a", 6, 8)}
    {long(f, 210, 400, 0.85)}{long(f, 870, 400, 0.85)}{boHoa(110, 1210, "#ffd21a", 1.3)}{boHoa(980, 1210, "#ff8ab0", 1.3)}
  </>, front: <MatBan mau="#a8623e" vien="#e8a868" />,
});

export const SETS5: Record<string, Fn> = { hemDem, sanThuong, cuaKinh, quayCaPhe, boTre, choTet, tiemBanh, gocSofa, nhaKho, bepTet, hienTet };
