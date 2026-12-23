import React from "react";
import { rc, ci, el, tx, heart, poly, LINE } from "./Sets";

/** Đạo cụ vẽ quanh gốc (0,0) ở tỉ lệ 1. Gắn vào nhân vật (on) hoặc đặt tuyệt đối (at). */
export type PropSpec = { k: string; on?: string; at?: number[]; to?: number[]; dx?: number; dy?: number; s?: number; rot?: number; arc?: number; spin?: number; a?: number; txt?: string };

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
