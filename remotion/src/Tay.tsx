import React from "react";
import { getInputProps } from "remotion";

// Mot cho ve tay duy nhat cho video ngan (tay buong o CharOtter, tay cam do o Video).
// kieu: a = que manh dan truoc bung (MAC DINH, nguoi dung chot lai 24/12 sau khi thu c); b = que manh moc tu vai, buong ngoai than; c = ong tay co mau, lien ban tay, co tay ao theo trang phuc (da thu, nguoi dung bo); d = que manh, hai tay chap truoc bung.
export type KieuTay = "a" | "b" | "c" | "d";
export const KIEU_TAY = ((getInputProps() as { tay?: KieuTay }).tay ?? "a") as KieuTay;
const LINE = "#6b3a2a";

type N = { d: string; x: number; y: number; mau: string; sc?: number; kieu?: KieuTay; vien?: string; ao?: string; vai?: [number, number, number] };
/** ao = mau tay ao (khong mac do thi bo trong); vai = [x, y, phia -1|1] de xoa vien cho vai lien vao than. */
export const NetTay: React.FC<N> = ({ d, x, y, mau, sc = 1, kieu = KIEU_TAY, vien = LINE, ao, vai }) => kieu === "c"
  ? <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={vien} strokeWidth={46 * sc} /><path d={d} stroke={mau} strokeWidth={30 * sc} />
    {ao && <><path d={d} pathLength={1} stroke={ao} strokeWidth={30 * sc} strokeLinecap="butt" strokeDasharray="0.46 2" /><path d={d} pathLength={1} stroke={vien} strokeWidth={34 * sc} strokeLinecap="butt" strokeDasharray="0 0.44 0.055 2" /></>}
    {vai && <circle cx={vai[0] - vai[2] * 8 * sc} cy={vai[1] + 1 * sc} r={19 * sc} fill={ao ?? mau} />}
  </g>
  : <g><path d={d} fill="none" stroke={vien} strokeWidth={12 * sc} strokeLinecap="round" /><circle cx={x} cy={y} r={22 * sc} fill={mau} stroke={vien} strokeWidth={8 * sc} /></g>;

/** Tay buong, toa do trong than; s = -1 trai, 1 phai; a = goc vung them. */
export const TayBuong: React.FC<{ s: number; a: number; mau: string; vien: string; ao?: string; kieu?: KieuTay }> = ({ s, a, mau, vien, ao, kieu: k = KIEU_TAY }) => {
  const [vx, vy, cx, cy, x, y] = k === "b" ? [112, 222, 168, 262, 150, 326] : k === "c" ? [106, 228, 158, 268, 142, 326] : [108, 222, 150, 300, 25, 322];
  return <g transform={`rotate(${a * (k === "d" ? 0.25 : 1)} ${s * vx} ${vy})`}><NetTay kieu={k} d={`M${s * vx} ${vy} Q${s * cx} ${cy} ${s * x} ${y}`} x={s * x} y={y} mau={mau} vien={vien} ao={ao} vai={[s * vx, vy, s]} /></g>;
};
