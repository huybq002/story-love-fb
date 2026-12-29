import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Bang, Ke, DenTha, Cay, MatBan, Ly, net, rc, ci, el, tx, LINE } from "./Kit";
import { SETS7, PROPS7, SAU33 } from "./BoiCanh33";
import { SETS8, PROPS8, SAU38 } from "./BoiCanh38";
import { SETS9, PROPS9, SAU43 } from "./BoiCanh43";
import { SETS10, PROPS10, SAU48 } from "./BoiCanh48";
import { SETS6, PROPS6, SAU29 } from "./BoiCanh29";
import { SETS5 } from "./BoiCanhThem";
import { SETS4, SAU4, PROPS4 } from "./BoiCanhTet";

/** NOI THEM BOI CANH VA DAO CU MOI (cho tap 22 tro di). Moi boi canh: back = sau nhan vat, front = truoc nhan vat.
 *  Them xong: ghi mo ta vao tools/thu_vien.json, neu khong lenh kiem se bao loi. */
type Fn = (f: number) => SetOut;

const quanCaPhe: Fn = (f) => ({
  back: <>
    <Nen tuong="mat" id="qcp" a="#f4dcc0" b="#d9a878" />
    <Bang x={70} y={300} w={430} h={250} chu="CÀ PHÊ AO" co={64} />{tx(285, 515, 38, "sữa đá 20K", "#ffe36a", "#2a1a14")}
    <Ke x={580} y={400} w={440} seed={1} /><Ke x={580} y={580} w={440} seed={3} /><DenTha x={300} /><DenTha x={800} />
  </>,
  front: <MatBan mau="#8a5a3a" vien="#b8804e" />,
});
/** Quang sang quanh trang, mat troi. */
const quang = (id: string, x: number, y: number, r: number, c: string, o = 0.55) => <><defs><radialGradient id={id}><stop offset="0.2" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
const banCong: Fn = (f) => ({
  back: <>
    <Nen id="bcg" a="#1d1a52" b="#e07a92" />{quang("trg", 830, 380, 330, "#fff0b8")}{ci(830, 380, 78, "#fff6cf", 0)}{ci(806, 362, 14, "#f0dfa0", 0)}{ci(856, 404, 20, "#f0dfa0", 0)}{ci(850, 346, 9, "#f0dfa0", 0)}
    {Array.from({ length: 26 }).map((_, i) => <g key={i} opacity={0.45 + 0.45 * Math.sin(f * 0.1 + i * 1.7)}>{ci((Math.abs(Math.sin(i * 12.99 + 1)) * 43758) % 1080, 40 + (Math.abs(Math.sin(i * 78.23 + 2)) * 23421) % 600, i % 5 ? 4 : 8, "#fff", 0)}</g>)}
    {[[200, 560, 150], [800, 610, 190]].map(([x, y, w], i) => <g key={i} opacity={0.35} transform={`translate(${Math.sin(f * 0.012 + i * 2) * 30} 0)`}>{el(x, y, w, 26, "#ffc8d8", 0)}{el(x + 60, y - 22, w * 0.6, 24, "#ffc8d8", 0)}</g>)}
    {[[-30, 720, 170], [110, 780, 150], [300, 690, 160], [470, 760, 190], [690, 700, 150], [850, 800, 170], [980, 720, 160]].map(([x, y, w], i) => <g key={i}>{rc(x, y, w, 700, "#5a4a90", 6, 0)}</g>)}
    {[[0, 860, 190], [170, 780, 170], [330, 900, 210], [560, 820, 180], [760, 770, 160], [900, 880, 200]].map(([x, y, w], i) => <g key={i}>{rc(x, y, w, 700, i % 2 ? "#352c6e" : "#2d2662", 6, 6)}{i % 2 ? net(`M${x + w / 2} ${y} v-60`, LINE, 7) : rc(x + 20, y - 34, w - 40, 34, "#3f3580", 4, 6)}{[0, 1, 2, 3, 4, 5].map((k) => <g key={k}>{rc(x + 28 + (k % 2) * 70, y + 40 + Math.floor(k / 2) * 90, 38, 48, (k * 2 + i) % 3 ? "#ffd86a" : "#1f1a4c", 5, 4)}</g>)}</g>)}
    {[0, 1].map((k) => <g key={k}>{net(k ? "M-10 250 Q270 350 560 236" : "M560 236 Q820 340 1090 220", "#c8a8d8", 6)}{Array.from({ length: 6 }).map((_, i) => { const q = (i + 0.5) / 6, x = k ? -10 + q * 570 : 560 + q * 530, y = (k ? 250 - 14 * q : 236 - 16 * q) + 4 * q * (1 - q) * 52 + 16; return <g key={i}>{ci(x, y, 34, "#ffe08a44", 0)}{ci(x, y, 14, i % 2 ? "#ffe08a" : "#ffb0a0", 5)}</g>; })}</g>)}
  </>,
  front: <>{rc(-20, 1130, 1120, 36, "#e8e0f0", 16)}<rect y={1138} width={1080} height={9} fill="#fff" opacity={0.8} />{Array.from({ length: 10 }).map((_, i) => <g key={i}>{rc(30 + i * 112, 1166, 22, 190, "#d6cce4", 6, 6)}</g>)}<MatBan mau="#7a5a6a" vien="#a8808e" y={1350} /></>,
});
/** Cau ao theo gio: trua, chieu, toi. */
const AO = {
  trua: { a: "#8fdcf6", b: "#fff2cc", tron: "#ffe36a", tx: 860, ty: 400, may: "#fff", doi: "#a4dca0", cay: "#6fc06a", bo: "#5cae54", n1: "#a4e4ee", n2: "#3a9cc6", go: "#b8804e", phu: "" },
  chieu: { a: "#ff8a6a", b: "#ffe49a", tron: "#fff0a0", tx: 540, ty: 520, may: "#ffd0b8", doi: "#d8a06a", cay: "#a0904a", bo: "#8a8a48", n1: "#ffd08a", n2: "#d86a6a", go: "#b06a44", phu: "#ff9a4a" },
  toi: { a: "#141a4c", b: "#4a5aa0", tron: "#fff6cf", tx: 240, ty: 390, may: "#6a74b8", doi: "#34508a", cay: "#2f6a6a", bo: "#2a5a5a", n1: "#4a78b8", n2: "#1f2f70", go: "#7a5a5e", phu: "#2a2a7a" },
};
const ao = (gio: keyof typeof AO): Fn => (f) => { const m = AO[gio]; return {
  back: <>
    <Nen id={`cao${gio}`} a={m.a} b={m.b} />{quang(`mtr${gio}`, m.tx, m.ty, 320, "#fff0a0", 0.8)}{ci(m.tx, m.ty, 74, m.tron, 0)}
    {gio === "toi" && Array.from({ length: 20 }).map((_, i) => <g key={i} opacity={0.4 + 0.5 * Math.abs(Math.sin(f * 0.06 + i))}>{ci((Math.abs(Math.sin(i * 12.99 + 1)) * 43758) % 1080, 40 + (Math.abs(Math.sin(i * 78.23 + 2)) * 23421) % 480, i % 5 ? 4 : 7, "#fff", 0)}</g>)}
    {[[150, 380], [560, 330]].map(([x, y], i) => <g key={i} transform={`translate(${Math.sin(f * 0.02 + i) * 24} 0)`}>{el(x, y + 8, 110, 32, gio === "trua" ? "#d4effa" : m.may, 0)}{el(x, y, 104, 32, m.may, 0)}{el(x + 46, y - 28, 58, 38, m.may, 0)}{el(x - 30, y - 18, 44, 28, m.may, 0)}</g>)}
    <path d="M-10 640 Q160 500 360 600 Q560 480 760 590 Q930 510 1090 610 V720 H-10Z" fill={m.doi} />
    {[70, 230, 640, 1010].map((x, i) => <g key={i}>{rc(x - 11, 590, 22, 80, "#9a6a44", 4, 6)}{el(x, 550, 66 + (i % 2) * 14, 72, m.cay, 7)}{el(x - 20, 526, 24, 18, "#ffffff33", 0)}</g>)}
    {rc(-10, 652, 1100, 60, m.bo, 0, 7)}<rect y={656} width={1080} height={14} fill="#fff" opacity={0.25} />
    <defs><linearGradient id={`nuoc${gio}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={m.n1} /><stop offset="1" stopColor={m.n2} /></linearGradient></defs><rect y={712} width={1080} height={700} fill={`url(#nuoc${gio})`} />
    {[[60, "M0 0"], [130, ""], [960, ""], [1030, ""]].map(([x], i) => <g key={i} transform={`rotate(${Math.sin(f * 0.04 + i) * 3} ${x} 760)`}>{net(`M${x} 770 V${590 - (i % 2) * 40}`, "#4a9a4a", 10)}{rc((x as number) - 13, 560 - (i % 2) * 40, 26, 76, "#a8683c", 13, 6)}</g>)}
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.75} transform={`translate(${((f * 0.8 + i * 230) % 1300) - 150} ${770 + i * 78})`}>{net("M0 0 q30 -16 60 0 t60 0", "#e0f8ff", 7)}</g>)}
    {gio !== "trua" && [0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.5}>{el(m.tx + Math.sin(f * 0.08 + i) * 10, 750 + i * 60, 70 - i * 9, 9, m.tron, 0)}</g>)}
    {[[90, 1130], [980, 1090]].map(([x, y], i) => <g key={i} transform={`translate(0 ${Math.sin(f * 0.06 + i * 2) * 5})`}>{el(x, y + 12, 98, 26, "#2f86ae66", 0)}<path d={`M${x} ${y} L${x + 88} ${y - 12} A90 28 0 1 0 ${x + 80} ${y + 14}Z`} fill="#6ac07a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />{[-34, 0, 34].map((a) => <ellipse key={a} transform={`rotate(${a} ${x} ${y - 14})`} cx={x} cy={y - 40} rx={15} ry={30} fill={a ? "#ff9ac0" : "#ffbcd6"} stroke={LINE} strokeWidth={5} />)}</g>)}
  </>,
  front: <>{m.phu && <rect width={1080} height={1920} fill={m.phu} opacity={0.12} />}{gio === "toi" && Array.from({ length: 9 }).map((_, i) => { const x = 60 + ((i * 247) % 960) + Math.sin(f * 0.03 + i * 2) * 40, y = 420 + ((i * 131) % 330) + Math.cos(f * 0.04 + i) * 30; return <g key={i} opacity={0.35 + 0.65 * Math.abs(Math.sin(f * 0.07 + i * 1.3))}>{ci(x, y, 24, "#e8ff8a44", 0)}{ci(x, y, 8, "#f4ffb0", 0)}</g>; })}
    {rc(-20, 1240, 1120, 700, m.go, 0, 9)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{i % 2 === 0 && <rect y={1244 + i * 130} width={1080} height={126} fill="#fff" opacity={0.07} />}<rect y={1244 + i * 130} width={1080} height={9} fill="#ffe2b8" opacity={0.5} />{net(`M0 ${1370 + i * 130} H1080`, "#7a4a2a", 7)}{net(`M${120 + i * 190} ${1310 + i * 130} q90 -14 190 4`, "#7a4a2a55", 5)}{ci(50, 1306 + i * 130, 9, "#7a4a2a", 0)}{ci(1030, 1306 + i * 130, 9, "#7a4a2a", 0)}</g>)}</>,
}; };
const cauAo = ao("trua"), aoChieu = ao("chieu"), aoToi = ao("toi");

