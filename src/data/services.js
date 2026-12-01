// Services proposés — affichés dans la section « Services » et reliés aux onglets de la section Tarifs
// (`tab` doit correspondre à un `id` de pricing.categories dans sales.js).

export const services = [
  {
    id: "site",
    tab: "sites",
    icon: "site",
    title: "Site web",
    pitch: "Une vitrine rapide et rassurante, qui transforme les visiteurs en appels et en demandes de devis.",
    points: ["Pensé d’abord pour le téléphone", "Devis et WhatsApp en un clic", "Vous le modifiez vous-même"],
  },
  {
    id: "funnel",
    tab: "tunnels",
    icon: "funnel",
    title: "Tunnel de vente Systeme.io",
    pitch: "Une suite de pages qui guide le visiteur de la découverte jusqu’au paiement, et des e-mails qui relancent automatiquement.",
    points: ["Page de capture et page de vente", "Paiement, offres complémentaires", "Séquence d’e-mails automatique"],
  },
  {
    id: "seo",
    tab: "seo",
    icon: "seo",
    title: "Référencement Google",
    pitch: "Apparaître quand vos clients vous cherchent : sur Google, sur Google Maps, près de chez eux.",
    points: ["Audit et corrections techniques", "Fiche Google optimisée", "Suivi des positions chaque mois"],
  },
  {
    id: "app",
    tab: "sites",
    icon: "app",
    title: "Application web",
    pitch: "Boutique, réservation, espace client ou outil métier : une application sur mesure, du design au serveur.",
    points: ["React, Node.js et Express", "Espace d’administration", "Paiement en ligne"],
  },
];

// Le parcours client : chaque service joue un rôle, ensemble ils forment une seule machine.
export const journey = [
  { n: "01", title: "Google vous trouve", by: "Référencement" },
  { n: "02", title: "Votre site rassure", by: "Site web" },
  { n: "03", title: "Le tunnel convertit", by: "Systeme.io" },
  { n: "04", title: "Vous encaissez", by: "Paiement et e-mails" },
];
