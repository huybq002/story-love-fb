import React from "react";
import { random } from "remotion";

/** Moi "set" la mot boi canh rieng cua mot canh (30 set cho 6 tap, khong set nao dung lai).
 * back = lop sau nhan vat, front = lop truoc nhan vat. f = so khung hinh trong canh. */
export type SetOut = { back: React.ReactNode; front?: React.ReactNode };
type Fn = (f: number) => SetOut;

const LINE = "#6b3a2a";
const FONT = "Arial, 'Segoe UI', sans-serif";

const G: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect width="1080" height="1920" fill={`url(#${id})`} /></>
);
const rc = (x: number, y: number, w: number, h: number, fill: string, rx = 0, sw = 8) =>
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const ci = (x: number, y: number, r: number, fill: string, sw = 8) =>
  <circle cx={x} cy={y} r={r} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const el = (x: number, y: number, rx: number, ry: number, fill: string, sw = 8) =>
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={fill} stroke={sw ? LINE : "none"} strokeWidth={sw} />;
const tx = (x: number, y: number, s: number, t: string, fill = "#fff", stroke = "#502814", rot = 0) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={fill} stroke={stroke} strokeWidth={s * 0.14} paintOrder="stroke"
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{t}</text>;
const heart = (x: number, y: number, r: number, fill = "#ff78a0", rot = 0) =>
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 30})`} fill={fill} d="M0 30 C-45 -5 -30 -40 0 -18 C30 -40 45 -5 0 30Z" />;
const loop = (f: number, speed: number, off: number, span: number) => (f * speed + off) % span;

// ---------------------------------------------------------------- TAP 1: phong thay do + tiem tra sua
const fitting: Fn = () => ({
  back: <>
    <G id="fit" a="#f8e1d4" b="#efc9b4" />
    <rect y="1250" width="1080" height="670" fill="#c99a6e" /><line x1="0" y1="1250" x2="1080" y2="1250" stroke={LINE} strokeWidth="8" />
    {rc(380, 230, 360, 1020, "#b9855a", 14)}{rc(405, 260, 310, 960, "#6e4a30", 6)}
    {rc(335, 270, 62, 940, "#a5744a", 10)}
    <line x1="405" y1="400" x2="715" y2="400" stroke="#d8d8d8" strokeWidth="10" />
    {["#ff7aa8", "#7ac8ff", "#ffd45a", "#9be08a", "#c48aff"].map((c, i) => <g key={i}>{rc(420 + i * 58, 410, 42, 430 - (i % 2) * 90, c, 8)}</g>)}
    {rc(850, 300, 175, 900, "#dff1fb", 30)}<polygon points="880,340 920,340 870,700 840,700" fill="#fff" opacity="0.7" />
    {rc(60, 460, 200, 110, "#fff", 16)}{tx(160, 530, 52, "SALE", "#ff5a7a")}
  </>,
  front: <>
    {rc(440, 1300, 200, 70, "#d9d9e2", 22)}{ci(540, 1335, 26, "#fff", 5)}
    <line x1="540" y1="1335" x2="552" y2="1322" stroke="#e84a4a" strokeWidth="6" />
  </>,
});

const glow: Fn = (f) => ({
  back: <>
    <G id="glw" a="#1c2a52" b="#0b1230" />
    <defs><radialGradient id="glr" cx="0.5" cy="0.82" r="0.62"><stop offset="0" stopColor="#6ae0ff" stopOpacity="0.7" /><stop offset="1" stopColor="#6ae0ff" stopOpacity="0" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#glr)" opacity={0.75 + 0.25 * Math.sin(f * 0.5)} />
    {[0, 1, 2, 3].map((i) => {
      const y = 1700 - loop(f, 4, i * 330, 1300);
      return <g key={i} opacity={Math.min(1, y / 300)}>{el(150 + i * 270, y, 70, 40, "#e8f8ff", 6)}{tx(150 + i * 270, y + 14, 38, "meo", "#2a6a9a", "#e8f8ff")}</g>;
    })}
  </>,
});

const scaleburst: Fn = (f) => ({
  back: <>
    <g transform={`translate(${-250 + loop(f, 34, 0, 1500)} ${300 + Math.sin(f * 0.3) * 40}) rotate(${f * 9})`}>
      {rc(-120, -70, 240, 140, "#e8e8f0", 22)}{ci(0, 0, 44, "#fff", 6)}<line x1="0" y1="0" x2="22" y2="-24" stroke="#e84a4a" strokeWidth="7" />
    </g>
    {[0, 1].map((k) => <g key={k} opacity="0.85">{ci(k ? 760 : 320, 500 - (f % 14) * 10, 26 + (f % 14) * 2, "#fff", 0)}</g>)}
  </>,
});

const mirror: Fn = (f) => ({
  back: <>
    <G id="mir" a="#d7f5d7" b="#8cc8a0" />
    <ellipse cx="540" cy="880" rx="410" ry="570" fill="#e6f6ff" stroke="#d9a93a" strokeWidth="26" />
    <ellipse cx="540" cy="880" rx="372" ry="532" fill="none" stroke="#fff" strokeWidth="6" opacity="0.7" />
    <polygon points={`${230 + (f % 30) * 4},420 ${290 + (f % 30) * 4},420 ${180 + (f % 30) * 4},900 ${120 + (f % 30) * 4},900`} fill="#fff" opacity="0.55" />
    {rc(0, 1620, 1080, 300, "#74b48c", 0)}
  </>,
});

const teashop: Fn = (f) => ({
  back: <>
    <G id="tea" a="#ffd9e8" b="#ffb3d0" />
    {rc(60, 70, 960, 300, "#3d2b2b", 26)}{tx(540, 170, 66, "TIỆM TRÀ SỮA", "#ffe08a")}
    {tx(300, 260, 44, "Trân châu 45k", "#fff", "#1b1010")}{tx(760, 260, 44, "Matcha 50k", "#fff", "#1b1010")}{tx(540, 330, 38, "Size L: Chồng trả", "#ff9fb0", "#1b1010")}
    <polygon points="790,610 1010,610 975,1050 825,1050" fill="#f2d3a8" stroke={LINE} strokeWidth="8" />
    {rc(775, 575, 250, 46, "#fff", 14)}{rc(880, 400, 22, 190, "#ff5a7a", 6)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ci(845 + (i % 4) * 38, 980 - Math.floor(i / 4) * 40, 17, "#3a2418", 0))}
    {Array.from({ length: 18 }).map((_, i) => <g key={i}>{rc((i % 9) * 120, 1450 + Math.floor(i / 9) * 130, 120, 130, (i + Math.floor(i / 9)) % 2 ? "#fff" : "#ff9fc0", 0, 4)}</g>)}
    {ci(930, 800 + Math.sin(f * 0.2) * 12, 14, "#fff", 0)}
  </>,
});

// ---------------------------------------------------------------- TAP 2: phong ngu ban dem -> rang sang
const bedroom: Fn = (f) => ({
  back: <>
    <G id="bed" a="#3b3f86" b="#2a2d63" />
    {rc(700, 200, 300, 360, "#14173d", 20)}{ci(850, 330, 62, "#fff7c0", 0)}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)}>{ci(740 + i * 55, 250 + (i % 3) * 70, 6, "#fff", 0)}</g>)}
    {rc(30, 700, 1020, 320, "#7a5a8e", 44)}{rc(60, 930, 260, 110, "#e8e0f5", 50)}
    <rect y="1500" width="1080" height="420" fill="#4a4f9a" />
    {rc(60, 300, 170, 330, "#ffd27a", 30, 8)}{ci(145, 470, 16, "#fff7c0", 0)}
  </>,
  front: <>
    {rc(30, 1200, 1020, 340, "#6c8fd8", 64)}
    {[0, 1, 2, 3].map((i) => <line key={i} x1={150 + i * 250} y1="1220" x2={150 + i * 250} y2="1520" stroke="#4a6cb8" strokeWidth="10" />)}
    {[0, 1, 2].map((i) => <g key={i} opacity={Math.min(1, loop(f, 1.4, i * 40, 120) / 30) * (1 - loop(f, 1.4, i * 40, 120) / 120)}>{tx(880 + i * 40, 1000 - loop(f, 1.4, i * 40, 120) * 2, 70 - i * 10, "Z", "#fff", "#2a2d63")}</g>)}
  </>,
});

const lamp: Fn = (f) => {
  const a1 = f * 6, a2 = f * 0.5;
  return {
    back: <>
      <G id="lmp" a="#463a73" b="#2a2150" />
      <defs><radialGradient id="lmr" cx="0.82" cy="0.22" r="0.55"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs>
      <rect width="1080" height="1920" fill="url(#lmr)" />
      {rc(868, 520, 26, 420, "#7a5a3a", 6)}<polygon points="800,320 960,320 1020,530 740,530" fill="#ffcf70" stroke={LINE} strokeWidth="8" />{el(880, 950, 100, 30, "#7a5a3a")}
      {ci(160, 620, 125, "#fff")}
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={160 + 104 * Math.sin((i * Math.PI) / 6)} y1={620 - 104 * Math.cos((i * Math.PI) / 6)} x2={160 + 118 * Math.sin((i * Math.PI) / 6)} y2={620 - 118 * Math.cos((i * Math.PI) / 6)} stroke={LINE} strokeWidth="6" />)}
      <line x1="160" y1="620" x2={160 + 85 * Math.sin((a1 * Math.PI) / 180)} y2={620 - 85 * Math.cos((a1 * Math.PI) / 180)} stroke="#e84a4a" strokeWidth="7" />
      <line x1="160" y1="620" x2={160 + 55 * Math.sin((a2 * Math.PI) / 180)} y2={620 - 55 * Math.cos((a2 * Math.PI) / 180)} stroke={LINE} strokeWidth="10" />
      {rc(40, 1450, 1000, 470, "#5a4a88", 0)}
    </>,
  };
};

const blanket: Fn = (f) => ({
  back: <>
    <G id="blk" a="#0d0d26" b="#05050f" />
    <defs><radialGradient id="blr" cx="0.5" cy="0.9" r="0.7"><stop offset="0" stopColor="#8ad8ff" stopOpacity="0.6" /><stop offset="1" stopColor="#8ad8ff" stopOpacity="0" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#blr)" />
    {rc(730, 400, 290, 130, "#05050f", 18, 6)}{tx(875, 500, 100, "3:00", "#7dffb0", "#064")}
    {[0, 1, 2, 3, 4].map((i) => { const y = 1800 - loop(f, 5, i * 300, 1500); return <g key={i} opacity={Math.min(1, y / 400)}>{heart(110 + i * 215 + Math.sin(f * 0.1 + i) * 30, y, 34 + (i % 2) * 14, "#ff78a0")}</g>; })}
    <ellipse cx="540" cy="1850" rx="760" ry="330" fill="#2c3f8c" stroke="#16255e" strokeWidth="8" />
  </>,
});

const alarm: Fn = (f) => {
  const dx = Math.sin(f * 2.2) * 10;
  return {
    back: <>
      <G id="alm" a="#2b2f6b" b="#1a1c44" />
      {[0, 1, 2].map((i) => { const p = ((f / 30) * 1.4 + i / 3) % 1; return <circle key={i} cx="540" cy="860" r={430 + p * 200} fill="none" stroke="#ffe36a" strokeWidth="14" opacity={1 - p} />; })}
      <g transform={`translate(${dx} 0)`}>
        <g transform="rotate(-25 280 440)">{ci(280, 430, 110, "#e5c030")}</g><g transform="rotate(25 800 440)">{ci(800, 430, 110, "#e5c030")}</g>
        {ci(540, 880, 410, "#ff5a50")}{ci(540, 880, 335, "#fff4d8")}
        {[[540, 600, "12"], [820, 900, "3"], [540, 1200, "6"], [260, 900, "9"]].map(([x, y, t], i) => <g key={i}>{tx(x as number, (y as number) + 22, 70, t as string, LINE, "#fff4d8")}</g>)}
        <line x1="540" y1="880" x2="540" y2="700" stroke={LINE} strokeWidth="18" strokeLinecap="round" /><line x1="540" y1="880" x2="680" y2="880" stroke="#e84a4a" strokeWidth="14" strokeLinecap="round" />
        {rc(250, 1240, 60, 130, "#e5c030", 14)}{rc(770, 1240, 60, 130, "#e5c030", 14)}
      </g>
    </>,
  };
};

const tent: Fn = (f) => {
  const sunY = 340 - Math.min(f * 1.4, 190);
  return {
    back: <>
      <G id="tnt" a="#d9c7f2" b="#b7a4e0" />
      <defs><clipPath id="tw"><rect x="180" y="40" width="720" height="340" rx="30" /></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd1a0" /><stop offset="1" stopColor="#ff9a6a" /></linearGradient></defs>
      <rect x="180" y="40" width="720" height="340" rx="30" fill="url(#sky)" />
      <g clipPath="url(#tw)">{ci(540, sunY, 90, "#fff3a0", 0)}{[0, 1, 2, 3, 4, 5].map((i) => rc(190 + i * 125, 300 - (i % 3) * 40, 100, 120, "#7a5a8e", 0, 0))}</g>
      <rect x="180" y="40" width="720" height="340" rx="30" fill="none" stroke={LINE} strokeWidth="10" />
      {el(540, 1340, 600, 420, "#a58ad8")}{el(540, 1340, 440, 290, "#e6dbff", 0)}
    </>,
  };
};

// ---------------------------------------------------------------- TAP 3: phong khach bua bon + tuong trong
const livingwall: Fn = (f) => ({
  back: <>
    <G id="lvw" a="#fff0b8" b="#f5dc8c" />
    <rect x="380" y="220" width="320" height="250" fill="none" stroke="#c9a85a" strokeWidth="8" strokeDasharray="22 16" />{tx(540, 365, 46, "chỗ treo", "#c9a85a", "#fff0b8")}
    {rc(40, 520, 320, 230, "#222", 18)}{rc(60, 540, 280, 190, `hsl(${(f * 9) % 360} 80% 60%)`, 8, 0)}{rc(130, 750, 140, 36, "#6e4a30", 6)}
    <rect y="1250" width="1080" height="670" fill="#c8a070" /><line x1="0" y1="1250" x2="1080" y2="1250" stroke={LINE} strokeWidth="8" />
    <g transform="rotate(-10 820 1230)">{rc(760, 980, 200, 250, "#ff8a6a", 8)}{rc(780, 1000, 160, 210, "#fff", 4, 4)}</g>
    <g transform="rotate(6 940 1230)">{rc(900, 1060, 150, 170, "#6ac8e8", 8)}{rc(918, 1078, 114, 134, "#fff", 4, 4)}</g>
  </>,
  front: <>{rc(430, 1330, 230, 120, "#d8402a", 16)}{rc(500, 1300, 90, 34, "none", 12, 8)}{[0, 1, 2, 3].map((i) => <g key={i}>{rc(160 + i * 40, 1400 + (i % 2) * 20, 12, 36, "#9aa0ac", 2, 3)}</g>)}</>,
});

const SPR = ["..X.....X..", "...X...X...", "..XXXXXXX..", ".XX.XXX.XX.", "XXXXXXXXXXX", "X.XXXXXXX.X", "X.X.....X.X", "...XX.XX..."];
const gamescreen: Fn = (f) => {
  const sway = Math.sin(f * 0.15) * 40;
  return {
    back: <>
      <G id="gms" a="#12082b" b="#251050" />
      {Array.from({ length: 8 * 14 }).map((_, i) => {
        const r = Math.floor(i / 14), c = i % 14;
        const lit = random(`px${r}-${c}-${Math.floor(f / 5)}`) > 0.86;
        return lit ? <rect key={i} x={c * 80 + 10} y={1450 + r * 60} width="56" height="40" fill={["#6aff9a", "#ff6a9a", "#6ac8ff", "#ffe36a"][(r + c) % 4]} opacity="0.85" /> : null;
      })}
      <g transform={`translate(${290 + sway} 330)`}>
        {SPR.map((row, y) => row.split("").map((ch, x) => ch === "X" ? <rect key={`${x}${y}`} x={x * 40} y={y * 34} width="40" height="34" fill="#6aff9a" /> : null))}
      </g>
      <g transform={`translate(${90 - sway} 1250)`}>{SPR.slice(0, 4).map((row, y) => row.split("").map((ch, x) => ch === "X" ? <rect key={`${x}${y}`} x={x * 20} y={y * 17} width="20" height="17" fill="#ff6a9a" /> : null))}</g>
    </>,
  };
};

const hammerburst: Fn = (f) => {
  const ang = -55 + 95 * Math.abs(Math.sin(f * 0.17));
  return {
    back: <>
      {rc(500, 1240, 80, 26, "#9aa0ac", 4, 5)}
      <g transform={`translate(930 80) rotate(${ang})`}>{rc(-20, 0, 40, 880, "#a8703a", 8)}{rc(-130, 860, 260, 150, "#8a8f9c", 18)}</g>
      {tx(180, 420 + Math.sin(f * 0.5) * 12, 110, "BỐP!", "#ffe36a", "#6e1414", -12)}
    </>,
  };
};

const ladder: Fn = (f) => ({
  back: <>
    <G id="ldr" a="#d4ecd4" b="#a8d0b0" />
    <g transform="rotate(-8 540 190)">{rc(400, 100, 280, 180, "#f6c85a", 10)}{rc(424, 124, 232, 132, "#fff", 4, 4)}{heart(540, 190, 40)}</g>
    {rc(200, 320, 38, 1700, "#c88a50", 8)}{rc(842, 320, 38, 1700, "#c88a50", 8)}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <g key={i}>{rc(200, 400 + i * 150, 680, 28, "#d9a066", 6)}</g>)}
    {[0, 1, 2, 3, 4].map((i) => { const p = ((f / 30) * 1.3 + i * 0.2) % 1; return <g key={i} opacity={1 - p}>{rc(540 + (i - 2) * 130 + p * (i - 2) * 160, 700 + p * 600 - Math.sin(p * Math.PI) * 180, 14, 40, "#8a8f9c", 3, 4)}</g>; })}
  </>,
});

const fullwall: Fn = (f) => ({
  back: <>
    <G id="fwl" a="#ffe2b0" b="#ffcb8a" />
    {Array.from({ length: 10 }).map((_, i) => {
      const c = i % 5, r = Math.floor(i / 5);
      return <g key={i} transform={`rotate(${((i * 7) % 9) - 4} ${125 + c * 200} ${115 + r * 190})`}>{rc(40 + c * 200, 40 + r * 190, 170, 150, ["#ff8a6a", "#6ac8e8", "#9be08a", "#c48aff", "#ffd45a"][(i * 3) % 5], 8)}{rc(58 + c * 200, 58 + r * 190, 134, 114, "#fff", 4, 4)}{heart(125 + c * 200, 115 + r * 190, 26 + (i % 3) * 4, ["#ff78a0", "#7ac8ff", "#ffb347"][i % 3])}</g>;
    })}
    <rect y="1500" width="1080" height="420" fill="#b08560" />
    <g transform="rotate(-20 200 1620)">{rc(80, 1600, 260, 40, "#a8703a", 8)}{rc(60, 1570, 90, 100, "#8a8f9c", 10)}</g>
    <g transform="rotate(15 480 1650)">{rc(400, 1630, 240, 30, "#d8d8e0", 6)}</g>
    {ci(260, 1760, 42, "none", 14)}{rc(250, 1790, 150, 26, "#c0c4d0", 8)}
    {[0, 1, 2].map((i) => <g key={i} opacity="0.9">{ci(120 + i * 360, 470 + Math.sin(f * 0.2 + i) * 6, 0, "#fff", 0)}</g>)}
  </>,
});

// ---------------------------------------------------------------- TAP 4: nha hang lang man
const dinner: Fn = (f) => ({
  back: <>
    <G id="din" a="#6e1f2e" b="#3f101a" />
    {rc(0, 0, 170, 1250, "#8a2a3c", 0)}{rc(910, 0, 170, 1250, "#8a2a3c", 0)}
    {[0, 1, 2].map((i) => <line key={i} x1={40 + i * 50} y1="0" x2={40 + i * 50} y2="1250" stroke="#5a1624" strokeWidth="8" />)}{[0, 1, 2].map((i) => <line key={i} x1={950 + i * 50} y1="0" x2={950 + i * 50} y2="1250" stroke="#5a1624" strokeWidth="8" />)}
    {[[300, 300], [440, 220], [650, 240], [790, 330]].map(([x, y], i) => <g key={i}>
      <line x1={x} y1={y + 100} x2={540 + (x - 540) * 0.3} y2={y + 360} stroke="#e8d8c0" strokeWidth="5" />
      {el(x, y + Math.sin(f * 0.06 + i) * 14, 82, 100, i % 2 ? "#ff5a6a" : "#ffd45a")}{tx(x, y + 28 + Math.sin(f * 0.06 + i) * 14, 80, i % 2 ? "1" : "♥", "#fff", "#6e1f2e")}
    </g>)}
    <rect y="1250" width="1080" height="670" fill="#3a1520" />
  </>,
  front: <>
    {rc(0, 1230, 1080, 320, "#fdf1e6", 0)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 190} 1480 q95 80 190 0`} fill="#fdf1e6" stroke={LINE} strokeWidth="6" />)}
    {rc(525, 1120, 30, 120, "#fff", 6)}<ellipse cx="540" cy={1100 + Math.sin(f * 0.8) * 3} rx="16" ry={34 + Math.sin(f * 1.3) * 5} fill="#ffb347" stroke="#ff7a00" strokeWidth="4" />
    {rc(880, 1180, 90, 70, "#9ad8ff", 14)}{[0, 1, 2].map((i) => ci(900 + i * 24, 1150 - (i % 2) * 14, 24, "#e8324a", 5))}
  </>,
});

