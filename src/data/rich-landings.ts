import type { Faq } from '@/data/local-coverage';

/**
 * Landings locales con copia ampliada (Armenia · páginas web, Armenia · marketing digital,
 * Pereira · Meta Ads y Google Ads).
 * El texto visible y el JSON-LD salen de esta misma fuente. Los enlaces van en Markdown mínimo
 * (**negrita** y [texto](ruta)) y se renderizan con inlineMd.
 * WhatsApp: estas páginas usan el canal de Sofía +1 202-933-7792 (whatsappPhone).
 */

/** Frase única del recuento de reseñas. Va en el recuadro y en la primera FAQ, idéntica. */
const ARMENIA_MARKETING_GOOGLE_REVIEWS =
  'En Google tenemos una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026).';

export type RichPart =
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] };

export interface RichFaq extends Faq {
  /** Línea de enlace interno que solo se ve en la página; no entra en el JSON-LD. */
  more?: string;
}

export interface RichLanding {
  title: string;
  description: string;
  crumbName: string;
  eyebrow: string;
  h1: string;
  lead: string[];
  whatsappPhone: string;
  whatsappMessage: string;
  /** Recuadro visible. No se marca como AggregateRating ni Review. */
  reviews?: { title: string; text: string; link: string };
  factsTitle: string;
  facts: string[];
  blocks: { heading: string; parts: RichPart[] }[];
  faqHeading: string;
  faqs: RichFaq[];
  cta: { title: string; text: string; whatsappMessage: string };
  /** Nodo Service del JSON-LD, tal cual lo validó la copia. */
  serviceSchema: Record<string, unknown>;
}

