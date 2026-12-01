// Contenus commerciaux : avis clients et tarifs.
// ⚠️ Uniquement du VRAI : ce sont des engagements. Relisez prix, délais et contenus avant de publier.

/* AVIS CLIENTS — section masquée tant que la liste est vide.
   Demandez à chaque client 2-3 phrases (idéalement : avant / ce qui a changé / ce qu'il recommande).
   Exemple de format :
   { quote: "Depuis le nouveau site, je reçois des demandes de devis chaque semaine.",
     name: "Prénom Nom", role: "Couvreur, Andernos-les-Bains", project: "Couvreur Andernos" },        */
export const testimonials = [];

/* TARIFS — deux grilles : FCFA (Bénin & Afrique) et € (France & Europe).
   Repères du marché fin 2026 :
   - Bénin, freelance : ~250 000 à 1 200 000 FCFA pour un site vitrine ; agence : 1,5 à 4 M FCFA.
   - France, freelance généraliste : ~800 à 3 000 € ; médiane tous prestataires ≈ 3 500 €.
   - Tunnels Systeme.io, freelance : ~150 à 400 € pour un tunnel complet de 3-4 pages.
   - SEO, consultant freelance en France : ~376 à 500 € par jour.
   Les prix ci-dessous sont volontairement en bas de fourchette (abordables).
   Prix en nombres : le formatage (espaces, devise) est fait automatiquement.               */
