import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { localApi } from "@/lib/local-api";
import { Button } from "@/components/ui/button";
import { PublishWebsite } from "@/components/staff/PublishWebsite";
import {
  deleteItemFn,
  getDashboardDataFn,
  getStaffStatusFn,
  saveEventFn,
  saveOpportunityFn,
  saveResourceFn,
  saveSocialPostFn,
  saveStoryFn,
} from "@/lib/staff.functions";
import {
  EventEditor,
  OpportunityEditor,
  ResourceEditor,
  SocialPostEditor,
  StoryEditor,
} from "@/components/staff/StaffEditors";

export const Route = createFileRoute("/staff")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Staff Dashboard — Ishema Feminist Collective" },
      { name: "description", content: "Manage stories, events, resources, opportunities, social posts and messages." },
      { property: "og:title", content: "Staff Dashboard — Ishema" },
      { property: "og:description", content: "Staff content management dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StaffDashboard,
});

type Tab = "stories" | "events" | "resources" | "opportunities" | "social" | "messages" | "logins";

function StaffDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("stories");
  const [editing, setEditing] = useState<{ kind: Tab; item: unknown | null } | null>(null);

  const fetchStatus = getStaffStatusFn;
  const fetchDashboard = getDashboardDataFn;
  const saveStory = saveStoryFn;
  const saveEvent = saveEventFn;
  const saveResource = saveResourceFn;
  const saveOpportunity = saveOpportunityFn;
  const saveSocialPost = saveSocialPostFn;
  const deleteItem = deleteItemFn;

  const statusQ = useQuery({ queryKey: ["staff-status"], queryFn: () => fetchStatus() });
  const dataQ = useQuery({
    queryKey: ["staff-dashboard"],
    queryFn: () => fetchDashboard(),
    enabled: Boolean(statusQ.data?.isAdmin),
  });

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await localApi("logout", {});
    await navigate({ to: "/auth", replace: true });
  }

  async function refreshAll() {
    setEditing(null);
    await queryClient.invalidateQueries({ queryKey: ["publication-status"] });
    await queryClient.invalidateQueries({ queryKey: ["site-content"] });
    await queryClient.invalidateQueries({ queryKey: ["staff-dashboard"] });
    await queryClient.invalidateQueries({ queryKey: ["stories"] });
    await queryClient.invalidateQueries({ queryKey: ["story"] });
    await queryClient.invalidateQueries({ queryKey: ["events"] });
    await queryClient.invalidateQueries({ queryKey: ["resources"] });
    await queryClient.invalidateQueries({ queryKey: ["opportunities"] });
    await queryClient.invalidateQueries({ queryKey: ["instagram_posts"] });
  }

  async function remove(table: "stories" | "events" | "resources" | "opportunities" | "instagram_posts" | "contact_submissions", id: string) {
    if (!window.confirm("Remove this entry permanently?")) return;
    try {
      await deleteItem({ data: { table, id } });
      toast.success("Removed.");
      await refreshAll();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete entry.");
    }
  }

  if (statusQ.isPending) {
    return <section className="mx-auto max-w-6xl px-6 pt-36 pb-24 text-muted-foreground">Loading staff access…</section>;
  }

  if (!statusQ.data?.isAdmin) {
    return (
      <section className="mx-auto max-w-xl px-6 pt-36 pb-24 text-center">
        <h1 className="text-3xl font-extrabold uppercase">Staff access required</h1>
        <p className="mt-3 text-muted-foreground">Signed in as {statusQ.data?.email || "unknown account"}, which does not have staff permission.</p>
        <Button className="mt-6" asChild><Link to="/auth">Staff sign in</Link></Button>
      </section>
    );
  }

  const d = dataQ.data;
  const tabs: { id: Tab; label: string; count: number | undefined }[] = [
    { id: "stories", label: "Stories", count: d?.stories.length },
    { id: "events", label: "Events", count: d?.events.length },
    { id: "resources", label: "Resources", count: d?.resources.length },
    { id: "opportunities", label: "Opportunities", count: d?.opportunities.length },
    { id: "social", label: "Social / IG", count: d?.socialPosts.length },
    { id: "messages", label: "Messages", count: d?.contacts.length },
    { id: "logins", label: "Login IPs", count: d?.logins.length },
  ];

  return (
    <section className="min-h-screen bg-background pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6">
          <div>
            <p className="eyebrow text-coral">Ishema Staff Dashboard</p>
            <h1 className="mt-2 text-3xl font-extrabold uppercase md:text-4xl">Content & Inbox</h1>
            <p className="mt-1 text-sm text-muted-foreground">Signed in as {statusQ.data.email}</p>
          </div>
          <button onClick={handleSignOut} className="rounded-full border border-navy/25 px-5 py-2.5 text-sm font-bold transition hover:bg-navy hover:text-cream">
            Sign out
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-b pb-6">
          <PublishWebsite />
          <Button asChild><Link to="/">Edit the website</Link></Button>
          <Button variant="outline" asChild><Link to="/reset-password">Change password</Link></Button>
          <Button variant="outline" asChild><a href="/api/local/export" download>Download content backup</a></Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setEditing(null); }}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${tab === t.id ? "bg-navy text-cream" : "border border-navy/15 bg-cream hover:bg-card"}`}
            >
              {t.label}{typeof t.count === "number" ? ` (${t.count})` : ""}
            </button>
          ))}
        </div>

        {dataQ.isPending || !d ? (
          <p className="mt-10 text-muted-foreground">Loading entries…</p>
        ) : (
          <div className="mt-8 space-y-6">
            {tab === "stories" && (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Stories</h2>
                  <button onClick={() => setEditing({ kind: "stories", item: null })} className="rounded-full bg-purple px-5 py-2 text-sm font-bold text-cream">+ Add story</button>
                </div>
                {editing?.kind === "stories" && (
                  <StoryEditor
                    initial={(editing.item as Parameters<typeof StoryEditor>[0]["initial"]) ?? null}
                    onCancel={() => setEditing(null)}
                    onSave={async (v) => { await saveStory({ data: v }); toast.success("Story saved."); await refreshAll(); }}
                  />
                )}
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.stories.map((s) => (
                    <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-bold">
                          {s.title}
                          {!s.is_published && <span className="ml-2 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">Draft</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">{s.category} · {s.date_label || "No date"} · /stories/{s.slug}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing({ kind: "stories", item: s })} className="rounded-full border px-3.5 py-1.5 text-xs font-bold">Edit</button>
                        <button onClick={() => remove("stories", s.id)} className="rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === "events" && (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Events</h2>
                  <button onClick={() => setEditing({ kind: "events", item: null })} className="rounded-full bg-purple px-5 py-2 text-sm font-bold text-cream">+ Add event</button>
                </div>
                {editing?.kind === "events" && (
                  <EventEditor
                    initial={(editing.item as Parameters<typeof EventEditor>[0]["initial"]) ?? null}
                    onCancel={() => setEditing(null)}
                    onSave={async (v) => { await saveEvent({ data: v }); toast.success("Event saved."); await refreshAll(); }}
                  />
                )}
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.events.map((ev) => (
                    <div key={ev.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-bold">
                          {ev.title}
                          {!ev.is_published && <span className="ml-2 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">Draft</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">{ev.kind} · {ev.event_date} · {ev.status}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing({ kind: "events", item: ev })} className="rounded-full border px-3.5 py-1.5 text-xs font-bold">Edit</button>
                        <button onClick={() => remove("events", ev.id)} className="rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === "resources" && (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Resources</h2>
                  <button onClick={() => setEditing({ kind: "resources", item: null })} className="rounded-full bg-purple px-5 py-2 text-sm font-bold text-cream">+ Add resource</button>
                </div>
                {editing?.kind === "resources" && (
                  <ResourceEditor
                    initial={(editing.item as Parameters<typeof ResourceEditor>[0]["initial"]) ?? null}
                    onCancel={() => setEditing(null)}
                    onSave={async (v) => { await saveResource({ data: v }); toast.success("Resource saved."); await refreshAll(); }}
                  />
                )}
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.resources.map((r) => (
                    <div key={r.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-bold">{r.title}</p>
                        <p className="text-xs text-muted-foreground">{r.type} · {r.size_label || "Document"}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing({ kind: "resources", item: r })} className="rounded-full border px-3.5 py-1.5 text-xs font-bold">Edit</button>
                        <button onClick={() => remove("resources", r.id)} className="rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === "opportunities" && (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Opportunities</h2>
                  <button onClick={() => setEditing({ kind: "opportunities", item: null })} className="rounded-full bg-purple px-5 py-2 text-sm font-bold text-cream">+ Add opportunity</button>
                </div>
                {editing?.kind === "opportunities" && (
                  <OpportunityEditor
                    initial={(editing.item as Parameters<typeof OpportunityEditor>[0]["initial"]) ?? null}
                    onCancel={() => setEditing(null)}
                    onSave={async (v) => { await saveOpportunity({ data: v }); toast.success("Opportunity saved."); await refreshAll(); }}
                  />
                )}
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.opportunities.map((o) => (
                    <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-bold">{o.title}</p>
                        <p className="text-xs text-muted-foreground">{o.type} · {o.is_open ? "Open" : "Closed"} · Deadline {o.deadline || "—"}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing({ kind: "opportunities", item: o })} className="rounded-full border px-3.5 py-1.5 text-xs font-bold">Edit</button>
                        <button onClick={() => remove("opportunities", o.id)} className="rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === "social" && (
              <>
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold">Featured Instagram & Social Posts</h2>
                    <p className="text-xs text-muted-foreground">Posts added here appear on the Home page and Online Visibility page and link straight to your social media.</p>
                  </div>
                  <button onClick={() => setEditing({ kind: "social", item: null })} className="rounded-full bg-purple px-5 py-2 text-sm font-bold text-cream">+ Add post</button>
                </div>
                {editing?.kind === "social" && (
                  <SocialPostEditor
                    initial={(editing.item as Parameters<typeof SocialPostEditor>[0]["initial"]) ?? null}
                    onCancel={() => setEditing(null)}
                    onSave={async (v) => { await saveSocialPost({ data: v }); toast.success("Social post saved."); await refreshAll(); }}
                  />
                )}
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.socialPosts.length === 0 ? (
                    <p className="p-6 text-sm text-muted-foreground">No featured posts added yet. Paste any Instagram post URL to showcase it alongside your @ishema_feminist preview.</p>
                  ) : d.socialPosts.map((p) => (
                    <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{p.caption || p.url}</p>
                        <a href={p.url} target="_blank" rel="noreferrer noopener" className="text-xs text-purple underline">{p.url}</a>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing({ kind: "social", item: p })} className="rounded-full border px-3.5 py-1.5 text-xs font-bold">Edit</button>
                        <button onClick={() => remove("instagram_posts", p.id)} className="rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === "messages" && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Contact Form Messages</h2>
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.contacts.length === 0 ? (
                    <p className="p-6 text-sm text-muted-foreground">No messages received yet.</p>
                  ) : d.contacts.map((m) => (
                    <div key={m.id} className="space-y-2 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-navy">{m.topic}</span>
                          <span className="font-bold">{m.name || "Anonymous"}</span>
                          <a href={`mailto:${m.email}`} className="text-sm text-purple underline">{m.email}</a>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()}</span>
                          <button onClick={() => remove("contact_submissions", m.id)} className="text-xs font-bold text-destructive">Delete</button>
                        </div>
                      </div>
                      <p className="whitespace-pre-wrap text-sm">{m.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "logins" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold">Staff Login Activity</h2>
                  <p className="text-xs text-muted-foreground">Staff sign-ins are saved locally with their IP address and time. No automatic email service is connected.</p>
                </div>
                <div className="divide-y rounded-2xl border bg-cream">
                  {d.logins.length === 0 ? (
                    <p className="p-6 text-sm text-muted-foreground">No logins recorded yet.</p>
                  ) : d.logins.map((l) => (
                    <div key={l.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
                      <div>
                        <p className="font-bold">{l.email || "Staff"} · <span className="text-purple">IP: {l.ip}</span></p>
                        <p className="max-w-xl truncate text-xs text-muted-foreground">{l.user_agent}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{new Date(l.created_at).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}