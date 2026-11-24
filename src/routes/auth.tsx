import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { recordLoginFn } from "@/lib/staff.functions";

const searchSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/auth")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Staff Sign In — Ishema Feminist Collective" },
      { name: "description", content: "Private staff sign-in for the Ishema Feminist Collective content dashboard." },
      { property: "og:title", content: "Staff Sign In — Ishema" },
      { property: "og:description", content: "Private staff dashboard sign-in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StaffAuthPage,
});

function safeRedirectTarget(raw?: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/auth")) {
    return "/staff";
  }
  return raw;
}

function StaffAuthPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const recordLogin = useServerFn(recordLoginFn);
  const [mode, setMode] = useState<"signin" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) {
        void navigate({ to: safeRedirectTarget(redirect), replace: true });
      }
    });
    return () => {
      active = false;
    };
  }, [navigate, redirect]);

  async function handleSignIn(e: FormEvent) {
    e.preventDefault();
    setError("");
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError("Enter both your email and password.");
      return;
    }
    setBusy(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (authError) {
        setError("Incorrect email or password.");
        return;
      }
      try {
        await recordLogin();
      } catch {
        // Non-blocking audit log
      }
      toast.success("Signed in to Ishema Staff.");
      await navigate({ to: safeRedirectTarget(redirect), replace: true });
    } finally {
      setBusy(false);
    }
  }

  async function handleForgot(e: FormEvent) {
    e.preventDefault();
    setError("");
    const cleanEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setError("Please enter a valid staff email address.");
      return;
    }
    setBusy(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) {
        setError(resetError.message);
        return;
      }
      setResetSent(true);
      toast.success("Password reset link sent.");
    } finally {
      setBusy(false);
    }
  }

  const field = "w-full rounded-2xl border border-input bg-background px-5 py-3.5 text-sm transition focus:border-purple focus:outline-none";

  return (
    <section className="grain flex min-h-screen items-center justify-center px-6 pt-32 pb-20">
      <div className="w-full max-w-md rounded-[2.5rem] border bg-cream p-8 shadow-xl md:p-10">
        <p className="eyebrow text-coral">Ishema Staff Area</p>
        <h1 className="mt-3 text-3xl font-extrabold uppercase">
          {mode === "signin" ? "Staff Sign In" : "Reset Password"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "signin"
            ? "Sign in to manage stories, events, resources, opportunities and messages."
            : "Enter your staff email to receive a password reset link."}
        </p>

        {mode === "signin" ? (
          <form onSubmit={handleSignIn} className="mt-7 space-y-4">
            <div>
              <label htmlFor="staff-email" className="mb-1.5 block text-sm font-semibold">Email</label>
              <input
                id="staff-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="info@ishemafeministcollective.org"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="staff-password" className="mb-1.5 block text-sm font-semibold">Password</label>
              <input
                id="staff-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
              />
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-navy py-3.5 text-sm font-bold text-cream transition hover:bg-purple disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in →"}
            </button>
            <button
              type="button"
              onClick={() => { setMode("forgot"); setError(""); setResetSent(false); }}
              className="block w-full pt-2 text-center text-xs font-semibold text-muted-foreground hover:text-navy"
            >
              Forgot password?
            </button>
          </form>
        ) : resetSent ? (
          <div className="mt-7 rounded-2xl bg-purple p-6 text-cream">
            <p className="font-bold">Check your inbox</p>
            <p className="mt-2 text-sm text-cream/85">If an account exists for that email, a reset link has been sent.</p>
            <button
              type="button"
              onClick={() => { setMode("signin"); setResetSent(false); }}
              className="mt-5 rounded-full bg-cream px-5 py-2 text-xs font-bold text-navy"
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <form onSubmit={handleForgot} className="mt-7 space-y-4">
            <div>
              <label htmlFor="reset-email" className="mb-1.5 block text-sm font-semibold">Staff email</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
              />
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-navy py-3.5 text-sm font-bold text-cream transition hover:bg-purple disabled:opacity-60"
            >
              {busy ? "Sending…" : "Send reset link"}
            </button>
            <button
              type="button"
              onClick={() => { setMode("signin"); setError(""); }}
              className="block w-full pt-2 text-center text-xs font-semibold text-muted-foreground hover:text-navy"
            >
              Back to sign in
            </button>
          </form>
        )}
      </div>
    </section>
  );
}