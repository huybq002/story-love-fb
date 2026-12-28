import React from "react";
import { rc, ci, el, tx, heart, poly, LINE } from "./Sets";
import type { SetOut } from "./Sets";
import { BG, floor, win, plant, clock, quang, toi, W, H, FL, FSETS, handBox, chongBao } from "./FilmSets";
import { PROPS } from "./FilmProps";

/** Bối cảnh phim dài tập 5 "Ba ngày không Bo". Sàn y=800, khung 1920x1080. */
const mua = (f: number, n: number, x0: number, x1: number, y0: number, y1: number, o: number, xien = 26) => <g opacity={o}>
  {Array.from({ length: n }).map((_, i) => { const h = y1 - y0, y = y0 + ((rnd(i) * h + f * (26 + (i % 5) * 3)) % h), x = x0 + rnd(i + 500) * (x1 - x0); return <line key={i} x1={x} y1={y} x2={x - xien} y2={Math.min(y1, y + 70)} stroke="#d8ecff" strokeWidth="5" strokeLinecap="round" />; })}</g>;
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const khungCua = (x: number, y: number, w: number, h: number, kids: React.ReactNode) => <g>{rc(x - 14, y - 14, w + 28, h + 28, "#f4ead6", 10)}
  <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{kids}</svg>{rc(x, y, w, h, "none", 0, 6)}</g>;
const xom = (w: number, h: number, c: string[], den = false) => <>{Array.from({ length: 7 }).map((_, i) => { const a = h * (0.35 + ((i * 37) % 30) / 100); return <g key={i}><rect x={i * w / 6 - 40} y={h - a} width={w / 6 - 10} height={a} fill={c[i % c.length]} />{den && (i % 2 ? null : <rect x={i * w / 6 - 14} y={h - a + 26} width="30" height="34" fill="#ffdf8a" />)}</g>; })}</>;
const chen = (x: number, y: number, com = true) => <g>{com && el(x, y - 40, 42, 26, "#fffdf6", 5)}<path d={`M${x - 52} ${y - 40} H${x + 52} Q${x + 44} ${y} ${x + 20} ${y} H${x - 20} Q${x - 44} ${y} ${x - 52} ${y - 40}Z`} fill="#8ac8e8" stroke={LINE} strokeWidth="7" strokeLinejoin="round" /></g>;
const dua = (x: number, y: number) => <g>{[0, 14].map((d) => <line key={d} x1={x + d} y1={y - 6} x2={x + 90 + d} y2={y - 16} stroke="#8a4a22" strokeWidth="8" strokeLinecap="round" />)}</g>;
const khoiBoc = (x: number, y: number, f: number, c = "#fff", o = 0.75) => <>{[-34, 0, 34].map((d, i) => <path key={i} d={`M${x + d} ${y} q-18 -30 4 -56 q18 -24 0 -52`} fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" opacity={o * (0.6 + 0.4 * Math.sin(f * 0.15 + i))} transform={`translate(0 ${Math.sin(f * 0.1 + i) * 7})`} />)}</>;
const noiCa = (x: number, y: number, f: number) => <g>{khoiBoc(x, y - 92, f)}{rc(x - 92, y - 70, 184, 70, "#8a4a2a", 18, 8)}{rc(x - 116, y - 56, 26, 18, "#6a3418", 6, 5)}{rc(x + 90, y - 56, 26, 18, "#6a3418", 6, 5)}{el(x, y - 70, 92, 22, "#b8622a", 7)}{el(x - 10, y - 74, 50, 12, "#e8944a", 5)}{poly(`${x + 36},${y - 74} ${x + 66},${y - 88} ${x + 66},${y - 62}`, "#e8944a", 5)}{[[-40, -80], [20, -84], [50, -70]].map(([a, b], i) => ci(x + a, y + b, 6, "#e83a2a", 3))}</g>;
const banAn = (x: number, w: number, y = 668) => <>{rc(x, y, w, 34, "#f4ead6", 10)}{rc(x + 50, y + 34, 40, 118, "#8a5a3a", 4)}{rc(x + w - 90, y + 34, 40, 118, "#8a5a3a", 4)}</>;
const lich = (x: number, y: number) => <g>{rc(x, y, 190, 220, "#fff", 8, 8)}{rc(x, y, 190, 58, "#d8404a", 8, 8)}{tx(x + 95, y + 42, 34, "THÁNG 12", "#fff", "#8a1a22")}<path transform={`translate(${x + 95} ${y + 142}) scale(2.2)`} d="M0 26 C-40 -4 -26 -34 0 -14 C26 -34 40 -4 0 26Z" fill="none" stroke="#ff4a7a" strokeWidth="4" />{[-58, 58].map((d) => [100, 140, 180].map((e) => <rect key={d + "" + e} x={x + 95 + d - 10} y={y + e - 10} width="20" height="14" fill="#c8bca8" />))}</g>;

/* ---- bếp nhà */
const bepDemNen = (f: number) => FSETS.bep_dem(f).back;
const bep_com = (f: number): SetOut => ({ back: <>{bepDemNen(f)}{rc(1300, 470, 190, 22, "#a86a44", 8)}{[1312, 1390, 1462].map((x) => rc(x, 490, 16, 310, "#a86a44", 4, 5))}</>, front: <>{banAn(560, 1000)}{chen(760, 668)}{dua(840, 668)}{chen(1330, 668)}{dua(1410, 668)}</> });
const bep_com5 = (f: number): SetOut => ({ back: bep_com(f).back, front: <>{banAn(560, 1000)}{chen(760, 668)}{dua(840, 668)}</> });
const bep_gao = (f: number): SetOut => ({ back: bepDemNen(f), front: <>{Array.from({ length: 64 }).map((_, i) => { const x = 440 + rnd(i) * 1080, y = 836 + rnd(i + 99) * 46; return <ellipse key={i} cx={x} cy={y} rx="10" ry="4.5" transform={`rotate(${rnd(i + 7) * 180} ${x} ${y})`} fill="#fffdf4" stroke="#b89a6a" strokeWidth="2.5" />; })}</> });
const baoNen = (f: number) => <>{FSETS.kitchen2(f).back}{khungCua(220, 150, 300, 260, <><rect width="300" height="260" fill="#5a6a86" />{xom(300, 260, ["#46546e", "#3e4a64"])}{mua(f, 34, 0, 340, -40, 300, 0.85, 60)}</>)}<g transform="translate(1275 292) scale(0.92)">{lich(0, 0)}</g>{toi(0.2, "#1a2444")}</>;
const bep_bao = (f: number): SetOut => ({ back: baoNen(f), front: <>{banAn(620, 1080)}{noiCa(1160, 668, f)}{chen(960, 668)}{chen(1390, 668)}{dua(1460, 668)}</> });
const bep_tat = (f: number): SetOut => { const o = f < 6 ? 0.2 : f < 10 ? 0.75 : f < 14 ? 0.3 : 0.66; return { back: baoNen(f), front: <>{banAn(620, 1080)}{noiCa(1160, 668, f)}{chen(960, 668)}{chen(1390, 668)}{dua(1460, 668)}{toi(o, "#0a0e2c")}{f > 14 && quang("btq", 520, 420, 620, "#a8c4ff", 0.3)}</> }; };

/* ---- nhà trọ: phòng nhỏ, giường đơn, đèn đường ngoài cửa sổ */
const troNen = (f: number) => <>
  <BG id="nt" a="#3e4a62" b="#566078" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={i * 260 + 60} x2={i * 260 + 60} y1="0" y2={FL} stroke="#4a546c" strokeWidth="6" />)}{khungCua(1260, 130, 400, 300, <><rect width="400" height="300" fill="#141a3e" />{xom(400, 300, ["#2a3058", "#343a66"], true)}<g opacity={f % 90 < 6 ? 0.3 : 1}><rect x="30" y="24" width="250" height="66" rx="10" fill="#0e1230" stroke="#ff6aa0" strokeWidth="5" />{tx(155, 72, 42, "NHÀ TRỌ", "#ff9ac0", "#0e1230")}</g></>)}
  {rc(180, 170, 220, 160, "#7a8498", 8)}{poly("190,320 260,230 310,290 340,250 390,320", "#5a9a7a", 5)}
  {floor("#6a5a5a", "#584a4a")}
  {rc(1500, 560, 190, 240, "#8a6a4a", 8)}{rc(1580, 460, 30, 100, "#6a4a30", 5)}{poly("1516,470 1674,470 1644,370 1546,370", "#ffd890", 7)}{quang("ntq", 1595, 440, 760, "#ffcf8a", 0.55)}
  {rc(260, 470, 60, 330, "#6a4a30", 10)}{rc(300, 610, 1060, 190, "#8a94a8", 14)}{rc(300, 590, 1060, 70, "#e8ecf2", 18)}{rc(330, 540, 250, 74, "#fff", 26)}{rc(1330, 540, 50, 260, "#6a4a30", 10)}</>;
