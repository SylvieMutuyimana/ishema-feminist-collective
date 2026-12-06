import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type RoleClient = {
  rpc: (
    fn: "has_role",
    args: { _user_id: string; _role: "admin" | "user" },
  ) => PromiseLike<{ data: boolean | null; error: { message: string } | null }>;
};

async function assertAdmin(supabase: RoleClient, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Forbidden: staff access required.");
}

export const getStaffStatusFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    return {
      isAdmin: Boolean(data),
      email: typeof context.claims["email"] === "string" ? context.claims["email"] : "",
    };
  });

export const recordLoginFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const req = getRequest();
    const cfIp = req?.headers.get("cf-connecting-ip");
    const xff = req?.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const realIp = req?.headers.get("x-real-ip");
    const ip = cfIp || xff || realIp || "Unavailable (local)";
    const userAgent = (req?.headers.get("user-agent") || "Unknown").slice(0, 300);
    const email = typeof context.claims["email"] === "string" ? context.claims["email"] : "";

    await context.supabase.from("login_events").insert({
      user_id: context.userId,
      email,
      ip,
      user_agent: userAgent,
    });

    return { ok: true as const, ip };
  });

export const getDashboardDataFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const [stories, events, resources, opportunities, socialPosts, contacts, logins] = await Promise.all([
      context.supabase.from("stories").select("*").order("created_at", { ascending: false }).limit(100),
      context.supabase.from("events").select("*").order("event_date", { ascending: false }).limit(100),
      context.supabase.from("resources").select("*").order("created_at", { ascending: false }).limit(100),
      context.supabase.from("opportunities").select("*").order("created_at", { ascending: false }).limit(100),
      context.supabase.from("instagram_posts").select("*").order("created_at", { ascending: false }).limit(100),
      context.supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(100),
      context.supabase.from("login_events").select("*").order("created_at", { ascending: false }).limit(50),
    ]);
    return {
      stories: stories.data ?? [],
      events: events.data ?? [],
      resources: resources.data ?? [],
      opportunities: opportunities.data ?? [],
      socialPosts: socialPosts.data ?? [],
      contacts: contacts.data ?? [],
      logins: logins.data ?? [],
    };
  });

const storyInput = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens."),
  title: z.string().trim().min(2).max(200),
  category: z.string().trim().min(1).max(80),
  date_label: z.string().trim().max(60),
  art: z.number().int().min(0).max(4),
  excerpt: z.string().trim().max(500),
  body: z.string().trim().max(20000),
  is_published: z.boolean().optional().default(true),
});

export const saveStoryFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => storyInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const res = id
      ? await context.supabase.from("stories").update(fields).eq("id", id).select("id").single()
      : await context.supabase.from("stories").insert(fields).select("id").single();
    if (res.error) throw new Error(res.error.message);
    return { id: res.data.id };
  });

const eventInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  kind: z.string().trim().min(1).max(60),
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  status: z.enum(["upcoming", "past"]),
  tone: z.enum(["purple", "coral", "blue", "gold", "orange", "navy"]),
  description: z.string().trim().max(1000),
  is_published: z.boolean().optional().default(true),
});

export const saveEventFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => eventInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const res = id
      ? await context.supabase.from("events").update(fields).eq("id", id).select("id").single()
      : await context.supabase.from("events").insert(fields).select("id").single();
    if (res.error) throw new Error(res.error.message);
    return { id: res.data.id };
  });

const resourceInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  type: z.string().trim().min(1).max(60),
  size_label: z.string().trim().max(40),
  tone: z.enum(["purple", "coral", "blue", "gold", "orange", "navy"]),
  description: z.string().trim().max(1000),
  file_url: z.string().trim().max(500),
});

export const saveResourceFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => resourceInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const res = id
      ? await context.supabase.from("resources").update(fields).eq("id", id).select("id").single()
      : await context.supabase.from("resources").insert(fields).select("id").single();
    if (res.error) throw new Error(res.error.message);
    return { id: res.data.id };
  });

const opportunityInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  type: z.string().trim().min(1).max(80),
  deadline: z.string().trim().max(60),
  is_open: z.boolean(),
  details: z.string().trim().max(2000),
  link: z.string().trim().max(500),
});

export const saveOpportunityFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => opportunityInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const res = id
      ? await context.supabase.from("opportunities").update(fields).eq("id", id).select("id").single()
      : await context.supabase.from("opportunities").insert(fields).select("id").single();
    if (res.error) throw new Error(res.error.message);
    return { id: res.data.id };
  });

const socialPostInput = z.object({
  id: z.string().uuid().optional(),
  url: z.string().trim().url("Enter a valid https:// URL.").max(500),
  caption: z.string().trim().max(500),
});

export const saveSocialPostFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => socialPostInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const res = id
      ? await context.supabase.from("instagram_posts").update(fields).eq("id", id).select("id").single()
      : await context.supabase.from("instagram_posts").insert(fields).select("id").single();
    if (res.error) throw new Error(res.error.message);
    return { id: res.data.id };
  });

const deleteInput = z.object({
  table: z.enum(["stories", "events", "resources", "opportunities", "instagram_posts", "contact_submissions"]),
  id: z.string().uuid(),
});

export const deleteItemFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => deleteInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from(data.table).delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });