import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Eyes, Brow } from "./Char";
import { Char } from "./CharOtter";
import { poseOf, smoothPose } from "./rig";
import { SETS } from "./sets";
import { FX, Ev } from "./fx";

export type Line = {
  scene: string; layout: "wide" | "close" | "burst" | "panic" | "twist"; who: "h" | "w"; text: string;
  t0: number; start: number; end: number; t1: number; env: number[];
  focus?: "h" | "w"; eH?: string; eW?: string; bH?: string; bW?: string;
  bg?: [string, string]; prop?: [string, string]; big?: [string, string]; floor?: string;
  set?: string; cam?: string; pos?: Partial<Record<"h" | "w", [number, number, number, number?]>>; kW?: number; kH?: number; look?: string; shadow?: number;
};
export type Timeline = { id: string; fps: number; total: number; lines: Line[]; events: Ev[] };

const Ctx = createContext<Timeline>(null as unknown as Timeline);
const FONT = "Arial, 'Segoe UI', sans-serif";
const LINE = "#6b3a2a";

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

const Cam: React.FC<{ dur: number; children: React.ReactNode; shake?: number; mode?: string }> = ({ dur, children, shake = 0, mode = "push" }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / Math.max(1, dur));
  const z = mode === "pull" ? 1.12 - 0.12 * k : mode === "pan" ? 1.08 : mode === "none" ? 1 : 1 + 0.06 * k;
  const px = mode === "pan" ? -40 + 80 * k : 0;
  const sx = shake ? (random(`x${f}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`y${f}`) - 0.5) * shake : 0;
  return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute" }}>
    <g transform={`translate(${540 + sx + px} ${960 + sy}) scale(${z}) translate(-540 -960)`}>{children}</g>
  </svg>;
};

const Bg: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect width="1080" height="1920" fill="url(#g)" /></>
);

const Caption: React.FC<{ text: string; y: number; size?: number; color?: string; stroke?: string; shake?: number }> = ({ text, y, size = 74, color = "#fff", stroke = "#3c1e28", shake = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 220 } });
  const lines: string[] = [];
  let cur = "";
  for (const w of text.split(" ")) { const n = (cur + " " + w).trim(); if (n.length * size * 0.56 > 820 && cur) { lines.push(cur); cur = w; } else cur = n; }
  lines.push(cur);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y - (lines.length * size * 1.25) / 2, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.25, color, WebkitTextStroke: `${size * 0.16}px ${stroke}`, paintOrder: "stroke fill", transform: `translate(${(random(`cx${f}`) - 0.5) * shake}px, ${(random(`cy${f}`) - 0.5) * shake}px) scale(${0.7 + 0.3 * s})` }}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div>;
};

const Phone: React.FC<{ x: number; y: number; w: number; h: number; label?: string }> = ({ x, y, w, h, label }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={30} fill="#282840" stroke={LINE} strokeWidth={8} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={20} fill="#82beff" />
    {label && <text x={x + w / 2} y={y + h / 2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#fff" stroke="#1e3c78" strokeWidth={6} paintOrder="stroke">{label}</text>}
  </g>
);
const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string; size?: number }> = ({ x, y, w, h, label, size = 56 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={22} fill="#965f3c" stroke={LINE} strokeWidth={8} />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h * 0.4} rx={10} fill="#ebe1be" stroke={LINE} strokeWidth={5} />
    <text x={x + w / 2} y={y + h * 0.84} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill="#fff" stroke="#502814" strokeWidth={6} paintOrder="stroke">{label}</text>
  </g>
);
const Sparkle: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (
  <polygon transform={`translate(${x} ${y}) rotate(${rot})`} fill="#fff078" points={`0,${-r} ${r * 0.25},${-r * 0.25} ${r},0 ${r * 0.25},${r * 0.25} 0,${r} ${-r * 0.25},${r * 0.25} ${-r},0 ${-r * 0.25},${-r * 0.25}`} />
);
const Heart: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path transform={`translate(${x} ${y}) scale(${r / 30})`} fill="#ff78a0" d="M0 30 C-45 -5 -30 -40 0 -18 C30 -40 45 -5 0 30Z" />
);

const Scene: React.FC<{ sid: string; dur: number }> = ({ sid, dur }) => {
  const tl = useContext(Ctx);
  const ls = tl.lines.filter((l) => l.scene === sid);
  const first = ls[0];
  const t0 = first.t0, t1 = ls[ls.length - 1].t1;
  const a = useAct("w", ls, t0, 0);
  const b = useAct("h", ls, t0, 6);
  const [c1, c2] = first.bg ?? ["#bed7f5", "#7896d2"];
  const prop = first.prop;
  const fw = first.focus ?? "h";
  const focusAct = fw === "w" ? a : b;
  const f = a.f, t = a.t;
  const set = SETS[first.set ?? "plain"] ?? SETS.plain;
  const evs = tl.events.filter((e) => e.t >= t0 - 0.01 && e.t < t1);
  const fxNodes = (layer: "back" | "front") => evs.filter((e) => t >= e.t && FX[e.n]?.layer === layer).map((e, i) => {
    const C = FX[e.n].C; return <C key={`${layer}${i}`} tau={t - e.t} x={e.x} y={e.y} s={e.s} a={e.a} />;
  });
  const sweep = first.look === "sweep" ? [Math.sin(f * 0.22) * 16, Math.sin(f * 0.11) * 4] as [number, number] : undefined;

  const ch = (who: "h" | "w", act: ReturnType<typeof useAct>, d: [number, number, number, number?], extra: Partial<React.ComponentProps<typeof Char>> = {}) => (
    <Char who={who} x={d[0]} y={d[1]} sc={d[2] * act.s} flip={!!d[3]} sx={act.sx} sy={act.sy} rot={act.rot} mouth={act.amp} pose={act.pose} tear={act.tear}
      blink={act.blink} earRot={act.earRot} arm={act.arm} tilt={act.tilt} tailRot={act.tailRot} bags={who === "w" ? first.kW ?? 0 : first.kH ?? 0} {...extra} />
  );
  const P = first.pos ?? {};
  const layers = (chars: React.ReactNode) => <>
    <set.Bg f={f} c={[c1, c2]} />
    {fxNodes("back")}
    {chars}
    {set.Fg && <set.Fg f={f} c={[c1, c2]} />}
    {fxNodes("front")}
  </>;

  if (first.layout === "wide") {
    const hasPhone = !!prop;
    return <Cam dur={dur} mode={first.cam}>{layers(<>
      {ch("w", a, P.w ?? [300, 980, 0.8], { look: [8, 0] })}
      {ch("h", b, P.h ?? [800, 1000, 0.8], { holdPhone: hasPhone, look: sweep })}
    </>)}</Cam>;
  }
  if (first.layout === "close") {
    return <Cam dur={dur} mode={first.cam}>{layers(<>
      {ch(fw, focusAct, P[fw] ?? [540, 850, 1.55], { holdPhone: !!prop, look: sweep })}
      {prop && (prop[1] === "phone" ? <Phone x={330} y={1480} w={420} h={420} label={prop[0]} /> : <Card x={270} y={1500} w={540} h={340} label={prop[0]} />)}
    </>)}</Cam>;
  }
  if (first.layout === "burst") {
    const [r1, r2] = first.bg ?? ["#ff7850", "#ffa064"];
    return <>
      <Cam dur={dur} shake={26} mode={first.cam ?? "none"}>
        <rect width="1080" height="1920" fill={r1} />
        {Array.from({ length: 24 }).map((_, k) => {
          const a0 = (k * Math.PI * 2) / 24 + f * 0.012, a1 = ((k + 0.5) * Math.PI * 2) / 24 + f * 0.012;
          return <polygon key={k} fill={r2} points={`540,800 ${540 + 2600 * Math.cos(a0)},${800 + 2600 * Math.sin(a0)} ${540 + 2600 * Math.cos(a1)},${800 + 2600 * Math.sin(a1)}`} />;
        })}
        {fxNodes("back")}
        {ch(fw, focusAct, P[fw] ?? [540, 860, 1.6 * (1 + 0.05 * Math.sin(f))], { mouth: Math.max(focusAct.amp, 0.2), arm: 30, earRot: focusAct.earRot * 2.5 })}
        {fxNodes("front")}
      </Cam>
      <Caption text={first.big?.[0] ?? ""} y={1520} size={150} color="#ffeb46" stroke="#6e1414" shake={18} />
      <Caption text={first.big?.[1] ?? ""} y={1700} size={150} color="#ffeb46" stroke="#6e1414" shake={18} />
    </>;
  }
  if (first.layout === "panic") {
    return <Cam dur={dur} mode={first.cam}>{layers(<>
      {ch(fw, focusAct, P[fw] ?? [540 + Math.sin(f * 1.8) * 7, 880, 1.45], { look: [(random(`lx${f}`) - 0.5) * 20, 0], earRot: focusAct.earRot * 2 })}
      {[0, 1, 2].map((k) => {
        const ph = ((f / 30) * 0.9 + k * 0.33) % 1;
        return <path key={k} opacity={Math.min(1, ph * 6) * (1 - ph)} transform={`translate(${540 + (k - 1) * 150} ${650 + ph * 200})`} d="M0 -28 Q22 6 0 22 Q-22 6 0 -28Z" fill="#8fd6ff" stroke={LINE} strokeWidth={5} />;
      })}
      <text x="840" y="640" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#ff6a6a" stroke="#6b2a2a" strokeWidth={14} paintOrder="stroke" transform={`rotate(${10 + Math.sin(f * 0.9) * 5} 840 600)`}>!</text>
    </>)}</Cam>;
  }
  // twist
  const win = fw === "w" ? a : b, lose = fw === "w" ? b : a;
  const loser = fw === "w" ? "h" : "w";
  return <Cam dur={dur} mode={first.cam}>{layers(<>
    {first.set === undefined || first.set === "plain" ? <>
      {Array.from({ length: 8 }).map((_, k) => <Sparkle key={k} x={80 + random(`sx${k}`) * 920} y={150 + random(`sy${k}`) * 650 + Math.sin(f * 0.15 + k) * 20} r={30 + 14 * Math.sin(f * 0.25 + k)} rot={f * 2 + k * 40} />)}
      {Array.from({ length: 5 }).map((_, k) => <Heart key={k} x={80 + random(`hx${k}`) * 920} y={1700 - ((f * 3 + random(`hy${k}`) * 1500) % 1500)} r={30} />)}
    </> : null}
    {ch(fw, win, P[fw] ?? [330, 1010 + win.bob, 1.12], { shadowY: first.shadow ?? null })}
    {ch(loser, lose, P[loser] ?? [790, 1290 + (lose.tear ? Math.sin(f * 0.5) * 4 : 0), 0.6], { shadowY: first.shadow ? first.shadow + 80 : null })}
    {prop && <Card x={680} y={1560} w={220} h={140} label={prop[0]} size={prop[0].length > 4 ? 34 : 52} />}
  </>)}</Cam>;
};

export const Video: React.FC<{ tl: Timeline }> = ({ tl }) => {
  const { fps } = useVideoConfig();
  const f = useCurrentFrame();
  const t = f / fps;
  const ids = Array.from(new Set(tl.lines.map((l) => l.scene)));
  const scenes = ids.map((id) => {
    const ls = tl.lines.filter((l) => l.scene === id);
    return { id, t0: ls[0].t0, t1: ls[ls.length - 1].t1 };
  });
  const capY = (l: Line) => (l.layout === "twist" ? 480 : l.layout === "close" ? 270 : l.layout === "panic" ? 1720 : 1560);
  return (
    <Ctx.Provider value={tl}>
      <AbsoluteFill style={{ background: "#000" }}>
        {scenes.map((s, i) => {
          const from = Math.round(s.t0 * fps), dur = Math.round(s.t1 * fps) - from;
          return <Sequence key={s.id} from={from} durationInFrames={dur + (i === scenes.length - 1 ? 12 : 0)}>
            <AbsoluteFill><Scene sid={s.id} dur={dur} /></AbsoluteFill>
          </Sequence>;
        })}
        {tl.lines.filter((l) => l.layout !== "burst").map((l, i) => {
          const a = Math.round(l.start * fps), b = Math.round((l.end + 0.15) * fps);
          return <Sequence key={i} from={a} durationInFrames={b - a}><Caption text={l.text} y={capY(l)} /></Sequence>;
        })}
        <AbsoluteFill style={{ background: "#fff", opacity: scenes.reduce((m, s) => (t >= s.t0 ? Math.max(m, interpolate(t - s.t0, [0, 0.1], [0.5, 0], { extrapolateRight: "clamp" })) : m), 0) }} />
        <Audio src={staticFile(`${tl.id}/mix.wav`)} />
      </AbsoluteFill>
    </Ctx.Provider>
  );
};