// ================= TAP 22: dem Noel
const phongNoel: Fn = (f) => ({
  back: <>
    <Nen tuong="mat" id="noel" a="#ffe3c4" b="#f2b592" sang={[540, 560, "#fff1b8"]} />
    <CuaSo f={f} x={60} y={330} w={260} h={300} troi="dem" rem="#d8505a" />
    {Array.from({ length: 14 }).map((_, i) => <g key={i}>{ci(70 + (i * 53) % 250, 340 + (f * 1.6 + i * 47) % 270, 6, "#fff", 0)}</g>)}
    <KhungAnh x={790} y={350} w={220} h={180} />
    {net("M0 215 Q180 300 360 225 Q540 300 720 225 Q900 300 1080 215", "#3a6a4a", 9)}
    {Array.from({ length: 11 }).map((_, i) => <g key={i} opacity={0.65 + 0.35 * Math.sin(f * 0.2 + i * 2)}>{ci(45 + i * 99, 252 + (i % 2) * 8, 16, ["#ff5a6a", "#ffd45e", "#6ad0ff"][i % 3], 5)}</g>)}
    {[[640, 170], [820, 250], [1010, 330]].map(([y, w], i) => <path key={i} d={`M540 ${y - 190} L${540 + w} ${y + 100} Q540 ${y + 160} ${540 - w} ${y + 100}Z`} fill={i % 2 ? "#4a9a5a" : "#5aae68"} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />)}
    {[[520, 600], [580, 680], [500, 760], [620, 800], [455, 850]].map(([x, y], i) => <g key={i}>{ci(x, y, 24, ["#ff5a6a", "#ffd45e", "#6ad0ff", "#c9a0ff"][i % 4], 6)}</g>)}
    <path d="M540 390 L560 434 L608 440 L573 473 L582 520 L540 497 L498 520 L507 473 L472 440 L520 434Z" fill="#ffe36a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
  </>,
  front: <MatBan mau="#a85a4a" vien="#e8a882" />,
});

