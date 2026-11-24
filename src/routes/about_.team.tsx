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
    </>
  );
}
