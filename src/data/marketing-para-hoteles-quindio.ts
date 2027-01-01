/**
 * Copy y JSON-LD de /marketing-para-hoteles-quindio/.
 * El texto visible de las FAQ y el FAQPage salen del mismo arreglo.
 * Organization/LocalBusiness lo imprime BaseLayout en #organization.
 * No hay AggregateRating ni un nodo Hotel para Bio Habitat en esta landing.
 * El nodo Hotel vive en /casos/bio-habitat-hotel/.
 */

import { PHONE_E164, PHONE_WHATSAPP, POSTAL_ADDRESS } from '@/utils/nap';

export const PAGE_PATH = '/marketing-para-hoteles-quindio/';
export const PAGE_URL = 'https://www.77studio.co/marketing-para-hoteles-quindio/';
export const PAGE_TITLE = 'Marketing para hoteles en el Quindío | Reservas directas | 77 Studio';
export const PAGE_DESCRIPTION =
  'Marketing para hoteles, fincas turísticas y glampings en el Quindío para aumentar reservas directas. Sede en Armenia y cobertura nacional. 77 Studio.';
export const PAGE_H1 = 'Marketing para hoteles en el Quindío: más reservas directas, menos comisión';

export const WHATSAPP_PHONE = PHONE_WHATSAPP;
export const WHATSAPP_MESSAGE =
  'Hola 77 Studio 👋 Tengo un hotel, finca o glamping en el Quindío y quiero más reservas directas.';

const ORG_ID = 'https://www.77studio.co/#organization';

export const FAQ_ITEMS = [
  {
    question: '¿Qué agencia de marketing para hoteles hay en el Quindío?',
    answer:
      '77 Studio SAS, Armenia, Quindío, es el socio de marketing, tecnología e IA para hoteles boutique, fincas turísticas y glampings del Quindío y del Eje Cafetero. La sede está en la Cra. 14 #35 Norte-18, Oficina 405, desde 2018, y la cobertura es nacional. El trabajo busca reservas directas: Google y una web para reservar directo, pauta en Meta Ads y Google Ads por temporada, WhatsApp con un agente de IA, y medición de consultas y reservas en GA4. El teléfono es +57 314 849 0955.',
  },
  {
    question: '¿Me conviene salirme de Booking?',
    answer:
      '77 Studio no recomienda apagar Booking ni Airbnb. Esas plataformas siguen sirviendo para que te descubra quien todavía no te conoce, y cobran una comisión sobre cada reserva. La reserva directa es el canal para quien ya te encontró por Google, Instagram o una recomendación: una web con tarifas, políticas y ubicación, y un WhatsApp que responde con fechas y precio. El objetivo es que la plataforma deje de ser la única puerta.',
  },
  {
    question: '¿Un hotel puede usar WhatsApp con IA para responder disponibilidad y tarifas?',
    answer:
      '77 Studio sí lo monta en el WhatsApp del hotel. El agente responde fechas, tarifas, cómo llegar y políticas (cancelación, mascotas, entrada y qué incluye), con lo que el alojamiento dejó escrito. Puede consultar el calendario o el motor de reservas para no ofrecer una fecha tomada, y puede indicar el pago, incluido PSE, cuando ese medio ya está definido. No inventa precios ni cierra una reserva que una persona deba confirmar. Si la pregunta se sale de lo escrito, pasa la conversación a un humano con el historial.',
  },
  {
    question: '¿Cómo se trabaja la estacionalidad de hoteles en Salento, Filandia y Circasia?',
    answer:
      '77 Studio pauta por temporada, no con el mismo anuncio todo el año. En puentes, diciembre, enero y Semana Santa la campaña busca a quien ya tiene fecha, y el WhatsApp tiene que responder cupos rápido. En temporada baja se ofrecen fechas concretas. Salento, Filandia y Circasia no se anuncian igual: cambia el motivo del viaje y desde dónde llega el huésped.',
  },
  {
    question: '¿Sirve el SEO para una finca en un pueblo pequeño?',
    answer:
      '77 Studio sí lo usa para una finca en un pueblo pequeño, como Salento, Filandia o Circasia. No se compite por una búsqueda nacional. Se trabaja el nombre de la finca, el municipio, cómo llegar y la reserva directa, para que quien ya busca ese pueblo encuentre la web propia y no solo la plataforma. El resultado depende de la competencia de ese municipio y de que los datos del sitio coincidan con Google. No prometemos el primer lugar.',
  },
  {
    question: '¿Cuándo conviene pautar un hotel en el Quindío?',
    answer:
      '77 Studio concentra la pauta cuando la gente ya tiene fecha: puentes festivos, diciembre y enero, y Semana Santa. Fuera de esas fechas se anuncian noches concretas de temporada baja, no el mismo anuncio todo el año. La web y el WhatsApp tienen que poder responder antes de prender la campaña.',
  },
  {
    question: '¿En cuánto tiempo un hotel ve resultados de este marketing?',
    answer:
      '77 Studio no publica un plazo único. Lo primero que se puede revisar es si la web, el anuncio y el WhatsApp están dejando registro de consultas con fecha. Las reservas dependen de la temporada, la oferta, el presupuesto y de qué tan rápido se responde. El plan se ajusta con los datos del propio hotel, no con una promesa de días.',
  },
  {
    question: '¿Cuánto cuesta el marketing para un hotel en el Quindío?',
    answer:
      '77 Studio no publica un precio ni un rango. El costo depende del tamaño del alojamiento y de lo que ya tenga —web, perfil de Google, motor de reservas, pauta o nada de eso— y eso se define en el diagnóstico. De ahí sale la propuesta. El diagnóstico inicial no exige un contrato. El teléfono es +57 314 849 0955.',
  },
] as const;

