// Signature motif: layered rainbow arches + protective circle, drawn from the Ishema logo.
export function Arches({ className = "" }: { className?: string }) {
  const arcs = [
    { r: 230, c: "var(--purple)", w: 30 },
    { r: 190, c: "var(--blue)", w: 28 },
    { r: 152, c: "var(--gold)", w: 26 },
    { r: 116, c: "var(--orange)", w: 24 },
    { r: 82, c: "var(--coral)", w: 22 },
  ];
  return (
    <svg viewBox="0 0 500 300" className={className} aria-hidden="true">
      {arcs.map((a, i) => (
        <path
          key={i}
          d={`M ${250 - a.r} 290 A ${a.r} ${a.r} 0 0 1 ${250 + a.r} 290`}
          fill="none"
          stroke={a.c}
          strokeWidth={a.w}
          strokeLinecap="round"
          className="animate-draw"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </svg>
  );
}

export function Orbit({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id="orb" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="font-display" fontSize="13" fontWeight="700" letterSpacing="4" fill="currentColor">
        <textPath href="#orb">ISHEMA ✳ CARE ✳ SOLIDARITY ✳ JOY ✳ JUSTICE ✳ </textPath>
      </text>
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path fill="currentColor" d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" />
    </svg>
  );
}
