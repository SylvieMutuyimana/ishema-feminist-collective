import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { resources, toneBg } from "@/lib/content";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Ishema Feminist Collective" },
      { name: "description", content: "Guides, toolkits, reports and learning materials to learn, share and grow." },
      { property: "og:title", content: "Resources — Ishema" },
      { property: "og:description", content: "Knowledge to learn, share, and grow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Resources,
});

const types = ["All", "Reports", "Publications", "Guides", "Learning Materials", "Toolkits"];

function Resources() {
  const [q, setQ] = useState("");
  const [t, setT] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = resources.filter((r) => (t === "All" || r.type === t) && r.title.toLowerCase().includes(q.toLowerCase()));
  const sel = resources.find((r) => r.title === open);

  return (
    <>
      <PageHero tone="bg-gold" eyebrow="Library ✳ Demo records" title={<>Knowledge to learn, <span className="font-serif-i normal-case">share,</span> and grow.</>} intro="These are demonstration entries for layout only — real publications will be added by the collective.">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the library…" aria-label="Search resources" className="mt-10 w-full max-w-lg rounded-full border-2 border-navy bg-cream px-6 py-4" />
      </PageHero>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2">
            {types.map((x) => <button key={x} onClick={() => setT(x)} className={`rounded-full px-4 py-2 text-sm font-semibold ${t === x ? "bg-navy text-cream" : "border border-navy/15"}`}>{x}</button>)}
          </div>
          {list.length === 0 ? (
            <div className="py-24 text-center"><p className="font-display text-3xl font-bold">Nothing here yet.</p><p className="mt-2 text-muted-foreground">Try a different search or category.</p></div>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((r, i) => (
                <Reveal key={r.title} delay={i * 60}>
                  <button onClick={() => setOpen(r.title)} className="group block w-full text-left">
                    <div className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[0.5rem_2.5rem_2.5rem_0.5rem] p-8 shadow-lg transition duration-500 group-hover:-rotate-2 group-hover:-translate-y-2 ${toneBg[r.tone]}`}>
                      <div className="absolute inset-y-0 left-0 w-3 bg-navy/20" />
                      <p className="eyebrow opacity-80">{r.type}</p>
                      <div className="absolute -right-10 top-1/3 h-40 w-40 rounded-full border-[16px] border-current opacity-15" />
                      <h3 className="font-display text-3xl font-extrabold uppercase leading-tight">{r.title}</h3>
                      <p className="text-sm opacity-80">{r.size}</p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      {sel && (
        <div role="dialog" aria-modal="true" aria-label={sel.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/70 p-6 backdrop-blur" onClick={() => setOpen(null)}>
          <div className="w-full max-w-lg rounded-[2rem] bg-cream p-10" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-purple">{sel.type}</p>
            <h2 className="mt-3 text-3xl font-extrabold">{sel.title}</h2>
            <p className="mt-4 text-muted-foreground">Demonstration record. A description and downloadable file will appear here once published.</p>
            <div className="mt-8 flex gap-3">
              <button disabled className="cursor-not-allowed rounded-full bg-navy px-6 py-3 text-sm font-bold text-cream opacity-50">Download (coming soon)</button>
              <button onClick={() => setOpen(null)} className="rounded-full border border-navy/20 px-6 py-3 text-sm font-bold">Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
