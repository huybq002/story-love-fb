import { NetTay } from "./Tay";
import { SLEEVE } from "./Costumes";
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Sequence, getInputProps, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Eyes, Brow } from "./Char";
import { Char, CAST } from "./CharOtter";
import { poseOf, smoothPose } from "./rig";
import { SETS as OLD_SETS } from "./Sets";
import { NEW_SETS } from "./SetsNew";
import { SETS2, PROPS as PROPS2 } from "./Short2";
import { SETS3, PROPS3, SAU } from "./BoiCanh";
import { DAU29, PHU29 } from "./BoiCanh29";
import { DAU33 } from "./BoiCanh33";
import { DAU38, PHU38 } from "./BoiCanh38";
import { DAU43, PHU43 } from "./BoiCanh43";
import { DAU48 } from "./BoiCanh48";
const DAU = [...DAU29, ...DAU33, ...DAU38, ...DAU43, ...DAU48];
const PHU = [...PHU29, ...PHU38, ...PHU43];
import { DEP, FONT, taiPhong, BongSau, AnhSang } from "./Dep";
taiPhong();
const PROPS = { ...PROPS2, ...PROPS3 };
const SETS = { ...OLD_SETS, ...NEW_SETS, ...SETS2, ...SETS3 };

/** Moi canh tu khai bao "khung hinh" (set, may quay, vi tri nhan vat). Khong con 5 bo cuc co dinh. */
export type Pos = number[]; // [x, y, scale] hoac [x0, y0, s0, x1, y1, s1] (di chuyen trong canh)
export type Line = {
  scene: string; who: "h" | "w" | "g" | "me" | "-"; text: string; cap?: string; t0: number; start: number; end: number; t1: number; env: number[];
  set?: string | string[]; cam?: string; h?: Pos; w?: Pos; flip?: string; hold?: string; order?: string;
  card?: string; cardc?: string; cy?: number; cs?: number; cc?: string; tr?: string; dim?: number; ccap?: boolean;
  eH?: string; eW?: string; bH?: string; bW?: string; ah?: string; aw?: string; lookH?: [number, number]; lookW?: [number, number];
  pop?: [string, number, number]; bw?: boolean; cH?: string; cW?: string; tH?: string; tW?: string; capeH?: string; hook?: string; endq?: string;
  /** foc: cat can canh [x, y, zoom] cho rieng cau nay. chew/puff: nhai / phong ma ("h"|"w"). bites: so mieng trung da mat. bite: dang dua nia len mieng. */
  lien?: boolean; foc?: [number, number, number]; chew?: string; puff?: string; bites?: number; bite?: "h" | "w";
  /** safe (dong dau tap): phu de va hook nam trong vung khong bi giao dien app che. pr: dao cu "ten:thamso" ve truoc nhan vat. mkH/mkW: hole | sweat. bowW: mau no. */
  safe?: boolean; pr?: string[]; mkH?: string; mkW?: string; bowW?: string; endq2?: string;
};
export type Timeline = { id: string; fps: number; total: number; lines: Line[] };

const Ctx = createContext<Timeline>(null as unknown as Timeline);
const LINE = "#6b3a2a";
const ease = (p: number) => p * p * (3 - 2 * p);

const activeAt = (ls: Line[], t: number) => ls.find((l) => t >= l.t0 && t < l.t1) ?? ls[ls.length - 1];

const ampAt = (ls: Line[], envFps: number, who: "h" | "w", t: number) => {
  for (const l of ls) {
    if (l.who === who && t >= l.start && t < l.end) {
      const k = Math.floor((t - l.start) * envFps);
      const g = (i: number) => l.env[Math.max(0, Math.min(i, l.env.length - 1))];
      return (g(k - 1) + 2 * g(k) + g(k + 1)) / 4;
    }
  }
  return 0;
};

