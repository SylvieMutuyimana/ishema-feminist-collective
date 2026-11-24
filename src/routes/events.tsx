import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Art } from "@/components/site/Art";
import { useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { images, toneBg, type Tone } from "@/lib/content";
import { eventsQueryOptions } from "@/lib/public.functions";
import { formatEventBadge } from "@/lib/social";

export const Route = createFileRoute("/events")({
  loader: ({ context }) => context.queryClient.ensureQueryData(eventsQueryOptions()),
  head: () => ({
    meta: [
      { title: "Events — Ishema Feminist Collective" },
      { name: "description", content: "Gatherings, learning circles and celebrations from the collective." },
      { property: "og:title", content: "Events — Ishema" },
      { property: "og:description", content: "Come together. Learn together. Celebrate together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Events,
});

function Events() {
  const { data: events } = useSuspenseQuery(eventsQueryOptions());
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const list = events.filter((e) => e.status === tab);
  return (
    <>
      <PageHero tone="bg-dusk text-cream" eyebrow="Events & Gatherings" title={<>Come together. <span className="font-serif-i normal-case text-gold">Celebrate</span> together.</>} intro="Locations of community gatherings are shared privately with registered participants only." />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="inline-flex rounded-full bg-card p-1">
            {(["upcoming", "past"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`rounded-full px-6 py-3 text-sm font-bold capitalize transition ${tab === t ? "bg-navy text-cream" : ""}`}>{t}</button>
            ))}
          </div>
          <div className="mt-12 space-y-4">
            {list.length === 0 ? (
              <p className="py-12 text-muted-foreground">No {tab} events listed right now.</p>
            ) : list.map((e, i) => {
              const badge = formatEventBadge(e.event_date);
              const bg = toneBg[(e.tone as Tone) in toneBg ? (e.tone as Tone) : "coral"];
              return (
                <Reveal key={e.id} delay={i * 80}>
                  <div className="group grid items-center gap-6 rounded-[2rem] border p-4 transition hover:border-transparent hover:bg-card md:grid-cols-12 md:p-6">
                    <div className={`flex h-28 w-28 flex-col items-center justify-center rounded-full md:col-span-2 ${bg} transition group-hover:rotate-12`}>
                      <span className="font-display text-4xl font-extrabold leading-none">{badge.day}</span>
                      <span className="eyebrow">{badge.month}</span>
                    </div>
                    <div className="md:col-span-6">
                      <p className="eyebrow text-purple">{e.kind}</p>
                      <h3 className="mt-2 text-2xl font-bold md:text-3xl">{e.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{e.description || "Location shared with registered participants"}</p>
                    </div>
                    <div className="md:col-span-4 md:text-right">
                      {tab === "upcoming" ? (
                        <Link to="/contact" className="inline-flex rounded-full bg-navy px-6 py-3 text-sm font-bold text-cream transition hover:bg-coral">Register interest →</Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">Past event</span>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="relative mx-6 mb-24 overflow-hidden rounded-[2.5rem] md:mx-auto md:max-w-7xl">
        <Art v={images.joy} className={`h-[420px] w-full `} />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/90 p-10">
          <p className="font-display max-w-xl text-3xl font-bold text-cream md:text-4xl">Rest, dance, learn, gather. <span className="font-serif-i text-gold">Joy is our practice.</span></p>
        </div>
      </section>
    </>
  );
}