// ================= TAP 23: goi vo mai khong nghe
const mua = (f: number, n: number, mau: string, o = 0.7) => <g opacity={o}>{Array.from({ length: n }).map((_, i) => { const x = (i * 137) % 1140 - 20, y = ((f * 34 + i * 271) % 2100) - 120; return <line key={i} x1={x} x2={x - 14} y1={y} y2={y + 70} stroke={mau} strokeWidth={6} strokeLinecap="round" />; })}</g>;
const choLam: Fn = (f) => ({
  back: <>
    <Nen tuong="mat" id="clm" a="#dcecf8" b="#aac4dc" />
    <CuaSo f={f} x={70} y={520} w={300} h={300} troi="mua" />
    <g>{ci(700, 380, 76, "#fff", 10)}{net("M700 380 V330 M700 380 l34 22", LINE, 9)}</g>
    {rc(410, 690, 120, 150, "#fff", 8, 6)}{net("M430 730 H510 M430 764 H510 M430 798 H480", "#8aa0b8", 8)}
  </>,
  front: <><MatBan mau="#8a6a52" vien="#c09a78" /></>,
});
/** Phong ngu co cua o ben TRAI, giuong ben PHAI (Mit nam), chan ve de len nguoi. */
const phongMit: Fn = (f) => ({
  back: <>
    <Nen tuong="mat" id="pmt" a="#e8d8f4" b="#c4a8d8" />
    <CuaSo f={f} x={640} y={330} w={300} h={280} troi="mua" rem="#8a6ac8" />
    {rc(40, 560, 440, 770, "#b98a5e", 18, 10)}{rc(80, 610, 360, 300, "#c89a6e", 12, 7)}{rc(80, 950, 360, 330, "#c89a6e", 12, 7)}{ci(420, 930, 20, "#ffd45e", 6)}
    {rc(560, 800, 500, 520, "#9a6a4a", 60, 10)}{el(800, 960, 210, 100, "#fff", 8)}
    {rc(0, 1330, 1080, 590, "#c49a84", 0, 0)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{net(`M0 ${1420 + i * 110} H1080`, "#8a5a4a88", 6)}{net(`M${180 + (i % 2) * 420} ${1310 + i * 110} v110 M${760 + (i % 2) * 200} ${1310 + i * 110} v110`, "#8a5a4a88", 6)}</g>)}
    <rect y={1330} width={1080} height={44} fill="#4a1e30" opacity={0.14} />{rc(-10, 1306, 1100, 28, "#fff4ea", 0, 7)}
    {el(420, 1640, 520, 150, "#8a6ac8", 8)}{el(420, 1640, 450, 122, "#c8b0f0", 0)}{el(420, 1640, 330, 84, "#a88ae0", 0)}
  </>,
  front: <>
    <path d="M540 1150 Q640 1100 790 1140 Q940 1100 1100 1140 L1100 1440 L540 1440 Z" fill="#ff9ac0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    {net("M548 1196 Q640 1148 790 1188 Q940 1148 1096 1186", "#fff", 30)}
    {[[640, 1300], [790, 1370], [950, 1290]].map(([x, y], i) => <g key={i}>{ci(x, y, 24, "#fff", 0)}</g>)}
    {rc(520, 1420, 580, 56, "#9a6a4a", 16, 9)}
  </>,
});
const duongMua: Fn = (f) => ({
  back: <>
    <Nen id="dmu" a="#5a6c8a" b="#8ea2bc" />
    {[[-60, 620, 280], [250, 500, 230], [510, 700, 260], [800, 560, 320]].map(([x, y, w], i) => <g key={i}>{rc(x, y, w, 1230 - y, "#4a5874", 10, 7)}{[0, 1, 2].map((k) => <g key={k}>{rc(x + 36 + (k % 2) * 110, y + 60 + k * 130, 56, 66, "#ffd98a", 6, 5)}</g>)}</g>)}
    {rc(0, 1230, 1080, 690, "#6a7488", 0, 0)}{net("M0 1230 H1080", LINE, 9)}
    {[[180, 1330], [760, 1380], [520, 1450]].map(([x, y], i) => <g key={i}>{el(x, y, 120 + 14 * Math.sin(f * 0.3 + i), 26, "#a8c4dc", 6)}</g>)}
  </>,
  front: <>{mua(f, 46, "#dcecff")}{Math.floor(f / 6) === 4 && rc(0, 0, 1080, 1920, "rgba(255,255,255,0.45)", 0, 0)}</>,
});

