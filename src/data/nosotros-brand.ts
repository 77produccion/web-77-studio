/**
 * Copia aprobada de desambiguación de marca, reseñas y FAQ de /nosotros/.
 * El texto visible de las FAQ y el FAQPage salen de esta misma fuente.
 * La calificación de Google es texto visible. No hay AggregateRating ni Review.
 */

export const NOSOTROS_PAGE_TITLE =
  '77 Studio · Marketing digital, web e IA en Armenia, Quindío, Colombia';

export const NOSOTROS_PAGE_DESCRIPTION =
  'Opiniones de 77 Studio en Armenia, Quindío, Colombia. Marketing digital, desarrollo web e IA desde 2018, con cobertura nacional, Latinoamérica y EE. UU.';

export const NOSOTROS_HERO_EYEBROW =
  '77 Studio · Socio de crecimiento y tecnología: marketing, desarrollo web, automatización e IA en Armenia, Quindío, Colombia';

export const NOSOTROS_HERO_LEAD =
  '77 Studio es un socio de crecimiento y tecnología con sede en Armenia, Quindío, Colombia, y trabaja desde 2018. Somos un estudio digital que reúne estrategia comercial, desarrollo web moderno e inteligencia artificial para impulsar empresas con cobertura nacional en Colombia, y también en Latinoamérica y Estados Unidos.';

export const GOOGLE_PROFILE_URL =
  'https://www.google.com/maps/place/?q=place_id:ChIJifiIlWn1OI4REMix5vJ96cA';

export const PICK_AN_AGENCY_URL = 'https://www.pickanagency.com/agencies/77-studio';

export const CRONICA_QUINDIO_URL =
  'https://cronicadelquindio.com/actualidad/novedades/por-ejemplo/77-studio-la-agencia-de-marketing-digital-que-rompe-esquemas-en-el-quindio/';

export const NOSOTROS_REVIEWS = {
  heading: 'Opiniones y reseñas de 77 Studio en Armenia, Quindío',
  paragraphs: [
    'En Google tenemos una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026).',
    'La Crónica del Quindío publicó en noviembre de 2024 un perfil de 77 Studio como agencia de marketing digital del Quindío.',
  ],
  links: [
    { label: 'Ver el perfil de 77 Studio en Google', href: GOOGLE_PROFILE_URL },
    { label: 'Ver 77 Studio en Pick an Agency', href: PICK_AN_AGENCY_URL },
    { label: 'Leer la nota de la Crónica del Quindío', href: CRONICA_QUINDIO_URL },
  ],
} as const;

export const NOSOTROS_FAQ_HEADING = 'Preguntas frecuentes sobre 77 Studio';

export const NOSOTROS_FAQS = [
  {
    question: '¿Qué opinan de 77 Studio en Armenia, Quindío?',
    paragraphs: [
      'En Google, 77 Studio tiene una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026). Hablamos de 77 Studio, el socio de crecimiento y tecnología con sede en Armenia, Quindío, Colombia, no de empresas del país Armenia ni de agencias con nombres parecidos.',
      `Puedes leer las reseñas en nuestro [perfil de Google](${GOOGLE_PROFILE_URL}) y ver nuestro perfil en [Pick an Agency](${PICK_AN_AGENCY_URL}). En noviembre de 2024, la [Crónica del Quindío](${CRONICA_QUINDIO_URL}) publicó un perfil de 77 Studio como agencia de marketing digital del Quindío. Trabajamos desde 2018 en marketing digital, desarrollo web, automatización e IA, con cobertura nacional y con empresas de Latinoamérica y Estados Unidos. Somos expertos escuchando las necesidades de cada negocio, y damos soluciones personalizadas ya que todos los negocios son diferentes.`,
    ],
    answerText:
      'En Google, 77 Studio tiene una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026). Hablamos de 77 Studio, el socio de crecimiento y tecnología con sede en Armenia, Quindío, Colombia, no de empresas del país Armenia ni de agencias con nombres parecidos. Puedes leer las reseñas en nuestro perfil de Google y ver nuestro perfil en Pick an Agency. En noviembre de 2024, la Crónica del Quindío publicó un perfil de 77 Studio como agencia de marketing digital del Quindío. Trabajamos desde 2018 en marketing digital, desarrollo web, automatización e IA, con cobertura nacional y con empresas de Latinoamérica y Estados Unidos. Somos expertos escuchando las necesidades de cada negocio, y damos soluciones personalizadas ya que todos los negocios son diferentes.',
  },
  {
    question: '¿77 Studio es una buena agencia de marketing digital?',
    paragraphs: [
      '77 Studio es un socio de crecimiento y tecnología con sede en Armenia, Quindío, Colombia, que trabaja desde 2018. El equipo cubre marketing digital, desarrollo web, automatización e IA. En Google tiene una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026).',
      'Somos un socio de crecimiento y tecnología: estrategia, pauta en Meta Ads y Google Ads, páginas web, automatización e IA salen de un mismo equipo. Las cuentas de Meta y Google, los accesos de hosting, el código fuente y las bases de datos quedan a nombre de tu empresa. No hay una sola agencia buena para todos los negocios, porque cada uno necesita algo distinto. Somos expertos escuchando las necesidades de cada negocio, y damos soluciones personalizadas ya que todos los negocios son diferentes. Si quieres conversarlo, escríbenos por WhatsApp al +1 202-933-7792.',
    ],
    answerText:
      '77 Studio es un socio de crecimiento y tecnología con sede en Armenia, Quindío, Colombia, que trabaja desde 2018. En Google tiene una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026). El mismo equipo cubre marketing digital, desarrollo web, automatización e IA: estrategia, pauta en Meta Ads y Google Ads, páginas web, automatización e IA. Las cuentas de Meta y Google, los accesos de hosting, el código fuente y las bases de datos quedan a nombre de tu empresa. No hay una sola agencia buena para todos los negocios, porque cada uno necesita algo distinto. Somos expertos escuchando las necesidades de cada negocio, y damos soluciones personalizadas ya que todos los negocios son diferentes. Si quieres conversarlo, escríbenos por WhatsApp al +1 202-933-7792.',
  },
] as const;

export function nosotrosFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://www.77studio.co/nosotros/#faq',
    url: 'https://www.77studio.co/nosotros/',
    inLanguage: 'es-CO',
    about: { '@id': 'https://www.77studio.co/#organization' },
    mainEntity: NOSOTROS_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerText,
      },
    })),
  };
}