const calendar: Fn = (f) => ({
  back: <>
    <G id="cal" a="#fff0c8" b="#f0d48a" />
    <g transform="translate(302 1280) scale(1.4) translate(-50 -380)">
    {rc(50, 380, 340, 440, "#fff", 18)}{rc(50, 380, 340, 90, "#e84a4a", 18)}{tx(220, 448, 54, "THỨ BA", "#fff", "#7a1a1a")}
    {Array.from({ length: 28 }).map((_, i) => <g key={i}>{tx(88 + (i % 7) * 45, 520 + Math.floor(i / 7) * 70, 28, `${i + 1}`, "#6b3a2a", "#fff")}</g>)}
    <g transform={`rotate(${Math.sin(f * 0.3) * 6} 50 380)`}>{rc(50, 380, 340, 40, "#e84a4a", 8, 0)}</g></g>
    {ci(900, 400, 125, "#fff")}<line x1="900" y1="400" x2={900 + 90 * Math.sin(f * 0.15)} y2={400 - 90 * Math.cos(f * 0.15)} stroke="#e84a4a" strokeWidth="8" /><line x1="900" y1="400" x2="900" y2="340" stroke={LINE} strokeWidth="12" />
    {[0, 1, 2].map((i) => <g key={i} opacity={0.9}>{ci(820 + i * 60, 600 + loop(f, 1.2, i * 40, 100), 10, "#8fd6ff", 0)}</g>)}
  </>,
});