export const SETS3: Record<string, Fn> = { quanCaPhe, banCong, cauAo, aoChieu, aoToi, phongNoel, choLam, phongMit, duongMua, ...SETS4, ...SETS5, ...SETS6, ...SETS7, ...SETS8, ...SETS9, ...SETS10 };


/** Dao cu moi: (f = khung hinh trong canh, lf = khung tinh tu dau cau, a = tham so sau dau ":"). */
const ly = (f: number, _lf: number, a: string) => a === "2" ? <g><Ly f={f} x={430} y={1250} /><Ly f={f} x={650} y={1250} /></g> : <Ly f={f} x={540} y={1250} nong={a !== "nguoi"} />;
const hop = (f: number, lf: number, a: string) => { const mo = a === "mo" ? 1 : a === "mo!" ? Math.min(1, lf / 9) : 0; return <g>
  {rc(410, 1110, 260, 170, "#ff8aa8", 14, 9)}{rc(515, 1110, 50, 170, "#ffe36a", 0, 7)}
  <g transform={`translate(${mo * 190} ${mo * 70 - Math.sin(mo * Math.PI) * 120}) rotate(${mo * 62} 540 1090)`}>{rc(390, 1064, 300, 56, "#ff6a8e", 12, 9)}{rc(515, 1064, 50, 56, "#ffe36a", 0, 7)}<path d="M540 1062 q-80 -70 -90 -10 q20 30 90 10 q80 -70 90 -10 q-20 30 -90 10Z" fill="#ffe36a" stroke={LINE} strokeWidth={8} /></g>
</g>; };
const dienThoai = (f: number, lf: number, a: string) => { const rung = a.startsWith("reo") ? Math.sin(f * 2.6) * 9 : 0; return <g transform={`translate(${rung} 0) rotate(-6 540 1160)`}>
  {rc(455, 1040, 170, 260, "#2a2a38", 26, 9)}{rc(473, 1066, 134, 196, a.startsWith("reo") ? "#5ae07a" : "#bfe6ff", 10, 5)}{tx(540, 1182, a.startsWith("reo") ? 58 : a.length > 3 ? 34 : 58, a.startsWith("reo") ? "RENG" : (a || "..."), "#fff", "#1a1a28")}
</g>; };
// ----- tap 22: hop qua giau sau lung, do vo, chan
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Hop qua: (x, y) = giua day hop. mo 0..1 = nap bay ra. */
const qua = (x: number, y: number, w: number, h: number, mau: string, no: string, mo = 0) => <g transform={`translate(${x} ${y})`}>
  {rc(-w / 2, -h, w, h, mau, 14, 9)}{rc(-w * 0.09, -h, w * 0.18, h, no, 0, 7)}
  <g transform={`translate(${mo * w * 0.5} ${mo * (h - 50) - Math.sin(mo * Math.PI) * 130}) rotate(${mo * 24})`}>
    {rc(-w / 2 - 16, -h - 40, w + 32, 54, mau, 12, 9)}{rc(-w * 0.09, -h - 40, w * 0.18, 54, no, 0, 7)}
    <path d={`M0 ${-h - 42} q-90 -84 -102 -12 q22 34 102 12 q90 -84 102 -12 q-22 34 -102 12Z`} fill={no} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
  </g>
