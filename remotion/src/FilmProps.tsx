import React from "react";
import { rc, ci, el, tx, heart, poly, LINE } from "./Sets";

/** Đạo cụ vẽ quanh gốc (0,0) ở tỉ lệ 1. Gắn vào nhân vật (on) hoặc đặt tuyệt đối (at). */
export type PropSpec = { k: string; on?: string; at?: number[]; to?: number[]; dx?: number; dy?: number; s?: number; rot?: number; arc?: number; spin?: number; a?: number; txt?: string;
  /** Tay cầm thật (từ tập 4): h = "L" | "R" | "LR" vẽ tay của nhân vật `on` chạm vào món đồ; w = nửa khoảng cách hai tay; muc = tay dính mực; sau = vẽ sau lưng nhân vật. */
  h?: string; w?: number; hx?: number; hy?: number; muc?: number; sau?: number };

/** Dấu bàn tay hồng; hai bàn chụm thành trái tim. n = số bàn đã in. */
const hand1 = (s: number) => <g transform={`translate(${s * 27} 4) rotate(${s * -24}) scale(1.02)`} fill="#ff5a94"><ellipse cx="0" cy="12" rx="27" ry="32" />{[-20, -7, 7, 20].map((a, i) => <ellipse key={a} cx={a * 1.05} cy={-32 - (i === 1 || i === 2 ? 9 : 0)} rx="7.5" ry="17" transform={`rotate(${a * 0.6} ${a} -30)`} />)}<ellipse cx={-s * 30} cy="-2" rx="8" ry="16" transform={`rotate(${s * 42} ${-s * 30} -2)`} /></g>;
export const handHeart = (x: number, y: number, s: number, n: number) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 74 C-110 0 -78 -92 0 -42 C78 -92 110 0 0 74Z" fill="none" stroke="#e8b8a0" strokeWidth="5" strokeDasharray="12 9" />{hand1(1)}{n > 1 && hand1(-1)}</g>;

