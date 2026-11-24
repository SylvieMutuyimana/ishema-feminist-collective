import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Art } from "@/components/site/Art";
import { Arches, Orbit, Star } from "@/components/site/Arches";
import { Marquee, Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { InstagramPreviewSection } from "@/components/site/InstagramPreview";
import { focusAreas, images, regions, toneBg } from "@/lib/content";
import { socialPostsQueryOptions, storiesQueryOptions } from "@/lib/public.functions";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(storiesQueryOptions()),
      context.queryClient.ensureQueryData(socialPostsQueryOptions()),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Ishema Feminist Collective — Rooted in Community. Rising in Power." },
      { name: "description", content: "A Rwanda-based LBQGNC movement building spaces for care, solidarity, visibility, well-being and justice." },
      { property: "og:title", content: "Ishema Feminist Collective" },
      { property: "og:description", content: "Rooted in community. Rising in power. An LBQGNC feminist movement in Rwanda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const bento = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

function Home() {
  const { data: stories } = useSuspenseQuery(storiesQueryOptions());
  const { data: socialPosts } = useSuspenseQuery(socialPostsQueryOptions());
  const lead = stories[0];

  return (
    <>
      {/* HERO */}
      <section className="grain relative min-h-screen overflow-hidden pt-32 pb-16">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow animate-rise flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-coral" /> Ishema — Kinyarwanda for pride · since 2024
            </p>
            <h1 className="animate-rise mt-6 text-[2.6rem] font-extrabold uppercase leading-[0.95] sm:text-6xl xl:text-7xl" style={{ animationDelay: ".1s" }}>
              Rooted in <span className="font-serif-i normal-case text-purple">community</span>.
              <br />
              Rising in <span className="text-dawn">power.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-md text-base text-muted-foreground md:text-lg" style={{ animationDelay: ".25s" }}>
              Ishema Feminist Collective is a Rwanda-based LBQGNC movement building spaces for care, solidarity, visibility, well-being, and justice.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".4s" }}>
              <Link to="/work" className="group rounded-full bg-navy px-7 py-4 text-sm font-bold text-cream transition hover:bg-purple">
                Explore Our Work <span className="inline-block transition group-hover:translate-x-1">→</span>
              </Link>
              <Link to="/about" className="rounded-full border-2 border-navy px-7 py-4 text-sm font-bold transition hover:bg-navy hover:text-cream">
                Discover Our Story
              </Link>
            </div>
          </div>

          {/* Collage */}
          <div className="relative h-[520px] md:h-[620px] lg:col-span-6">
                        <div className="arch-mask absolute bottom-0 left-1/2 h-[92%] w-[66%] -translate-x-1/2 overflow-hidden shadow-2xl">
              <Art v={images.hero1} className={`h-full w-full `} />
            </div>
            <div className="animate-floaty absolute bottom-10 -left-2 h-44 w-36 overflow-hidden rounded-full border-4 border-cream shadow-xl md:h-56 md:w-44">
              <Art v={images.portrait} className={`h-full w-full `} />
            </div>
            <div className="animate-floaty absolute top-24 -right-2 h-36 w-36 overflow-hidden rounded-[2rem] border-4 border-cream shadow-xl md:h-44 md:w-44" style={{ animationDelay: "-3s" }}>
              <Art v={images.joy} className={`h-full w-full `} />
            </div>
            <div className="absolute right-4 bottom-4 h-32 w-32 text-navy md:h-40 md:w-40">
              <Orbit className="animate-spin-slow h-full w-full" />
              <Star className="absolute inset-0 m-auto h-8 w-8 text-coral" />
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO STRIP */}
      <div className="-rotate-1 bg-navy text-cream">
        <Marquee words={["Care", "Solidarity", "Belonging", "Joy", "Visibility", "Justice", "Community"]} />
      </div>

      {/* WHO WE ARE */}
      <section className="relative py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-coral">01 — Who we are</p>
            <h2 className="mt-5 text-4xl font-extrabold uppercase md:text-5xl">
              We are building the kind of <span className="font-serif-i normal-case text-purple">space</span> we{" "}
              <span className="relative inline-block">
                deserve.
                <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true"><path d="M2 14 Q 100 -2 198 12" stroke="var(--gold)" strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
              </span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-16" delay={150}>
            <p className="text-lg leading-relaxed">
              A feminist movement grounded in the <strong className="text-purple">culture</strong>, <strong className="text-coral">lived experiences</strong> and <strong className="text-blue">aspirations</strong> of Lesbian, Bisexual, Queer and Gender Non-Conforming people across Rwanda.
            </p>
            <p className="mt-4 text-muted-foreground">
              We exist to close gaps in representation, advocacy, community support, healthcare access, social justice and economic opportunity — through solidarity, safe spaces and collective leadership.
            </p>
            <Link to="/about" className="link-u mt-8 inline-block font-bold">Meet the Collective →</Link>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO — BENTO */}
      <section className="bg-card py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-purple">02 — What we do</p>
              <h2 className="mt-5 text-4xl font-extrabold uppercase md:text-5xl">Our work. Our voices.<br /><span className="text-dawn">Our future.</span></h2>
            </div>
            <Link to="/work" className="link-u font-bold">All focus areas →</Link>
          </Reveal>
          <div className="mt-14 grid auto-rows-[240px] gap-4 md:grid-cols-12">
            {focusAreas.map((f, i) => (
              <Link
                key={f.slug}
                to="/work/$slug"
                params={{ slug: f.slug }}
                className={`group relative overflow-hidden rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${toneBg[f.tone]} ${bento[i]}`}
              >
                {i === 0 && (
                  <Art v={f.image} className={`absolute inset-0 h-full w-full  opacity-35  transition duration-700 group-hover:scale-105 group-hover:opacity-50`} />
                )}
                <div className="absolute -right-12 -bottom-12 h-48 w-48 rounded-full border-[18px] border-current opacity-15 transition duration-700 group-hover:scale-125" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="font-serif-i text-3xl">{f.n}</span>
                  <div>
                    <h3 className={`font-bold uppercase ${i === 0 ? "text-4xl" : "text-2xl"}`}>{f.title}</h3>
                    <p className="mt-2 max-w-sm text-sm opacity-85">{f.short}</p>
                    <span className="mt-4 inline-block text-sm font-bold opacity-0 transition group-hover:opacity-100">Explore →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="grain relative overflow-hidden bg-dusk py-32 text-cream">
        <Arches className="absolute -bottom-20 left-1/2 w-[900px] max-w-none -translate-x-1/2 opacity-40" />
        <Star className="animate-spin-slow absolute top-16 right-[12%] h-16 w-16 text-gold" />
        <Reveal className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="eyebrow text-pink">The manifesto</p>
          <h2 className="mt-6 text-4xl font-extrabold uppercase md:text-6xl">
            Belonging should <span className="font-serif-i normal-case text-gold">never</span> be a privilege.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-cream/80">
            We believe in a future where LBQGNC people can live with dignity, experience care, access opportunity, and thrive within their communities.
          </p>
        </Reveal>
      </section>
      {/* ACROSS RWANDA */}
      <section className="relative overflow-hidden bg-navy py-28 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow text-gold">04 — Across Rwanda</p>
            <h2 className="mt-5 max-w-3xl text-4xl font-extrabold uppercase md:text-5xl">Rooted locally. Connected <span className="text-dawn">collectively.</span></h2>
          </Reveal>
          <div className="relative mt-16 flex flex-wrap items-center justify-center gap-4 md:gap-0">
            {regions.map((r, i) => (
              <Reveal key={r} delay={i * 100}>
                <div
                  className={`flex aspect-square w-40 items-center justify-center rounded-full border-2 border-cream/30 text-center transition hover:scale-105 md:-mx-3 md:w-52 ${i === 0 ? "bg-coral" : i % 2 ? "bg-purple/60" : "bg-blue/60"} backdrop-blur`}
                >
                  <div>
                    <p className="font-serif-i text-sm text-cream/70">{i === 0 ? "City of" : "Province"}</p>
                    <p className="font-display text-xl font-bold uppercase">{r}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-cream/60">For everyone's safety, we never publish meeting or safe-space locations.</p>
        </div>
      </section>

      {/* STORIES */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-coral">05 — The journal</p>
              <h2 className="mt-5 text-4xl font-extrabold uppercase md:text-5xl">Stories that <span className="font-serif-i normal-case text-purple">move</span> us.</h2>
            </div>
            <Link to="/stories" className="rounded-full border-2 border-navy px-6 py-3 text-sm font-bold transition hover:bg-navy hover:text-cream">View All Stories</Link>
          </Reveal>
          {lead ? (
            <div className="mt-14 grid gap-8 lg:grid-cols-12">
              <Link to="/stories/$slug" params={{ slug: lead.slug }} className="group lg:col-span-7">
                <div className="overflow-hidden rounded-[2rem]">
                  <Art v={lead.art} className={`h-[460px] w-full  transition duration-700 group-hover:scale-105`} />
                </div>
                <p className="eyebrow mt-6 text-purple">{lead.category} · {lead.date_label}</p>
                <h3 className="mt-3 text-3xl font-bold group-hover:text-purple">{lead.title}</h3>
                <p className="mt-2 text-muted-foreground">{lead.excerpt}</p>
              </Link>
              <div className="flex flex-col gap-6 lg:col-span-5">
                {stories.slice(1, 4).map((s) => (
                  <Link key={s.id} to="/stories/$slug" params={{ slug: s.slug }} className="group flex gap-5 border-b pb-6">
                    <Art v={s.art} className={`h-28 w-24 shrink-0 rounded-full  transition group-hover:rounded-2xl`} />
                    <div>
                      <p className="eyebrow text-coral">{s.category}</p>
                      <h3 className="mt-2 text-xl font-bold group-hover:text-purple">{s.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{s.date_label}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-10 text-muted-foreground">Stories coming soon.</p>
          )}
        </div>
      </section>

      {/* SOCIAL MEDIA & INSTAGRAM PREVIEW */}
      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-purple">06 — On social media</p>
              <h2 className="mt-4 text-4xl font-extrabold uppercase md:text-5xl">
                Follow <span className="font-serif-i normal-case text-coral">@ishema_feminist</span>
              </h2>
            </div>
            <Link to="/visibility" className="rounded-full border-2 border-navy px-6 py-3 text-sm font-bold transition hover:bg-navy hover:text-cream">
              Online Visibility →
            </Link>
          </Reveal>
          <div className="mt-12">
            <InstagramPreviewSection posts={socialPosts} compact />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

