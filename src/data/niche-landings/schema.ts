/**
 * JSON-LD de las landings de nicho.
 * FAQ visible y FAQPage salen del mismo arreglo.
 * Organization/LocalBusiness lo imprime BaseLayout.
 * No hay AggregateRating.
 */

import { PHONE_E164, POSTAL_ADDRESS } from '@/utils/nap';
import { WHATSAPP_PHONE, type NicheLanding } from './types';

const ORG_ID = 'https://www.77studio.co/#organization';
const ORIGIN = 'https://www.77studio.co';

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

export function nichePageUrl(path: string): string {
  return `${ORIGIN}${path}`;
}

export function nicheJsonLd(niche: NicheLanding): string {
  const pageUrl = nichePageUrl(niche.path);
  const crumbs = [
    { name: '77 Studio', path: `${ORIGIN}/` },
    { name: 'Marketing', path: `${ORIGIN}/marketing/` },
    { name: niche.crumbName, path: pageUrl },
  ];

  const pageJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.path,
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: niche.title,
        description: niche.description,
        inLanguage: 'es-CO',
        isPartOf: { '@id': `${ORIGIN}/#website` },
        about: { '@id': `${pageUrl}#service` },
        mainEntity: { '@id': `${pageUrl}#faq` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        provider: { '@id': ORG_ID },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: niche.serviceName,
        serviceType: niche.serviceType,
        description: niche.serviceDescription,
        url: pageUrl,
        provider: {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: '77 Studio',
          legalName: '77 Studio SAS',
          description:
            '77 Studio SAS, Armenia, Quindío. Socio de marketing, tecnología e IA con sede en Armenia, Quindío, y cobertura nacional. Se distingue así de otros estudios con el mismo nombre comercial fuera de Colombia.',
          url: `${ORIGIN}/`,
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
          audienceType: niche.audienceType,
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
        '@id': `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: niche.faqs.map((faq) => ({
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

  return JSON.stringify(pageJsonLd).replace(/</g, '\\u003c');
}
