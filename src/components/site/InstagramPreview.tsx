import { Link } from "@tanstack/react-router";
import { ExternalLink, Instagram } from "lucide-react";
import {
  INSTAGRAM_EMBED_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  getInstagramPostEmbedUrl,
  isSafeHttpUrl,
} from "@/lib/social";

export interface SocialPostItem {
  id: string;
  url: string;
  caption: string;
  created_at: string;
}

export function InstagramPreviewSection({
  posts,
  compact = false,
}: {
  posts: SocialPostItem[];
  compact?: boolean;
}) {
  const shown = compact ? posts.slice(0, 3) : posts;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between rounded-[2rem] border border-navy/10 bg-cream p-6 shadow-sm lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral text-cream">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold leading-tight">{INSTAGRAM_HANDLE}</p>
                <p className="text-xs text-muted-foreground">Instagram · Official feed</p>
              </div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-cream transition hover:bg-purple"
            >
              Follow <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-navy/10 bg-background">
            <iframe
              title="Instagram preview for @ishema_feminist"
              src={INSTAGRAM_EMBED_URL}
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
          <span>Preview of our Instagram profile.</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="link-u font-bold text-navy"
          >
            Open on Instagram ↗
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 lg:col-span-7">
        {shown.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {shown.map((post) => {
              const embedUrl = getInstagramPostEmbedUrl(post.url);
              const href = isSafeHttpUrl(post.url) ? post.url : INSTAGRAM_URL;
              return (
                <div
                  key={post.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-navy/10 bg-cream p-5 shadow-sm"
                >
                  {embedUrl ? (
                    <div className="overflow-hidden rounded-xl border border-navy/10 bg-background">
                      <iframe
                        title={post.caption || "Instagram post preview"}
                        src={embedUrl}
                        className="h-[360px] w-full border-0"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[160px] flex-col justify-between rounded-xl bg-purple p-5 text-cream">
                      <span className="eyebrow text-gold">{INSTAGRAM_HANDLE}</span>
                      <p className="mt-3 text-base font-semibold leading-snug">
                        {post.caption || "See our latest community update on social media."}
                      </p>
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    {embedUrl && post.caption ? (
                      <p className="line-clamp-2 text-sm text-muted-foreground">{post.caption}</p>
                    ) : (
                      <span className="text-xs text-muted-foreground">Featured post</span>
                    )}
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="shrink-0 rounded-full border border-navy/20 px-4 py-1.5 text-xs font-bold text-navy transition hover:bg-navy hover:text-cream"
                    >
                      View post ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between rounded-[2rem] bg-purple p-8 text-cream md:p-10">
            <div>
              <p className="eyebrow text-gold">Stay connected · {INSTAGRAM_HANDLE}</p>
              <h3 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
                Community moments, awareness campaigns & feminist{" "}
                <span className="font-serif-i normal-case text-gold">joy.</span>
              </h3>
              <p className="mt-4 max-w-lg text-cream/85">
                Follow our Instagram for updates from across Rwanda — health awareness, solidarity messages, reflections and community announcements.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy transition hover:bg-cream"
              >
                Visit {INSTAGRAM_HANDLE} ↗
              </a>
              {compact && (
                <Link
                  to="/visibility"
                  className="inline-flex items-center rounded-full border border-cream/40 px-6 py-3 text-sm font-bold text-cream transition hover:bg-cream hover:text-navy"
                >
                  Online Visibility →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}