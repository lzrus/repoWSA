# WSA — We Engine the Future

Site vitrine du centre de formation **WSA (William Shakespeare Academy)** à Brazzaville : langues étrangères, traduction et interprétariat, bureautique et design graphique.

## Fonctionnalités

- Page unique : Accueil, À propos, Formations, Pourquoi WSA, Actualités, FAQ, Contact
- Traduction du site en 6 langues (FR, EN, 中文, DE, IT, ES) via Google Traduction, sans rechargement
- Carrousel d'actualités automatique avec pastille « +1 » pour les nouveautés
- Animations d'entrée et effets de parallaxe (désactivés si l'utilisateur préfère réduire les animations)
- Responsive (mobile, tablette, ordinateur)

## Technologies

React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · lucide-react

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install
npm run dev       # serveur de développement sur http://localhost:3000
npm run build     # version de production dans dist/
npm run preview   # prévisualiser la version de production
```

## Modifier le contenu

| Contenu | Fichier |
|---|---|
| Coordonnées (téléphones, sites), FAQ, arguments « Pourquoi WSA » | `src/data/wsaInfoData.ts` |
| Cartes de formation (langues, outils) | `src/data/formationsData.ts` |
| Actualités du carrousel | `src/data/newsData.ts` |
| Images | `public/` (actualités dans `public/actualites/`) |

**Publier une actualité :** ajoutez-la en tête de `NEWS` dans `src/data/newsData.ts` avec `isNew: true`, et retirez `isNew` de la précédente. La pastille « +1 » réapparaît alors pour tous les visiteurs.

## À faire avant la mise en ligne

- Brancher le formulaire de contact sur un vrai service d'envoi (il simule l'envoi pour l'instant)
- Renseigner les liens Facebook, YouTube et TikTok du footer
- Compléter les mentions légales (forme juridique, e-mail, horaires)
