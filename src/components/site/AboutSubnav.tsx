import { Link } from "@tanstack/react-router";

export function AboutSubnav({ current }: { current: "about" | "team" }) {
  const items = [["about", "/about", "Who we are"], ["team", "/about/team", "Our team"]] as const;
  return (
    <nav aria-label="About sections" className="mt-8 inline-flex gap-1 rounded-full border border-navy/15 bg-cream p-1">
      {items.map(([k, to, l]) => (
        <Link key={k} to={to} className={`rounded-full px-5 py-2 text-sm font-bold transition ${current === k ? "bg-navy text-cream" : "hover:bg-navy/10"}`}>{l}</Link>
      ))}
    </nav>
  );
}