</g>;
/** Sau lung Bo. lo = lo mot goc; day = an vao roi lai loi ra to hon; nhieu = dang loi. */
const quaBo = (_f: number, lf: number, a: string) => {
  const ra = a === "day!" ? sm((lf - 10) / 6) : a === "day" || a === "nhieu" ? 1 : 0;
  const x = a === "day!" && lf < 10 ? lerp(84, 230, sm(lf / 7)) : lerp(a === "day!" ? 230 : 84, 140, ra), k = lerp(1, 1.4, ra);
  return qua(x, 1232, 190 * k, lerp(250, 320, ra), "#ff8aa8", "#ffe36a");
};
/** Sau lung Mit, to hon nguoi. no = chi lo mot goc; roi = lo het ra. */
const quaTo = (_f: number, lf: number, a: string) => {
  if (a === "no") return qua(1010, 1232, 160, 280, "#5aa8e8", "#ff5a6a");
  const k = a === "roi!" ? sm(lf / 7) : 1, nay = a === "roi!" && lf >= 7 && lf < 14 ? Math.sin((lf - 7) / 7 * Math.PI) * 40 : 0;
  return <g transform={`translate(0 ${-nay})`}>{qua(lerp(1010, 800, k), 1232, lerp(160, 500, k), lerp(280, 790, k), "#5aa8e8", "#ff5a6a")}</g>;
};
const chiecVo = (x: number, y: number, rot: number) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>
  <path d="M-34 -90 H40 V14 Q40 40 66 48 Q108 62 92 98 Q76 128 32 114 Q-34 92 -34 40Z" fill="#e8505a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
  {rc(-42, -112, 90, 36, "#fff", 12, 7)}{net("M-30 -38 H36 M-30 -4 H36", "#fff", 12)}
