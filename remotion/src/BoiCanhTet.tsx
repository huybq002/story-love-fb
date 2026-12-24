import React from "react";
import type { SetOut } from "./Sets";
import { racThung } from "./BoiCanhThem";
import { Nen, CuaSo, Ke, DenTha, MatBan, net, rc, ci, el, tx, LINE } from "./Kit";

/** Tap 24-28: boi canh va dao cu (BoiCanh.tsx gop vao). Vi tri chuan: TRAI (290,870), PHAI (790,870), mat ban 1230, phu de 1520. */
type Fn = (f: number) => SetOut;
type P = (f: number, lf: number, a: string) => React.ReactNode;
const sm = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Tay mo dac cu (kieu cu: net manh, ban tay tron): dung khi tay phai chay theo do vat. */
const canhTay = (x1: number, y1: number, x2: number, y2: number, ai: "bo" | "mit" = "bo") => <g>{net(`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 34} ${x2} ${y2}`, LINE, 12)}{ci(x2, y2, 22, ai === "bo" ? "#c9946a" : "#c8b4ee", 8)}</g>;

// ---------------- boi canh moi
/** Phong don Tet: cau doi, long den, cua so nang. */
const phongDon: Fn = (f) => ({
  back: <>
    <Nen tuong="nang" id="pdn" a="#fff0d0" b="#f6c890" />
    <CuaSo f={f} x={390} y={340} w={300} h={280} troi="ngay" rem="#e8605a" />
    {[[70, "PHÚC"], [920, "LỘC"]].map(([x, c]) => <g key={x as number}>{rc(x as number, 500, 90, 380, "#d8303a", 10, 8)}{String(c).split("").map((k, i) => <g key={i}>{tx((x as number) + 45, 580 + i * 80, 56, k, "#ffe36a", "#7a1420")}</g>)}</g>)}
    {[200, 880].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f * 0.05 + i * 2) * 4} ${x} 220)`}>{net(`M${x} 0 V250`, LINE, 7)}{el(x, 330, 82, 78, "#e8404a", 9)}{rc(x - 36, 244, 72, 22, "#ffd45e", 8, 6)}{rc(x - 36, 398, 72, 22, "#ffd45e", 8, 6)}{net(`M${x} 420 V478`, "#ffd45e", 16)}</g>)}
  </>,
  front: <MatBan mau="#a86a4a" vien="#e0a878" />,
});
/** Nha co chau mai (cay mai ve bang dao cu "mai"). */
const nhaMai: Fn = (f) => ({
  back: <>
    <Nen tuong="nang" id="nmi" a="#e4f4e8" b="#b8dcc8" />
    <CuaSo f={f} x={80} y={360} w={300} h={300} troi="ngay" />
    <Ke x={470} y={480} w={260} n={3} seed={2} /><DenTha x={600} y={250} mau="#7ac0a0" />
  </>,
  front: <MatBan mau="#8a7a5a" vien="#c0ae8a" />,
});

// ---------------- tap 24: dem nguoc truoc giao thua
const dongHo: P = (_f, _lf, a) => { const s = parseInt(a, 10) || 0; return <g transform={`translate(0 ${a.endsWith("t") ? -210 : 0})`}>
  {rc(400, 520, 280, 130, "#2a2a38", 24, 10)}{tx(540, 614, 92, s ? `00:${String(s).padStart(2, "0")}` : "00:00", s ? "#ff6a5a" : "#ffe36a", "#000")}
</g>; };
/** Cuon giay no dai thuot lan xuong ("soNo:!" dang lan). */
const soNo: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 22) : a === "cuon" ? 0 : 1, dai = lerp(60, 300, k); return <g transform="translate(330 60)">
  {rc(470, 1040, 150, dai, "#fff8e0", 6, 8)}{Array.from({ length: Math.floor(dai / 62) }).map((_, i) => <g key={i}>{net(`M494 ${1086 + i * 62} h${i % 2 ? 80 : 104}`, "#b09a70", 10)}</g>)}
  {rc(450, 1016, 190, 40, "#e8c878", 20, 8)}{rc(458, 1036 + dai, 174, 40, "#e8c878", 20, 8)}
</g>; };
const bichRac: P = (f, lf, a) => <g transform={`translate(${a === "di" ? -lf * 30 : 0} ${Math.sin(f * 0.8) * 6})`}><path d="M150 1120 Q90 1150 96 1270 Q110 1330 190 1326 Q272 1330 280 1268 Q286 1150 224 1120 Z" fill="#3a3a48" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M152 1120 q34 -50 72 0", "#3a3a48", 24)}{net("M160 1124 h56", "#ffd45e", 16)}</g>;
const phaoHoa: P = (f) => <g>{[[180, 420, "#ffd45e", 0], [860, 330, "#ff6a8a", 9], [560, 250, "#6ad0ff", 18], [330, 220, "#8ae07a", 27]].map(([x, y, c, d], n) => { const k = ((f + (d as number)) % 36) / 36, r = 30 + k * 170; return <g key={n} opacity={1 - k * 0.8}>{Array.from({ length: 10 }).map((_, i) => { const g = (i / 10) * Math.PI * 2; return <line key={i} x1={(x as number) + Math.cos(g) * r * 0.5} y1={(y as number) + Math.sin(g) * r * 0.5} x2={(x as number) + Math.cos(g) * r} y2={(y as number) + Math.sin(g) * r} stroke={c as string} strokeWidth={14} strokeLinecap="round" />; })}</g>; })}</g>;
/** Chan mong phu nguoi ben TRAI. */
const chanBo: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 20) : 1; return <g transform={`translate(0 ${(1 - k) * 260})`} opacity={Math.min(1, k * 2)}>
  <path d="M60 1140 Q180 1090 300 1130 Q420 1090 540 1150 L560 1420 L40 1420 Z" fill="#8a6ac8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M70 1192 Q180 1142 300 1180 Q420 1142 534 1198", "#fff", 26)}
</g>; };

/** Mot cai chan dap chung ca hai nguoi ngoi sat nhau. */
const chanDoi: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 20) : 1; return <g transform={`translate(0 ${(1 - k) * 280})`} opacity={Math.min(1, k * 2)}>
  <path d="M96 1150 Q220 1096 350 1140 Q440 1108 520 1142 Q610 1104 700 1138 Q830 1096 950 1150 L985 1440 L60 1440 Z" fill="#8a6ac8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M112 1204 Q220 1150 350 1192 Q440 1162 520 1196 Q610 1158 700 1190 Q830 1148 940 1204", "#fff", 26)}
</g>; };

// ---------------- tap 25: ai cam dien thoai truoc
const mayUp = (x: number, mau: string, rung: number) => <g transform={`translate(${x + rung} 1300) rotate(-5)`}>{rc(-105, -66, 210, 136, mau, 30, 10)}{rc(40, -48, 48, 66, "#2a2a38", 16, 6)}{ci(64, -30, 11, "#9ad8ff", 3)}{ci(64, 0, 11, "#9ad8ff", 3)}{net("M-78 30 H-10", "#fff", 10)}</g>;
/** Hai dien thoai up tren ban. ting = may Mit sang; reo = may Bo rung. */
const haiDt: P = (f, _lf, a) => <g>
  {a !== "mitgiu" && mayUp(410, "#5aa8e8", a === "reo" ? Math.sin(f * 2.6) * 10 : 0)}{a !== "mui" && mayUp(670, "#ff8ac8", a === "ting" ? Math.sin(f * 2.2) * 7 : 0)}
  {a === "mui" && <g transform="rotate(-8 700 1200)">{rc(636, 1098, 128, 220, "#ff8ac8", 24, 9)}{rc(652, 1122, 96, 166, "#eef6ff", 10, 5)}{rc(678, 1106, 44, 8, LINE, 4, 0)}{rc(662, 1150, 76, 30, "#ffd45e", 8, 4)}{rc(662, 1194, 76, 30, "#c8b4ee", 8, 4)}{[0, 1].map((i) => { const k = ((f + i * 9) % 18) / 18; return <circle key={i} cx={700} cy={1096} r={24 + k * 80} fill="none" stroke="#d83a7a" strokeWidth={10} opacity={1 - k} />; })}</g>}
  {a === "ting" && tx(720, 1185, 72, "TING!", "#fff", "#c83a6a")}{a === "reo" && tx(410, 1450, 68, "SẾP GỌI!", "#fff", "#2a6ac8")}
</g>;
/** May cua Bo nam trong tay Mit. */
const mayTayMit: P = () => <g transform="translate(0 30) rotate(10 700 1140)">{rc(630, 1040, 140, 200, "#5aa8e8", 24, 9)}{rc(646, 1062, 108, 156, "#8a80c0", 10, 4)}
  {el(700, 1150, 44, 38, "#c8b4ee", 6)}{net("M676 1144 q10 10 20 0 M706 1144 q10 10 20 0", LINE, 5)}{el(701, 1170, 9, 12, "#8f2d38", 4)}{net("M700 1112 l-24 -14 v24 Z M700 1112 l24 -14 v24 Z", "#ffd45e", 9)}{tx(732, 1096, 28, "zZ", "#fff", "#4a4080")}
</g>;
/** Vi cua Bo: Mit tho tay keo ve phia minh (dung kem "tay:mit:an/-"). */
const viTien: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 14) : 1, dx = lerp(-190, 105, k); return <g>
  <g transform={`translate(${dx} -90) translate(495 1310) scale(1.1) translate(-495 -1310)`}>
    {rc(380, 1250, 230, 140, "#8a5a3a", 24, 9)}{rc(410, 1222, 170, 60, "#8ae07a", 8, 7)}{rc(380, 1262, 230, 128, "#9a6a44", 24, 9)}{ci(570, 1326, 20, "#ffd45e", 7)}
  </g>
  {canhTay(686, 1095, 495 + dx + 112, 1205, "mit")}
</g>; };
/** Hai ly nuoc; "nuoc:uong" = Bo cam ly len hut tinh bo (dung kem "tay:bo:..."). */
const lyNuoc = (x: number, y: number) => <g><path d={`M${x - 50} ${y - 70} H${x + 50} L${x + 38} ${y + 70} H${x - 38} Z`} fill="#eef8ff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d={`M${x - 42} ${y - 20} H${x + 42} L${x + 34} ${y + 62} H${x - 34} Z`} fill="#c8884a" />{el(x, y - 70, 50, 12, "#fff", 7)}</g>;
const nuoc: P = (_f, _lf, a) => <g>
  {a === "uong" ? <g>{net("M322 1086 L294 948", LINE, 24)}{net("M322 1086 L294 948", "#ff6a8a", 13)}{lyNuoc(326, 1145)}</g> : <g>{net("M190 1205 L222 1130", LINE, 22)}{net("M190 1205 L222 1130", "#ff6a8a", 12)}{lyNuoc(180, 1270)}</g>}
  {net("M912 1205 L944 1130", LINE, 22)}{net("M912 1205 L944 1130", "#6ad0ff", 12)}{lyNuoc(900, 1270)}
</g>;
/** Vien man hinh khoa (ve de len anh). */
const khoaMay: P = () => <g><path fillRule="evenodd" d="M0 0H1080V1920H0Z M96 250 Q96 220 126 220 H954 Q984 220 984 250 V1370 Q984 1400 954 1400 H126 Q96 1400 96 1370Z" fill="#20202c" />{rc(96, 220, 888, 1180, "none", 40, 14)}{tx(540, 180, 84, "15:20", "#fff", "#000")}{rc(440, 1420, 200, 16, "#fff", 8, 0)}</g>;

// ---------------- tap 26: noi truoc la rua chen
const chen = (x: number, y: number) => <g>{el(x, y, 74, 18, "#fff", 7)}<path d={`M${x - 70} ${y} Q${x - 60} ${y + 52} ${x} ${y + 54} Q${x + 60} ${y + 52} ${x + 70} ${y}`} fill="#eef6ff" stroke={LINE} strokeWidth={7} />{net(`M${x - 46} ${y + 30} q46 16 92 0`, "#5aa8e8", 8)}</g>;
/** Chong chen giua hai nguoi; "chenBan:rua" = Bo dang rua, co bot. */
const chenBan: P = (f, _lf, a) => <g>
  <g transform={`translate(${a === "rua" ? 650 : 540} 1340) scale(1.3) translate(-540 -1340)`}>{[0, 1, 2, 3, 4].map((i) => <g key={i}>{chen(540 + (i % 2 ? 10 : -8), 1300 - i * 44)}</g>)}</g>
  {a === "rua" && <g>{chen(420, 1165)}{rc(440 + Math.sin(f * 0.7) * 16, 1122, 70, 44, "#ffd23a", 12, 7)}</g>}
  {a === "rua" && [[380, 1300], [480, 1230], [360, 1230], [690, 1310], [460, 1330]].map(([x, y], i) => <g key={i}>{ci(x, y - ((f + i * 9) % 30), 18 + (i % 3) * 8, "#fff", 5)}</g>)}
</g>;
const diaXoai: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 14) : 1, x = lerp(390, 760, k); return <g>{a === "!" && canhTay(394, 1095, Math.min(560, x - 150), 1310)}<g transform={`translate(${x} 1320) scale(1.35) translate(${-x} -1300)`}>
  {el(x, 1300, 130, 40, "#fff", 8)}{[-60, 0, 58].slice(0, a === "can" ? 2 : 3).map((d, i) => <path key={i} d={`M${x + d - 34} 1294 q34 -74 72 -6 q-34 26 -72 6Z`} fill="#ffd23a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />)}
</g></g>; };
/** Mieng xoai Mit cam dua len mieng (dung kem "tay:mit:..."). */
const xoaiAn: P = (f) => <g transform={`translate(${762} ${985 + Math.abs(Math.sin(f * 0.35)) * 10}) rotate(-20)`}><path d="M-40 14 q40 -82 84 -6 q-40 30 -84 6Z" fill="#ffd23a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>;
const tatNuoc: P = (_f, lf) => { const k = Math.min(1, lf / 18); return <g>
  <g transform={`rotate(${-22 * Math.sin(k * Math.PI)} 700 1190)`}>{el(668, 1188, 66, 36, "#c8b4ee", 8)}{net("M628 1178 l-4 18 M648 1172 l-4 22", LINE, 5)}</g>
  <g opacity={lf > 34 ? Math.max(0, 1 - (lf - 34) / 10) : 1}>{Array.from({ length: 14 }).map((_, i) => { const p = Math.max(0, k - i * 0.03), x = lerp(620, 170 + (i % 5) * 62, p), y = lerp(1150, 790 + (i % 4) * 70, p) - Math.sin(p * Math.PI) * 170; return <path key={i} transform={`translate(${x} ${y}) scale(1.35)`} d="M0 -36 Q30 8 0 24 Q-30 8 0 -36Z" fill="#8fd8ff" stroke="#3a80b0" strokeWidth={5} />; })}</g>
</g>; };
const khanTrum: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 16) : 1; return <g transform={`translate(0 ${(1 - k) * -220})`}><path d="M130 760 Q150 640 290 650 Q430 640 452 760 L470 870 Q430 850 410 790 Q290 720 170 790 Q150 850 110 870 Z" fill="#ff9ac0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M180 720 Q290 678 400 720", "#fff", 18)}</g>; };

/** Khan lau dau nguoi ben TRAI (kem "tay:mit:..." de co tay lau); "khanLau@bo". */
const khanLau: P = (f) => <g transform={`rotate(${5 * Math.sin(f * 0.7)} 290 760)`}><path d="M128 770 Q150 630 290 642 Q430 630 454 770 L476 884 Q428 866 410 796 Q290 716 172 796 Q154 866 104 884 Z" fill="#eef8ff" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M178 716 Q290 672 404 716", "#6ab0e0", 18)}{net("M118 850 l46 -10 M416 840 l46 10", "#6ab0e0", 14)}</g>;
/** Gio di cho cua nguoi ben PHAI (kem "tay:mit:..."); "gio@mit". */
const gio: P = () => <g>{net("M856 1196 Q862 1126 910 1126 Q958 1126 964 1196", LINE, 24)}{net("M856 1196 Q862 1126 910 1126 Q958 1126 964 1196", "#c89a58", 12)}<path d="M836 1188 H984 L960 1300 H860 Z" fill="#d8a868" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M848 1224 H972 M856 1262 H964", "#a8763e", 10)}</g>;

// ---------------- tap 27: an kieng toi Tet
const lyTraSua = (x: number, y: number, k = 1, giay = false) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {net("M20 -190 L62 -300", LINE, 30)}{net("M20 -190 L62 -300", "#ff6a8a", 17)}
  <path d="M-70 -180 H70 L50 40 Q48 56 30 56 H-30 Q-48 56 -50 40Z" fill="#f4d4a8" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{el(0, -180, 78, 20, "#fff", 8)}
  {[[-28, 18], [2, 30], [30, 14], [-6, -2]].map(([a, b], i) => <g key={i}>{ci(a, b, 15, "#4a2a22", 0)}</g>)}
  {giay && <g transform="rotate(-6)">{rc(-52, -126, 104, 80, "#fff36a", 8, 6)}{net("M-30 -102 H30 M-30 -78 H22", "#8a7a20", 8)}</g>}
</g>;
/** Ly tra sua cua Mit: tay | lung (sau lung) | goi | thung | ao | rut. */
const lyTra: P = (f, lf, a) => {
  const pos: Record<string, [number, number, number]> = { tay: [715, 1250, 1], lung: [1000, 1180, 1], goi: [770, 1230, 0.9], thung: [830, 1150, 0.95], ao: [820, 1000, 0.62], rut: [700, 1160, 1] };
  const [x, y, k] = pos[a] ?? pos.tay;
  return lyTraSua(x, y + (a === "tay" ? Math.sin(f * 0.15) * 4 : a === "rut" ? (1 - sm(lf / 10)) * -90 : 0), k);
};
const hutLoRa: P = (_f, lf) => <g transform={`translate(0 ${(1 - sm(lf / 10)) * 60})`}>{net("M790 1110 L846 1000", LINE, 32)}{net("M790 1110 L846 1000", "#ff6a8a", 18)}</g>;
const goiOm: P = (f, lf, a) => { const nhac = a === "nhac" ? sm(lf / 12) : 0; return <g transform={`translate(${-nhac * 250} ${-nhac * 20}) rotate(${-nhac * 26} 770 1220)`}>
  {rc(610, 1140, 330, 190, "#ffb0c8", 60, 9)}{net("M640 1170 q140 -30 270 0 M640 1300 q140 30 270 0", "#fff", 14)}
  {nhac > 0.8 && [0, 1, 2].map((i) => <g key={i} opacity={0.6}>{ci(700 + i * 90, 1380 + ((f + i * 7) % 20), 22, "#d8c8b0", 0)}</g>)}
</g>; };
const thungDo: P = (_f, lf, a) => { const k = a === "di" ? sm(lf / 16) : a === "rong" ? 1 : 0; return <g transform={`translate(${-k * 480} ${-k * 80})`}>
  {rc(690, 1150, 300, 240, "#d8a868", 16, 9)}{net("M700 1210 H980", "#a8763e", 14)}{rc(760, 1244, 160, 74, "#fff", 8, 6)}{tx(840, 1298, 44, "BỎ", "#c8303a", "#fff")}
</g>; };
const choiQuet: P = (f, _lf, a) => { const q = a === "quet" ? Math.sin(f * 0.35) * 16 : 0; return <g transform={`rotate(${q} 430 1080)`}>{net("M420 1010 L560 1330", "#8a5a3a", 28)}<path d="M520 1290 L604 1270 L660 1420 L520 1440 Z" fill="#e8c050" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{net("M548 1310 l30 108 M584 1300 l44 104", "#b08a30", 8)}</g>; };
/** Tu lanh mo, lay ly co dan giay ra. */
const tuLanh: P = (_f, lf, a) => { const k = a === "mo!" ? sm(lf / 12) : 1, ra = a === "mo!" ? sm((lf - 16) / 14) : 1; return <g>
  {rc(30, 640, 330, 700, "#dce8f0", 30, 10)}{rc(58, 670, 274, 640, "#fff8d0", 14, 6)}{net("M58 900 H332 M58 1120 H332", "#b8c8d8", 12)}
  <g transform={`translate(30 0) scale(${lerp(1, 0.18, k)} 1) translate(-30 0)`}>{rc(30, 640, 330, 700, "#c8dcea", 30, 10)}{rc(290, 900, 26, 170, "#8aa0b8", 12, 6)}</g>
  <g opacity={ra > 0 ? 1 : 0}>{lyTraSua(lerp(190, 320, ra), lerp(1080, 1180, ra), 1, true)}</g>
</g>; };
/** Can to giay dan tren ly. */
const toGiay: P = (_f, lf) => <g>
  {rc(0, 0, 1080, 1920, "rgba(30,16,24,0.55)", 0, 0)}
  <g transform={`translate(540 900) rotate(-4) scale(${0.6 + 0.4 * sm(lf / 8)})`}>{rc(-420, -330, 840, 660, "#fff36a", 30, 12)}{rc(-110, -368, 220, 70, "#e8d8a0", 8, 7)}
    {["ÍT ĐƯỜNG NÈ.", "MẬP ANH THƯƠNG."].map((d, i) => <g key={i}>{tx(0, -60 + i * 180, i ? 84 : 100, d, i ? "#c8305a" : "#3a2a20", "#fff")}</g>)}</g>
</g>;
const giayTran: P = (_f, lf) => <g transform={`translate(290 ${705 + (1 - sm(lf / 9)) * 260}) rotate(-7)`}>{rc(-80, -52, 160, 104, "#fff36a", 10, 8)}{net("M-48 -20 H48 M-48 14 H30", "#c8305a", 12)}</g>;

// ---------------- tap 28: nho mai
/** Chau mai ben PHAI-giua: muc 0 tuoi nu vang -> 3 kho queo. */
const mai: P = (f, lf, a) => {
  const m = parseInt(a, 10) || 0, ru = m * 9, la = a.endsWith("!") ? sm(lf / 30) : 0;
  const canh: [string, number][] = [["M930 1180 Q920 960 950 800", 0], ["M935 1060 Q860 990 830 880", -1], ["M945 990 Q1000 930 1040 840", 1], ["M948 880 Q900 820 890 740", -1]];
  const hoa: [number, number, number][] = [[950, 800, 0], [830, 880, 1], [1040, 840, 1], [890, 740, 2], [968, 890, 2], [880, 980, 1]];
  const mau = m >= 3 ? "#8a7058" : "#7a5030";
  return <g>
    {canh.map(([d, s], i) => <g key={i} transform={`rotate(${s * ru} 935 1060) rotate(${Math.sin(f * 0.04 + i) * (3 - m)} 935 1100)`}>{net(d, mau, i ? 20 : 30)}</g>)}
    {hoa.filter(([, , k]) => k >= m || (m < 3 && k === 0)).map(([x, y], i) => <g key={i}>{[0, 1, 2, 3, 4].map((n) => <g key={n}>{ci(x + Math.cos(n * 1.257) * 24, y + Math.sin(n * 1.257) * 24, 21, m >= 2 ? "#c8a850" : "#ffd21a", 6)}</g>)}{ci(x, y, 14, "#ff9a3a", 5)}</g>)}
    <path d="M858 1176 H1016 L996 1300 H878Z" fill="#c8503a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{rc(848, 1160, 178, 36, "#e8705a", 12, 8)}
    {m < 2 && <path d="M938 1216 l-60 -30 l0 66 Z M938 1216 l60 -30 l0 66 Z" fill="#e8303a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />}
    {a.startsWith("3") && <g transform={`translate(${860 + Math.sin(la * 9) * 50} ${lerp(820, 1190, la)}) rotate(${la * 260})`}><path d="M0 -40 Q34 0 0 40 Q-34 0 0 -40Z" fill="#b88a40" stroke={LINE} strokeWidth={7} /></g>}
  </g>;
};
const lichTrong: P = (_f, lf) => <g transform={`translate(-380 ${70 + (1 - sm(lf / 9)) * 200})`}>
  {rc(470, 1010, 340, 330, "#fff", 20, 10)}{rc(470, 1010, 340, 80, "#e8505a", 20, 8)}{tx(640, 1066, 46, "THÁNG CHẠP", "#fff", "#7a1420")}
  {Array.from({ length: 12 }).map((_, i) => <g key={i}>{rc(500 + (i % 4) * 74, 1122 + Math.floor(i / 4) * 68, 54, 46, "#eef2f8", 8, 5)}</g>)}
</g>;
const aoVang: P = (f, _lf) => <g transform={`translate(570 ${1140 + Math.sin(f * 0.2) * 6})`}>
  <path d="M-70 -90 L-30 -110 Q0 -80 30 -110 L70 -90 L130 -30 L90 10 L66 -12 L96 180 H-96 L-66 -12 L-90 10 L-130 -30 Z" fill="#ffd21a" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  {[[-30, 40], [34, 90], [-20, 130]].map(([x, y], i) => <g key={i}>{ci(x, y, 16, "#fff", 5)}</g>)}
</g>;
const banhKem: P = (f, lf, a) => { const k = a === "!" ? sm(lf / 12) : 1, che = a === "che" ? sm(lf / 12) : 0, dx = lerp(-420, 0, k) - che * 360, dy = -che * 320; return <g>
  <g transform={`translate(${dx} ${dy})`}>
    {rc(370, 1170, 420, 180, "#ffd8e4", 30, 10)}{net("M380 1206 q35 36 70 0 t70 0 t70 0 t70 0 t70 0 t60 0", "#ff6a9a", 20)}
    {rc(400, 1244, 360, 74, "#fff", 14, 7)}{tx(580, 1296, 42, "MỪNG NGÀY MAI", "#c8305a", "#fff")}
    {[470, 580, 690].map((x, i) => <g key={x}>{rc(x - 9, 1100, 18, 74, "#6ad0ff", 6, 5)}{el(x, 1080 + Math.sin(f * 0.6 + i) * 4, 13, 22, "#ffb23a", 5)}</g>)}
  </g>
  {a === "che" && canhTay(172, 1061, lerp(375, 385 + dx, che), 1290 + dy)}
  {canhTay(348, 1061, a === "che" ? lerp(385, 780 + dx, che) : Math.max(120, 385 + dx), 1260 + dy)}
</g>; };
const dtGame: P = (f) => <g transform={`rotate(${Math.sin(f * 0.5) * 5} 290 1150)`}>{rc(190, 1100, 200, 120, "#2a2a38", 22, 8)}{rc(212, 1116, 156, 88, "#8ae07a", 8, 4)}{ci(250 + (f * 6) % 90, 1160, 14, "#ffd45e", 4)}</g>;

/** Le luoi lam mat xau (nguoi ben TRAI; kem "tay:bo:..." de hai tay keo ma). */
const matXau: P = (f) => { const k = 10 * Math.sin(f * 0.4); return <g>
  <path d="M268 962 q22 70 44 0 z" fill="#ff7a8a" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
  {[[110 - k, 935, -1], [470 + k, 935, 1]].map(([x, y, s]) => <g key={s}>{net(`M${x + s * 40} ${y - 34} l${s * 34} -18 M${x + s * 44} ${y + 16} l${s * 40} 4`, LINE, 9)}</g>)}
</g>; };
/** Mot cai khan phu hai dau sat nhau. */
const khanDoi: P = () => <g><path d="M170 800 Q190 660 350 660 Q450 690 540 690 Q630 690 730 660 Q890 660 910 800 L925 900 Q880 880 862 820 Q760 735 650 750 Q540 775 430 750 Q320 735 218 820 Q200 880 155 900 Z" fill="#ff9ac0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />{net("M250 735 Q350 690 450 725 Q540 745 630 725 Q730 690 830 735", "#fff", 18)}</g>;
/** Bung tron vo vi giau ly trong ao (nguoi ben PHAI). */
const bungTron: P = (_f, lf, a) => { const k = a === "!" ? sm(lf / 10) : 1; return <g transform={`translate(790 1150) scale(${0.3 + 0.7 * k}) translate(-790 -1150)`}>
  <path d="M706 1070 Q790 1046 874 1070 Q960 1150 912 1228 Q790 1282 668 1228 Q620 1150 706 1070Z" fill="#ffd45e" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
  <path d="M738 1112 H842 L822 1228 H758 Z" fill="none" stroke="#c89a20" strokeWidth={9} strokeDasharray="18 14" strokeLinejoin="round" />{net("M676 1186 H716 M866 1186 H908", "#ffe99a", 14)}{net("M670 1150 q10 -46 56 -68", "#fff", 14)}</g>; };
/** Hai ly tra sua (mot ly co giay); "hut" = chia ong hut sang nguoi ben TRAI. */
const haiLy: P = (f, _lf, a) => <g>
  {a === "hut" && <g>{net("M680 1100 L318 962", LINE, 32)}{net("M680 1100 L318 962", "#6ad0ff", 18)}</g>}
  {lyTraSua(700, 1262 + Math.sin(f * 0.1) * 3, 0.95)}{lyTraSua(880, 1262, 0.95, true)}
</g>;

/** Ly tra sua giau sau lung (ve SAU nguoi ben PHAI). */
const lyLung: P = () => lyTraSua(952, 1150, 1.05);
/** Chu hat xi canh nguoi ben TRAI. */
const hatXi: P = (_f, lf) => <g>{[0, 1].map((i) => lf >= 3 + i * 21 && <g key={i} transform={`rotate(${i ? 8 : -10} 290 ${560 - i * 90})`}>{tx(230 + i * 150, 600 - i * 90, 70, "HẮT XÌ!", "#fff", "#2a6a9a")}</g>)}</g>;
/** Tay Mit om co Bo khi duoc cong (Bo o giua). */
const omCo: P = (f) => <g transform={`translate(0 ${Math.sin(f * 0.5) * 6})`}>{[-1, 1].map((s) => <g key={"c" + s} transform={`rotate(${s * 24} ${540 + s * 212} 1215)`}>{el(540 + s * 212, 1215, 58, 40, "#c8b4ee", 8)}{net(`M${540 + s * 232} 1198 l${s * 16} 10 M${540 + s * 228} 1222 l${s * 18} 6`, LINE, 5)}</g>)}{[-1, 1].map((s) => <g key={s}>{net(`M${540 + s * 182} 1058 Q${540 + s * 165} 1196 ${540 + s * 40} 1188`, LINE, 14)}{ci(540 + s * 36, 1188, 24, "#c8b4ee", 8)}</g>)}</g>;
/** Ten danh rieng cho tay cam do: Video.tsx tu ve. */
const tay: P = () => null;

export const SETS4: Record<string, Fn> = { phongDon, nhaMai };
export const SAU4 = ["mai", "tuLanh", "phaoHoa", "lyLung"];
export const PROPS4: Record<string, P> = { dongHo, soNo, bichRac, phaoHoa, chanBo, haiDt, mayTayMit, viTien, khoaMay, chenBan, diaXoai, tatNuoc, khanTrum, lyTra, hutLoRa, goiOm, thungDo, choiQuet, tuLanh, toGiay, giayTran, mai, lichTrong, aoVang, banhKem, dtGame, matXau, khanDoi, bungTron, haiLy, lyLung, hatXi, racThung, omCo, chanDoi, nuoc, xoaiAn, tay, khanLau, gio };