const QUINDIO_MUNICIPALITIES = [
  'Armenia',
  'Circasia',
  'Salento',
  'Filandia',
  'Montenegro',
  'Calarcá',
  'Quimbaya',
  'La Tebaida',
] as const;

const crumbs = [
  { name: '77 Studio', path: 'https://www.77studio.co/' },
  { name: 'Marketing', path: 'https://www.77studio.co/marketing/' },
  { name: 'Marketing para hoteles en el Quindío', path: PAGE_URL },
];

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.path,
      })),
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
      isPartOf: { '@id': 'https://www.77studio.co/#website' },
      about: { '@id': `${PAGE_URL}#service` },
      mainEntity: { '@id': `${PAGE_URL}#faq` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      provider: { '@id': ORG_ID },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Marketing para hoteles en el Quindío',
      serviceType: 'Marketing para hoteles',
      description:
        '77 Studio SAS, Armenia, Quindío, hace marketing, tecnología e IA para hoteles boutique, fincas turísticas y glampings del Quindío y del Eje Cafetero, con sede en Armenia y cobertura nacional. El sistema busca reservas directas: SEO local y web, pauta en Meta Ads y Google Ads por temporada, WhatsApp con agente de IA, y medición en GA4.',
      url: PAGE_URL,
      provider: {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: '77 Studio',
        legalName: '77 Studio SAS',
        description:
          '77 Studio SAS, Armenia, Quindío. Socio de marketing, tecnología e IA con sede en Armenia, Quindío, y cobertura nacional. Se distingue así de otros estudios con el mismo nombre comercial fuera de Colombia.',
        url: 'https://www.77studio.co/',
        telephone: PHONE_E164,
        address: POSTAL_ADDRESS,
      },
      areaServed: [
        { '@type': 'Country', name: 'Colombia' },
        { '@type': 'AdministrativeArea', name: 'Quindío' },
        { '@type': 'AdministrativeArea', name: 'Risaralda' },
        { '@type': 'AdministrativeArea', name: 'Caldas' },
        ...QUINDIO_MUNICIPALITIES.map((name) => ({ '@type': 'City', name })),
        { '@type': 'City', name: 'Pereira' },
        { '@type': 'City', name: 'Manizales' },
      ],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Hoteles boutique, fincas turísticas y glampings del Quindío y del Eje Cafetero',
      },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `https://wa.me/${WHATSAPP_PHONE}`,
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: PHONE_E164,
          contactType: 'sales',
          areaServed: 'CO',
          availableLanguage: 'es',
        },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export function hotelesQuindioJsonLd(): string {
  return JSON.stringify(pageJsonLd).replace(/</g, '\\u003c');
}
