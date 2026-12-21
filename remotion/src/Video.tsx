import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Eyes, Brow } from "./Char";
import { Char } from "./CharOtter";
import { poseOf, smoothPose } from "./rig";
import { SETS as OLD_SETS } from "./Sets";
import { NEW_SETS } from "./SetsNew";
const SETS = { ...OLD_SETS, ...NEW_SETS };

/** Moi canh tu khai bao "khung hinh" (set, may quay, vi tri nhan vat). Khong con 5 bo cuc co dinh. */
export type Pos = number[]; // [x, y, scale] hoac [x0, y0, s0, x1, y1, s1] (di chuyen trong canh)
export type Line = {
  scene: string; who: "h" | "w" | "g" | "-"; text: string; cap?: string; t0: number; start: number; end: number; t1: number; env: number[];
  set?: string | string[]; cam?: string; h?: Pos; w?: Pos; flip?: string; hold?: string; order?: string;
  card?: string; cardc?: string; cy?: number; cs?: number; cc?: string; tr?: string; dim?: number; ccap?: boolean;
  eH?: string; eW?: string; bH?: string; bW?: string; ah?: string; aw?: string; lookH?: [number, number]; lookW?: [number, number];
  pop?: [string, number, number]; bw?: boolean; cH?: string; cW?: string; tH?: string; tW?: string; capeH?: string; hook?: string; endq?: string;
};
export type Timeline = { id: string; fps: number; total: number; lines: Line[] };