const heartburst: Fn = (f) => {
  const d = Math.min(f * 1.6, 40);
  const spots: [number, number, number][] = [[170, 520, 4.2], [900, 560, 3.6], [140, 1260, 3.2], [930, 1200, 4]];
  return {
    back: <>
      {spots.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(f * 0.2 + i) * 8})`}>
        <g transform={`translate(${-d} 0) rotate(${-d * 0.5}) scale(${s})`}><path d="M0 30 C-45 -5 -30 -40 0 -18 L-8 2 L4 14Z" fill="#e8324a" stroke={LINE} strokeWidth="2.4" /></g>
        <g transform={`translate(${d} 0) rotate(${d * 0.5}) scale(${s})`}><path d="M0 30 L4 14 L-8 2 L0 -18 C30 -40 45 -5 0 30Z" fill="#e8324a" stroke={LINE} strokeWidth="2.4" /></g>
      </g>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${120 + i * 160} ${loop(f, 6, i * 200, 1920)}) rotate(${f * 5 + i * 40})`}><polygon points="0,-18 14,10 -12,12" fill="#e8324a" /></g>)}
    </>,
  };
};

const pockets: Fn = (f) => ({
  back: <>
    <G id="pkt" a="#1d5a63" b="#0f3a44" />
    {Array.from({ length: 8 }).map((_, i) => {
      const y = 1950 - loop(f, 9, i * 230, 1900);
      const x = 120 + ((i * 137) % 840) + Math.sin(f * 0.12 + i) * 40;
      const rot = f * 7 + i * 50;
      const k = i % 4;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
        {k === 0 && <>{rc(-36, -50, 72, 100, "#fff", 4, 5)}{[0, 1, 2].map((l) => <line key={l} x1="-22" y1={-28 + l * 20} x2="22" y2={-28 + l * 20} stroke="#9aa" strokeWidth="4" />)}</>}
        {k === 1 && <>{ci(0, 0, 28, "#ff6aa8", 5)}<polygon points="-28,0 -58,-20 -58,20" fill="#ffb3d1" /><polygon points="28,0 58,-20 58,20" fill="#ffb3d1" /></>}
        {k === 2 && <><line x1="0" y1="50" x2="0" y2="0" stroke="#4a7a3a" strokeWidth="8" />{[0, 1, 2, 3, 4].map((p) => ci(26 * Math.cos((p * 2 * Math.PI) / 5), -26 + 26 * Math.sin((p * 2 * Math.PI) / 5), 16, "#7a5a3a", 3))}{ci(0, -26, 12, "#4a3a22", 0)}</>}
        {k === 3 && <>{ci(0, 0, 34, "#ffd45a", 5)}{tx(0, 14, 40, "$", "#a07a10", "#ffd45a")}</>}
      </g>;
    })}
  </>,
});

