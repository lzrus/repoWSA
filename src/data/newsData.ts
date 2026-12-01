export interface NewsItem {
  id: string;
  image: string;
  tag: string;
  title: string;
  description: string;
  /** Nouveauté : compte dans la pastille « +N » de l'onglet Actualités */
  isNew?: boolean;
}

// Pour publier une nouveauté : ajoutez-la en tête de liste avec `isNew: true`
// (et retirez `isNew` des plus anciennes). La pastille réapparaît pour tous
// les visiteurs, car elle dépend des identifiants des nouveautés.
export const NEWS: NewsItem[] = [
  {
    id: 'remise-certificats',
    image: '/actualites/remise-certificats.jpg',
    tag: 'Cérémonie',
    title: 'Remise des certificats',
    description: 'Nos apprenants célèbrent la fin de leur formation.',
    isNew: true
  },
  {
    id: 'seances-pratiques',
    image: '/actualites/seance-pratique.jpg',
    tag: 'Bureautique',
    title: 'Séances pratiques',
    description: 'Travaux sur ordinateur en salle informatique.'
  },
  {
    id: 'club',
    image: '/actualites/club.jpg',
    tag: 'Langues',
    title: 'Club de langues',
    description: 'Échanges, prise de parole et mises en situation entre apprenants.'
  },
  {
    id: 'examen',
    image: '/actualites/examen.jpg',
    tag: 'Évaluation',
    title: 'Session d\'examens',
    description: 'Les apprenants valident leurs acquis avant la certification.'
  },
  {
    id: 'rentree',
    image: '/actualites/rentree.jpg',
    tag: 'Vie du centre',
    title: 'Rentrée',
    description: 'Accueil des nouveaux apprenants pour la nouvelle session.'
  }
];
