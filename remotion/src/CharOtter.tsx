import React from "react";
import { getInputProps } from "remotion";
import type { Eyes, Brow } from "./Char";
import { Pose, poseOf } from "./rig";
import { Clothes, HeadBack, HeadFront, SLEEVE } from "./Costumes";

// Phong cach: vien nau day deu, dau vom rong, mat to tron sat nhau, mom nho, than hat dau, tay la net manh + ban tay.
// Nhan vat goc: ca sau nau (chong) va ca sau tim oai huong (vo), khac mau/phu kien voi nguon.
const LINE = "#6b3a2a";
// Ve thu net tron ca video: npx remotion render ... --props='{"tron":true}'
const TRON = !!(getInputProps() as { tron?: boolean }).tron;
type Sty = { head: string; dark: string; muzzle: string; belly: string; blush: string; lash?: boolean; cheeks?: boolean; tuft?: boolean; bow?: boolean; hippo?: boolean };
const H: Sty = { head: "#c9946a", dark: "#b07d55", muzzle: "#f6e4cf", belly: "#f6e4cf", blush: "#e8a08a", tuft: true };
const W: Sty = { head: "#c8b4ee", dark: "#b09ad9", muzzle: "#fbefff", belly: "#fbefff", blush: "#ff9db8", lash: true, cheeks: true, bow: true };
export const CAST: Record<string, Sty> = {
  h: H, w: W, bo: H, mit: W,
  tu: { head: "#b9a088", dark: "#9a8268", muzzle: "#f0e6d6", belly: "#f0e6d6", blush: "#e8a08a", lash: true, cheeks: true },
  ti: { head: "#d6aa78", dark: "#bc905c", muzzle: "#f8e8d0", belly: "#f8e8d0", blush: "#e8a08a" },
  lan: { head: "#e2a47a", dark: "#c88a62", muzzle: "#fbeadb", belly: "#fbeadb", blush: "#ff9d88", lash: true, cheeks: true },
  ha: { head: "#9eaabc", dark: "#8492a8", muzzle: "#dfe6ee", belly: "#dfe6ee", blush: "#c8a0a0", hippo: true },
  vang: { head: "#d8b46a", dark: "#bc9650", muzzle: "#f6e8c8", belly: "#f6e8c8", blush: "#e8a08a" },
  ba: { head: "#8e7e6e", dark: "#766656", muzzle: "#e6dccb", belly: "#e6dccb", blush: "#c8a090" },
};

type P = {
  who: string; cast?: string; cos?: string; x: number; y: number; sc: number; mouth?: number; eyes?: Eyes; brow?: Brow;
  look?: [number, number]; tear?: boolean; rot?: number; sx?: number; sy?: number; blink?: number;
  earRot?: number; arm?: number; holdPhone?: boolean; shadowY?: number | null;
  pose?: Pose; tilt?: number; tailRot?: number; flip?: boolean; tron?: boolean; bags?: number; puff?: number; bowc?: string; mark?: string;
};