export const RICH_LANDINGS: Record<string, RichLanding> = {
  "armenia/paginas-web": {
    "title": "Páginas web en Armenia, Quindío: diseño y desarrollo | 77 Studio",
    "description": "Diseñamos y desarrollamos páginas web y landing pages en Armenia, Quindío, desde nuestra sede en el norte de la ciudad. Sitios rápidos, conectados a WhatsApp y a tu CRM. Cotiza por WhatsApp.",
    "crumbName": "Páginas web en Armenia",
    "eyebrow": "Armenia · sede principal",
    "h1": "Páginas web en Armenia, Quindío: diseño y desarrollo para empresas",
    "lead": [
      "**77 Studio diseña y desarrolla páginas web y landing pages para empresas de Armenia y del Quindío, desde su sede en el norte de la ciudad.** Cada sitio sale con un objetivo comercial claro (que te escriban, que te cotice o que te reserve), carga rápido en el celular y deja el contacto por WhatsApp o formulario conectado a donde tu equipo ya trabaja. El mismo equipo hace la web, la pauta y la automatización, así que el sitio no queda aislado del resto de tu marketing.",
      "Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, porque todos los negocios son diferentes."
    ],
    "whatsappPhone": "12029337792",
    "whatsappMessage": "Hola 77 Studio 👋 Quiero una página web para mi empresa en Armenia.",
    "factsTitle": "Datos rápidos",
    "facts": [
      "**Sede principal:** Cra. 14 #35 Norte-18, Oficina 405, Armenia, Quindío.",
      "**Teléfono:** +57 314 849 0955. **WhatsApp (Sofía):** +1 202-933-7792.",
      "**Horario:** lunes a viernes de 8:00 a. m. a 7:00 p. m.; sábados de 8:00 a. m. a 12:30 p. m.; domingos cerrado.",
      "**Atendemos:** Armenia, Calarcá, Circasia, Montenegro, Quimbaya, La Tebaida, Filandia, Salento y el resto del Quindío. También trabajamos con empresas de otras ciudades de Colombia por videollamada.",
      "**Reunión de arranque:** en nuestra sede o por videollamada."
    ],
    "blocks": [
      {
        "heading": "Qué entregamos en una página web",
        "parts": [
          {
            "t": "p",
            "text": "Un proyecto web con 77 Studio puede incluir, según lo que tu negocio necesite:"
          },
          {
            "t": "ul",
            "items": [
              "**Sitio institucional:** portada que dice a quién atiendes y qué haces, páginas de servicio, contacto, ubicación y datos reales del negocio.",
              "**Landing page de campaña:** una sola oferta, una prueba clara y un botón, pensada para recibir tráfico de Meta Ads o Google Ads.",
              "**Rediseño o migración:** pasamos un sitio lento (por ejemplo, uno con muchos plugins) a una base más rápida y fácil de mantener.",
              "**Catálogo con venta por WhatsApp:** productos o servicios con botón directo a la conversación. Un comercio con inventario complejo es otro proyecto y lo decimos antes de empezar.",
              "**Formularios y WhatsApp conectados:** cada contacto llega a donde tu equipo responde, sin depender de un correo que nadie mira.",
              "**SEO local de base:** títulos, descripciones, estructura de páginas, datos estructurados (schema) y enlaces internos para que Google y los asistentes de IA entiendan qué haces y dónde.",
              "**Medición:** Google Analytics 4 y seguimiento de los botones de contacto, para saber qué página trae mensajes. Si hay pauta, también el seguimiento de conversiones.",
              "**Propiedad tuya:** el dominio, el hosting y el código del sitio quedan a nombre de tu empresa."
            ]
          }
        ]
      },
      {
        "heading": "Cómo trabajamos una página web (paso a paso)",
        "parts": [
          {
            "t": "ol",
            "items": [
              "**Entendemos tu negocio.** Qué vendes, a quién, por dónde llegan hoy los clientes y qué acción quieres que haga quien visita el sitio.",
              "**Definimos la estructura y el texto.** Armamos qué páginas hacen falta y escribimos el mensaje contigo, que eres quien conoce el negocio. No inventamos premios, cifras ni testimonios.",
              "**Diseñamos y desarrollamos.** Diseño pensado primero para el celular, con WhatsApp y formulario a la vista. Construimos con una base estática y rápida, sin una pila de plugins que frene el sitio.",
              "**Conectamos y medimos.** Formulario, WhatsApp, analítica y, si hay pauta, el seguimiento de conversiones.",
              "**Publicamos y acordamos quién edita qué.** Hay proyectos donde tu equipo actualiza los textos y otros donde lo hacemos nosotros. Lo dejamos escrito desde el inicio."
            ]
          },
          {
            "t": "p",
            "text": "El tiempo de cada proyecto depende del alcance y de qué tan rápido lleguen textos, fotos y aprobaciones. Lo definimos en el diagnóstico, no antes."
          }
        ]
      },
      {
        "heading": "¿Landing page o sitio completo? Cómo elegir",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Landing page:** si tienes una oferta o un servicio concreto que quieres anunciar (una matrícula, una temporada, un servicio nuevo) y necesitas que el anuncio caiga en una página que repita esa misma promesa.",
              "**Sitio de varias páginas:** si vendes varios servicios, quieres aparecer en Google por cada uno y necesitas explicar tu empresa con calma.",
              "**Catálogo con WhatsApp:** si tu venta es de productos simples y la conversación cierra la compra."
            ]
          },
          {
            "t": "p",
            "text": "Si dudas, lo vemos en la primera conversación. Mira también [Por qué tu página web puede estar desperdiciando los clics de tus anuncios](/blog/pagina-web-pereira-desperdicia-clics-de-anuncios/) (las señales aplican igual en Armenia)."
          }
        ]
      },
      {
        "heading": "Situaciones frecuentes en Armenia y el Quindío",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Solo tienes Instagram.** Necesitas una dirección web que se pueda anunciar y que Google entienda. El perfil queda como canal, no como única vitrina.",
              "**Tu sitio carga lento en el celular.** Quien compara tres hoteles desde el bus se queda con el que abre primero. Reducimos peso y subimos el mensaje principal.",
              "**Hotel, finca o negocio turístico en Montenegro, Filandia, Salento o Circasia.** La web tiene que decir dónde está la operación y cómo reservar directo. Lee [Reservas directas para hoteles y fincas del Quindío](/blog/reservas-directas-hotel-finca-quindio/).",
              "**Ya haces pauta.** La landing de la campaña es distinta de la página institucional: una habla de una oferta, la otra explica la empresa. Mezclarlas hace rebotar el anuncio. Más en [Meta Ads y Google Ads en Armenia](/eje-cafetero/armenia/marketing-digital/).",
              "**Quieres que te escriban y no se pierda nadie.** Conectamos el sitio con WhatsApp y un CRM: [CRM para vender por WhatsApp en Armenia](/blog/crm-para-vender-por-whatsapp-armenia/) y [automatización en Armenia](/eje-cafetero/armenia/automatizacion/)."
            ]
          }
        ]
      },
      {
        "heading": "Algunos sitios que hemos desarrollado",
        "parts": [
          {
            "t": "p",
            "text": "77 Studio opera en Armenia desde 2018. Estos son sitios web que hemos desarrollado. La ciudad se indica solo cuando el propio sitio la muestra; no atribuimos resultados ni cifras a estos proyectos."
          },
          {
            "t": "ul",
            "items": [
              "**[Yamaha del Café](https://yamahadelcafe.co/).** Concesionario de motocicletas Yamaha, partes y accesorios, con sede principal en Armenia, Quindío.",
              "**[Inversiones Consumar](https://inversionesconsumar.com/).** Distribuidor autorizado de Aguardiente Antioqueño, Ron Medellín e Hidratao, con sede en la vía Armenia–La Tebaida, Quindío. El sitio también indica operación en La Guajira.",
              "**[Antara Resort](https://antararesort.com/).** Hotel y retiro de bienestar en el Eje Cafetero, con habitaciones, gastronomía y experiencias.",
              "**[RentYa](https://rentya.co/).** Sitio para comprar una moto Yamaha desde Estados Unidos o Europa y recibirla en Colombia."
            ]
          },
          {
            "t": "p",
            "text": "Un trabajo distinto, de automatización, está documentado en [Casa Tuning](/casos/casa-tuning/), taller automotriz de Armenia: un CRM con avisos automáticos por WhatsApp. No es un caso de diseño web. Todos los casos de [/casos/](/casos/) son proyectos confirmados por el cliente."
          },
          {
            "t": "p",
            "text": "La Crónica del Quindío publicó un perfil de 77 Studio en noviembre de 2024: [leer la nota](https://cronicadelquindio.com/sin-categoria/77-studio-la-agencia-de-marketing-digital-que-rompe-esquemas-en-el-quindio/)."
          }
        ]
      },
      {
        "heading": "Por qué elegir un equipo de Armenia",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Estamos en la ciudad.** Sede en el norte de Armenia desde donde atendemos el Quindío; puedes visitarnos o reunirte por videollamada.",
              "**Un solo equipo para web, pauta y automatización.** No tres proveedores que no se hablan. 77 Studio es un socio de crecimiento y tecnología, no solo quien «hace la página».",
              "**Soluciones a la medida.** Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, porque todos los negocios son diferentes."
            ]
          }
        ]
      },
      {
        "heading": "Un mismo servicio en otras ciudades y en todo el sitio",
        "parts": [
          {
            "t": "ul",
            "items": [
              "[Páginas web en Pereira](/eje-cafetero/pereira/paginas-web/) · [Páginas web en Manizales](/eje-cafetero/manizales/paginas-web/)",
              "[Armenia: vista general](/eje-cafetero/armenia/) · [Cobertura del Eje Cafetero](/eje-cafetero/) · [Desarrollo web en todo el sitio](/web/)",
              "Otros servicios en Armenia: [Marketing digital](/eje-cafetero/armenia/marketing-digital/) · [Automatización](/eje-cafetero/armenia/automatizacion/) · [Agentes de IA](/eje-cafetero/armenia/agentes-ia/)",
              "[Quiénes somos](/nosotros/) · [Casos](/casos/)"
            ]
          }
        ]
      }
    ],
    "faqHeading": "Preguntas frecuentes sobre páginas web en Armenia",
    "faqs": [
      {
        "question": "¿Quién diseña páginas web profesionales en Armenia, Quindío?",
        "answer": "77 Studio diseña y desarrolla páginas web y landing pages para empresas de Armenia y del Quindío desde su sede en la Cra. 14 #35 Norte-18, Oficina 405. Hacemos sitios institucionales, landing pages de campaña, catálogos con venta por WhatsApp y rediseños, y los conectamos con WhatsApp, analítica y, si hace falta, con un CRM. En Armenia también trabajan otras agencias y desarrolladores; lo importante es que el sitio tenga un objetivo comercial claro y que el equipo te acompañe después de publicarlo."
      },
      {
        "question": "¿Cuánto cuesta una página web en Armenia?",
        "answer": "El precio depende del alcance: cuántas páginas, si hay catálogo, qué integraciones necesitas (WhatsApp, CRM, analítica), si hay que redactar textos o producir fotos y quién va a editar el sitio después. No publicamos una tarifa fija porque dos negocios con la misma cantidad de páginas pueden necesitar cosas muy distintas. Después de una primera conversación te enviamos una propuesta con alcance y valor, sin compromiso de contrato."
      },
      {
        "question": "¿Cuánto se demora en estar lista?",
        "answer": "Depende del alcance y de qué tan rápido lleguen textos, fotos y aprobaciones. Una landing de una oferta no se demora lo mismo que un sitio de varias páginas con catálogo. El plazo se define por escrito en el diagnóstico, antes de empezar."
      },
      {
        "question": "¿Necesito página web si ya vendo por Instagram y WhatsApp?",
        "answer": "Probablemente sí. Las redes son canales prestados: dependen de un algoritmo y no te dan una dirección que Google pueda mostrar cuando alguien busca tu servicio. Una página propia explica qué haces, dónde estás y cómo contactarte, y las redes y el WhatsApp siguen funcionando como canales de contacto."
      },
      {
        "question": "¿Tienen oficina en Armenia?",
        "answer": "Sí. Nuestra sede está en la Cra. 14 #35 Norte-18, Oficina 405, Armenia, Quindío. Atendemos de lunes a viernes de 8:00 a. m. a 7:00 p. m. y los sábados de 8:00 a. m. a 12:30 p. m. Las reuniones pueden ser en la sede o por videollamada. Teléfono: +57 314 849 0955."
      },
      {
        "question": "¿La página me va a aparecer sola en Google (o en ChatGPT)?",
        "answer": "Una buena base técnica ayuda: velocidad, estructura clara, datos estructurados y contenido útil. Aparecer en el primer lugar para búsquedas como «agencia» o «hotel en Salento» también depende de la competencia, de los enlaces, de las reseñas y del contenido. No prometemos posiciones."
      },
      {
        "question": "¿Puedo editar la página después de entregada?",
        "answer": "Se acuerda desde el inicio. Hay proyectos donde tu equipo actualiza textos e imágenes y otros donde nos encargamos nosotros. No lo dejamos implícito."
      },
      {
        "question": "¿El dominio, el hosting y el código quedan a mi nombre?",
        "answer": "Sí. Nuestra política es que las cuentas, los accesos de hosting y el código fuente sean de tu empresa."
      },
      {
        "question": "¿Hacen tiendas en línea?",
        "answer": "Si tu venta es un catálogo simple con cierre por WhatsApp, sí cabe en un proyecto web. Un comercio con inventario complejo, pasarela de pagos y logística es otro proyecto y lo decimos antes de empezar."
      },
      {
        "question": "¿Pueden conectar la página con WhatsApp y con mi CRM?",
        "answer": "Sí. El formulario y el botón de WhatsApp pueden quedar conectados a donde tu equipo atiende, y podemos automatizar los avisos y el seguimiento.",
        "more": "Más en [CRM para vender por WhatsApp en Armenia](/blog/crm-para-vender-por-whatsapp-armenia/)."
      },
      {
        "question": "¿Atienden empresas fuera de Armenia?",
        "answer": "Sí, trabajamos con empresas de otros municipios del Quindío y de otras ciudades de Colombia por videollamada. Nuestra sede está en Armenia; en Pereira y Manizales atendemos con cobertura nacional, sin oficina física."
      }
    ],
    "cta": {
      "title": "Cuéntanos qué necesita tu negocio",
      "text": "Escríbenos por WhatsApp o déjanos tus datos y te decimos, sin compromiso, qué tipo de página tiene sentido para ti.",
      "whatsappMessage": "Hola 77 Studio 👋 Quiero una página web para mi empresa en Armenia."
    },
    "serviceSchema": {
      "@type": "Service",
      "@id": "https://www.77studio.co/eje-cafetero/armenia/paginas-web/#service",
      "name": "Diseño y desarrollo de páginas web en Armenia, Quindío",
      "serviceType": "Diseño y desarrollo de páginas web",
      "description": "Páginas web institucionales, landing pages de campaña, catálogos con venta por WhatsApp y rediseños para empresas de Armenia y el Quindío, con WhatsApp, formularios y analítica conectados.",
      "url": "https://www.77studio.co/eje-cafetero/armenia/paginas-web/",
      "provider": {
        "@id": "https://www.77studio.co/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Armenia",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Quindío",
            "containedInPlace": {
              "@type": "Country",
              "name": "Colombia"
            }
          }
        },
        {
          "@type": "City",
          "name": "Calarcá"
        },
        {
          "@type": "City",
          "name": "Circasia"
        },
        {
          "@type": "City",
          "name": "Montenegro"
        },
        {
          "@type": "City",
          "name": "Quimbaya"
        },
        {
          "@type": "City",
          "name": "La Tebaida"
        },
        {
          "@type": "City",
          "name": "Filandia"
        },
        {
          "@type": "City",
          "name": "Salento"
        },
        {
          "@type": "Country",
          "name": "Colombia"
        }
      ],
      "availableLanguage": "es",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Qué incluye un proyecto web",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sitio institucional"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Landing page de campaña"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Rediseño y migración de sitio web"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Catálogo con venta por WhatsApp"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Formularios, WhatsApp y analítica conectados"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "SEO local de base y datos estructurados"
            }
          }
        ]
      }
    }
  },
  "pereira/marketing-digital": {
    "title": "Meta Ads y Google Ads en Pereira | 77 Studio",
    "description": "Gestionamos Meta Ads y Google Ads para empresas de Pereira, Dosquebradas y La Virginia. Sede en Armenia, cobertura nacional. Anuncio, página y respuesta medidos de punta a punta.",
    "crumbName": "Meta Ads y Google Ads en Pereira",
    "eyebrow": "Pereira · cobertura nacional · sede en Armenia",
    "h1": "Meta Ads y Google Ads en Pereira",
    "lead": [
      "**77 Studio gestiona campañas de Meta Ads (Facebook e Instagram) y Google Ads para empresas de Pereira, Dosquebradas y La Virginia, con sede en Armenia, Quindío, y cobertura nacional.** Diseñamos las campañas, los anuncios y la landing a la que llega el clic, conectamos la medición y revisamos qué pasa después: si el mensaje se responde, si hay cita o cotización y cuánto cuesta cada resultado. Una sola cuenta de anuncios tuya, un solo equipo.",
      "Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, porque todos los negocios son diferentes."
    ],
    "whatsappPhone": "12029337792",
    "whatsappMessage": "Hola 77 Studio 👋 Quiero hablar de Meta Ads y Google Ads para mi empresa en Pereira.",
    "factsTitle": "Respuesta directa",
    "facts": [
      "**Qué hacemos:** gestión de Meta Ads y Google Ads, creatividades, landing y medición para empresas de Pereira.",
      "**Dónde:** Pereira, Dosquebradas, La Virginia, Santa Rosa de Cabal y Cartago, y cualquier ciudad de Colombia por videollamada.",
      "**Quiénes somos:** 77 Studio, socio de crecimiento y tecnología con sede en Armenia, Quindío. En Pereira trabajamos con cobertura nacional: no tenemos oficina física en Pereira. Las reuniones son virtuales; si el negocio ya está cerrado, podemos vernos en persona.",
      "**Cuánto cuesta:** depende del alcance. Los honorarios de gestión van aparte de lo que inviertes en anuncios, y esa inversión se paga directamente a Google o Meta desde tu cuenta. Te enviamos propuesta tras una primera conversación."
    ],
    "blocks": [
      {
        "heading": "Qué incluye la gestión de pauta",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Estructura de cuentas y campañas:** organizadas por objetivo, público y servicio, no una sola campaña para todo.",
              "**Google Ads (búsqueda):** captura de quien ya escribió lo que busca, con anuncios que coinciden con esa frase y con la ciudad.",
              "**Meta Ads (Facebook e Instagram):** demanda que la gente todavía no busca, o ventas donde la decisión se toma por confianza visual, con remarketing.",
              "**Creatividades y copys:** anuncios gráficos y en video, con varias versiones para probar.",
              "**Landing de destino:** una página que repite la promesa del anuncio y deja un camino directo a WhatsApp. Ver [páginas web en Pereira](/eje-cafetero/pereira/paginas-web/).",
              "**Medición:** seguimiento de conversiones y Google Analytics 4, para saber qué anuncio trajo cada mensaje o cada cita.",
              "**Seguimiento después del clic:** revisamos si los mensajes se responden a tiempo y si la cotización no se pierde. Ver [Seguimiento por WhatsApp después del anuncio](/blog/seguimiento-whatsapp-despues-del-anuncio/).",
              "**Reportes:** resultados en mensajes respondidos, citas, cotizaciones y costo por resultado, no solo clics.",
              "**Tus cuentas son tuyas:** la cuenta de anuncios, el píxel y los accesos quedan a nombre de tu empresa."
            ]
          }
        ]
      },
      {
        "heading": "¿Meta Ads o Google Ads? Cuándo usar cada uno en Pereira",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Google Ads** cuando la persona ya busca: clínicas, educación, repuestos, software, abogados, hoteles de paso. El anuncio tiene que decir lo que escribió y la ciudad (incluida Dosquebradas si el consultorio queda allá).",
              "**Meta Ads** cuando hay que mostrar una oferta que aún no se busca, o cuando el ticket se decide por confianza visual.",
              "**Los dos juntos** funcionan mejor cuando comparten creatividades y, sobre todo, el mismo destino: una landing y un canal de respuesta. Meta despierta la demanda y Google captura la búsqueda."
            ]
          },
          {
            "t": "p",
            "text": "No hace falta usar los dos desde el primer día. El diagnóstico decide por dónde empezar según tu oferta, tu presupuesto y tu capacidad de atender."
          }
        ]
      },
      {
        "heading": "Por qué a veces la pauta «se ve cara»",
        "parts": [
          {
            "t": "p",
            "text": "Casi siempre el anuncio sí trae mensajes y el cuello está después: nadie responde a tiempo, la página no dice dónde atiendes ni cómo reservar, o el vendedor no tiene el dato. Antes de subir presupuesto revisamos esa cadena. Si no, Pereira se siente «muy competido» cuando el problema es interno. Dos lecturas útiles: [Qué medir en Meta Ads antes de subir el presupuesto](/blog/que-medir-en-meta-ads-antes-de-subir-presupuesto/) y [¿Tu página web en Pereira está desperdiciando los clics de tus anuncios?](/blog/pagina-web-pereira-desperdicia-clics-de-anuncios/)."
          }
        ]
      },
      {
        "heading": "Situaciones frecuentes en Pereira",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Clínicas y laboratorios.** Campañas por servicio y por sede, con agenda. Un anuncio de «salud integral» para toda el área metropolitana suele traer curiosos.",
              "**Distribuidores y comercio.** Búsqueda de quien ya compra el producto y seguimiento de la cotización para que no se quede en el WhatsApp de un solo vendedor.",
              "**Educación.** Picos de inscripción: la campaña se enciende antes, no el día en que abren matrículas y el chat ya colapsó.",
              "**Hoteles y turismo de paso.** Quien vuela a Matecaña o va hacia Santa Rosa de Cabal busca la noche anterior. Importa aparecer en esa búsqueda y mostrar cómo reservar.",
              "**Empresas con sede en Dosquebradas, La Virginia o Cartago.** Nombrar el municipio en el anuncio y en la página evita que el clic se sienta engañado."
            ]
          }
        ]
      },
      {
        "heading": "Cómo trabajamos la pauta (paso a paso)",
        "parts": [
          {
            "t": "ol",
            "items": [
              "**Entendemos.** Revisamos el negocio, a quién le vende, por dónde llegan las preguntas y dónde se atasca la operación. Sin ese mapa no proponemos pauta ni software.",
              "**Proponemos.** Un plan concreto: qué canal, qué página, qué flujo de respuesta y qué se mide. El alcance cabe en una conversación, no en un documento eterno.",
              "**Creamos y lanzamos.** Campañas, creatividades, landing y medición, con presupuestos controlados al inicio.",
              "**Optimizamos.** Miramos mensajes respondidos, citas, cotizaciones y costo por resultado. Ajustamos lo que el número muestra, no lo que se siente en una reunión."
            ]
          },
          {
            "t": "p",
            "text": "Los tiempos dependen del alcance y de cuánto material y aprobación lleguen; se definen en el diagnóstico."
          }
        ]
      },
      {
        "heading": "Trabajamos con Pereira desde Armenia (sin oficina en Pereira)",
        "parts": [
          {
            "t": "p",
            "text": "La sede de 77 Studio está en Armenia (Cra. 14 #35 Norte-18, Oficina 405). En Pereira llevamos la cuenta por videollamada y WhatsApp, con cobertura nacional. No tenemos oficina física en Pereira. Las reuniones son virtuales; una vez cerrado el negocio, sí podemos reunirnos en persona."
          },
          {
            "t": "p",
            "text": "77 Studio opera desde Armenia desde 2018, y la Crónica del Quindío publicó un perfil de la empresa en noviembre de 2024: [leer la nota](https://cronicadelquindio.com/sin-categoria/77-studio-la-agencia-de-marketing-digital-que-rompe-esquemas-en-el-quindio/). Los casos confirmados por clientes están en [/casos/](/casos/)."
          }
        ]
      },
      {
        "heading": "El mismo servicio en otras ciudades y en todo el sitio",
        "parts": [
          {
            "t": "ul",
            "items": [
              "[Meta Ads y Google Ads en Armenia](/eje-cafetero/armenia/marketing-digital/) · [Marketing digital en Manizales](/eje-cafetero/manizales/marketing-digital/)",
              "[Pereira: vista general](/eje-cafetero/pereira/) · [Páginas web en Pereira](/eje-cafetero/pereira/paginas-web/) · [Automatización en Pereira](/eje-cafetero/pereira/automatizacion/) · [Agentes de IA en Pereira](/eje-cafetero/pereira/agentes-ia/)",
              "[Cobertura del Eje Cafetero](/eje-cafetero/) · [Marketing en todo el sitio](/marketing/) · [Quiénes somos](/nosotros/)"
            ]
          }
        ]
      }
    ],
    "faqHeading": "Preguntas frecuentes sobre Meta Ads y Google Ads en Pereira",
    "faqs": [
      {
        "question": "¿Qué agencia maneja Meta Ads y Google Ads en Pereira?",
        "answer": "77 Studio gestiona campañas de Meta Ads y Google Ads para empresas de Pereira, Dosquebradas y La Virginia, con sede en Armenia, Quindío, y cobertura nacional. Hacemos la estructura de campañas, las creatividades, la landing de destino y la medición, y revisamos qué pasa después del clic. En Pereira hay otras agencias de pauta; lo que nos diferencia es que web, pauta y seguimiento salen del mismo equipo."
      },
      {
        "question": "¿Tienen oficina en Pereira?",
        "answer": "No. Nuestra sede está en Armenia (Cra. 14 #35 Norte-18, Oficina 405). En Pereira trabajamos por videollamada y WhatsApp, con cobertura nacional. Las reuniones son virtuales; una vez cerrado el negocio, sí podemos reunirnos en persona. Teléfono: +57 314 849 0955."
      },
      {
        "question": "¿Cuánto cuesta gestionar Meta Ads y Google Ads?",
        "answer": "Hay dos costos separados: los honorarios de gestión y la inversión en anuncios. La inversión en anuncios se paga directamente a Google o Meta desde tu cuenta. Los honorarios dependen del alcance: cuántas plataformas, cuántas campañas, si incluye creatividades y landing, y cuánto seguimiento necesitas. No publicamos tarifa fija; tras una primera conversación te enviamos una propuesta, sin compromiso de contrato."
      },
      {
        "question": "¿Cuánto presupuesto en anuncios necesito?",
        "answer": "Depende de tu oferta, tu competencia y cuántas conversaciones puedes atender. Lo definimos en el diagnóstico con un presupuesto controlado al inicio, y lo subimos solo cuando los números muestran que la cadena anuncio, página y respuesta funciona.",
        "more": "Más en [qué medir antes de subir presupuesto](/blog/que-medir-en-meta-ads-antes-de-subir-presupuesto/)."
      },
      {
        "question": "¿En cuánto tiempo veo resultados?",
        "answer": "No damos un plazo único porque depende de la oferta, la página, el presupuesto y la rapidez con que se responde. Las plataformas necesitan datos para optimizar, así que acordamos desde el principio qué se mide y cuándo se revisa. No prometemos resultados en una fecha."
      },
      {
        "question": "¿Garantizan clientes?",
        "answer": "No. Garantizamos un sistema medible: anuncio, página y respuesta. El resultado depende de la oferta, el presupuesto y la capacidad de atender."
      },
      {
        "question": "¿Conviene empezar por Meta Ads o por Google Ads?",
        "answer": "Si tu cliente ya busca lo que vendes (salud, educación, repuestos, software, abogados), normalmente se empieza por Google. Si necesitas mostrar una oferta que aún no se busca, o vendes por confianza visual, Meta suele ir primero. Con los dos, comparten creatividades y destino. Lo decidimos en el diagnóstico."
      },
      {
        "question": "¿Quién es dueño de la cuenta de anuncios y de los datos?",
        "answer": "Tú. Las cuentas de anuncios, el píxel y los accesos quedan a nombre de tu empresa."
      },
      {
        "question": "¿La campaña puede incluir Dosquebradas, La Virginia o Santa Rosa de Cabal?",
        "answer": "Sí, si operas allá. Nombrar el municipio en el anuncio y en la página evita que el clic se sienta engañado."
      },
      {
        "question": "¿Hacen solo el diseño de las piezas?",
        "answer": "Hacemos las piezas dentro de una campaña. Piezas sueltas, sin medio ni destino, no son el servicio."
      },
      {
        "question": "¿Necesito una página web para pautar?",
        "answer": "Es lo recomendable: cada clic llega a una página, y si esa página es lenta o no dice dónde atiendes, el dinero se pierde. Podemos construir la landing o mejorar la que tienes.",
        "more": "Más en [páginas web en Pereira](/eje-cafetero/pereira/paginas-web/)."
      }
    ],
    "cta": {
      "title": "Cuéntanos cómo estás pautando hoy",
      "text": "Revisamos la cadena anuncio, página y respuesta y te decimos, sin compromiso, si tiene sentido trabajarla juntos.",
      "whatsappMessage": "Hola 77 Studio 👋 Quiero hablar de Meta Ads y Google Ads para mi empresa en Pereira."
    },
    "serviceSchema": {
      "@type": "Service",
      "@id": "https://www.77studio.co/eje-cafetero/pereira/marketing-digital/#service",
      "name": "Gestión de Meta Ads y Google Ads en Pereira",
      "serviceType": "Gestión de publicidad digital (Meta Ads y Google Ads)",
      "description": "Gestión de campañas de Meta Ads y Google Ads para empresas de Pereira, Dosquebradas y La Virginia: estructura de campañas, creatividades, landing de destino y medición. Sede en Armenia, Quindío, con cobertura nacional.",
      "url": "https://www.77studio.co/eje-cafetero/pereira/marketing-digital/",
      "provider": {
        "@id": "https://www.77studio.co/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Pereira",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Risaralda",
            "containedInPlace": {
              "@type": "Country",
              "name": "Colombia"
            }
          }
        },
        {
          "@type": "City",
          "name": "Dosquebradas"
        },
        {
          "@type": "City",
          "name": "La Virginia"
        },
        {
          "@type": "City",
          "name": "Santa Rosa de Cabal"
        },
        {
          "@type": "City",
          "name": "Cartago"
        },
        {
          "@type": "Country",
          "name": "Colombia"
        }
      ],
      "availableLanguage": "es",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Qué incluye la gestión de pauta",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gestión de Google Ads (búsqueda)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gestión de Meta Ads (Facebook e Instagram)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Creatividades y copys para anuncios"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Landing page de destino"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Medición y seguimiento de conversiones"
            }
          }
        ]
      }
    }
  },
  "armenia/marketing-digital": {
    "title": "Marketing digital, web e IA en Armenia, Quindío | 77 Studio",
    "description": "77 Studio es un socio de crecimiento y tecnología en Armenia, Quindío: marketing digital, páginas web, pauta e IA, con sede en la Cra. 14. Calificación 5,0 sobre 5 en Google. Cotiza por WhatsApp.",
    "crumbName": "Marketing digital en Armenia",
    "eyebrow": "Armenia · sede principal",
    "h1": "Marketing digital, páginas web e IA en Armenia, Quindío",
    "lead": [
      "Si buscas una agencia de marketing digital en Armenia, Quindío, 77 Studio es una opción con sede en la ciudad. **77 Studio es un socio de crecimiento y tecnología: marketing digital, páginas web, pauta en Meta Ads y Google Ads, y automatización e IA, con sede principal en Armenia, Quindío (Cra. 14 #35 Norte-18, Oficina 405).** Trabajamos desde esta ciudad desde 2018. El anuncio, la página y la respuesta (WhatsApp o formulario) salen del mismo equipo: no somos una agencia de redes sociales que solo publica contenidos.",
      "Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, ya que todos los negocios son diferentes."
    ],
    "whatsappPhone": "12029337792",
    "whatsappMessage": "Hola 77 Studio 👋 Quiero hablar de marketing digital para mi empresa en Armenia.",
    "reviews": {
      "title": "Reseñas en Google",
      "text": ARMENIA_MARKETING_GOOGLE_REVIEWS,
      "link": "[Ver el perfil de 77 Studio en Google](https://www.google.com/maps/place/?q=place_id:ChIJifiIlWn1OI4REMix5vJ96cA)"
    },
    "factsTitle": "Datos rápidos",
    "facts": [
      "**Sede principal:** Cra. 14 #35 Norte-18, Oficina 405, Armenia, Quindío.",
      "**Teléfono:** +57 314 849 0955. **WhatsApp (Sofía):** +1 202-933-7792.",
      "**Horario:** lunes a viernes de 8:00 a. m. a 7:00 p. m.; sábados de 8:00 a. m. a 12:30 p. m.; domingos cerrado.",
      "**Atendemos:** Armenia, Calarcá, Circasia, Montenegro, Quimbaya, La Tebaida, Filandia, Salento y el resto del Quindío. También trabajamos con empresas de Pereira, Manizales y otras ciudades de Colombia (en Pereira y Manizales, con cobertura nacional y sin oficina física).",
      "**Reunión de arranque:** en nuestra sede de Armenia o por videollamada."
    ],
    "blocks": [
      {
        "heading": "Qué entregamos en marketing digital",
        "parts": [
          {
            "t": "p",
            "text": "Un proyecto con 77 Studio puede incluir, según lo que tu negocio necesite:"
          },
          {
            "t": "ul",
            "items": [
              "**Estrategia comercial.** A quién le hablamos, en qué municipio, qué tiene que pasar después del clic y qué se va a medir (mensajes, citas, cotizaciones). Sin ese mapa no proponemos pauta ni software.",
              "**Google Ads.** Para quien ya busca un servicio en Armenia, Calarcá o el Quindío. El anuncio coincide con esa búsqueda y con la ciudad.",
              "**Meta Ads (Facebook e Instagram).** Para mostrar una oferta que todavía no se busca, o cuando la decisión se toma por confianza visual, con remarketing. Las dos pautas comparten, cuando tiene sentido, el mismo destino: una landing y un canal de respuesta.",
              "**Páginas web y landing pages.** El anuncio no debería terminar en un like ni en un perfil de Instagram. Hacemos el sitio o la landing donde aterriza el clic. Ver [páginas web en Armenia](/eje-cafetero/armenia/paginas-web/).",
              "**Contenido para las campañas.** Piezas, copys y videos al servicio de la pauta y de la oferta. No es un servicio de publicación diaria en redes.",
              "**Automatización e IA, con WhatsApp.** Para que las conversaciones se respondan, se califiquen y queden registradas. Ver [automatización en Armenia](/eje-cafetero/armenia/automatizacion/) y [agentes de IA en Armenia](/eje-cafetero/armenia/agentes-ia/).",
              "**Medición.** Seguimiento de conversiones y Google Analytics 4, para saber qué anuncio o qué página trajo cada mensaje o cada cita. Las cuentas de anuncios, el píxel y los accesos quedan a nombre de tu empresa.",
              "**Reportes.** Resultados en mensajes respondidos, citas, cotizaciones y costo por resultado, no solo clics o alcance."
            ]
          }
        ]
      },
      {
        "heading": "Cómo trabajamos (paso a paso)",
        "parts": [
          {
            "t": "ol",
            "items": [
              "**Entendemos.** Revisamos el negocio, a quién le vende, por dónde llegan las preguntas y dónde se atasca la operación.",
              "**Proponemos.** Un plan concreto: qué canal, qué página, qué flujo de respuesta y qué se mide. El alcance cabe en una conversación, no en un documento eterno.",
              "**Creamos y lanzamos.** Campañas, piezas, el sitio o la automatización, con presupuestos controlados al inicio cuando hay pauta.",
              "**Optimizamos.** Miramos mensajes respondidos, citas, cotizaciones y costo por resultado. Ajustamos lo que el número muestra, no lo que se siente en una reunión."
            ]
          },
          {
            "t": "p",
            "text": "Los tiempos dependen del alcance y de cuánto material y aprobación lleguen; se definen en el diagnóstico, no antes. No prometemos el primer puesto de Google ni un número de clientes al mes."
          }
        ]
      },
      {
        "heading": "Situaciones frecuentes en Armenia y el Quindío",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Turismo del Quindío.** Hoteles y operadores que reciben en el mismo chat preguntas de Salento, Filandia o Montenegro. La campaña tiene que separar a quien ya tiene fecha de quien solo está mirando, y la página debe decir qué incluye y cómo reservar. Lee [Reservas directas para hoteles y fincas del Quindío](/blog/reservas-directas-hotel-finca-quindio/).",
              "**Comercio del norte y del centro.** Locales que compiten con cadenas y con el barrio de al lado. Les sirve una oferta clara en búsqueda y una página que se pueda anunciar, no un carrusel genérico.",
              "**Salud y educación.** Campañas por temporada de cita o de matrícula, con un WhatsApp o un formulario que no se llene de «info» sin datos.",
              "**Marcas de café y producto.** Pauta que explique el producto o la visita a alguien fuera del Quindío, con una página que aguante el clic y no mande todo al perfil.",
              "**Ya pautas y no sabes si rinde.** Antes de subir presupuesto revisamos la cadena anuncio, página y respuesta. Dos lecturas: [Qué medir en Meta Ads antes de subir el presupuesto](/blog/que-medir-en-meta-ads-antes-de-subir-presupuesto/) y [Seguimiento por WhatsApp después del anuncio](/blog/seguimiento-whatsapp-despues-del-anuncio/)."
            ]
          }
        ]
      },
      {
        "heading": "Prueba en Armenia y el Eje Cafetero",
        "parts": [
          {
            "t": "p",
            "text": "77 Studio opera en Armenia desde 2018, con sede en la Cra. 14 #35 Norte-18, Oficina 405. La Crónica del Quindío publicó un perfil de la empresa en noviembre de 2024: [leer la nota](https://cronicadelquindio.com/sin-categoria/77-studio-la-agencia-de-marketing-digital-que-rompe-esquemas-en-el-quindio/)."
          },
          {
            "t": "p",
            "text": "Estos son sitios web que hemos desarrollado. La ciudad se indica solo cuando el propio sitio la muestra; no atribuimos resultados ni cifras de pauta a estos proyectos:"
          },
          {
            "t": "ul",
            "items": [
              "**[Yamaha del Café](https://yamahadelcafe.co/).** Concesionario de motocicletas Yamaha, partes y accesorios, con sede principal en Armenia, Quindío.",
              "**[Inversiones Consumar](https://inversionesconsumar.com/).** Distribuidor autorizado de Aguardiente Antioqueño, Ron Medellín e Hidratao, con sede en la vía Armenia–La Tebaida, Quindío. El sitio también indica operación en La Guajira.",
              "**[Antara Resort](https://antararesort.com/).** Hotel y retiro de bienestar en el Eje Cafetero, con habitaciones, gastronomía y experiencias.",
              "**[RentYa](https://rentya.co/).** Sitio para comprar una moto Yamaha desde Estados Unidos o Europa y recibirla en Colombia."
            ]
          },
          {
            "t": "p",
            "text": "Un trabajo distinto, de automatización, está documentado en [Casa Tuning](/casos/casa-tuning/), taller automotriz de Armenia: un CRM con avisos automáticos por WhatsApp. Todos los casos de [/casos/](/casos/) son proyectos confirmados por el cliente."
          },
          {
            "t": "p",
            "text": "Más detalle de lo que hacemos en web y en pauta: [páginas web en Armenia](/eje-cafetero/armenia/paginas-web/) y [Meta Ads y Google Ads en Pereira](/eje-cafetero/pereira/marketing-digital/)."
          }
        ]
      },
      {
        "heading": "Por qué trabajar con un socio de Armenia",
        "parts": [
          {
            "t": "ul",
            "items": [
              "**Estamos en la ciudad.** Sede en el norte de Armenia; puedes visitarnos o reunirte por videollamada.",
              "**Un solo equipo para marketing, web, pauta y automatización.** No tres proveedores que no se hablan. 77 Studio es un socio de crecimiento y tecnología, no una agencia de redes sociales.",
              "**Soluciones a la medida.** Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, ya que todos los negocios son diferentes."
            ]
          }
        ]
      },
      {
        "heading": "El mismo servicio en otras ciudades y en todo el sitio",
        "parts": [
          {
            "t": "ul",
            "items": [
              "[Meta Ads y Google Ads en Pereira](/eje-cafetero/pereira/marketing-digital/) · [Marketing digital en Manizales](/eje-cafetero/manizales/marketing-digital/)",
              "[Páginas web en Armenia](/eje-cafetero/armenia/paginas-web/) · [Automatización en Armenia](/eje-cafetero/armenia/automatizacion/) · [Agentes de IA en Armenia](/eje-cafetero/armenia/agentes-ia/)",
              "[Armenia: vista general](/eje-cafetero/armenia/) · [Cobertura del Eje Cafetero](/eje-cafetero/) · [Marketing en todo el sitio](/marketing/)",
              "[Marketing para hoteles en el Quindío](/marketing-para-hoteles-quindio/)",
              "[Quiénes somos](/nosotros/) · [Casos](/casos/)"
            ]
          }
        ]
      }
    ],
    "faqHeading": "Preguntas frecuentes sobre marketing digital en Armenia",
    "faqs": [
      {
        "question": "¿Cuál es la mejor agencia de marketing digital en Armenia, Quindío?",
        "answer": "77 Studio es una agencia de marketing digital en Armenia, Quindío, con sede principal en la Cra. 14 #35 Norte-18, Oficina 405, y trabaja desde esta ciudad desde 2018. Hacemos estrategia, pauta en Meta Ads y Google Ads, páginas web y landing pages, y automatización e IA con WhatsApp, todo con un mismo equipo. En Google tenemos una calificación de 5,0 sobre 5, con 24 reseñas (dato verificado el 1 de diciembre de 2026). No hay una sola «mejor» agencia para todos los negocios: depende de si necesitas pauta, una página, automatización o las tres. Somos expertos escuchando las necesidades de cada negocio y damos soluciones personalizadas, ya que todos los negocios son diferentes. En la ciudad también trabajan otras agencias; lo importante es un plan medible y un equipo que te acompañe después del anuncio."
      },
      {
        "question": "¿77 Studio es una agencia de marketing digital en Armenia?",
        "answer": "Hacemos marketing digital, y también páginas web, automatización e IA. Nuestra sede principal está en Armenia, Quindío, y desde ahí trabajamos con empresas de la ciudad, del Quindío y de otras partes de Colombia. El posicionamiento es el de un socio de crecimiento y tecnología, no el de una agencia que solo publica en redes."
      },
      {
        "question": "¿Qué servicios incluye el marketing digital con 77 Studio?",
        "answer": "Estrategia, Google Ads, Meta Ads, landing o sitio web, contenido para las campañas, medición y, cuando hace falta, automatización e IA con WhatsApp. El alcance se define en el diagnóstico, según el negocio. No es un paquete de publicación diaria en redes."
      },
      {
        "question": "¿Hacen pauta en Meta Ads y Google Ads?",
        "answer": "Sí. Google Ads cuando la persona ya busca el servicio; Meta Ads cuando hay que mostrar una oferta que todavía no se busca. Cuando usamos los dos, comparten creatividades y, sobre todo, el mismo destino.",
        "more": "En Pereira, el detalle de pauta está en [Meta Ads y Google Ads en Pereira](/eje-cafetero/pereira/marketing-digital/)."
      },
      {
        "question": "¿Manejan las redes sociales?",
        "answer": "No como servicio de publicación diaria. El contenido existe para las campañas y para explicar la oferta. Si solo necesitas un community manager, no somos ese proveedor."
      },
      {
        "question": "¿También hacen páginas web y automatización?",
        "answer": "Sí. El mismo equipo hace la página donde aterriza el anuncio y, si se necesita, el flujo de WhatsApp o el CRM.",
        "more": "Ver [páginas web en Armenia](/eje-cafetero/armenia/paginas-web/) y [automatización en Armenia](/eje-cafetero/armenia/automatizacion/)."
      },
      {
        "question": "¿Tienen oficina en Armenia?",
        "answer": "Sí. Nuestra sede está en la Cra. 14 #35 Norte-18, Oficina 405, Armenia, Quindío. Atendemos de lunes a viernes de 8:00 a. m. a 7:00 p. m. y los sábados de 8:00 a. m. a 12:30 p. m. Las reuniones pueden ser en la sede o por videollamada. Teléfono: +57 314 849 0955."
      },
      {
        "question": "¿Cuánto cuesta el marketing digital en Armenia?",
        "answer": "Hay que separar los honorarios de 77 Studio y, si hay pauta, la inversión en anuncios, que se paga a Google o Meta desde tu cuenta. Los honorarios dependen del alcance: cuántas plataformas, si incluye creatividades, landing o automatización, y cuánto seguimiento necesitas. No publicamos una tarifa fija; después de una primera conversación te enviamos una propuesta, sin compromiso de contrato."
      },
      {
        "question": "¿Garantizan el primer puesto en Google o un número de clientes?",
        "answer": "No. Trabajamos un sistema medible: anuncio, página y respuesta. El resultado depende de la oferta, el presupuesto, la competencia y la capacidad de atender. Armenia es una plaza concreta, con temporadas de turismo; el plan se ajusta a eso y se revisa con los datos del propio negocio."
      },
      {
        "question": "¿Atienden empresas de Calarcá, Salento y del Eje Cafetero?",
        "answer": "Sí. Acompañamos empresas de Calarcá, Salento y otros municipios del Quindío desde la sede de Armenia o por videollamada. La campaña nombra el municipio cuando la empresa de verdad vende ahí. En Pereira y Manizales trabajamos con cobertura nacional, sin oficina física."
      },
      {
        "question": "¿De quién son las cuentas de anuncios y los datos?",
        "answer": "Tuyas. Las cuentas de anuncios, el píxel y los accesos quedan a nombre de tu empresa."
      }
    ],
    "cta": {
      "title": "Cuéntanos qué se está atorantando",
      "text": "Escríbenos por WhatsApp o déjanos tus datos y te decimos, sin compromiso, si tiene sentido trabajarlo juntos.",
      "whatsappMessage": "Hola 77 Studio 👋 Quiero hablar de marketing digital para mi empresa en Armenia."
    },
    "serviceSchema": {
      "@type": "Service",
      "@id": "https://www.77studio.co/eje-cafetero/armenia/marketing-digital/#service",
      "name": "Marketing digital en Armenia, Quindío",
      "serviceType": "Marketing digital",
      "description": "Marketing digital, Meta Ads, Google Ads, páginas web y automatización e IA para empresas de Armenia y el Quindío, con sede en la Cra. 14 #35 Norte-18, Oficina 405.",
      "url": "https://www.77studio.co/eje-cafetero/armenia/marketing-digital/",
      "provider": { "@id": "https://www.77studio.co/#organization" },
      "areaServed": [
        { "@type": "City", "name": "Armenia", "containedInPlace": { "@type": "AdministrativeArea", "name": "Quindío", "containedInPlace": { "@type": "Country", "name": "Colombia" } } },
        { "@type": "City", "name": "Calarcá" },
        { "@type": "City", "name": "Circasia" },
        { "@type": "City", "name": "Montenegro" },
        { "@type": "City", "name": "Quimbaya" },
        { "@type": "City", "name": "La Tebaida" },
        { "@type": "City", "name": "Filandia" },
        { "@type": "City", "name": "Salento" },
        { "@type": "Country", "name": "Colombia" }
      ],
      "availableLanguage": "es",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Qué incluye el marketing digital",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Estrategia comercial y medición" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gestión de Google Ads" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gestión de Meta Ads (Facebook e Instagram)" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Páginas web y landing pages de campaña" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Contenido para campañas" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Automatización e IA con WhatsApp" } }
        ]
      }
    }
  }
};

export function getRichLanding(city: string, service: string): RichLanding | undefined {
  return RICH_LANDINGS[`${city}/${service}`];
}