const useAct = (who: "h" | "w", ls: Line[], t0: number, delay = 0) => {
  const tl = useContext(Ctx);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = t0 + f / fps;
  const cl = activeAt(ls, t);
  const chewing = (cl.chew ?? "").includes(who) && !(cl.who === who);
  const amp = chewing ? 0.12 + 0.16 * Math.abs(Math.sin(f * 0.55)) : ampAt(ls, tl.fps, who, t);
  const pop = spring({ frame: f - delay, fps, config: { damping: 8, stiffness: 170, mass: 0.7 } });
  const speaking = amp > 0.05 && !chewing;
  const talk = speaking ? Math.sin(f * 0.9) * 0.02 + amp * 0.05 : 0;
  const blink = (f + (who === "h" ? 40 : 60)) % 100 < 4 ? 0.1 : 1;
  const pose = smoothPose((tt) => {
    const l = activeAt(ls, tt);
    return poseOf(((who === "h" ? l.eH : l.eW) ?? "open") as Eyes, ((who === "h" ? l.bH : l.bW) ?? "none") as Brow, (who === "h" ? l.lookH : l.lookW) ?? (who === "h" ? ls[0].lookH : ls[0].lookW) ?? [0, 0]);
  }, t, 30);
  const cur = activeAt(ls, t);
  return {
    f, t, amp, pose, tear: (who === "h" ? cur.eH : cur.eW) === "cry", s: tl.lines[0].lien || (t0 === 0 && tl.lines[0].safe) ? 1 : 0.8 + 0.2 * pop, sx: 1 - talk, sy: 1 + talk,
    rot: speaking ? Math.sin(f * 0.4) * 1.8 : Math.sin(f * 0.08) * 0.8, blink,
    bob: Math.sin(f * 0.25) * (speaking ? 8 : 3), earRot: Math.sin(f * 0.4 - 1.2) * (speaking ? 9 : 3),
    arm: speaking ? Math.sin(f * 0.5) * 14 : 0,
    tilt: Math.sin(f * 0.12 + (who === "h" ? 1 : 0)) * (speaking ? 5 : 2) + (speaking ? amp * 3 : 0),
    tailRot: Math.sin(f * 0.18) * 9,
  };
};

const CAMS: Record<string, { z0: number; z1: number; px0: number; px1: number; shake: number }> = {
  still: { z0: 1, z1: 1, px0: 0, px1: 0, shake: 0 },
  drift: { z0: 1, z1: 1.05, px0: 0, px1: 0, shake: 0 },
  push: { z0: 1, z1: 1.14, px0: 0, px1: 0, shake: 0 },
  slam: { z0: 1, z1: 1.32, px0: 0, px1: 0, shake: 0 },
  pull: { z0: 1.18, z1: 1, px0: 0, px1: 0, shake: 0 },
  panL: { z0: 1.12, z1: 1.12, px0: 60, px1: -60, shake: 0 },
  panR: { z0: 1.12, z1: 1.12, px0: -60, px1: 60, shake: 0 },
  shake: { z0: 1.04, z1: 1.04, px0: 0, px1: 0, shake: 18 },
  hand: { z0: 1.06, z1: 1.08, px0: 0, px1: 0, shake: 5 },
};