</g>;
const doiVo = (x: number, y: number) => <g>{chiecVo(x - 55, y, 12)}{chiecVo(x + 50, y + 8, -8)}</g>;
/** Hop nho tren ban. ban = dat truoc mat Bo; tang = day qua cho Mit, bat nap, do vo vot len. */
const quaNho = (_f: number, lf: number, a: string) => {
  if (a.startsWith("ban")) { const k = a === "ban!" ? sm(lf / 12) : 1; return qua(lerp(52, 375, k), lerp(1232, 1330, k), 190, 170, "#ff8aa8", "#ffe36a"); }
  const t = a === "tang!" ? lf : 99, x = lerp(375, 790, sm(t / 11)), mo = sm((t - 13) / 8), len = sm((t - 17) / 10);
  return <g>{len > 0 && <g opacity={Math.min(1, len * 3)}>{doiVo(x, lerp(1270, 1130, len))}</g>}{qua(x, 1350, 190, 150, "#ff8aa8", "#ffe36a", mo)}</g>;
};
const tamChan = (x0: number, x1: number, y: number, cao: number) => <g>
  <path d={`M${x0} ${y + 40} Q${x0 + (x1 - x0) * 0.25} ${y - 26} ${(x0 + x1) / 2} ${y + 14} Q${x0 + (x1 - x0) * 0.75} ${y - 26} ${x1} ${y + 40} L${x1 + 20} ${y + cao} Q${(x0 + x1) / 2} ${y + cao + 40} ${x0 - 20} ${y + cao}Z`} fill="#8a6ac8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  {net(`M${x0 + 4} ${y + 74} Q${x0 + (x1 - x0) * 0.25} ${y + 8} ${(x0 + x1) / 2} ${y + 48} Q${x0 + (x1 - x0) * 0.75} ${y + 8} ${x1 - 4} ${y + 74}`, "#fff", 24)}
  {[0.14, 0.38, 0.62, 0.86].map((k, i) => <g key={i}>{ci(x0 + (x1 - x0) * k, y + cao * (i % 2 ? 0.45 : 0.7), 22, "#ffe36a", 0)}</g>)}
</g>;
/** Hop to da day qua truoc mat Bo; mo = nap bat ra, chan bung len. */
const quaChan = (_f: number, lf: number, a: string) => {
  const t = a === "mo!" ? lf : 99, x = lerp(800, 330, sm(t / 12)), mo = sm((t - 14) / 8), len = sm((t - 18) / 10);
  return <g>{len > 0 && <g opacity={Math.min(1, len * 3)}>{tamChan(x - 270 * len, x + 270 * len, lerp(1260, 1070, len), 230)}</g>}{qua(x, 1465, 480, 310, "#5aa8e8", "#ff5a6a", mo)}</g>;
};
/** Chan dap: keo = phu cho Mit truoc, roi Mit keo nguoc phu ca Bo. */
const chan = (_f: number, lf: number, a: string) => {
  const t = a === "keo!" ? lf : 99, k1 = sm(t / 17), k2 = sm((t - 40) / 18);
  return tamChan(lerp(lerp(100, 560, k1), 40, k2), lerp(lerp(560, 1050, k1), 1040, k2), lerp(1180, 1085, k1), 420);
};

