import React from "react";

const LINE = "#6b3a2a";
const FONT = "Arial, 'Segoe UI', sans-serif";
const S = { stroke: LINE, strokeWidth: 7, strokeLinejoin: "round" as const };

type SP = { f: number; c: [string, string] };
export type SetDef = { Bg: React.FC<SP>; Fg?: React.FC<SP> };

const Wall: React.FC<{ a: string; b: string; floorY?: number; floor?: string }> = ({ a, b, floorY = 1300, floor = "#d9a86c" }) => (
  <>
    <defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#wl)" />
    <rect y={floorY} width="1080" height={1920 - floorY} fill={floor} />
    <line x1="0" y1={floorY} x2="1080" y2={floorY} {...S} />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 220 - 60} y1={floorY} x2={i * 260 - 200} y2={1920} stroke="#00000018" strokeWidth={5} />)}
  </>
);

export const SETS: Record<string, SetDef> = {
  plain: { Bg: ({ c }) => <><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs><rect width="1080" height="1920" fill="url(#pg)" /></> },

  // phong thay do: tu ao, guong dai, can san, ghe dau
  dressing: {
    Bg: ({ f }) => <g>
      <Wall a="#ffe4ec" b="#ffd0de" floor="#d9a86c" />
      <rect x="600" y="330" width="440" height="970" rx="14" fill="#c98b5a" {...S} />
      <rect x="620" y="350" width="195" height="930" rx="8" fill="#b97a4a" {...S} /><rect x="825" y="350" width="195" height="930" rx="8" fill="#b97a4a" {...S} />
      {["#ff8fa8", "#8fc8ff", "#ffd45e", "#a8e6a0"].map((col, i) => <rect key={i} x={640 + i * 95} y={470} width={70} height={260} rx={10} fill={col} {...S} />)}
      <line x1="620" y1="440" x2="1020" y2="440" stroke={LINE} strokeWidth="9" />
      <rect x="90" y="250" width="360" height="1010" rx="40" fill="#f5d37a" {...S} />
      <rect x="120" y="280" width="300" height="950" rx="22" fill="#d8f0ff" {...S} />
      <polygon points="150,330 230,330 150,520" fill="#ffffff" opacity="0.55" /><polygon points="300,900 400,900 330,1180 250,1180" fill="#ffffff" opacity="0.35" />
      <g transform="translate(450 1310)"><ellipse rx="95" ry="26" fill="#9aa0b0" {...S} /><rect x="-30" y="-14" width="60" height="16" rx="6" fill="#fff" stroke={LINE} strokeWidth="4" /></g>
    </g>,
    Fg: () => <g><rect x="690" y="1160" width="220" height="40" rx="14" fill="#e68c55" {...S} /><rect x="716" y="1195" width="16" height="140" fill="#b9693a" {...S} /><rect x="870" y="1195" width="16" height="140" fill="#b9693a" {...S} /></g>,
  },

  // tiem tra sua
  cafe: {
    Bg: ({ f }) => <g>
      <Wall a="#ffe0bd" b="#ffc895" floor="#b07a4e" floorY={1340} />
      <rect x="120" y="60" width="840" height="300" rx="22" fill="#2f4f3f" {...S} /><rect x="140" y="80" width="800" height="260" rx="12" fill="#3d6350" />
      <text x="540" y="180" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={78} fill="#fff6c8">TRÀ SỮA</text>
      <text x="540" y="285" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#ffd45e">TRÂN CHÂU 45K</text>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${220 + i * 320} 560)`}><rect x="-60" y="0" width="120" height="170" rx="18" fill="#fff" stroke={LINE} strokeWidth="6" opacity="0.9" /><rect x="-52" y="60" width="104" height="104" rx="12" fill={["#e8b88a", "#f5a8c8", "#a8d8a0"][i]} />{[0, 1, 2, 3].map((j) => <circle key={j} cx={-30 + j * 20} cy={146} r="8" fill="#3a2418" />)}</g>)}
      <rect x="0" y="1420" width="1080" height="500" fill="#8a5a36" {...S} /><rect x="0" y="1400" width="1080" height="46" fill="#c98b5a" {...S} />
    </g>,
  },

  // phong ngu: dem hoac binh minh
  bedNight: { Bg: ({ f }) => <BedRoom night f={f} />, Fg: () => <BedFg night /> },
  bedDawn: { Bg: ({ f }) => <BedRoom night={false} f={f} />, Fg: () => <BedFg night={false} /> },

  // phong khach co TV
  livingTV: {
    Bg: ({ f }) => <g>
      <Wall a="#cfe3f5" b="#b4cfe8" floor="#c9a37a" />
      <rect x="40" y="560" width="400" height="300" rx="20" fill="#222a3a" {...S} /><rect x="62" y="580" width="356" height="256" rx="10" fill={`hsl(${200 + Math.sin(f * 0.3) * 20} 70% 55%)`} />
      <rect x="150" y="860" width="180" height="26" fill="#6a4a30" {...S} />
      <rect x="560" y="250" width="440" height="330" rx="8" fill="none" stroke="#e06a6a" strokeWidth="6" strokeDasharray="22 16" />
      <text x="780" y="440" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={130} fill="#e06a6a">X</text>
      <g transform="translate(150 1180) rotate(-6)"><rect width="230" height="170" rx="6" fill="#f5d37a" {...S} /><rect x="18" y="18" width="194" height="134" fill="#a8d8f0" /><circle cx="70" cy="70" r="20" fill="#ffd45e" /><polygon points="40,152 110,80 160,152" fill="#5ea86a" /></g>
    </g>,
    Fg: () => <g><rect x="520" y="1000" width="540" height="330" rx="60" fill="#8a6bd0" {...S} /><rect x="500" y="1180" width="580" height="170" rx="50" fill="#a58be0" {...S} /></g>,
  },

  // tuong day khung, ke, tu
  wallFull: {
    Bg: ({ f }) => <g>
      <Wall a="#cfe3f5" b="#b4cfe8" floor="#c9a37a" />
      {[[120, 260, 220, 160], [400, 220, 180, 220], [640, 260, 260, 150], [200, 520, 160, 200], [450, 500, 260, 160], [760, 480, 220, 220]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx="6" fill={["#f5d37a", "#ff9fb8", "#a8d8f0"][i % 3]} {...S} /><rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill={["#fff6dc", "#e8f0ff"][i % 2]} /></g>)}
      <rect x="40" y="800" width="330" height="520" rx="14" fill="#a9763f" {...S} /><line x1="205" y1="800" x2="205" y2="1320" {...S} /><circle cx="185" cy="1060" r="10" fill="#ffd45e" /><circle cx="225" cy="1060" r="10" fill="#ffd45e" />
    </g>,
  },

  // nha hang lang man
  restaurant: {
    Bg: ({ f }) => <g>
      <Wall a="#8a2b3c" b="#5e1a2c" floor="#3a2218" floorY={1330} />
      <path d="M0 0 H200 Q120 400 200 900 H0Z M1080 0 H880 Q960 400 880 900 H1080Z" fill="#d9a83a" {...S} />
      {[[180, 280, "#ff6a7e"], [880, 300, "#ffd45e"], [260, 460, "#7ec8ff"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${(y as number) + Math.sin(f * 0.08 + i) * 8})`}><line x1="0" y1="70" x2="0" y2="200" stroke="#fff" strokeWidth="3" /><ellipse rx="62" ry="78" fill={c as string} {...S} /></g>)}
      <text x="180" y="300" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff">1 NĂM</text>
      <rect x="120" y="1180" width="840" height="60" rx="20" fill="#fff6f0" {...S} />
      <g transform="translate(540 1110)"><rect x="-10" y="-60" width="20" height="95" rx="6" fill="#fff" {...S} /><ellipse cx="0" cy="-76" rx={7 + Math.sin(f * 0.6) * 1.5} ry="18" fill="#ffb02e" /></g>
      <g transform="translate(700 1120)"><rect x="-26" y="-10" width="52" height="70" rx="12" fill="#8fd0ff" {...S} />{[-1, 0, 1].map((k) => <g key={k}><line x1="0" y1="-10" x2={k * 24} y2="-70" stroke="#3a8a4a" strokeWidth="6" /><circle cx={k * 24} cy="-76" r="14" fill="#ff3a5a" {...S} /></g>)}</g>
    </g>,
    Fg: () => <g><path d="M90 1230 H990 L1060 1920 H20Z" fill="#fff6f0" {...S} /><path d="M300 1230 L260 1920 M540 1230 V1920 M780 1230 L820 1920" stroke="#e8d8d0" strokeWidth="6" fill="none" /></g>,
  },

  // bep
  kitchen: {
    Bg: ({ f }) => <g>
      <Wall a="#fff3d0" b="#ffe4a8" floor="#e8cfa0" />
      {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 4 }).map((__, j) => <rect key={`${i}-${j}`} x={i * 100 - 10} y={920 + j * 90} width="96" height="86" fill="#fff" stroke="#e3d6b0" strokeWidth="4" />))}
      <rect x="20" y="260" width="300" height="1040" rx="24" fill="#d8ecf5" {...S} /><line x1="20" y1="640" x2="320" y2="640" {...S} />
      <rect x="276" y="420" width="14" height="140" rx="6" fill="#6b3a2a" /><rect x="276" y="720" width="14" height="140" rx="6" fill="#6b3a2a" />
      <g transform="translate(160 430) rotate(-4)"><rect x="-100" y="-70" width="200" height="140" rx="8" fill="#fff6a8" {...S} /><text y="-12" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#d94a4a">ĂN</text><text y="38" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#d94a4a">KIÊNG</text></g>
      <rect x="650" y="220" width="320" height="280" rx="20" fill="#fff" {...S} /><rect x="672" y="242" width="276" height="236" fill="#9ad8ff" /><circle cx={810 + Math.sin(f * 0.05) * 6} cy="340" r="58" fill="#ffe25a" /><line x1="810" y1="242" x2="810" y2="478" {...S} /><line x1="672" y1="360" x2="948" y2="360" {...S} />
    </g>,
    Fg: () => <g><rect x="580" y="1090" width="500" height="260" rx="14" fill="#c98b5a" {...S} /><rect x="580" y="1070" width="500" height="40" rx="10" fill="#e6c08a" {...S} />
      <g transform="translate(760 1050)"><ellipse rx="110" ry="30" fill="#fff" {...S} /><ellipse cx="-30" cy="-10" rx="50" ry="26" fill="#7ed06a" {...S} /><ellipse cx="30" cy="-6" rx="46" ry="24" fill="#a8e68a" {...S} /><circle cx="-10" cy="-26" r="14" fill="#ff5a4a" {...S} /></g></g>,
  },

  // quan an: ban tron
  diner: {
    Bg: ({ f }) => <g>
      <Wall a="#bfe8e0" b="#8fd0c4" floor="#6a4a3a" floorY={1380} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${180 + i * 360} 330)`}><circle r="80" fill="#fff" {...S} /><line y2="-48" stroke={LINE} strokeWidth="6" /><line x2="30" y2="20" stroke={LINE} strokeWidth="6" /></g>)}
      <rect x="40" y="1440" width="1000" height="480" fill="#fff6f0" {...S} /><rect x="0" y="1410" width="1080" height="46" rx="10" fill="#e6c08a" {...S} />
    </g>,
  },
};

