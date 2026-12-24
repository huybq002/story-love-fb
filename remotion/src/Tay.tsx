import React from "react";
import { getInputProps } from "remotion";

// Mot cho ve tay duy nhat cho video ngan (tay buong o CharOtter, tay cam do o Video).
// kieu: a = que manh dan truoc bung (cu); b = que manh moc tu vai, buong ngoai than; c = ong tay co mau, lien ban tay; d = que manh, hai tay chap truoc bung.
export type KieuTay = "a" | "b" | "c" | "d";
export const KIEU_TAY = ((getInputProps() as { tay?: KieuTay }).tay ?? "a") as KieuTay;
const LINE = "#6b3a2a";

type N = { d: string; x: number; y: number; mau: string; sc?: number; kieu?: KieuTay; vien?: string };
export const NetTay: React.FC<N> = ({ d, x, y, mau, sc = 1, kieu = KIEU_TAY, vien = LINE }) => kieu === "c"
  ? <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={vien} strokeWidth={46 * sc} /><path d={d} stroke={mau} strokeWidth={30 * sc} /></g>
  : <g><path d={d} fill="none" stroke={vien} strokeWidth={12 * sc} strokeLinecap="round" /><circle cx={x} cy={y} r={22 * sc} fill={mau} stroke={vien} strokeWidth={8 * sc} /></g>;

/** Tay buong, toa do trong than; s = -1 trai, 1 phai; a = goc vung them. */
export const TayBuong: React.FC<{ s: number; a: number; mau: string; vien: string }> = ({ s, a, mau, vien }) => {
  const k = KIEU_TAY, [vx, vy, cx, cy, x, y] = k === "b" ? [112, 222, 168, 262, 150, 326] : k === "c" ? [108, 226, 158, 268, 142, 326] : [108, 222, 150, 300, 25, 322];
  return <g transform={`rotate(${a * (k === "d" ? 0.25 : 1)} ${s * vx} ${vy})`}><NetTay d={`M${s * vx} ${vy} Q${s * cx} ${cy} ${s * x} ${y}`} x={s * x} y={y} mau={mau} vien={vien} /></g>;
};
