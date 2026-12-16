import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { opportunitiesQueryOptions } from "@/lib/public.functions";
import { isSafeContentUrl } from "@/lib/social";

export const Route = createFileRoute("/opportunities")({
  loader: ({ context }) => context.queryClient.ensureQueryData(opportunitiesQueryOptions()),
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
  const { data: opportunities } = useSuspenseQuery(opportunitiesQueryOptions());
  const [t, setT] = useState("All");
  const [sel, setSel] = useState<string | null>(null);
  const list = opportunities.filter((o) => t === "All" || o.type === t);
  const feat = opportunities.find((o) => o.is_open) ?? opportunities[0];
  return (
    <>
      <PageHero tone="bg-purple text-cream" eyebrow="Opportunities Board" title={<>Open doors. <span className="font-serif-i normal-case text-gold">Shared</span> futures.</>} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          {feat && (
            <div className="relative overflow-hidden rounded-[2.5rem] bg-coral p-10 text-cream md:p-14">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-cream/20" />
              <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-widest text-navy">
                Featured · {feat.is_open ? "Open" : "Closed"}
              </span>
              <h2 className="mt-6 text-3xl font-extrabold uppercase md:text-5xl">{feat.title}</h2>
              <p className="mt-3 opacity-90">{feat.type} · Deadline {feat.deadline || "—"}</p>
              {isSafeContentUrl(feat.link) ? (
                <a href={feat.link} target="_blank" rel="noreferrer noopener" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-bold">Apply now ↗</a>
              ) : (
                <Link to="/contact" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-bold">Express interest →</Link>
              )}
            </div>
          )}
          <div className="mt-12 flex flex-wrap gap-2">
            {types.map((x) => <button key={x} onClick={() => setT(x)} className={`rounded-full px-4 py-2 text-sm font-semibold ${t === x ? "bg-navy text-cream" : "border border-navy/15"}`}>{x}</button>)}
          </div>
          <div className="mt-8 divide-y border-y">
            {list.map((o, i) => (
              <Reveal key={o.id} delay={i * 50}>
                <button onClick={() => setSel(sel === o.id ? null : o.id)} aria-expanded={sel === o.id} className="group grid w-full items-center gap-3 py-6 text-left md:grid-cols-12">
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold uppercase md:col-span-2 ${o.is_open ? "bg-gold text-navy" : "bg-muted text-muted-foreground"}`}>{o.is_open ? "● Open" : "Closed"}</span>
                  <span className="text-xl font-bold transition group-hover:translate-x-2 group-hover:text-purple md:col-span-6">{o.title}</span>
                  <span className="text-sm text-muted-foreground md:col-span-3">{o.type}</span>
                  <span className="text-sm font-semibold md:col-span-1 md:text-right">{o.deadline || "—"}</span>
                </button>
                {sel === o.id && (
                  <div className="mb-6 space-y-4 rounded-[1.5rem] bg-card p-6 text-muted-foreground">
                    <p className="whitespace-pre-line">{o.details || "Reach out through our contact page for details."}</p>
                    {isSafeContentUrl(o.link) ? (
                      <a href={o.link} target="_blank" rel="noreferrer noopener" className="inline-flex rounded-full bg-navy px-5 py-2 text-xs font-bold text-cream">Apply / Learn more ↗</a>
                    ) : (
                      <Link to="/contact" className="inline-flex rounded-full bg-navy px-5 py-2 text-xs font-bold text-cream">Express interest →</Link>
                    )}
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