const cake: Fn = (f) => ({
  back: <>
    <G id="cke" a="#2a1b4d" b="#150f2c" />
    {Array.from({ length: 22 }).map((_, i) => <g key={i} opacity={0.35 + 0.5 * Math.abs(Math.sin(f * 0.07 + i))}>{ci(60 + random(`bx${i}`) * 960, 80 + random(`by${i}`) * 620, 14 + random(`br${i}`) * 26, ["#ffd27a", "#ff9aa8", "#9ad8ff", "#e8b0ff"][i % 4], 0)}</g>)}
    {rc(600, 1120, 380, 300, "#1a1030", 0, 0)}
  </>,
  front: <>
    {rc(0, 1520, 1080, 400, "#f6e9ef", 0)}
    {rc(50, 1430, 250, 110, "#ffd1e0", 22)}{rc(85, 1350, 180, 88, "#fff", 16)}{rc(166, 1280, 18, 74, "#fff", 4, 5)}
    <path d={`M175 1270 q${14 * Math.sin(f * 0.2)} -40 ${-10 * Math.sin(f * 0.3)} -90 q${-18} -50 ${8 * Math.sin(f * 0.25)} -110`} fill="none" stroke="#cfcfdc" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
  </>,
});

// ---------------------------------------------------------------- TAP 5: bep -> tu lanh nua dem
const kitchen: Fn = (f) => ({
  back: <>
    <G id="ktc" a="#fff7e0" b="#ffeab5" />
    {rc(0, 380, 1080, 380, "#dff0f0", 0)}
    {Array.from({ length: 12 }).map((_, i) => <line key={`a${i}`} x1={i * 90} y1="380" x2={i * 90} y2="760" stroke="#b8d8d8" strokeWidth="5" />)}{Array.from({ length: 5 }).map((_, i) => <line key={`b${i}`} x1="0" y1={380 + i * 95} x2="1080" y2={380 + i * 95} stroke="#b8d8d8" strokeWidth="5" />)}
    {rc(0, 70, 1080, 260, "#8fc8a0", 0)}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{rc(12 + i * 176, 90, 164, 220, "#a8d8b4", 10, 6)}{ci(150 + i * 176, 200, 8, LINE, 0)}</g>)}
    {rc(30, 330, 200, 920, "#f2f2f6", 26)}<line x1="30" y1="700" x2="230" y2="700" stroke={LINE} strokeWidth="8" />
    <g transform="rotate(-4 130 560)">{rc(60, 450, 140, 180, "#fffbe8", 4, 5)}{tx(130, 520, 34, "ĂN", "#e84a4a", "#fffbe8")}{tx(130, 565, 34, "KIÊNG", "#e84a4a", "#fffbe8")}</g>
    <rect y="1250" width="1080" height="670" fill="#e8c9a0" /><line x1="0" y1="1250" x2="1080" y2="1250" stroke={LINE} strokeWidth="8" />
    <defs><linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6a0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6a0" stopOpacity="0" /></linearGradient></defs>
    <polygon points="760,0 1080,0 1080,700 560,700" fill="url(#sun)" opacity={0.7 + 0.2 * Math.sin(f * 0.1)} />
  </>,
  front: <>
    {rc(0, 1260, 1080, 280, "#c78d5a", 0)}
    {[0, 1, 2, 3].map((i) => ci(800 + (i % 2) * 70, 1235 - Math.floor(i / 2) * 40, 52, ["#7ac860", "#8fd870", "#6ab850", "#9fe080"][i], 6))}
    {rc(150, 1285, 230, 52, "#ffd45a", 10)}{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={175 + i * 34} y1="1285" x2={175 + i * 34} y2="1310" stroke={LINE} strokeWidth="5" />)}
  </>,
});

