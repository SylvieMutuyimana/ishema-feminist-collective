import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ExternalLink, Instagram, Linkedin, Mail } from "lucide-react";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { InstagramPreviewSection } from "@/components/site/InstagramPreview";
import { Art } from "@/components/site/Art";
import { toneBg } from "@/lib/content";
import { SOCIAL_CHANNELS } from "@/lib/social";
import {
  resourcesQueryOptions,
  socialPostsQueryOptions,
  storiesQueryOptions,
} from "@/lib/public.functions";

export const Route = createFileRoute("/visibility")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(socialPostsQueryOptions()),
      context.queryClient.ensureQueryData(storiesQueryOptions()),
      context.queryClient.ensureQueryData(resourcesQueryOptions()),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Online Visibility — Ishema Feminist Collective" },
      {
        name: "description",
        content: "Explore Ishema Feminist Collective across Instagram (@ishema_feminist), LinkedIn, published stories and public resources.",
      },
      { property: "og:title", content: "Online Visibility — Ishema Feminist Collective" },
      { property: "og:description", content: "Our social channels, Instagram feed and public work in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisibilityPage,
});

function VisibilityPage() {
  const { data: posts } = useSuspenseQuery(socialPostsQueryOptions());
  const { data: stories } = useSuspenseQuery(storiesQueryOptions());
  const { data: resources } = useSuspenseQuery(resourcesQueryOptions());

  return (
    <>
      <PageHero
        tone="bg-coral text-cream"
        eyebrow="Online Visibility"
        title={
          <>
            Our voice across the <span className="font-serif-i normal-case text-gold">digital</span> commons.
          </>
        }
        intro="Every official channel, social feed, published story and public resource from Ishema Feminist Collective — held with care and safety."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-purple">01 — Official channels</p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase md:text-4xl">Find us online</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SOCIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noreferrer noopener"
                className={`group flex flex-col justify-between rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${toneBg[ch.tone]}`}
              >
                <div className="flex items-center justify-between">
                  {ch.id === "instagram" ? (
                    <Instagram className="h-7 w-7" aria-hidden="true" />
                  ) : (
                    <Linkedin className="h-7 w-7" aria-hidden="true" />
                  )}
                  <ExternalLink className="h-5 w-5 opacity-75 transition group-hover:translate-x-1" aria-hidden="true" />
                </div>
                <div className="mt-8">
                  <p className="eyebrow opacity-80">{ch.name}</p>
                  <h3 className="mt-2 text-2xl font-extrabold">{ch.handle}</h3>
                  <p className="mt-2 text-sm opacity-90">{ch.description}</p>
                </div>
              </a>
            ))}
            <a
              href="mailto:info@ishemafeministcollective.org"
              className="group flex flex-col justify-between rounded-[2rem] bg-navy p-7 text-cream transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <Mail className="h-7 w-7 text-gold" aria-hidden="true" />
                <ExternalLink className="h-5 w-5 opacity-75 transition group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <div className="mt-8">
                <p className="eyebrow text-gold">Direct email</p>
                <h3 className="mt-2 break-all text-xl font-extrabold">info@ishemafeministcollective.org</h3>
                <p className="mt-2 text-sm text-cream/80">For press, solidarity, collaborations and verified inquiries.</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow text-coral">02 — Instagram feed</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase md:text-4xl">
              Current on <span className="font-serif-i normal-case text-purple">@ishema_feminist</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <InstagramPreviewSection posts={posts} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-purple">03 — Published writing</p>
              <h2 className="mt-3 text-3xl font-extrabold uppercase md:text-4xl">From the journal</h2>
            </div>
            <Link to="/stories" className="link-u font-bold">All stories →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <Link key={s.id} to="/stories/$slug" params={{ slug: s.slug }} className="group block">
                <div className="overflow-hidden rounded-[2rem]">
                  <Art v={s.art} className="h-56 w-full transition duration-500 group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-4 text-coral">{s.category} · {s.date_label}</p>
                <h3 className="mt-2 text-xl font-bold group-hover:text-purple">{s.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">04 — Public library & safety</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase md:text-4xl">
              Being seen is power. <span className="font-serif-i normal-case text-pink">Being safe</span> is a right.
            </h2>
            <p className="mt-4 text-cream/80">
              We publish {resources.length} open resources and share public updates while protecting the privacy and locations of our community members.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/resources" className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy transition hover:bg-cream">
              Browse Resources →
            </Link>
            <Link to="/contact" className="rounded-full border border-cream/35 px-6 py-3 text-sm font-bold text-cream transition hover:bg-cream hover:text-navy">
              Media & Press Inquiries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}