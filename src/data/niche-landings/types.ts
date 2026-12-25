export interface NicheFaq {
  question: string;
  answer: string;
}

export interface NicheCard {
  title: string;
  text: string;
}

export interface NichePiece {
  name: string;
  text: string;
}

export interface NicheLanding {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  crumbName: string;
  whatsappMessage: string;
  llmsSummary: string;
  directAnswer: string;
  intro: string;
  problemTitle: string;
  problemIntro: string;
  problems: NicheCard[];
  systemIntro: string;
  system: [NichePiece, NichePiece, NichePiece, NichePiece];
  whatsappTitle: string;
  whatsappIntro: string;
  whatsappPoints: string[];
  whatsappClose: string;
  aiIntro: string;
  aiPoints: string[];
  coverageLead: string;
  places: string[];
  audienceTitle: string;
  audienceItems: string[];
  audienceClose: string;
  faqs: NicheFaq[];
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  audienceType: string;
  ctaTitle: string;
  ctaText: string;
  caseStudy?: {
    title: string;
    paragraphs: string[];
    href: string;
    label: string;
  };
}

export { PHONE_WHATSAPP as WHATSAPP_PHONE } from '@/utils/nap';

export const QUINDIO_PLACES = [
  'Armenia',
  'Calarcá',
  'Circasia',
  'La Tebaida',
  'Montenegro',
  'Quimbaya',
  'Salento',
  'Filandia',
] as const;
