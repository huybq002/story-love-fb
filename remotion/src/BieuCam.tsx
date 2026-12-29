// Lop bieu cam nang cap (mieng theo cam xuc, dau hieu kieu truyen tranh, tai cup). Mat giu nguyen kieu cu.
// Mac dinh BAT cho video ngan (nguoi dung chot); tat bang --props='{"bieu":false}'. Phim dai chua dung. Toan bo suy ra tu pose co san nen kich ban cu khong phai sua.
import React from "react";
import type { Pose } from "./rig";

const LINE = "#6b3a2a";
const L = { stroke: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

export type Cam = "gian" | "quat" | "buon" | "hoang" | "ngac" | "ngai" | "khoai" | "nghi" | "tinhbo" | "xin" | "khoc" | "ngaytho";

/** Cam xuc troi nhat va do manh 0..1 (null = binh thuong). */
export const camXuc = (p: Pose, ngu: boolean): [Cam, number] | null => {
  if (ngu) return null;
  const h = Math.min(1, p.lid * 2), mo = 1 - h, w = p.wide, hp = p.happy, cr = p.cry;
  const ds: [Cam, number][] = [
    ["gian", p.angry * (1 - w)], ["quat", p.angry * w], ["buon", h * p.worry], ["hoang", w * p.worry], ["ngac", w * p.up],
    ["ngai", hp * p.worry], ["khoai", hp * p.up], ["nghi", h * p.up], ["khoc", cr * p.worry],
    ["tinhbo", h * (1 - p.angry) * (1 - p.worry) * (1 - p.up) * (1 - hp) * (1 - cr)],
    ["xin", p.worry * mo * (1 - w) * (1 - hp) * (1 - cr)], ["ngaytho", p.up * mo * (1 - w) * (1 - hp) * (1 - cr)],
  ];
  const top = ds.reduce((a, b) => (b[1] > a[1] ? b : a));
  return top[1] > 0.35 ? [top[0], Math.min(1, top[1])] : null;
};

/** Mieng khi khong noi. */
export const MiengCam: React.FC<{ cam: Cam }> = ({ cam }) => {
  const toi = "#8f2d38", luoi = "#ff7f8f";
  switch (cam) {
    case "gian": return <path d="M-30 98 Q-4 68 30 92" {...L} strokeWidth={10} />;
    case "quat": return <g><path d="M-52 82 Q0 70 52 82 Q46 126 0 126 Q-46 126 -52 82Z" fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d="M-48 101 H48 M-18 80 V122 M18 80 V122" {...L} strokeWidth={5} /></g>;
    case "buon": return <path d="M-32 104 Q0 70 32 104" {...L} strokeWidth={9} />;
    case "hoang": return <path d="M-48 92 q12 -20 24 0 t24 0 t24 0 t24 0" {...L} strokeWidth={8} />;
    case "ngac": return <ellipse cx={0} cy={98} rx={20} ry={26} fill={toi} stroke={LINE} strokeWidth={7} />;
    case "ngai": return <path d="M-42 84 q14 18 28 4 t28 0 t28 -4" {...L} strokeWidth={8} />;
    case "khoai": return <g><path d="M-48 76 Q0 86 48 76 Q42 138 0 138 Q-42 138 -48 76Z" fill={toi} stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d="M-26 122 Q0 100 26 122 Q14 134 0 134 Q-14 134 -26 122Z" fill={luoi} /></g>;
    case "nghi": return <path d="M-24 100 Q2 94 30 78" {...L} strokeWidth={9} />;
    case "tinhbo": return <path d="M-28 90 H28" {...L} strokeWidth={9} />;
    case "xin": return <g><path d="M-20 92 Q-10 80 0 90 Q10 80 20 92" {...L} strokeWidth={7} /><path d="M-10 108 Q0 100 10 108" {...L} strokeWidth={6} /></g>;
    case "khoc": return <g><path d="M-46 118 Q-40 74 0 74 Q40 74 46 118 q-12 -10 -23 0 t-23 0 t-23 0 t-23 0Z" fill={toi} stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>;
    case "ngaytho": return <g><path d="M8 88 q-2 30 14 30 q18 0 12 -34Z" fill={luoi} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-24 80 Q-12 94 0 80 Q12 94 36 80" {...L} strokeWidth={7} /></g>;
  }
};

const Sao: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path transform={`translate(${x} ${y})`} d={`M0 ${-r} Q${r * 0.18} ${-r * 0.18} ${r} 0 Q${r * 0.18} ${r * 0.18} 0 ${r} Q${-r * 0.18} ${r * 0.18} ${-r} 0 Q${-r * 0.18} ${-r * 0.18} 0 ${-r}Z`} fill="#ffd84a" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
);
const Chu: React.FC<{ t: string; x: number; y: number; flip: boolean; mau: string }> = ({ t, x, y, flip, mau }) => (
  <text transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} textAnchor="middle" fontSize={150} fontWeight={900} fontFamily="'Baloo 2', sans-serif" fill={mau} stroke={LINE} strokeWidth={14} paintOrder="stroke">{t}</text>
);

