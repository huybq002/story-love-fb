import React from "react";

/** Trang phuc + phu kien cho cac nhan vat. Toa do trong he cua nhan vat (goc o tam dau, than tu y~172 den 420). */
const LINE = "#6b3a2a";
const BODY = "M-122 310 Q-140 205 -92 172 Q0 148 92 172 Q140 205 122 310 Q132 418 0 420 Q-132 418 -122 310 Z";
const L = { stroke: LINE, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** mau ong tay theo trang phuc */
export const SLEEVE: Record<string, string> = {
  "bo:work": "#f4f4f8", "bo:home": "#7ab0e0", "bo:pj": "#8ac0e8", "bo:khan": "#ffffff", "mit:dam": "#3ab8a8", "me:main": "#7ab88a",
  "mit:apron": "#c8b4ee", "mit:dress": "#d8404a", "mit:pj": "#ffb8d0", "mit:home": "#ffd45e",
  "tu:main": "#f4a8a0", "ti:main": "#58b868", "lan:main": "#ff9a4a", "ha:main": "#7a828e", "ba:main": "#2a3a6a", "vang:main": "#8a1a2a", "nam:main": "#2a9a8a",
};

export const Clothes: React.FC<{ k: string; id: string }> = ({ k, id }) => {
  const cp = `url(#cl${id})`;
  const wrap = (kids: React.ReactNode) => <g><clipPath id={`cl${id}`}><path d={BODY} /></clipPath><g clipPath={cp}>{kids}</g><path d={BODY} fill="none" {...L} strokeWidth={9} /></g>;
  switch (k) {
    case "bo:work": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#f4f4f8" />
      <path d="M-46 166 L0 214 L-70 206Z M46 166 L0 214 L70 206Z" fill="#fff" {...L} strokeWidth={5} />
      <g transform="rotate(10 0 196)"><path d="M-14 196 L14 196 L26 320 L0 348 L-26 320Z" fill="#d83a3a" {...L} strokeWidth={5} /><rect x="-16" y="186" width="32" height="24" rx="6" fill="#b82a2a" {...L} strokeWidth={5} /></g>
      <rect x="-70" y="270" width="26" height="30" rx="4" fill="#e8eaf2" {...L} strokeWidth={4} />
    </>);
    case "bo:khan": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#fff" />
      {[-100, -50, 0, 50, 100].map((x) => <rect key={x} x={x - 8} y="150" width="16" height="290" fill="#8ad0e8" />)}
      <path d="M-60 166 Q0 206 60 166" fill="none" {...L} strokeWidth={10} />
    </>);
    case "mit:dam": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#3ab8a8" />
      <path d="M-54 168 Q0 236 54 168" fill="#fbefff" {...L} strokeWidth={6} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-104 + (i % 6) * 42 + (Math.floor(i / 6) % 2) * 20} cy={232 + Math.floor(i / 6) * 50} r="8" fill={i % 2 ? "#fff6b0" : "#a0f0e0"} />)}
      <rect x="-150" y="276" width="300" height="18" fill="#ffd45e" />
    </>);
    case "me:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#7ab88a" />
      <path d="M-84 210 H84 L104 420 H-104Z" fill="#fff0d8" {...L} strokeWidth={6} /><path d="M-84 210 L-64 166 M84 210 L64 166" stroke={LINE} strokeWidth={7} />
      <rect x="-44" y="290" width="88" height="56" rx="10" fill="#ffd0b0" {...L} strokeWidth={5} />
    </>);
    case "bo:home": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#7ab0e0" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="-150" y={185 + i * 44} width="300" height="18" fill="#b8d6f2" />)}
      <path d="M-50 168 Q0 206 50 168" fill="none" {...L} strokeWidth={8} />
    </>);
    case "bo:pj": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#8ac0e8" />
      {[[-70, 240], [50, 300], [-30, 350], [76, 230], [-86, 330]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(0.8)`} d="M0 -18 L5 -5 L19 -5 L8 4 L12 18 L0 10 L-12 18 L-8 4 L-19 -5 L-5 -5Z" fill="#ffe36a" />)}
      <path d="M-50 168 Q0 204 50 168" fill="none" {...L} strokeWidth={8} />
    </>);
    case "mit:apron": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#c8b4ee" />
      <path d="M-80 200 L80 200 L108 420 L-108 420Z" fill="#fff6ee" {...L} strokeWidth={6} />
      <path d="M-80 200 L-70 168 M80 200 L70 168" stroke={LINE} strokeWidth={7} strokeLinecap="round" />
      <path transform="translate(0 290)" d="M0 24 C-34 -4 -22 -30 0 -12 C22 -30 34 -4 0 24Z" fill="#ff78a0" />
      <rect x="-48" y="330" width="96" height="48" rx="10" fill="#ffe9f0" {...L} strokeWidth={5} />
    </>);
    case "mit:dress": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#d8404a" />
      <path d="M-54 168 Q0 232 54 168" fill="#fbefff" {...L} strokeWidth={6} />
      <rect x="-150" y="262" width="300" height="20" fill="#ffd45e" />
      {[-70, -35, 0, 35, 70].map((x, i) => <circle key={i} cx={x} cy={350 + (i % 2) * 24} r="6" fill="#ffd0d4" />)}
      <circle cx="0" cy="198" r="9" fill="#ffe9a8" {...L} strokeWidth={4} />
    </>);
    case "mit:pj": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#ffb8d0" />
      {[[-70, 250], [60, 290], [-20, 350], [70, 360], [-80, 340]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 20 C-26 -2 -16 -24 0 -10 C16 -24 26 -2 0 20Z" fill="#ff5a8a" />)}
      <path d="M-46 168 Q0 202 46 168" fill="none" {...L} strokeWidth={8} />
    </>);
    case "mit:home": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#ffd45e" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="-150" y={220 + i * 56} width="300" height="14" fill="#ffe99a" />)}
      <path d="M-54 166 Q0 206 54 166" fill="none" {...L} strokeWidth={9} />
    </>);
    case "tu:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#f4a8a0" />
      {Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`translate(${-100 + (i % 5) * 50 + (Math.floor(i / 5) % 2) * 22} ${215 + Math.floor(i / 5) * 62})`}>{[0, 1, 2, 3, 4].map((p) => <ellipse key={p} cx={Math.cos(p * 1.2566) * 9} cy={Math.sin(p * 1.2566) * 9} rx="6" ry="6" fill="#fff6d0" />)}<circle r="4" fill="#e8504a" /></g>)}
      <path d="M-48 168 Q0 210 48 168" fill="none" {...L} strokeWidth={8} />
      <ellipse cx="0" cy="206" rx="14" ry="14" fill="#fff" {...L} strokeWidth={4} />
    </>);
    case "ti:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#58b868" />
      <path d="M-76 168 Q0 236 76 168 L70 150 L-70 150Z" fill="#46a058" {...L} strokeWidth={6} />
      <path d="M-18 200 L-22 262 M18 200 L22 262" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <path d="M-76 330 L76 330 L88 400 L-88 400Z" fill="#46a058" {...L} strokeWidth={6} />
      <path d="M-100 190 L-70 420 M100 190 L70 420" stroke="#2a2a38" strokeWidth={14} strokeLinecap="round" />
    </>);
    case "lan:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#ff9a4a" />
      <path d="M-50 168 L0 224 L50 168 L36 160 L0 196 L-36 160Z" fill="#fff" {...L} strokeWidth={5} />
      <path d="M-34 176 L-10 300 M34 176 L10 300" stroke="#3a3a4a" strokeWidth={5} strokeLinecap="round" />
      <rect x="-30" y="296" width="60" height="78" rx="8" fill="#fff" {...L} strokeWidth={5} /><circle cx="0" cy="322" r="12" fill="#c8a07a" /><rect x="-18" y="344" width="36" height="8" fill="#9ab0d0" />
    </>);
    case "ha:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#6a727e" />
      <path d="M-64 168 L0 300 L64 168 L48 160 L0 230 L-48 160Z" fill="#fff" {...L} strokeWidth={5} />
      <path d="M-10 214 L10 214 L16 330 L0 352 L-16 330Z" fill="#3a5aa8" {...L} strokeWidth={5} />
      <path d="M-64 168 L-30 330 L-100 420 M64 168 L30 330 L100 420" fill="none" stroke="#4a525e" strokeWidth={12} strokeLinecap="round" />
      {[300, 350].map((y) => <circle key={y} cx="22" cy={y} r="6" fill="#d8dce8" />)}
    </>);
    case "ba:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#2a3a6a" />
      <path d="M-50 168 L0 214 L50 168 L38 156 L0 188 L-38 156Z" fill="#3a4a7a" {...L} strokeWidth={5} />
      <rect x="-112" y="186" width="44" height="16" rx="4" fill="#ffd45e" /><rect x="68" y="186" width="44" height="16" rx="4" fill="#ffd45e" />
      <circle cx="46" cy="262" r="16" fill="#ffd45e" {...L} strokeWidth={5} /><path d="M46 252 L50 262 L46 272 L42 262Z" fill="#c88a1a" />
      <rect x="-150" y="340" width="300" height="22" fill="#1a1a22" /><rect x="-16" y="338" width="32" height="26" rx="4" fill="#ffd45e" {...L} strokeWidth={4} />
    </>);
    case "nam:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#2a9a8a" />
      <path d="M-56 168 L0 236 L56 168" fill="#fff0e2" {...L} strokeWidth={6} />
      {[-48, -26, 0, 26, 48].map((x, i) => <circle key={x} cx={x} cy={[182, 200, 208, 200, 182][i]} r="11" fill="#fffdf4" {...L} strokeWidth={4} />)}
      <path d="M0 240 V420" stroke="#1a6a5e" strokeWidth={8} />{[280, 330, 380].map((y) => <circle key={y} cx="0" cy={y} r="9" fill="#ffd45e" {...L} strokeWidth={4} />)}
    </>);
    case "vang:main": return wrap(<>
      <rect x="-150" y="150" width="300" height="290" fill="#f4ead6" />
      <path d="M-64 168 L-30 420 L-150 420 L-150 168Z M64 168 L30 420 L150 420 L150 168Z" fill="#8a1a2a" {...L} strokeWidth={6} />
      <path d="M-50 168 L0 214 L50 168" fill="none" {...L} strokeWidth={6} />
      {[260, 320, 380].map((y) => <circle key={y} cx="-30" cy={y} r="8" fill="#ffd45e" {...L} strokeWidth={4} />)}
      <rect x="40" y="250" width="60" height="30" rx="6" fill="#ffd45e" {...L} strokeWidth={4} />
    </>);
    default: return null;
  }
};

/** phu kien phia sau mat (khan, mu, tai nghe, duoi toc) */
export const HeadBack: React.FC<{ k: string; layer: "behind" | "over" }> = ({ k, layer }) => {
  if ((k === "lan" || k === "me" || k === "nam") !== (layer === "behind")) return null;
  switch (k) {
    case "tu": return <g>
      <path d="M-226 40 C-236 -120 -125 -196 0 -196 C125 -196 236 -120 226 40 C190 -24 120 -96 0 -104 C-120 -96 -190 -24 -226 40Z" fill="#d8403a" {...L} strokeWidth={8} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-190 + i * 50} -170 L${-170 + i * 50} -110`} stroke="#2a1a1a" strokeWidth={9} opacity="0.55" />)}
      <path d="M150 -150 q80 -20 90 30 q-50 10 -90 -30Z" fill="#d8403a" {...L} strokeWidth={7} />
      <path d="M-180 -40 Q-220 -20 -214 30 M180 -40 Q220 -20 214 30" fill="none" stroke="#d8d8d8" strokeWidth={14} strokeLinecap="round" />
    </g>;
    case "ba": return <g>
      <path d="M-210 -30 C-210 -170 -110 -204 0 -204 C110 -204 210 -170 210 -30 Z" fill="#2a3a6a" {...L} strokeWidth={8} />
      <path d="M-240 -34 Q0 -6 240 -34 Q250 -2 0 18 Q-250 -2 -240 -34Z" fill="#1a2650" {...L} strokeWidth={8} />
      <circle cx="0" cy="-130" r="26" fill="#ffd45e" {...L} strokeWidth={6} /><path d="M0 -150 L6 -130 L0 -110 L-6 -130Z" fill="#c88a1a" />
    </g>;
    case "ti": return <g>
      <path d="M-240 60 C-240 -170 240 -170 240 60" fill="none" stroke="#2a2a38" strokeWidth={22} strokeLinecap="round" />
      {[-1, 1].map((s) => <rect key={s} x={s * 240 - 22} y="20" width="44" height="86" rx="20" fill="#e8504a" {...L} strokeWidth={7} />)}
      <path d="M-40 -192 q-10 -44 20 -50 M10 -194 q4 -48 36 -40 M52 -186 q30 -26 50 -4" fill="none" stroke="#a87a3a" strokeWidth={14} strokeLinecap="round" />
    </g>;
    case "nam": return <g>
      <circle cx="0" cy="-232" r="66" fill="#4a3038" {...L} strokeWidth={9} /><path d="M-30 -250 Q0 -274 30 -250" fill="none" stroke="#7a5560" strokeWidth={8} strokeLinecap="round" /><circle cx="58" cy="-214" r="20" fill="#ff6a8a" {...L} strokeWidth={6} />
    </g>;
    case "me": return <g>
      <circle cx="0" cy="-226" r="78" fill="#8a78a8" {...L} strokeWidth={9} /><path d="M-40 -252 Q0 -280 40 -252 M-50 -224 Q0 -250 50 -224" fill="none" stroke="#6a5888" strokeWidth={8} strokeLinecap="round" />
    </g>;
    case "lan": return <g>
      <path d="M170 -140 Q290 -170 280 -40 Q270 40 230 20 Q250 -60 170 -100Z" fill="#a86a3a" {...L} strokeWidth={7} />
      <circle cx="176" cy="-132" r="14" fill="#ff5a8a" {...L} strokeWidth={5} />
    </g>;
    default: return null;
  }
};