const BedRoom: React.FC<{ night: boolean; f: number }> = ({ night, f }) => {
  const sky = night ? ["#0c1440", "#2a3a80"] : ["#ffb88a", "#ffe6a8"];
  return <g>
    <Wall a={night ? "#3a3f7a" : "#ffd8c0"} b={night ? "#2a2f5a" : "#f2c0a0"} floor={night ? "#4a3f6a" : "#d9a86c"} floorY={1380} />
    <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect x="650" y="190" width="370" height="400" rx="20" fill="#e8d8c8" {...S} /><rect x="676" y="216" width="318" height="348" fill="url(#sk)" />
    {night ? <><circle cx="860" cy="330" r="62" fill="#fff6c8" /><circle cx="885" cy="315" r="54" fill="#2a3a80" opacity="0.35" />{[[720, 280], [940, 260], [780, 470], [930, 480], [820, 250]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (Math.sin(f * 0.2 + i) + 1)} fill="#fff" />)}</>
      : <><circle cx="840" cy={470 - Math.min(80, f * 0.6)} r="70" fill="#ffe25a" /><rect x="676" y="470" width="318" height="94" fill="#6a9a6a" /></>}
    <line x1="835" y1="216" x2="835" y2="564" {...S} /><line x1="676" y1="390" x2="994" y2="390" {...S} />
    <rect x="60" y="760" width="40" height="220" rx="10" fill="#9a6a3c" {...S} /><rect x="60" y="720" width="580" height="320" rx="30" fill="#b9814a" {...S} />
    <g transform="translate(180 620)"><rect x="-8" y="30" width="16" height="70" fill="#6b3a2a" /><path d="M-60 30 Q0 -40 60 30Z" fill={night ? "#ffd86a" : "#f8b8a8"} {...S} /></g>
  </g>;
};
const BedFg: React.FC<{ night: boolean }> = ({ night }) => (
  <g><rect x="-10" y="1160" width="1100" height="420" rx="50" fill={night ? "#5a7ad0" : "#7ab0e8"} {...S} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 220} 1190 q60 60 120 0`} fill="none" stroke="#ffffff55" strokeWidth="10" />)}<rect x="-10" y="1520" width="1100" height="400" fill={night ? "#3a4a90" : "#5a90c8"} {...S} /></g>
);
