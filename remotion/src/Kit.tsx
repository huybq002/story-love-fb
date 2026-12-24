import React from "react";
import { DEP, MatGo, Tuong } from "./Dep";
import { G, RG, rc, ci, el, tx, heart, LINE } from "./Sets";

/** Khoi ghep boi canh. Bo cuc chuan (khung 1080x1920):
 *  y 0-270: vung app che, chi de trang tri | 275-480: chu hook | 270-640: tuong (cua so, tranh, ke)
 *  640-1040: mat nhan vat -> KHONG dat chi tiet quan trong | 1230: mat ban | 1400+: nen tron cho phu de. */
export const net = (d: string, c = LINE, w = 8) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
export const Nen: React.FC<{ id: string; a: string; b: string; sang?: [number, number, string]; tuong?: "nang" | "mat" }> = ({ id, a, b, sang, tuong }) => <><G id={`n${id}`} a={a} b={b} />{DEP && tuong && <Tuong nang={tuong === "nang"} />}{sang && <RG id={`s${id}`} cx={sang[0]} cy={sang[1]} r={600} c={sang[2]} o={0.7} />}</>;
const TROI = { ngay: ["#9ad8f4", "#fff3a0"], chieu: ["#ffb27a", "#ffe36a"], dem: ["#2a2f6a", "#fff3c0"], mua: ["#7a96b0", ""] } as const;
/** Rem vai co nep, buoc that eo, treo tren thanh go. */
const Rem: React.FC<{ x: number; y: number; w: number; h: number; mau: string }> = ({ x, y, w, h, mau }) => <g>
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s < 0 ? x - 34 : x + w + 34} ${y - 26}) scale(${-s} 1)`}>
    <path d={`M0 0 H112 Q104 ${h * 0.4} 46 ${h * 0.62} Q74 ${h * 0.8} 70 ${h + 44} H0Z`} fill={mau} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M34 10 Q34 ${h * 0.4} 20 ${h * 0.58} M72 10 Q66 ${h * 0.36} 32 ${h * 0.58} M26 ${h * 0.7} V${h + 30} M48 ${h * 0.72} V${h + 30}`} fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" opacity={0.35} />
    {rc(-4, h * 0.6, 58, 24, "#ffd45e", 10, 6)}
  </g>)}
  {rc(x - 58, y - 44, w + 116, 24, "#b8864e", 12, 7)}{ci(x - 58, y - 32, 17, "#ffd45e", 6)}{ci(x + w + 58, y - 32, 17, "#ffd45e", 6)}
</g>;
export const CuaSo: React.FC<{ f: number; x?: number; y?: number; w?: number; h?: number; troi?: keyof typeof TROI; rem?: string }> = ({ f, x = 80, y = 290, w = 340, h = 320, troi = "ngay", rem }) => <g>
  {rc(x, y, w, h, TROI[troi][0], 14)}{DEP && TROI[troi][1] && <>{ci(x + w * 0.7, y + h * 0.3, 74, TROI[troi][1] + "55", 0)}{troi !== "dem" && <path d={`M${x + 24} ${y + h * 0.72} q10 -40 50 -32 q24 -36 60 -4 q40 -4 36 36Z`} fill="#fff" opacity={0.85} />}</>}{TROI[troi][1] && ci(x + w * 0.7, y + h * 0.3, 40, TROI[troi][1], 0)}
  {troi === "mua" && Array.from({ length: 12 }).map((_, i) => { const k = (f * 9 + i * 71) % (h - 50), px = x + 20 + (i * (w - 40)) / 12; return <line key={i} x1={px} x2={px - 6} y1={y + 8 + k} y2={y + 42 + k} stroke="#d8ecff" strokeWidth={5} strokeLinecap="round" />; })}
  {troi === "dem" && [0.2, 0.4, 0.85].map((k, i) => ci(x + w * k, y + h * (0.25 + i * 0.25), 5, "#fff", 0))}
  {net(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, LINE, 9)}{rc(x - 18, y + h - 4, w + 36, 24, "#d9a066", 8)}
  {DEP && <path d={`M${x + w * 0.1} ${y + h - 14} L${x + w * 0.34} ${y + 14} h${w * 0.12} L${x + w * 0.22} ${y + h - 14}Z`} fill="#fff" opacity={0.2} />}
  {rem && DEP ? <Rem x={x} y={y} w={w} h={h} mau={rem} /> : rem && net(`M${x - 8} ${y - 12} q46 ${h / 2} -10 ${h + 20} M${x + w + 8} ${y - 12} q-46 ${h / 2} 10 ${h + 20}`, rem, 36)}