const nha_tro = (f: number): SetOut => ({ back: troNen(f) });
const phongDem = (f: number) => <>{FSETS.bedroom(f).back}</>;
/* hai khung: trái là phòng trọ (x thật 700..1334), phải là phòng ngủ ở nhà */
const nua = (x: number, vx: number, kids: React.ReactNode) => <svg x={x} y={0} width={954} height={H} viewBox={`${vx} 0 954 ${H}`}>{kids}</svg>;
const hai_khung = (f: number): SetOut => ({ back: <>{nua(0, 760, troNen(f))}{nua(966, 90, phongDem(f))}</>, front: <>{rc(952, -20, 16, H + 40, "#fff", 0, 6)}</> });
const ngu_dem = (f: number): SetOut => ({ back: phongDem(f) });

/* ---- chốt bảo vệ: phòng nhỏ có cửa kính ngó ra xóm, cái loa, bếp ga */
type Chot = { dem?: boolean; bao?: boolean; den?: boolean; bep?: number };
export const mayLoa = (x: number, y: number, den: boolean, f: number) => <g>{rc(x, y - 110, 230, 110, "#4a5468", 10, 8)}{ci(x + 58, y - 55, 34, "#2a303e", 6)}{ci(x + 58, y - 55, 14, "#6a7488", 4)}{[0, 1].map((i) => ci(x + 128 + i * 36, y - 34, 11, "#c8ccd8", 4))}{den && ci(x + 176, y - 78, 34 + Math.sin(f * 0.3) * 6, "#ff4a3a55", 0)}{ci(x + 176, y - 78, 15, den ? "#ff3a2a" : "#5a2a2a", 5)}{rc(x + 108, y - 90, 44, 24, "#1a1a22", 4, 3)}</g>;
const chot = (f: number, o: Chot): SetOut => ({ back: <>
  <BG id={`ch${o.dem ? 1 : o.bao ? 2 : 0}`} a={o.dem ? "#3a4668" : o.bao ? "#7a8aa0" : "#cfe4ea"} b={o.dem ? "#4e5a7c" : o.bao ? "#94a2b4" : "#e8f0e4"} />
  {khungCua(560, 120, 860, 360, <><rect width="860" height="360" fill={o.dem ? "#12183c" : o.bao ? "#56657e" : "#bfe6ff"} />{o.dem && ci(720, 80, 38, "#fff6c0", 0)}{xom(860, 360, o.dem ? ["#2a3058", "#38406a"] : o.bao ? ["#46546e", "#3e4a64"] : ["#e8b88a", "#d8a0a0", "#a8c8d8"], o.dem)}
    <rect y="318" width="860" height="42" fill={o.dem ? "#30345a" : o.bao ? "#4a5468" : "#d8c8a8"} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 100} y="276" width="100" height="26" fill={i % 2 ? "#fff" : "#e84a3a"} stroke={LINE} strokeWidth="4" />)}
    {o.bao && mua(f, 60, 0, 920, -40, 400, 0.85, 90)}</>)}
  {rc(985, 120, 14, 360, "#f4ead6", 0, 5)}
  {rc(120, 150, 330, 170, "#2a3a6a", 12)}{tx(285, 226, 46, "CHỐT", "#ffd45e", "#141c3a")}{tx(285, 284, 46, "BẢO VỆ", "#ffd45e", "#141c3a")}
  {rc(1520, 200, 300, 18, "#8a5a3a", 5)}{[0, 1, 2].map((i) => <g key={i}>{rc(1560 + i * 90, 218, 10, 26, "#8a96a8", 2, 3)}{ci(1565 + i * 90, 262, 22, "none", 7)}</g>)}
  {floor(o.dem ? "#5a5464" : "#b8a890", o.dem ? "#4a4454" : "#a09078")}
  {o.dem && quang("chq", 960, 300, 900, "#ffd890", 0.35)}{o.dem && <>{rc(956, 0, 8, 60, LINE, 0, 0)}{poly("900,110 1020,110 990,56 930,56", "#e8f0f4", 7)}</>}
  {rc(90, 610, 420, 26, "#a87848", 8)}{rc(120, 636, 26, 164, "#7a5230", 4, 5)}{rc(454, 636, 26, 164, "#7a5230", 4, 5)}{mayLoa(180, 610, !!o.den, f)}{rc(420, 560, 40, 50, "#1a1a22", 6, 4)}<path d="M440 560 Q450 500 490 480" fill="none" stroke={LINE} strokeWidth="9" />{ci(496, 474, 20, "#3a3a46", 6)}
