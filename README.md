# Ismael Fullbuster, portfolio

Le site d'Ismael Fullbuster, développeur web qui travaille à distance pour des clients en France, en Europe et en Afrique. Il présente ses services : création de sites web et d'applications, tunnels de vente Systeme.io et référencement Google, avec ses réalisations, ses tarifs en FCFA et en euros, et un formulaire de demande de devis.

Réalisé avec React, Tailwind CSS et Vite.

## Démarrer

```bash
npm install     # installe les dépendances
npm run dev     # lance le site en local sur http://localhost:5173
npm run build   # crée la version de production dans dist/
```

## Personnaliser

| Quoi | Où |
| --- | --- |
| Nom, e-mail, WhatsApp, liens, chiffres clés, à propos, méthode | `src/data/site.js` |
| Services | `src/data/services.js` |
| Tarifs, formules, options, paiement et avis clients | `src/data/sales.js` |
| Projets (textes, image, lien, bénéfices) | `src/data/projects.js` |
| FAQ, section « Le vrai sujet », offre d'audit | `src/data/clientContent.js` |
| Compétences et icônes | `src/data/skills.js` |
| Équipe (noms, postes, photos) | `src/data/team.js` et `public/assets/images/team/` |
| Couleurs et typographie | `tailwind.config.js` |

## Formulaires

Les demandes de devis et d'audit sont envoyées directement par e-mail grâce à [Web3Forms](https://web3forms.com).
Créez une clé gratuite, puis collez-la dans `src/data/site.js`, à la ligne `leads.accessKey`.
Sans clé, le formulaire ouvre simplement la messagerie du visiteur.

## Images

Remplacez les fichiers en gardant le même nom :

```
public/assets/images/hero/ismael-hero.webp       (portrait détouré, fond transparent)
public/assets/images/about/ismael-about.jpg
public/assets/images/projects/*.jpg              (une capture par projet, voir src/data/projects.js)
public/assets/icons/*.svg                        (Simple Icons et Lucide)
```

Les images sont affichées en noir et blanc pour respecter la palette. Pour les afficher en couleur, retirez `grayscale` dans `src/components/ui.jsx` (composant `Media`).
