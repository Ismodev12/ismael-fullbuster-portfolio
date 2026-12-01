import { Arrow, Reveal, Spark } from "./ui.jsx";

/* Rappel de l'offre d'audit au milieu de la page, juste après les réalisations :
   le visiteur vient de voir des preuves, c'est le bon moment pour lui proposer d'agir. */
export default function CtaBand() {
  return (
    <section className="shell pb-24 sm:pb-32">
      <Reveal>
        <div className="relative flex flex-col items-start gap-8 overflow-hidden rounded-[2rem] bg-accent px-7 py-10 text-ink sm:rounded-[2.5rem] sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
          <Spark className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 animate-spin-slow text-ink/10" />
          <div className="relative max-w-2xl">
            <p className="eyebrow">( Et votre site ? )</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              Votre site pourrait, lui aussi, vous apporter des clients.
            </h2>
            <p className="mt-4 text-lg text-ink/70">Envoyez-moi son adresse : je vous dis gratuitement les 3 choses à corriger en priorité.</p>
          </div>
          <a href="#audit" className="btn group relative shrink-0 bg-ink !py-3 !pl-7 !pr-3 text-bone hover:bg-bone hover:text-ink">
            Mon audit gratuit
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink transition-transform duration-500 group-hover:rotate-45"><Arrow className="h-4 w-4" /></span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