</g>;
export const KhungAnh: React.FC<{ x: number; y: number; w?: number; h?: number; mau?: string }> = ({ x, y, w = 220, h = 170, mau = "#ffd9e4" }) => <g>{rc(x, y, w, h, "#fff", 10)}{rc(x + 18, y + 18, w - 36, h - 36, mau, 6, 5)}{heart(x + w / 2, y + h / 2, h * 0.2, "#ff8aa8")}</g>;
export const Bang: React.FC<{ x: number; y: number; w: number; h?: number; chu: string; nen?: string; mau?: string; co?: number }> = ({ x, y, w, h = 110, chu, nen = "#3a5a4a", mau = "#fff", co = 54 }) => <g>{rc(x, y, w, h, nen, 16)}{tx(x + w / 2, y + h / 2 + co * 0.36, co, chu, mau, "#2a1a14")}</g>;
const MAU = ["#ff6a8a", "#6ad0ff", "#ffd45e", "#8ae07a", "#c9a0ff", "#ff9a5a"];
/** Do tren ke: hu nap go, chong sach, chau cay, hop, binh tron. */
const DoKe: React.FC<{ x: number; y: number; w: number; h: number; loai: number; mau: string }> = ({ x, y, w, h, loai, mau }) => <g>
  {loai === 0 && <>{rc(x, y - h, w, h, mau, 14, 6)}{rc(x + 4, y - h - 14, w - 8, 20, "#b8864e", 6, 6)}{rc(x + 10, y - h * 0.62, w - 20, h * 0.32, "#fff6e0", 5, 4)}</>}
  {loai === 1 && [0, 1, 2].map((i) => <g key={i}>{rc(x + (i % 2) * 6, y - 22 * (i + 1), w - 8, 22, MAU[(i * 2 + 1) % 6], 5, 5)}</g>)}
  {loai === 2 && <>{[-30, 0, 30].map((a) => <ellipse key={a} transform={`rotate(${a} ${x + w / 2} ${y - 36})`} cx={x + w / 2} cy={y - 66} rx={13} ry={32} fill="#7ac86a" stroke={LINE} strokeWidth={5} />)}<path d={`M${x + 6} ${y - 42} H${x + w - 6} L${x + w - 14} ${y} H${x + 14}Z`} fill={mau} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /></>}
  {loai === 3 && <>{rc(x, y - h, w, h, mau, 8, 6)}{rc(x + w / 2 - 7, y - h, 14, h, "#fff6e0", 0, 0)}{rc(x, y - h, w, h, "none", 8, 6)}</>}
  {loai === 4 && <>{rc(x + w / 2 - 12, y - h, 24, 30, mau, 6, 6)}{ci(x + w / 2, y - 32, Math.min(32, w / 2), mau, 6)}</>}
  {loai !== 1 && loai !== 2 && <rect x={x + 9} y={y - h * 0.75} width={7} height={h * 0.4} rx={3.5} fill="#fff" opacity={0.5} />}
