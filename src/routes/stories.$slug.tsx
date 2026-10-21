import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Star } from "@/components/site/Arches";
import { stories } from "@/lib/content";

export const Route = createFileRoute("/stories/$slug")({
  loader: ({ params }) => {
    if (!stories.some((s) => s.slug === params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const s = stories.find((x) => x.slug === loaderData?.slug);
    return {
      meta: [
        { title: s ? `${s.title} — Ishema Journal` : "Story — Ishema" },
        { name: "description", content: s?.excerpt ?? "A story from Ishema" },
        { property: "og:title", content: s?.title ?? "Ishema story" },
        { property: "og:description", content: s?.excerpt ?? "A story from Ishema" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Article,
});

function Article() {
  const { slug } = Route.useLoaderData();
  const s = stories.find((x) => x.slug === slug)!;
  const related = stories.filter((x) => x.slug !== slug).slice(0, 3);
  const [copied, setCopied] = useState(false);

  return (
    <article>
      <header className="mx-auto max-w-4xl px-6 pt-36 text-center">
        <Link to="/stories" className="eyebrow link-u text-muted-foreground">← Back to Stories</Link>
        <p className="eyebrow mt-8 text-purple">{s.category} · {s.date}</p>
        <h1 className="animate-rise mt-5 text-4xl font-extrabold md:text-6xl">{s.title}</h1>
        <p className="mt-5 text-sm text-muted-foreground">By the Ishema Collective · Sample article</p>
      </header>
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <img src={s.image} alt="" className="arch-mask h-[520px] w-full object-cover" />
      </div>
      <div className="mx-auto max-w-2xl px-6 py-20 text-lg leading-relaxed">
        <p className="first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-extrabold first-letter:leading-none first-letter:text-coral">
          {s.excerpt} This is a sample article used to demonstrate the reading experience. Real stories will be published by the collective once approved.
        </p>
        <h2 className="mt-12 text-2xl font-bold">Building with care</h2>
        <p className="mt-4">Long-form writing lives here — reflections, community voices and documentation of lived experience, presented with comfortable line lengths and generous spacing.</p>
        <blockquote className="relative my-14 rounded-[2rem] bg-purple p-10 text-cream">
          <Star className="absolute -top-6 -left-4 h-12 w-12 text-gold" />
          <p className="font-serif-i text-3xl leading-snug">“Belonging should never be a privilege.”</p>
        </blockquote>
        <ul className="list-disc space-y-2 pl-6">
          <li>Care as collective practice</li>
          <li>Solidarity across generations</li>
          <li>Joy as resistance</li>
        </ul>
        <div className="mt-14 flex flex-wrap items-center gap-3 border-t pt-8">
          <span className="eyebrow">Share</span>
          <button onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); }} className="rounded-full border border-navy/20 px-4 py-2 text-sm font-semibold hover:bg-navy hover:text-cream">{copied ? "Link copied ✓" : "Copy link"}</button>
          <a href={`https://wa.me/?text=${encodeURIComponent(s.title)}`} target="_blank" rel="noreferrer" className="rounded-full border border-navy/20 px-4 py-2 text-sm font-semibold hover:bg-navy hover:text-cream">WhatsApp</a>
        </div>
      </div>
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-extrabold uppercase">Keep reading</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to="/stories/$slug" params={{ slug: r.slug }} className="group">
                <img src={r.image} alt="" className="h-56 w-full rounded-[2rem] object-cover transition group-hover:rounded-[6rem]" loading="lazy" />
                <p className="eyebrow mt-4 text-coral">{r.category}</p>
                <h3 className="mt-2 text-xl font-bold group-hover:text-purple">{r.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
