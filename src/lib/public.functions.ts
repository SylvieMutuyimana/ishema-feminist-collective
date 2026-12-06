import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

function createPublicSupabase() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Missing backend configuration.");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getStoriesFn = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("stories")
    .select("id, slug, title, category, date_label, art, excerpt, body, created_at")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getStoryBySlugFn = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => z.object({ slug: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const sb = createPublicSupabase();
    const { data: story, error } = await sb
      .from("stories")
      .select("id, slug, title, category, date_label, art, excerpt, body, created_at")
      .eq("slug", data.slug)
      .eq("is_published", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    const { data: related } = await sb
      .from("stories")
      .select("id, slug, title, category, date_label, art, excerpt")
      .neq("slug", data.slug)
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(3);
    return { story: story ?? null, related: related ?? [] };
  });

export const getEventsFn = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("events")
    .select("id, title, kind, event_date, status, tone, description, created_at")
    .eq("is_published", true)
    .order("event_date", { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getResourcesFn = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("resources")
    .select("id, title, type, size_label, tone, description, file_url, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getOpportunitiesFn = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("opportunities")
    .select("id, title, type, deadline, is_open, details, link, created_at")
    .order("is_open", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getSocialPostsFn = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("instagram_posts")
    .select("id, url, caption, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

const contactSchema = z.object({
  topic: z.string().trim().min(1).max(60),
  name: z.string().trim().max(100).optional().default(""),
  email: z.string().trim().email("Please enter a valid email.").max(255),
  message: z.string().trim().min(10, "Please write at least a few words.").max(2000),
  consent: z.literal(true, { message: "Please confirm consent so we can reply." }),
});

export const submitContactFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        topic: data.topic,
        name: data.name,
        email: data.email,
        message: data.message,
      })
      .select("id")
      .single();
    if (error) throw new Error("We couldn't save your message right now. Please try again.");
    return { ok: true as const, id: row.id };
  });

export const storiesQueryOptions = () =>
  queryOptions({ queryKey: ["stories"], queryFn: () => getStoriesFn() });

export const storyQueryOptions = (slug: string) =>
  queryOptions({ queryKey: ["story", slug], queryFn: () => getStoryBySlugFn({ data: { slug } }) });

export const eventsQueryOptions = () =>
  queryOptions({ queryKey: ["events"], queryFn: () => getEventsFn() });

export const resourcesQueryOptions = () =>
  queryOptions({ queryKey: ["resources"], queryFn: () => getResourcesFn() });

export const opportunitiesQueryOptions = () =>
  queryOptions({ queryKey: ["opportunities"], queryFn: () => getOpportunitiesFn() });

export const socialPostsQueryOptions = () =>
  queryOptions({ queryKey: ["instagram_posts"], queryFn: () => getSocialPostsFn() });