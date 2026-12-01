export interface FAQItem {
  question: string;
  answer: string;
}

export const WSA_CONTACT_INFO = {
  brandName: 'WSA',
  brandFullName: 'We Engine the Future',
  tagline: 'Formation · Compétence · Avenir professionnel',
  heroLabel: 'LANGUES • BUREAUTIQUE • DESIGN',
  heroTitle: 'Développez vos compétences. Construisez votre avenir.',
  heroSubtitle: 'Apprenez de nouvelles langues, maîtrisez les outils numériques et développez votre créativité grâce à des formations adaptées à vos ambitions.',
  missionTitle: 'Notre mission : vous préparer aux opportunités de demain.',
  missionText: 'WSA forme aux compétences essentielles du monde professionnel à travers un apprentissage pratique et accessible. Nous accompagnons chaque apprenant vers la réalisation de ses ambitions.',
  
  phoneDisplay: '06 985 27 46 / 06 633 65 43',
  whatsappDisplay: '06 985 27 46 / 06 633 65 43',
  emailDisplay: 'À compléter par WSA',
  addressDisplay: 'Site 1 : Avenue Bouéta Mbongo, Makélékélé — Site 2 : Rue Loby, Moungali',

  // Numéros (format affiché + format international pour les liens « tel: »)
  phones: [
    { display: '06 985 27 46', tel: '+242069852746' },
    { display: '06 633 65 43', tel: '+242066336543' }
  ],

  // Sites de formation
  sites: [
    {
      label: 'Site 1 — Makélékélé',
      street: 'Avenue Bouéta Mbongo',
      detail: "Dans l'enceinte du Mbongui Saint-Kisito",
      district: 'Arrondissement 1, Makélékélé'
    },
    {
      label: 'Site 2 — Moungali',
      street: 'Rue Loby',
      detail: "Dans l'enceinte de l'école privée Le Céleste",
      district: 'Moungali'
    }
  ],
  hoursDisplay: 'À compléter par WSA',
  
  socialLinks: {
    facebook: '#',
    linkedin: '#',
    instagram: '#'
  }
};

export const WSA_PILLARS = [
  {
    title: 'Apprentissage pratique',
    description: 'Chaque notion est immédiatement mise en application sur des cas concrets.'
  },
  {
    title: 'Accompagnement attentif',
    description: 'Des formateurs disponibles pour guider chaque apprenant selon son rythme.'
  },
  {
    title: 'Formations adaptées',
    description: 'Des programmes conçus pour répondre directement à vos besoins et disponibilités.'
  },
  {
    title: 'Compétences utiles',
    description: 'Des acquis directement exploitables pour vos études et votre insertion professionnelle.'
  }
];

export const WSA_VALUES = [
  {
    title: 'Pratique',
    description: 'Une mise en application immédiate des notions abordées.'
  },
  {
    title: 'Accompagnement',
    description: 'Un suivi attentif pour faire progresser chaque apprenant.'
  },
  {
    title: 'Excellence',
    description: 'Des exigences de qualité pour des compétences solides.'
  },
  {
    title: 'Accessibilité',
    description: 'Des parcours clairs et adaptés à votre niveau initial.'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Comment s’inscrire à une formation chez WSA ?',
    answer: 'Remplissez le formulaire de préinscription en ligne. Notre équipe vous contactera pour vous présenter les modalités et les prochaines sessions.'
  },
  {
    question: 'Quels sont les tarifs des formations ?',
    answer: 'Les tarifs sont communiqués par WSA lors de votre prise de contact selon la formation choisie.'
  },
  {
    question: 'Faut-il avoir des connaissances préalables ?',
    answer: 'Nos formations accueillent les débutants comme les personnes souhaitant se perfectionner. Une évaluation initiale permet d’adapter le parcours.'
  },
  {
    question: 'Délivrez-vous une attestation ?',
    answer: 'À confirmer par WSA.'
  }
];