/** Dau hieu ve de len dau. f = so khung hinh (de nhap nhay, rung). */
export const DauHieu: React.FC<{ cam: Cam; k: number; f: number; flip: boolean }> = ({ cam, k, f, flip }) => {
  const nhip = 1 + Math.sin(f * 0.45) * 0.08, s = k * nhip;
  const gan = (x: number, y: number, co: number) => (
    <g transform={`translate(${x} ${y}) scale(${co * s})`}>
      {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M12 -46 Q14 -14 46 -12" fill="none" stroke="#e5304a" strokeWidth={17} strokeLinecap="round" />)}
    </g>
  );
  const soc = (x: number, mau: string) => (
    <g opacity={k} stroke={mau} strokeWidth={11} strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + i * 30} ${-178 + Math.abs(i - 1.5) * 8} v${52 - Math.abs(i - 1.5) * 8}`} />)}</g>
  );
  const giot = (x: number, y: number) => <path transform={`translate(${x} ${y + (f % 30) * 1.2}) scale(${k * 1.5})`} d="M0 -34 Q26 6 0 20 Q-26 6 0 -34Z" fill="#9ad8ff" stroke="#4a90c0" strokeWidth={5} />;
  const ma = (co: number) => [-1, 1].map((d) => <g key={d} opacity={k}>
    <ellipse cx={d * 150} cy={72} rx={62 * co} ry={34 * co} fill="#ff6f8d" opacity={0.6} />
    <path d={`M${d * 150 - 32} 84 l14 -26 M${d * 150 - 6} 84 l14 -26 M${d * 150 + 20} 84 l14 -26`} stroke="#d9405f" strokeWidth={7} strokeLinecap="round" />
  </g>);
  switch (cam) {
    case "gian": return gan(158, -138, 1);
    case "quat": return <g transform={`translate(${Math.sin(f * 2) * 5} 0)`}>{gan(162, -142, 1.35)}{soc(-175, "#e5304a")}</g>;
    case "buon": return soc(-170, "#5a6ab8");
    case "hoang": return <>{soc(-165, "#4a90c0")}{giot(198, -112)}{giot(-214, -40)}</>;
    case "ngac": return <g opacity={k}><Chu t="!" x={188} y={-150} flip={flip} mau="#ffd84a" /></g>;
    case "nghi": return <g opacity={k}><Chu t="?" x={188} y={-150 + Math.sin(f * 0.2) * 8} flip={flip} mau="#8fd0ff" /></g>;
    case "ngai": return <>{ma(1)}{giot(194, -116)}</>;
    case "khoai": return <g opacity={k}><Sao x={-222} y={-140} r={40 * nhip} /><Sao x={226} y={-112} r={30 * (2 - nhip)} /><Sao x={172} y={-196} r={22 * nhip} /></g>;
    case "xin": return <>{[-1, 1].map((d) => <g key={d} opacity={k}>
      <circle cx={d * 74 + 14} cy={14} r={8} fill="#fff" />
      <path d={`M${d * 74 - 40} 44 Q${d * 74} ${66 + Math.sin(f * 0.5) * 3} ${d * 74 + 40} 44`} fill="none" stroke="#8fd0ff" strokeWidth={11} strokeLinecap="round" />
    </g>)}<Sao x={212} y={-128} r={24 * nhip} /></>;
    case "tinhbo": return <g opacity={k}>{[0, 1, 2].map((i) => (Math.floor(f / 7) % 4 >= i ? <circle key={i} cx={128 + i * 50} cy={-196} r={17} fill="#fff" stroke={LINE} strokeWidth={7} /> : null))}</g>;
    case "ngaytho": return <Sao x={206} y={-136} r={22 * nhip} />;
    default: return null;
  }
};