const stove: Fn = (f) => ({
  back: <>
    <G id="stv" a="#ffd9a0" b="#ffb870" />
    <polygon points="250,40 830,40 930,280 150,280" fill="#c0c4d0" stroke={LINE} strokeWidth="8" />{rc(480, 280, 120, 80, "#9aa0ac", 6)}
    {rc(40, 520, 230, 36, "#a8703a", 6)}{[0, 1, 2].map((i) => <g key={i}>{rc(60 + i * 72, 440, 58, 80, ["#e84a4a", "#ffd45a", "#6ac860"][i], 10, 6)}</g>)}
    {rc(0, 1500, 1080, 420, "#2f2f3a", 0)}{el(540, 1620, 330, 72, "#222")}{el(540, 1600, 300, 60, "#3a3a46")}{rc(800, 1585, 280, 40, "#222", 14)}
    {Array.from({ length: 7 }).map((_, i) => { const p = loop(f, 5, i * 110, 800); return <g key={i} opacity={(1 - p / 800) * 0.85}>{ci(430 + i * 36 + Math.sin(f * 0.12 + i) * 30, 1540 - p, 36 + p * 0.1, "#fff", 0)}</g>; })}
    {[0, 1, 2, 3].map((i) => <g key={i} opacity={f % 6 < 3 ? 1 : 0.2}>{ci(420 + i * 80, 1560 + (i % 2) * 30, 5, "#ffd45a", 0)}</g>)}
  </>,
});

