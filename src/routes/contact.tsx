import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Art } from "@/components/site/Art";
import { useState, type FormEvent } from "react";
import { Arches } from "@/components/site/Arches";
import { images } from "@/lib/content";
import { submitContactFn } from "@/lib/public.functions";
import { SOCIAL_CHANNELS } from "@/lib/social";
import { SocialIcon } from "@/components/site/SocialIcon";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ishema Feminist Collective" },
      { name: "description", content: "Let's connect with intention. A calm, privacy-conscious way to reach the collective." },
      { property: "og:title", content: "Contact Ishema" },
      { property: "og:description", content: "Let's connect with intention." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const submitContact = useServerFn(submitContactFn);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const er: Record<string, string> = {};
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    const name = String(d.get("name") || "").trim();
    const topic = String(d.get("type") || "General");
    if (!/^\S+@\S+\.\S+$/.test(email)) er["email"] = "Please enter a valid email.";
    if (message.length < 10) er["message"] = "Please write at least a few words.";
    if (!d.get("consent")) er["consent"] = "Please confirm consent so we can reply.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setState("sending");
    try {
      await submitContact({ data: { topic, name, email, message, consent: true } });
      form.reset();
      setState("done");
    } catch (err) {
      setState("idle");
      setErrors({ form: err instanceof Error ? err.message : "Could not send message. Please try again." });
    }
  }

  const field = "w-full rounded-2xl border border-input bg-background px-5 py-4 transition focus:border-purple focus:outline-none";

  return (
    <section className="grain relative min-h-screen overflow-hidden pt-32 pb-24">
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-pink/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-coral">Contact — Privacy first</p>
          <h1 className="animate-rise mt-5 text-4xl font-extrabold uppercase md:text-6xl">Let's connect with <span className="font-serif-i normal-case text-purple">intention.</span></h1>
          <p className="mt-6 text-lg text-muted-foreground">Whether you're seeking community, collaboration or information, we'd love to hear from you. We only ask for what we need to reply.</p>
          <div className="relative mt-12 h-72">
            <Arches className="absolute -top-10 left-0 w-full" />
            <Art v={images.hero1} className={`arch-mask absolute bottom-0 left-1/2 h-60 w-48 -translate-x-1/2 `} />
          </div>
          <div className="mt-8 rounded-[1.5rem] bg-card p-6 text-sm">
            <p className="font-bold">Other ways to reach us</p>
            <p className="mt-2 text-muted-foreground">
              <a href="mailto:info@ishemafeministcollective.org" className="link-u">info@ishemafeministcollective.org</a>
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {SOCIAL_CHANNELS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-u inline-flex items-center gap-2 text-sm"
                  >
                    <SocialIcon id={s.id} className="h-4 w-4" />
                    {s.name} <span className="opacity-70">{s.handle}</span> ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {state === "done" ? (
            <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-[2.5rem] bg-purple p-10 text-center text-cream">
              <p className="font-serif-i text-6xl text-gold">Thank you.</p>
              <p className="mt-4 max-w-sm text-cream/85">Your message has been saved for the Ishema team. We'll respond with care.</p>
              <button onClick={() => setState("idle")} className="mt-8 rounded-full border border-cream/40 px-6 py-3 text-sm font-bold">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5 rounded-[2.5rem] border bg-cream/80 p-8 shadow-xl backdrop-blur md:p-12">
              <fieldset>
                <legend className="eyebrow mb-3">I'm reaching out about</legend>
                <div className="flex flex-wrap gap-2">
                  {["General", "Collaboration", "Media", "Support", "Opportunities"].map((t, i) => (
                    <label key={t} className="cursor-pointer">
                      <input type="radio" name="type" value={t} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="inline-block rounded-full border border-navy/20 px-4 py-2 text-sm font-semibold transition peer-checked:bg-navy peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-purple">{t}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">Name <span className="text-muted-foreground">(optional)</span></label>
                <input id="name" name="name" maxLength={100} className={field} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label>
                <input id="email" name="email" type="email" maxLength={255} aria-invalid={!!errors["email"]} className={field} />
                {errors["email"] && <p className="mt-2 text-sm text-destructive">{errors["email"]}</p>}
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">Message</label>
                <textarea id="message" name="message" rows={5} maxLength={2000} aria-invalid={!!errors["message"]} className={field} />
                {errors["message"] && <p className="mt-2 text-sm text-destructive">{errors["message"]}</p>}
              </div>
              <label className="flex gap-3 text-sm text-muted-foreground">
                <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-purple" />
                I consent to Ishema using these details only to respond to my message. We never ask about your sexual orientation or gender identity here.
              </label>
              {errors["consent"] && <p className="text-sm text-destructive">{errors["consent"]}</p>}
              {errors["form"] && <p className="text-sm font-medium text-destructive">{errors["form"]}</p>}
              <button disabled={state === "sending"} className="w-full rounded-full bg-navy py-4 font-bold text-cream transition hover:bg-purple disabled:opacity-60">
                {state === "sending" ? "Sending…" : "Send message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
