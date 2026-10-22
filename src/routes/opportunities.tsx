import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { opportunities } from "@/lib/content";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "Opportunities — Ishema Feminist Collective" },
      { name: "description", content: "Vacancies, calls for applications, partnerships, funding and community announcements." },
      { property: "og:title", content: "Opportunities — Ishema" },
      { property: "og:description", content: "Open doors from the collective." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Opps,
});

const types = ["All", "Vacancies", "Calls for Applications", "Partnerships", "Funding Opportunities", "Community Announcements"];

function Opps() {
  const [t, setT] = useState("All");
  const [sel, setSel] = useState<number | null>(null);
  const list = opportunities.filter((o) => t === "All" || o.type === t);
  const feat = opportunities[0]!;
  return (
    <>
      <PageHero tone="bg-purple text-cream" eyebrow="Board — Demonstration listings" title={<>Open doors. <span className="font-serif-i normal-case text-gold">Shared</span> futures.</>} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-coral p-10 text-cream md:p-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-cream/20" />
            <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-widest text-navy">Featured · Open</span>
            <h2 className="mt-6 text-3xl font-extrabold uppercase md:text-5xl">{feat.title}</h2>
            <p className="mt-3 opacity-90">{feat.type} · Deadline {feat.deadline}</p>
            <Link to="/contact" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-bold">Express interest →</Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-2">
            {types.map((x) => <button key={x} onClick={() => setT(x)} className={`rounded-full px-4 py-2 text-sm font-semibold ${t === x ? "bg-navy text-cream" : "border border-navy/15"}`}>{x}</button>)}
          </div>
          <div className="mt-8 divide-y border-y">
            {list.map((o, i) => (
              <Reveal key={o.title} delay={i * 50}>
                <button onClick={() => setSel(sel === i ? null : i)} aria-expanded={sel === i} className="group grid w-full items-center gap-3 py-6 text-left md:grid-cols-12">
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold uppercase md:col-span-2 ${o.open ? "bg-gold text-navy" : "bg-muted text-muted-foreground"}`}>{o.open ? "● Open" : "Closed"}</span>
                  <span className="text-xl font-bold transition group-hover:translate-x-2 group-hover:text-purple md:col-span-6">{o.title}</span>
                  <span className="text-sm text-muted-foreground md:col-span-3">{o.type}</span>
                  <span className="text-sm font-semibold md:col-span-1 md:text-right">{o.deadline}</span>
                </button>
                {sel === i && (
                  <div className="mb-6 rounded-[1.5rem] bg-card p-6 text-muted-foreground">
                    Demonstration listing. Full details and application links will appear here once published.
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
