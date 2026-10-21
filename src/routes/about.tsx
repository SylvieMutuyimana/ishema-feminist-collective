import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { Reveal, Marquee } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { Orbit, Star } from "@/components/site/Arches";
import { images, regions } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ishema Feminist Collective" },
      { name: "description", content: "Our story, vision, mission and flat, collaborative way of organising as an LBQGNC movement in Rwanda." },
      { property: "og:title", content: "About Ishema Feminist Collective" },
      { property: "og:description", content: "A movement centring LBQGNC voices, experiences and needs in Rwanda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const objectives = [
  ["Structural Development", "A resilient network with effective structures and frameworks."],
  ["Advocacy & Visibility", "Greater LBQGNC rights awareness and public visibility."],
  ["Community & Solidarity", "A supportive, inclusive community for LBQGNC people."],
  ["Cultural, Social & Economic Justice", "Equity across every sphere of life."],
  ["Health & Well-being", "Better access to tailored health and well-being services."],
  ["Cross-Generational Exchange", "Knowledge flowing between younger and older LBQGNC people."],
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About ✳ Who we are"
        title={<>Centring our <span className="font-serif-i normal-case text-purple">voices</span>, our lives, our <span className="text-dawn">power.</span></>}
        intro="Ishema is grounded in the culture and lived experiences of Lesbian, Bisexual, Queer and Gender Non-Conforming people in Rwanda."
      />

      {/* Story */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-5">
            <img src={images.portrait} alt="Portrait of a gender non-conforming community member" className="blob-mask h-[540px] w-full object-cover" loading="lazy" />
            <div className="absolute -top-6 -right-6 h-32 w-32 text-purple"><Orbit className="animate-spin-slow h-full w-full" /></div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:pt-10" delay={120}>
            <p className="eyebrow text-coral">Our story</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-5xl">We came together to fill a <span className="font-serif-i normal-case text-coral">gap.</span></h2>
            <p className="mt-8 text-lg leading-relaxed">
              Recognising a significant gap in representation, advocacy and support specifically for LBQGNC individuals, we created a space that centres our voices, experiences and needs.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We are a diverse network dedicated to promoting health, inclusivity and equity — driven by a shared mission to address the unique, often overlooked challenges our community faces, even within Rwanda's wider LGBTQ community.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t pt-8">
              {[["5", "regions"], ["6", "focus areas"], ["1", "movement"]].map(([n, l]) => (
                <div key={l}><p className="font-display text-4xl font-extrabold text-purple">{n}</p><p className="text-sm text-muted-foreground">{l}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Context */}
      <section className="grain relative overflow-hidden bg-navy py-24 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow text-gold">The context behind our movement</p>
            <h2 className="mt-4 max-w-4xl text-3xl font-extrabold uppercase md:text-5xl">Invisible, even in spaces meant to <span className="font-serif-i normal-case text-pink">include</span> us.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-cream/15 md:grid-cols-3">
            {[
              ["Stigma", "Cultural norms, religious beliefs and societal stigma often lead to discrimination, violence and exclusion."],
              ["Exclusion", "Barriers to essential services — healthcare, mental health support and economic opportunity."],
              ["Erasure", "Within the LGBTQIA+ movement, LBQGNC needs are often overlooked, leaving gaps in tailored support."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="bg-navy p-8 md:p-10">
                <p className="font-serif-i text-5xl text-coral">0{i + 1}</p>
                <h3 className="mt-6 text-2xl font-bold uppercase">{t}</h3>
                <p className="mt-3 text-cream/75">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 max-w-3xl text-lg text-cream/85">
            That is why intergenerational learning matters: those who have walked similar paths share wisdom on navigating discrimination, visibility and survival — building resilience and holistic well-being.
          </Reveal>
        </div>
      </section>

      {/* Vision / Mission split */}
      <section className="grid md:grid-cols-2">
        <div className="relative overflow-hidden bg-gold p-10 py-24 md:p-16">
          <Star className="absolute -right-10 -top-10 h-48 w-48 text-cream/40" />
          <p className="eyebrow">Vision</p>
          <p className="font-display mt-6 text-2xl font-bold leading-snug md:text-3xl">
            A Rwanda where LBQGNC individuals <span className="font-serif-i">thrive</span> in an inclusive society that recognises and celebrates their rights, identities and contributions — fostering a culture of love, acceptance and empowerment.
          </p>
        </div>
        <div className="relative overflow-hidden bg-purple p-10 py-24 text-cream md:p-16">
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-[28px] border-cream/15" />
          <p className="eyebrow text-gold">Mission</p>
          <p className="relative mt-6 text-lg leading-relaxed md:text-xl">
            To advocate for the rights, health and well-being of LBQGNC individuals in Rwanda — creating safe and inclusive spaces, facilitating cross-generational knowledge sharing, and promoting social, cultural and economic justice through advocacy, community engagement and capacity building.
          </p>
        </div>
      </section>

      <div className="bg-coral text-cream"><Marquee words={["Love", "Acceptance", "Empowerment", "Equity", "Dignity"]} /></div>

      {/* Objectives */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><h2 className="text-3xl font-extrabold uppercase md:text-5xl">Our <span className="text-dawn">objectives</span></h2></Reveal>
          <div className="mt-12">
            {objectives.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}>
                <div className="group grid items-baseline gap-2 border-t py-6 transition hover:bg-card md:grid-cols-12 md:px-4">
                  <span className="font-serif-i text-2xl text-purple md:col-span-1">0{i + 1}</span>
                  <h3 className="text-xl font-bold uppercase transition group-hover:translate-x-2 md:col-span-6 md:text-2xl">{t}</h3>
                  <p className="text-muted-foreground md:col-span-5">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><p className="eyebrow text-coral">What holds us</p><h2 className="mt-4 text-3xl font-extrabold uppercase md:text-5xl">Our values</h2></Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            {[["Care", "bg-coral text-cream"], ["Solidarity", "bg-navy text-cream"], ["Belonging", "bg-gold"], ["Joy", "bg-pink"], ["Visibility", "bg-purple text-cream"], ["Justice", "bg-blue text-cream"], ["Collective leadership", "bg-orange text-cream"], ["Equality", "border-2 border-navy"]].map(([v, c], i) => (
              <Reveal key={v} delay={i * 50}>
                <span className={`inline-block rounded-full px-7 py-4 font-display text-xl font-bold uppercase transition hover:-rotate-3 hover:scale-105 md:text-2xl ${c}`}>{v}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we organise */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-blue">How we organise</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-5xl">Flat. Shared. <span className="font-serif-i normal-case text-blue">Collective.</span></h2>
            <p className="mt-6 text-lg text-muted-foreground">
              We operate as a movement, fiscally hosted by Blossom Bridge Initiative (BBI), an LBQGNC organisation. Our flat governance model values every member's voice and promotes shared leadership and collective decision-making.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              ["Advisory Group", "A diverse assembly of activists, professionals and allies offering guidance, expertise and mentorship.", "bg-purple text-cream", "rounded-[2rem_2rem_2rem_8rem]"],
              ["Mobilization Committee", "Networking, outreach and community engagement — building connections, partnerships and visibility.", "bg-coral text-cream", "rounded-[8rem_2rem_2rem_2rem]"],
              ["Collaborative Project Management", "Each member is accountable for projects from inception to completion — practising leadership and growing together.", "bg-gold", "rounded-[2rem_8rem_2rem_2rem]"],
            ].map(([t, d, c, r], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className={`flex min-h-[320px] flex-col justify-end p-9 transition hover:-translate-y-2 ${c} ${r}`}>
                  <h3 className="text-2xl font-bold uppercase">{t}</h3>
                  <p className="mt-3 opacity-85">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="relative overflow-hidden">
        <img src={images.community} alt="Community members gathered on a hillside" className="h-[560px] w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/20" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 text-cream">
          <p className="eyebrow text-gold">Where we work</p>
          <h2 className="mt-4 max-w-xl text-3xl font-extrabold uppercase md:text-5xl">With and through organisations across Rwanda.</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {regions.map((r) => <span key={r} className="rounded-full border border-cream/40 px-5 py-2 text-sm font-bold backdrop-blur">{r}</span>)}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
