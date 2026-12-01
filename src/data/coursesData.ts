export interface Course {
  id: string;
  category: 'langues' | 'bureautique' | 'design';
  categoryLabel: string;
  title: string;
  description: string;
  programme: string[];
  public: string;
  duree: string;
}

export interface CategorySummary {
  id: 'langues' | 'bureautique' | 'design';
  title: string;
  description: string; // Max 12 words
  icon: 'Languages' | 'FileSpreadsheet' | 'Palette';
}

export const CATEGORIES_SUMMARY: CategorySummary[] = [
  {
    id: 'langues',
    title: 'Langues étrangères',
    description: "Développez votre aisance à l'oral comme à l'écrit au quotidien.",
    icon: 'Languages'
  },
  {
    id: 'bureautique',
    title: 'Bureautique',
    description: "Maîtrisez Word, Excel et PowerPoint pour gagner en efficacité au travail.",
    icon: 'FileSpreadsheet'
  },
  {
    id: 'design',
    title: 'Design graphique',
    description: "Apprenez à concevoir des visuels percutants pour tous vos projets.",
    icon: 'Palette'
  }
];

export const COURSES: Course[] = [
  {
    id: 'langues-pro',
    category: 'langues',
    categoryLabel: 'Langues étrangères',
    title: 'Anglais professionnel et général',
    description: 'Pratique orale, vocabulaire usuel et communication pour les études et le travail.',
    programme: [
      'Expression orale et conversation guidée',
      'Compréhension de textes et audios',
      'Rédaction d’e-mails et documents simples',
      'Mises en situation pratiques'
    ],
    public: 'Étudiants, professionnels et débutants souhaitant progresser.',
    duree: 'À confirmer par WSA'
  },
  {
    id: 'bureautique-office',
    category: 'bureautique',
    categoryLabel: 'Bureautique',
    title: 'Pack Bureautique (Word, Excel, PowerPoint)',
    description: 'Utilisation concrète des outils bureautiques fondamentaux de l’entreprise.',
    programme: [
      'Traitement de texte et mise en page de documents sous Word',
      'Calculs, formules et tableaux de données sous Excel',
      'Création et présentation de diapositives avec PowerPoint',
      'Organisation et classement des fichiers numériques'
    ],
    public: 'Tout public souhaitant gagner en productivité sur ordinateur.',
    duree: 'À confirmer par WSA'
  },
  {
    id: 'design-creation',
    category: 'design',
    categoryLabel: 'Design graphique',
    title: 'Design graphique et création visuelle',
    description: 'Initiation aux principes du design, composition et création de visuels.',
    programme: [
      'Fondamentaux de la composition et des couleurs',
      'Retouche et traitement d’images',
      'Création de visuels pour supports imprimés et numériques',
      'Élaboration d’un projet graphique guidé'
    ],
    public: 'Créatifs débutants, entrepreneurs et chargés de communication.',
    duree: 'À confirmer par WSA'
  }
];
