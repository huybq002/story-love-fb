import React from "react";
import { continueRender, delayRender, getInputProps, staticFile } from "remotion";

/** LOP HINH DEP dung chung cho video ngan: bong do, anh sang, phong chu, mat go.
 *  Xuat lai theo net phang cu: npx remotion render ... --props='{"dep":false}'. Mat va tay nhan vat KHONG doi o day. */
export const DEP = (getInputProps() as { dep?: boolean }).dep !== false;
export const FONT = DEP ? "'Baloo 2', Arial, sans-serif" : "Arial, 'Segoe UI', sans-serif";
const TOI = "#4a1e30";   // mau bong: do nau, khong dung den

let daTai = false;
/** Phong Baloo 2 (giay phep OFL, co du dau tieng Viet) nam trong public/font. */
export const taiPhong = () => {
  if (daTai || !DEP || typeof document === "undefined") return; daTai = true;
  const h = delayRender("phong chu");
  Promise.all([["latin", "U+0000-00FF,U+2013-2026,U+2665"], ["latin-ext", "U+0100-0101,U+0104-010F,U+0112-0127"], ["vietnamese", "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0323,U+1EA0-1EF9"]].map(([ten, vung]) =>
    new FontFace("Baloo 2", `url(${staticFile(`font/baloo-2-${ten}-800-normal.woff2`)}) format('woff2')`, { weight: "400 900", unicodeRange: vung }).load().then((x) => document.fonts.add(x))
  )).catch((e) => console.error("Khong tai duoc phong chu", e)).finally(() => continueRender(h));
};

/** Khoi tron cho mot hinh: d = duong vien (dung lam khuon cat), [cx,cy,rx,ry] = vung sang; ngoai vung do la mang bong. */
export const Khoi3: React.FC<{ id: string; d: string; sang: [number, number, number, number]; bong?: number; bot?: React.ReactNode }> = ({ id, d, sang: [cx, cy, rx, ry], bong = 0.13, bot }) => <g>
  <clipPath id={`k3${id}`}><path d={d} /></clipPath>
  <g clipPath={`url(#k3${id})`}>
    <path fillRule="evenodd" fill={TOI} opacity={bong} d={`M-500 -500H500V700H-500Z M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`} />
    {bot}
  </g>
</g>;

/** Bong mo hat len vat phia sau nhan vat. */
export const BongSau: React.FC<{ id: string; x: number; y: number; sc: number }> = ({ id, x, y, sc }) => !DEP ? null : <g>
  <defs><radialGradient id={`bs${id}`}><stop offset="0.45" stopColor={TOI} stopOpacity={0.3} /><stop offset="1" stopColor={TOI} stopOpacity={0} /></radialGradient></defs>
  <ellipse cx={x + 20 * sc} cy={y + 34 * sc} rx={300 * sc} ry={262 * sc} fill={`url(#bs${id})`} />
</g>;

/** Mat go nhin tu tren xuong: van go, vet sang, mep ban, than ban co ngan keo. */
export const MatGo: React.FC<{ mau: string; vien: string; y: number }> = ({ mau, vien, y }) => {
  const id = `go${y}`, mep = y + 350;
  return <g>
    <defs>
      <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.2} /><stop offset="1" stopColor={TOI} stopOpacity={0.1} /></linearGradient>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={TOI} stopOpacity={0.34} /><stop offset="1" stopColor={TOI} stopOpacity={0} /></linearGradient>
    </defs>
    <rect y={y} width={1080} height={1920 - y} fill={mau} /><rect y={y} width={1080} height={350} fill={`url(#${id}a)`} />
    <g fill="none" stroke={TOI} strokeWidth={5} strokeLinecap="round" opacity={0.15}>
      <path d={`M-10 ${y + 92} Q180 ${y + 74} 330 ${y + 94} T700 ${y + 90} T1090 ${y + 84}`} />
      <path d={`M-10 ${y + 196} Q260 ${y + 214} 420 ${y + 192} T1090 ${y + 200}`} />
      <path d={`M-10 ${y + 300} Q200 ${y + 286} 520 ${y + 302} T1090 ${y + 296}`} />
      <path d={`M90 ${y + 146} q80 -26 160 0 q-80 26 -160 0Z M118 ${y + 146} h100 M810 ${y + 250} q80 -24 160 0 q-80 24 -160 0Z M838 ${y + 250} h104`} />
    </g>
    <path d={`M560 ${y + 16} L760 ${y + 16} L520 ${mep} L250 ${mep}Z M800 ${y + 16} L850 ${y + 16} L610 ${mep} L545 ${mep}Z`} fill="#fff" opacity={0.07} />
    <rect y={y} width={1080} height={70} fill={`url(#${id}b)`} />
    <rect x={-10} y={y - 8} width={1100} height={24} fill={vien} stroke="#6b3a2a" strokeWidth={6} />
    <rect x={-10} y={mep} width={1100} height={44} fill={vien} stroke="#6b3a2a" strokeWidth={7} /><rect y={mep + 8} width={1080} height={10} fill="#fff" opacity={0.3} />
    <rect y={mep + 48} width={1080} height={1920 - mep} fill={TOI} opacity={0.2} /><rect y={mep + 48} width={1080} height={60} fill={`url(#${id}b)`} />
    {[60, 560].map((x) => <g key={x}><rect x={x} y={mep + 90} width={460} height={400} rx={22} fill={mau} stroke="#6b3a2a" strokeWidth={7} /><circle cx={x + 230} cy={mep + 160} r={20} fill={vien} stroke="#6b3a2a" strokeWidth={6} /></g>)}
  </g>;
};

/** Giay dan tuong soc mo + vet nang xien. */
export const Tuong: React.FC<{ nang?: boolean }> = ({ nang }) => <g>
  {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 120 + 30} width={60} height={1240} fill="#fff" opacity={0.16} />)}
  {nang && <path d="M620 0 L860 0 L330 1240 L20 1240Z M930 0 L1010 0 L510 1240 L410 1240Z" fill="#fff6cf" opacity={0.3} />}
  <rect y={1010} width={1080} height={240} fill={TOI} opacity={0.08} /><rect y={1000} width={1080} height={14} fill="#fff" opacity={0.5} />
</g>;

/** Lop anh sang phu ca khung (duoi chu): am o goc tren trai, toi nhe bon goc. */
export const AnhSang: React.FC = () => !DEP ? null : <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", pointerEvents: "none" }}>
  <defs>
    <radialGradient id="asA" gradientUnits="userSpaceOnUse" cx={240} cy={360} r={1100}><stop offset="0" stopColor="#fff3cf" stopOpacity={0.1} /><stop offset="1" stopColor="#fff3cf" stopOpacity={0} /></radialGradient>
    <radialGradient id="asB" cx="0.5" cy="0.44" r="0.72"><stop offset="0.6" stopColor={TOI} stopOpacity={0} /><stop offset="1" stopColor={TOI} stopOpacity={0.26} /></radialGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#asA)" /><rect width="1080" height="1920" fill="url(#asB)" />
</svg>;