/** phu kien phia truoc mat (kinh, hoa tai) */
export const HeadFront: React.FC<{ k: string }> = ({ k }) => {
  switch (k) {
    case "nam": return <g>
      {[-1, 1].map((s) => <g key={s}><path d={`M${s * 74 - 66} -8 Q${s * 74} -86 ${s * 74 + 66} -8 Q${s * 74} 78 ${s * 74 - 66} -8Z`} fill="#fff" fillOpacity="0.12" stroke="#b8324a" strokeWidth={10} /><circle cx={s * 222} cy="58" r="14" fill="#fffdf4" {...L} strokeWidth={5} /></g>)}
    </g>;
    case "me": return <g>
      {[-74, 74].map((x) => <circle key={x} cx={x} cy="4" r="78" fill="#fff" fillOpacity="0.14" {...L} strokeWidth={9} />)}
      <path d="M-6 0 Q0 -8 6 0" fill="none" {...L} strokeWidth={9} />
    </g>;
    case "ha": return <g>
      <rect x="-146" y="-60" width="144" height="116" rx="28" fill="#fff" fillOpacity="0.18" {...L} strokeWidth={9} />
      <rect x="2" y="-60" width="144" height="116" rx="28" fill="#fff" fillOpacity="0.18" {...L} strokeWidth={9} />
      <path d="M-2 -10 L2 -10" {...L} strokeWidth={9} />
      <ellipse cx="-22" cy="118" rx="13" ry="9" fill="#4a3a3a" /><ellipse cx="22" cy="118" rx="13" ry="9" fill="#4a3a3a" />
    </g>;
    case "lan": return <g>
      {[-1, 1].map((s) => <circle key={s} cx={s * 214} cy="46" r="13" fill="#ffd45e" {...L} strokeWidth={5} />)}
    </g>;
    case "tu": return <g>
      <ellipse cx="-70" cy="30" rx="0" ry="0" />
      <path d="M-170 100 Q-150 140 -100 128 M170 100 Q150 140 100 128" fill="none" stroke="#d8c8a8" strokeWidth={5} opacity="0.7" />
    </g>;
    default: return null;
  }
};
