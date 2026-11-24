import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Art } from "@/components/site/Art";
import { useState } from "react";
import { Star } from "@/components/site/Arches";
import { storyQueryOptions } from "@/lib/public.functions";

export const Route = createFileRoute("/stories/$slug")({
  loader: async ({ context, params }) => {
    const res = await context.queryClient.ensureQueryData(storyQueryOptions(params.slug));
    if (!res.story) throw notFound();
    return { title: res.story.title, excerpt: res.story.excerpt };
  },
  head: ({ loaderData }) => {
    return {
      meta: [
        { title: loaderData ? `${loaderData.title} — Ishema Journal` : "Story — Ishema" },
        { name: "description", content: loaderData?.excerpt || "A story from Ishema" },
        { property: "og:title", content: loaderData?.title || "Ishema story" },
        { property: "og:description", content: loaderData?.excerpt || "A story from Ishema" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Article,
});

function Article() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(storyQueryOptions(slug));
  const s = data.story;
  const related = data.related;
  const [copied, setCopied] = useState(false);
  if (!s) return null;
  const paragraphs = s.body.trim() ? s.body.split(/\n\s*\n/).filter(Boolean) : [];

  return (
    <article>
      <header className="mx-auto max-w-4xl px-6 pt-36 text-center">
        <Link to="/stories" className="eyebrow link-u text-muted-foreground">← Back to Stories</Link>
        <p className="eyebrow mt-8 text-purple">{s.category} · {s.date_label}</p>
        <h1 className="animate-rise mt-5 text-4xl font-extrabold md:text-6xl">{s.title}</h1>
        <p className="mt-5 text-sm text-muted-foreground">By the Ishema Collective</p>
      </header>
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <Art v={s.art} className={`arch-mask h-[520px] w-full `} />
      </div>
      <div className="mx-auto max-w-2xl px-6 py-20 text-lg leading-relaxed">
        <p className="first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-extrabold first-letter:leading-none first-letter:text-coral">
          {s.excerpt}
        </p>
        {paragraphs.length > 0 ? (
          paragraphs.map((p, idx) => <p key={idx} className="mt-6 whitespace-pre-line">{p}</p>)
        ) : (
          <p className="mt-6 text-muted-foreground">Full editorial reflection published by the Ishema Feminist Collective.</p>
        )}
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
              <Link key={r.id} to="/stories/$slug" params={{ slug: r.slug }} className="group">
                <Art v={r.art} className={`h-56 w-full rounded-[2rem]  transition group-hover:rounded-[6rem]`} />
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
