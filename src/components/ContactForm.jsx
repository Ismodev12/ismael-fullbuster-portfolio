import { useEffect, useRef, useState } from "react";
import { sendLead, whatsappLink } from "../lib/sendLead.js";
import { Arrow } from "./ui.jsx";

// Types de demandes : uniquement des projets clients.
const subjects = ["Site web", "Tunnel de vente Systeme.io", "Référencement Google", "Application web", "Pack complet", "Autre"];

const field =
  "peer w-full border-b border-bone/25 bg-transparent pb-3 pt-7 font-display text-lg text-bone outline-none transition-colors duration-300 placeholder:text-transparent focus:border-accent sm:text-xl";
const label =
  "pointer-events-none absolute left-0 top-7 font-display text-lg text-mist-dim transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em] sm:text-xl";

/* Formulaire de demande de devis : envoi direct (voir src/lib/sendLead.js),
   avec WhatsApp en secours si l'envoi échoue. */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: subjects[0], current: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const messageRef = useRef(null);

  // Une formule choisie dans la section Tarifs pré-remplit le message (voir Pricing.jsx).
  useEffect(() => {
    const onPrefill = (e) => {
      setStatus("idle");
      setForm((f) => ({ ...f, message: e.detail.message, subject: subjects.includes(e.detail.subject) ? e.detail.subject : f.subject }));
      setTimeout(() => { const el = messageRef.current; if (el) { el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); } }, 900);
    };
    window.addEventListener("prefill-contact", onPrefill);
    return () => window.removeEventListener("prefill-contact", onPrefill);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const result = await sendLead({
      subject: `${form.subject} — ${form.name}`,
      replyTo: form.email,
      fields: {
        "Nom": form.name,
        "E-mail": form.email,
        "WhatsApp / téléphone": form.phone,
        "Type de projet": form.subject,
        "Site actuel": form.current,
        "Message": form.message,
      },
    });
    setStatus(result);
  };

  if (status === "sent") {
    return (
      <div className="rounded-[2rem] bg-ink p-7 text-bone sm:p-12" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl font-bold text-ink">✓</span>
        <h3 className="mt-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">Message bien reçu<span className="text-accent">.</span></h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">
          Merci {form.name.split(" ")[0]} ! Je reviens vers vous sous 48 h avec mes questions et des premières pistes pour votre projet.
        </p>
        <a href={whatsappLink(`Bonjour Ismael, je viens de vous envoyer une demande (${form.subject}) via votre site.`)} target="_blank" rel="noreferrer" className="link-line mt-8 inline-block font-display font-medium text-accent">
          Pressé ? Écrivez-moi aussi sur WhatsApp ↗
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-ink p-7 text-bone sm:p-12">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Demandez votre devis<span className="text-accent">.</span></h3>
        <span className="eyebrow shrink-0 text-accent">( Gratuit )</span>
      </div>

      <fieldset className="mt-8">
        <legend className="eyebrow text-mist-dim">Votre projet</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {subjects.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="subject" value={s} checked={form.subject === s} onChange={set("subject")} className="peer sr-only" />
              <span className="block rounded-full border border-bone/25 px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-bone peer-checked:border-accent peer-checked:bg-accent peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent sm:text-base">{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" type="text" required autoComplete="name" placeholder="Nom" value={form.name} onChange={set("name")} className={field} />
          <label htmlFor="cf-name" className={label}>Votre nom</label>
        </div>
        <div className="relative">
          <input id="cf-email" type="email" required autoComplete="email" placeholder="E-mail" value={form.email} onChange={set("email")} className={field} />
          <label htmlFor="cf-email" className={label}>Votre e-mail</label>
        </div>
        <div className="relative">
          <input id="cf-phone" type="tel" autoComplete="tel" placeholder="WhatsApp" value={form.phone} onChange={set("phone")} className={field} />
          <label htmlFor="cf-phone" className={label}>WhatsApp (facultatif)</label>
        </div>
        <div className="relative">
          <input id="cf-current" type="text" inputMode="url" placeholder="Site actuel" value={form.current} onChange={set("current")} className={field} />
          <label htmlFor="cf-current" className={label}>Site actuel (facultatif)</label>
        </div>
      </div>

      <div className="relative mt-6">
        <textarea ref={messageRef} id="cf-message" required rows={4} placeholder="Message" value={form.message} onChange={set("message")} className={`${field} resize-none`} />
        <label htmlFor="cf-message" className={label}>Votre activité et ce que le site doit vous apporter</label>
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm text-mist-dim" aria-live="polite">
          {status === "error" ? (
            <>L’envoi n’a pas abouti. <a className="text-accent underline" href={whatsappLink(`Bonjour Ismael, ${form.subject.toLowerCase()} : ${form.message}`)} target="_blank" rel="noreferrer">Envoyez-le sur WhatsApp</a>.</>
          ) : status === "mailto" ? "Votre messagerie s’ouvre avec le message prêt à envoyer. Merci !" : "Devis gratuit · Réponse sous 48 h · Sans engagement."}
        </p>
        <button type="submit" disabled={status === "sending"} className="btn group bg-accent !py-3 !pl-8 !pr-3 text-ink hover:bg-bone disabled:opacity-60">
          {status === "sending" ? "Envoi…" : "Recevoir mon devis"}
          <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-accent transition-transform duration-500 group-hover:rotate-45"><Arrow /></span>
        </button>
      </div>
    </form>
  );
}
