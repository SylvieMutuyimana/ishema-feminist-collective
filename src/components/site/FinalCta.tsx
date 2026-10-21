import { Link } from "@tanstack/react-router";
import { Arches } from "./Arches";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="grain relative overflow-hidden bg-dawn py-32 text-cream">
      <Arches className="absolute -bottom-24 left-1/2 w-[1100px] max-w-none -translate-x-1/2 opacity-30 mix-blend-overlay" />
      <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-extrabold uppercase md:text-6xl">A more affirming future is <span className="font-serif-i normal-case">collective work.</span></h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-cream/90">Connection, care, and meaningful change begin with what we build together.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="rounded-full bg-navy px-7 py-4 text-sm font-bold transition hover:bg-cream hover:text-navy">Get In Touch</Link>
          <Link to="/work" className="rounded-full border-2 border-cream px-7 py-4 text-sm font-bold transition hover:bg-cream hover:text-navy">Explore Our Work</Link>
        </div>
      </Reveal>
    </section>
  );
}