export const PROPS: Record<string, (f: number, p: PropSpec) => React.ReactNode> = {
  bread: () => <g>{el(0, 0, 50, 26, "#e8b565", 6)}<path d="M-30 -8 q30 -14 60 0" fill="none" stroke="#c98a3a" strokeWidth="5" /></g>,
  cookie: () => <g>{ci(0, 0, 24, "#d9a45f", 5)}{[[-8, -6], [8, 4], [-2, 10]].map(([a, b], i) => ci(a, b, 4, "#5a3a20", 0))}</g>,
  shoe: () => <g>{poly("-46,10 -46,-24 -4,-30 16,-8 52,6 52,26 -46,26", "#7a3a1a", 6)}{rc(-46, 20, 98, 10, "#e8d8c0", 0, 4)}</g>,
  phone: (f, p) => <g>{rc(-28, -50, 56, 100, "#1a1a2a", 12, 6)}{rc(-22, -40, 44, 76, p.a ? "#ffeaf3" : "#7ad0ff", 6, 0)}{p.a ? ci(0, -8, 16, "#a58bd8", 3) : null}</g>,
  torch: (f, p) => <g>{rc(-28, -50, 56, 100, "#1a1a2a", 12, 6)}{poly("0,-50 -150,-380 150,-380", "#fff6c0", 0, 0.38 + 0.05 * Math.sin(f * 0.4))}{ci(0, -40, 8, "#fff", 0)}</g>,
  folder: (f, p) => <g>{[0, 1, 2, 3, 4].map((i) => rc(-62, 6 - i * 16, 124, 18, ["#f4ead6", "#e8dcc0", "#f6e6b4"][i % 3], 4, 4))}{tx(0, -52, 24, "HỒ SƠ", "#c62828", "#fff")}</g>,
  paper: (f, p) => <g>{rc(-60, -45, 120, 90, "#fff6c0", 4, 5)}{p.txt ? tx(0, 10, 22, p.txt, "#3a1a10", "#fff6c0") : [-20, 0, 20].map((y) => <line key={y} x1="-40" x2="40" y1={y} y2={y} stroke="#6b3a2a" strokeWidth="4" />)}</g>,
  news: () => <g>{rc(-120, -90, 240, 190, "#efe6d0", 6, 6)}{[-60, -30, 0, 30, 60].map((y) => <line key={y} x1="-90" x2="90" y1={y} y2={y} stroke="#7a6a5a" strokeWidth="5" />)}{rc(-90, -80, 180, 30, "#d8ccb0", 0, 0)}</g>,
  bag: () => <g>{rc(-60, -34, 120, 80, "#5a3a2a", 10, 6)}{rc(-26, -50, 52, 22, "none", 8, 6)}{rc(-12, -6, 24, 16, "#e8c050", 3, 3)}</g>,
  backpack: () => <g>{rc(-48, -62, 96, 120, "#3a8a5a", 24, 6)}{rc(-30, 0, 60, 40, "#2a6a3a", 8, 5)}</g>,
  lunch: () => <g>{rc(-44, -26, 88, 52, "#ff8a5a", 10, 6)}{rc(-30, -38, 60, 14, "#e86a3a", 6, 5)}{heart(0, 0, 14, "#fff")}</g>,
  basket: () => <g>{rc(-62, -10, 124, 62, "#c99a5a", 10, 6)}<path d="M-50 -10 q50 -80 100 0" fill="none" stroke="#8a5a2a" strokeWidth="8" />{[-30, 0, 30].map((x, i) => <ellipse key={i} cx={x} cy={-20} rx={14} ry={26} fill={["#4cae5c", "#e86a5a", "#8ad86a"][i]} stroke={LINE} strokeWidth="4" />)}</g>,
  letter: () => <g>{rc(-48, -32, 96, 64, "#fff6e8", 4, 5)}<path d="M-48 -32 L0 8 L48 -32" fill="none" stroke={LINE} strokeWidth="5" />{heart(0, 12, 12, "#e04a6a")}</g>,
  flowers: () => <g>{[-30, 0, 30].map((x, i) => <g key={i}><line x1={x * 0.4} y1="30" x2={x} y2="-20" stroke="#4cae5c" strokeWidth="7" />{ci(x, -34 - (i % 2) * 8, 20, ["#ff6a8a", "#ffb84a", "#ff6a8a"][i], 5)}</g>)}{rc(-26, 24, 52, 46, "#fff6c0", 6, 5)}</g>,
  fork: () => <g><line x1="0" y1="40" x2="0" y2="-30" stroke="#aab" strokeWidth="8" strokeLinecap="round" />{[-10, 0, 10].map((x) => <line key={x} x1={x} y1="-30" x2={x} y2="-58" stroke="#aab" strokeWidth="5" strokeLinecap="round" />)}{poly("-24,-60 24,-60 0,-90", "#ff8fb0", 4)}</g>,
  chop: () => <g><line x1="-6" y1="50" x2="-14" y2="-40" stroke="#8a5a2a" strokeWidth="7" strokeLinecap="round" /><line x1="6" y1="50" x2="12" y2="-40" stroke="#8a5a2a" strokeWidth="7" strokeLinecap="round" />{el(0, -52, 34, 16, "#e8883a", 5)}</g>,
  plates: () => <g>{[0, 1, 2].map((i) => el(0, -i * 12, 60, 14, "#fff", 5))}</g>,
  tape: () => <g>{ci(0, 0, 26, "#e8c050", 5)}{ci(0, 0, 12, "#fff6c0", 4)}</g>,
  cloth: (f, p) => <g>{poly("-190,70 -150,-60 0,-95 150,-60 190,70", "#f4ead6", 6)}<path d="M-150 20 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0" fill="none" stroke="#c9b890" strokeWidth="5" /></g>,
  zzz: (f) => <g>{[0, 1, 2].map((i) => <g key={i} opacity={Math.max(0, 1 - ((f * 0.02 + i * 0.33) % 1))}>{tx(i * 26, -((f * 1.2 + i * 40) % 120), 34 + i * 10, "Z", "#fff", "#4a3a8a")}</g>)}</g>,
  heart: (f, p) => <g>{heart(0, -((f * 0.8) % 60), 24 * (p.s ?? 1), "#ff5a8a")}</g>,
  blanket: () => <g>{rc(-250, -20, 500, 120, "#ff8ac8", 24, 7)}{[-150, -50, 50, 150].map((x) => heart(x, 40, 14, "#fff"))}</g>,
  mail: () => <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 14} ${-i * 6})`}>{rc(-42, -26, 84, 54, "#fff", 4, 4)}</g>)}</g>,
  chair: () => <g>{rc(-40, -90, 80, 20, "#8a5a3a", 6)}{rc(-36, -70, 72, 14, "#8a5a3a", 4)}{rc(-34, -50, 12, 90, "#6a3a1a", 3, 3)}{rc(22, -50, 12, 90, "#6a3a1a", 3, 3)}</g>,
  binoc: () => <g>{[-26, 26].map((x) => <g key={x}>{rc(x - 18, -30, 36, 90, "#f2c14e", 8)}{rc(x - 22, -42, 44, 18, "#c88a1a", 6)}</g>)}{rc(-10, 0, 20, 20, "#c88a1a", 4)}</g>,
  shades: () => <g>{rc(-150, -52, 136, 82, "#1a1a22", 30)}{rc(14, -52, 136, 82, "#1a1a22", 30)}{rc(-16, -30, 32, 12, "#1a1a22", 4)}{poly("-130,-40 -90,-40 -118,-14", "#ffffff55", 0)}{poly("34,-40 74,-40 46,-14", "#ffffff55", 0)}</g>,
  board: () => <g>{rc(-170, -120, 340, 220, "#fff", 12, 8)}{[[-100, -50], [-20, 10], [60, -40], [110, 40], [-60, 60]].map(([x, y], i) => ci(x, y, 16, "#e0b070", 5))}<path d="M-100 -50 L-20 10 L60 -40 L110 40" fill="none" stroke="#e53a3a" strokeWidth="7" strokeDasharray="12 10" />{rc(-30, 100, 60, 90, "#8a5a3a", 4, 4)}</g>,
  cup: () => <g>{poly("-26,-50 26,-50 20,40 -20,40", "#f4e2c0", 6)}{rc(-28, -62, 56, 14, "#fff", 4)}<line x1="6" y1="-62" x2="14" y2="-110" stroke="#ff6a8a" strokeWidth="9" strokeLinecap="round" />{[-10, 4, 12, -2].map((x, i) => ci(x, 20 - (i % 2) * 14, 6, "#3a2a2a", 0))}</g>,
  ringbox: () => <g>{rc(-34, -10, 68, 50, "#b3263a", 10)}{rc(-34, -30, 68, 26, "#d8445a", 8)}{ci(0, -40, 14, "none", 7)}{ci(0, -52, 8, "#ffe9a0", 4)}</g>,
  hairclip: () => <g>{el(0, 0, 40, 20, "#ff8a5a", 6)}{poly("36,0 62,-18 62,18", "#ff8a5a", 6)}{ci(-18, -4, 4, "#fff", 0)}</g>,
  ringsize: () => <g>{el(0, 0, 70, 26, "none", 8)}<ellipse cx="0" cy="0" rx="70" ry="26" fill="none" stroke="#f4e2a0" strokeWidth="14" />{tx(0, 70, 26, "CỠ NHẪN", "#7a5a10", "#fff")}</g>,
  bun: () => <g>{ci(0, 0, 36, "#fff6ea", 6)}<path d="M-20 -16 Q0 -28 20 -16 M-26 0 Q0 -14 26 0" fill="none" stroke="#e8c8a0" strokeWidth="5" />{[0, 1].map((i) => <path key={i} d={`M${-8 + i * 16} -50 q-10 -16 4 -28`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />)}</g>,
  bush: () => <g>{[-60, -20, 20, 60].map((x, i) => <ellipse key={x} cx={x} cy={-30 - (i % 2) * 26} rx={46} ry={60} fill="#4cae5c" stroke={LINE} strokeWidth={6} />)}{poly("-70,30 70,30 56,110 -56,110", "#d8794a", 6)}</g>,
  note: () => <g transform="rotate(-6)">{rc(-70, -50, 140, 100, "#fff6c0", 6, 5)}{[-20, 4, 28].map((y) => <line key={y} x1="-50" x2="50" y1={y} y2={y} stroke="#7a6a3a" strokeWidth="5" />)}</g>,
  sign: (f, p) => <g>{rc(-80, -34, 160, 68, "#c62828", 8, 6)}{tx(0, 10, 32, p.txt ?? "ĐÓNG CỬA", "#fff", "#6e1414")}</g>,
  sizer: () => <g><path d="M-52 4 Q0 -70 52 4" fill="none" stroke="#8a5a2a" strokeWidth="7" />{[[-52, 26, 24], [0, 34, 31], [54, 26, 20]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="none" stroke="#3a1a10" strokeWidth="17" /><circle cx={x} cy={y} r={r} fill="none" stroke="#ffc928" strokeWidth="9" /></g>)}</g>,
  parcel: () => <g>{rc(-90, -60, 180, 120, "#d9a45f", 8, 7)}{rc(-16, -60, 32, 120, "#f2dfa4", 0, 0)}{rc(-68, -6, 136, 44, "#fff", 4, 4)}{tx(0, 28, 34, "GỬI BO", "#3a1a10", "#fff")}</g>,
  rice: () => <g>{rc(-80, -90, 160, 170, "#c8744a", 44, 7)}{rc(-66, -112, 132, 30, "#e8a878", 10, 6)}{rc(-54, -40, 108, 58, "#fff6e0", 8, 5)}{tx(0, 2, 38, "GẠO", "#6b2a1a", "#fff6e0")}</g>,
  table: () => <g>{rc(-190, 0, 380, 30, "#e8c89a", 8, 7)}{rc(-160, 30, 30, 90, "#8a5a3a", 4, 4)}{rc(130, 30, 30, 90, "#8a5a3a", 4, 4)}</g>,
  dough: () => <g>{rc(-150, -20, 300, 44, "#c99a5a", 10, 6)}{el(0, -20, 130, 38, "#fff6ea", 6)}{[-55, 55].map((x, k) => <g key={k} transform={`translate(${x} -20)`}>{el(0, 8, 24, 16, "#e8cfa8", 3)}{[-22, -8, 8, 22].map((a) => ci(a, -12, 7, "#e8cfa8", 3))}</g>)}</g>,
  steamer: (f) => <g>{rc(-120, -40, 240, 80, "#d9b070", 16, 7)}{[-70, 0, 70].map((x) => <line key={x} x1={x} y1="-36" x2={x} y2="36" stroke="#a87a40" strokeWidth="6" />)}{rc(-130, -52, 260, 22, "#e8c48a", 10, 6)}{[-60, 0, 60].map((x, i) => <path key={x} d={`M${x} -68 q-18 -30 4 -54 q18 -22 0 -48`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={0.55 + 0.3 * Math.sin(f * 0.2 + i)} />)}</g>,
  heartbun: () => <g><path d="M0 70 C-140 -10 -90 -100 0 -40 C90 -100 140 -10 0 70Z" fill="#fff6ea" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />{[-50, 50].map((x) => <g key={x}>{el(x, -4, 16, 11, "#f2d8b0", 0)}{[-13, 0, 13].map((a) => ci(x + a, -22, 5, "#f2d8b0", 0))}</g>)}</g>,
  bunstall: () => <g>{rc(-170, 0, 340, 120, "#d8946e", 10, 7)}{rc(-184, -18, 368, 28, "#f4ead6", 8, 6)}{[-100, 0, 100].map((x) => <path key={x} transform={`translate(${x} -40) scale(0.42)`} d="M0 70 C-140 -10 -90 -100 0 -40 C90 -100 140 -10 0 70Z" fill="#fff6ea" stroke={LINE} strokeWidth="14" />)}{rc(-120, 30, 240, 56, "#fff6c0", 8, 5)}{tx(0, 70, 36, "BÁNH TIM 2K", "#6b2a1a", "#fff6c0")}</g>,
  scallion: () => <g>{[-12, 0, 12].map((a, i) => <path key={i} d={`M0 20 Q${a} -20 ${a * 3.2} -74`} fill="none" stroke={i === 1 ? "#4cae5c" : "#8ad86a"} strokeWidth="12" strokeLinecap="round" />)}{el(0, 30, 13, 20, "#fff6ea", 4)}</g>,
  greens: () => <g>{[-34, -12, 12, 34].map((x, i) => <ellipse key={x} cx={x} cy={-28 - (i % 2) * 14} rx={20} ry={44} fill={i % 2 ? "#8ad86a" : "#4cae5c"} stroke={LINE} strokeWidth="5" />)}{rc(-34, 0, 68, 22, "#c99a5a", 6, 4)}</g>,
  thread: () => <g><circle cx="0" cy="0" r="30" fill="none" stroke="#3a1a10" strokeWidth="15" /><circle cx="0" cy="0" r="30" fill="none" stroke="#e8343a" strokeWidth="9" /><path d="M24 18 q34 20 24 62 M-4 30 q4 30 -22 52" fill="none" stroke="#e8343a" strokeWidth="9" strokeLinecap="round" /></g>,
  tin: () => <g>{rc(-60, -30, 120, 72, "#5a9ab8", 14, 6)}{rc(-66, -48, 132, 24, "#7ac0d8", 10, 6)}{heart(0, 6, 18, "#fff")}</g>,
  umbrella: () => <g><line x1="0" y1="30" x2="0" y2="-330" stroke="#6b3a2a" strokeWidth="14" strokeLinecap="round" /><path d="M-230 -300 Q0 -590 230 -300 Q172 -336 115 -300 Q57 -336 0 -300 Q-57 -336 -115 -300 Q-172 -336 -230 -300Z" fill="#ffb02a" stroke={LINE} strokeWidth="8" strokeLinejoin="round" /></g>,
  drop: (f) => <g>{[0, 1].map((i) => { const k = (f * 0.03 + i * 0.5) % 1; return <path key={i} transform={`translate(${i * 24 - 12} ${k * 90})`} d="M0 -16 Q12 4 0 12 Q-12 4 0 -16Z" fill="#7ad0ff" stroke={LINE} strokeWidth="4" opacity={1 - k * 0.5} />; })}</g>,
  // ---- tập 4
  tay: () => null,
  badge: () => <g>{rc(-76, -26, 152, 54, "#ffd45e", 10, 6)}{tx(0, 9, 19, "TRƯỞNG NHÓM", "#8a1a1a", "#ffd45e")}</g>,
  jacket: () => <g>{poly("-92,-56 -128,-30 -146,92 -108,102 -84,10", "#4a5a7e", 8)}{poly("92,-56 128,-30 146,92 108,102 84,10", "#4a5a7e", 8)}{poly("-96,-60 -40,-84 0,-60 40,-84 96,-60 84,96 -84,96", "#4a5a7e", 8)}{poly("-40,-84 0,-60 40,-84 14,24 0,40 -14,24", "#6a7aa2", 6)}{rc(28, 26, 44, 34, "#3a4868", 6, 5)}{ci(0, 62, 6, "#ffd45e", 3)}</g>,
  aodap: () => <g><path d="M-150 128 Q-172 20 -96 -8 Q0 40 96 -8 Q172 20 150 128 Q84 160 66 60 Q0 88 -66 60 Q-84 160 -150 128Z" fill="#4a5a7e" stroke={LINE} strokeWidth="9" strokeLinejoin="round" /><path d="M-66 60 Q-50 20 -96 -8 M66 60 Q50 20 96 -8" fill="none" stroke="#6a7aa2" strokeWidth="13" strokeLinecap="round" />{rc(92, 70, 44, 34, "#3a4868", 6, 5)}</g>,
  aoghe: () => <g>{rc(-84, -10, 168, 24, "#8a5a3a", 8)}{rc(-74, 10, 18, 190, "#8a5a3a", 4, 5)}{rc(56, 10, 18, 190, "#8a5a3a", 4, 5)}<path d="M-90 -16 Q0 -52 90 -16 L98 128 L-98 128Z" fill="#4a5a7e" stroke={LINE} strokeWidth="8" strokeLinejoin="round" /><path d="M-26 -34 L0 20 L26 -34" fill="none" stroke="#6a7aa2" strokeWidth="13" />{rc(28, 60, 48, 36, "#3a4868", 6, 5)}</g>,
  hop: (f, p) => <g>{rc(-120, -85, 240, 170, "#fff3e2", 10, 8)}{poly("-120,-85 120,-85 96,-121 -96,-121", "#ffd9b0", 8)}{handHeart(0, 2, 1, p.a ?? 1)}</g>,
  thiep: () => <g>{rc(-120, -78, 240, 156, "#fff0f6", 10, 7)}{tx(0, -24, 34, "GIỮ BÀN", "#c62878", "#fff0f6")}{tx(0, 18, 28, "kế cửa sổ", "#3a1a10", "#fff0f6")}{heart(0, 50, 18, "#ff5a94")}</g>,
  bao2: (f, p) => <g>{rc(-135, -100, 270, 200, "#efe6d0", 6, 7)}{rc(-112, -86, 224, 30, "#cfc2a4", 0, 0)}{[70, 88].map((y) => <line key={y} x1="-110" x2="110" y1={y} y2={y} stroke="#8a7a66" strokeWidth="6" />)}{[-56, 56].map((x) => <g key={x}>{ci(x, 4, 38, p.a ? "#fff" : "#7a4a34", 0)}{p.a ? ci(x, 4, 14, "#3d2018", 0) : null}<circle cx={x} cy={4} r={38} fill="none" stroke={LINE} strokeWidth="6" strokeDasharray="13 6" /></g>)}</g>,
  baolanh: () => <g>{rc(-135, -100, 270, 200, "#fffdf4", 6, 7)}{rc(-112, -86, 224, 40, "#c62828", 0, 0)}{tx(0, -54, 32, "BÁO MỚI", "#fff", "#c62828")}{[-20, 6, 32, 58, 82].map((y) => <line key={y} x1="-110" x2="110" y1={y} y2={y} stroke="#8a8a8a" strokeWidth="6" />)}</g>,
  baogap: () => <g>{rc(-60, -30, 120, 90, "#fffdf4", 6, 6)}{rc(-48, -20, 96, 20, "#c62828", 0, 0)}<line x1="-46" x2="46" y1="16" y2="16" stroke="#8a8a8a" strokeWidth="6" /><line x1="-46" x2="46" y1="36" y2="36" stroke="#8a8a8a" strokeWidth="6" /></g>,
  xebao: () => <g>{rc(-150, 40, 300, 26, "#8a5a3a", 8, 7)}{[-96, 96].map((x) => <g key={x}>{ci(x, 84, 32, "#3a3a46", 7)}{ci(x, 84, 12, "#c9ccd6", 4)}</g>)}<path d="M150 50 L226 -70" stroke={LINE} strokeWidth="14" strokeLinecap="round" />{Array.from({ length: 13 }).map((_, i) => rc(-120 + ((i * 31) % 18), 16 - i * 27, 220, 27, i % 2 ? "#efe6d0" : "#dcd0b4", 3, 5))}<path d="M-6 -308 V40" stroke="#c84a3a" strokeWidth="9" /></g>,
  vali: () => <g><path d="M-34 -96 V-190 H34 V-96" fill="none" stroke={LINE} strokeWidth="13" strokeLinejoin="round" />{rc(-92, -98, 184, 230, "#3a9a8a", 22, 8)}{[-46, 0, 46].map((x) => <line key={x} x1={x} x2={x} y1="-80" y2="114" stroke="#2a7a6c" strokeWidth="8" />)}{[-60, 60].map((x) => ci(x, 142, 15, "#2a2a30", 5))}</g>,
  valimo: () => <g>{rc(-190, -190, 380, 130, "#2a7a6c", 18, 8)}{rc(-168, -172, 336, 96, "#f4e2c8", 10, 5)}{rc(-200, -66, 400, 110, "#3a9a8a", 18, 8)}{rc(-176, -92, 150, 44, "#f4f4f8", 10, 6)}{rc(-16, -92, 100, 44, "#7ab0e0", 10, 6)}{rc(94, -88, 80, 40, "#ffe36a", 10, 6)}{rc(-26, -20, 52, 20, "#ffd45e", 5, 5)}</g>,
  vo: () => <g>{[-24, 22].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-18 -54 H18 V14 Q46 24 44 44 Q30 58 -6 50 Q-22 44 -18 14Z" fill="#8ad0f0" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />{rc(-20, -58, 40, 18, "#fff", 5, 5)}<g transform="translate(0 -12)">{el(0, 0, 11, 6, "#ff8a5a", 3)}{poly("9,0 19,-7 19,7", "#ff8a5a", 3)}</g></g>)}</g>,
  tui: () => <g><path d="M-30 -88 Q-28 -124 0 -124 Q28 -124 30 -88" fill="none" stroke="#8a5a2a" strokeWidth="9" />{rc(-82, -90, 164, 184, "#e8b878", 6, 8)}{poly("-82,-90 82,-90 82,-56 -82,-56", "#d8a058", 6)}{rc(-68, -28, 136, 84, "#fff", 6, 5)}{tx(0, 10, 34, "ĐỪNG", "#c62828", "#fff")}{tx(0, 46, 34, "MỞ", "#c62828", "#fff")}</g>,
  giayct: () => <g>{rc(-90, -62, 180, 124, "#fffaf0", 6, 6)}{tx(0, -22, 23, "CÔNG TÁC", "#c62828", "#fffaf0")}{[6, 30].map((y) => <line key={y} x1="-66" x2="66" y1={y} y2={y} stroke="#8a7a66" strokeWidth="6" />)}</g>,
  phongbi: () => <g>{rc(-90, -54, 180, 108, "#ffe9b8", 6, 7)}<path d="M-90 -54 L0 14 L90 -54" fill="none" stroke={LINE} strokeWidth="6" />{rc(-52, -82, 104, 34, "#8ad8a0", 3, 5)}</g>,
  tien: () => <g>{[0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 9 - 9})`}>{rc(-62, -32 - i * 5, 124, 60, "#8ad8a0", 5, 5)}{ci(0, -2 - i * 5, 15, "#d8f8dc", 4)}</g>)}</g>,
  ongtre: () => <g>{rc(-34, -70, 68, 140, "#c8b050", 12, 7)}{[-22, 26].map((y) => <line key={y} x1="-34" x2="34" y1={y} y2={y} stroke="#8a7a2a" strokeWidth="7" />)}{rc(-22, -96, 44, 34, "#8ad8a0", 3, 5)}</g>,
  ca: () => <g>{rc(-40, -34, 80, 72, "#d8dce4", 10, 7)}<path d="M40 -18 Q76 -14 70 14 Q64 28 40 22" fill="none" stroke={LINE} strokeWidth="9" /></g>,
  choi: () => <g><line x1="0" y1="-190" x2="0" y2="60" stroke="#a8743a" strokeWidth="15" strokeLinecap="round" />{poly("-22,56 22,56 62,160 -62,160", "#e8c060", 7)}{[-30, 0, 30].map((x) => <line key={x} x1={x * 0.4} x2={x} y1="66" y2="152" stroke="#b88a30" strokeWidth="6" />)}</g>,
  ricero: () => <g>{rc(-80, -90, 160, 170, "#c8744a", 44, 7)}{rc(-66, -112, 132, 30, "#e8a878", 10, 6)}{rc(-54, -40, 108, 58, "#fff6e0", 8, 5)}{tx(0, 2, 38, "GẠO", "#6b2a1a", "#fff6e0")}<path d="M-88 -110 Q0 -214 88 -110Z" fill="#e8c070" stroke={LINE} strokeWidth="7" strokeLinejoin="round" /><path d="M-60 -124 Q0 -186 60 -124 M-30 -114 V-164 M30 -114 V-164" fill="none" stroke="#b88a40" strokeWidth="6" />{poly("-4,-182 -58,-214 -58,-152", "#ffd45e", 6)}{poly("4,-182 58,-214 58,-152", "#ffd45e", 6)}{ci(0, -182, 14, "#f2a93a", 5)}</g>,
  rohang: () => <g>{rc(-110, 0, 220, 74, "#c99a5a", 14, 7)}{[-66, 0, 66].map((x, i) => <g key={x}>{ci(x, -14 - (i % 2) * 16, 34, "#fff6ea", 6)}<path d={`M${x - 16} ${-28 - (i % 2) * 16} q16 -12 32 0`} fill="none" stroke="#e8c8a0" strokeWidth="5" /></g>)}<path d="M-100 4 Q0 -130 100 4" fill="none" stroke="#8a5a2a" strokeWidth="10" /></g>,
  hopnhan: () => <g>{rc(-40, -30, 80, 66, "#3a6ab0", 12, 7)}{rc(-40, -34, 80, 24, "#5a8ad0", 10, 6)}{ci(0, -8, 8, "#ffd45e", 4)}</g>,
  khan: () => <g>{poly("-50,-40 44,-50 54,34 6,50 -46,38", "#fff", 7)}<line x1="-34" x2="36" y1="-18" y2="-24" stroke="#ff8a8a" strokeWidth="7" /><line x1="-32" x2="38" y1="14" y2="10" stroke="#ff8a8a" strokeWidth="7" /></g>,
  chongho: (f, p) => <g>{Array.from({ length: p.a ?? 5 }).map((_, i) => rc(-76 + ((i * 29) % 14), -22 * (i + 1), 152, 22, ["#f4ead6", "#ffd98a", "#bcd8f0", "#f6b8a8"][i % 4], 4, 5))}</g>,
  dua: (f, p) => <g>{rc(-62, -11, 124, 22, "#ffd98a", 4, 5)}{rc(-62, -31, 124, 22, "#f4ead6", 4, 5)}<path d="M54 -4 Q400 -30 1000 -150" fill="none" stroke={LINE} strokeWidth="14" strokeLinecap="round" />{ci(58, -6, 24, p.txt ?? "#e2a47a", 7)}</g>,
  ve: () => <g>{poly("-96,-14 84,-14 110,18 -118,18", "#fff", 5)}<path d="M0 12 C-34 0 -24 -12 0 -5 C24 -12 34 0 0 12Z" fill="none" stroke="#ff5a94" strokeWidth="5" /></g>,
  but: () => <g transform="rotate(28)">{rc(-9, -70, 18, 92, "#ff8a5a", 4, 5)}{poly("-9,22 9,22 0,46", "#f4e2c0", 5)}</g>,
  ricecv: (f, p) => <g>{PROPS.ricero(f, p)}{poly("-18,20 18,20 12,40 -12,40", "#d8323a", 6)}{poly("-12,40 12,40 22,98 0,122 -22,98", "#d8323a", 6)}</g>,
  non: () => <g><ellipse cx="0" cy="26" rx="104" ry="20" fill="#7a5230" stroke={LINE} strokeWidth="7" /><path d="M-62 22 C-66 -40 -44 -66 -8 -54 C22 -70 64 -50 62 22Z" fill="#8f6238" stroke={LINE} strokeWidth="7" strokeLinejoin="round" /><path d="M-63 2 Q0 20 62 2 V20 Q0 36 -63 20Z" fill="#c62828" stroke={LINE} strokeWidth="5" /></g>,
  cade: () => <g>{rc(-60, -36, 120, 74, "#ffd9a8", 12, 7)}{tx(0, 9, 21, "BÁNH QUY", "#8a4a1a", "#ffd9a8")}</g>,
  dutay: () => <g><line x1="0" y1="-120" x2="0" y2="70" stroke="#6b3a2a" strokeWidth="11" strokeLinecap="round" /><path d="M-26 -110 L0 -150 L26 -110 L14 40 L-14 40Z" fill="#ff8ac8" stroke={LINE} strokeWidth="7" strokeLinejoin="round" /><path d="M0 70 q0 26 24 22" fill="none" stroke="#6b3a2a" strokeWidth="11" strokeLinecap="round" /></g>,
  ly: (f, p) => { const a = p.a ?? 0; return <g>{poly("-34,-52 34,-52 26,52 -26,52", "#fdfaf4", 6)}{a < 2 && poly("-31,-32 31,-32 24,47 -24,47", a ? "#f3e6d2" : "#dcb68a", 0)}{a < 2 && [-13, 2, 14, -5].map((x, i) => ci(x, 38 - (i % 2) * 12, 6, "#3a2a2a", 0))}<line x1="6" y1="-52" x2="16" y2="-104" stroke="#ff6a8a" strokeWidth="10" strokeLinecap="round" /></g>; },
  aophu: () => <g><path d="M-410 96 C-400 -60 -320 -150 -190 -176 L190 -176 C320 -150 400 -60 410 96Z" fill="#4a5a7e" stroke={LINE} strokeWidth="14" strokeLinejoin="round" /><path d="M-300 96 Q-316 0 -250 -70 M300 96 Q316 0 250 -70" fill="none" stroke="#3a4868" strokeWidth="13" strokeLinecap="round" /></g>,
  vet: () => <g><path d="M-26 -8 Q0 -20 28 -6 M-20 10 Q4 0 24 12" fill="none" stroke="#ff5a94" strokeWidth="13" strokeLinecap="round" opacity="0.85" /></g>,
  hoihop: (f) => <g>{[0, 1].map((i) => { const k = (f * 0.035 + i * 0.5) % 1; return <path key={i} d={`M${i * 40 - 20} ${-k * 60} q14 -10 0 -26`} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity={1 - k} />; })}</g>,
};

const BIG = 1.65;
const BOOST = new Set(["bread","cookie","phone","torch","folder","paper","lunch","basket","letter","flowers","fork","chop","plates","tape","mail","news","bun","cup","note","ringbox","hairclip"]);
export const renderProp = (f: number, p: PropSpec, x: number, y: number, sc: number, prog: number) => {
  const fn = PROPS[p.k];
  if (!fn) return null;
  let px = x, py = y;
  if (p.to) { px = x + (p.to[0] - x) * prog; py = y + (p.to[1] - y) * prog + (p.arc ?? 0) * Math.sin(Math.PI * prog); }
  const rot = (p.rot ?? 0) + (p.spin ?? 0) * prog;
  return <g key={p.k + (p.on ?? "") + (p.at ?? []).join()} transform={`translate(${px} ${py}) rotate(${rot}) scale(${sc * (p.s ?? 1) * (BOOST.has(p.k) ? BIG : 1)})`}>{fn(f, p)}</g>;
};
