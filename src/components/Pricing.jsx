import { useEffect, useState } from "react";
import { formatPrice, pricing } from "../data/sales.js";
import { Arrow, Reveal, Spark } from "./ui.jsx";

const CUR_KEY = "portfolio-currency";

/* Devise par défaut : celle choisie précédemment, sinon déduite du fuseau horaire
   (Afrique → FCFA, ailleurs → €). */
function initialCurrency() {
  try { const saved = localStorage.getItem(CUR_KEY); if (saved && pricing.currencies[saved]) return saved; } catch { /* stockage indisponible */ }
  try { return /^Africa\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "xof" : "eur"; } catch { return "xof"; }
}

/* Envoie la formule choisie au formulaire de contact (voir ContactForm.jsx), puis y descend. */
const subjectFor = { sites: "Site web", tunnels: "Tunnel de vente Systeme.io", seo: "Référencement Google" };
function choose(message, subject) {
  window.dispatchEvent(new CustomEvent("prefill-contact", { detail: { message, subject } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

/* Onglets de service : pastilles, défilables sur mobile. */
function ServiceTabs({ tab, setTab }) {
  return (
    <div role="tablist" aria-label="Type de service" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      {pricing.categories.map((c) => {
        const on = c.id === tab;
        return (
          <button
            key={c.id} type="button" role="tab" aria-selected={on} aria-controls="tarifs-plans" onClick={() => setTab(c.id)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-3 font-display text-sm font-bold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base ${on ? "border-accent bg-accent text-ink" : "border-bone/15 text-mist hover:border-bone/40 hover:text-bone"}`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}

/* Prix qui se fond lors du changement de devise. */
function Price({ amount, cur, className = "" }) {
  return <span key={cur} className={`inline-block animate-[price-in_.45s_cubic-bezier(.2,.9,.3,1)] tabular-nums ${className}`}>{formatPrice(amount, cur)}</span>;
}

/* Sélecteur de devise : pastille qui glisse sous l'option active. */
function CurrencySwitch({ cur, setCur }) {
  const keys = Object.keys(pricing.currencies);
  const i = keys.indexOf(cur);
  return (
    <div role="radiogroup" aria-label="Devise des tarifs" className="relative grid w-full max-w-sm grid-cols-2 rounded-full border border-bone/15 bg-bone/[0.05] p-1.5 sm:w-auto">
      <span aria-hidden="true" className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.2,1.2,.4,1)]" style={{ transform: `translateX(${i * 100}%)` }} />
      {keys.map((k) => {
        const on = k === cur;
        const c = pricing.currencies[k];
        return (
          <button
            key={k} type="button" role="radio" aria-checked={on} onClick={() => setCur(k)}
            className={`relative z-10 rounded-full px-5 py-2.5 text-center transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${on ? "text-ink" : "text-mist hover:text-bone"}`}
          >
            <span className="block font-display text-sm font-bold">{c.label}</span>
            <span className={`block text-[0.7rem] ${on ? "text-ink/70" : "text-mist-dim"}`}>{c.region}</span>
          </button>
        );
      })}
    </div>
  );
}

const Check = ({ className }) => (
  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.6rem] font-bold ${className}`} aria-hidden="true">✓</span>
);

export default function Pricing() {
  const [cur, setCurState] = useState("xof");
  useEffect(() => setCurState(initialCurrency()), []);
  const setCur = (k) => { setCurState(k); try { localStorage.setItem(CUR_KEY, k); } catch { /* stockage indisponible */ } };
  const [tab, setTab] = useState(pricing.categories[0].id);
  const cat = pricing.categories.find((c) => c.id === tab) || pricing.categories[0];
  const m = pricing.maintenance;
  const b = pricing.bundle;
  const per = (p) => (p.per ? ` / ${p.per}` : "");

  // Un clic sur « Voir les tarifs » dans la section Services ouvre le bon onglet.
  useEffect(() => {
    const onTab = (e) => { if (pricing.categories.some((c) => c.id === e.detail.tab)) setTab(e.detail.tab); };
    window.addEventListener("pricing-tab", onTab);
    return () => window.removeEventListener("pricing-tab", onTab);
  }, []);

  return (
    <section id="tarifs" className="shell scroll-mt-28 py-24 sm:py-32">
      {/* En-tête : titre à gauche, explication + devise à droite */}
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal className="eyebrow text-accent">( Tarifs )</Reveal>
          <Reveal as="h2" delay={80} className="mt-8 font-display text-mega font-bold">
            Des prix clairs,<br /><span className="text-accent">sans surprise.</span>
          </Reveal>
        </div>
        <Reveal delay={140} className="flex flex-col gap-6 lg:col-span-5 lg:items-end lg:pb-3 lg:text-right">
          <p className="max-w-md text-lg leading-relaxed text-mist">
            Site, tunnel de vente ou référencement : un prix de départ affiché pour chaque service, et un devis détaillé et gratuit. Choisissez votre région :
          </p>
          <CurrencySwitch cur={cur} setCur={setCur} />
        </Reveal>
      </div>

      {/* Onglets de service */}
      <Reveal delay={100} className="mt-14 flex flex-col gap-4 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
        <ServiceTabs tab={tab} setTab={setTab} />
        <p key={tab} className="animate-[price-in_.45s_ease-out] text-mist lg:max-w-sm lg:text-right">{cat.intro}</p>
      </Reveal>

      {/* Formules du service choisi */}
      <ol id="tarifs-plans" role="tabpanel" aria-label={cat.label} className="mt-10 grid items-stretch gap-5 lg:mt-12 lg:grid-cols-3">
        {cat.plans.map((p, i) => {
          const hot = p.featured;
          return (
            <li key={`${tab}-${p.name}`} style={{ animationDelay: `${i * 80}ms` }} className={`animate-[price-in_.6s_cubic-bezier(.2,.9,.3,1)_both] ${hot ? "lg:-my-5" : ""}`}>
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 transition-transform duration-500 hover:-translate-y-1.5 sm:p-9 ${hot ? "bg-accent text-ink shadow-[0_40px_90px_-35px_rgb(var(--c-accent)/.75)] lg:py-14" : "border border-bone/10 bg-bone/[0.04] hover:border-bone/25"}`}>
                {hot && <Spark className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 animate-spin-slow text-ink/[0.07]" />}
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className={`font-display text-sm font-bold ${hot ? "text-ink/50" : "text-mist-dim"}`}>0{i + 1}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight">{p.name}</h3>
                  </div>
                  {hot && <span className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-accent">Le plus choisi</span>}
                </div>
                <p className={`relative mt-2 ${hot ? "text-ink/70" : "text-mist"}`}>{p.for}</p>

                <div className={`relative mt-8 border-y py-6 ${hot ? "border-ink/15" : "border-bone/10"}`}>
                  <p className={`text-xs font-medium uppercase tracking-[0.18em] ${hot ? "text-ink/60" : "text-mist-dim"}`}>À partir de</p>
                  <p className="mt-2 font-display text-[clamp(2.2rem,3.4vw,3rem)] font-bold leading-none tracking-[-0.04em]"><Price amount={p.price[cur]} cur={cur} />{p.per && <span className={`text-base font-medium tracking-normal ${hot ? "text-ink/60" : "text-mist"}`}> / {p.per}</span>}</p>
                  <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${hot ? "bg-ink/10" : "bg-bone/[0.07] text-mist"}`}>
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                    {p.delay}
                  </p>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3.5">
                  {p.includes.map((x) => (
                    <li key={x} className="flex items-start gap-3"><Check className={hot ? "bg-ink text-accent" : "bg-accent text-ink"} />{x}</li>
                  ))}
                </ul>

                <button
                  type="button" onClick={() => choose(`Bonjour, la formule ${p.name} (${cat.label}, à partir de ${formatPrice(p.price[cur], cur)}${per(p)}) m’intéresse. Mon activité : `, p.name === "Sur mesure" ? "Application web" : subjectFor[tab])}
                  className={`btn group/b relative mt-10 w-full ${hot ? "bg-ink text-bone hover:bg-bone hover:text-ink" : "border border-bone/25 text-bone hover:border-accent hover:bg-accent hover:text-ink"}`}
                >
                  Choisir {p.name} <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/b:rotate-45" />
                </button>
              </article>
            </li>
          );
        })}
      </ol>

      {/* Pack tout-en-un */}
      <Reveal delay={80} className="mt-5 lg:mt-10">
        <article className="relative grid gap-8 overflow-hidden rounded-[2rem] border border-accent/30 bg-[#0d110a] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-[110px]" />
          <div className="relative lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink">Tout-en-un · −{Math.round((1 - b.price[cur] / b.was[cur]) * 100)} %</span>
            <h3 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">{b.name}</h3>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-mist">{b.pitch}</p>
            <ul className="mt-6 flex flex-wrap items-center gap-2">
              {b.items.map((x, i) => (
                <li key={x} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="font-display font-bold text-accent">+</span>}
                  <span className="rounded-full border border-bone/15 px-3.5 py-1.5 text-sm font-medium">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="font-display">
              <span className="block text-sm text-mist-dim line-through"><Price amount={b.was[cur]} cur={cur} /></span>
              <span className="text-[clamp(2.4rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-accent"><Price amount={b.price[cur]} cur={cur} /></span>
            </p>
            <button type="button" onClick={() => choose(`Bonjour, le ${b.name} (${b.items.join(" + ")}, ${formatPrice(b.price[cur], cur)}) m’intéresse. Mon activité : `, "Pack complet")} className="btn group/b w-full bg-accent text-ink hover:bg-bone sm:w-auto">
              Je veux le pack complet <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/b:rotate-45" />
            </button>
          </div>
        </article>
      </Reveal>

      {/* Maintenance + options à la carte (concernent les sites) */}
      {tab === "sites" && (
      <div className="mt-5 grid gap-5 lg:mt-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-bone p-7 text-ink sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/40 blur-[90px]" />
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-sm">
                <p className="eyebrow text-moss">( Après la mise en ligne )</p>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight">{m.name}</h3>
                <p className="mt-2 text-moss">{m.for}</p>
              </div>
              <p className="font-display">
                <span className="text-[clamp(2rem,3vw,2.75rem)] font-bold leading-none tracking-[-0.04em]"><Price amount={m.price[cur]} cur={cur} /></span>
                <span className="text-moss"> / {m.per}</span>
              </p>
            </div>
            <ul className="relative mt-8 grid flex-1 gap-3.5 sm:grid-cols-2">
              {m.includes.map((x) => <li key={x} className="flex items-start gap-3"><Check className="bg-ink text-accent" />{x}</li>)}
            </ul>
            <div className="relative mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-moss">{m.terms}</p>
              <button type="button" onClick={() => choose(`Bonjour, je suis intéressé(e) par la ${m.name.toLowerCase()} (${formatPrice(m.price[cur], cur)} / ${m.per}). Mon site : `, "Site web")} className="btn group/b shrink-0 bg-ink !py-3 text-bone hover:bg-accent hover:text-ink">
                Ajouter la maintenance <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/b:rotate-45" />
              </button>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5">
          <article className="h-full rounded-[2rem] border border-bone/10 bg-bone/[0.04] p-7 sm:p-10">
            <p className="eyebrow text-accent">( À la carte )</p>
            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight">Options</h3>
            <ul className="mt-7 divide-y divide-bone/10">
              {pricing.extras.map((x) => (
                <li key={x.label} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="text-mist">{x.label}</span>
                  <span className="shrink-0 font-display font-bold text-bone"><Price amount={x.price[cur]} cur={cur} /></span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>

      )}

      {/* Conditions de paiement */}
      <Reveal delay={80} className="mt-5 lg:mt-10">
        <ul className="grid overflow-hidden rounded-[2rem] border border-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.payment.map((p, i) => (
            <li key={p.title} className={`flex items-center gap-4 p-6 sm:p-7 ${i ? "border-t border-bone/10 sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">0{i + 1}</span>
              <span>
                <span className="block font-display font-bold">{p.title}</span>
                <span className="block text-sm text-mist-dim">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-6 text-center text-sm text-mist-dim">{pricing.note}</p>
    </section>
  );
}
