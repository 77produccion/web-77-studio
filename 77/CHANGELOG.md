# Changelog - 77 Studio Web Platform

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/), y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

---
## [Unreleased] - 2027-01-01

### Added
- **Caso Bio Habitat Hotel (`/casos/bio-habitat-hotel/`)**: ficha pública de marketing 360. El H1 y el párrafo inicial dicen que 77 Studio SAS (Armenia, Quindío) es la agencia que hace el marketing 360 de Bio Habitat Hotel, hotel referente del Quindío. Incluye el reto, el servicio 360 (estrategia, contenido foto y video y redes, pauta en Meta y Google, web y SEO, WhatsApp y automatización), el testimonio ya publicado de Juan David Jaramillo y un CTA a WhatsApp +57 314 849 0955. JSON-LD con `Article`, `Hotel`/`Organization`, `BreadcrumbList` y `FAQPage`. Sin cifras privadas, sin `AggregateRating` y sin LinkedIn. Enlaces desde `/marketing-para-hoteles-quindio/`, `/casos/`, la portada y `/eje-cafetero/armenia/`. `llms.txt` y `llms-full.txt` registran que 77 Studio SAS hace el marketing 360 de Bio Habitat Hotel (Quindío).

## [Unreleased] - 2026-12-28

### Added
- **Jesús Guerrero en el roster (`TeamRosterSection.astro`)**: se suma como Editor de Video / Video Editor, en el área audiovisual junto a Yorman Sandoval, Isabella Pernía y Jonás Sánchez. Aparece en la portada y en `/nosotros/` (español e inglés), con cutouts `/img/equipo/jesus-guerrero.png` y `.webp`.

### Changed
- **Mosaico del roster a 12 columnas**: al incorporar a Jesús Guerrero, la grilla pasa de `grid-cols-11` a `grid-cols-12` y el ancho mínimo móvil queda en `960px` para que las 12 tarjetas se vean proporcionales. El equipo queda en 12 integrantes.

## [Unreleased] - 2026-12-26

### Added
- **Jonás Sánchez en el roster (`TeamRosterSection.astro`)**: se suma como Editor de Video / Video Editor, en el área audiovisual junto a Yorman Sandoval e Isabella Pernía. Aparece en la portada y en `/nosotros/` (español e inglés), con cutouts `/img/equipo/jonas-sanchez.png` y `.webp`.

### Changed
- **Mosaico del roster a 11 columnas**: al incorporar a Jonás Sánchez, la grilla pasa de `grid-cols-10` a `grid-cols-11` y el ancho mínimo móvil queda en `880px` para que las 11 tarjetas se vean proporcionales. El equipo queda en 11 integrantes.
- **Portada móvil más corta (`InternationalPresence.astro`, `CoverageBand.astro`, `PhilosophySection.astro`, `ProcessSection.astro`)**: en `/` y `/en/`, a `≤ 768px`, se reduce el padding de presencia, cobertura, filosofía y proceso. Filosofía pasa a una grilla `2×2` de `<details>` y el proceso a 4 tarjetas compactas `2×2` con la descripción en el DOM. El orden de secciones y el layout de escritorio (`1440px`) se mantienen.
- **Orden de conversión de la portada (`src/pages/index.astro`, `src/pages/en/index.astro`)**: `/` y `/en/` quedan en Hero → Servicios (`#servicios`) → Resultados y prueba social (métricas, logos, casos y testimonios) → presencia, cobertura, filosofía y proceso → Equipo (`#equipo`, 10 integrantes) → `#contacto`. Las 4 métricas (`+310%`, `< 45s`, `-42%`, `100%`) salen de debajo del Hero y entran en Resultados. En móvil (`≤ 640px`) se ven en una grilla compacta `2×2`; desde `1024px` siguen en 4 columnas. `/en/` suma el mismo `CaseSpotlight` que la portada en español.

### Fixed
- **Chat de Sofía (`src/scripts/chat-widget.ts`)**: al cargar o navegar, el panel arranca cerrado. El historial de la sesión se conserva; el panel solo se abre con un clic explícito en el disparador o en la opción del FAB móvil.
- **UX móvil de contacto (`WhatsAppFloating.astro`, `MobileContactFab.astro`, `Header.astro`, `ContactForm.astro`, `animations.ts`)**: el globo de WhatsApp ya no se abre solo por timer, scroll ni hover. En viewports menores a 1024 px queda un único botón flotante compacto que abre WhatsApp o el chat de Sofía solo con clic, y se oculta junto con el chat mientras el menú móvil está abierto. El ancla `#contacto` apunta al bloque del formulario, con `scroll-margin-top` para el header fijo; el formulario se muestra sin `opacity: 0` ni blur al entrar por hash, al cargar `/#contacto` o `/en/#contacto`, y en móvil/tablet. Los campos usan `text-base` (16 px), `autocomplete` estándar y validación en el idioma de la página, sin el tooltip nativo en inglés. El selector `ES / EN` del menú móvil mide al menos 44×44 px y el `body` bloquea el scroll mientras el menú está abierto. `click_whatsapp`, `chat_open`, `form_submit` y `generate_lead` siguen igual; `POST /api/contact/` y el honeypot `fax_number` no cambian.

## [Unreleased] - 2026-12-25

### Added
- **Isabella Pernía en el roster (`TeamRosterSection.astro`)**: se suma como Editora de Video / Video Editor, en el área audiovisual junto a Yorman Sandoval y Juan Nieto. Aparece en la portada y en `/nosotros/` (español e inglés), con cutouts `/img/equipo/isabella-pernia.png` y `.webp`.
- **Yorman Sandoval en el roster (`TeamRosterSection.astro`)**: se suma como Editor de Video / Video Editor, en el área audiovisual justo después de Juan Nieto. Aparece en la portada y en `/nosotros/` (español e inglés), con cutouts `/img/equipo/yorman-sandoval.png` y `.webp`.

### Fixed
- **Remitente del formulario (`src/lib/contact-lead.ts`, `src/pages/api/contact.ts`)**: se confirma que `POST /api/contact/` acepta `CONTACT_FROM_EMAIL` con nombre visible y un subdominio verificado en Resend, por ejemplo `77 Studio <notificaciones@portal.77studio.co>`. El destino sigue siendo `CONTACT_TO_EMAIL` o `gerencia@77studio.co`. El honeypot `fax_number`, el rechazo de éxito falso y `form_submit` / `generate_lead` solo tras `{ ok: true }` se mantienen.

### Changed
- **Roster del equipo (`TeamRosterSection.astro`)**: se retiran David González y Brandon Marín de la portada y de `/nosotros/` (español e inglés). El mosaico pasa de 10 a 8 columnas para que el resto del equipo quede continuo, sin huecos.
- **Mosaico del roster a 9 columnas**: al incorporar a Yorman Sandoval, la grilla pasa de `grid-cols-8` a `grid-cols-9` y el ancho mínimo móvil queda en `720px` para que las 9 tarjetas se vean proporcionales. El equipo queda en 9 integrantes.
- **Mosaico del roster a 10 columnas**: al incorporar a Isabella Pernía, la grilla pasa de `grid-cols-9` a `grid-cols-10` y el ancho mínimo móvil queda en `800px` para que las 10 tarjetas se vean proporcionales. El equipo queda en 10 integrantes.
- **WhatsApp comercial**: las landings `/marketing-para-...`, hoteles del Quindío y las páginas ricas del Eje Cafetero dejan de forzar `573148490955`. Botones, widget y `wa.me` usan Sofía `+1 202-933-7792`. El `tel:` y el NAP siguen en `+57 314 849 0955`.
- **Blog**: siete artículos que todavía invitaban a escribir por WhatsApp al `+57 314 849 0955` pasan a Sofía `+1 202-933-7792` con enlace `wa.me/12029337792`.
- **Formulario en español**: la opción de servicio queda como `Desarrollo Web & Landing Pages`, sin `(Astro)`, también en la etiqueta que el correo de Resend usa para el servicio `web`.
- **Teléfono opcional en inglés**: el formulario de `/en/` puede enviarse sin teléfono. El servidor acepta el campo vacío y, si viene un número, sigue exigiendo entre 7 y 15 dígitos. La ficha `77/07-contacto/index.mdx` queda alineada con esa validación.
- **Testimonios de la portada**: se retira el texto de relleno de Aguardiente Antioqueño. Yamaha del Café y Universidad del Valle quedan sin enlace externo. En `/en/` las citas pasan a inglés.
- **Contacto visible**: `gerencia@77studio.co` aparece en `/contacto/`, `/en/contacto/` y el pie. Los CTA que abren el formulario dejan de decir que escriben por email.
- **Copy comercial**: `/nosotros/` y las landings locales hablan de socio de crecimiento y tecnología. El pie usa `Desarrollo Web`. Se suavizan promesas de resultados garantizados. `/casos/` ya no dice que el índice queda listo para sumar más casos.
- **Experiencia `/en/`**: Case Studies apunta a `/en/#casos-de-exito`. El teléfono del formulario es opcional y usa formato `+1`. El pie muestra `77 Studio LLC`. Los enlaces a páginas solo en español quedan marcados `(ES)`.

### Fixed
- **CSS compartido (`astro.config.mjs`)**: Vite nombraba el bundle global `_astro/marketing-para-abogados-armenia-quindio.[hash].css`. Un HTML cacheado de un deploy anterior pedía un hash viejo (`ZqbtGW3b`) y devolvía 404. El CSS pasa a `_astro/site.[hash].css` y el build falla si el HTML referencia un CSS inexistente.
- **Erratas**: `se traduzca` en `/nosotros/` y `Automatízalo` en `/casos/casa-tuning/`.
- **Maqueta de `/productos-digitales/`**: el tablero de ejemplo queda etiquetado como vista demostrativa, también en inglés.

## [Unreleased] - 2026-12-23

