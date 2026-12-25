import React from "react";

export type Eyes = "open" | "angry" | "down" | "half" | "wide" | "happy" | "cry" | "sleep";
export type Brow = "none" | "angry" | "worry" | "up";

// Mau theo tung nhan vat: net vien cung tong mau (mem hon vien nau dam), do bong 2 lop.
const COL = {
  h: { head: "#fbb55f", dark: "#e08a35", line: "#8a4a22", body: "#fcd08a", belly: "#fff0cf", inner: "#ffb9b0" },
  w: { head: "#fff4f4", dark: "#d9688a", line: "#9a5a6c", body: "#f78aa8", belly: "#fff4f4", inner: "#ffbfd0" },
};

type P = {
  who: "h" | "w"; x: number; y: number; sc: number; mouth?: number; eyes?: Eyes; brow?: Brow;
  look?: [number, number]; tear?: boolean; rot?: number; sx?: number; sy?: number; blink?: number;
  earRot?: number;          // do tre cua tai (follow-through)
  arm?: number;             // goc vay tay
  holdPhone?: boolean;
  shadowY?: number | null;  // toa do bong tren nen (khong gian canh)
};

export const Char: React.FC<P> = ({ who, x, y, sc, mouth = 0, eyes = "open", brow = "none", look = [0, 0], tear, rot = 0, sx = 1, sy = 1, blink = 1, earRot = 0, arm = 0, holdPhone, shadowY = null }) => {
  const c = COL[who];
  const sw = { stroke: c.line, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const id = `${who}${Math.round(x)}`;
  const eye = (s: number) => {
    const ex = s * 85, ey = -15;
    if (eyes === "happy") return <path key={s} d={`M${ex - 45} ${ey + 25} Q${ex} ${ey - 35} ${ex + 45} ${ey + 25}`} fill="none" {...sw} strokeWidth={13} />;
    if (eyes === "cry") return (
      <g key={s}>
        <path d={`M${ex - 45} ${ey - 10} Q${ex} ${ey + 40} ${ex + 45} ${ey - 10}`} fill="none" {...sw} strokeWidth={13} />
        {tear && <path d={`M${ex - 12} ${ey + 8} Q${ex} ${ey + 150} ${ex + 12} ${ey + 8} Z`} fill="#8fd0ff" opacity={0.9} />}
      </g>
    );
    const wide = eyes === "wide";
    const [lx, ly0] = look;
    const ly = eyes === "down" ? 26 : ly0;
    return (
      <g key={s} transform={`translate(${ex} ${ey}) scale(1 ${blink})`}>
        <ellipse rx={wide ? 60 : 50} ry={wide ? 72 : 60} fill="#fff" {...sw} />
        <ellipse cx={lx} cy={ly} rx={wide ? 17 : 24} ry={wide ? 20 : 28} fill="#4a2b24" />
        <circle cx={lx - 7} cy={ly - 9} r={wide ? 6 : 8} fill="#fff" />
        {(eyes === "half" || eyes === "down") && (
          <>
            <path d="M-50 0 A50 60 0 0 1 50 0 Z" fill={c.head} />
            <line x1={-52} y1={0} x2={52} y2={0} {...sw} />
          </>
        )}
        {eyes === "angry" && <path d={`M${s * 62} -78 L${-s * 48} -22 L${-s * 48} -60 Z`} fill="none" />}
      </g>
    );
  };
  const browPath = (s: number) => {
    const ex = s * 85;
    if (brow === "angry" || eyes === "angry") return <path key={s} d={`M${ex + s * 62} -105 Q${ex} -85 ${ex - s * 52} -48`} fill="none" {...sw} strokeWidth={17} />;
    if (brow === "worry") return <path key={s} d={`M${ex - s * 52} -98 Q${ex} -108 ${ex + s * 52} -128`} fill="none" {...sw} strokeWidth={11} />;
    if (brow === "up") return <path key={s} d={`M${ex - 45} -112 Q${ex} -135 ${ex + 45} -112`} fill="none" {...sw} strokeWidth={11} />;
    return null;
  };
  // mieng theo hinh (viseme gan dung): dong / chum "u" / vua / rong co luoi
  const Mouth = () => {
    if (mouth <= 0.08) {
      if (eyes === "happy") return <path d="M-50 95 Q0 142 50 95" fill="none" {...sw} strokeWidth={9} />;
      if (eyes === "cry") return <path d="M-40 118 Q0 84 40 118" fill="none" {...sw} strokeWidth={9} />;
      return <path d="M-32 102 Q0 118 32 102" fill="none" {...sw} strokeWidth={8} />;
    }
    const m = Math.min(1, mouth);
    const rx = m < 0.35 ? 22 + 20 * m : 36 + 22 * m, ry = 8 + 50 * m;
    return (
      <g>
        <clipPath id={`mc${id}`}><ellipse cx={0} cy={102} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={0} cy={102} rx={rx} ry={ry} fill="#9c2a3a" {...sw} strokeWidth={6} />
        {m > 0.4 && <ellipse cx={0} cy={102 + ry * 0.75} rx={rx * 0.7} ry={ry * 0.5} fill="#ff7a8a" clipPath={`url(#mc${id})`} />}
      </g>
    );
  };
  const tailWag = Math.sin(x * 0.01 + rot) * 0;
  return (
    <g>
      {shadowY !== null && (
        <>
          <defs><filter id={`bl${id}`}><feGaussianBlur stdDeviation="14" /></filter></defs>
          <ellipse cx={x} cy={shadowY} rx={210 * sc} ry={32 * sc} fill="#000" opacity={0.18} filter={`url(#bl${id})`} />
        </>
      )}
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc * sx} ${sc * sy})`}>
        <defs>
          <radialGradient id={`hg${id}`} cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor={c.head} /><stop offset="0.7" stopColor={c.head} /><stop offset="1" stopColor={c.dark} /></radialGradient>
          <radialGradient id={`bg${id}`} cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor={c.body} /><stop offset="1" stopColor={c.dark} /></radialGradient>
        </defs>
        {/* duoi */}
        {who === "h"
          ? <path d={`M120 330 Q290 300 250 170 Q235 130 205 160`} fill="none" stroke={c.line} strokeWidth={40} strokeLinecap="round" />
          : <circle cx={150} cy={360} r={40} fill="#fff" {...sw} />}
        {who === "h" && <path d={`M120 330 Q290 300 250 170 Q235 130 205 160`} fill="none" stroke={c.head} strokeWidth={28} strokeLinecap="round" />}
        {/* than (hinh qua le mem) */}
        <path d="M-135 390 Q-175 250 -105 175 Q0 135 105 175 Q175 250 135 390 Q0 420 -135 390 Z" fill={`url(#bg${id})`} {...sw} />
        {who === "h" && <path d="M-80 380 Q-100 270 0 240 Q100 270 80 380 Q0 400 -80 380Z" fill={c.belly} />}
        {/* tay */}
        {[-1, 1].map((s) => {
          const a = holdPhone ? s * -28 : s === 1 ? 20 + arm : -20 - arm * 0.6;
          return <g key={s} transform={`translate(${s * 120} 235) rotate(${a})`}>
            <path d={`M0 0 Q${-s * 16} 55 0 100`} fill="none" stroke={c.line} strokeWidth={13} strokeLinecap="round" />
            <circle cx={0} cy={105} r={29} fill={who === "h" ? c.head : "#fff"} {...sw} />
          </g>;
        })}
        {/* tai: tre theo dau */}
        {who === "h" ? [-1, 1].map((s) => (
          <g key={s} transform={`rotate(${earRot * s} ${s * 120} -110)`}>
            <path d={`M${s * 185} -60 Q${s * 190} -190 ${s * 150} -250 Q${s * 70} -210 ${s * 45} -165 Z`} fill={c.head} {...sw} />
            <path d={`M${s * 155} -95 Q${s * 158} -170 ${s * 142} -205 Q${s * 95} -180 ${s * 80} -150 Z`} fill={c.inner} />
          </g>
        )) : [-1, 1].map((s) => (
          <g key={s} transform={`rotate(${earRot * s * 1.4 + s * 6} ${s * 85} -150)`}>
            <path d={`M${s * 85} -150 C${s * 30} -250 ${s * 40} -420 ${s * 85} -440 C${s * 135} -420 ${s * 140} -250 ${s * 85} -150Z`} fill={c.head} {...sw} />
            <path d={`M${s * 85} -190 C${s * 55} -270 ${s * 62} -380 ${s * 85} -395 C${s * 108} -380 ${s * 112} -270 ${s * 85} -190Z`} fill={c.inner} />
          </g>
        ))}
        {/* dau */}
        <path d="M-215 0 C-215 -150 -110 -185 0 -185 C110 -185 215 -150 215 0 C215 120 110 180 0 180 C-110 180 -215 120 -215 0Z" fill={`url(#hg${id})`} {...sw} />
        <ellipse cx={-90} cy={-120} rx={55} ry={22} fill="#fff" opacity={0.35} transform="rotate(-20 -90 -120)" />
        {who === "h" && [-45, 0, 45].map((d) => <path key={d} d={`M${d} -184 Q${d * 0.9} -160 ${d * 0.8} -135`} fill="none" stroke={c.line} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
        {who === "w" && (
          <g transform={`rotate(${earRot * 0.6} 105 -150)`}>
            <path d="M105 -150 L205 -208 Q222 -150 205 -92 Z" fill="#ec3a52" {...sw} strokeWidth={5} />
            <path d="M105 -150 L5 -208 Q-12 -150 5 -92 Z" fill="#ec3a52" {...sw} strokeWidth={5} />
            <circle cx={105} cy={-150} r={22} fill="#c81e37" {...sw} strokeWidth={5} />
          </g>
        )}
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 140} cy={62} rx={40} ry={25} fill="#ff8fa0" opacity={0.7} />)}
        {[-1, 1].map(eye)}
        {[-1, 1].map(browPath)}
        <ellipse cx={0} cy={62} rx={17} ry={12} fill="#5a3030" />
        <Mouth />
      </g>
    </g>
  );
};
