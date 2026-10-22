import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Marquee({ words, className = "" }: { words: string[]; className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden ${className}`} aria-label={words.join(", ")}>
      <div className="flex w-max animate-marquee gap-8 py-5" aria-hidden="true">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="font-display text-2xl font-bold uppercase md:text-3xl">
            {w} <span className="font-serif-i px-3 text-gold">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
