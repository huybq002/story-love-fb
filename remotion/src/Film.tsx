import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Eyes, Brow } from "./Char";
import { Char, CAST } from "./CharOtter";
import { poseOf, smoothPose } from "./rig";
import { FSETS } from "./FilmSets";
import { PropSpec, renderProp } from "./FilmProps";

/** Phim dai 16:9 (1920x1080). Nhieu nhan vat trong mot khung, trang phuc, nhan vat tu nhin ve nguoi dang noi. */
export type FLine = {
  scene: string; who: string; text: string; cap?: string; t0: number; start: number; end: number; t1: number; env: number[];
  set?: string; cam?: string; cast?: Record<string, number[]>; cos?: Record<string, string>; emo?: Record<string, [string, string]>;
  anim?: Record<string, string>; flip?: string[]; card?: string; title?: [string, string]; tr?: string; cont?: boolean; arr?: string[]; scr?: string; scrn?: string; scrw?: string; scrh?: string; go?: Record<string, number[]>; cf?: number[]; cz?: number; cz0?: number; lean?: Record<string, number>; props?: PropSpec[]; mv?: number; hook?: string; endq?: string;
  pop?: [string, number, number]; phone?: boolean; zoom?: number;
};
export type FTimeline = { id: string; fps: number; total: number; lines: FLine[] };

const Ctx = createContext<FTimeline>(null as unknown as FTimeline);
const FONT = "Arial, 'Segoe UI', sans-serif";
const ease = (p: number) => p * p * (3 - 2 * p);
const W = 1920, H = 1080;

const SUB_COL: Record<string, string> = { bo: "#7ad0ff", mit: "#ff8ac8", tu: "#ffb86a", ti: "#8aff9a", lan: "#d89aff", ha: "#b8c8ff", ba: "#7aeee0", chu: "#ffa8a8", vang: "#ffd27a", nam: "#d0f07a", tai: "#ffffff", td: "#ffffff", tro: "#ffffff", "-": "#ffe36a" };
const SCALE: Record<string, number> = { ha: 1.18 };

const CAMS: Record<string, { z0: number; z1: number; px0: number; px1: number; shake: number }> = {
  still: { z0: 1, z1: 1, px0: 0, px1: 0, shake: 0 },
  drift: { z0: 1, z1: 1.04, px0: 0, px1: 0, shake: 0 },
  push: { z0: 1, z1: 1.12, px0: 0, px1: 0, shake: 0 },
  pull: { z0: 1.12, z1: 1, px0: 0, px1: 0, shake: 0 },
  panL: { z0: 1.08, z1: 1.08, px0: 60, px1: -60, shake: 0 },
  panR: { z0: 1.08, z1: 1.08, px0: -60, px1: 60, shake: 0 },
  shake: { z0: 1.03, z1: 1.03, px0: 0, px1: 0, shake: 12 },
};