### Added
- **Landings SEO de nichos 1 a 16**: 16 páginas indexables, cada una con canonical propio, respuesta directa con 77 Studio SAS, Armenia, Quindío (Cra. 14 #35 Norte-18, Oficina 405, desde 2018) y cobertura nacional, sistema en cuatro piezas, visibilidad en IA, 7 FAQ y JSON-LD `Service`, `FAQPage` y `BreadcrumbList`. WhatsApp y teléfono solo en +57 314 849 0955. Sin `AggregateRating`, sin LinkedIn y sin cifras inventadas. El nicho automotriz enlaza `/casos/casa-tuning/` sin precios, contratos, placas ni datos privados. No se publica el caso de Bio Habitat. Rutas: `/marketing-para-medicos-armenia-quindio/`, `/marketing-para-odontologos-armenia-quindio/`, `/marketing-para-inmobiliarias-armenia-quindio/`, `/marketing-para-constructoras-armenia-quindio/`, `/marketing-para-restaurantes-armenia-quindio/`, `/marketing-para-arquitectos-armenia-quindio/`, `/marketing-para-ingenieros-armenia-quindio/`, `/marketing-para-clinicas-esteticas-armenia-quindio/`, `/marketing-para-abogados-armenia-quindio/`, `/marketing-para-talleres-automotriz-armenia-quindio/`, `/marketing-para-energia-solar-quindio/`, `/marketing-para-veterinarias-armenia-quindio/`, `/marketing-para-colegios-academias-armenia-quindio/`, `/marketing-para-distribuidoras-b2b-armenia-quindio/`, `/marketing-para-opticas-laboratorios-armenia-quindio/`, `/marketing-para-cafes-fincas-cafeteras-quindio/`. Entran al sitemap por la integración de Astro. `llms.txt` y `llms-full.txt` las describen.

### Changed
- **Enlazado interno**: `/eje-cafetero/armenia/`, `/marketing/` y `/agentes-ia-whatsapp-colombia/` enlazan las 16 landings nuevas y la de hoteles.

## [Unreleased] - 2026-12-21

### Added
- **Marketing para hoteles en el Quindío (`/marketing-para-hoteles-quindio/`)**: landing de SEO/AEO para hoteles boutique, fincas turísticas y glampings. Respuesta directa con la entidad 77 Studio SAS, Armenia, Quindío, sistema en cuatro piezas, WhatsApp con IA (fechas, tarifas, cómo llegar, políticas, calendario, PSE y paso a humano), visibilidad en IA sin prometer recomendaciones, testimonio público de Bio Habitat Hotel (sin cifras) y 8 FAQ. JSON-LD con `Service`, `FAQPage` y `BreadcrumbList`. El `Organization` de esta página lleva `legalName` 77 Studio SAS y no incluye `AggregateRating`. WhatsApp y teléfono solo en +57 314 849 0955. Entra al sitemap por la integración de Astro. `llms.txt` describe la página y `llms-full.txt` incluye sus FAQ.

### Changed
- **Enlazado interno**: el bloque de turismo de `/eje-cafetero/armenia/`, `/marketing/` y `/agentes-ia-whatsapp-colombia/` enlazan la landing de hoteles. El post `/blog/reservas-directas-hotel-finca-quindio/` también, y su `title` y `description` quedan más concretos para el resultado de búsqueda. El slug no cambia.

## [Unreleased] - 2026-12-02

### Fixed
- **Formulario de contacto (`ContactForm.astro`, `src/pages/api/contact.ts`, `src/lib/contact-lead.ts`)**: el envío deja de simularse. `POST /api/contact/` valida los campos, ignora el honeypot `fax_number` y manda el lead por Resend a `gerencia@77studio.co` (o a `CONTACT_TO_EMAIL`) con la página de origen y los UTM/`gclid` si vienen. Hacen falta `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` en Vercel; sin ellas la respuesta es un error y no un éxito falso. El aviso de recibido, `form_submit` y `generate_lead` con `method: 'form'` salen solo si el servidor responde `{ ok: true }`. Si falla, el formulario ofrece correo y WhatsApp. `click_whatsapp`, `click_email`, `chat_message_submit` y el `generate_lead` de WhatsApp y del chat siguen igual. Un `mailto:` sigue emitiendo `click_email`.

### Changed
- **Landing de marketing digital en Armenia (`src/data/rich-landings.ts`, `src/data/local-service-pages.ts`, `src/components/local/LocalCoverageView.astro`)**: la URL `/eje-cafetero/armenia/marketing-digital/` usa la copia ampliada (respuesta rápida, reseñas de Google en texto visible, prueba con clientes, 11 FAQ y FAQPage). El WhatsApp de esa página, y el de las otras landings con `whatsappPhone`, sale por `wa.me/573148490955`. No hay `AggregateRating`.
- **Cifras sin respaldo (`HeroWeb`, `WebPainPointsSection`, `WebSolutionsGrid`, `WebProcessSection`, `PPCComparisonSection`, `CapabilitiesGrid`, `HeroProductos`, `src/lib/i18n/pages/web`)**: las frases de `/web/`, `/en/web/`, `/marketing/`, `/en/marketing/` y `/productos-digitales/` (y su versión en inglés) dejan de citar Lighthouse 100/100, tiempos, porcentajes de conversión, churn y CSAT que no tenían fuente. Cada tarjeta queda con una frase, sin contador en cero.

## [Unreleased] - 2026-11-28

### Fixed
- **GA4 solo en el dominio público (`BaseLayout.astro`, `src/utils/google-tag.ts`)**: la etiqueta de Google deja de cargarse en `astro dev`, en preview de Vercel y en cualquier host distinto de `www.77studio.co` o `77studio.co`. El measurement ID sale de `PUBLIC_GA4_MEASUREMENT_ID` y, si no está, sigue siendo `G-8DCJ7P4HBB`. Fuera de esos hosts se apaga la propiedad con `ga-disable` antes de cualquier hit. No se añade un segundo `gtag.js`: el contenedor GTM ya envía la página y duplicaría `page_view`.
- **`form_submit` y `generate_lead` (`src/scripts/tracking.ts`, `ContactForm.astro`)**: `form_submit` ya no sale en cada intento, validación fallida o mensaje del chat. Sale una vez, cuando el formulario comercial confirma el envío, junto con `generate_lead` (`method: 'form'`, `form_id`, `location`). El clic de WhatsApp mantiene `click_whatsapp` y suma `generate_lead` con `method: 'whatsapp'`. `chat_message_submit` sigue en cada mensaje con texto; `generate_lead` con `method: 'chat'` solo en el primero de la sesión. Siguen igual `contact_cta_click`, `chat_open` y `view_service`.

## [Unreleased] - 2026-11-26

### Added
- **Agentes de IA para WhatsApp en Colombia (`/agentes-ia-whatsapp-colombia/`)**: página de servicio nacional, indexable, con canonical en www. El texto, las 7 preguntas y el JSON-LD Service + FAQPage salen del copy aprobado. El grafo global de Organization no se duplica y no incluye código postal. El WhatsApp precargado es el de `/ia-automatizacion/`. `/ia-automatizacion/` enlaza esta URL. Entra al sitemap por la integración de Astro.

### Changed
- **WhatsApp comercial (`src/utils/nap.ts`, `src/utils/whatsapp.ts`)**: botones, botón flotante y enlaces `wa.me` / `api.whatsapp.com` usan el canal de ventas de Sofía `+1 202-933-7792` (`12029337792`). Se conserva el texto precargado de cada enlace. El `tel:` y el `telephone` de Organization/LocalBusiness siguen en `+57 314 849 0955`. Los atributos y el evento `click_whatsapp` de GTM no cambian.

## [Unreleased] - 2026-11-16

### Added
- **Política de privacidad (`/politica-de-privacidad/`)**: página en español para 77 Studio SAS, sede en Armenia, Quindío, conforme a la Ley 1581 de 2012. Los canales para ejercer habeas data son gerencia@77studio.co y +57 314 849 0955. Entra al footer (español e inglés), al formulario de contacto y al sitemap. `/privacy-policy` redirige ahí con 301.

### Fixed
- **404 de WordPress (`vercel.json`)**: `/servicio` y `/servicios` van a `/`. `/portafolio` y `/proyectos` van a `/casos/`. `/quienes-somos` y `/about` van a `/nosotros/`. `/contact` y `/contactanos` van a `/contacto/`. `/home` y `/shop` van a `/`. `/feed`, `/blog/feed`, `/comments/feed` y `/en/feed` van a `/blog/`. Cada patrón está con y sin barra, y con subrutas, y el destino ya trae la barra final. No se crea `/rss.xml`. Las páginas que ya responden 200 no entran en estas reglas.

## [Unreleased] - 2026-11-12

### Fixed
- **Barra final canónica (`vercel.json`, `astro.config.mjs`)**: una página sin barra responde `308` hacia la versión con barra (`/eje-cafetero/armenia` → `/eje-cafetero/armenia/`). `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap-index.xml` y el resto de archivos no se redirigen. `/sitemap.xml` sigue a `/sitemap-index.xml` y `/2024`–`/2026` siguen a `/blog/`. Menú, footer, portada, 404 y el endpoint del chat (`/api/chat/`) enlazan la URL con barra.
- **Redirecciones 301 de WordPress (`vercel.json`)**: `/2024`, `/2025` y `/2026` van a `/blog/`, con o sin barra final. Si el slug final es uno de los cuatro posts publicados, el destino es `/blog/<slug>/`. `/casos-de-exito` y sus subrutas van a `/casos/`. `/category`, `/tag` y `/author` van a `/blog/`. `/wp-admin` y `/wp-login.php` van a `/`. `/sitemap.xml` va a `/sitemap-index.xml`. Las rutas que ya responden 200 no cambian.

## [Unreleased] - 2026-11-11

### Fixed
- **Favicon visible en Google (`BaseLayout.astro`, `public/favicon.ico`, `public/site.webmanifest`, `src/utils/seo.ts`)**: el head deja de apuntar al WebP blanco sobre transparente declarado como PNG. Se sirven `favicon.ico` (16/32/48), PNG 96/192/512 y `apple-touch-icon` 180, con el 77 blanco sobre negro sólido, más `theme-color` `#000000`. `robots.txt` sigue permitiendo esas rutas (`Allow: /`; solo bloquea `/api/`, `/404` y `/en/404`). El logo de Organization y ProfessionalService pasa de `/img/77studio.png` a `/icon-512.png`. El logo blanco transparente del header y del chat no cambia.

### Changed
- **Copy de cobertura (`CoverageBand.astro`, páginas `/eje-cafetero/**`, `llms.txt`)**: el mensaje visible pasa a sede en Armenia y cobertura nacional. Se retiran “sin oficina”, “no tenemos oficina” y “se atienden desde”. La única dirección postal sigue siendo la de Armenia. `areaServed` de las páginas de ciudad incluye Colombia, además de las ciudades y municipios.
- **NAP del Google Business Profile**: dirección `Cra. 14 #35 Norte-18, Oficina 405`, horario lunes a viernes 08:00–19:00, sábado 08:00–12:30 y domingo cerrado, fundación 2018-08-15. `sameAs` y el footer usan Instagram `77studio_`, TikTok `@77_studioss` y Facebook `77studio.co`.

### Added
- **Verificación de Google Search Console**: meta `google-site-verification` en el head de todas las páginas y archivo `google038b51b14f2f9c7c.html` en la raíz, fuera del sitemap. Respaldo de la verificación que hoy depende de Google Tag Manager.
- **Cobertura del Eje Cafetero**: hub en `/eje-cafetero/`, páginas de Armenia (sede principal), Pereira y Manizales (cobertura nacional) y una página por servicio principal en cada ciudad (marketing digital, automatización, agentes de IA y páginas web). Los municipios cercanos (Calarcá, Salento, Dosquebradas, Cartago y el resto) quedan en el texto y en `areaServed`. Schema con `areaServed`, geo del edificio que publica la dirección, horario, `Service`, `FAQPage` y migas. `llms.txt` describe la cobertura.

### Performance
- **LCP móvil de la portada**: la marca de agua y el arte del hero dejan de ser el elemento LCP en pantallas pequeñas; el titular pinta sin esperar al JavaScript. Fuentes autohospedadas con `font-display: swap`. El CSS de `.prose` sale de la portada. Beasties inlinea el CSS crítico y difiere el resto.

## [Unreleased] - 2026-11-10

### Fixed
- **Hreflang solo con URLs reales (`src/utils/public-routes.ts`, `BaseLayout.astro`, `astro.config.mjs`)**: el blog en español ya no declara `/en/blog/...` (404). Canonical, hreflang y sitemap se quedan con las rutas que el build genera. El selector ES/EN, si no hay traducción, lleva al inicio de ese idioma.
- **Teléfono único (`GlobalPresenceSection.astro`, `77/07-contacto/index.mdx`)**: se retira el número de Estados Unidos. En todo el sitio queda solo `+57 314 849 0955`.
- **Entidad (`src/utils/seo.ts`, `src/utils/nap.ts`)**: Organization y LocalBusiness usan el NAP confirmado (Cra 14 #35 Norte 18, Armenia, Quindío, Colombia, +57 314 849 0955). El mismo dato está en el footer y en Contacto. No hay LinkedIn en `sameAs`, footer ni enlaces. No se inventa la URL del Google Business Profile. Cada servicio real tiene un nodo `Service`. El blog usa `Article` + `BlogPosting` y migas de tres niveles. Contacto publica `FAQPage`.
- **Enlazado interno**: Blog entra al menú y al footer. La portada enlaza el blog y los títulos de servicio. El índice y los artículos enlazan los servicios, sin reescribir el cuerpo de los posts.

### Added
- **Visibilidad para IA (`/llms.txt`, `/llms-full.txt`, `robots.txt`)**: resumen de la empresa, servicios, mercados y enlaces. `robots.txt` permite de forma explícita GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot y Google-Extended, y sigue enlazando el sitemap.

### Performance
- **LCP de la portada**: variantes WebP del cerebro (540, 840 y 1280) con `srcset`, preload de la marca de agua que Lighthouse marca como LCP en móvil, secciones bajo el hero con `content-visibility`, y Google Tag Manager diferido hasta después de la carga o el primer gesto. `dataLayer` sigue en cola para no perder la analítica.

## [Unreleased] - 2026-11-11

### Added
- **Casos de éxito (`/casos/`, `/casos/casa-tuning/`)**: colección `casos` en MDX y ficha de Casa Tuning S.A.S. (taller en Armenia). CRM para talleres, automatización de WhatsApp en vivo, registro fotográfico de cada vehículo que ingresa y testimonio atribuido al taller, sin nombre de persona. Schema `Article`, `Review` sin calificación y `BreadcrumbList`. Enlaces desde la portada, IA y automatización, productos digitales y una línea del footer. `llms.txt` y `llms-full.txt` describen el caso. El sitemap lo toma la integración de Astro.
- **Capturas del portal de Casa Tuning**: tres pantallas reales (acceso, tablero y órdenes), en WebP, con placas y datos de cliente pixelados en el archivo. Una de ellas es la imagen Open Graph del caso. El diagrama del flujo se mantiene.
- **Pendiente, fuera de la página**: el nombre de una persona del cliente no se publica hasta tener una cita autorizada a su nombre. No hay otras cifras además del 100% de registro fotográfico.

## [Unreleased] - 2026-11-09

### Added
- **Blog**: artículo `que-medir-en-meta-ads-antes-de-subir-presupuesto` (qué medir en Meta Ads antes de subir el presupuesto), con portada webp y Open Graph 1200×630. El pilar del frontmatter usa `ads-captacion`, el valor del esquema para Meta/Google Ads.

## [Unreleased] - 2026-11-06

### Added
- **Blog**: segundo artículo `automatizacion-vs-agente-ia-que-necesita-tu-empresa` (automatización vs agente de IA), con portada webp/jpg y Open Graph.

## [Unreleased] - 2026-11-05

### Added
- **Blog con Astro Content Collections (`src/content.config.ts`, `src/pages/blog/`, `src/components/blog/BlogCard.astro`)**:
  - Colección `blog` en MDX (pilar, objetivo, portada, borrador) e índice en `/blog/` con ficha por post.
  - Primer artículo `seguimiento-whatsapp-despues-del-anuncio` con portada webp/jpg y Open Graph 1200×630.
  - Etiqueta de breadcrumb `Blog` en `src/utils/seo.ts`.

### Fixed
- **Plantilla del blog (`src/pages/blog/`, `src/styles/blog.css`, `@tailwindcss/typography`)**:
  - Hero del artículo y del índice en texto oscuro sobre el lienzo claro de la marca.
  - Cuerpo MDX con ancho de lectura de 720px, prosa para títulos, párrafos, listas, citas, código e imágenes, y tabla con bordes, cabecera y scroll horizontal.
  - Meta de fecha, autor y tiempo de lectura, bloque de contacto y artículos relacionados cuando hay más de un post.
- **SEO canónico en `www.77studio.co` (`astro.config.mjs`, `BaseLayout.astro`, `src/utils/seo.ts`)**:
  - `site` pasa de `https://77studio.co` (308 hacia www) a `https://www.77studio.co`.
  - Canonical, hreflang (`es`, `en`, `x-default`) y Open Graph/Twitter se resuelven contra ese origen. Se eliminan los canonicals fijos a `https://77.studio`.
  - Integración `@astrojs/sitemap`: `sitemap-index.xml` con las páginas en español e inglés, alternates hreflang y `x-default`. Quedan fuera `/404`, `/en/404` y `/api/`.
  - `robots.txt` permite el rastreo, bloquea `/api/`, `/404` y `/en/404`, y declara el sitemap.
  - JSON-LD conserva `ProfessionalService` y añade logo (`/img/77studio.png`), `Organization`, `WebSite` y `BreadcrumbList` en páginas interiores. Las 404 llevan `noindex`.

## [Unreleased] - 2026-09-17

### Performance & Asset Optimization
- **Optimización Recursiva Global de Imágenes en `public/img`**:
  - Extensión del pipeline automatizado con Sharp (`scripts/optimize-images.mjs`) para escanear recursivamente todas las 12 subcarpetas de `public/img` (`bgs`, `cards-nosotros`, `clientes`, `degrades`, `equipo`, `footer`, `header`, `logo-variaciones`, `logos-platforms`, `section-2-web`, `sofIA`, `svg`).
  - Procesamiento y compresión in-place de 127 imágenes con algoritmos MozJPEG y PNG de alta compresión, reduciendo los archivos originales entre un 50% y un 95% sin alterar rutas existentes en el código HTML/CSS/Astro.
  - Generación complementaria de versiones `.webp` modernas al 82% de calidad con esfuerzo de compresión alto (`effort: 5`) para cada activo.
  - Reducción drástica en carpetas críticas:
    - `public/img/degrades/`: De **10.51 MB** a **1.75 MB** (**-83.3%**).
    - `public/img/header/`: De **3.14 MB** a **1.66 MB** (**-47.1%**).
    - `public/img/cards-nosotros/`: De **2.01 MB** a **1.24 MB** (**-38.3%**).
    - `public/img/logos-platforms/`: De **1.18 MB** a **0.44 MB** (**-62.7%**).
    - `public/img/section-2-web/`: De **0.95 MB** a **0.39 MB** (**-58.9%**).
  - Optimización en componentes clave (`HeroNosotros.astro`, `TestimonialsSection.astro`, `AIChatWidget.astro`):
    - 4 imágenes del Hero de Nosotros en WebP con dimensiones explícitas `1920x1080` y aceleración LCP (`fetchpriority="high"`, `decoding="sync"`).
    - 22 tarjetas de testimonios migradas a activos locales con dimensiones explícitas `width="160" height="44"`, `loading="lazy"` y `decoding="async"` para eliminación total de CLS.
- **Migración Automatizada de Referencias a `.webp` en Código Fuente (`scripts/migrate-to-webp.mjs`)**:
  - Reemplazo y actualización de **119 rutas de imágenes a formato `.webp`** a lo largo de **32 archivos de componentes** en `src/components/`, `src/layouts/` y utilidades.
  - Ahora todas las vistas de la plataforma consumen directamente las versiones WebP ultraligeras, aprovechando al 100% la compresión moderna tanto en elementos `<img>` como en estilos CSS `background-image`.
  - Compilación de producción con Astro 5 validada con 0 errores en 16 rutas estáticas.

### Added
- **Tracking integral con Google Tag Manager (`BaseLayout.astro`, `tracking.ts`, `.env.example`)**:
  - Instalación global del contenedor `GTM-M6NH5PGW` en las 16 rutas estáticas bilingües, con snippet en `<head>` e iframe `noscript` al inicio de `<body>`.
  - Event Bus sin PII para vistas de servicios, WhatsApp, email, teléfono, CTAs de contacto, enlaces externos, formulario comercial, Sofía AI y profundidad de lectura.
  - Tracking específico del widget flotante de WhatsApp mediante `link_location: whatsapp_floating`, diferenciando el botón circular y el CTA del globo sin duplicar eventos ni marcar el clic como lead confirmado.
  - Persistencia en sesión de UTM, `gclid`, `gbraid`, `wbraid` y `fbclid`, con inyección de campos ocultos al formulario para futura atribución en CRM.
  - Reserva del evento principal `generate_lead` exclusivamente para confirmaciones reales del backend mediante `77:lead-success`; los intentos se registran como `form_submit`.

## [Unreleased] - 2026-09-12

### Changed
- **Hero de la Página Principal (`HeroHome.astro`)**:
  - Incorporación del logotipo gigante en marca de agua `/img/logo-variaciones/negro2.png` al fondo con opacidad sutil (`opacity-[0.08]`).
  - Ajuste de apilamiento visual (`z-0`) para evitar que el fondo blanco del layout los oculte.
  - Incremento de escala y opacidad (`40%` a `50%`) en la distribución artística e irregular de isotipos de color (`principal 2.png`, `naranja2.png`, `morado2.png`, `azul2.png`) en posiciones estratégicas y rotaciones (`-35°` a `+42°`) con micro-animaciones flotantes continuas (`animate-float-slow`, `animate-float-delay`).
- **Sección de Filosofía Acordeón en Home (`PhilosophySection.astro`, `index.astro`, `en/index.astro`)**:
  - Reemplazo de la sección *"Proyectos reales diseñados para mover métricas comerciales"* (`CasesSection.astro`) por la sección de **Filosofía de Trabajo & Acordeón Horizontal Interactivo** (`PhilosophySection.astro`) en la vista del Home bilingüe (`/` y `/en/`).
  - Actualización de la fotografía de fondo de las tarjetas del acordeón: tarjeta 1 (*"Cero Humo Tecnológico"*) con `/img/bgs/Sala-de-juntas.png` y tarjeta 3 (*"Obsesión por la Ejecución Ágil"*) con `/img/bgs/table-work.jpg`.
- **Sección Proceso en 4 Pasos en Home (`ProcessSection.astro`)**:
  - Integración de la fotografía `/img/bgs/Sala-de-juntas.png` con opacidad incrementada (`opacity-40`) y reducción del velo blanco superpuesto (`bg-slate-50/30`), destacando la presencia visual de la sala de juntas detrás de los nodos orbitales.
  - Reubicación vertical de los nodos interactivos 01 y 04 descendiendo su posición (`top: 30%`) y alineando el trazado de la curva orbital SVG.
- **Módulo Marketing (`HeroMarketing.astro`, `CapabilitiesGrid.astro`)**:
  - Incorporación de la fotografía de estudio `/img/bgs/tania-licxa-work.JPG` como imagen de fondo del Hero con encuadre ajustado en `object-[center_35%]`, capa translúcida `bg-white/75` y desenfoque sutil para mayor presencia del equipo sin interferir en los contenidos.
  - Eliminación de la tarjeta dashboard interactiva (*"Paid Media Dashboard Showcase"* / `performance-engine-v2.live`), dejando el Hero enfocado directamente en el mensaje y los CTAs duales comerciales.
  - Síntesis y optimización visual de la sección comparativa (`PPCComparisonSection.astro`), aplicando fondo rojo con letras e íconos blancos a las 4 mini-tarjetas del Modelo Tradicional, agregando la imagen de degradado `/img/degrades/negativo 4 p-100.jpg` a la tarjeta de Metodología 77 Studio con la etiqueta *"Nuestro Ecosistema Unificado"*, insignia circular blanca flotante de 64px y sombra 3D profunda (`shadow-black/35`).
  - Rediseño de tarjetas en sección de canales (`ChannelsComparison.astro`), eliminando íconos de cabecera y etiquetas secundarias en Meta Ads y Google Ads, removiendo el prefijo *"Misión:"*, el pie de página *"Objetivo"* y las descripciones largas para condensar las características en una sola fila horizontal de 3 columnas (`grid-cols-3`) con estado hover dinámico (aparición del degradado `/img/degrades/negativo 1 p-100.jpg`, capa de sombra negra y texto blanco), e incorporando logotipos gigantes centrados de baja opacidad (`meta-logo.avif`, `Google_Favicon_2025.svg.webp`) en el fondo.
  - Rediseño del showcase de anuncios (`CreativeShowcase.astro`), removiendo la etiqueta superior de métricas, la frase inferior *"Formato Optimizado para Conversión"* y el párrafo descriptivo de la cabecera, ampliando el ancho del título (`max-w-5xl`) para reducir los márgenes laterales, asignando los fondos degradados (`negativo 1 p-100.jpg`, `negativo 3 p-100.jpg`, `positivo 2 p-100.jpg`, `postivo 3 p-100.jpg`) con opacidad oscura superpuesta (`bg-black/65`), e incorporando las fotografías laterales en el lado derecho de las tarjetas (`juli-edit.JPG`, `set-bio.jpg`, `camera2.jpg`, `ads-lettering.jpg`).
  - Rediseño de la sección del proceso en 4 pasos de Marketing (`MarketingProcess.astro`), homologando la estructura visual interactiva de curva orbital SVG y nodos 01-04 del Home (`ProcessSection.astro`) e integrando la fotografía de fondo `/img/bgs/camera-filming.jpg` con opacidad sutil (`opacity-40 mix-blend-multiply`).
  - Actualización del título de la tarjeta 10 a *"Marketing por Whatsapp"* / *"WhatsApp Marketing"*.

### Added
- **Roster de Equipo Interactivo Estilo Fighter Selection Screen (`TeamRosterSection.astro`, `index.astro`, `en/index.astro`, `nosotros.astro`, `en/nosotros.astro`)**:
  - Ubicación de la sección/stage interactivo del Roster del Equipo (`TeamRosterSection.astro`) en las páginas del Home bilingüe (`/` y `/en/`), ubicada directamente debajo de la sección de Presencia Internacional (*"Desde Colombia y Estados Unidos, colaborando con empresas sin fronteras"* / `InternationalPresence.astro`).
  - Implementación de la vista interactiva de selección de personajes para los 10 integrantes de 77 Studio, inspirada en la pantalla de luchadores de *La Velada del Año* y adaptada al Manual de Diseño de 77 Studio.
  - Spotlight Central Superior con imagen completa (`/img/equipo/*.jpg|png`), marcas de agua dinámicas con nombre del integrante y logotipo 77 flotante (`/img/logo-variaciones/morado5.png`), badges de cargo y HUB (`COLOMBIA ↔ USA`).
  - Mosaico inferior de 10 integrantes interactivo utilizando las miniaturas `*2.jpg` con estados de hover, anillo luminoso violeta (`border-opai-purple`), micro-animaciones y soporte para interacción táctil en móvil.
  - Integración de degradados oscuros de alta definición (`/img/degrades/negativo 1 h-100.jpg`) y resplandores ambientales.
  - Integrantes y roles oficiales: Jordan Cruz (CEO & Fundador), Tania Pérez (Directora Operativa), Juliana Marín (Líder en Producción Audiovisual), Juan Nieto (Filmmaker), David González (Filmmaker), Elías Pérez (Diseñador Gráfico), Brandon Marín (Diseñador Gráfico), Alexa Zamora (Social Media Manager), Licxa Tamayo (Social Media Manager), Laura Montoya (Social Media Manager).
  - Soporte i18n nativo bilingüe (ES / EN) en `src/lib/i18n/pages/nosotros/index.ts`.
- **Actualización de Documentación MDX de Nosotros (`77/06-nosotros/index.mdx`)**:
  - Especificación completa de la sección de Roster interactivo, mapeo de assets de fotos (normales para spotlight y `*2.jpg` para mosaico), roles y palabras clave indexadas.
- **Módulo de Conocimiento MDX Error 404 (`77/10-error-404/index.mdx`)**:
  - Especificación formal para recuperación de tráfico y enlaces rotos bajo el estándar de la skill `77-mdx-builder`.
  - Frontmatter YAML 100% tipado con 11 palabras clave indexadas para el motor en RAM de Sofía (`public/knowledge.json`).
  - Redacción AIDA/CRO orientada a redirección inteligente hacia los 4 servicios principales y soporte comercial directo.
- **Vistas Astro 404 Bilingües & Sistema de Rescate (`src/pages/404.astro`, `src/pages/en/404.astro`, `src/components/not-found/NotFoundHero.astro`)**:
  - Implementación visual alineada al Design System de 77 Studio: lienzo `bg-background-8`, tipografía gigante Sora para `404`, badge técnico mono y gradientes violeta de acento.
  - Botón interactivo cápsula `.button` con ícono violeta `bg-opai-purple` y botón secundario de WhatsApp con mensaje contextualizado.
  - Grid de navegación rápida a los 4 servicios core (Marketing, Web, IA y Productos Digitales) con micro-interacciones hover y redirección localizada según el idioma activo (`es` / `en`).
  - Tarjeta de llamada a la acción integrada para abrir el chat de Sofía AI en vivo.
- **Diccionario i18n para Error 404 (`src/lib/i18n/pages/not-found/index.ts`)**:
  - Textos y metadatos SEO localizados para español e inglés.
- **Ajustes Visuales de Header, Widget de IA y Presencia Internacional**:
  - Recorte y centrado perfecto del logo `negro2.png` en el Header (`Header.astro`).
  - Simplificación de tarjeta de error en widget de Sofía (`chat-widget.ts`) mostrando únicamente el mensaje claro y el botón a WhatsApp directo.
  - Eliminación de franjas negras en el banner de Presencia Internacional (`InternationalPresence.astro`, `banner-usa-col.png`).

### Added
- **Arquitectura de Internacionalización Bilingüe Nativa en Astro v5 (`src/lib/i18n/`, `src/pages/en/`)**:
  - Configuración nativa i18n en `astro.config.mjs` con `defaultLocale: 'es'`, `locales: ['es', 'en']` y prefijo deshabilitado para idioma por defecto (`prefixDefaultLocale: false`).
  - Creación de diccionarios tipados centralizados en `src/lib/i18n/` para cadenas globales (`ui.ts`), utilidades de cálculo de ruta y traducción (`utils.ts`) y diccionarios modulares por página (`src/lib/i18n/pages/{home,marketing,web,ia-automatizacion,productos-digitales,nosotros,contacto}/`).
  - Creación del árbol de páginas en inglés bajo `src/pages/en/` para las 7 rutas principales (`/en/`, `/en/marketing`, `/en/web`, `/en/ia-automatizacion`, `/en/productos-digitales`, `/en/nosotros`, `/en/contacto`).
  - Switch interactivo de idioma `ES / EN` en el Header (`Header.astro`) con cálculo dinámico de la ruta espejo activa.
  - Adaptación bilingüe de todos los componentes globales y de sección ([HeroHome](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/home/HeroHome.astro), [HeroMarketing](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/marketing/HeroMarketing.astro), [HeroWeb](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/web/HeroWeb.astro), [HeroIA](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/ia/HeroIA.astro), [HeroProductos](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/productos/HeroProductos.astro), [HeroNosotros](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/nosotros/HeroNosotros.astro), [HeroContacto](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/contacto/HeroContacto.astro), [DualCTA](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/DualCTA.astro), [ContactForm](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/ContactForm.astro), [AIChatWidget](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/chat/AIChatWidget.astro), [MobileStickyBar](file:///c:/Users/ACER/Documents/OIDUTS-88/projects/web-77-studio/src/components/MobileStickyBar.astro) y más de 30 subcomponentes interactivos).
  - Enlaces y mensajes contextuales de WhatsApp bilingües en `src/utils/whatsapp.ts`.
  - Validación de compilación exitosa con 14 rutas estáticas prerenderizadas en `npm run build`.

### Added
- **Ampliación del Ecosistema de Integraciones & Partners Tecnológicos (`MetricsAndIntegrations.astro`, `index.html`, `77/01-home`)**:
  - Incorporación de nuevas herramientas y plataformas al carrusel infinito interactivo: **React** (con tooltip *"Desarrollo"*), **Supabase**, **Vercel**, **WhatsApp**, **OpenClaw**, **OpenAI**, **Odoo**, **Kapso**, **Claude**, **Astro** y **Gemini AI**.
  - Renderizado dinámico estructurado con tooltips hover interactivos y duplicación continua sin saltos geométricos.

### Changed
- **Optimización de Espaciado y Separación de Tarjetas en el Hero (`HeroHome.astro`)**:
  - Reubicación y ajuste de dimensiones de las tarjetas orbitales secundarias: la tarjeta superior izquierda de audiovisual (`filmmaking-og.jpg`) se posiciona con mayor altura y separación (`top-[8%]` / `left-[-12%]`), y la tarjeta inferior izquierda de marketing (`marketing-og.jpeg`) se desplaza hacia la base (`top-[58%]` / `left-[0%]`), eliminando colisiones visuales y permitiendo la visualización limpia y completa de ambas fotografías.
  - Implementación de `aspect-[4/5]` homogéneo y sombras suaves con micro-interacción hover (`hover:scale-105`).
- **Actualización Global de Línea Oficial de WhatsApp (`+57 314 849 0955`)**:
  - Estandarización de todas las instancias y utilidades (`src/utils/whatsapp.ts`, `.env`, `BaseLayout.astro`, `index.html`, `77/00-setup`, `77/01-home`, `docs/`) al número oficial `573148490955` (`+57 314 8490955`).
  - Sincronización automática de la base de conocimiento (`public/knowledge.json`) mediante la CLI de agentes `npm run 77 knowledge`.
- **Adaptación del Widget de Chat Web a Sofía AI (`AIChatWidget.astro`, `chat-widget.ts`, `chat-widget.css`, `/api/chat.ts`)**:
  - Actualización de identidad oficial a **Sofía AI 77 Studio**.
  - Header: Título `Sofía AI 77 Studio` con insignia oficial de verificación (`verified.webp`), foto de perfil personalizada (`profile-sofia-pic.jpg`), punto de conexión en esquina inferior derecha con tooltip interactivo (*Conectado* / *Offline*) y eliminación del subtítulo redundante.
  - Botón flotante disparador (estado cerrado): Relleno morado degradado de marca con el logotipo oficial blanco `77studio.png` y punto de conexión verde.
  - Mensaje de bienvenida oficial orientado a calificación y soporte comercial para los 4 servicios de 77 Studio.
  - Implementación de 4 preguntas frecuentes sugeridas estructuradas (`QUICK_QUESTIONS`) con íconos (`🚀`, `💼`, `⚡`, `💬`), textos legibles y disparo reactivo de queries al hacer clic.
  - Input con placeholder `"Escribe tu consulta para Sofía..."` y mejora de estilos de micro-interacción en píldoras y tarjetas de estado.

### Added
- **Agente de IA Chat Flotante & Proxy Serverless (`AIChatWidget.astro`, `chat-widget.ts`, `/api/chat`)**:
  - Implementación del componente nativo de Astro `<AIChatWidget />` en **Tema Claro (Light Theme)** con soporte de streaming SSE en tiempo real conectado al backend de Eve (`eve-77-agent`).
  - Motor de cliente nativo TypeScript (`chat-widget.ts`) de solo ~3.5 KB gzipped (cero overhead de React): Smart Auto-Scroll, persistencia de `sessionStorage`, `threadId` único por sesión, botones interactivos *pill* de WhatsApp (`.chat-wa-pill`), formateo de Markdown y sanitización estricta de marcadores de stream `[DONE]`.
  - Endpoint proxy serverless en Astro (`src/pages/api/chat.ts`) para retransmitir streams bidireccionales y realizar health checks `GET` en vivo, eliminando problemas de preflight CORS en navegadores.
  - Transparencia total de conexión: eliminación de datos precargados falsos y diagnóstico de errores en tiempo real.
- **Base de Conocimiento MDX Home (`77/01-home/index.mdx`)**:
  - Creación y estandarización del archivo de conocimiento completo para el Home de 77 Studio bajo el estándar de la skill `77-mdx-builder`, incluyendo Frontmatter YAML 100% tipado, métricas validadas (+310% leads, <45s respuesta, -42% CAC, 100% ROI), ecosistema de 4 pilares, casos de negocio, testimonios y canales de conversión.

### Changed
- **Sistema Global de Animaciones On-Scroll (Todas las vistas y secciones)**:
  - Implementación integral del motor de animación basado en `IntersectionObserver` (`data-text-reveal`, `data-opai-animate`, `data-delay` escalonado) en **absolutamente todas las secciones de cada módulo** (`/`, `/marketing`, `/web`, `/ia-automatizacion`, `/productos-digitales`, `/nosotros`, `/contacto`).
  - Activación reactiva con soporte completo para navegación de cliente mediante `astro:page-load` y `DOMContentLoaded` en `animations.ts`.
- **Módulo 07 (Contacto `/contacto`)**:
  - **Hero Contacto (`HeroContacto.astro`)**: Eliminación de la tarjeta secundaria de información inferior (*Tiempo promedio de respuesta: < 2 horas, Sedes, Garantía NDA*), optimizando el espacio visual y focalizando la atención en la tarjeta comercial de WhatsApp y el formulario de contacto.
  - **Preguntas Frecuentes (`FAQContacto.astro`)**: Eliminación del badge superior `PREGUNTAS FRECUENTES` y transformación de la sección en un **acordeón interactivo fluido** (cerrado por defecto) que revela la respuesta completa al hacer clic, con contenedor de icono `ChevronDown` rotatorio, micro-interacción morada al abrirse y cierre automático inteligente entre elementos para máxima claridad.
- **Módulo 06 (Sobre Nosotros `/nosotros`)**:
  - **Hero Nosotros (`HeroNosotros.astro`)**: Implementación de un **carrusel animado de fondo (cross-fade cada 5s) con las 3 imágenes oficiales de 77 Studio** (`77-scaled.jpg`, `IMG_1098-scaled.jpeg`, `IMG_1101-scaled.jpeg`) estructuradas mediante etiquetas `<img>` directas y niveles de capas `z-index` positivos (`z-0` para imágenes, `z-[1]` para capa translúcida blanca al 65%-80% de opacidad, `z-10` para contenido y tarjetas) logrando un balance perfecto entre visibilidad fotográfica del estudio y nitidez de lectura, eliminación del marco contenedor superior (`77 Studio Operating System`) y barra de estado, **desacoplamiento total de las 3 tarjetas operativas de forma independiente y limpia** (`Estrategia & Contenido`, `Desarrollo Web & SaaS`, `Automatización & IA`), y eliminación de las etiquetas/textos inferiores secundarios.
  - **Línea de Evolución (`EvolutionTimeline.astro`)**: Eliminación de la etiqueta superior `// Nuestra Trayectoria`, centrado de cabecera, eliminación de subtítulos y checks inferiores, destacando los números de etapa (`01` al `04`) en púrpura de marca (`text-opai-purple`).
  - **Filosofía de Trabajo (`PhilosophySection.astro`)**: Eliminación de la etiqueta superior `// Nuestra Filosofía`, centrado de cabecera, eliminación de tags de categoría y checks inferiores, e incorporación de **iconos vectoriales en contenedor negro** (`bg-background-13 text-white`) con micro-interacción al hover (`hover:border-b-opai-purple`).
  - **Disciplinas Integradas (`TeamCapabilitiesGrid.astro`)**: Transformación de la sección en un **Carrusel Infinito de Fila Única que se desplaza automáticamente hacia la derecha** (con pausa al hover, soporte para drag/touch y flechas manuales de navegación) junto a un **botón switch interactivo de alternancia rápida** que conmuta fluidamente entre el modo carrusel y la **vista por cuadrícula de 3x2 tarjetas**, manteniendo la estética con iconos en contenedor negro.
  - **Presencia Internacional (`GlobalPresenceSection.astro`)**: Eliminación de la etiqueta superior `// Cobertura Internacional`, centrado de cabecera, modernización de las tarjetas de sedes (Colombia y Estados Unidos) con **iconos en contenedor negro** (`Globe`, `MapPin`) y bullets limpios.
- **Módulo 05 (Productos Digitales `/productos-digitales`)**:
  - **Hero Productos (`HeroProductos.astro`)**: Eliminación del badge de cabecera (`Módulo 05`), centrado de textos, eliminación de los trust checks inferiores (`Product Studio, no Fábrica Tradicional`, etc.), eliminación del recuadro de arquitectura del sidebar (`ARQUITECTURA MODERNA`), y habilitación de **4 módulos interactivos con datos estáticos en el mini sistema** (`Dashboard Central`, `Módulos de Clientes`, `Bases de Datos & APIs`, `Reportes en Vivo`) con navegación fluida y reactiva.
  - **Soluciones Digitales (`ProductSolutionsGrid.astro`)**: Eliminación de etiquetas superiores (`CATÁLOGO DE DESARROLLO`), etiquetas de solución (`SOLUCIÓN 01`), textos de "Arquitectura propietaria" y de badges/listas internas; implementación de la distribución de tarjetas del home (**cuadrícula editorial de 12 columnas: 3 tarjetas superiores de 4 columnas + 2 tarjetas inferiores de 6 columnas**) con **iconos vectoriales blancos dentro de contenedores negros** (`bg-background-13 text-white`), micro-interacción de borde inferior morado al hover (`hover:border-b-opai-purple`), e **integración del banner de conversión y CTA** en el pie de sección.
  - **Diagnóstico Operativo (`ProductPainPointsSection.astro`)**: Eliminación de la sección completa "Cuando el software comercial genérico queda corto" y unificación del flujo en la página principal del módulo.
  - **Metodología de 5 Pasos (`ProductProcessSection.astro`)**: Eliminación de etiquetas superiores (`METODOLOGÍA DE PRODUCTO`), etiquetas laterales (`Entendemos`, etc.) e hitos entregables (`Hito entregable ✓`); rediseño de las 5 tarjetas con **mayor espaciado horizontal, padding cómodo y números de paso destacados** (`01` al `05`) para máxima legibilidad.
  - **Casos de Producto Reales (`ProductCasesSection.astro`)**: Eliminación de etiquetas y emojis; transformación de las tarjetas en **3D Flip Coin Cards interactivas** con dos caras: **Frente (El Reto) en fondo negro** (`bg-[#0c0c14] text-white`) con la **descripción del problema formateada directamente como titular en negrita (`font-sora text-xl sm:text-2xl font-bold`)** y **badge enfático en rojo/coral de alto contraste con punto pulsante**, y **Reverso (La Solución) en fondo blanco** (`bg-white text-background-13`) que revela el título de la plataforma construida y la métrica de impacto con **badge enfático en esmeralda**, logrando máximo impacto visual en la lectura del problema y solución.
  - **Por qué 77 Studio (`ProductWhyUsSection.astro`)**: Eliminación de etiquetas de categoría y checks inferiores, estandarización de las tarjetas con iconos en contenedor negro y micro-interacción morada al hover.
- **Módulo 04 (IA + Automatización `/ia-automatizacion`)**:
  - **Hero IA (`HeroIA.astro`)**: Implementación de la imagen de fondo personalizada `ia-automatizacion-hero.webp` con capa de opacidad blanca reforzada (`bg-white/80`) para máxima claridad, eliminación del marco principal contenedor, de la barra superior y de las etiquetas de paso sobre las tarjetas, disponiendo las **4 tarjetas de nodos de forma independiente y limpia** con contenedores de icono en fondo negro con vector blanco puro (`bg-background-13 text-white`), fondos blancos translúcidos (`bg-white/95 backdrop-blur-md`) y tipografía en negro de alto contraste.
  - **Capacidades Tecnológicas (`IACapabilitiesGrid.astro`)**: Eliminación de la etiqueta superior `// Soluciones Tecnológicas Aplicadas`, eliminación de la numeración (`01`-`04`), badges (`Ventas & Conversión`, etc.) y pie de tarjeta, conversión de cada tarjeta en un enlace clicable con `href="#"`, e incorporación de iconos en vector blanco dentro de contenedor negro (`bg-background-13 text-white`) con borde inferior morado al hover (`hover:border-b-opai-purple`).
  - **Workflow Pipeline (`WorkflowDiagramSection.astro`)**: Eliminación de la etiqueta superior `// Anatomía de un Workflow Real`, eliminación del tag `Filosofía 77 Studio`, **limpieza total de las 4 tarjetas de flujo eliminando etiquetas superiores/derechas y la barra inferior de ejecución**, incorporación de **línea segmentada con gradiente y animación continua de desplazamiento hacia la derecha (`stroke-dashoffset`) con conectores de chevron entre tarjetas**, micro-interacción con borde inferior morado al hover (`hover:border-b-opai-purple`), y rediseño de la tarjeta de principio clave con **degradado de identidad 77 Studio** (`bg-gradient-to-r from-[#0c0c14] via-[#1a0f2e] to-[#2a0e4a]`), integrando el **logo oficial de 77 Studio** directamente debajo del titular en alto impacto.
  - **Comparativa Automatización vs IA (`AutomationVsAISection.astro`)**: Eliminación de etiquetas superiores y laterales (`Lógica Determinista`, `100% Predecible`, `Cognición Contextual`, `Comprensión Natural`), iconos en contenedor negro con trazo blanco, transformación de las tarjetas en **acordeones interactivos cerrados por defecto** que despliegan la descripción y principios al clic, e incorporación de **logos centrados de plataformas con tooltips descriptivos** (Make, n8n, Zapier para Automatización; OpenAI, Claude, LangChain para Inteligencia Artificial).
  - **Metodología de Implementación (`IAProcessSection.astro`)**: Eliminación de la etiqueta superior `// Metodología de Ingeniería` y transformación de la sección en la **Línea Orbital Interactiva de 6 Pasos** con arco SVG de gradiente continuo, 6 nodos circulares (`01` al `06`) con rotación automática cada 5s y selección manual reactiva para actualizar la tarjeta central flotante, además de cuadrícula responsiva para móviles.
- **Módulo 03 (Desarrollo Web `/web`)**:
  - **Hero Web (`HeroWeb.astro`)**: Implementación de la imagen de fondo personalizada `web-hero.jpg` con opacidad blanca reducida (`bg-white/60`) para mayor presencia fotográfica, eliminación del marco principal contenedor y de la barra de etiquetas superior (`tuempresa.com`, `Lighthouse`, `Vercel CDN`), disponiendo las **5 tarjetas pequeñas de forma totalmente independiente e individual** con elevación glassmorphism (`bg-white/95 backdrop-blur-md`).
  - **Arquitectura Digital (`WebSolutionsGrid.astro`)**: Ampliación del ancho máximo del contenedor del encabezado (`max-w-5xl`) para evitar saltos de línea antiestéticos en el título, eliminación de la etiqueta superior, eliminación de números/badges/iconos y del tag inferior `Explorar solución →`, incorporación de micro-interacción de borde inferior morado de branding al hacer hover (`hover:border-b-opai-purple`), e integración de **imágenes de fondo temáticas (`analitica-cro.jpg`, `funnels.webp`, `integraciones.jpg`, `landings.png`, `rediseño-web.jpg`, `web-corporativa.jpg`) que emergen con un 75% de opacidad y zoom sutil al pasar el cursor sobre cada tarjeta**, asegurando máxima legibilidad tipográfica.
  - **Puntos de Dolor (`WebPainPointsSection.astro`)**: Estructuración en cuadrícula horizontal continua 5x1 alineada (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5`) con **función interactiva de acordeón** en cada tarjeta para desplegar/ocultar la solución, eliminación del texto/etiqueta "Solución 77" para presentar el texto directo y simplificado, eliminación total de numeración y colores estridentes, con borde inferior morado de énfasis al hover (`hover:border-b-opai-purple`).
  - **Pilares de Construcción Web (`WebDesignPillars.astro`)**: Implementación de motor de **loop infinito continuo a 60/120fps** ultra suave (`requestAnimationFrame`) con desplazamiento horizontal constante, sin cortes ni saltos al reiniciar el ciclo, con pausa inteligente al hover/touch, soporte táctil/arrastre con inercia (`momentum velocity`), botones anterior/siguiente y micro-interacción de borde inferior morado (`hover:border-b-opai-purple`).
  - **Metodología de Desarrollo en 5 Pasos (`WebProcessSection.astro`)**: Eliminación de la etiqueta `// Metodología de Desarrollo`, implementación de la línea orbital interactiva con curva SVG de gradiente y 5 nodos (`01` al `05`) con rotación automática cada 5s y selección manual reactiva para actualizar la tarjeta activa de cristal.
- **Sección de Contacto & Formulario (`ContactSection.astro`, `HeroContacto.astro`, `ContactForm.astro`, etc.)**: Implementación de la imagen de fondo personalizada (`backgorund-contacto.jpg`) con capa superpuesta de fundido oscuro y desenfoque sutil (`bg-black/75 backdrop-blur-[2px]`), ajuste de títulos y párrafos a blanco de alto contraste (`text-white`), eliminación de etiquetas de cabecera redundantes ("CONVERSACIÓN DIRECTA", "FORMULARIO DE EVALUACIÓN", "Módulo 07"), eliminación de emojis en detalles de atención comercial, y estandarización de la tarjeta de WhatsApp a título limpio "Respuesta Inmediata" sin subtítulo ni iconos redundantes en el botón.
- **Header Principal (`Header.astro`)**: Simplificación del logotipo en la barra de navegación superior removiendo la etiqueta secundaria `COL ↔ USA` para una estética más limpia y minimalista.
- **Módulo 01 (Home `/`)**:
  - Rediseño de la sección **El Reto Digital** (`PainPointsSection.astro`) para adoptar la estructura de cuadrícula y tarjetas del catálogo de soluciones: título centrado, eliminación de numeración y etiquetas secundarias, adición de iconos vectoriales geométricos en contenedores oscuros, síntesis de textos y conversión de tarjetas en enlaces clicables directos a `#contacto`.
  - Reemplazo de la placa de integración con emoji en el home (`MetricsAndIntegrations.astro` e `index.html`) por un encabezado H2 limpio y normal sin emojis.
  - Corrección matemática en el bucle del carrusel de integraciones (`MetricsAndIntegrations.astro` e `index.html`) para usar el offset del primer elemento duplicado en lugar de la mitad del scrollWidth, eliminando cortes visuales e inestabilidad en la animación infinita.
  - Implementación de micro-interacción reactiva en los botones píldora (`.button`): el icono se desliza de izquierda a derecha y el texto se desplaza proporcionalmente a la izquierda al hacer hover, usando cálculos geométricos dinámicos en `src/scripts/animations.ts` y transiciones optimizadas en `src/styles/global.css`.
  - Fusión de las secciones **Un Solo Partner Digital** (`EcosystemSection.astro`) y **Servicios Integrados** (`SolutionsGrid.astro`) en un solo bloque unificado en la home, eliminando la sección duplicada y el badge superior. Se implementó la imagen de fondo con destello púrpura (`opai-35.jpg`) añadiendo sombras (`drop-shadow`) y grosor medio a los textos principales para una alta legibilidad. Las tarjetas ahora se organizan en 4 columnas verticales que se expanden al pasar el cursor (`hover:scale-[1.035]`), removiendo la etiqueta 'Capacidad XX' y estructurándolas en: Título, descripción breve, listado de características con checks vectoriales y el botón interactivo `.button` en la base.
  - Reemplazo y ordenamiento de las imágenes flotantes secundarias del Hero (`HeroHome.astro`): de izquierda a derecha se integran `filmmaking-og.jpg` (audiovisual) en la tarjeta superior izquierda y `marketing-og.jpeg` (marketing) en la tarjeta inferior izquierda, conservando la imagen central del cerebro flotante y la tarjeta de ingeniería/desarrollo (`desarrollo.png`) en el lateral derecho.
  - Ampliación de las tarjetas de capacidad en `EcosystemSection.astro` mediante el aumento del contenedor a `max-w-[1400px]`, incremento del padding a `p-6 sm:p-8 xl:p-9` y reconfiguración de la cuadrícula a `xl:grid-cols-4` para dar mayor holgura y lecturabilidad al texto.
  - Adición de la sección de **Testimonios Reales & Prueba Social** (`TestimonialsSection.astro`) en el home, ubicada debajo de casos de negocio, adaptada completamente al tema claro y branding de la marca (fondo claro slate-50, tarjetas blancas, textos oscuros de alta legibilidad, logotipos corporativos en gris unificado reactivo al hover). Se redujo la opacidad del fondo blanco sobrepuesto para lucir más las fotos de fondo, se removió la etiqueta superior de cabecera y se corrigió el error en el bucle continuo de la columna central (desplazamiento descendente) duplicando las tarjetas para superar la altura del visor e inicializando su desplazamiento en `-halfHeight` para evitar saltos.
  - Rediseño e implementación de la sección **Cómo Trabajamos** (`ProcessSection.astro`): corregida la geometría de posición de los nodos 02 y 03 (`left: 18%` y `left: 82%`) y el ancho de la tarjeta activa de cristal (`max-w-md`) eliminando por completo cualquier sobreposición o colisión de texto/nodos. Se removieron los badges morados con fondo/borde enfatizado y los textos redundantes de "Paso 01/02/03", transformando la palabra clave ("Entendemos", "Proponemos", "Creamos", "Optimizamos") en un título principal limpio y estandarizado con subtítulo descriptivo tanto en la tarjeta orbital desktop como en las 4 tarjetas de la vista móvil.
  - **Casos de Negocio & Resultados** (`CasesSection.astro`):
    - Eliminación de emojis en toda la sección (conmutador, tarjetas y badges de métricas).
    - Eliminación de la etiqueta superior "CASOS DE NEGOCIO & RESULTADOS" en la cabecera.
    - Eliminación de los botones individuales de solución en cada tarjeta.
    - Simplificación estética de las tarjetas: eliminación de cuadros/contenedores anidados interiores y subtítulos redundantes ("Nuestra Solución", "El Reto", "Resultado"), dejando una estructura limpia de título, descripción directa y métrica separada por un borde sutil.
    - Corrección del estado hover en el conmutador de Reto / Solución mediante clases CSS dedicadas (`.is-active`), evitando texto negro sobre fondo negro.
    - Implementación de animación 3D **Flip Coin** (`rotateY(180deg)` con aceleración elástica `cubic-bezier(0.34, 1.25, 0.64, 1)`): la tarjeta inicia en color negro (`bg-background-13`) para el estado **El Reto** y da la vuelta en 3D revelando la cara blanca (`bg-white`) para **Nuestra Solución**.
    - Estandarización visual con las fuentes y tokens oficiales del branding (`font-sora`, `font-inter-tight`, `font-ibm-plex-mono`).
    - Ajuste cromático con énfasis en las descripciones de las tarjetas de casos: texto de "El Reto" en rojo de alto contraste (`text-red-400 font-medium`) sobre la tarjeta oscura y descripción de "Nuestra Solución" en verde esmeralda sofisticado (`text-emerald-700 font-medium`) sobre la tarjeta blanca.
    - Visualización exclusiva de métricas de impacto: la línea de resultados comerciales al pie se muestra únicamente en el estado "Nuestra Solución" (cara blanca) y se omite en "El Reto" (cara oscura).

### Added
- **Módulo 07 (Contacto Directo `/contacto`)**: Implementación integral de la página modular de Contacto y Diagnóstico Comercial según especificación `77/07-contacto`:
  - `<HeroContacto />`: Layout de 2 columnas de alta conversión sin distracciones (Card destacada de WhatsApp Business + Formulario comercial guiado con tracking de origen y tiempo medio de respuesta < 2 horas).
  - `<FAQContacto />`: Bloque de 4 preguntas frecuentes estratégicas para tráfico de alta intención (proceso inicial, clientes internacionales, firma de NDA mutuo y tiempos de entrega).
  - Página `src/pages/contacto.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 06 (Acerca de Nosotros `/nosotros`)**: Implementación integral de la página modular de Presentación Institucional y Equipo según especificación `77/06-nosotros`:
  - `<HeroNosotros />`: Propuesta de valor institucional (*"Un equipo creativo y tecnológico construido para resolver retos digitales"*), modelo operativo en 3 hubs integrados y CTAs duales con mensaje prellenado de WhatsApp para Nosotros.
  - `<EvolutionTimeline />`: Trayectoria y madurez técnica en 4 etapas (Raíz Creativa → Paid Media & Performance → Ingeniería Web Astro → Automatización, IA & Product Studio).
  - `<PhilosophySection />`: Los 4 principios fundamentales de trabajo (*Cero Humo Tecnológico*, *Creatividad + Código en la misma mesa*, *Obsesión por la Ejecución Ágil*, *Propiedad Total para el Cliente*).
  - `<TeamCapabilitiesGrid />`: Catálogo de las 6 disciplinas integradas del equipo (Estrategia, Paid Media, Audiovisual, Web Frontend, Automatización CRM, IA & RAG).
  - `<GlobalPresenceSection />`: Cobertura internacional y sedes activas Colombia (Medellín/Bogotá) ↔ Estados Unidos (Miami/Global).
  - `<NosotrosContactSection />`: Bloque de cierre comercial con WhatsApp directo a founders y formulario con `originPage="nosotros"`.
  - Página `src/pages/nosotros.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 05 (Productos Digitales, SaaS & Dashboards `/productos-digitales`)**: Implementación integral de la página modular de Product Studio & Software a la Medida según especificación `77/05-productos-digitales`:
  - `<HeroProductos />`: Propuesta de valor de Product Studio, showcase interactivo de arquitectura SaaS multi-tenant con métricas en vivo y CTAs duales con mensaje prellenado de WhatsApp para productos digitales.
  - `<ProductSolutionsGrid />`: Catálogo de las 5 soluciones a la medida (SaaS & MVP, Portales & Plataformas de autogestión, Dashboards Analíticos, Herramientas Internas seguras, Aplicaciones Web Personalizadas).
  - `<ProductPainPointsSection />`: Comparativa "Cuando el Software Comercial Tradicional queda corto" vs "Solución a la Medida 77 Studio" (código propietario, sin cobro por asientos, adaptado al negocio).
  - `<ProductProcessSection />`: Metodología de producto en 5 pasos (Entendemos → Diseñamos → Construimos → Lanzamos → Evolucionamos).
  - `<ProductCasesSection />`: Casos de producto reales (SaaS B2B industrial, Portal de clientes mayorista, Dashboard financiero en tiempo real, Web App de logística).
  - `<ProductWhyUsSection />`: Visión de negocio integral (UX/UI de nivel mundial, funnels de adquisición, automatización e IA integrada).
  - `<ProductContactSection />`: Bloque de cierre comercial con consultoría técnica por WhatsApp y formulario con `originPage="productos-digitales"`.
  - Página `src/pages/productos-digitales.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 04 (IA + Automatización de Procesos `/ia-automatizacion`)**: Implementación integral de la página modular de Inteligencia Artificial y Automatización de Procesos según especificación `77/04-ia-automatizacion` y directrices de diseño sin clichés:
  - `<HeroIA />`: Propuesta de valor de operaciones inteligentes, showcase interactivo de arquitectura de 4 nodos conectados (`Lead Trigger` → `Agente IA & Scoring` → `CRM Hub` → `Acción & Asesor Humano`) y CTAs duales con mensaje prellenado de WhatsApp para IA.
  - `<IACapabilitiesGrid />`: Grid de las 4 capacidades prácticas de tecnología (Automatización Comercial & CRM, Atención & Soporte Contextual 24/7, Procesos & Operaciones Internas, Inteligencia Artificial Aplicada con RAG).
  - `<WorkflowDiagramSection />`: Anatomía de un workflow real de lead a reunión en &lt; 30 segundos y bloque de sinergia entre equipo humano y automatizaciones.
  - `<AutomationVsAISection />`: Comparativa visual y técnica: Lógica Determinista (Make/n8n) vs. Inteligencia Artificial Cognitiva (LLMs/RAG).
  - `<IAProcessSection />`: Metodología en 6 pasos (Entendemos → Detectamos → Diseñamos → Implementamos → Probamos → Mejoramos).
  - `<IAContactSection />`: Bloque de cierre comercial con consultoría técnica ágil por WhatsApp y formulario con `originPage="ia-automatizacion"`.
  - Página `src/pages/ia-automatizacion.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 03 (Desarrollo Web & Landing Pages `/web`)**: Implementación integral de la página modular de Desarrollo Web de Alta Conversión según especificación `77/03-web`:
  - `<HeroWeb />`: Propuesta de valor de ingeniería web, métricas Lighthouse (100/100, &lt;0.6s TTI), showcase interactivo de navegador desktop + marco mobile y CTAs duales con mensaje prellenado de WhatsApp para desarrollo web.
  - `<WebSolutionsGrid />`: Grid de las 6 soluciones especializadas (Web Corporativa, Landing Pages, Rediseño & Modernización, Funnels de Venta, Integraciones Tech & CRM, Analítica Avanzada & CRO).
  - `<WebPainPointsSection />`: Diagnóstico visual "El Problema de la Web Tradicional" (Oferta confusa, lentitud de carga, fricción móvil, formularios eternos, desconexión comercial) vs. Solución 77 Studio.
  - `<WebDesignPillars />`: Los 5 pilares de ingeniería web (Claridad Inmediata, Confianza & Autoridad, Conversión Dual CRO, Velocidad Extrema en Astro 5, Mobile-First Riguroso) con tarjeta de Garantía Técnica Core Web Vitals 95+.
  - `<WebProcessSection />`: Metodología en 5 pasos (Entendemos → Estructuramos → Diseñamos → Desarrollamos → Lanzamos).
  - `<WebContactSection />`: Bloque de cierre comercial con asesoría técnica directa por WhatsApp y formulario con `originPage="web"`.
  - Página `src/pages/web.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 02 (Marketing `/marketing`)**: Implementación integral de la página modular de Marketing Digital, Meta Ads & Google Ads según especificación `77/02-marketing`:
  - `<HeroMarketing />`: Propuesta de valor de Paid Media, dashboard interactivo con métricas en vivo (ROAS 4.62x, CTR 3.85%, CPL -34%) y CTAs duales con mensaje prellenado de WhatsApp para Marketing.
  - `<CapabilitiesGrid />`: Grid 2x5 con las 10 capacidades integradas (Estrategia, Meta Ads, Google Ads, Branding, Contenido, Video/Hooks, Contenido con IA, Automatización de Publicaciones, Email Marketing, SMS Marketing).
  - `<PPCComparisonSection />`: Comparativa visual "Pautar no es solo activar anuncios" (Campañas tradicionales desconectadas vs. Sistema Conectado 77 Studio con CAPI y alta velocidad).
  - `<ChannelsComparison />`: Sinergia de canales complementarios: Meta Ads (Generación de Demanda) + Google Ads (Captura de Intención de Búsqueda).
  - `<CreativeShowcase />`: Mosaico visual de formatos y hooks de alta retención (Videos de 3s, Estáticos de contraste, Carruseles educativos, Variantes con IA para A/B testing).
  - `<MarketingProcess />`: Metodología en 4 pasos (Entendemos → Diseñamos → Lanzamos → Optimizamos).
  - `<MarketingContactSection />`: Bloque de cierre comercial enfocado en auditoría y estrategia de pauta con WhatsApp contextual y formulario con `originPage="marketing"`.
  - Página `src/pages/marketing.astro` con metadatos SEO completos y enrutamiento estático en Astro 5.
- **Módulo 01 (Home `/`)**: Implementación integral de la página principal según especificación `77/01-home`:
  - `<HeroHome />`: Propuesta de valor, métricas operativas en vivo y CTAs duales de conversión.
  - `<InternationalPresence />`: Banner de cobertura global Colombia (Medellín/Bogotá) ↔ Estados Unidos (Miami/Global).
  - `<PainPointsSection />`: Los 5 puntos de dolor del cliente en tarjetas editoriales blancas `rounded-[20px]`.
  - `<EcosystemSection />`: Diagrama de nodos interactivo unificando los 4 pilares bajo el núcleo de 77 Studio.
  - `<SolutionsGrid />`: Grid de las 4 capacidades principales con enrutamiento directo.
  - `<CasesSection />`: Casos de negocio y métricas validadas de impacto comercial.
  - `<ProcessSection />`: Metodología en 4 pasos (Entendemos → Proponemos → Creamos → Optimizamos).
  - `<ContactSection />` & `<ContactForm />`: Bloque de conversión con WhatsApp Business y formulario comercial.
- **Módulo 00 (Setup Core & Design Tokens)**: Configuración e inicialización de Astro 5.4+, Tailwind CSS v4 con Vite, TypeScript estricto, `@astrojs/mdx` y `@astrojs/vercel`.
- Creación de componentes estructurales base: `<Header />` con navbar flotante blanca y menú responsive, `<Footer />`, `<DualCTA />` con enlaces contextuales de WhatsApp, `<MobileStickyBar />` y `<BaseLayout />`.
- Definición de utilidades de diseño y conversión en `src/utils/whatsapp.ts`, `src/utils/seo.ts` y `src/utils/cn.ts`.
- Definición de la **Estrategia de Ramas de 3 Niveles (`feature/*` -> `develop` Staging -> `main` Producción)** con protocolo Human-in-the-loop y soporte para el comando `/goal`.
- Creación del comando `npm run 77 feature <nombre>` en la CLI para aislamiento automático de ramas y advertencia de protección en `main` y `develop`.
- Creación de la Skill dedicada `.agents/skills/77-commit-and-docs/SKILL.md` para automatizar commits y documentación técnica de propiedades.
- Creación de la CLI para Agentes `scripts/77-cli.mjs` accesible con `npm run 77 <comando>` (inspect, knowledge, generate, commit).
- Creación del Módulo 08: Integraciones de Marketing (`77/08-integraciones-marketing/index.mdx`) con soporte para Meta Pixel + CAPI serverless, Google Ads, GTM, GA4 y UTM Tracking.
- Creación del Módulo 09: Agente de IA Chat (`77/09-ia-agent-chat/index.mdx`) con especificación de `<AIChatWidget />`, endpoint serverless agnóstico `/api/chat.ts` y RAG mediante `public/knowledge.json`.
- Creación del Módulo 00 de Setup (`77/00-setup/index.mdx`) con requisitos de entorno, comandos de Astro 5, matriz de dependencias npm y matriz de 5 habilidades clave del desarrollador.
- Creación de la estructura modular de documentación en la carpeta `77/`.
- Definición de especificaciones MDX para las 7 vistas principales (`01-home` a `07-contacto`).
- Documento maestro de Gobernanza Técnica, Trunk-Based Development, Conventional Commits y despliegue continuo (`77/GOVERNANCE.md`).
- Integración de Vercel como entorno principal de vistas previas (Preview URLs) y producción.
- Protocolo para microservicios y backend en Dokploy.
- Flujo de trabajo para gestión de imprevistos, parches y updates mediante **GitHub Issues + GitHub Projects**.

---

## [0.1.0] - 2026-08-20

### Added
- Inicialización del Skill oficial `.agents/skills/77-design-system/SKILL.md`.
- Definición del Roadmap Maestro de Arquitectura y Desarrollo Astro MDX (`77/ROADMAP.md`).
- Definición del sistema de tokens visuales (Navbar flotante blanca, fuentes Sora + Inter Tight + IBM Plex Mono, tarjetas `rounded-[20px]`).
- Definición del esquema comercial de conversión dual CRO (WhatsApp + Formulario).
