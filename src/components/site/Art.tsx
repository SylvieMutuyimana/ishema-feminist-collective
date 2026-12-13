// Hand-built graphic compositions that replace photography. Each variant riffs on the
// logo: held figures, protective rings, layered arches.
const C = {
  navy: "var(--navy)", purple: "var(--purple)", blue: "var(--blue)", coral: "var(--coral)",
  orange: "var(--orange)", gold: "var(--gold)", pink: "var(--pink)", cream: "var(--cream)",
};

function Figure({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-70" r="34" fill={c} />
      <path d="M-46 60 C-46 -20 46 -20 46 60 Z" fill={c} />
    </g>
  );
}

const variants = [
  // 0 — three figures held by a ring
  (
    <>
      <rect width="400" height="500" fill={C.pink} />
      {[C.purple, C.blue, C.gold, C.orange].map((c, i) => (
        <path key={i} d={`M ${40 + i * 30} 520 A ${160 - i * 30} ${160 - i * 30} 0 0 1 ${360 - i * 30} 520`} fill="none" stroke={c} strokeWidth="22" strokeLinecap="round" />
      ))}
      <Figure x={130} y={360} s={0.85} c={C.coral} />
      <Figure x={270} y={360} s={0.85} c={C.coral} />
      <Figure x={200} y={350} c={C.blue} />
      <ellipse cx="200" cy="370" rx="150" ry="34" fill="none" stroke={C.navy} strokeWidth="12" />
    </>
  ),
  // 1 — portrait silhouette in navy with gold half-moon
  (
    <>
      <rect width="400" height="500" fill={C.navy} />
      <circle cx="270" cy="150" r="110" fill={C.gold} />
      <circle cx="300" cy="150" r="96" fill={C.navy} />
      <circle cx="170" cy="230" r="68" fill={C.coral} />
      <path d="M40 500 C40 330 300 330 300 500 Z" fill={C.purple} />
      <path d="M0 440 Q 200 400 400 450" stroke={C.cream} strokeWidth="2" fill="none" strokeDasharray="4 10" />
    </>
  ),
  // 2 — circle of many (community)
  (
    <>
      <rect width="400" height="500" fill={C.cream} />
      <circle cx="200" cy="250" r="150" fill="none" stroke={C.navy} strokeWidth="2" strokeDasharray="2 8" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const cs = [C.coral, C.purple, C.gold, C.blue, C.orange, C.pink, C.navy, C.coral];
        return <circle key={i} cx={200 + Math.cos(a) * 150} cy={250 + Math.sin(a) * 150} r={34} fill={cs[i]} />;
      })}
      <circle cx="200" cy="250" r="60" fill={C.gold} />
      <circle cx="200" cy="250" r="22" fill={C.navy} />
    </>
  ),
  // 3 — motion / joy: stacked waves
  (
    <>
      <rect width="400" height="500" fill={C.purple} />
      {[C.coral, C.orange, C.gold, C.pink].map((c, i) => (
        <path key={i} d={`M -20 ${120 + i * 90} Q 100 ${40 + i * 90} 200 ${120 + i * 90} T 420 ${120 + i * 90}`} fill="none" stroke={c} strokeWidth="38" strokeLinecap="round" />
      ))}
      <circle cx="320" cy="70" r="26" fill={C.cream} />
    </>
  ),
  // 4 — two generations: big + small figure under an arch
  (
    <>
      <rect width="400" height="500" fill={C.orange} />
      <path d="M 40 500 L 40 220 A 160 160 0 0 1 360 220 L 360 500" fill={C.cream} />
      <Figure x={160} y={400} s={1.1} c={C.navy} />
      <Figure x={265} y={420} s={0.7} c={C.coral} />
      <rect x="120" y="90" width="18" height="18" fill={C.blue} transform="rotate(45 129 99)" />
      <rect x="270" y="110" width="12" height="12" fill={C.gold} transform="rotate(45 276 116)" />
    </>
  ),
];

export function Art({ v = 0, className = "" }: { v?: number; className?: string }) {
  return (
    <svg data-art={v} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={`block ${className}`} aria-hidden="true">
      {variants[v % variants.length]}
    </svg>
  );
}