</>, front: o.bep ? <g>{rc(740, 690, 620, 30, "#c99a5a", 8)}{rc(770, 720, 40, 100, "#8a5a3a", 4)}{rc(1290, 720, 40, 100, "#8a5a3a", 4)}
  {rc(900, 654, 220, 36, "#5a6478", 8, 7)}{ci(1086, 672, 9, "#e8504a", 3)}{o.bep !== 3 && [-50, -20, 10, 40].map((d, i) => <path key={d} d={`M${1000 + d} 654 q-10 -14 0 -${22 + Math.sin(f * 0.5 + i) * 5} q10 12 0 22Z`} fill="#4aa8ff" />)}
  {rc(900, 540, 200, 98, o.bep >= 2 ? "#4a4644" : "#c8d0da", 18, 8)}{rc(872, 562, 30, 20, "#3a3a46", 6, 5)}{rc(1098, 562, 30, 20, "#3a3a46", 6, 5)}{el(1000, 542, 100, 22, o.bep >= 2 ? "#2a2422" : "#fffaf0", 7)}{khoiBoc(1000, 516, f, o.bep >= 2 ? "#3a3436" : "#fff", o.bep >= 2 ? 0.8 : 0.5)}{o.bep === 2 && [0, 1, 2, 3].map((i) => { const k = ((f * 2.4 + i * 90) % 340) / 340, x = 1000 + Math.sin(f * 0.05 + i * 2) * 40, y = 450 - k * 340, r = 26 + k * 40; return <g key={i} opacity={0.55 * (1 - k * 0.7)} fill="#3a3436"><circle cx={x} cy={y} r={r} /><circle cx={x - r} cy={y + r * 0.4} r={r * 0.7} /><circle cx={x + r} cy={y + r * 0.35} r={r * 0.75} /></g>; })}</g> : undefined });
const chot_dem = (f: number) => chot(f, { dem: true, den: true });
const chot_dem_tat = (f: number) => chot(f, { dem: true });
const chot_chao = (f: number) => chot(f, { bep: 1 });
const chot_khet = (f: number) => chot(f, { bep: 2 });
const chot_nguoi = (f: number) => chot(f, { bep: 3 });
const chot_bao = (f: number) => chot(f, { bao: true, den: true });
const chot_bao_tat = (f: number) => chot(f, { bao: true });

