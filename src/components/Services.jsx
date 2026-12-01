import { journey, services } from "../data/services.js";
import { Arrow, Reveal } from "./ui.jsx";

/* Ouvre l'onglet correspondant dans la section Tarifs (voir Pricing.jsx), puis y descend. */
export function showPricing(tab) {
  window.dispatchEvent(new CustomEvent("pricing-tab", { detail: { tab } }));
  document.getElementById("tarifs")?.scrollIntoView({ behavior: "smooth" });
}

const icons = {
  site: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  funnel: <><path d="M3 4h18l-7 8v6l-4 2v-8L3 4Z" /></>,
  seo: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8M8 11l2 2 3.5-4" /></>,
  app: <><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><path d="M17.25 13.5v7.5M13.5 17.25H21" /></>,
};

/* Trois ambiances de cartes, dans l'esprit du reste du site. */
const looks = [
  { card: "bg-bone text-ink", muted: "text-moss", ico: "bg-ink text-accent", dot: "bg-ink text-accent", link: "text-ink" },
  { card: "bg-accent text-ink", muted: "text-ink/70", ico: "bg-ink text-accent", dot: "bg-ink text-accent", link: "text-ink" },
  { card: "border border-bone/10 bg-bone/[0.04] text-bone", muted: "text-mist", ico: "bg-accent text-ink", dot: "bg-accent text-ink", link: "text-accent" },
  { card: "border border-bone/10 bg-[#141414] text-bone", muted: "text-mist", ico: "bg-bone text-ink", dot: "bg-bone text-ink", link: "text-accent" },
];
// Disposition « bento » : largeurs alternées sur grand écran.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Services() {
  return (
    <section id="services" className="shell scroll-mt-28 py-24 sm:py-32">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal className="eyebrow text-accent">( Services )</Reveal>
          <Reveal as="h2" delay={80} className="mt-8 font-display text-[clamp(2.4rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Tout ce qui vous ramène des clients, <span className="text-accent">au même endroit.</span>
          </Reveal>
        </div>
        <Reveal delay={140} className="text-lg leading-relaxed text-mist lg:col-span-5 lg:pb-3">
          Fini le développeur d’un côté, le spécialiste du tunnel de l’autre et le référenceur qu’on ne joint jamais.
          <span className="text-bone"> Un seul interlocuteur, une seule stratégie</span>, et des outils qui travaillent ensemble.
        </Reveal>
      </div>

      {/* Le parcours client : de la recherche Google jusqu'au paiement */}
      <Reveal delay={100} className="mt-14 sm:mt-16">
        <ol className="relative grid gap-3 rounded-[2rem] border border-bone/10 bg-bone/[0.03] p-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:p-2">
          {journey.map((s, i) => (
            <li key={s.n} className="group relative flex items-center gap-4 rounded-[1.5rem] px-5 py-5 transition-colors duration-500 hover:bg-bone/[0.05] lg:px-6">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-bold transition-transform duration-500 group-hover:scale-110 ${i === journey.length - 1 ? "bg-accent text-ink" : "bg-bone/10 text-accent"}`}>{s.n}</span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-bold leading-tight">{s.title}</span>
                <span className="block text-sm text-mist-dim">{s.by}</span>
              </span>
              {i < journey.length - 1 && (
                <Arrow className="absolute right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 rotate-45 text-accent/60 lg:block" />
              )}
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Les services */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {services.map((s, i) => {
          const l = looks[i % looks.length];
          return (
            <Reveal key={s.id} delay={i * 90} className={spans[i % spans.length]}>
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-10 ${l.card}`}>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.2em] -right-[0.05em] select-none font-display text-[9rem] font-bold leading-none tracking-[-0.06em] opacity-[0.06] sm:text-[12rem]">0{i + 1}</span>
                <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 ${l.ico}`}>
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[s.icon]}</svg>
                </span>
                <h3 className="mt-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h3>
                <p className={`mt-3 max-w-md text-lg leading-relaxed ${l.muted}`}>{s.pitch}</p>
                <ul className="relative mt-7 flex flex-1 flex-wrap content-start gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium [border-color:color-mix(in_srgb,currentColor_18%,transparent)]">
                      <span className={`grid h-4 w-4 place-items-center rounded-full text-[0.55rem] font-bold ${l.dot}`}>✓</span>{p}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => showPricing(s.tab)} className={`link-line relative mt-9 inline-flex w-fit items-center gap-2 font-display font-bold ${l.link}`}>
                  Voir les tarifs <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </button>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
