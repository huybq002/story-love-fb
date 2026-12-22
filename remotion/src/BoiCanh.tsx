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

export const SETS3: Record<string, Fn> = { quanCaPhe, banCong, cauAo };

/** Dao cu moi: (f = khung hinh trong canh, lf = khung tinh tu dau cau, a = tham so sau dau ":"). */
const ly = (f: number, _lf: number, a: string) => a === "2" ? <g><Ly f={f} x={430} y={1250} /><Ly f={f} x={650} y={1250} /></g> : <Ly f={f} x={540} y={1250} nong={a !== "nguoi"} />;
const hop = (f: number, lf: number, a: string) => { const mo = a === "mo" ? 1 : a === "mo!" ? Math.min(1, lf / 9) : 0; return <g>
  {rc(410, 1110, 260, 170, "#ff8aa8", 14, 9)}{rc(515, 1110, 50, 170, "#ffe36a", 0, 7)}
  <g transform={`translate(${mo * 190} ${mo * 70 - Math.sin(mo * Math.PI) * 120}) rotate(${mo * 62} 540 1090)`}>{rc(390, 1064, 300, 56, "#ff6a8e", 12, 9)}{rc(515, 1064, 50, 56, "#ffe36a", 0, 7)}<path d="M540 1062 q-80 -70 -90 -10 q20 30 90 10 q80 -70 90 -10 q-20 30 -90 10Z" fill="#ffe36a" stroke={LINE} strokeWidth={8} /></g>
</g>; };
const dienThoai = (f: number, lf: number, a: string) => { const rung = a.startsWith("reo") ? Math.sin(f * 2.6) * 9 : 0; return <g transform={`translate(${rung} 0) rotate(-6 540 1160)`}>
  {rc(455, 1040, 170, 260, "#2a2a38", 26, 9)}{rc(473, 1066, 134, 196, a.startsWith("reo") ? "#5ae07a" : "#bfe6ff", 10, 5)}{tx(540, 1182, a.startsWith("reo") ? 58 : a.length > 3 ? 34 : 58, a.startsWith("reo") ? "RENG" : (a || "..."), "#fff", "#1a1a28")}
</g>; };
export const PROPS3: Record<string, (f: number, lf: number, a: string) => React.ReactNode> = { ly, hop, dienThoai };
