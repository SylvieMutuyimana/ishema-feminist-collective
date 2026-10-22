import { createFileRoute, Link } from "@tanstack/react-router";
import { Art } from "@/components/site/Art";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { focusAreas, toneBg } from "@/lib/content";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Our Work — Ishema Feminist Collective" },
      { name: "description", content: "Six connected focus areas: capacity building, safe spaces, health, mentorship, advocacy and economic justice." },
      { property: "og:title", content: "Our Work — Ishema" },
      { property: "og:description", content: "Change takes many forms. Our work connects them." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <>
      <PageHero
        eyebrow="Our work ✳ Six focus areas"
        title={<>Change takes many forms. <span className="font-serif-i normal-case text-coral">Our work connects them.</span></>}
        intro="Every area is woven together by one thread: cross-generational learning — wisdom shared, futures shaped."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {focusAreas.map((f) => (
            <a key={f.slug} href={`#${f.slug}`} className="rounded-full border border-navy/20 bg-cream px-4 py-2 text-sm font-semibold transition hover:bg-navy hover:text-cream">{f.n} {f.title}</a>
          ))}
        </div>
      </PageHero>

      {focusAreas.map((f, i) => (
        <section id={f.slug} key={f.slug} className={`grain relative overflow-hidden py-24 ${i % 2 ? "bg-card" : toneBg[f.tone]}`}>
          <div className={`mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 ${i % 2 ? "" : ""}`}>
            <Reveal className={i % 2 ? "lg:order-2" : ""}>
              <div className="relative">
                <Art v={f.image} className={`h-[460px] w-full  ${i % 3 === 0 ? "arch-mask" : i % 3 === 1 ? "rounded-full" : "blob-mask"}`} />
                <span className="font-display absolute -bottom-6 left-6 text-8xl font-extrabold opacity-90 text-dawn md:text-9xl">{f.n}</span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow opacity-80">Focus area {f.n}</p>
              <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-5xl">{f.title}</h2>
              <p className="mt-6 max-w-lg text-lg opacity-85">{f.short}</p>
              <ul className="mt-8 space-y-2">
                {f.activities.map((a) => <li key={a} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-current" />{a}</li>)}
              </ul>
              <Link to="/work/$slug" params={{ slug: f.slug }} className="mt-10 inline-flex rounded-full border-2 border-current px-6 py-3 text-sm font-bold transition hover:scale-105">
                Discover {f.title} →
              </Link>
            </Reveal>
          </div>
        </section>
      ))}
      <FinalCta />
    </>
  );
}