const Cam: React.FC<{ dur: number; cam?: string; at?: number; foc?: [number, number, number]; children: React.ReactNode }> = ({ dur, cam = "drift", at = 0, foc, children }) => {
  const f = useCurrentFrame() - at;
  const c = CAMS[cam] ?? CAMS.drift;
  const p = ease(Math.min(1, f / Math.max(1, dur)));
  const z = (c.z0 + (c.z1 - c.z0) * p) * (foc ? foc[2] : 1);
  const cl = (v: number, half: number, max: number) => Math.min(max - half / z, Math.max(half / z, v));   // khong lo vien den
  const fx = foc ? cl(foc[0], 540, 1080) : 540, fy = foc ? cl(foc[1], 960, 1920) : 960;
  const px = c.px0 + (c.px1 - c.px0) * p + (c.shake ? (random(`x${f}`) - 0.5) * c.shake : 0);
  const py = c.shake ? (random(`y${f}`) - 0.5) * c.shake : 0;
  return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute" }}>
    <g transform={`translate(${540 + px} ${960 + py}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
  </svg>;
};

const SUB_COL: Record<string, string> = { h: "#7ad0ff", w: "#ff8ac8", g: "#ffe36a", me: "#a8f0a0", "-": "#ffe36a" };
const SUB_Y = 1810, SUB_SAFE = 1520;   // vach phu de co dinh o day duoi khung hinh, khong che vat the
const SUB_MAX = 26;   // toi da ky tu tren MOT dong, dai hon thi tach thanh cum lan luot

/** Phu de 1 dong, chay tung chu theo nhip noi, mau theo nguoi noi (Bo = xanh, Mit = hong, dan/chu giai = vang). */
const Sub: React.FC<{ l: Line }> = ({ l }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const subY = useContext(Ctx).lines[0].safe ? SUB_SAFE : SUB_Y;
  const t = f / fps;
  const words = (l.cap ?? l.text).split(" ").filter(Boolean);
  const ngat = words.findIndex((w, i) => /[.?!]$/.test(w) && i < words.length - 1), dai = words.join(" ").length > SUB_MAX;   // cau dai: ngat o cuoi cau truoc, khoi roi mot chu le
  const chunks: string[][] = [];
  let cur: string[] = [];
  for (const [i, w] of words.entries()) {
    if (cur.length && ([...cur, w].join(" ").length > SUB_MAX || (dai && i === ngat + 1))) { chunks.push(cur); cur = []; }
    cur.push(w);
  }
  if (cur.length) chunks.push(cur);
  const flat = chunks.flat();
  const weight = flat.map((w) => w.length + 1);
  const total = weight.reduce((a, b) => a + b, 0);
  const span = Math.max(0.3, l.end - l.start) * 0.92;
  let acc = 0;
  const at = weight.map((w) => { const v = (acc / total) * span; acc += w; return v; });
  let idx = 0, ci = 0, seen = 0;
  for (let i = 0; i < chunks.length; i++) { if (t >= at[seen]) ci = i; seen += chunks[i].length; }
  const base = chunks.slice(0, ci).reduce((a, c) => a + c.length, 0);
  idx = base;
  const color = l.cc ?? SUB_COL[l.who] ?? "#fff";
  return <div style={{ position: "absolute", left: 0, right: 0, top: subY - 40, height: 80, textAlign: "center", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 900, fontSize: subY === SUB_Y ? 56 : 66, lineHeight: "80px", color, WebkitTextStroke: "10px #1a0a14", paintOrder: "stroke fill" }}>
    {chunks[ci].map((w, k) => <span key={k} style={{ opacity: t >= at[idx + k] ? 1 : 0 }}>{w}{k < chunks[ci].length - 1 ? " " : ""}</span>)}
  </div>;
};

const PopText: React.FC<{ text: string; x: number; y: number }> = ({ text, x, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 7, stiffness: 260 } });
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - 90, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 170, color: "#ffe36a", WebkitTextStroke: "24px #6e1414", paintOrder: "stroke fill", transform: `rotate(${-10 + Math.sin(f * 0.8) * 3}deg) scale(${0.3 + 0.9 * s})` }}>{text}</div>;
};

const TimeCard: React.FC<{ text: string; color?: string; dur: number }> = ({ text, color = "#ffe36a", dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 160 } });
  const out = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: out, transform: `translateY(${(1 - s) * -160}px) rotate(-2deg)` }}>
    <span style={{ display: "inline-block", padding: "16px 46px", background: color, border: `10px solid ${LINE}`, borderRadius: 18, fontFamily: FONT, fontWeight: 900, fontSize: 72, color: "#3a1a10" }}>{text}</span>
  </div>;
};

const Vignette: React.FC<{ a: number }> = ({ a }) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", pointerEvents: "none" }}>
    <defs><radialGradient id="vgn" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={a} /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#vgn)" />
  </svg>
);

/** Hieu ung phim cu: hat nhieu, soc doc, nhap nhay sang (tap phim cam). */
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.06 * Math.sin(f * 1.7) + 0.04 * (random(`fk${f}`) - 0.5);
  return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", pointerEvents: "none" }}>
    <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 11} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="1080" height="1920" filter="url(#gr)" opacity="0.22" style={{ mixBlendMode: "overlay" }} />
    {[0, 1, 2].map((i) => random(`sc${f}${i}`) > 0.55 ? <line key={i} x1={random(`sx${f}${i}`) * 1080} y1={0} x2={random(`sx${f}${i}`) * 1080 + 6} y2={1920} stroke="#fff" strokeWidth={2} opacity={0.35} /> : null)}
    <rect width="1080" height="1920" fill={flick > 0 ? "#fff" : "#000"} opacity={Math.abs(flick)} />
    <rect width="1080" height="1920" fill="url(#vgn)" opacity="0.9" />
  </svg>;
};

/** Chu hook 2 giay dau va cau hoi keo binh luan o khung cuoi. */
const HookText: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safe = useContext(Ctx).lines[0].safe;
  const s = safe ? 1 + 0.1 * Math.sin(Math.min(1, f / 9) * Math.PI) : spring({ frame: f, fps, config: { damping: 9, stiffness: 220 } });   // safe: du co ngay tu khung 0
  const out = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 40, right: 40, top: safe ? 275 : 150, textAlign: "center", opacity: out, transform: `scale(${0.5 + 0.5 * s}) rotate(${-2 + Math.sin(f * 0.5) * 0.8}deg)` }}>
    <span style={{ display: "inline-block", padding: "14px 40px", background: "#ffe36a", border: "10px solid #6b3a2a", borderRadius: 22, fontFamily: FONT, fontWeight: 900, fontSize: safe ? 88 : 78, lineHeight: 1.1, textWrap: safe ? "balance" : undefined, color: "#3a1a10" }}>{text}</span>
  </div>;
};
const EndQ: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => {
  const safe = useContext(Ctx).lines[0].safe;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 160 } });
  return <div style={{ position: "absolute", left: 50, right: 50, top: safe ? 285 : 200, textAlign: "center", transform: `translateY(${(1 - s) * -200}px)` }}>
    <span style={{ display: "inline-block", padding: "18px 38px", background: "#fff", border: "10px solid #6b3a2a", borderRadius: 24, fontFamily: FONT, fontWeight: 900, fontSize: 60, lineHeight: 1.15, textWrap: safe ? "balance" : undefined, color: "#3a1a10" }}>{text}<br /><span style={{ fontSize: 44, color: "#d83a7a" }}>{sub ?? "Bình luận cho mình biết nhé ♥"}</span></span>
  </div>;
};

/** Dia trung chay: so mieng mat dan theo tung cau (0 = nguyen, 4 = sach dia). */
const EggPlate: React.FC<{ f: number; bites: number }> = ({ f, bites }) => {
  const holes = [[690, 1262, 66], [600, 1290, 74], [410, 1296, 80], [430, 1236, 90]].slice(0, bites);
  return <g>
    <ellipse cx={540} cy={1284} rx={270} ry={84} fill="#fff" stroke={LINE} strokeWidth={9} />
    <ellipse cx={540} cy={1276} rx={206} ry={56} fill="#eef3f8" />
    {bites < 4 ? <>
      <mask id="egm"><rect width="1080" height="1920" fill="#fff" />{holes.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}</mask>
      <g mask="url(#egm)">
        <path d="M350 1272 Q344 1226 430 1222 Q500 1196 580 1216 Q690 1206 724 1254 Q748 1300 640 1312 Q540 1336 450 1316 Q356 1314 350 1272Z" fill="#4a3226" stroke={LINE} strokeWidth={8} />
        <path d="M384 1268 Q384 1240 450 1238 Q510 1216 580 1232 Q670 1226 692 1258 Q700 1288 620 1294 Q530 1312 460 1298 Q386 1298 384 1268Z" fill="#fffaf0" />
        <ellipse cx={530} cy={1254} rx={66} ry={36} fill="#ffb52e" stroke="#e08a1a" strokeWidth={6} />
        <ellipse cx={510} cy={1242} rx={20} ry={9} fill="#fff" opacity={0.8} />
      </g>
      {bites === 0 && [0, 1, 2].map((i) => <path key={i} d={`M${470 + i * 66} ${1190 - ((f * 1.2 + i * 20) % 50)} q-14 -22 0 -44 q14 -22 0 -44`} fill="none" stroke="#8a7a70" strokeWidth={8} strokeLinecap="round" opacity={0.45} />)}
    </> : [[470, 1270], [560, 1292], [610, 1262]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#4a3226" />)}
  </g>;
};
/** Nia xien mieng trung bay tu dia len mieng roi rut ve. */
const Fork: React.FC<{ k: number; x: number; y: number }> = ({ k, x, y }) => {
  if (k > 2) return null;
  const p = ease(k < 1 ? Math.max(0, k) : 2 - k), fx = 600 + (x - 600) * p, fy = 1250 + (y - 1250) * p;
  return <g transform={`translate(${fx} ${fy}) rotate(${-18 + 10 * p})`}>
    <path d="M0 0 L0 200 M-22 -26 L-22 10 Q0 34 22 10 L22 -26 M0 -26 L0 10" fill="none" stroke={LINE} strokeWidth={22} strokeLinecap="round" />
    <path d="M0 0 L0 200 M-22 -26 L-22 10 Q0 34 22 10 L22 -26 M0 -26 L0 10" fill="none" stroke="#dfe6ee" strokeWidth={10} strokeLinecap="round" />
    {k < 1 && <g><ellipse cy={-26} rx={46} ry={26} fill="#fffaf0" stroke="#4a3226" strokeWidth={9} /><circle cx={6} cy={-30} r={13} fill="#ffb52e" /></g>}
  </g>;
};

const BIEU = (getInputProps() as { bieu?: boolean }).bieu !== false;   // bieu cam nang cap: nguoi dung chot, mac dinh bat (video ngan)
const BONG: React.CSSProperties | undefined = DEP ? { filter: "drop-shadow(8px 14px 0 rgba(74,30,48,0.2))" } : undefined;   // bong do cua dao cu
type Act = ReturnType<typeof useAct>;

const Scene: React.FC<{ sid: string; dur: number }> = ({ sid, dur }) => {
  const tl = useContext(Ctx);
  const ls = tl.lines.filter((l) => l.scene === sid);
  const first = ls[0];
  const t0 = first.t0;
  const a = useAct("w", ls, t0, 0);
  const b = useAct("h", ls, t0, 6);
  const f = a.f;
  const split = Array.isArray(first.set);
  const setNames = (split ? first.set : [first.set]) as (string | undefined)[];
  const outs = setNames.map((n) => (n && SETS[n === undefined ? "" : n] ? SETS[n](f) : null));
  const acts = { h: b, w: a };
  const cur = activeAt(ls, a.t);
  const lf = (a.t - cur.t0) * tl.fps;                         // so khung tinh tu dau cau hien tai
  const posAt = (who: "h" | "w"): { p: Pos; moving: boolean } | null => {
    const mv = ls.filter((l) => l[who] && l.t0 <= a.t + 1e-6);
    const last = mv[mv.length - 1] ?? first;
    if (!last[who]) return null;
    if (last === first) return { p: last[who]!, moving: false };
    const to = last[who]!, pv = mv[mv.length - 2]?.[who] ?? to;
    const from = pv.length >= 6 ? pv.slice(3, 6) : pv;
    const raw = Math.min(1, (a.t - last.t0) / 0.5), k = ease(raw);
    return { p: [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * k), moving: raw < 1 };
  };

  // "tay:bo:L/R": L, R la "-" (de tay buong), "an" (giau, dao cu tu ve) hoac "dx,dy[,cx,cy][~]" tinh tu tam nguoi do
  const cam: Partial<Record<"h" | "w", string[]>> = {};
  for (const p of cur.pr ?? []) if (p.startsWith("tay:")) { const [, ai, v] = p.split(":"); cam[ai === "bo" ? "h" : "w"] = v.split("/"); }
  const dung: Partial<Record<"h" | "w", { x: number; y: number; sc: number; rot: number; tilt: number }>> = {};
  const tayCam = () => (["h", "w"] as const).map((who) => { const st = dung[who]; if (!st) return null; return (cam[who] ?? []).map((v, i) => {
    if (v === "-" || v === "an") return null;
    const s = i ? 1 : -1, rung = v.includes("~") ? Math.sin(f * 0.7 + i * 2) * 14 : 0, n = v.replace("~", "").split(",").map(Number);
    const at = (dx: number, dy: number): [number, number] => [st.x + dx * st.sc, st.y + dy * st.sc];
    const [x1, y1] = at(s * 104, 225), [x2, y2] = at(n[0], n[1] + rung), [cx, cy] = n.length > 3 ? at(n[2], n[3]) : [(x1 + x2) / 2 + s * 14, (y1 + y2) / 2 + 30];
    return <g key={who + i}><NetTay d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} x={x2} y={y2} mau={CAST[who].head} sc={st.sc} vien={LINE} ao={SLEEVE[who === "h" ? `bo:${first.cH}` : `mit:${first.cW}`]} vai={[x1, y1, s]} /></g>;
  }); });

  const char = (who: "h" | "w", panelDy = 0) => {
    const st = posAt(who);
    if (!st) return null;
    const pos = st.p;
    const act = acts[who];
    const p = ease(Math.min(1, f / Math.max(1, dur)));
    const [x0, y0, s0] = pos;
    const [x1, y1, s1] = pos.length >= 6 ? [pos[3], pos[4], pos[5]] : [x0, y0, s0];
    let x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p;
    const sc = s0 + (s1 - s0) * p;
    let rot = act.rot;
    const own = who === "h" ? cur.ah : cur.aw;
    const an = st.moving && !own ? "walk" : (own ?? (tl.lines[0].safe ? undefined : who === "h" ? first.ah : first.aw));
    // hanh dong mot lan, tinh tu dau cau: nhay giat minh, cui xuong, nga ve phia ban dien
    const dirIn = (pos[0] < 540 ? 1 : -1);
    if (an === "jump") y -= Math.max(0, Math.sin(Math.min(1, lf / 11) * Math.PI)) * 120;
    if (an === "sink") y += ease(Math.min(1, lf / 14)) * 70;
    if (an === "lean") { const k = ease(Math.min(1, lf / 12)); x += dirIn * 60 * k; rot += dirIn * 9 * k; }
    if (an === "away") { const k = ease(Math.min(1, lf / 10)); x -= dirIn * 50 * k; rot -= dirIn * 10 * k; }
    if (an === "spring") y -= Math.max(0, Math.sin(Math.min(1, lf / 14) * Math.PI)) * 260;
    if (an === "no") x += Math.sin(f * 0.6) * 16;
    if (an === "fly") { rot += -78 * ease(Math.min(1, lf / 10)); y -= Math.sin(Math.min(1, lf / 14) * Math.PI) * 160; }
    const spin = an === "spin" ? Math.cos(Math.min(1, lf / 30) * Math.PI * 2) : 1;
    if (an === "nod") y += Math.abs(Math.sin(f * 0.28)) * 22;
    if (an === "sneak") { rot += Math.sin(f * 0.18) * 4; y += Math.abs(Math.sin(f * 0.18)) * -14; }
    if (an === "walk") { rot += Math.sin(f * 0.35) * 5; y += Math.abs(Math.sin(f * 0.35)) * -26; }
    if (an === "hop") y -= Math.abs(Math.sin(f * 0.3)) * 70;
    if (an === "shiver") x += Math.sin(f * 2.3) * 6;
    if (an === "sleep") { rot += 6; y += 20 + Math.sin(f * 0.1) * 6; }
    const puff = (cur.puff ?? "").includes(who) ? 1 : 0;
    const tint = who === "h" ? first.tH : first.tW; const cosv = who === "h" ? first.cH : first.cW;
    const an2 = cam[who]?.map((v) => v !== "-") as [boolean, boolean] | undefined;
    dung[who] = { x, y: y + act.bob * (an ? 0 : 1) + panelDy, sc: sc * act.s, rot, tilt: act.tilt };
    const ch = <Char khoi={DEP} bieu={BIEU} ngu={(who === "h" ? cur.eH : cur.eW) === "sleep"} anTay={an2} who={who} cos={cosv} x={x} y={y + act.bob * (an ? 0 : 1) + panelDy} sc={sc * act.s} sx={act.sx * (Math.abs(spin) < 0.12 ? 0.12 : spin)} sy={act.sy} rot={rot} mouth={act.amp} pose={act.pose} tear={act.tear}
      blink={act.blink} earRot={act.earRot} arm={act.arm} tilt={act.tilt} tailRot={act.tailRot} flip={(first.flip ?? "").includes(who)}
      holdPhone={(first.hold ?? "").includes(who)} puff={puff} bowc={who === "w" ? cur.bowW : undefined} mark={who === "h" ? cur.mkH : cur.mkW} shadowY={null} />;
    const cape = who === "h" && first.capeH ? <g transform={`translate(${x} ${y + act.bob}) scale(${sc * act.s})`}><path d={`M-120 180 Q${-230 + Math.sin(f * 0.3) * 20} 380 -170 480 L170 480 Q${230 + Math.sin(f * 0.3) * 20} 380 120 180 Z`} fill={first.capeH} stroke="#6b1010" strokeWidth="9" strokeLinejoin="round" /></g> : null;
    return <>{DEP && y0 > 800 && <ellipse cx={x} cy={y0 + 420 * sc} rx={150 * sc} ry={20 * sc} fill="#4a1e30" opacity={0.24} />}{<BongSau id={who} x={x} y={y + panelDy} sc={sc} />}{cape}{tint ? <g style={{ filter: tint }}>{ch}</g> : ch}</>;
  };

  const order = (first.order ?? "wh").split("") as ("h" | "w")[];

  if (split) {
    return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute" }}>
      <defs><clipPath id="ptop"><rect width="1080" height="950" /></clipPath><clipPath id="pbot"><rect width="1080" height="950" /></clipPath></defs>
      <g clipPath="url(#ptop)">{outs[0]?.back}{char("w")}{outs[0]?.front}</g>
      <g transform="translate(0 970)" clipPath="url(#pbot)">{outs[1]?.back}{char("h")}{outs[1]?.front}</g>
      <rect y="950" width="1080" height="20" fill="#111" />
      {ci(540, 960, 16, f % 30 < 15 ? "#ff5a5a" : "#5a1a1a")}
    </svg>;
  }
  const S = outs[0];
  const prs = (sau: boolean, phu = false) => (cur.pr ?? []).map((p, i) => {
    const [ten, theo] = p.split("@"), [n, arg = ""] = ten.split(":");
    if (!PROPS[n] || SAU.includes(n) !== sau || PHU.includes(n) !== phu) return null;
    const st = theo ? dung[theo === "bo" ? "h" : "w"] : undefined;   // "@bo": di theo Bo, lech so voi cho dung chuan
    if (st && DAU.includes(n)) return <g key={i} transform={`translate(${st.x} ${st.y}) rotate(${st.rot}) scale(${st.sc}) rotate(${st.tilt} 0 165)`}>{PROPS[n](f, lf, arg)}</g>;   // doi tren dau: nghieng theo dau
    return <g key={i} transform={st ? `translate(${st.x - (theo === "bo" ? 290 : 790)} ${st.y - 870})` : undefined}>{PROPS[n](f, lf, arg)}</g>;
  });
  const nguoi = order.map((w) => <g key={w}>{char(w)}</g>);   // tinh truoc de dao cu sau lung (@bo, @mit) biet cho dung
  const camOwn = cur !== first && (cur.cam !== undefined || cur.foc !== undefined);
  const lineDur = (cur.t1 - cur.t0) * tl.fps;
  return <>
    <Cam dur={camOwn ? lineDur : dur} at={camOwn ? (cur.t0 - t0) * tl.fps : 0} cam={cur.cam ?? first.cam} foc={cur.foc}>
      {S?.back}
      {DEP && <rect width="1080" height="1920" fill="#fff" opacity={0.05} />}
      <g style={BONG}>{prs(true)}</g>
      {nguoi}
      {S?.front}
      <g style={BONG}>{prs(false)}</g>
      {tayCam()}
      {prs(false, true)}
      {cur.bites !== undefined && <EggPlate f={f} bites={cur.bites} />}
      {cur.bite && (() => { const q = posAt(cur.bite!)!.p; return <Fork k={lf / 13} x={q[0]} y={q[1] + 92 * q[2]} />; })()}
    </Cam>
    {tl.lines[0].safe && <AnhSang />}
    {first.dim ? <Vignette a={first.dim} /> : null}
  </>;
};
const ci = (x: number, y: number, r: number, fill: string) => <circle cx={x} cy={y} r={r} fill={fill} stroke="#000" strokeWidth={4} />;

export const Video: React.FC<{ tl: Timeline }> = ({ tl }) => {
  const { fps } = useVideoConfig();
  const f = useCurrentFrame();
  const t = f / fps;
  const ids = Array.from(new Set(tl.lines.map((l) => l.scene)));
  const scenes = ids.map((id) => {
    const ls = tl.lines.filter((l) => l.scene === id);
    return { id, first: ls[0], t0: ls[0].t0, t1: ls[ls.length - 1].t1 };
  });
  const flash = scenes.reduce((m, s) => (s.first.tr === "flash" && t >= s.t0 ? Math.max(m, interpolate(t - s.t0, [0, 0.12], [0.8, 0], { extrapolateRight: "clamp" })) : m), 0);
  const fade = scenes.reduce((m, s) => (s.first.tr === "fade" && t >= s.t0 ? Math.max(m, interpolate(t - s.t0, [0, 0.45], [1, 0], { extrapolateRight: "clamp" })) : m), 0);
  const wipe = scenes.reduce((m, s) => (s.first.tr === "wipe" && t >= s.t0 && t - s.t0 < 0.35 ? (t - s.t0) / 0.35 : m), -1);
  return (
    <Ctx.Provider value={tl}>
      <AbsoluteFill style={{ background: "#000", "--chu": FONT } as React.CSSProperties}>
        {scenes.map((s, i) => {
          const from = Math.round(s.t0 * fps), dur = Math.round(s.t1 * fps) - from;
          return <Sequence key={s.id} from={from} durationInFrames={dur + (i === scenes.length - 1 ? 12 : 0)}>
            <AbsoluteFill style={s.first.bw ? { filter: "grayscale(1) contrast(1.18) brightness(1.04)" } : undefined}><Scene sid={s.id} dur={dur} /></AbsoluteFill>
            {s.first.bw && <><Vignette a={0.55} /><Grain /></>}
            {s.first.card && <TimeCard text={s.first.card} color={s.first.cardc} dur={Math.min(dur, 42)} />}
          </Sequence>;
        })}
        {tl.lines.filter((l) => (l.cap ?? l.text) && !l.ccap).map((l, i) => {
          const a = Math.round(l.start * fps), b = Math.round((l.end + 0.2) * fps);
          return <Sequence key={i} from={a} durationInFrames={Math.max(6, b - a)}><Sub l={l} /></Sequence>;
        })}
        {tl.lines[0].hook && <Sequence from={0} durationInFrames={Math.round(2.3 * fps)}><HookText text={tl.lines[0].hook} dur={Math.round(2.3 * fps)} /></Sequence>}
        {tl.lines[tl.lines.length - 1].endq && <Sequence from={Math.max(0, Math.round((tl.total - 2.6) * fps))}><EndQ text={tl.lines[tl.lines.length - 1].endq!} sub={tl.lines[tl.lines.length - 1].endq2} /></Sequence>}
        {tl.lines.filter((l) => l.pop).map((l, i) => <Sequence key={`p${i}`} from={Math.round(l.start * fps)} durationInFrames={20}><PopText text={l.pop![0]} x={l.pop![1]} y={l.pop![2]} /></Sequence>)}
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
        <AbsoluteFill style={{ background: "#000", opacity: fade }} />
        {wipe >= 0 && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${wipe * 130 - 30}%`, width: "30%", background: "#000" }} />}
        <Audio src={staticFile(`${tl.id}/mix.wav`)} />
      </AbsoluteFill>
    </Ctx.Provider>
  );
};
