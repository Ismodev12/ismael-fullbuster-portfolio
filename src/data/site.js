// Informations personnelles — tout se modifie ici.
export const site = {
  name: "Ismael Fullbuster",
  role: "Sites web · Tunnels de vente · Référencement Google",
  email: "salifoukayodeism@gmail.com",
  facebook: "https://www.facebook.com/ismael.fullbuster",
  github: "https://github.com/Ismodev12",
  // WhatsApp : numéro au format international, sans espace ni « + » (Bénin = 229).
  whatsapp: { number: "2290149992183", display: "+229 01 49 99 21 83" },
  // Notification par e-mail à chaque nouveau visiteur (une seule fois par personne).
  // 1. Créez une clé gratuite sur https://web3forms.com avec l'adresse qui doit recevoir les alertes.
  // 2. Collez-la ci-dessous. Clé vide = notifications désactivées.
  visitNotification: { accessKey: "" },
  // Réception directe des demandes (formulaire de contact + audit gratuit), via Web3Forms aussi.
  // Même clé que ci-dessus possible. Clé vide = le formulaire ouvre la messagerie du visiteur (moins fiable).
  leads: { accessKey: "a79a743c-4469-4c19-9d20-b5ef8a7779ae" },
  images: {
    // Portrait détouré (fond transparent : PNG ou WebP).
    hero: "/assets/images/hero/ismael-hero.webp",
    about: "/assets/images/about/ismael-about.jpg",
  },
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projets", href: "#projects" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "06", label: "Sites livrés et en ligne" },
  { value: "02", label: "Continents : Europe et Afrique" },
  { value: "48h", label: "Pour vous répondre" },
  { value: "100%", label: "Du site à votre nom" },
];

export const aboutFacts = [
  { label: "Travail", value: "À distance · clients en France, en Europe et en Afrique" },
  { label: "Ce que je fais", value: "Sites, tunnels de vente et référencement" },
  { label: "Mon objectif", value: "Transformer vos visiteurs en clients" },
  { label: "Approche", value: "Simple · Utile · Mesurable" },
];

export const process = [
  { n: "01", title: "Découvrir", text: "Comprendre votre activité, vos objectifs et vos clients." },
  { n: "02", title: "Concevoir", text: "Dessiner une expérience claire et la valider avec vous." },
  { n: "03", title: "Développer", text: "Construire votre site, votre tunnel ou votre référencement, avec des démos régulières." },
  { n: "04", title: "Lancer", text: "Tester, mettre en ligne, vous former, puis suivre vos résultats." },
];
