import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Art } from "@/components/site/Art";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { categories } from "@/lib/content";
import { storiesQueryOptions } from "@/lib/public.functions";

export const Route = createFileRoute("/stories/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(storiesQueryOptions()),
  head: () => ({
    meta: [
      { title: "Stories & News — Ishema Feminist Collective" },
      { name: "description", content: "An independent editorial journal of reflections, advocacy, learning and collective updates." },
      { property: "og:title", content: "Stories & News — Ishema" },
      { property: "og:description", content: "Stories that move us." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Stories,
});

const PER = 4;

function Stories() {
  const { data: stories } = useSuspenseQuery(storiesQueryOptions());
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const list = useMemo(
    () => stories.filter((s) => (cat === "All" || s.category === cat) && (s.title + s.excerpt).toLowerCase().includes(q.toLowerCase())),
    [stories, q, cat],
  );
  const [feat, ...rest] = list;
  const pages = Math.max(1, Math.ceil(rest.length / PER));
  const shown = rest.slice((page - 1) * PER, page * PER);

  return (
    <>
      <PageHero eyebrow="The Ishema Journal" title={<>Stories that <span className="font-serif-i normal-case text-purple">move</span> us.</>} intro="Reflections, community voices, advocacy and learning from across the collective." />

      <section className="sticky top-20 z-30 border-y bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center">
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search stories…" aria-label="Search stories" className="w-full rounded-full border border-input bg-background px-5 py-3 text-sm md:w-72" />
          <div className="flex gap-2 overflow-x-auto pb-1">
            {["All", ...categories].map((c) => (
              <button key={c} onClick={() => { setCat(c); setPage(1); }} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-navy text-cream" : "border border-navy/15 hover:bg-navy/5"}`}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          {!feat && <p className="py-24 text-center text-xl text-muted-foreground">No stories match — try another word or category.</p>}
          {feat && (
            <Link to="/stories/$slug" params={{ slug: feat.slug }} className="group grid items-center gap-10 lg:grid-cols-2">
              <div className="overflow-hidden rounded-[2.5rem]"><Art v={feat.art} className={`h-[480px] w-full  transition duration-700 group-hover:scale-105`} /></div>
              <div>
                <span className="rounded-full bg-coral px-3 py-1 text-xs font-bold uppercase tracking-widest text-cream">Featured</span>
                <p className="eyebrow mt-6 text-purple">{feat.category} · {feat.date_label}</p>
                <h2 className="mt-4 text-3xl font-extrabold md:text-5xl group-hover:text-purple">{feat.title}</h2>
                <p className="mt-5 text-lg text-muted-foreground">{feat.excerpt}</p>
                <span className="link-u mt-6 inline-block font-bold">Read story →</span>
              </div>
            </Link>
          )}
          <div className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {shown.map((s, i) => (
              <Reveal key={s.id} delay={i * 80} className={i % 2 ? "sm:mt-20" : ""}>
                <Link to="/stories/$slug" params={{ slug: s.slug }} className="group block">
                  <div className={`overflow-hidden ${i % 2 ? "rounded-full" : "arch-mask"}`}><Art v={s.art} className={`h-80 w-full  transition duration-700 group-hover:scale-110`} /></div>
                  <p className="eyebrow mt-5 text-coral">{s.category} · {s.date_label}</p>
                  <h3 className="mt-2 text-2xl font-bold group-hover:text-purple">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          {pages > 1 && (
            <nav className="mt-16 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} aria-current={page === i + 1} className={`h-11 w-11 rounded-full font-bold ${page === i + 1 ? "bg-purple text-cream" : "border border-navy/20"}`}>{i + 1}</button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