export const Char: React.FC<P> = ({ who, cast, cos, x, y, sc, mouth = 0, eyes = "open", brow = "none", look = [0, 0], tear, rot = 0, sx = 1, sy = 1, blink = 1, earRot = 0, arm = 0, holdPhone, shadowY = null, pose, tilt = 0, tailRot = 0, flip = false, bags = 0, puff = 0, bowc, mark, tron = TRON }) => {
  const key = cast ?? who;
  const c = CAST[key] ?? CAST.h;
  const ck = cos ? `${key === "h" ? "bo" : key === "w" ? "mit" : key}:${cos}` : "";
  const ps = pose ?? poseOf(eyes, brow, look);
  const mid = (a: number, b: number, w: number) => a + (b - a) * w;
  const L = { stroke: LINE, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const id = `${who}${Math.round(x)}`;

  const hc = Math.min(1, ps.happy + ps.cry);
  const ss = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
  // mat nham dan (mi khep truoc) roi moi hien net cong -> khong con hai lop mat chong nhau
  const lidT = Math.max(ps.lid, 1 - blink, Math.min(1, hc * 2.2));
  const open = 1 - ss(0.35, 0.55, hc);
  const arcs = ss(0.35, 0.55, hc);
  const eye = (s: number) => {
    const ex = s * 74, ey = 0;
    const rx = 57 + 7 * ps.wide, ry = 62 + 8 * ps.wide;
    const lx = ps.lookX, ly = ps.lookY;
    return (
      <g key={s}>
        <g opacity={open}>
          <g transform={`translate(${ex} ${ey})`}>
            <clipPath id={`ec${id}${s}`}><ellipse rx={rx} ry={ry} /></clipPath>
            <ellipse rx={rx} ry={ry} fill="#fff" />
            <ellipse cx={lx} cy={ly} rx={19 - 5 * ps.wide} ry={22 - 6 * ps.wide} fill="#3d2018" />
            <circle cx={lx - 6} cy={ly - 8} r={7 - 2 * ps.wide} fill="#fff" />
            <rect x={-rx - 4} y={-ry - 4} width={2 * rx + 8} height={(2 * ry + 8) * lidT} fill={c.head} clipPath={`url(#ec${id}${s})`} />
            {lidT > 0.02 && <path d={`M${-rx} ${-ry + 2 * ry * lidT} Q0 ${-ry + 2 * ry * lidT + 8} ${rx} ${-ry + 2 * ry * lidT}`} fill="none" {...L} strokeWidth={7} clipPath={`url(#ec${id}${s})`} />}
            <ellipse rx={rx} ry={ry} fill="none" {...L} strokeWidth={7} opacity={1 - Math.min(1, hc * 2)} />
          </g>
        </g>
        <path opacity={arcs * (ps.happy / Math.max(0.001, hc))} d={`M${ex - 44} ${ey + 22} Q${ex} ${ey - 38} ${ex + 44} ${ey + 22}`} fill="none" {...L} strokeWidth={13} />
        <path opacity={arcs * (ps.cry / Math.max(0.001, hc))} d={`M${ex - 44} ${ey - 8} Q${ex} ${ey + 40} ${ex + 44} ${ey - 8}`} fill="none" {...L} strokeWidth={13} />
        {tear && ps.cry > 0.4 && <path opacity={ps.cry} d={`M${ex - 12} ${ey + 8} Q${ex} ${ey + 160} ${ex + 12} ${ey + 8} Z`} fill="#8fd0ff" />}
        {c.lash && <path transform={`translate(0 ${58 * hc})`} d={`M${s * (74 + 44)} -48 q${s * 26} -6 ${s * 30} -34 M${s * (74 + 56)} -26 q${s * 28} 0 ${s * 38} -22`} fill="none" {...L} strokeWidth={6} opacity={0.9} />}
      </g>
    );
  };
  // long may noi suy giua 3 dang (gian/lo/ngac nhien) -> chuyen mem
  const browPath = (s: number) => {
    const ex = s * 74;
    const cfg = [
      { w: ps.angry, p: [ex + s * 60, -92, ex, -78, ex - s * 52, -46], sw: 15 },
      { w: ps.worry, p: [ex - s * 50, -124, ex, -104, ex + s * 50, -86], sw: 11 },
      { w: ps.up, p: [ex - 44, -98, ex, -122, ex + 44, -98], sw: 11 },
    ];
    const tot = cfg.reduce((a, c2) => a + c2.w, 0);
    if (tot < 0.03) return null;
    const q = [0, 1, 2, 3, 4, 5].map((i) => cfg.reduce((a, c2) => a + c2.p[i] * c2.w, 0) / tot);
    const sw2 = cfg.reduce((a, c2) => a + c2.sw * c2.w, 0) / tot;
    return <path key={s} opacity={Math.min(1, tot)} d={`M${q[0]} ${q[1]} Q${q[2]} ${q[3]} ${q[4]} ${q[5]}`} fill="none" {...L} strokeWidth={sw2} />;
  };
  // mắt hạt, to lấp lánh khi vui
  const eyeTron = (s: number) => {
    const ex = s * 96, big = Math.max(ps.wide, ps.up * ps.happy);
    const rx = 34 + 14 * big, ry = 42 + 16 * big;
    // mi chi sup mot phan khi met/doi (mat hat nho, sup nhieu thanh soi chi); chop mat van nham han
    const mi = Math.max(1 - blink, Math.min(1, ps.lid * 0.6 + hc * 2.2));
    const lx = ps.lookX * 0.6, ly = ps.lookY * 0.6;
    return (
      <g key={s}>
        <g opacity={open} transform={`translate(${ex + lx} ${8 + ly})`}>
          <clipPath id={`et${id}${s}`}><ellipse rx={rx} ry={ry} /></clipPath>
          <ellipse rx={rx} ry={ry} fill="#2f1a14" />
          <circle cx={-rx * 0.3} cy={-ry * 0.34} r={rx * 0.36} fill="#fff" />
          <circle cx={rx * 0.34} cy={ry * 0.36} r={rx * 0.18} fill="#fff" />
          <rect x={-rx - 4} y={-ry - 4} width={2 * rx + 8} height={(2 * ry + 8) * mi} fill={c.head} clipPath={`url(#et${id}${s})`} />
          {mi > 0.02 && <path d={`M${-rx} ${-ry + 2 * ry * mi} Q0 ${-ry + 2 * ry * mi + 6} ${rx} ${-ry + 2 * ry * mi}`} fill="none" {...L} strokeWidth={9} />}
        </g>
        <path opacity={arcs * (ps.happy / Math.max(0.001, hc))} d={`M${ex - 32} 18 Q${ex} -26 ${ex + 32} 18`} fill="none" {...L} strokeWidth={12} />
        <path opacity={arcs * (ps.cry / Math.max(0.001, hc))} d={`M${ex - 32} -4 Q${ex} 32 ${ex + 32} -4`} fill="none" {...L} strokeWidth={12} />
        {tear && ps.cry > 0.4 && <path opacity={ps.cry} d={`M${ex - 14} 30 Q${ex} 170 ${ex + 14} 30 Z`} fill="#8fd0ff" />}
        {c.lash && <path d={`M${s * 128} -14 q${s * 18} -6 ${s * 24} -24`} fill="none" {...L} strokeWidth={7} opacity={1 - arcs} />}
      </g>
    );
  };
  const Mouth = () => {
    const my = tron ? 66 : 78;
    if (mouth <= 0.08) {
      const h = ps.happy, cr = ps.cry, n = Math.max(0, 1 - h - cr);
      const endY = my - 8 * h + 12 * cr, ctlY = my + 16 + 28 * h - 34 * cr;
      return (
        <g>
          <path opacity={n} d={`M-24 ${my} Q-12 ${my + 14} 0 ${my} Q12 ${my + 14} 24 ${my}`} fill="none" {...L} strokeWidth={7} />
          <path opacity={1 - n} d={`M-40 ${endY} Q0 ${ctlY + 10} 40 ${endY}`} fill="none" {...L} strokeWidth={8} />
        </g>
      );
    }
    const m = Math.min(1, mouth);
    const k = tron ? 0.85 : 1, rx = k * (m < 0.35 ? 20 + 18 * m : 32 + 22 * m), ry = k * (8 + 46 * m);
    return (
      <g>
        <clipPath id={`mc${id}`}><ellipse cx={0} cy={my + ry * 0.6} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={0} cy={my + ry * 0.6} rx={rx} ry={ry} fill="#8f2d38" {...L} strokeWidth={7} />
        {m > 0.4 && <ellipse cx={0} cy={my + ry * 1.25} rx={rx * 0.7} ry={ry * 0.5} fill="#ff7f8f" clipPath={`url(#mc${id})`} />}
      </g>
    );
  };

  return (
    <g>
      {shadowY !== null && (
        <>
          <defs><filter id={`bl${id}`}><feGaussianBlur stdDeviation="14" /></filter></defs>
          <ellipse cx={x} cy={shadowY} rx={200 * sc} ry={30 * sc} fill="#000" opacity={0.16} filter={`url(#bl${id})`} />
        </>
      )}
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc * sx * (flip ? -1 : 1)} ${sc * sy})`}>
        {/* duoi dai thon */}
        <g transform={`rotate(${tailRot} 100 360)`}>
          <path d="M80 372 Q250 410 298 300 Q322 232 272 196 Q290 282 206 322 Q150 346 80 330 Z" fill={c.head} {...L} />
        </g>
        {/* than hat dau */}
        <path d="M-122 310 Q-140 205 -92 172 Q0 148 92 172 Q140 205 122 310 Q132 418 0 420 Q-132 418 -122 310 Z" fill={c.head} {...L} />
        <ellipse cx={0} cy={322} rx={70} ry={84} fill={c.belly} />
        {ck && <Clothes k={ck} id={id} />}
        {mark === "hole" && <g><ellipse cx={-98} cy={232} rx={24} ry={19} fill={c.head} stroke={LINE} strokeWidth={6} strokeDasharray="10 7" /></g>}
        {/* tay: net manh + ban tay */}
        {tron && [-1, 1].map((s) => <ellipse key={`ch${s}`} cx={s * 66} cy={418} rx={56} ry={30} fill={c.head} {...L} />)}
        {[-1, 1].map((s) => {
          const a = holdPhone ? s * -26 : s === 1 ? 18 + arm : -18 - arm * 0.6;
          return <g key={s} transform={`translate(${s * 104} 225) rotate(${a})`}>
                        {tron ? (
                          <>
                            <path d={`M0 6 Q${s * 14} 52 ${s * 2} 92`} fill="none" stroke={LINE} strokeWidth={76} strokeLinecap="round" />
                            <path d={`M0 6 Q${s * 14} 52 ${s * 2} 92`} fill="none" stroke={c.head} strokeWidth={58} strokeLinecap="round" />
                          </>
                        ) : (
                          <>
                            <path d={`M0 0 Q${-s * 18} 50 0 96`} fill="none" stroke={LINE} strokeWidth={12} strokeLinecap="round" />
                            <circle cx={0} cy={104} r={22} fill={c.head} {...L} strokeWidth={8} />
                          </>
                        )}
          </g>;
        })}
        <g transform={`rotate(${tilt} 0 165)`}>
        {/* tai nho hai ben, tre theo dau */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`rotate(${earRot * s} ${s * 205} -40)`}>
            <path d={c.hippo ? `M${s * 150} -150 Q${s * 214} -196 ${s * 206} -128 Q${s * 196} -96 ${s * 160} -110 Z` : `M${s * 188} -60 Q${s * 252} -78 ${s * 240} -10 Q${s * 228} 22 ${s * 196} 10 Z`} fill={c.head} {...L} />
            <path d={`M${s * 205} -42 Q${s * 232} -48 ${s * 226} -14`} fill="none" stroke={c.dark} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        {!cos ? null : <HeadBack k={key} layer="behind" />}
        {/* dau vom rong, day phang */}
        {tron ? <path d="M-236 4 C-236 -132 -132 -204 0 -204 C132 -204 236 -132 236 4 C236 122 134 172 0 172 C-134 172 -236 122 -236 4Z" fill={c.head} {...L} /> : <path d="M-232 40 C-240 -120 -125 -190 0 -190 C125 -190 240 -120 232 40 C228 128 120 168 0 168 C-120 168 -228 128 -232 40Z" fill={c.head} {...L} />}
        {tron && <>
          <ellipse cx={0} cy={80} rx={104} ry={66} fill={c.muzzle} />
          {[-1, 1].map((s) => <path key={`ri${s}`} d={`M${s * 72} 66 l${s * 46} -8 M${s * 72} 86 l${s * 46} 6`} fill="none" {...L} strokeWidth={5} opacity={0.6} />)}
          {[-1, 1].map((s) => <g key={`ma${s}`}>
            <ellipse cx={s * 166} cy={68} rx={46} ry={28} fill={c.blush} opacity={0.62} />
            <path d={`M${s * 166 - 18} 76 l10 -18 M${s * 166 - 2} 76 l10 -18 M${s * 166 + 14} 76 l10 -18`} stroke="#e0607a" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
          </g>)}
        </>}
        {/* mang mat sang o duoi, bien nhu giot */}
        {!tron && <path d="M-165 70 Q-150 20 -90 35 Q-40 40 0 45 Q40 40 90 35 Q150 20 165 70 Q150 140 0 150 Q-150 140 -165 70Z" fill={c.muzzle} />}
        {!tron && <path d="M-120 -6 q-12 40 8 56 q22 -16 16 -56 Z M120 -6 q12 40 -8 56 q-22 -16 -16 -56 Z" fill={c.head} />}
        {puff > 0.02 && [-1, 1].map((s) => <ellipse key={`pf${s}`} cx={s * 128} cy={92} rx={62 * puff} ry={50 * puff} fill={c.muzzle} {...L} strokeWidth={7} />)}
        {!tron && c.cheeks && [-1, 1].map((s) => <ellipse key={s} cx={s * 150} cy={78} rx={30} ry={20} fill={c.blush} opacity={0.75} />)}
        {c.tuft && !ck.startsWith("ba:") && <path d="M-30 -186 q8 22 0 40 M0 -190 q8 26 0 46 M30 -186 q8 22 0 40" fill="none" stroke={c.dark} strokeWidth={9} strokeLinecap="round" />}
        {c.bow && (
          <g transform={`rotate(${earRot * 0.6} 0 -190)`}>
            <path d="M0 -186 L-78 -240 Q-100 -190 -78 -142 Z" fill={bowc ?? "#ffd45e"} {...L} strokeWidth={7} />
            <path d="M0 -186 L78 -240 Q100 -190 78 -142 Z" fill={bowc ?? "#ffd45e"} {...L} strokeWidth={7} />
            <circle cx={0} cy={-186} r={20} fill={bowc ? "#fff" : "#f2a93a"} {...L} strokeWidth={6} />
          </g>
        )}
        {bags > 0.02 && [-1, 1].map((s) => <path key={s} opacity={0.75 * bags} d={`M${s * 74 - 46} 52 Q${s * 74} 92 ${s * 74 + 46} 52 Q${s * 74} 76 ${s * 74 - 46} 52Z`} fill="#6a5a9a" />)}
        {!cos ? null : <HeadBack k={key} layer="over" />}
        {[-1, 1].map(tron ? eyeTron : eye)}
        {[-1, 1].map(browPath)}
        {mark === "sweat" && [[-190, -60, 1], [186, -30, 0.8], [150, -130, 0.7]].map(([sx2, sy2, k], i) => <path key={i} transform={`translate(${sx2} ${sy2}) scale(${k})`} d="M0 -34 Q26 6 0 20 Q-26 6 0 -34Z" fill="#9ad8ff" stroke="#4a90c0" strokeWidth={5} />)}
        <ellipse cx={0} cy={tron ? 42 : 52} rx={tron ? 16 : 20} ry={tron ? 10 : 13} fill="#4a2a22" />
        <Mouth />
        {!cos ? null : <HeadFront k={key} />}
        </g>
      </g>
    </g>
  );
};
