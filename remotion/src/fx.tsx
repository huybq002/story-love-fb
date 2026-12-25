import React from "react";
import { random } from "remotion";

const LINE = "#6b3a2a";
const FONT = "Arial, 'Segoe UI', sans-serif";
const S = { stroke: LINE, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type Ev = { n: string; t: number; x: number; y: number; s: number; a?: string };
type FP = { tau: number; x: number; y: number; s: number; a?: string };
type FxDef = { layer: "back" | "front"; C: React.FC<FP> };

const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
const T: React.FC<{ x?: number; y?: number; size: number; fill: string; stroke: string; sw?: number; children: React.ReactNode; rot?: number }> = ({ x = 0, y = 0, size, fill, stroke, sw = 10, children, rot = 0 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" transform={`rotate(${rot} ${x} ${y})`}>{children}</text>
);

const GLOW: Record<string, [string, number]> = { cyan: ["#8ff0ff", 0.55], blue: ["#9ab8ff", 0.5], warm: ["#ffd070", 0.5], pink: ["#ff9ad0", 0.45] };

export const FX: Record<string, FxDef> = {
  // anh sang hat len mat (man hinh, tu lanh, den)
  glow: { layer: "front", C: ({ tau, x, y, s, a = "cyan" }) => {
    const [col, op] = GLOW[a] ?? GLOW.cyan; const fl = 0.85 + 0.15 * Math.sin(tau * 22) * Math.sin(tau * 7);
    return <g><defs><radialGradient id={`gl${a}`}><stop offset="0" stopColor={col} stopOpacity={op * fl} /><stop offset="1" stopColor={col} stopOpacity="0" /></radialGradient></defs><ellipse cx={x} cy={y} rx={480 * s} ry={520 * s} fill={`url(#gl${a})`} /></g>;
  } },
  // toi vien, chi sang quanh mot diem
  vignette: { layer: "front", C: ({ x, y, s }) => <g><defs><radialGradient id="vg" cx="0.5" cy="0.5" r="0.5"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.88" /></radialGradient></defs><ellipse cx={x} cy={y} rx={s * 1.7} ry={s * 2.1} fill="url(#vg)" /><path d={`M0 0H1080V1920H0Z M${x - s * 1.7} ${y} a${s * 1.7} ${s * 2.1} 0 1 0 ${s * 3.4} 0 a${s * 1.7} ${s * 2.1} 0 1 0 ${-s * 3.4} 0Z`} fill="#000" fillOpacity="0.88" fillRule="evenodd" /></g> },
  phone: { layer: "front", C: ({ x, y, s, a = "" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect width="420" height="420" rx="30" fill="#282840" {...S} /><rect x="16" y="16" width="388" height="388" rx="20" fill="#82beff" /><T x={210} y={230} size={52} fill="#fff" stroke="#1e3c78" sw={6}>{a}</T></g> },
  hearts: { layer: "front", C: ({ tau, x, y, s }) => <g>{[0, 1, 2, 3].map((k) => { const p = (tau * 0.7 + k * 0.25) % 1; return <path key={k} opacity={1 - p} transform={`translate(${x + Math.sin(p * 6 + k) * 40 + k * 20 - 30} ${y - p * 260}) scale(${(0.6 + 0.4 * (1 - p)) * s})`} fill="#ff78a0" d="M0 30 C-45 -5 -30 -40 0 -18 C30 -40 45 -5 0 30Z" />; })}</g> },
  steam: { layer: "front", C: ({ tau, x, y, s }) => <g>{[0, 1, 2].map((k) => { const p = Math.min(1, Math.max(0, (tau - k * 0.18) / 0.8)); return <circle key={k} cx={x + (k - 1) * 22} cy={y - p * 170 * s} r={(14 + p * 42) * s} fill="#fff" opacity={0.85 * (1 - p)} />; })}</g> },
  zzz: { layer: "front", C: ({ tau, x, y, s }) => <g>{[0, 1, 2].map((k) => { const p = (tau * 0.5 + k * 0.33) % 1; return <T key={k} x={x + Math.sin(p * 5) * 22 + k * 36} y={y - p * 240} size={(46 + k * 14) * s} fill="#fff" stroke="#3a4a90" sw={7}>Z</T>; })}</g> },
  // dien thoai roi + nay
  phoneDrop: { layer: "front", C: ({ tau, x, y, s }) => {
    const g = 3600, floor = 1760; let yy = y + 0.5 * g * tau * tau, vy = g * tau, rot = tau * 380;
    const t1 = Math.sqrt((2 * (floor - y)) / g);
    if (tau > t1) { const u = tau - t1; const v0 = g * t1 * 0.38; yy = floor - Math.max(0, v0 * u - 0.5 * g * u * u); rot = t1 * 380 + u * 100; }
    return <g transform={`translate(${x} ${Math.min(yy, floor)}) rotate(${rot}) scale(${s})`}><rect x="-50" y="-85" width="100" height="170" rx="16" fill="#282840" {...S} /><rect x="-36" y="-70" width="72" height="140" rx="8" fill="#82beff" /></g>; vy; } },
  scaleFly: { layer: "front", C: ({ tau, x, y, s }) => { const p = Math.min(1, tau / 0.9); return <g transform={`translate(${x - 200 + p * 1500} ${y - Math.sin(p * Math.PI) * 220}) rotate(${tau * 700}) scale(${s})`}><ellipse rx="95" ry="48" fill="#9aa0b0" {...S} /><rect x="-34" y="-20" width="68" height="26" rx="8" fill="#fff" stroke={LINE} strokeWidth="4" /></g>; } },
  shock: { layer: "front", C: ({ tau, x, y, s, a = "" }) => { const p = ease(tau / 0.35); return <g opacity={Math.max(0, 1 - tau / 0.9)}><circle cx={x} cy={y} r={40 + 300 * p * s} fill="none" stroke="#fff" strokeWidth={22 * (1 - p) + 4} /><circle cx={x} cy={y} r={20 + 180 * p * s} fill="none" stroke="#ffeb46" strokeWidth={12 * (1 - p) + 2} /><T x={x} y={y - 220 * s} size={130 * s} fill="#ffeb46" stroke="#6e1414" sw={16} rot={-8}>{a}</T></g>; } },
  stars: { layer: "front", C: ({ tau, x, y, s }) => <g>{[0, 1, 2, 3].map((k) => { const ang = tau * 6 + (k * Math.PI) / 2; return <polygon key={k} transform={`translate(${x + Math.cos(ang) * 90 * s} ${y + Math.sin(ang) * 40 * s}) rotate(${tau * 200})`} fill="#fff078" stroke={LINE} strokeWidth="4" points="0,-22 6,-6 22,0 6,6 0,22 -6,6 -22,0 -6,-6" />; })}</g> },
  clock: { layer: "back", C: ({ tau, x, y, s, a = "3:00" }) => {
    const ring = tau > 0.05; const sh = ring ? Math.sin(tau * 60) * 6 : 0;
    return <g transform={`translate(${x + sh} ${y}) scale(${s})`}>
      <circle cx="-95" cy="-130" r="48" fill="#ff6a6a" {...S} /><circle cx="95" cy="-130" r="48" fill="#ff6a6a" {...S} />
      <circle r="150" fill="#fff6dc" {...S} strokeWidth={12} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="0" y1="-120" x2="0" y2="-134" transform={`rotate(${i * 30})`} stroke={LINE} strokeWidth="7" />)}
      <line x1="0" y1="0" x2="0" y2="-100" stroke={LINE} strokeWidth="9" /><line x1="0" y1="0" x2="70" y2="0" stroke={LINE} strokeWidth="12" transform="rotate(0)" />
      <circle r="12" fill={LINE} /><T y={92} size={44} fill="#ff4a4a" stroke="#fff" sw={6}>{a}</T>
      {ring && [0, 1, 2].map((k) => { const p = (tau * 2 + k * 0.33) % 1; return <circle key={k} r={170 + p * 120} fill="none" stroke="#ff6a6a" strokeWidth={10 * (1 - p)} opacity={1 - p} />; })}
    </g>; } },
  calendar: { layer: "back", C: ({ tau, x, y, s, a = "THỨ BA" }) => { const [txt, n] = a.split("|"); const cnt = n ? Math.min(7, Math.floor(tau / 0.22)) : 0;
    return <g transform={`translate(${x} ${y}) rotate(-5) scale(${s})`}>
      <rect x="-150" y="-180" width="300" height="360" rx="18" fill="#fff" {...S} /><rect x="-150" y="-180" width="300" height="80" rx="18" fill="#e84a4a" {...S} />
      {[-90, 0, 90].map((k) => <circle key={k} cx={k} cy="-180" r="12" fill="#444" />)}
      <T y={-125} size={44} fill="#fff" stroke="#8a1a1a" sw={5}>{txt}</T>
      {n ? Array.from({ length: 7 }).map((_, i) => { const cx = -90 + (i % 4) * 60, cy = -50 + Math.floor(i / 4) * 90; return <g key={i}><text x={cx} y={cy + 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#555">{i + 1}</text>{i < cnt && <ellipse cx={cx} cy={cy} rx="30" ry="26" fill="none" stroke="#e03030" strokeWidth="7" />}</g>; }) : <T y={60} size={150} fill="#333" stroke="#fff" sw={0}>3</T>}
    </g>; } },
  flies: { layer: "front", C: ({ tau, x, y }) => <g>{[0, 1].map((k) => { const a = tau * (4 + k * 2) + k * 3; return <g key={k} transform={`translate(${x + Math.cos(a) * 90} ${y + Math.sin(a * 1.3) * 50})`}><ellipse rx="9" ry="6" fill="#333" /><ellipse cx="-3" cy="-7" rx="8" ry="4" fill="#fff" opacity="0.8" /></g>; })}</g> },
  boba: { layer: "front", C: ({ tau, x, y, s }) => { const lvl = Math.max(0.1, 1 - tau * 0.55); const pf = 1 + Math.min(0.12, Math.sin(Math.min(1, tau) * 3) * 0.08);
    return <g transform={`translate(${x} ${y}) scale(${s})`}><line x1="30" y1="-150" x2="70" y2="-300" stroke="#ff5a8a" strokeWidth="14" strokeLinecap="round" /><path d="M-70 -120 H90 L70 180 Q10 200 -50 180Z" fill="#fff" fillOpacity="0.85" {...S} /><path d={`M${-70 + (1 - lvl) * 20} ${180 - 300 * lvl} H${90 - (1 - lvl) * 10} L70 180 Q10 200 -50 180Z`} fill="#e8b88a" /><rect x="-80" y="-135" width="180" height="22" rx="10" fill="#ff9ab8" {...S} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-30 + k * 22} cy={150} r="11" fill="#3a2418" />)}<g transform={`scale(${pf})`} />
    </g>; } },
  hammer: { layer: "front", C: ({ tau, x, y, s, a = "swing" }) => {
    const ang = a === "idle" ? -35 + Math.sin(tau * 3) * 4 : -90 + 105 * ease(tau / 0.32);
    return <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}><rect x="-12" y="-20" width="24" height="230" rx="8" fill="#a9763f" {...S} /><rect x="-70" y="-80" width="140" height="70" rx="12" fill="#8a96a8" {...S} /></g>; } },
  checklist: { layer: "front", C: ({ tau, x, y, s, a = "12 VIỆC" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect width="330" height="430" rx="18" fill="#fff6dc" {...S} /><rect x="100" y="-18" width="130" height="40" rx="12" fill="#888" {...S} /><T x={165} y={70} size={46} fill="#d94a4a" stroke="#fff" sw={6}>{a}</T>
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x="30" y={110 + i * 76} width="34" height="34" fill="#fff" stroke={LINE} strokeWidth="5" /><line x1="84" y1={135 + i * 76} x2="290" y2={135 + i * 76} stroke="#bbb" strokeWidth="8" />{tau > 0.3 + i * 0.35 && <path d={`M33 ${128 + i * 76} l12 14 l24 -34`} fill="none" stroke="#2fa84a" strokeWidth="9" strokeLinecap="round" />}</g>)}</g> },
  pocket: { layer: "front", C: ({ tau, x, y, s }) => <g>{[["#fff", "BILL"], ["#ff7ab8", "KẸO"], ["#8a5a3a", "BÔNG"], ["#ffd45e", "XU"], ["#9ad0ff", "VÉ"]].map(([c, t], k) => { const ang = -Math.PI / 2 + (k - 2) * 0.55; const v = 700 + k * 40; const px = x + Math.cos(ang) * v * tau; const py = y + Math.sin(ang) * v * tau + 0.5 * 2600 * tau * tau; return <g key={k} transform={`translate(${px} ${py}) rotate(${tau * 400 * (k % 2 ? 1 : -1)}) scale(${s})`}><rect x="-44" y="-30" width="88" height="60" rx="8" fill={c} {...S} /><text textAnchor="middle" y="9" fontFamily={FONT} fontWeight={900} fontSize="22" fill="#333">{t}</text></g>; })}</g> },
  smoke: { layer: "front", C: ({ tau, x, y }) => <g>{[0, 1, 2].map((k) => { const p = Math.min(1, tau / 1.4 + k * 0.05); return <ellipse key={k} cx={x + Math.sin(p * 7 + k) * 24} cy={y - p * 240 - k * 30} rx={10 + p * 30} ry={20 + p * 40} fill="#ddd" opacity={0.7 * (1 - p)} />; })}</g> },
  cake: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="90" rx="250" ry="40" fill="#fff" {...S} /><path d="M-190 90 V-40 Q0 -100 190 -40 V90 Q0 150 -190 90Z" fill="#ffd9ec" {...S} /><path d="M-190 -40 Q-140 10 -90 -30 Q-40 20 10 -30 Q60 20 110 -30 Q150 10 190 -40 Q0 -100 -190 -40Z" fill="#fff" {...S} /><rect x="-10" y="-120" width="20" height="70" rx="6" fill="#7ec8ff" {...S} />{tau < 1.2 ? <ellipse cx="0" cy="-140" rx={9 + Math.sin(tau * 18) * 2} ry="22" fill="#ffb02e" /> : null}<T y={60} size={40} fill="#e84a8a" stroke="#fff" sw={5}>1</T></g> },
  giftBow: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x} ${y + Math.sin(tau * 6) * 3}) scale(${s})`}><path d="M0 0 L-90 -50 Q-120 0 -90 40Z M0 0 L90 -50 Q120 0 90 40Z" fill="#ff4a6a" {...S} /><circle r="24" fill="#d92a4a" {...S} /><path d="M-8 20 L-30 90 M8 20 L30 90" stroke="#ff4a6a" strokeWidth="14" strokeLinecap="round" /></g> },
  heartBreak: { layer: "front", C: ({ tau, x, y, s }) => { const p = ease((tau - 0.15) / 0.5); const sp = tau > 0.15 ? p * 70 : 0; return <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`translate(${-sp} ${sp * 0.6}) rotate(${-p * 18})`}><path d="M0 120 C-170 -10 -110 -150 0 -70 L-20 -10 L25 40 L-10 120Z" fill="#ff3a5a" {...S} /></g><g transform={`translate(${sp} ${sp * 0.6}) rotate(${p * 18})`}><path d="M0 120 L10 120 L-10 40 L35 -10 L0 -70 C110 -150 170 -10 0 120Z" fill="#ff3a5a" {...S} /></g></g>; } },
  food: { layer: "front", C: ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-230" y="-30" width="190" height="130" rx="10" fill="#e8b866" {...S} /><polygon points="-210,-20 -140,-110 -70,-20" fill="#ffd45e" {...S} /><circle cx="-160" cy="-50" r="12" fill="#e84a4a" /><g transform="translate(90 20)">{[-40, -15, 10, 35].map((k) => <rect key={k} x={k} y={-110} width="18" height="120" rx="4" fill="#ffd45e" {...S} strokeWidth={4} />)}<path d="M-60 -10 H80 L66 110 H-46Z" fill="#e84a4a" {...S} /></g><g transform="translate(250 30)"><path d="M-50 -90 H50 L38 110 H-38Z" fill="#fff" fillOpacity="0.85" {...S} /><rect x="-12" y="-170" width="14" height="90" fill="#ff5a8a" /></g></g> },
  plates: { layer: "front", C: ({ x, y, s, a = "6" }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: Number(a) }).map((_, i) => <ellipse key={i} cx={Math.sin(i * 2) * 6} cy={-i * 34} rx="150" ry="30" fill="#fff" {...S} />)}</g> },
  bill: { layer: "front", C: ({ tau, x, y, s, a = "450K" }) => { const len = Math.min(900, tau * 1500); return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-80" y="0" width="160" height={len} fill="#fffef6" {...S} strokeWidth={5} />{len > 120 && <T y={80} size={46} fill="#d93a3a" stroke="#fff" sw={0}>{a}</T>}{Array.from({ length: Math.floor(len / 70) }).map((_, i) => <line key={i} x1="-50" x2="50" y1={130 + i * 70} y2={130 + i * 70} stroke="#bbb" strokeWidth="6" />)}</g>; } },
  thermo: { layer: "front", C: ({ x, y, s }) => <g transform={`translate(${x} ${y}) rotate(-20) scale(${s})`}><rect x="-130" y="-16" width="260" height="32" rx="16" fill="#fff" {...S} /><circle cx="-130" cy="0" r="26" fill="#ff4a4a" {...S} /><rect x="-120" y="-6" width="150" height="12" rx="6" fill="#ff4a4a" /></g> },
  controller: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x} ${y + Math.sin(tau * 24) * 3}) scale(${s})`}><path d="M-170 -40 Q-190 90 -120 90 Q-80 90 -50 30 H50 Q80 90 120 90 Q190 90 170 -40 Q100 -80 0 -70 Q-100 -80 -170 -40Z" fill="#3a3a5a" {...S} /><circle cx="-100" cy="-10" r="26" fill="#222" /><circle cx="100" cy="-30" r="16" fill="#ff5a5a" /><circle cx="130" cy="0" r="16" fill="#5aff7a" /><circle cx="70" cy="0" r="16" fill="#5a9aff" /></g> },
  ladder: { layer: "back", C: ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-70, 70].map((k) => <rect key={k} x={k - 12} y="-420" width="24" height="800" rx="8" fill="#e6a85a" {...S} />)}{[-330, -190, -50, 90, 230].map((k) => <rect key={k} x="-70" y={k} width="140" height="20" rx="6" fill="#e6a85a" {...S} />)}</g> },
  toolPile: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-150" y="-30" width="300" height="110" rx="16" fill="#e84a4a" {...S} /><rect x="-60" y="-70" width="120" height="50" rx="10" fill="#8a96a8" {...S} /><rect x="-120" y="-120" width="24" height="100" fill="#a9763f" {...S} transform={`rotate(${-20 + Math.sin(tau * 5) * 3})`} /></g> },
  nailFly: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x + tau * 420} ${y - tau * 520 + 2400 * tau * tau}) rotate(${tau * 700}) scale(${s})`}><rect x="-4" y="-36" width="8" height="64" fill="#bbb" {...S} strokeWidth={3} /><rect x="-16" y="-42" width="32" height="10" rx="4" fill="#999" {...S} strokeWidth={3} /></g> },
  catIcons: { layer: "front", C: ({ tau, x, y, s }) => <g>{[0, 1, 2, 3].map((k) => { const p = (tau * 0.4 + k * 0.25) % 1; return <g key={k} opacity={1 - p} transform={`translate(${x + (k - 1.5) * 150} ${y - p * 300}) scale(${s})`}><circle r="38" fill="#ffd45e" {...S} strokeWidth={5} /><polygon points="-34,-20 -30,-58 -8,-36" fill="#ffd45e" {...S} strokeWidth={5} /><polygon points="34,-20 30,-58 8,-36" fill="#ffd45e" {...S} strokeWidth={5} /><circle cx="-14" cy="-4" r="5" fill={LINE} /><circle cx="14" cy="-4" r="5" fill={LINE} /></g>; })}</g> },
  pan: { layer: "front", C: ({ tau, x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx="220" ry="60" fill="#3a3a4a" {...S} /><ellipse cy="-6" rx="180" ry="42" fill="#555" /><ellipse cx={-30 + Math.sin(tau * 4) * 4} cy="-8" rx="62" ry="30" fill="#fff" {...S} strokeWidth={5} /><circle cx={-30 + Math.sin(tau * 4) * 4} cy="-10" r="20" fill="#ffc83a" /><rect x="210" y="-14" width="200" height="28" rx="12" fill="#6b3a2a" {...S} /></g> },
};

export const activeEvents = (evs: Ev[], t: number) => evs.filter((e) => t >= e.t && FX[e.n]);
export const rnd = random;