const fridgenight: Fn = (f) => ({
  back: <>
    <G id="frg" a="#10182c" b="#070b17" />
    <polygon points="0,150 900,-60 900,1980 0,1760" fill="#bfeaff" opacity={0.2 + 0.03 * Math.sin(f * 0.4)} />
    {rc(-20, 200, 360, 1560, "#e8f4ff", 0)}
    {[0, 1, 2, 3].map((i) => <line key={i} x1="-20" y1={520 + i * 300} x2="340" y2={520 + i * 300} stroke="#9ab8d0" strokeWidth="10" />)}
    <polygon points="40,780 190,780 120,560" fill="#ffd45a" stroke={LINE} strokeWidth="6" />{ci(100, 640, 14, "#e84a4a", 0)}{ci(140, 700, 14, "#e84a4a", 0)}
    {rc(210, 440, 90, 120, "#ffb3d1", 18)}{rc(220, 400, 70, 40, "#fff", 8)}
    {rc(40, 1060, 140, 190, "#e84a4a", 12)}{tx(110, 1180, 36, "FRY", "#ffd45a", "#6e1414")}
    {rc(210, 1160, 110, 90, "#ffd45a", 16)}
    {rc(30, 1400, 280, 280, "#cfeaff", 0, 6)}
    {Array.from({ length: 6 }).map((_, i) => <g key={i} opacity={0.8}>{ci(700 + random(`cm${i}`) * 300, loop(f, 4 + (i % 3), i * 260, 1920), 7, "#f2d3a8", 0)}</g>)}
  </>,
});

