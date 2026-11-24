import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { AboutSubnav } from "@/components/site/AboutSubnav";

export const Route = createFileRoute("/about_/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Ishema Feminist Collective" },
      { name: "description", content: "The people and groups who hold Ishema together: founding members, advisory group and mobilization committee." },
      { property: "og:title", content: "Our Team — Ishema" },
      { property: "og:description", content: "Meet the structure behind the collective." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Team,
});

const groups = [
  ["Founding Members", "8 LBQGNC people who brought Ishema to life in 2024 and carry its daily work.", "bg-purple text-cream", "rounded-[2rem_2rem_2rem_8rem]"],
  ["Advisory Group", "Activists, professionals and allies offering guidance, expertise and mentorship.", "bg-coral text-cream", "rounded-[8rem_2rem_2rem_2rem]"],
  ["Mobilization Committee", "Outreach, partnerships and community engagement across five regions.", "bg-gold text-navy", "rounded-[2rem_8rem_2rem_2rem]"],
];

const founders = [
  ["G.I.", "she/her", "bg-purple text-cream"],
  ["S.I.", "she/her", "bg-coral text-cream"],
  ["A.I.", "they/them", "bg-gold text-navy"],
  ["S.M.", "she/her", "bg-blue text-cream"],
  ["E.U.", "they/them", "bg-orange text-cream"],
  ["M.M.", "they/them", "bg-pink text-navy"],
  ["C.B.", "she/her", "bg-navy text-cream"],
  ["J.U.", "she/her", "bg-purple text-cream"],
];

function Team() {
  return (
    <>
      <PageHero
        eyebrow="About — Our team"
        title={<>Many hands, <span className="font-serif-i normal-case text-purple">one</span> movement.</>}
        intro="To protect our community, we don't publish individual names. Here is how our team is shaped."
      >
        <AboutSubnav current="team" />
      </PageHero>
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3">
          {groups.map(([t, d, c, r], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className={`flex min-h-[300px] flex-col justify-end p-9 ${c} ${r}`}>
                <h2 className="text-2xl font-bold uppercase">{t}</h2>
                <p className="mt-3 opacity-85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow text-coral">Since 2024</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-5xl">Founding <span className="font-serif-i normal-case text-purple">members</span></h2>
            <p className="mt-4 max-w-xl text-muted-foreground">Shown by initials to protect their privacy.</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {founders.map(([n, p, c], i) => (
              <Reveal key={n + i} delay={i * 60} className="flex flex-col items-center text-center">
                <div className={`flex aspect-square w-full max-w-[180px] items-center justify-center rounded-full font-display text-3xl font-extrabold transition hover:rotate-6 md:text-4xl ${c} ${i % 2 ? "sm:mt-8" : ""}`}>{n}</div>
                <p className="mt-3 text-sm text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