/* ---- buồng Bà Tư: giường bên trái, cửa sổ, gầm giường giấu báo */
type Buong = { dem?: boolean; mo?: boolean; gio?: number; bao?: number };
const buong = (f: number, o: Buong): SetOut => ({ back: <>
  <BG id={o.dem ? "bt1" : "bt2"} a={o.dem ? "#4e3a4a" : "#f6dcc0"} b={o.dem ? "#6a4a52" : "#f0c8a8"} />
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [0, 1, 2].map((j) => <g key={i + "_" + j} opacity={o.dem ? 0.25 : 0.55}>{ci(130 + i * 240 + (j % 2) * 120, 120 + j * 230, 14, "#e88a7a", 0)}{[0, 1, 2, 3].map((k) => ci(130 + i * 240 + (j % 2) * 120 + Math.cos(k * 1.57) * 18, 120 + j * 230 + Math.sin(k * 1.57) * 18, 9, "#fff0d8", 0))}</g>))}
  {khungCua(1180, 130, 420, 330, <><rect width="420" height="330" fill={o.dem ? "#12183c" : "#bfe6ff"} />{o.dem && ci(330, 70, 32, "#fff6c0", 0)}{xom(420, 330, o.dem ? ["#2a3058", "#38406a"] : ["#e8b88a", "#a8c8d8", "#d8a0a0"], o.dem)}</>)}
  {o.mo ? <>{poly("1166,116 1040,160 1040,500 1166,474", "#d8a878", 8)}{poly("1614,116 1740,160 1740,500 1614,474", "#d8a878", 8)}{[0, 1, 2].map((i) => <path key={i} d={`M${1120 - ((f * 9 + i * 130) % 500)} ${230 + i * 90} q-50 -26 -90 0 t-90 0`} fill="none" stroke="#dfeaff" strokeWidth="8" strokeLinecap="round" opacity="0.6" />)}</> : <>{rc(1384, 130, 14, 330, "#f4ead6", 0, 5)}{rc(1180, 288, 420, 14, "#f4ead6", 0, 5)}</>}
  {o.gio !== undefined && clock(890, 200, 92, o.gio, o.dem)}
  {floor(o.dem ? "#6a4a42" : "#c8946a", o.dem ? "#583c36" : "#b07e56")}
  {o.dem && <>{rc(60, 590, 120, 210, "#8a5a3a", 8)}{poly("70,500 170,500 152,420 88,420", "#ffd890", 7)}{rc(110, 500, 20, 90, "#6a4a30", 4, 5)}{quang("btq5", 120, 470, 900, "#ffcf8a", 0.6)}</>}
  {rc(200, 380, 60, 420, "#8a4a34", 14)}{rc(230, 430, 900, 260, "#a8604a", 16)}{rc(262, 470, 420, 150, "#fff", 40)}
  {!o.dem && <>{rc(1590, 640, 220, 26, "#c98a5a", 8)}{rc(1610, 666, 26, 134, "#8a5a3a", 4, 5)}{rc(1764, 666, 26, 134, "#8a5a3a", 4, 5)}</>}
</>, front: <>
  {rc(236, 610, 910, 120, "#f28a7a", 30)}{[0, 1, 2, 3, 4, 5].map((i) => heart(330 + i * 145, 668, 18, "#ffe0d0"))}{rc(1100, 660, 56, 150, "#8a4a34", 12)}{rc(200, 720, 940, 26, "#8a4a34", 6)}{rc(262, 746, 838, 60, o.dem ? "#2a1c22" : "#5a3a30", 0, 0)}
  {!o.dem && [0, 1, 2, 3, 4].map((i) => <g key={i}>{rc(300 + i * 150, 756, 132, 44, i % 2 ? "#efe6d0" : "#dcd0b4", 3, 5)}<line x1={312 + i * 150} x2={418 + i * 150} y1="778" y2="778" stroke="#a89a80" strokeWidth="5" /></g>)}</> });
const buong_dem = (f: number) => buong(f, { dem: true, gio: 10 });
const buong_mo = (f: number) => buong(f, { dem: true, mo: true, gio: 10 + 4 * Math.min(1, f / 66) });
const buong_ngay = (f: number) => buong(f, {});

/* ---- tiệm Bà Tư đóng cửa */
const tiem_dong = (f: number): SetOut => ({ back: <>{FSETS.tiem_truoc(f).back}{rc(470, 384, 560, 276, "#b8c0c8", 4)}{Array.from({ length: 8 }).map((_, i) => <line key={i} x1="474" x2="1026" y1={416 + i * 33} y2={416 + i * 33} stroke="#8a94a0" strokeWidth="6" />)}
  {rc(1120, 384, 330, 416, "#a8683a", 6)}{rc(1150, 420, 270, 150, "#8a5228", 6, 5)}{rc(1150, 600, 270, 170, "#8a5228", 6, 5)}{ci(1414, 590, 13, "#ffd45a", 5)}<path d="M1230 430 L1285 398 L1340 430" fill="none" stroke={LINE} strokeWidth="6" />{rc(1168, 430, 234, 84, "#fff6e0", 8, 6)}{tx(1285, 486, 36, "ĐÓNG CỬA", "#c62828", "#fff6e0")}</> });