export const pricing = {
  currencies: {
    xof: { label: "FCFA", region: "Bénin & Afrique" },
    eur: { label: "€", region: "France & Europe" },
  },
  // Un onglet par service. `per` (facultatif) : prix mensuel, ex. "mois".
  categories: [
    {
      id: "sites",
      label: "Sites & applications",
      intro: "Un site qui rassure et fait appeler, ou une application sur mesure.",
      plans: [
        {
          name: "Vitrine",
          for: "Pour être trouvé et contacté facilement.",
          price: { xof: 250000, eur: 590 },
          delay: "Livré en 1 à 2 semaines",
          includes: [
            "Jusqu’à 5 pages",
            "Conçu d’abord pour le téléphone",
            "Formulaire de devis + bouton WhatsApp",
            "Bases du référencement Google",
            "Mise en ligne et prise en main",
          ],
        },
        {
          name: "Vitrine+",
          for: "Pour gagner des clients chaque mois.",
          price: { xof: 450000, eur: 990 },
          delay: "Livré en 2 à 3 semaines",
          featured: true,
          includes: [
            "Tout le pack Vitrine",
            "Jusqu’à 10 pages",
            "Création de votre fiche Google",
            "Espace pour modifier vos textes et images",
            "Avis clients et réalisations mis en avant",
            "1 mois de maintenance offert",
          ],
        },
        {
          name: "Sur mesure",
          for: "Boutique, réservation ou application.",
          price: { xof: 900000, eur: 1900 },
          delay: "Délai selon le projet",
          includes: [
            "Boutique en ligne ou réservation",
            "Paiement en ligne (Mobile Money, carte)",
            "Espace d’administration complet",
            "Back-end Node.js / Express et base de données",
            "Démos à chaque étape",
          ],
        },
      ],
    },
    {
      id: "tunnels",
      label: "Tunnels Systeme.io",
      intro: "Des pages qui vendent pour vous, jour et nuit, avec des relances automatiques.",
      plans: [
        {
          name: "Tunnel Essentiel",
          for: "Pour récolter des contacts qualifiés.",
          price: { xof: 75000, eur: 190 },
          delay: "Livré en 3 à 5 jours",
          includes: [
            "Page de capture + page de remerciement",
            "Cadeau à télécharger (guide, réduction…)",
            "Séquence de 3 e-mails automatiques",
            "Design adapté au téléphone",
            "Configuration de votre compte Systeme.io",
          ],
        },
        {
          name: "Tunnel Complet",
          for: "Pour vendre un produit, une formation, un service.",
          price: { xof: 180000, eur: 390 },
          delay: "Livré en 1 à 2 semaines",
          featured: true,
          includes: [
            "Capture, page de vente, paiement, remerciement",
            "Offre complémentaire en un clic (upsell)",
            "Séquence de 5 à 7 e-mails de vente",
            "Paiement Mobile Money, carte ou PayPal",
            "Textes de vente rédigés pour convertir",
          ],
        },
        {
          name: "Tunnel + Formation",
          for: "Pour lancer et vendre votre formation en ligne.",
          price: { xof: 300000, eur: 690 },
          delay: "Livré en 2 à 3 semaines",
          includes: [
            "Tout le Tunnel Complet",
            "Espace membre avec vos modules et vidéos",
            "Automatisations (étiquettes, relances, accès)",
            "Pixel Facebook / suivi des conversions",
            "Formation à la gestion de votre tunnel",
          ],
        },
      ],
    },
    {
      id: "seo",
      label: "Référencement Google",
      intro: "Être trouvé sur Google et Google Maps par les clients qui vous cherchent déjà.",
      plans: [
        {
          name: "Audit SEO",
          for: "Savoir exactement ce qui bloque votre site.",
          price: { xof: 40000, eur: 120 },
          delay: "Rapport sous 5 jours",
          includes: [
            "Analyse technique complète",
            "Mots-clés que tapent vos clients",
            "Comparaison avec 3 concurrents",
            "Plan d’action priorisé et expliqué",
            "Appel de 30 min pour tout vous présenter",
          ],
        },
        {
          name: "SEO Local",
          for: "Dominer votre ville sur Google Maps.",
          price: { xof: 35000, eur: 149 },
          per: "mois",
          delay: "Premiers effets en 1 à 3 mois",
          featured: true,
          includes: [
            "Fiche Google Business optimisée et suivie",
            "Corrections techniques du site",
            "Pages optimisées sur vos mots-clés",
            "Stratégie pour obtenir plus d’avis",
            "Rapport de positions chaque mois",
          ],
        },
        {
          name: "SEO Croissance",
          for: "Attirer chaque mois plus de visiteurs qualifiés.",
          price: { xof: 75000, eur: 290 },
          per: "mois",
          delay: "Résultats durables en 3 à 6 mois",
          includes: [
            "Tout le SEO Local",
            "2 articles de blog optimisés par mois",
            "Liens depuis d’autres sites (netlinking)",
            "Suivi de 30 mots-clés",
            "Point mensuel en visio ou WhatsApp",
          ],
        },
      ],
    },
  ],
  // Pack tout-en-un : la réponse à « je ne veux plus me disperser ».
  bundle: {
    name: "Pack Acquisition",
    pitch: "Site Vitrine+, Tunnel Complet et 3 mois de SEO Local : toute votre machine à clients, montée et suivie par une seule personne.",
    items: ["Site Vitrine+", "Tunnel Complet Systeme.io", "3 mois de SEO Local"],
    price: { xof: 620000, eur: 1490 },
    was: { xof: 735000, eur: 1827 },
  },
  maintenance: {
    name: "Maintenance sereine",
    for: "Votre site reste rapide, à jour et sécurisé. Vous ne vous occupez de rien.",
    price: { xof: 20000, eur: 39 },
    per: "mois",
    includes: [
      "Suivi de l’hébergement et de la sécurité",
      "Sauvegardes et mises à jour",
      "Petites modifications chaque mois",
      "Support prioritaire sur WhatsApp",
    ],
    terms: "Sans engagement, résiliable à tout moment.",
  },
  extras: [
    { label: "Nom de domaine + hébergement à votre nom (1 an)", price: { xof: 30000, eur: 50 } },
    { label: "Page supplémentaire", price: { xof: 25000, eur: 70 } },
    { label: "Rédaction des textes", price: { xof: 50000, eur: 150 } },
    { label: "Logo simple", price: { xof: 40000, eur: 120 } },
    { label: "Version anglaise du site", price: { xof: 60000, eur: 150 } },
  ],
  payment: [
    { title: "50 % à la commande", text: "Pour un site, un tunnel ou un audit." },
    { title: "50 % à la livraison", text: "Une fois le travail validé par vous." },
    { title: "Formules mensuelles", text: "SEO et maintenance : payés chaque mois." },
    { title: "Mobile Money ou virement", text: "Le moyen qui vous arrange." },
  ],
  note: "Prix de départ indicatifs. Le devis final, gratuit et détaillé, dépend de votre projet.",
};

/** Formate un prix selon la devise : 250000 → « 250 000 FCFA », 590 → « 590 € ». */
export const formatPrice = (amount, cur) =>
  `${amount.toLocaleString("fr-FR").replace(/\s/g, " ")} ${pricing.currencies[cur].label}`;
