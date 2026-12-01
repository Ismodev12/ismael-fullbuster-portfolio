import { testimonials } from "../data/sales.js";
import { Reveal } from "./ui.jsx";

/* Avis clients. Masquée tant que src/data/sales.js → testimonials est vide. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="avis" className="shell pb-24 sm:pb-32">
      <Reveal className="eyebrow text-accent">( Ils m’ont fait confiance )</Reveal>
      <Reveal as="h2" delay={80} className="mt-8 font-display text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.045em]">
        Ce que disent<br />mes <span className="text-accent">clients</span>.
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 100} as="figure" className="flex flex-col rounded-[2rem] border border-bone/10 bg-bone/[0.04] p-7 sm:p-9">
            <span aria-hidden="true" className="font-display text-6xl font-bold leading-none text-accent">“</span>
            <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-bone">{t.quote}</blockquote>
            <figcaption className="mt-8 border-t border-bone/10 pt-5">
              <span className="block font-display font-bold">{t.name}</span>
              <span className="block text-sm text-mist-dim">{t.role}{t.project ? ` · ${t.project}` : ""}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
