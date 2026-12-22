import React from "react";
import type { SetOut } from "./Sets";
import { Nen, CuaSo, KhungAnh, Bang, Ke, DenTha, Cay, MatBan, Ly, net, rc, ci, el, tx, LINE } from "./Kit";

/** NOI THEM BOI CANH VA DAO CU MOI (cho tap 22 tro di). Moi boi canh: back = sau nhan vat, front = truoc nhan vat.
 *  Them xong: ghi mo ta vao tools/thu_vien.json, neu khong lenh kiem se bao loi. */
type Fn = (f: number) => SetOut;

const quanCaPhe: Fn = (f) => ({
  back: <>
    <Nen id="qcp" a="#f4dcc0" b="#d9a878" />
    <Bang x={70} y={300} w={430} h={250} chu="CÀ PHÊ AO" co={64} />{tx(285, 515, 38, "sữa đá 20K", "#ffe36a", "#2a1a14")}
    <Ke x={580} y={400} w={440} seed={1} /><Ke x={580} y={580} w={440} seed={3} /><DenTha x={300} /><DenTha x={800} />
  </>,
  front: <MatBan mau="#8a5a3a" vien="#b8804e" />,
});
const banCong: Fn = (f) => ({
  back: <>
    <Nen id="bcg" a="#2a2560" b="#c8708a" />{ci(830, 380, 70, "#fff3c0", 0)}
    {[[120, 330], [300, 420], [560, 310], [660, 470], [960, 560]].map(([x, y], i) => <g key={i} opacity={0.6 + 0.4 * Math.sin(f * 0.12 + i)}>{ci(x, y, 7, "#fff", 0)}</g>)}
    {[[0, 760, 190], [170, 660, 170], [330, 800, 210], [560, 700, 180], [760, 640, 160], [900, 780, 200]].map(([x, y, w], i) => <g key={i}>{rc(x, y, w, 700, "#3a3470", 6, 6)}{[0, 1, 2, 3].map((k) => <g key={k}>{rc(x + 26 + (k % 2) * 70, y + 40 + Math.floor(k / 2) * 90, 36, 46, (k + i) % 3 ? "#ffd45e" : "#2a2560", 4, 4)}</g>)}</g>)}
  </>,
  front: <>{rc(-20, 1130, 1120, 36, "#e8e0f0", 16)}{Array.from({ length: 10 }).map((_, i) => <g key={i}>{rc(30 + i * 112, 1166, 22, 190, "#e8e0f0", 6, 6)}</g>)}<MatBan mau="#7a5a6a" vien="#a8808e" y={1350} /></>,
});
const cauAo: Fn = (f) => ({
  back: <>
    <Nen id="cao" a="#bfe8f4" b="#8ad0c0" />{ci(860, 400, 74, "#ffe36a", 0)}
    {[[150, 380], [560, 330]].map(([x, y], i) => <g key={i} transform={`translate(${Math.sin(f * 0.02 + i) * 24} 0)`}>{el(x, y, 100, 34, "#fff", 0)}{el(x + 50, y - 26, 60, 34, "#fff", 0)}</g>)}
    {rc(0, 640, 1080, 60, "#6ab85a", 0, 7)}{rc(0, 700, 1080, 700, "#5ab0d0", 0, 0)}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${((f * 0.8 + i * 230) % 1300) - 150} ${800 + i * 90})`}>{net("M0 0 q30 -18 60 0 t60 0", "#c8f0fa", 8)}</g>)}
    {[[90, 1130], [980, 1090]].map(([x, y], i) => <g key={i}>{el(x, y, 90, 26, "#6ac07a", 7)}{ci(x, y - 26, 26, "#ff9ac0", 6)}</g>)}
  </>,
  front: <>{rc(-20, 1240, 1120, 700, "#b8804e", 0, 9)}{[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={1080} y1={1320 + i * 120} y2={1320 + i * 120} stroke="#8a5a34" strokeWidth={7} />)}</>,
});

// ================= TAP 22: dem Noel
const phongNoel: Fn = (f) => ({
  back: <>
    <Nen id="noel" a="#ffe3c4" b="#f2b592" sang={[540, 560, "#fff1b8"]} />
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

export const SETS3: Record<string, Fn> = { quanCaPhe, banCong, cauAo, phongNoel };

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

/** Dao cu ve SAU nhan vat (sau lung). */
export const SAU = ["quaBo", "quaTo"];
export const PROPS3: Record<string, (f: number, lf: number, a: string) => React.ReactNode> = { ly, hop, dienThoai, quaBo, quaTo, quaNho, quaChan, chan };