// ----- tap 23
const khungDt = (con: React.ReactNode) => <g>{rc(548, 540, 500, 780, "#2a2a38", 60, 10)}{rc(572, 590, 452, 690, "#eef6ff", 26, 5)}{rc(730, 556, 136, 20, "#55556a", 10, 0)}{con}</g>;
/** Man hinh dang goi: "goiVo:17" = 17 cuoc. */
const goiVo = (f: number, _lf: number, a: string) => khungDt(<g>
  {ci(798, 760, 100 + 10 * Math.sin(f * 0.3), "#ffd9e4", 6)}{ci(798, 760, 72, "#c8b4ee", 8)}{net("M772 752 q10 12 20 0 M804 752 q10 12 20 0 M780 790 q18 18 36 0", LINE, 8)}
  {tx(798, 950, 66, "VỢ YÊU", "#c83a6a", "#fff")}{tx(798, 1050, 110, a || "17", "#e8303a", "#fff")}{tx(798, 1120, 46, "cuộc gọi nhỡ", "#3a3a4a", "#fff")}{ci(798, 1200, 46, "#e8505a", 7)}{net("M776 1204 q22 -22 44 0", "#fff", 14)}
</g>);
const TIN: string[][] = [["Em giận anh hả?"], ["Anh xin lỗi", "vụ hôm qua."], ["Vụ hôm kia luôn."], ["Anh ăn bánh", "flan của em."], ["Anh còn giấu", "500 ngàn."], ["Trong vớ xanh.", "TRẢ LỜI ĐI!"]];
/** Khung chat: "tin:3" = 3 tin da gui; "tin:3!" = tin cuoi dang bat len. Hien toi da 3 tin moi nhat. */
const tin = (_f: number, lf: number, a: string) => {
  const n = parseInt(a, 10) || 1, moi = a.endsWith("!"), ds = TIN.slice(Math.max(0, n - 3), n);
  let y = 712;
  return khungDt(<g>
    {rc(572, 590, 452, 92, "#c8b4ee", 26, 6)}{tx(798, 656, 48, "Vợ yêu", "#fff", "#4a2a5a")}
    {ds.map((t, i) => {
      const h = 40 + t.length * 52, y0 = y; y += h + 26;
      const k = moi && i === ds.length - 1 ? Math.min(1, 0.3 + lf / 8) : 1;
      return <g key={n - ds.length + i} transform={`translate(1000 ${y0 + h / 2}) scale(${k}) translate(-1000 ${-(y0 + h / 2)})`}>{rc(600, y0, 404, h, "#4aa8f0", 30, 6)}{t.map((dong, j) => <g key={j}>{tx(802, y0 + 62 + j * 52, 42, dong, "#fff", "#1a4a7a")}</g>)}</g>;
    })}
    {tx(930, Math.min(1258, y + 14), 34, "chưa xem", "#8a8a9a", "#fff")}
  </g>);
};
/** Mit ngu: chu Zzz bay len. */
const khoKho = (f: number) => <g>{[0, 1, 2].map((i) => { const k = (f * 0.02 + i / 3) % 1; return <g key={i} opacity={1 - k * 0.6}>{tx(940 + k * 70, 780 - k * 220, 50 + k * 50, "Z", "#fff", "#4a2a6a")}</g>; })}</g>;
/** Dien thoai im lang tren chan, sang lien tuc. */
const dtIm = (f: number) => { const sang = f % 14 < 9; return <g transform="rotate(-10 660 1280)">
  {sang && <g opacity={0.45}>{ci(660, 1280, 150, "#fff6a0", 0)}</g>}
  {rc(590, 1180, 140, 200, "#2a2a38", 22, 8)}{rc(606, 1200, 108, 160, sang ? "#eef6ff" : "#3a3a4a", 10, 4)}{sang && tx(660, 1282, 64, "17", "#e8303a", "#fff")}{sang && tx(660, 1334, 34, "cuộc", "#3a3a4a", "#fff")}
</g>; };
/** Cua mo, ngoai troi mua (ve SAU nhan vat). */
const cuaMo = (f: number) => <g>{rc(56, 580, 408, 750, "#5a6c8a", 8, 9)}<g>{Array.from({ length: 16 }).map((_, i) => { const x = 90 + (i * 79) % 350, y = 590 + ((f * 26 + i * 113) % 670); return <line key={i} x1={x} x2={x - 10} y1={y} y2={y + 56} stroke="#dcecff" strokeWidth={6} strokeLinecap="round" />; })}</g>
  <path d="M56 580 L-40 540 L-40 1380 L56 1330 Z" fill="#b98a5e" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>;