const Cam: React.FC<{ dur: number; cam?: string; cf?: number[]; cz?: number; cz0?: number; children: React.ReactNode }> = ({ dur, cam = "drift", cf, cz, cz0, children }) => {
  const f = useCurrentFrame();
  const c0 = CAMS[cam] ?? CAMS.drift;
  const c = cz ? { ...c0, z0: cz0 ?? 1, z1: cz } : c0;
  const [fx, fy] = cf ?? [W / 2, H / 2];
  const p = ease(Math.min(1, f / Math.max(1, dur)));
  const z = c.z0 + (c.z1 - c.z0) * p;
  const px = c.px0 + (c.px1 - c.px0) * p + (c.shake ? (random(`x${f}`) - 0.5) * c.shake : 0);
  const py = c.shake ? (random(`y${f}`) - 0.5) * c.shake : 0;
  return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
    <g transform={`translate(${fx + px} ${fy + py}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
  </svg>;
};

const activeAt = (ls: FLine[], t: number) => ls.find((l) => t >= l.t0 && t < l.t1) ?? ls[ls.length - 1];
const ampAt = (ls: FLine[], envFps: number, who: string, t: number) => {
  for (const l of ls) {
    if (l.who === who && t >= l.start && t < l.end) {
      const k = Math.floor((t - l.start) * envFps);
      const g = (i: number) => l.env[Math.max(0, Math.min(i, l.env.length - 1))];
      return (g(k - 1) + 2 * g(k) + g(k + 1)) / 4;
    }
  }
  return 0;
};
const posAt = (pos: number[], p: number) => {
  const [x0, y0, s0] = pos;
  const [x1, y1, s1] = pos.length >= 6 ? [pos[3], pos[4], pos[5]] : [x0, y0, s0];
  return { x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p, s: s0 + (s1 - s0) * p };
};

const Scene: React.FC<{ sid: string; dur: number }> = ({ sid, dur }) => {
  const tl = useContext(Ctx);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ls = tl.lines.filter((l) => l.scene === sid);
  const first = ls[0];
  const t = first.t0 + f / fps;
  const S = first.set && FSETS[first.set] ? FSETS[first.set](f) : null;
  const p = ease(Math.min(1, f / Math.max(1, dur)));
  const cast = first.cast ?? {};
  const names = Object.keys(cast);
  const speaker = activeAt(ls, t).who;
  const sp = null as null | { x: number };

  const posOf = (n: string) => {
    let cur = posAt(cast[n], p);
    let moving = false;
    for (const l of ls) {
      const g = l.go?.[n];
      if (!g || l.t0 > t) continue;
      const k = Math.min(1, (t - l.t0) / (l.mv ?? 0.9));
      const e = ease(k);
      cur = { x: cur.x + (g[0] - cur.x) * e, y: cur.y + (g[1] - cur.y) * e, s: cur.s + (g[2] - cur.s) * e };
      if (k < 1) moving = true;
    }
    return { ...cur, moving };
  };
  const pm: Record<string, { x: number; y: number; s: number; moving: boolean }> = {};
  names.forEach((n) => { pm[n] = posOf(n); });
  // đạo cụ đang có trong khung (giữ tới khi dòng sau khai lại)
  let ds: PropSpec[] = [], lt0 = 0, lt1 = 1;
  for (const l of ls) if (l.t0 <= t && l.props) { ds = l.props; lt0 = l.t0; lt1 = l.t1; }
  const prog = ease(Math.max(0, Math.min(1, (t - lt0) / Math.max(0.3, lt1 - lt0 - 0.2))));
  const cam_ = (n: string, b: string) => ds.some((d) => d.on === n && d.h?.includes(b));
  const vt: Record<string, { x: number; y: number; rot: number; b: number }> = {};
  const items = names.map((n, i) => {
    const pos = pm[n];
    const amp = ampAt(ls, tl.fps, n, t);
    const speaking = amp > 0.05;
    const pose = smoothPose((tt) => {
      let e: [string, string] | undefined;
      for (const l of ls) if (l.t0 <= tt && l.emo && l.emo[n]) e = l.emo[n];
      const spp = speaker in pm && speaker !== n ? pm[speaker] : null;
      const lookX = spp ? Math.max(-18, Math.min(18, (spp.x - pos.x) / 16)) : 0;
      return poseOf(((e?.[0]) ?? "open") as Eyes, ((e?.[1]) ?? "none") as Brow, [lookX, 0]);
    }, t, 30);
    const popv = first.t0 === 0 || (first.cont && !first.arr?.includes(n)) ? 1 : spring({ frame: f - i * 4, fps, config: { damping: 8, stiffness: 170, mass: 0.7 } });
    let an: string | undefined;
    for (const l of ls) if (l.t0 <= t && l.anim && n in l.anim) an = l.anim[n] || undefined;
    let { x, y } = pos;
    const base = (SCALE[n] ?? 1) * pos.s * (speaking ? 1.035 : 1);
    y += 420 * (pos.s - base);
    let rot = speaking ? Math.sin(f * 0.4) * 1.8 : Math.sin(f * 0.08 + i) * 0.8;
    const bob = Math.sin(f * 0.25 + i) * (speaking ? 6 : 2);
    if (pos.moving && !an) { rot += Math.sin(f * 0.35) * 5; y -= Math.abs(Math.sin(f * 0.35)) * 18; }
    if (an === "sneak") { rot += Math.sin(f * 0.18) * 4; y -= Math.abs(Math.sin(f * 0.18)) * 12; }
    if (an === "walk") { rot += Math.sin(f * 0.35) * 5; y -= Math.abs(Math.sin(f * 0.35)) * 18; }
    if (an === "hop") y -= Math.abs(Math.sin(f * 0.3)) * 50;
    if (an === "shiver") x += Math.sin(f * 2.3) * 4;
    if (an === "sleep") { rot += 6; y += 14; }
    if (an === "nod") rot += Math.sin(f * 0.5) * 4;
    let leanv = 0;
    for (const l of ls) if (l.t0 <= t && l.lean && n in l.lean) leanv = l.lean[n];
    const talk = speaking ? Math.sin(f * 0.9) * 0.02 + amp * 0.05 : 0;
    vt[n] = { x, y: y + (an ? 0 : bob), rot, b: base };
    return {
      n, feet: y + 420 * base, node: <Char tay="a" anTay={[cam_(n, "L"), cam_(n, "R")]} key={n} who={n} cast={n} cos={first.cos?.[n]} x={x} y={y + (an ? 0 : bob)} sc={base * (0.8 + 0.2 * popv)} sx={1 - talk} sy={1 + talk}
        rot={rot} mouth={amp} pose={pose} tear={pose.cry > 0.5} blink={f > 12 && (f + i * 37) % 100 < 4 ? 0.1 : 1} earRot={Math.sin(f * 0.4 - 1.2) * (speaking ? 9 : 3)}
        arm={speaking ? Math.sin(f * 0.5) * 14 : 0} tilt={Math.sin(f * 0.12 + i) * (speaking ? 5 : 2) + (speaking ? amp * 3 : 0) + leanv} tailRot={Math.sin(f * 0.18 + i) * 9}
        flip={first.flip?.includes(n)} holdPhone={false} shadowY={null} />,
      shadow: <ellipse key={`sh${n}`} cx={x} cy={y + 420 * base + 6} rx={150 * base} ry={16 * base} fill="#000" opacity={0.22} />,
    };
  }).sort((a, b) => a.feet - b.feet);

  const veDo = (pr: PropSpec, i: number) => {
    if (pr.on && pm[pr.on]) {
      if (pr.h) {   // tay cầm thật: đồ và tay đi theo đúng dáng người
        const v = vt[pr.on], mau = CAST[pr.on].head, dx = pr.dx ?? 0, dy = pr.dy ?? 0, w = pr.w ?? 60;
        return <g key={`h${i}`} transform={`translate(${v.x} ${v.y}) rotate(${v.rot}) scale(${v.b})`}>{renderProp(f, pr, dx, dy, 1, prog)}
          {[...pr.h].map((c) => { const s = c === "L" ? -1 : 1, x = dx + (pr.h!.length > 1 ? s * w : 0) + (pr.hx ?? 0), y = dy + (pr.hy ?? 0);
            return <g key={c}><path d={`M${s * 104} 225 Q${(s * 104 + x) / 2 + s * 26} ${(225 + y) / 2 + 26} ${x} ${y}`} fill="none" stroke="#6b3a2a" strokeWidth={12} strokeLinecap="round" /><circle cx={x} cy={y} r={22} fill={mau} stroke="#6b3a2a" strokeWidth={8} />{pr.muc ? <circle cx={x} cy={y} r={14} fill="#ff5a94" /> : null}</g>; })}</g>;
      }
      const c = pm[pr.on]; const b = (SCALE[pr.on] ?? 1) * c.s; const bob = Math.sin(f * 0.25) * 2;
      return renderProp(f, pr, c.x + (pr.dx ?? 0) * b, c.y + bob + (pr.dy ?? 0) * b, b, prog);
    }
    return pr.at ? renderProp(f, pr, pr.at[0], pr.at[1], 1, prog) : null;
  };
  return <Cam dur={dur} cam={first.cam} cf={first.cf} cz={first.cz} cz0={first.cz0}>
    {S?.back}
    {ds.filter((d) => d.sau).map(veDo)}
    {items.map((it) => it.shadow)}
    {items.map((it) => it.node)}
    {S?.front}
    {ds.filter((d) => !d.sau).map(veDo)}
  </Cam>;
};

const Sub: React.FC<{ l: FLine }> = ({ l }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const words = (l.cap ?? l.text).split(" ").filter(Boolean);
  const SUB_MAX = 60;
  const chunks: string[][] = [];
  let cur: string[] = [];
  for (const w of words) { if (cur.length && [...cur, w].join(" ").length > SUB_MAX) { chunks.push(cur); cur = []; } cur.push(w); }
  if (cur.length) chunks.push(cur);
  const flat = chunks.flat();
  const weight = flat.map((w) => w.length + 1);
  const total = weight.reduce((a, b) => a + b, 0);
  const span = Math.max(0.3, l.end - l.start) * (l.who === "-" ? 0.3 : 0.92);   // chữ kể hành động hiện nhanh để kịp đọc
  let acc = 0;
  const at = weight.map((w) => { const v = (acc / total) * span; acc += w; return v; });
  let ci = 0, seen = 0;
  for (let i = 0; i < chunks.length; i++) { if (t >= at[seen]) ci = i; seen += chunks[i].length; }
  const base = chunks.slice(0, ci).reduce((a, c) => a + c.length, 0);
  const color = SUB_COL[l.who] ?? "#fff";
  return <div style={{ position: "absolute", left: 0, right: 0, top: 985, height: 70, textAlign: "center", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 900, fontSize: 48, lineHeight: "70px", color, WebkitTextStroke: "9px #1a0a14", paintOrder: "stroke fill" }}>
    {chunks[ci].map((w, k) => <span key={k} style={{ opacity: t >= at[base + k] ? 1 : 0 }}>{w}{k < chunks[ci].length - 1 ? " " : ""}</span>)}
  </div>;
};


/** Màn hình điện thoại toàn khung: hiện suốt cuộc gọi, hết cuộc gọi mới quay lại nhân vật. */
const PhoneScreen: React.FC<{ kind: string; name: string; who: string; t0: number; lines: FLine[] }> = ({ kind, name, who, t0, lines }) => {
  const tl = useContext(Ctx);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = t0 + f / fps;
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 150 } });
  const amp = ampAt(lines, tl.fps, who, t);
  const cur = lines.find((l) => t >= l.t0 && t < l.t1);
  const ring = cur?.who === "-";
  const listening = cur && cur.who !== who && cur.who !== "-";
  const mm = Math.floor((f / fps) % 60);
  const pose = poseOf((listening ? "wide" : "open") as Eyes, (listening ? "up" : "none") as Brow);
  return <AbsoluteFill style={{ background: "rgba(8,6,24,0.88)" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <defs><clipPath id="scrclip"><rect x="730" y="150" width="460" height="780" rx="26" /></clipPath></defs>
      <g transform={`translate(960 540) scale(${0.6 + 0.4 * s}) rotate(${(1 - s) * 8}) translate(-960 -540)`}>
        <rect x="700" y="100" width="520" height="880" rx="60" fill="#14141f" stroke="#555" strokeWidth="8" />
        <rect x="730" y="150" width="460" height="780" rx="26" fill={kind === "video" ? "#ffeaf3" : "#243a5a"} />
        <g clipPath="url(#scrclip)">
          {kind === "msg" ? <>
            <rect x="730" y="150" width="460" height="780" fill="#eef3fa" />
            <rect x="730" y="150" width="460" height="90" fill="#243a5a" />
            <text x="960" y="208" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="36" fill="#fff">{lines[0]?.scrh ?? "Tin nhắn mới"}</text>
            {(name || "").split("|").map((m, i) => { const a = interpolate(f, [8 + i * 22, 20 + i * 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const [who2, ...rest] = m.split(":"); return <g key={i} opacity={a} transform={`translate(0 ${(1 - a) * 30})`}>
              <rect x="752" y={280 + i * 230} width="416" height="190" rx="26" fill={i % 2 ? "#ffe9b8" : "#fff"} stroke="#8aa" strokeWidth="3" />
              <text x="776" y={322 + i * 230} fontFamily={FONT} fontWeight={900} fontSize="30" fill="#c0392b">{who2}</text>
              <foreignObject x="772" y={334 + i * 230} width="376" height="130"><div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 31, lineHeight: 1.2, color: "#222" }}>{rest.join(":").trim()}</div></foreignObject></g>; })}
          </> : kind === "video" ? <>
            <rect x="730" y="150" width="460" height="780" fill="#f9d6e8" />
            <Char tay="a" who={who} cast={who} cos="home" x={960} y={500} sc={0.78} mouth={amp} pose={pose} blink={(f % 100 < 4) ? 0.1 : 1} earRot={Math.sin(f * 0.4) * 4} tilt={Math.sin(f * 0.15) * 3} />
            <rect x="1050" y="190" width="120" height="170" rx="14" fill="#7ad0ff" stroke="#fff" strokeWidth="4" />
            <circle cx="1110" cy="250" r="26" fill="#c9915a" /><rect x="1082" y="280" width="56" height="60" rx="14" fill="#fff" />
          </> : <>
            {[0, 1, 2].map((i) => <circle key={i} cx={960} cy={420} r={90 + ((f * 2 + i * 40) % 120)} fill="none" stroke="#7ad0ff" strokeWidth="5" opacity={ring ? 0.6 - ((f * 2 + i * 40) % 120) / 200 : 0.15} />)}
            <circle cx={960} cy={420} r={96} fill={kind === "wife" ? "#ffd0e4" : "#e8c98a"} stroke="#fff" strokeWidth="6" />
            {kind === "gold" && <g><circle cx="960" cy="436" r="42" fill="none" stroke="#7a4a10" strokeWidth="20" /><circle cx="960" cy="436" r="42" fill="none" stroke="#ffd23a" strokeWidth="12" /><path d="M938 394 l22 -30 l22 30 l-22 20 z" fill="#dff6ff" stroke="#7a4a10" strokeWidth="6" /></g>}
            {kind === "wife" && <><clipPath id="avw"><circle cx={960} cy={420} r={93} /></clipPath><g clipPath="url(#avw)"><Char tay="a" who="mit" cast="mit" cos="home" x={960} y={448} sc={0.55} mouth={amp} pose={poseOf("happy" as Eyes, "up" as Brow)} blink={1} /></g></>}
            {(kind === "mat" || (kind === "goi" && who === "td")) && (() => { const m = who === "td" ? "bo" : who; return <><clipPath id="avm"><circle cx={960} cy={420} r={93} /></clipPath><g clipPath="url(#avm)"><Char tay="a" who={m} cast={m} cos={m === "bo" ? "home" : "main"} x={960} y={446} sc={0.42} mouth={who === "td" ? 0 : amp} pose={poseOf("happy" as Eyes, "none" as Brow)} blink={1} /></g></>; })()}
            {kind === "goi" && who === "tro" && <><path d="M900 424 L960 372 L1020 424 V474 H900Z" fill="#fff" stroke="#fff" strokeWidth="6" strokeLinejoin="round" /><rect x="942" y="430" width="36" height="44" fill="#7a5a3a" /></>}
            {kind === "call" && <><rect x="915" y="395" width="90" height="62" rx="14" fill="#fff" /><path d="M1005 410 q36 4 0 34" fill="none" stroke="#fff" strokeWidth="9" /><path d="M940 380 q8 -22 0 -38 M970 380 q8 -22 0 -38" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.8" /></>}
            {!ring && Array.from({ length: 21 }).map((_, i) => <rect key={i} x={800 + i * 15} y={620 - (4 + amp * 50 * Math.abs(Math.sin(f * 0.4 + i))) } width="8" height={8 + amp * 100 * Math.abs(Math.sin(f * 0.4 + i))} rx="4" fill="#7ad0ff" />)}
          </>}
          {kind !== "msg" && <text x="960" y="215" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="38" fill={kind === "video" ? "#a8326e" : "#fff"}>{name}</text>}
          {kind !== "msg" && <text x="960" y={kind === "video" ? 890 : 590} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize="30" fill={kind === "video" ? "#a8326e" : "#bfe6ff"}>{ring ? (kind === "goi" ? "Đang gọi..." : "Đang gọi đến...") : `00:${String(mm + 8).padStart(2, "0")}`}</text>}
          {ring && kind !== "msg" && <><circle cx={kind === "goi" ? 960 : 840} cy="830" r="44" fill="#e84a4a" />{kind !== "goi" && <circle cx="1080" cy="830" r={44 + Math.sin(f * 0.5) * 4} fill="#3ac85a" />}</>}
        </g>
      </g>
    </svg>
  </AbsoluteFill>;
};

const Card: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 14, stiffness: 150 } });
  const out = interpolate(f, [dur - 10, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 60, top: 54, opacity: out, transform: `translateX(${(1 - s) * -500}px)` }}>
    <span style={{ display: "inline-block", padding: "10px 34px", background: "#ffe36a", border: "8px solid #6b3a2a", borderRadius: 16, fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#3a1a10" }}>{text}</span>
  </div>;
};
const Title: React.FC<{ a: string; b: string; dur: number }> = ({ a, b, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 10, stiffness: 140 } });
  const out = interpolate(f, [dur - 10, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(10,6,20,${0.55 * out})`, opacity: out }}>
    <div style={{ transform: `scale(${0.4 + 0.6 * s}) rotate(-2deg)`, textAlign: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 190, color: "#ffe36a", WebkitTextStroke: "26px #6b2a1a", paintOrder: "stroke fill", letterSpacing: 4 }}>{a}</div>
      <div style={{ marginTop: 20, fontFamily: FONT, fontWeight: 900, fontSize: 70, color: "#fff", WebkitTextStroke: "14px #3a1a10", paintOrder: "stroke fill" }}>{b}</div>
    </div>
  </AbsoluteFill>;
};
const HookText: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = 1 + 0.1 * Math.sin(Math.min(1, f / Math.round(fps * 0.3)) * Math.PI);   // đủ cỡ ngay từ khung 0 (ảnh bìa)
  const out = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", opacity: out, transform: `scale(${s})` }}>
    <span style={{ display: "inline-block", padding: "12px 44px", background: "#ffe36a", border: "9px solid #6b3a2a", borderRadius: 20, fontFamily: FONT, fontWeight: 900, fontSize: 100, color: "#3a1a10" }}>{text}</span>
  </div>;
};
const EndQ: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 160 } });
  return <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", transform: `translateY(${(1 - s) * -220}px)` }}>
    <span style={{ display: "inline-block", padding: "16px 44px", background: "#fff", border: "9px solid #6b3a2a", borderRadius: 22, fontFamily: FONT, fontWeight: 900, fontSize: 58, lineHeight: 1.2, color: "#3a1a10" }}>{text}<br /><span style={{ fontSize: 42, color: "#d83a7a" }}>Bình luận cho mình biết nhé ♥</span></span>
  </div>;
};
const PopText: React.FC<{ text: string; x: number; y: number }> = ({ text, x, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 7, stiffness: 260 } });
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - 90, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, color: "#ffe36a", WebkitTextStroke: "22px #6e1414", paintOrder: "stroke fill", transform: `rotate(${-8 + Math.sin(f * 0.8) * 3}deg) scale(${0.3 + 0.9 * s})` }}>{text}</div>;
};