const Ctx = createContext<Timeline>(null as unknown as Timeline);
const FONT = "Arial, 'Segoe UI', sans-serif";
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
  const amp = ampAt(ls, tl.fps, who, t);
  const pop = spring({ frame: f - delay, fps, config: { damping: 8, stiffness: 170, mass: 0.7 } });
  const speaking = amp > 0.05;
  const talk = speaking ? Math.sin(f * 0.9) * 0.02 + amp * 0.05 : 0;
  const blink = (f + (who === "h" ? 40 : 0)) % 100 < 4 ? 0.1 : 1;
  const pose = smoothPose((tt) => {
    const l = activeAt(ls, tt);
    return poseOf(((who === "h" ? l.eH : l.eW) ?? "open") as Eyes, ((who === "h" ? l.bH : l.bW) ?? "none") as Brow);
  }, t, 30);
  const cur = activeAt(ls, t);
  return {
    f, t, amp, pose, tear: (who === "h" ? cur.eH : cur.eW) === "cry", s: 0.8 + 0.2 * pop, sx: 1 - talk, sy: 1 + talk,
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

const Cam: React.FC<{ dur: number; cam?: string; children: React.ReactNode }> = ({ dur, cam = "drift", children }) => {
  const f = useCurrentFrame();
  const c = CAMS[cam] ?? CAMS.drift;
  const p = ease(Math.min(1, f / Math.max(1, dur)));
  const z = c.z0 + (c.z1 - c.z0) * p;
  const px = c.px0 + (c.px1 - c.px0) * p + (c.shake ? (random(`x${f}`) - 0.5) * c.shake : 0);
  const py = c.shake ? (random(`y${f}`) - 0.5) * c.shake : 0;
  return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute" }}>
    <g transform={`translate(${540 + px} ${960 + py}) scale(${z}) translate(-540 -960)`}>{children}</g>
  </svg>;
};

const SUB_COL: Record<string, string> = { h: "#7ad0ff", w: "#ff8ac8", g: "#ffe36a", "-": "#ffe36a" };
const SUB_Y = 1810;   // vach phu de co dinh o day duoi khung hinh, khong che vat the
const SUB_MAX = 26;   // toi da ky tu tren MOT dong, dai hon thi tach thanh cum lan luot

/** Phu de 1 dong, chay tung chu theo nhip noi, mau theo nguoi noi (Bo = xanh, Mit = hong, dan/chu giai = vang). */
const Sub: React.FC<{ l: Line }> = ({ l }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const words = (l.cap ?? l.text).split(" ").filter(Boolean);
  const chunks: string[][] = [];
  let cur: string[] = [];
  for (const w of words) {
    if (cur.length && [...cur, w].join(" ").length > SUB_MAX) { chunks.push(cur); cur = []; }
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
  return <div style={{ position: "absolute", left: 0, right: 0, top: SUB_Y - 40, height: 80, textAlign: "center", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 900, fontSize: 56, lineHeight: "80px", color, WebkitTextStroke: "10px #1a0a14", paintOrder: "stroke fill" }}>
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
  const s = spring({ frame: f, fps, config: { damping: 9, stiffness: 220 } });
  const out = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 40, right: 40, top: 150, textAlign: "center", opacity: out, transform: `scale(${0.5 + 0.5 * s}) rotate(${-2 + Math.sin(f * 0.5) * 0.8}deg)` }}>
    <span style={{ display: "inline-block", padding: "14px 40px", background: "#ffe36a", border: "10px solid #6b3a2a", borderRadius: 22, fontFamily: FONT, fontWeight: 900, fontSize: 78, lineHeight: 1.1, color: "#3a1a10" }}>{text}</span>
  </div>;
};
const EndQ: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 160 } });
  return <div style={{ position: "absolute", left: 50, right: 50, top: 200, textAlign: "center", transform: `translateY(${(1 - s) * -200}px)` }}>
    <span style={{ display: "inline-block", padding: "18px 38px", background: "#fff", border: "10px solid #6b3a2a", borderRadius: 24, fontFamily: FONT, fontWeight: 900, fontSize: 60, lineHeight: 1.15, color: "#3a1a10" }}>{text}<br /><span style={{ fontSize: 44, color: "#d83a7a" }}>Bình luận cho mình biết nhé ♥</span></span>
  </div>;
};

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

  const char = (who: "h" | "w", panelDy = 0) => {
    const pos = first[who];
    if (!pos) return null;
    const act = acts[who];
    const p = ease(Math.min(1, f / Math.max(1, dur)));
    const [x0, y0, s0] = pos;
    const [x1, y1, s1] = pos.length >= 6 ? [pos[3], pos[4], pos[5]] : [x0, y0, s0];
    let x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p;
    const sc = s0 + (s1 - s0) * p;
    let rot = act.rot;
    const an = who === "h" ? first.ah : first.aw;
    if (an === "sneak") { rot += Math.sin(f * 0.18) * 4; y += Math.abs(Math.sin(f * 0.18)) * -14; }
    if (an === "walk") { rot += Math.sin(f * 0.35) * 5; y += Math.abs(Math.sin(f * 0.35)) * -26; }
    if (an === "hop") y -= Math.abs(Math.sin(f * 0.3)) * 70;
    if (an === "shiver") x += Math.sin(f * 2.3) * 6;
    if (an === "sleep") { rot += 6; y += 20 + Math.sin(f * 0.1) * 6; }
    const look = who === "h" ? first.lookH : first.lookW;
    const tint = who === "h" ? first.tH : first.tW; const cosv = who === "h" ? first.cH : first.cW;
    const ch = <Char who={who} cos={cosv} x={x} y={y + act.bob * (an ? 0 : 1) + panelDy} sc={sc * act.s} sx={act.sx} sy={act.sy} rot={rot} mouth={act.amp} pose={act.pose} tear={act.tear}
      blink={act.blink} earRot={act.earRot} arm={act.arm} tilt={act.tilt} tailRot={act.tailRot} flip={(first.flip ?? "").includes(who)}
      holdPhone={(first.hold ?? "").includes(who)} look={look} shadowY={null} />;
    const cape = who === "h" && first.capeH ? <g transform={`translate(${x} ${y + act.bob}) scale(${sc * act.s})`}><path d={`M-120 180 Q${-230 + Math.sin(f * 0.3) * 20} 380 -170 480 L170 480 Q${230 + Math.sin(f * 0.3) * 20} 380 120 180 Z`} fill={first.capeH} stroke="#6b1010" strokeWidth="9" strokeLinejoin="round" /></g> : null;
    return <>{cape}{tint ? <g style={{ filter: tint }}>{ch}</g> : ch}</>;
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
  return <>
    <Cam dur={dur} cam={first.cam}>
      {S?.back}
      {order.map((w) => <g key={w}>{char(w)}</g>)}
      {S?.front}
    </Cam>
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
      <AbsoluteFill style={{ background: "#000" }}>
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
        {tl.lines[tl.lines.length - 1].endq && <Sequence from={Math.max(0, Math.round((tl.total - 2.6) * fps))}><EndQ text={tl.lines[tl.lines.length - 1].endq!} /></Sequence>}
        {tl.lines.filter((l) => l.pop).map((l, i) => <Sequence key={`p${i}`} from={Math.round(l.start * fps)} durationInFrames={20}><PopText text={l.pop![0]} x={l.pop![1]} y={l.pop![2]} /></Sequence>)}
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
        <AbsoluteFill style={{ background: "#000", opacity: fade }} />
        {wipe >= 0 && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${wipe * 130 - 30}%`, width: "30%", background: "#000" }} />}
        <Audio src={staticFile(`${tl.id}/mix.wav`)} />
      </AbsoluteFill>
    </Ctx.Provider>
  );
};