/* ---- tiệm quà của Cô Năm: ngoài và trong */
const nam_ngoai = (f: number): SetOut => ({ back: <>
  <BG id="nn" a="#bfe8f4" b="#fdf0dc" />{Array.from({ length: 9 }).map((_, i) => rc(i * 230 - 30, 420 - (i * 71) % 130, 190, 390 + (i * 71) % 130, ["#cfd8e8", "#e0d0dc", "#d0e0d8"][i % 3], 0, 0))}
  {rc(760, 190, 1060, 610, "#b8e0d4", 14)}{rc(820, 90, 940, 120, "#e8607a", 16)}{tx(1290, 172, 70, "TIỆM QUÀ CÔ NĂM", "#fff", "#8a1a3a")}
  {rc(830, 330, 500, 330, "#fff6e4", 8)}{[0, 1, 2].map((i) => <g key={i}>{rc(866 + i * 152, 520 - (i % 2) * 40, 120, 130 + (i % 2) * 40, ["#ff9ac0", "#ffd45e", "#8ad0f0"][i], 8, 6)}{rc(918 + i * 152, 520 - (i % 2) * 40, 18, 130 + (i % 2) * 40, "#fff", 0, 0)}{heart(927 + i * 152, 506 - (i % 2) * 40, 22, "#e8405a")}</g>)}
  {rc(1420, 330, 300, 470, "#e8a860", 8)}{rc(1450, 362, 240, 270, "#dff4fb", 6)}{ci(1700, 610, 13, "#ffd45a", 5)}
  {poly("800,330 1360,330 1320,250 840,250", "#fff", 7)}{[0, 1, 2, 3].map((i) => poly(`${840 + i * 130},250 ${900 + i * 130},250 ${892 + i * 138},330 ${822 + i * 138},330`, "#e8607a", 0))}
  {floor("#d8cdbc", "#c4b8a4", false)}{plant(1770, 800, 1.1)}{plant(120, 800, 1.2)}{rc(300, 640, 24, 160, "#7a94ac", 4)}{rc(230, 520, 164, 120, "#4a9a7a", 12)}{tx(312, 596, 44, "PHỐ", "#fff", "#1a5a40")}</> });
const nam_trong = (f: number): SetOut => ({ back: <>
  <BG id="ntr" a="#ffeef2" b="#ffd8dc" />{win(1500, 130, 300, 300)}
  {[0, 1].map((r) => <g key={r}>{rc(120, 290 + r * 200, 560, 20, "#c98a6a", 6)}{Array.from({ length: 5 }).map((_, i) => <g key={i}>{rc(140 + i * 108, 200 + r * 200 + ((i * 23 + r * 11) % 34), 84, 90 - ((i * 23 + r * 11) % 34), ["#ff9ac0", "#ffd45e", "#8ad0f0", "#b8e08a", "#d0a8f0"][(i + r * 2) % 5], 6, 5)}{rc(176 + i * 108, 200 + r * 200 + ((i * 23 + r * 11) % 34), 12, 90 - ((i * 23 + r * 11) % 34), "#fff", 0, 0)}</g>)}</g>)}
  {clock(1010, 250, 66, 11.5 + Math.min(0.5, f / 1800))}{floor("#e8b8a0", "#d4a088")}{plant(1850, 800, 1.1)}</>,
  front: <>{rc(560, 668, 860, 34, "#fff6e4", 10)}{rc(590, 702, 800, 118, "#e8a0b0", 6)}{[0, 1, 2, 3].map((i) => rc(616 + i * 192, 724, 172, 78, "#f4b8c4", 6, 5))}</> });
/* cận: bàn tay Bo áp lên nửa trái tim bên trái */
const ap_tay = (f: number): SetOut => { const k = Math.min(1, f / 22), e = k * k * (3 - 2 * k), x = -560 + e * 560; return { back: <><BG id="apt" a="#ffe4e8" b="#ffc8d0" h={H} />{rc(-20, 860, W + 40, 240, "#fff6e4", 0, 8)}<g transform="translate(960 520) scale(3)">{handBox(2)}</g></>,
  front: <g transform={`translate(${x} ${(1 - e) * 120})`}><path d="M-700 1010 Q300 900 800 560" fill="none" stroke={LINE} strokeWidth="60" strokeLinecap="round" /><path d="M-700 1010 Q300 900 800 560" fill="none" stroke="#c9946a" strokeWidth="38" strokeLinecap="round" /><g transform="translate(872 540) scale(3)"><g transform="rotate(24)">{[-20, -7, 7, 20].map((a, i) => <ellipse key={a} cx={a * 1.05} cy={-32 - (i === 1 || i === 2 ? 9 : 0)} rx="8.5" ry="18" transform={`rotate(${a * 0.6} ${a} -30)`} fill="#c9946a" stroke={LINE} strokeWidth="3.4" />)}<ellipse cx="0" cy="12" rx="28" ry="33" fill="#c9946a" stroke={LINE} strokeWidth="3.4" /><ellipse cx="0" cy="10" rx="20" ry="24" fill="#c9946a" /></g></g>
    {k >= 1 && [0, 1, 2].map((i) => <path key={i} d={`M${690 - i * 6} ${330 + i * 60} l-40 -${26 - i * 14}`} stroke="#ffb02a" strokeWidth="14" strokeLinecap="round" />)}</g> }; };