export const Film: React.FC<{ tl: FTimeline }> = ({ tl }) => {
  const { fps } = useVideoConfig();
  const f = useCurrentFrame();
  const t = f / fps;
  const ids = Array.from(new Set(tl.lines.map((l) => l.scene)));
  const scenes = ids.map((id) => { const ls = tl.lines.filter((l) => l.scene === id); return { id, first: ls[0], t0: ls[0].t0, t1: ls[ls.length - 1].t1 }; });
  const flash = scenes.reduce((m, s) => (s.first.tr === "flash" && t >= s.t0 ? Math.max(m, interpolate(t - s.t0, [0, 0.12], [0.8, 0], { extrapolateRight: "clamp" })) : m), 0);
  const fade = scenes.reduce((m, s) => (s.first.tr === "fade" && t >= s.t0 ? Math.max(m, interpolate(t - s.t0, [0, 0.5], [1, 0], { extrapolateRight: "clamp" })) : m), 0);
  const wipe = scenes.reduce((m, s) => (s.first.tr === "wipe" && t >= s.t0 && t - s.t0 < 0.4 ? (t - s.t0) / 0.4 : m), -1);
  return (
    <Ctx.Provider value={tl}>
      <AbsoluteFill style={{ background: "#000" }}>
        {scenes.map((s, i) => {
          const from = Math.round(s.t0 * fps), dur = Math.round(s.t1 * fps) - from;
          return <Sequence key={s.id} from={from} durationInFrames={dur + (i === scenes.length - 1 ? 12 : 0)}>
            <AbsoluteFill><Scene sid={s.id} dur={dur} /></AbsoluteFill>
            {s.first.card && <Card text={s.first.card} dur={Math.min(dur, 66)} />}
            {s.first.title && <Title a={s.first.title[0]} b={s.first.title[1]} dur={Math.min(dur, 90)} />}
          </Sequence>;
        })}
        {(() => {
          const out: JSX.Element[] = [];
          let i = 0;
          while (i < tl.lines.length) {
            const l = tl.lines[i];
            if (!l.scr) { i++; continue; }
            let j = i;
            while (j + 1 < tl.lines.length && tl.lines[j + 1].scr === l.scr && tl.lines[j + 1].scene === l.scene) j++;
            const a = Math.round(l.t0 * fps), b = Math.round(tl.lines[j].t1 * fps);
            const grp = tl.lines.slice(i, j + 1);
            out.push(<Sequence key={`ph${i}`} from={a} durationInFrames={Math.max(10, b - a)}><PhoneScreen kind={l.scr} name={l.scrn ?? ""} who={l.scrw ?? "mit"} t0={l.t0} lines={grp} /></Sequence>);
            i = j + 1;
          }
          return out;
        })()}
        {tl.lines.filter((l) => (l.cap ?? l.text)).map((l, i, co) => {
          const sau = co[i + 1]?.start ?? 1e9;   // phu de truoc tat khi phu de sau hien, khong de len nhau
          const a = Math.round(l.start * fps), b = Math.round((sau > l.start ? Math.min(l.end + 0.2, sau) : l.end + 0.2) * fps);
          return <Sequence key={i} from={a} durationInFrames={Math.max(6, b - a)}><Sub l={l} /></Sequence>;
        })}
        {tl.lines[0].hook && <Sequence from={0} durationInFrames={Math.round(2.4 * fps)}><HookText text={tl.lines[0].hook} dur={Math.round(2.4 * fps)} /></Sequence>}
        {tl.lines[tl.lines.length - 1].endq && <Sequence from={Math.max(0, Math.round((tl.total - 3) * fps))}><EndQ text={tl.lines[tl.lines.length - 1].endq!} /></Sequence>}
        {tl.lines.filter((l) => l.pop).map((l, i) => <Sequence key={`p${i}`} from={Math.round(l.start * fps)} durationInFrames={22}><PopText text={l.pop![0]} x={l.pop![1]} y={l.pop![2]} /></Sequence>)}
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
        <AbsoluteFill style={{ background: "#000", opacity: fade }} />
        {wipe >= 0 && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${wipe * 130 - 30}%`, width: "30%", background: "#000" }} />}
        <Audio src={staticFile(`${tl.id}/mix.wav`)} />
      </AbsoluteFill>
    </Ctx.Provider>
  );
};
