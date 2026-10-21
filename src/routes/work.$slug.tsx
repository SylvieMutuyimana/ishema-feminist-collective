import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Arches } from "@/components/site/Arches";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { focusAreas, resources, stories, toneBg } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const area = focusAreas.find((f) => f.slug === params.slug);
    if (!area) throw notFound();
    return { slug: area.slug };
  },
  head: ({ loaderData }) => {
    const a = focusAreas.find((f) => f.slug === loaderData?.slug);
    const t = a ? `${a.title} — Ishema Feminist Collective` : "Program — Ishema";
    return {
      meta: [
        { title: t },
        { name: "description", content: a?.short ?? "Ishema focus area" },
        { property: "og:title", content: t },
        { property: "og:description", content: a?.short ?? "Ishema focus area" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Program,
});

function Program() {
  const { slug } = Route.useLoaderData();
  const f = focusAreas.find((x) => x.slug === slug)!;
  const idx = focusAreas.indexOf(f);
  const next = focusAreas[(idx + 1) % focusAreas.length];

  return (
    <>
      <section className={`grain relative overflow-hidden pt-36 pb-0 ${toneBg[f.tone]}`}>
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-6 lg:grid-cols-12">
          <div className="pb-20 lg:col-span-7">
            <Link to="/work" className="eyebrow link-u opacity-80">← All focus areas</Link>
            <p className="font-serif-i mt-8 text-6xl">{f.n}</p>
            <h1 className="animate-rise mt-2 text-4xl font-extrabold uppercase md:text-6xl">{f.title}</h1>
            <p className="animate-rise mt-6 max-w-lg text-lg opacity-90">{f.short}</p>
          </div>
          <div className="relative lg:col-span-5">
            <Arches className="absolute -top-16 left-1/2 w-[120%] max-w-none -translate-x-1/2 opacity-80" />
            <img src={f.image} alt="" className="arch-mask relative h-[420px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-coral">Why this matters</p>
            <p className="font-display mt-5 text-2xl font-bold leading-snug md:text-3xl">{f.why}</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-card p-8">
                <p className="eyebrow text-purple">Our approach</p>
                <ul className="mt-5 space-y-3">{f.approach.map((a) => <li key={a} className="border-b pb-3 font-semibold">{a}</li>)}</ul>
              </div>
              <div className="rounded-[2rem] bg-navy p-8 text-cream">
                <p className="eyebrow text-gold">Areas of activity</p>
                <ul className="mt-5 space-y-3">{f.activities.map((a) => <li key={a} className="border-b border-cream/15 pb-3 font-semibold">{a}</li>)}</ul>
              </div>
            </div>
            <p className="mt-6 rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
              Placeholder: specific initiatives and results for this area will be added once confirmed by the collective.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="eyebrow text-blue">Related resources</p>
            {resources.slice(idx % 3, (idx % 3) + 2).map((r) => (
              <Link key={r.title} to="/resources" className="group mt-4 flex items-center justify-between border-b py-4">
                <span className="text-lg font-bold group-hover:text-purple">{r.title}</span><span className="text-xs text-muted-foreground">{r.size}</span>
              </Link>
            ))}
          </div>
          <div>
            <p className="eyebrow text-coral">Related stories</p>
            {stories.slice(idx % 4, (idx % 4) + 2).map((s) => (
              <Link key={s.slug} to="/stories/$slug" params={{ slug: s.slug }} className="group mt-4 flex items-center gap-4 border-b py-4">
                <img src={s.image} alt="" className="h-14 w-14 rounded-full object-cover" loading="lazy" />
                <span className="text-lg font-bold group-hover:text-purple">{s.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Link to="/work/$slug" params={{ slug: next.slug }} className={`group block py-16 ${toneBg[next.tone]}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div><p className="eyebrow opacity-80">Next focus area</p><p className="font-display mt-2 text-3xl font-extrabold uppercase md:text-5xl">{next.title}</p></div>
          <span className="text-5xl transition group-hover:translate-x-3">→</span>
        </div>
      </Link>
      <FinalCta />
    </>
  );
}