/* ---- hẻm đêm, quán cơm, xe đêm */
const demPho = (f: number, id: string) => <><BG id={id} a="#1a1e4a" b="#4a3a6e" />{ci(1560, 160, 66, "#fff6c0", 0)}{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={24 + ((i * 83) % 260)} r="3" fill="#fff" opacity={0.6} />)}</>;
const hem_dem = (f: number): SetOut => ({ back: <>{demPho(f, "hdm")}
  {[[0, 330, "#4a4270"], [330, 250, "#5a4a72"], [1240, 280, "#523f6c"], [1560, 380, "#463e6a"]].map(([x, y, c], i) => <g key={i}>{rc(x as number, y as number, 350, 800 - (y as number), c as string, 4)}{poly(`${(x as number) - 16},${y} ${(x as number) + 366},${y} ${(x as number) + 330},${(y as number) - 60} ${(x as number) + 20},${(y as number) - 60}`, "#8a4a52", 7)}{rc((x as number) + 50, (y as number) + 70, 100, 100, i % 2 ? "#ffd87a" : "#3a345a", 6)}{rc((x as number) + 200, (y as number) + 170, 110, 630 - (y as number), "#6a4a4a", 6)}</g>)}
  <path d="M330 300 Q960 430 1580 320" fill="none" stroke="#2a2444" strokeWidth="6" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${500 + i * 190} ${352 + Math.sin(i * 0.8) * 16})`}>{rc(-34, 0, 68, 74 + (i % 2) * 20, ["#e8a0b8", "#a8c8e8", "#f0dca0", "#b8e0b8", "#e8b0a0"][i], 6, 5)}</g>)}
  {rc(1040, 270, 22, 530, "#2a2a40", 6)}{rc(970, 262, 90, 22, "#2a2a40", 6)}{ci(980, 294, 20, "#fff0b0", 5)}{poly("960,300 1000,300 1240,800 720,800", "#ffe9a0", 0, 0.2)}
  {floor("#4e4668", "#3e3856", false)}</> });
const quan_com = (f: number): SetOut => ({ back: <>{demPho(f, "qcm")}
  {rc(180, 220, 1240, 580, "#8a5a42", 10)}{rc(240, 340, 1120, 460, "#e8b070", 6)}{poly("140,340 1460,340 1400,230 200,230", "#2a8a7a", 8)}{[0, 1, 2, 3, 4, 5, 6].map((i) => ci(210 + i * 196, 342, 42, i % 2 ? "#fff6e0" : "#2a8a7a", 6))}{rc(480, 110, 640, 112, "#ffe36a", 14)}{tx(800, 188, 62, "CƠM CÁ KHO", "#c62828", "#fff6c0")}
  {[420, 1180].map((x) => <g key={x}><line x1={x} y1="370" x2={x} y2="430" stroke={LINE} strokeWidth="6" />{ci(x, 450, 24, "#fff3b0", 5)}{quang(`qc${x}`, x, 450, 420, "#ffe0a0", 0.55)}</g>)}
  {rc(280, 610, 330, 190, "#c8ccd4", 8)}{rc(300, 500, 290, 110, "#dff4fb", 6)}{[0, 1, 2].map((i) => el(350 + i * 94, 586, 36, 14, ["#b8622a", "#7ab84a", "#e8944a"][i], 5))}
  {floor("#5a4e68", "#463c54", false)}{[1560, 1740].map((x) => <g key={x}>{rc(x, 690, 100, 20, "#e84a4a", 6)}{rc(x + 8, 710, 16, 90, "#c83a3a", 3, 4)}{rc(x + 76, 710, 16, 90, "#c83a3a", 3, 4)}</g>)}</>,
  front: <>{rc(640, 676, 760, 32, "#5ab0e8", 10)}{rc(690, 708, 34, 112, "#3a80b8", 4)}{rc(1316, 708, 34, 112, "#3a80b8", 4)}{el(860, 662, 104, 22, "#fff", 7)}{el(850, 652, 64, 17, "#b8622a", 6)}{poly("906,652 946,634 946,670", "#b8622a", 6)}{chen(1200, 676)}{khoiBoc(860, 628, f, "#fff", 0.55)}</> });
const xe_dem = (f: number): SetOut => { const d = f * 9; return { back: <>
  <rect width={W} height={H} fill="#3a3450" />{rc(0, 0, W, 110, "#2c2742", 0)}
  <svg x={640} y={150} width={1180} height={500} viewBox="0 0 1180 500"><rect width="1180" height="500" fill="#141838" />{Array.from({ length: 14 }).map((_, i) => { const x = ((i * 230 - d * 0.5) % 3220 + 3220) % 3220 - 220, h = 180 + (i * 61) % 160; return <g key={i}><rect x={x} y={500 - h} width="180" height={h} fill={["#242a52", "#2c305c", "#1e244a"][i % 3]} />{(i % 2) === 0 && <rect x={x + 40} y={530 - h} width="40" height="44" fill="#ffdf8a" />}</g>; })}
    {[0, 1, 2].map((i) => { const x = ((i * 620 - d * 1.6) % 1860 + 1860) % 1860 - 200; return <g key={i}><rect x={x} y="60" width="16" height="440" fill="#0e1230" /><circle cx={x + 8} cy="66" r="40" fill="#ffe9a0" opacity="0.35" /><circle cx={x + 8} cy="66" r="18" fill="#fff0b0" /></g>; })}</svg></>,
  front: undefined }; };
const cuaXe = () => <><rect x={640} y={150} width={1180} height={500} rx={26} fill="none" stroke={LINE} strokeWidth="14" />{rc(0, 700, W, 400, "#4e4260", 0)}{rc(150, 380, 500, 720, "#2e4a80", 40)}{rc(1250, 740, 460, 400, "#2e4a80", 40)}</>;
const xeDem = (f: number, m: number): SetOut => { const b = xe_dem(f).back; return { back: <>{b}
  {m === 1 && [0, 1, 2, 3].map((i) => { const k = Math.max(0, f - i * 16) * (3 + i); return k > 0 ? <path key={i} d={`M${900 + i * 210} ${170 + (k % 470)} q-10 18 0 28 q10 -10 0 -28Z M${900 + i * 210} 165 V${170 + (k % 470)}`} fill="#cfe8ff" stroke="#cfe8ff" strokeWidth="5" opacity="0.8" /> : null; })}
  {m === 2 && <svg x={640} y={150} width={1180} height={500} viewBox="0 0 1180 500"><rect width="1180" height="500" fill="#dfeaff" opacity={f % 58 < 3 ? 0.85 : 0.12} />{mua(f * 1.4, 130, 0, 1260, -60, 560, 0.9, 110)}</svg>}{cuaXe()}</> }; };
const xe_kho = (f: number) => xeDem(f, 0);
const xe_giot = (f: number) => xeDem(f, 1);
const xe_mua = (f: number) => xeDem(f, 2);

/* ---- cận cảnh: giấy nhắn, hộp rỗng, vá gạo, nhẫn trong lòng bàn tay */
const giayNhan = (id: string, tren: string, dong: string[], nen: [string, string], ca = true) => (f: number): SetOut => ({ back: <>
  <BG id={id} a={nen[0]} b={nen[1]} h={H} />{ca && <g transform="translate(330 640) scale(3.2) rotate(-14)">{PROPS.vo(f, { k: "vo" })}</g>}
  <g transform={`rotate(${2 + Math.sin(f * 0.05) * 0.6} 1060 500)`}>{rc(620, 130, 900, 690, "#fffbe8", 12, 9)}{rc(980, 100, 180, 60, "#ffd45ecc", 4, 0)}{tren && tx(1070, 280, 92, tren, "#d8407a", "#fffbe8")}{dong.map((d, i) => tx(1070, (tren ? 420 : 300) + i * 125, 72, d, "#4a2a4a", "#fffbe8"))}{heart(1440, 750, 30, "#ff7aa8")}</g></> });
const giay1 = giayNhan("g51", "NGÀY MỘT", ["Em hổng nhớ đâu.", "Chồng ăn cơm chưa?"], ["#7a86a0", "#5a6480"]);
const giay2 = giayNhan("g52", "NGÀY HAI", ["Nhớ có xíu xiu thôi.", "Đừng nói ai nghe."], ["#bfe8e0", "#98d0c8"]);
const giay3 = giayNhan("g53", "NGÀY BA", ["Em có giận gì thì", "giờ cũng hết rồi.", "Về lẹ đi chồng."], ["#8a7aa8", "#6a5a88"]);
const thu_bo = (f: number): SetOut => { const g = giayNhan("g5b", "", ["Anh biết thế nào", "vợ cũng mở.", "Nhẫn của vợ", "anh đem theo."], ["#8a5a4a", "#6a4238"], false)(f); return { back: <>{g.back}<g transform="translate(330 660) scale(3.4)">{PROPS.hopdo(f, { k: "hopdo", a: 2 })}</g></> }; };
const can_hop = (f: number): SetOut => { const k = Math.min(1, Math.max(0, (f - 8) / 16)), e = k * k * (3 - 2 * k); return { back: <><BG id="chp" a="#ffe9b8" b="#f8c890" h={H} />{quang("chq5", 960, 460, 700, "#fff", 0.7 * (1 - e * 0.8))}{rc(-20, 820, W + 40, 280, "#f4ead6", 0, 8)}
  <g transform="translate(960 640)">{poly(`-250,-${60 + 250 * e} 250,-${60 + 250 * e} 270,-60 -270,-60`, "#d8445a", 10)}{e > 0.4 && poly(`-206,-${40 + 220 * e} 206,-${40 + 220 * e} 224,-80 -224,-80`, "#fff0f0", 6)}{rc(-280, -70, 560, 260, "#b3263a", 26, 12)}{rc(-236, -52, 472, 96, "#fff0f0", 14, 7)}{rc(-52, -16, 104, 24, "#c8a0a8", 12, 5)}</g></> }; };
const va_gao = (f: number): SetOut => { const k = Math.min(1, Math.max(0, (f - 22) / 30)), e = k * k; return { back: <><BG id="vg" a="#fff0cf" b="#ffd898" h={H} />
  <g transform={`translate(700 ${400 + e * 30}) rotate(${e * 32})`}>{rc(-820, -26, 560, 44, "#8a96a8", 16, 9)}<path d="M-270 -60 H250 Q240 150 -10 150 Q-260 150 -270 -60Z" fill="#c8d0da" stroke={LINE} strokeWidth="12" strokeLinejoin="round" />{Array.from({ length: 46 }).map((_, i) => <ellipse key={i} cx={-220 + (i * 61) % 440} cy={-74 - ((i * 37) % 62) * (1 - Math.abs(-220 + (i * 61) % 440) / 330)} rx="22" ry="10" transform={`rotate(${(i * 47) % 180} ${-220 + (i * 61) % 440} -90)`} fill="#fffdf4" stroke="#c8a878" strokeWidth="3" />)}</g>
  <g transform={`translate(${760 + e * 330} ${270 + e * 480 - Math.sin(k * 3.14) * 60}) rotate(${k * 260})`}><circle r="46" fill="none" stroke="#6a4010" strokeWidth="32" /><circle r="46" fill="none" stroke="#ffc928" strokeWidth="20" /></g>
  {[0, 1, 2].map((i) => { const s = Math.abs(Math.sin(f * 0.14 + i * 1.2)) * 34, x = 760 + e * 330 + [70, -80, 30][i], y = 270 + e * 480 + [-70, -40, 80][i]; return k < 0.98 && poly(`${x},${y - s} ${x + s * 0.25},${y - s * 0.25} ${x + s},${y} ${x + s * 0.25},${y + s * 0.25} ${x},${y + s} ${x - s * 0.25},${y + s * 0.25} ${x - s},${y} ${x - s * 0.25},${y - s * 0.25}`, "#fff6b0", 4); })}
  {Array.from({ length: 16 }).map((_, i) => k > 0 && k < 1 ? <ellipse key={i} cx={900 + i * 22} cy={430 + ((f * 16 + i * 53) % 330)} rx="16" ry="7" fill="#fffdf4" stroke="#c8a878" strokeWidth="3" /> : null)}
  <path d="M820 700 Q900 660 1130 676 Q1380 660 1440 700 L1520 1120 H740Z" fill="#f0d8b0" stroke={LINE} strokeWidth="12" strokeLinejoin="round" /><path d="M836 706 Q1130 756 1424 706 Q1300 672 1130 684 Q940 672 836 706Z" fill="#a8845a" stroke={LINE} strokeWidth="8" /></> }; };
/* lòng bàn tay với chiếc nhẫn: mau = màu tay, r = cỡ nhẫn, day = độ dày */
const tayNhan = (id: string, nen: [string, string], mau: string, r: number, day: number, sang = 0.7) => (f: number): SetOut => ({ back: <>
  <BG id={id} a={nen[0]} b={nen[1]} h={H} />{quang(id + "q", 960, 420, 640, "#ffe0a0", sang)}
  <path d="M300 1120 Q420 820 620 740" fill="none" stroke={LINE} strokeWidth="96" strokeLinecap="round" /><path d="M300 1120 Q420 820 620 740" fill="none" stroke={mau} strokeWidth="70" strokeLinecap="round" />
  {[[690, 520, -34], [840, 440, -14], [1010, 424, 4], [1180, 470, 22]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx="70" ry="150" transform={`rotate(${a} ${x} ${y})`} fill={mau} stroke={LINE} strokeWidth="12" />)}<ellipse cx="1290" cy="690" rx="64" ry="140" transform="rotate(62 1290 690)" fill={mau} stroke={LINE} strokeWidth="12" /><ellipse cx="940" cy="700" rx="330" ry="230" fill={mau} stroke={LINE} strokeWidth="12" /><ellipse cx="940" cy="640" rx="250" ry="120" fill={mau} />
  <g transform="translate(950 660)"><ellipse rx={r} ry={r * 0.62} fill="none" stroke="#6a4010" strokeWidth={day + 14} /><ellipse rx={r} ry={r * 0.62} fill="none" stroke="#ffc928" strokeWidth={day} /><path d={`M${-r * 0.8} ${-r * 0.3} Q${-r * 0.3} ${-r * 0.66} ${r * 0.1} ${-r * 0.62}`} fill="none" stroke="#fff6c0" strokeWidth={Math.max(5, day * 0.3)} strokeLinecap="round" /></g>
  {[0, 1].map((i) => { const s = Math.abs(Math.sin(f * 0.09 + i * 1.5)) * 30, x = 950 + (i ? r + 30 : -r - 20), y = 610 - i * 40; return poly(`${x},${y - s} ${x + s * 0.25},${y - s * 0.25} ${x + s},${y} ${x + s * 0.25},${y + s * 0.25} ${x},${y + s} ${x - s * 0.25},${y + s * 0.25} ${x - s},${y} ${x - s * 0.25},${y - s * 0.25}`, "#fff", 4); })}</> });
const nhan_bo = tayNhan("nb5", ["#2e3650", "#4a5068"], "#c9946a", 74, 24);
const nhan_tu = tayNhan("nt5", ["#f6dcc0", "#e8b898"], "#b9a088", 128, 34);
const nhan_ba = tayNhan("nba", ["#cfe0e0", "#a8bcc0"], "#8e7e6e", 60, 11, 0.4);
/* bàn làm việc của Mít: màn hình có hộp bánh hai dấu tay */
const ban_mit = (f: number): SetOut => ({ back: <>{FSETS.desk(f).back}{rc(440, 110, 390, 200, "#fff6e0", 10)}{heart(505, 214, 34, "#ff5a94")}{tx(675, 194, 40, "KHÁCH MỚI", "#a8326e", "#fff6e0")}{tx(675, 256, 40, "CÔ NĂM", "#a8326e", "#fff6e0")}{rc(836, 116, 290, 226, "#e6d8fb", 0, 0)}{rc(690, 312, 430, 30, "#e2d3f9", 0, 0)}{rc(1000, 330, 1, 1, "#e2d3f9", 0, 0)}{plant(480, 800, 1)}</>, front: <>{rc(560, 668, 860, 36, "#f4ead6", 8)}{rc(600, 704, 40, 116, "#c9a06a", 4)}{rc(1340, 704, 40, 116, "#c9a06a", 4)}<g transform="translate(700 580) scale(0.8)">{handBox(2)}</g></> });

export const T5: Record<string, (f: number) => SetOut> = { bep_com, bep_com5, bep_gao, bep_bao, bep_tat, nha_tro, hai_khung, ngu_dem, chot_dem, chot_dem_tat, chot_chao, chot_khet, chot_nguoi, chot_bao, chot_bao_tat, buong_dem, buong_mo, buong_ngay, tiem_dong, nam_ngoai, nam_trong, ap_tay, hem_dem, quan_com, xe_kho, xe_giot, xe_mua, giay1, giay2, giay3, thu_bo, can_hop, va_gao, nhan_bo, nhan_tu, nhan_ba, ban_mit };
void chongBao;