const redcalendar: Fn = (f) => ({
  back: <>
    <G id="rcl" a="#fff0f0" b="#ffd0d0" />
    {rc(70, 110, 940, 960, "#fff", 26)}{rc(70, 110, 940, 120, "#e84a4a", 26)}{tx(540, 205, 70, "NGÀY CUỐI", "#fff", "#7a1a1a")}
    {Array.from({ length: 28 }).map((_, i) => <g key={i}>{tx(145 + (i % 7) * 132, 330 + Math.floor(i / 7) * 190, 56, `${i + 1}`, "#6b3a2a", "#fff")}</g>)}
    {[7, 8, 9, 10, 11, 12, 13].map((cell, k) => {
      const p = Math.max(0, Math.min(1, (f - k * 6) / 8));
      return p > 0 ? <ellipse key={k} cx={145 + (cell % 7) * 132} cy={310 + Math.floor(cell / 7) * 190} rx={60 * p} ry={58 * p} fill="none" stroke="#e8222a" strokeWidth="11" /> : null;
    })}
  </>,
});

const bill: Fn = (f) => {
  const h = Math.min(1750, f * 55);
  return {
    back: <>
      <G id="bil" a="#ffe9c8" b="#ffd7a0" />
      {Array.from({ length: 12 }).map((_, k) => <g key={k}>{el(540, 1440 - k * 38, 150, 22, "#fff")}</g>)}
      {rc(0, 1440, 1080, 480, "#b27a4a", 0)}{rc(0, 1430, 1080, 60, "#c98f58", 0)}
      {rc(860, -10, 150, h, "#fffef6", 0)}
      {Array.from({ length: Math.floor(h / 70) }).map((_, i) => <g key={i}><line x1="885" y1={40 + i * 70} x2="985" y2={40 + i * 70} stroke="#9aa" strokeWidth="5" /><line x1="885" y1={62 + i * 70} x2="950" y2={62 + i * 70} stroke="#9aa" strokeWidth="5" /></g>)}
    </>,
  };
};

// ---------------------------------------------------------------- TAP 6: phong khach toi, tran bong da
const tvroom: Fn = (f) => {
  const bx = 540 + Math.sin(f * 0.15) * 200, by = 420 + Math.cos(f * 0.2) * 80;
  return {
    back: <>
      <G id="tvr" a="#2a1a4a" b="#1a1030" />
      <rect width="1080" height="1920" fill="#7dffa0" opacity={0.05 + 0.03 * Math.sin(f * 0.4)} />
      {rc(240, 230, 600, 380, "#111", 26)}{rc(264, 254, 552, 332, "#3fa860", 10, 0)}
      <line x1="540" y1="254" x2="540" y2="586" stroke="#fff" strokeWidth="5" />{ci(540, 420, 54, "none", 0)}<circle cx="540" cy="420" r="54" fill="none" stroke="#fff" strokeWidth="5" />
      {[0, 1, 2, 3].map((i) => ci(360 + i * 110 + Math.sin(f * 0.2 + i) * 14, 330 + (i % 2) * 150, 11, i % 2 ? "#ff6a6a" : "#6ac8ff", 0))}
      {ci(bx, by, 14, "#fff", 3)}{rc(280, 258, 124, 44, "#000", 6, 0)}{tx(342, 292, 34, "2 - 1", "#ffe36a", "#000")}
      {rc(470, 610, 140, 36, "#6e4a30", 6)}
      {rc(40, 820, 1000, 430, "#e8789c", 72)}
      <rect y="1520" width="1080" height="400" fill="#3a2a5a" />
    </>,
    front: <>{rc(40, 1230, 1000, 290, "#f08aae", 62)}{heart(160, 1190, 64, "#fff2f6")}{heart(930, 1190, 54, "#ffd0e0", 12)}</>,
  };
};

