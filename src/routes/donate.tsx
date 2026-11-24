import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Ishema Feminist Collective" },
      { name: "description", content: "Support safe spaces, health and well-being, and LBQGNC leadership in Rwanda." },
      { property: "og:title", content: "Donate to Ishema" },
      { property: "og:description", content: "Your gift keeps safe spaces open and the movement growing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Donate,
});

const tiers = [
  { amount: 25, what: "Covers transport for a member to reach a community gathering.", c: "bg-pink text-navy" },
  { amount: 50, what: "Supports a peer well-being conversation.", c: "bg-gold text-navy" },
  { amount: 100, what: "Helps keep a safe space open for a month.", c: "bg-coral text-cream" },
  { amount: 250, what: "Funds a mentorship or leadership session.", c: "bg-purple text-cream" },
];

function Donate() {
  const [pick, setPick] = useState(50);
  const mail = `mailto:info@ishemafeministcollective.org?subject=${encodeURIComponent(`Donation — $${pick}`)}&body=${encodeURIComponent(`Hello Ishema, I'd like to donate $${pick}. Please share how I can give.`)}`;
  return (
    <>
      <PageHero
        eyebrow="Donate — Fuel the movement"
        title={<>Give to <span className="font-serif-i normal-case text-coral">belonging.</span></>}
        intro="Every gift goes straight to safe spaces, health and well-being, and LBQGNC-led leadership in Rwanda."
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((t, i) => (
              <Reveal key={t.amount} delay={i * 80}>
                <button onClick={() => setPick(t.amount)} aria-pressed={pick === t.amount}
                  className={`flex h-full min-h-[220px] w-full flex-col justify-between rounded-[1.75rem] p-7 text-left transition hover:-translate-y-1 ${t.c} ${pick === t.amount ? "ring-4 ring-navy ring-offset-4 ring-offset-background" : ""}`}>
                  <span className="font-display text-4xl font-extrabold">${t.amount}</span>
                  <span className="text-sm opacity-90">{t.what}</span>
                </button>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-navy p-8 text-cream md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-2xl font-bold uppercase">You chose ${pick}</p>
              <p className="mt-2 max-w-lg text-cream/75">Write to us and we'll share secure ways to give, including bank transfer and mobile money. Partners and institutional funders are welcome too.</p>
            </div>
            <a href={mail} className="rounded-full bg-gold px-8 py-4 font-bold text-navy transition hover:bg-coral hover:text-cream">Donate ${pick} →</a>
          </div>
        </div>
      </section>
    </>
  );
}
