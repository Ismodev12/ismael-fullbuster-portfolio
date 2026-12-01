import { site } from "../data/site.js";

/* Envoi direct des demandes (contact, audit) par Web3Forms : le message arrive
   dans la boîte mail d'Ismael sans que le visiteur ait besoin d'une messagerie.
   - Clé à régler dans src/data/site.js → leads.accessKey (ou, à défaut, visitNotification.accessKey).
   - Sans clé, on retombe sur l'ancien comportement : ouverture de la messagerie (mailto).
   Retourne "sent" | "mailto" | "error".                                          */

const ENDPOINT = "https://api.web3forms.com/submit";

export async function sendLead({ subject, replyTo, fields }) {
  const key = site.leads?.accessKey || site.visitNotification?.accessKey;

  if (!key) {
    const body = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "mailto";
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject,
        from_name: `Portfolio ${site.name}`,
        ...(replyTo && /@/.test(replyTo) ? { replyto: replyTo } : {}),
        botcheck: "",
        ...fields,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.success ? "sent" : "error";
  } catch {
    return "error";
  }
}

/** Lien WhatsApp avec un message prêt à envoyer (solution de secours en cas d'échec). */
export const whatsappLink = (text) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
