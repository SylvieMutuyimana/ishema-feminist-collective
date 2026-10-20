import { createFileRoute, Link } from "@tanstack/react-router";
import { Arches, Orbit, Star } from "@/components/site/Arches";
import { Marquee, Reveal } from "@/components/site/Reveal";
import { focusAreas, images, regions, stories, toneBg } from "@/lib/content";

export const Route = createFileRoute("/")({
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
  return (
    <>
      {/* HERO */}
      <section className="grain relative min-h-screen overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-pink/40 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-gold/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow animate-rise flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-coral" /> Kigali ✳ Rwanda ✳ Est. by community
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
            <Arches className="absolute -top-6 left-1/2 w-[110%] max-w-none -translate-x-1/2" />
            <div className="arch-mask absolute bottom-0 left-1/2 h-[78%] w-[62%] -translate-x-1/2 overflow-hidden shadow-2xl">
              <img src={images.hero1} alt="Two queer Rwandan women embracing, laughing in golden light" className="h-full w-full object-cover" width={928} height={1152} />
            </div>
            <div className="animate-floaty absolute bottom-10 -left-2 h-44 w-36 overflow-hidden rounded-full border-4 border-cream shadow-xl md:h-56 md:w-44">
              <img src={images.portrait} alt="Gender non-conforming person in a yellow suit" className="h-full w-full object-cover" />
            </div>
            <div className="animate-floaty absolute top-24 -right-2 h-36 w-36 overflow-hidden rounded-[2rem] border-4 border-cream shadow-xl md:h-44 md:w-44" style={{ animationDelay: "-3s" }}>
              <img src={images.joy} alt="Woman dancing joyfully" className="h-full w-full object-cover" />
            </div>
            <div className="absolute right-4 bottom-4 h-32 w-32 text-navy md:h-40 md:w-40">
              <Orbit className="animate-spin-slow h-full w-full" />
              <Star className="absolute inset-0 m-auto h-8 w-8 text-coral" />
            </div>
            <span className="absolute top-1/2 -left-4 -rotate-6 rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-widest shadow-lg">Joy is political</span>
            <span className="absolute top-8 right-10 rotate-6 rounded-full bg-purple px-4 py-2 text-xs font-bold uppercase tracking-widest text-cream shadow-lg">LBQGNC ✳ Rwanda</span>
          </div>
        </div>
        <div className="mt-10 flex justify-center">
          <span className="eyebrow flex flex-col items-center gap-2 text-muted-foreground">
            Scroll <span className="h-10 w-px animate-pulse bg-navy/40" />
          </span>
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
        <Reveal className="mx-auto mt-20 max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <img src={images.community} alt="Queer friends laughing in a circle on a Rwandan hillside" className="h-[420px] w-full object-cover md:h-[560px]" loading="lazy" width={1536} height={1024} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent" />
            <p className="absolute bottom-8 left-8 max-w-md font-display text-2xl font-bold text-cream md:text-3xl">
              “Solidarity is a place we build together.”
            </p>
          </div>
        </Reveal>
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
                  <img src={f.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity transition duration-700 group-hover:scale-105 group-hover:opacity-50" loading="lazy" />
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

      {/* CROSS-GENERATIONAL */}
      <section className="py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="blob-mask overflow-hidden">
              <img src={images.mentor} alt="An elder and a young queer person sharing a book" className="h-[520px] w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -right-4 -bottom-6 flex h-32 w-32 items-center justify-center rounded-full bg-gold text-center font-display text-sm font-bold uppercase leading-tight shadow-xl md:-right-8">
              Then<br />✳<br />Now
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow text-blue">03 — Across generations</p>
            <h2 className="mt-5 text-4xl font-extrabold uppercase md:text-5xl">Wisdom shared.<br /><span className="font-serif-i normal-case text-coral">Futures shaped.</span></h2>
            <ol className="mt-10 space-y-0">
              {[
                ["Mentorship", "Elders and youth walking side by side."],
                ["Shared experience", "Stories that carry our histories forward."],
                ["Learning", "Knowledge that moves in every direction."],
                ["Collective resilience", "Strength that outlives any one of us."],
              ].map(([t, d], i) => (
                <li key={t} className="group flex gap-6 border-t py-5 last:border-b">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-navy font-bold transition group-hover:bg-navy group-hover:text-cream">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{t}</h3>
                    <p className="text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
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
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <Link to="/stories/$slug" params={{ slug: stories[0].slug }} className="group lg:col-span-7">
              <div className="overflow-hidden rounded-[2rem]">
                <img src={stories[0].image} alt="" className="h-[460px] w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <p className="eyebrow mt-6 text-purple">{stories[0].category} · {stories[0].date}</p>
              <h3 className="mt-3 text-3xl font-bold group-hover:text-purple">{stories[0].title}</h3>
              <p className="mt-2 text-muted-foreground">{stories[0].excerpt}</p>
            </Link>
            <div className="flex flex-col gap-6 lg:col-span-5">
              {stories.slice(1, 4).map((s) => (
                <Link key={s.slug} to="/stories/$slug" params={{ slug: s.slug }} className="group flex gap-5 border-b pb-6">
                  <img src={s.image} alt="" className="h-28 w-24 shrink-0 rounded-full object-cover transition group-hover:rounded-2xl" loading="lazy" />
                  <div>
                    <p className="eyebrow text-coral">{s.category}</p>
                    <h3 className="mt-2 text-xl font-bold group-hover:text-purple">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{s.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESOURCES & OPPS */}
      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="text-center text-4xl font-extrabold uppercase md:text-5xl">Knowledge is <span className="text-dawn">collective power.</span></h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[
              { to: "/resources" as const, t: "Resources", d: "Guides, toolkits, reports and learning materials to learn, share and grow.", c: "bg-gold text-navy" },
              { to: "/opportunities" as const, t: "Opportunities", d: "Calls, vacancies, partnerships and announcements from the collective.", c: "bg-purple text-cream" },
            ].map((p) => (
              <Link key={p.t} to={p.to} className={`group relative min-h-[320px] overflow-hidden rounded-[2.5rem] p-10 ${p.c}`}>
                <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full border-[30px] border-current opacity-10 transition duration-700 group-hover:scale-150" />
                <p className="font-display text-5xl font-extrabold uppercase md:text-6xl">{p.t}</p>
                <p className="mt-5 max-w-sm opacity-85">{p.d}</p>
                <span className="absolute right-10 bottom-10 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-xl text-cream transition group-hover:rotate-[-45deg]">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

export function FinalCta() {
  return (
    <section className="grain relative overflow-hidden bg-dawn py-32 text-cream">
      <Arches className="absolute -bottom-24 left-1/2 w-[1100px] max-w-none -translate-x-1/2 opacity-30 mix-blend-overlay" />
      <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-extrabold uppercase md:text-6xl">A more affirming future is <span className="font-serif-i normal-case">collective work.</span></h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-cream/90">Connection, care, and meaningful change begin with what we build together.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="rounded-full bg-navy px-7 py-4 text-sm font-bold transition hover:bg-cream hover:text-navy">Get In Touch</Link>
          <Link to="/work" className="rounded-full border-2 border-cream px-7 py-4 text-sm font-bold transition hover:bg-cream hover:text-navy">Explore Our Work</Link>
        </div>
      </Reveal>
    </section>
  );
}
