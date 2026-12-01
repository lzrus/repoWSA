export interface Formation {
  id: string;
  number: string;
  category: string;
  title: string;
  hook: string;
  learnPoints: string[];
  languages?: string[]; // codes des drapeaux (voir Flags.tsx)
  tools?: string[]; // logiciels (voir ToolIcons.tsx)
  public?: string;
  note?: string;
  image: string;
  bgColor: string;
  textColor: string;
  titleColor: string;
  checkColor: string;
}

export const FORMATIONS: Formation[] = [
  {
    id: 'langues',
    languages: ['en', 'zh-CN', 'de', 'it', 'es'],
    number: '01',
    category: 'Langues étrangères',
    title: 'Langues étrangères',
    hook: 'Développez votre aisance à l\'oral comme à l\'écrit.',
    learnPoints: [
      'Expression orale et conversation guidée',
      'Compréhension de textes et audios',
      'Rédaction d\'e-mails et documents simples',
      'Mises en situation pratiques'
    ],
    image: '/657028601_1625077545511512_4514708218984559695_n-Picsart-AiImageEnhancer.jpg',
    bgColor: '#FFFFFF',
    textColor: '#171717',
    titleColor: '#29245B',
    checkColor: '#00A6D6'
  },
  {
    id: 'traduction',
    languages: ['en', 'zh-CN', 'de', 'it', 'es'],
    number: '02',
    category: 'Traduction',
    title: 'Traduction et Interprétariat',
    hook: 'Devenez un pont entre les cultures et les langues.',
    learnPoints: [
      'Techniques de traduction professionnelle',
      'Interprétation consécutive et simultanée',
      'Terminologie et outils de traduction',
      'Pratique sur documents authentiques'
    ],
    image: '/interpréter.jpg',
    bgColor: '#FFFFFF',
    textColor: '#171717',
    titleColor: '#29245B',
    checkColor: '#00A6D6'
  },
  {
    id: 'bureautique',
    tools: ['word', 'excel', 'powerpoint', 'photoshop', 'illustrator'],
    number: '03',
    category: 'Bureautique',
    title: 'Bureautique',
    hook: 'Maîtrisez Word, Excel et PowerPoint pour gagner en efficacité.',
    learnPoints: [
      'Mise en page de documents sous Word',
      'Calculs, formules et tableaux sous Excel',
      'Création de diapositives avec PowerPoint',
      'Organisation des fichiers numériques'
    ],
    image: '/salleinfo.jpg',
    bgColor: '#F5F7FA',
    textColor: '#171717',
    titleColor: '#29245B',
    checkColor: '#00A6D6'
  }
];
