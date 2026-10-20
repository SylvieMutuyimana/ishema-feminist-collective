import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/ifc_logo.jpg.asset.json";
import { Arches } from "./Arches";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Our Work" },
  { to: "/stories", label: "Stories" },
  { to: "/resources", label: "Resources" },
  { to: "/events", label: "Events" },
  { to: "/opportunities", label: "Opportunities" },
] as const;

export function Logo({ className = "h-12" }: { className?: string }) {
  return <img src={logo.url} alt="Ishema Feminist Collective" className={`${className} w-auto mix-blend-multiply`} />;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 transition-all duration-500 md:px-6 ${scrolled ? "mx-3 border bg-cream/90 shadow-lg backdrop-blur md:mx-auto" : ""}`}>
          <Link to="/" aria-label="Ishema home" className="shrink-0 rounded-full bg-cream px-2">
            <Logo className="h-11" />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.slice(1).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-navy/5"
                activeProps={{ className: "bg-navy/5 text-purple" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-purple sm:inline-flex">
              Connect With Us →
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="rounded-full border border-navy/20 bg-cream px-4 py-2.5 text-sm font-bold lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] overflow-hidden bg-navy text-cream transition-[clip-path] duration-700 ${open ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0)]"}`}
      >
        <Arches className="absolute -bottom-10 -right-20 w-[130%] max-w-none opacity-30" />
        <div className="relative flex h-full flex-col p-6">
          <div className="flex justify-between">
            <span className="eyebrow text-gold">Ishema ✳ Menu</span>
            <button onClick={() => setOpen(false)} className="rounded-full border border-cream/30 px-4 py-2 text-sm font-bold">Close</button>
          </div>
          <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
            {[...nav, { to: "/contact", label: "Contact" } as const].map((n, i) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-4xl font-bold transition hover:translate-x-2 hover:text-gold">
                <span className="font-serif-i mr-3 text-base text-pink">0{i + 1}</span>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-cream">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded-2xl bg-cream p-3"><Logo className="h-16" /></div>
            <p className="mt-6 max-w-sm text-cream/75">
              A Rwanda-based feminist movement grounded in the lives, cultures and aspirations of LBQGNC individuals.
            </p>
            <p className="mt-4 text-sm text-cream/60">Fiscally hosted by Blossom Bridge Initiative (BBI).</p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to} className="link-u">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow text-gold">Reach us</p>
            <ul className="mt-4 space-y-2 text-cream/80">
              <li>hello@ishema.example <span className="text-xs text-cream/50">(placeholder)</span></li>
              <li>Kigali, Rwanda</li>
              <li className="flex gap-4 pt-2">
                {["Instagram", "X", "LinkedIn"].map((s) => (
                  <a key={s} href="#" className="link-u text-sm">{s}</a>
                ))}
              </li>
            </ul>
          </div>
        </div>
        <p className="font-display mt-20 text-center text-[13vw] font-extrabold leading-none tracking-tighter text-dawn md:text-[9rem]">ishema.</p>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Ishema Feminist Collective</span>
          <Link to="/contact" className="link-u">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro, tone = "bg-cream", children }: { eyebrow: string; title: ReactNode; intro?: string; tone?: string; children?: ReactNode }) {
  return (
    <section className={`grain relative overflow-hidden pt-36 pb-20 md:pt-44 ${tone}`}>
      <Arches className="pointer-events-none absolute -right-24 -bottom-8 w-[560px] opacity-90 md:-right-10" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="animate-rise mt-5 max-w-4xl text-4xl font-extrabold uppercase md:text-6xl">{title}</h1>
        {intro && <p className="animate-rise mt-6 max-w-xl text-lg opacity-80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