</g>;
export const Ke: React.FC<{ x: number; y: number; w: number; n?: number; seed?: number }> = ({ x, y, w, n = 5, seed = 0 }) => <g>{Array.from({ length: n }).map((_, i) => { const k = (i * 3 + seed) % 4; return <g key={i}>{DEP ? <DoKe x={x + 14 + (i * (w - 20)) / n} y={y} w={(w - 20) / n - 16} h={60 + k * 12} loai={(i * 2 + seed) % 5} mau={MAU[(i + seed) % 6]} /> : rc(x + 14 + (i * (w - 20)) / n, y - 60 - k * 12, (w - 20) / n - 16, 60 + k * 12, MAU[(i + seed) % 6], 10, 6)}</g>; })}{rc(x, y, w, 24, "#b8864e", 8)}</g>;
export const DenCay: React.FC<{ x: number }> = ({ x }) => <g>{rc(x - 9, 470, 18, 760, "#8a5a3a", 6, 6)}<path d={`M${x - 100} 480 L${x - 60} 310 H${x + 60} L${x + 100} 480Z`} fill="#ffd45e" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>;
export const DenTha: React.FC<{ x: number; y?: number; mau?: string }> = ({ x, y = 230, mau = "#ff8a5a" }) => <g>{DEP && <><defs><linearGradient id={`dt${x}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b0" stopOpacity={0.5} /><stop offset="1" stopColor="#fff3b0" stopOpacity={0} /></linearGradient></defs><path d={`M${x - 70} ${y} H${x + 70} L${x + 250} ${y + 760} H${x - 250}Z`} fill={`url(#dt${x})`} />{ci(x, y + 8, 54, "#fff3a066", 0)}</>}{net(`M${x} 0 V${y - 60}`, LINE, 8)}<path d={`M${x - 76} ${y} Q${x - 70} ${y - 74} ${x} ${y - 76} Q${x + 70} ${y - 74} ${x + 76} ${y}Z`} fill={mau} stroke={LINE} strokeWidth={8} />{ci(x, y + 8, 20, "#fff3a0", 5)}</g>;
export const Cay: React.FC<{ f: number; x: number; y?: number }> = ({ f, x, y = 1200 }) => <g>{[-34, -12, 14, 36].map((a, i) => <path key={i} transform={`rotate(${a + Math.sin(f * 0.05 + i) * 2} ${x} ${y - 90})`} d={`M${x} ${y - 90} Q${x - 46} ${y - 230} ${x} ${y - 330} Q${x + 46} ${y - 230} ${x} ${y - 90}Z`} fill={i % 2 ? "#6ab85a" : "#8ad07a"} stroke={LINE} strokeWidth={7} />)}<path d={`M${x - 64} ${y - 100} H${x + 64} L${x + 46} ${y} H${x - 46}Z`} fill="#d8704a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>;
export const Sofa: React.FC<{ mau?: string; dem?: string }> = ({ mau = "#c8787a", dem = "#d88c8c" }) => <g>{rc(30, 900, 1020, 400, mau, 60)}{rc(80, 960, 440, 330, dem, 40)}{rc(560, 960, 440, 330, dem, 40)}</g>;
export const MatBan: React.FC<{ mau?: string; vien?: string; y?: number }> = ({ mau = "#c9824e", vien = "#f0bf88", y = 1230 }) => DEP ? <MatGo mau={mau} vien={vien} y={y} /> : <g>{rc(0, y, 1080, 1920 - y, mau, 0, 0)}{rc(-10, y - 8, 1100, 24, vien, 0, 6)}</g>;
export const Khoi: React.FC<{ f: number; x: number; y: number; mau?: string }> = ({ f, x, y, mau = "#fff" }) => <g>{[0, 1, 2].map((i) => <path key={i} d={`M${x - 30 + i * 30} ${y - ((f * 1.3 + i * 20) % 50)} q-12 -18 0 -36 q12 -18 0 -36`} fill="none" stroke={mau} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}</g>;
export const Ly: React.FC<{ f: number; x: number; y: number; mau?: string; nong?: boolean }> = ({ f, x, y, mau = "#b8743a", nong = true }) => <g>
  {net(`M${x + 52} ${y - 90} q52 0 42 40 q-10 30 -50 22`, LINE, 24)}{net(`M${x + 52} ${y - 90} q52 0 42 40 q-10 30 -50 22`, "#fff", 9)}
  <path d={`M${x - 60} ${y - 112} H${x + 60} L${x + 46} ${y} H${x - 46}Z`} fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{el(x, y - 112, 60, 14, mau, 7)}{nong && <Khoi f={f} x={x} y={y - 140} />}
</g>;
export { rc, ci, el, tx, heart, LINE };
