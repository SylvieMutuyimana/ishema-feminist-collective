import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set New Password — Ishema Feminist Collective" },
      { name: "description", content: "Set a new password for your Ishema staff account." },
      { property: "og:title", content: "Reset Password — Ishema" },
      { property: "og:description", content: "Set a new staff password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("type=recovery")) setReady(true);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const { error: err } = await supabase.auth.updateUser({ password });
      if (err) {
        setError(err.message);
        return;
      }
      toast.success("Password updated.");
      await navigate({ to: "/staff", replace: true });
    } finally {
      setBusy(false);
    }
  }

  const field = "w-full rounded-2xl border border-input bg-background px-5 py-3.5 text-sm transition focus:border-purple focus:outline-none";

  return (
    <section className="grain flex min-h-screen items-center justify-center px-6 pt-32 pb-20">
      <div className="w-full max-w-md rounded-[2.5rem] border bg-cream p-8 shadow-xl md:p-10">
        <p className="eyebrow text-coral">Staff Security</p>
        <h1 className="mt-3 text-3xl font-extrabold uppercase">New Password</h1>
        {!ready ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              Open this page from the password reset link sent to your staff email.
            </p>
            <Link to="/auth" className="inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-cream">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-pw" className="mb-1.5 block text-sm font-semibold">New password</label>
              <input id="new-pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="confirm-pw" className="mb-1.5 block text-sm font-semibold">Confirm password</label>
              <input id="confirm-pw" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={field} />
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-full bg-navy py-3.5 text-sm font-bold text-cream transition hover:bg-purple disabled:opacity-60">
              {busy ? "Saving…" : "Save new password"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}