/** Bo doi cap len dau chay mua (Bo o giua khung). */
const capDau = (f: number) => <g transform={`translate(540 ${655 + Math.sin(f * 0.7) * 14}) rotate(${Math.sin(f * 0.35) * 5})`}>{net("M-54 -74 q0 -44 54 -44 q54 0 54 44", LINE, 18)}{rc(-190, -80, 380, 150, "#8a5a3a", 30, 10)}{rc(-190, -20, 380, 24, "#6a4028", 0, 0)}{rc(-34, -34, 68, 50, "#ffd45e", 10, 7)}</g>;
const chiecDep = (x: number, y: number, rot = 0, k = 1) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>{el(0, 0, 86, 34, "#3a9ad8", 9)}{net("M-30 -8 Q10 -58 46 -10", "#ffd45e", 22)}</g>;
/** Dep vang ra khoi chan khi chay. */
const depBay = (f: number, lf: number) => { const k = Math.min(1, Math.max(0, (lf - 14) / 34)); return <g>{chiecDep(470 - k * 330, 1330 - Math.sin(k * Math.PI) * 420 + k * 60, k * 620, 1.1)}{chiecDep(620, 1328 + Math.abs(Math.sin(f * 0.5)) * -18, 0)}</g>; };
/** Bo ve nha: chi con mot chiec dep (chan trai). */
const depMot = () => chiecDep(356, 1304);
/** Nguoi ben TRAI uot nhep: giot nuoc nho. */
const uot = (f: number) => <g>{[[90, 760], [492, 800], [130, 1010], [450, 1060], [290, 660]].map(([x, y], i) => { const k = (f * 0.035 + i * 0.23) % 1; return <path key={i} transform={`translate(${x} ${y + k * 190})`} opacity={1 - k * 0.7} d="M0 -30 Q24 6 0 18 Q-24 6 0 -30Z" fill="#9ad8ff" stroke="#4a90c0" strokeWidth={5} />; })}</g>;
/** Mit cam dien thoai doc tin. */
const dtMit = (f: number, lf: number, a: string) => <g transform={`translate(${a === "!" ? Math.sin(f * 2.4) * Math.max(0, 8 - lf / 4) : 0} 0) translate(150 0) rotate(8 668 1180)`}>{rc(588, 1076, 160, 230, "#2a2a38", 24, 8)}{rc(604, 1098, 128, 186, "#eef6ff", 10, 4)}{[1126, 1176, 1226].map((y, i) => <g key={i}>{rc(636, y, 86, 34, "#4aa8f0", 12, 4)}</g>)}</g>;
/** Ro do do co chiec vo xanh, lo to tien 500. */
const roDo = () => <g transform="translate(500 1600) scale(1.25) translate(-540 -1440)">
  <g transform="translate(540 1190) rotate(-14)">{rc(8, -150, 130, 140, "#8ad0e8", 10, 7)}{tx(73, -100, 54, "500", "#1a5a7a", "#fff")}<path d="M-30 -60 H44 V30 Q44 56 70 64 Q112 78 96 114 Q80 144 36 130 Q-30 108 -30 56Z" fill="#3a9ad8" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{rc(-38, -80, 90, 32, "#fff", 12, 7)}</g>
  <path d="M390 1250 H690 L655 1440 H425 Z" fill="#d8a060" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M410 1310 H670 M420 1375 H660", "#a8763e", 12)}{rc(374, 1232, 332, 40, "#e8b878", 18, 8)}
</g>;

/** Dao cu ve SAU nhan vat (sau lung). */
export const SAU = ["quaBo", "quaTo", "cuaMo", ...SAU4, ...SAU29, ...SAU33, ...SAU38, ...SAU43, ...SAU48];
export const PROPS3: Record<string, (f: number, lf: number, a: string) => React.ReactNode> = { ly, hop, dienThoai, quaBo, quaTo, quaNho, quaChan, chan, goiVo, tin, khoKho, dtIm, cuaMo, capDau, depBay, depMot, uot, dtMit, roDo, ...PROPS4, ...PROPS6, ...PROPS7, ...PROPS8, ...PROPS9, ...PROPS10 };
