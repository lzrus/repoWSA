export interface Testimonial {
  id: string;
  prenom: string;
  formation: string;
  texte: string;
}

export const TESTIMONIALS_NOTICE = "Exemples de démonstration";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    prenom: 'Aïcha',
    formation: 'Bureautique',
    texte: "La formation m'a permis de maîtriser Excel pour mes tâches professionnelles. Les exercices pratiques facilitent vraiment l'apprentissage."
  },
  {
    id: 'test-2',
    prenom: 'Kouamé',
    formation: 'Langues étrangères',
    texte: "J'ai gagné en assurance pour m'exprimer en anglais lors de mes échanges de travail. L'approche orale est très stimulante."
  },
  {
    id: 'test-3',
    prenom: 'Fatou',
    formation: 'Design graphique',
    texte: "J'ai appris à concevoir des visuels soignés pour mes projets personnels. Les conseils des formateurs sont clairs et immédiatement applicables."
  }
];
