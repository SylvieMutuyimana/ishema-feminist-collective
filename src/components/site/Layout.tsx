import { Link } from "@tanstack/react-router";
import { Art } from "@/components/site/Art";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/ifc_logo.jpg.asset.json";
import { Arches } from "./Arches";
import { images } from "@/lib/content";
import { SOCIAL_CHANNELS } from "@/lib/social";
import { SocialIcon } from "@/components/site/SocialIcon";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Our Work" },
  { to: "/stories", label: "Stories" },
  { to: "/resources", label: "Resources" },
  { to: "/events", label: "Events" },
  { to: "/opportunities", label: "Opportunities" },
  { to: "/visibility", label: "Online Visibility" },
] as const;

export function Logo({ className = "h-12" }: { className?: string }) {
  return <img src={logo.url} alt="Ishema Feminist Collective" className={`${className} w-auto mix-blend-multiply`} />;
}

const menuImages = [images.hero1, images.portrait, images.community, images.joy, images.mentor, images.hero1, images.community, images.portrait];
const menuTones = ["text-coral", "text-gold", "text-pink", "text-gold", "text-coral", "text-pink", "text-gold", "text-coral"];

export function SiteHeader({ isSignedIn = false }: { isSignedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const all = [...nav, { to: "/donate", label: "Donate" } as const, { to: "/contact", label: "Contact" } as const];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
        <div className="mx-auto flex max-w-7xl items-stretch gap-2">
          <Link to="/" aria-label="Ishema home" className={`flex items-center rounded-[1.4rem] border border-navy/10 bg-cream px-3 shadow-sm transition-all duration-500 ${scrolled ? "py-0" : "py-0"}`}>
            <Logo className={scrolled ? "h-11" : "h-14"} />
          </Link>
          <div className={`hidden flex-1 items-center overflow-hidden rounded-[1.4rem] bg-navy text-cream transition-all duration-500 md:flex ${scrolled ? "opacity-100" : "opacity-95"}`}>
            <span className="eyebrow shrink-0 border-r border-cream/15 px-5 text-gold">Now ✳</span>
            <div className="overflow-hidden">
              <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-sm">
                {[0, 1].map((k) => (
                  <span key={k} className="flex gap-10">
                    <span>An LBQGNC feminist movement rooted in Rwanda</span>
                    <span className="font-serif-i text-pink">care · solidarity · joy</span>
                    <span>Kigali · North · West · South · East</span>
                    <span className="font-serif-i text-gold">belonging is not a privilege</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <Link to="/contact" className="ml-auto hidden items-center rounded-[1.4rem] bg-gold px-5 text-sm font-bold text-navy transition hover:bg-coral hover:text-cream sm:flex md:ml-0">
            Connect With Us
          </Link>
          <Link to="/donate" className="hidden items-center rounded-[1.4rem] bg-coral px-5 text-sm font-bold text-cream transition hover:bg-gold hover:text-navy lg:flex">
            Donate
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="group ml-auto flex items-center gap-3 rounded-[1.4rem] bg-purple py-2 pr-5 pl-3 text-sm font-bold text-cream transition hover:bg-coral sm:ml-0"
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span className="relative h-8 w-8">
              <Arches className="absolute inset-0 transition duration-500 group-hover:rotate-12" />
            </span>
            Menu
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-[60] overflow-hidden bg-navy text-cream transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "[clip-path:circle(150%_at_95%_4%)]" : "pointer-events-none [clip-path:circle(0%_at_95%_4%)]"}`}
      >
        <div className="grain absolute inset-0" />
        <Arches className="absolute -bottom-16 -left-24 w-[700px] max-w-none opacity-25" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col p-6 md:p-10">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-gold">Ishema ✳ Index</span>
            <button onClick={() => setOpen(false)} className="rounded-full border border-cream/30 px-5 py-2 text-sm font-bold transition hover:bg-cream hover:text-navy">Close ✕</button>
          </div>
          <div className="mt-8 grid flex-1 items-center gap-10 overflow-y-auto lg:grid-cols-12">
            <nav className="flex flex-col lg:col-span-7" aria-label="Main">
              {all.map((n, i) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className="group flex items-baseline gap-4 border-b border-cream/10 py-2 font-display text-3xl font-bold uppercase transition md:text-[2.6rem]"
                  activeOptions={{ exact: n.to === "/" }}
                  activeProps={{ className: "text-gold" }}
                >
                  <span className={`font-serif-i text-sm normal-case ${menuTones[i % menuTones.length]}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition duration-300 group-hover:translate-x-3 group-hover:italic">{n.label}</span>
                  <span className="ml-auto text-lg opacity-0 transition group-hover:opacity-100">↗</span>
                </Link>
              )).flatMap((el, i) => all[i]?.to === "/about" ? [el, (
                <Link key="team" to="/about/team" onClick={() => setOpen(false)} className="flex items-center gap-3 border-b border-cream/10 py-2 pl-10 text-base font-bold uppercase tracking-wide text-cream/80 transition hover:text-gold" activeProps={{ className: "text-gold" }}>
                  <span className="text-pink">↳</span> Our Team
                </Link>
              )] : [el])}
              <Link
                to={isSignedIn ? "/staff" : "/auth"}
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-cream/25 px-5 py-2 text-xs font-bold uppercase tracking-widest text-gold transition hover:bg-cream hover:text-navy"
              >
                {isSignedIn ? "Staff Dashboard →" : "Staff Sign In →"}
              </Link>
            </nav>
            <div className="relative hidden h-[480px] lg:col-span-5 lg:block">
              {menuImages.map((src, i) => (
                <Art key={i} v={src} className={`arch-mask absolute inset-0 h-full w-full  transition duration-700 ${hover % menuImages.length === i ? "scale-100 opacity-100" : "scale-95 opacity-0"}`} />
              ))}
              <span className="absolute -bottom-4 -left-4 rounded-full bg-coral px-5 py-2 text-xs font-bold uppercase tracking-widest">Rooted ✳ Rising</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ isSignedIn = false }: { isSignedIn?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-navy text-cream">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded-2xl bg-cream p-3"><Logo className="h-16" /></div>
            <p className="mt-6 max-w-sm text-cream/75">
              A Rwanda-based feminist movement grounded in the lives, cultures and aspirations of LBQGNC individuals.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to} className="link-u">{n.label}</Link></li>
              ))}
              <li><Link to="/about/team" className="link-u">Our Team</Link></li>
              <li><Link to="/donate" className="link-u text-gold">Donate</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow text-gold">Reach us</p>
            <ul className="mt-4 space-y-2 text-cream/80">
              <li><a href="mailto:info@ishemafeministcollective.org" className="link-u">info@ishemafeministcollective.org</a></li>
              <li>Kigali, Rwanda</li>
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
        <p className="font-display mt-20 text-center text-[13vw] font-extrabold leading-none tracking-tighter text-dawn md:text-[9rem]">ishema.</p>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Ishema Feminist Collective</span>
          <div className="flex items-center gap-5">
            <Link to={isSignedIn ? "/staff" : "/auth"} className="link-u text-gold">
              {isSignedIn ? "Staff Dashboard" : "Staff Sign In"}
            </Link>
            <Link to="/contact" className="link-u">Privacy Policy</Link>
          </div>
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