const pitch: Fn = (f) => ({
  back: <>
    {Array.from({ length: 12 }).map((_, i) => <g key={i}>{rc(0, i * 160, 1080, 160, i % 2 ? "#4cb85c" : "#43a853", 0, 0)}</g>)}
    <circle cx="540" cy="960" r="340" fill="none" stroke="#fff" strokeWidth="10" /><line x1="0" y1="960" x2="1080" y2="960" stroke="#fff" strokeWidth="10" />
    {rc(40, 40, 310, 120, "#1b1b2a", 18)}{tx(195, 125, 74, "2 - 1", "#ffe36a", "#000")}
    <g transform={`translate(${200 + loop(f, 14, 0, 700)} ${1640 - Math.abs(Math.sin(f * 0.25)) * 240})`}>{ci(0, 0, 52, "#fff")}<polygon points="0,-20 19,-6 12,16 -12,16 -19,-6" fill="#222" /></g>
  </>,
});

const storm: Fn = (f) => ({
  back: <>
    {[[160, 160, 220, 110], [420, 110, 260, 120], [720, 170, 240, 110], [950, 110, 180, 90]].map(([x, y, rx, ry], i) => <g key={i}>{el(x, y + Math.sin(f * 0.3 + i) * 8, rx, ry, "#5a4a78", 0)}</g>)}
    {f % 12 < 6 && <polygon points="320,230 440,230 380,420 470,420 300,720 350,470 270,470" fill="#ffe36a" stroke="#fff" strokeWidth="6" />}
    {f % 12 >= 6 && <polygon points="760,230 880,230 820,420 910,420 740,720 790,470 710,470" fill="#ffe36a" stroke="#fff" strokeWidth="6" />}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={80 + i * 140} y1={loop(f, 28, i * 160, 1000) + 250} x2={60 + i * 140} y2={loop(f, 28, i * 160, 1000) + 310} stroke="#9ad8ff" strokeWidth="7" />)}
  </>,
});

const wedding: Fn = (f) => ({
  back: <>
    <G id="wed" a="#d9f2e6" b="#b8e0cc" />
    {[[50, 130, 210, 270, -5], [300, 80, 190, 240, 4], [590, 100, 210, 260, -3], [830, 150, 190, 250, 5], [60, 1000, 170, 220, 6], [850, 1020, 190, 240, -6]].map(([x, y, w, h, r], i) => (
      <g key={i} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>{rc(x, y, w, h, "#d9a93a", 10)}{rc(x + 16, y + 16, w - 32, h - 32, "#ffe0ea", 4, 4)}{heart(x + w / 2, y + h / 2, 38 + (i % 3) * 8, "#ff78a0")}{ci(x + w / 2, y + h * 0.28, 14, "#f6d8c0", 3)}</g>
    ))}
    <path d="M60 80 Q540 260 1020 80" fill="none" stroke="#ff9ab8" strokeWidth="12" />{[0, 1, 2, 3, 4].map((i) => heart(150 + i * 195, 130 + Math.sin(i * 0.9) * 40 + 62, 26, "#ff78a0"))}
    {rc(0, 1560, 1080, 360, "#c99a6e", 0)}{rc(60, 1380, 150, 190, "#e8f4ff", 24)}{[0, 1, 2].map((i) => ci(95 + i * 38, 1360 - (i % 2) * 22, 34, "#e8324a", 6))}
    {ci(900, 1640, 38, "none", 12)}<circle cx="900" cy="1640" r="38" fill="none" stroke="#ffd45a" strokeWidth="14" />{ci(900, 1590 + Math.sin(f * 0.2) * 4, 14, "#9ad8ff", 4)}
  </>,
});

const tally: Fn = (f) => {
  const n = Math.min(20, Math.floor(f / 2.5));
  return {
    back: <>
      <G id="tly" a="#ffd6e6" b="#ffb0cc" />
      {rc(50, 30, 980, 370, "#2e5a4a", 24, 14)}{tx(540, 100, 44, "ANH CÓ YÊU EM KHÔNG?", "#fff", "#1a3a2e")}
      {Array.from({ length: n }).map((_, g) => {
        const c = g % 10, r = Math.floor(g / 10);
        const x = 100 + c * 92, y = 150 + r * 110;
        return <g key={g} stroke="#fff" strokeWidth="6" strokeLinecap="round">{[0, 1, 2, 3].map((k) => <line key={k} x1={x + k * 14} y1={y} x2={x + k * 14} y2={y + 76} />)}<line x1={x - 8} y1={y + 62} x2={x + 56} y2={y + 14} /></g>;
      })}
      {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.9}>{heart(100 + i * 220 + Math.sin(f * 0.1 + i) * 14, 1760 - Math.abs(Math.sin(f * 0.08 + i)) * 40, 50, ["#ff78a0", "#ff9ac0", "#e8508a"][i % 3], (i - 2) * 10)}</g>)}
    </>,
  };
};

export const SETS: Record<string, Fn> = {
  fitting, glow, scaleburst, mirror, teashop,
  bedroom, lamp, blanket, alarm, tent,
  livingwall, gamescreen, hammerburst, ladder, fullwall,
  dinner, calendar, heartburst, pockets, cake,
  kitchen, stove, fridgenight, redcalendar, bill,
  tvroom, pitch, storm, wedding, tally,
};
