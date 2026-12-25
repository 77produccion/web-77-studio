/** Destino por defecto del formulario comercial. */
export const DEFAULT_CONTACT_TO = 'gerencia@77studio.co';

export const HONEYPOT_FIELD = 'fax_number';

const SERVICE_VALUES = [
  'marketing',
  'web',
  'ia-automatizacion',
  'productos-digitales',
  'integral',
] as const;

export type ContactService = (typeof SERVICE_VALUES)[number];

const SERVICE_LABELS: Record<ContactService, string> = {
  marketing: 'Marketing Digital & Meta/Google Ads',
  web: 'Desarrollo Web & Landing Pages',
  'ia-automatizacion': 'IA + Automatización de Procesos / CRM',
  'productos-digitales': 'Productos Digitales / Software / SaaS',
  integral: 'Solución Integral (Varios Servicios)',
};

export const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const MAX_BODY_BYTES = 100_000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactEnv = {
  resendApiKey?: string;
  fromEmail?: string;
  toEmail?: string;
};

export type Lead = {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: ContactService;
  message?: string;
  originPage?: string;
  pageUrl?: string;
  lang?: 'es' | 'en';
  submittedAt?: string;
  receivedAt: string;
  attribution: Attribution;
};

export type LeadEmail = {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
};

export type ContactHandlerDeps = {
  env: ContactEnv;
  send?: (email: LeadEmail) => Promise<void>;
  now?: () => Date;
  fetchImpl?: typeof fetch;
};

type ContactFailure = 'validation' | 'unavailable' | 'delivery' | 'forbidden' | 'method';

function json(status: number, body: { ok: true } | { ok: false; error: ContactFailure }): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function oneLine(value: string, max: number): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function plainText(value: string, max: number): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

export function isEmail(value: string): boolean {
  return value.length <= 160 && EMAIL_PATTERN.test(value) && !value.includes('..');
}

/** Acepta `correo@dominio` o `Nombre <correo@dominio>`. El dominio puede ser un subdominio verificado, p. ej. `portal.77studio.co`. */
export function parseMailbox(value: string): string | undefined {
  const trimmed = value.trim();
  const wrapped = trimmed.match(/^(.*)<([^<>]+)>\s*$/);
  const email = (wrapped ? wrapped[2] : trimmed).trim();
  const name = wrapped ? oneLine(wrapped[1].replace(/^"|"$/g, ''), 80) : '';
  if (!isEmail(email)) return undefined;
  if (wrapped && !name) return email;
  return name ? `${name} <${email}>` : email;
}

export function mailboxAddress(value: string): string | undefined {
  const parsed = parseMailbox(value);
  if (!parsed) return undefined;
  const wrapped = parsed.match(/<([^<>]+)>$/);
  return wrapped ? wrapped[1] : parsed;
}

export function hostAllowed(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '77studio.co' ||
    host.endsWith('.77studio.co') ||
    host.endsWith('.vercel.app')
  );
}

export function requestHostAllowed(request: Request): boolean {
  const origin = request.headers.get('origin');
  const source = origin || request.headers.get('referer');
  if (!source) return true;
  try {
    return hostAllowed(new URL(source).hostname);
  } catch {
    return false;
  }
}

export function sanitizePageUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500 || /[\s\u0000-\u001F]/.test(trimmed)) return undefined;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
    if (url.username || url.password) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

function sanitizeOrigin(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const clean = oneLine(value, 80);
  if (!/^[a-z0-9][a-z0-9/_-]*$/i.test(clean)) return undefined;
  return clean;
}

function attributionValue(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const clean = oneLine(value, 200);
  return clean || undefined;
}

export function attributionFromUrl(pageUrl: string | undefined): Attribution {
  if (!pageUrl) return {};
  let url: URL;
  try {
    url = new URL(pageUrl);
  } catch {
    return {};
  }
  const attribution: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = attributionValue(url.searchParams.get(key) ?? undefined);
    if (value) attribution[key] = value;
  }
  return attribution;
}

function isService(value: string): value is ContactService {
  return (SERVICE_VALUES as readonly string[]).includes(value);
}

async function readFields(request: Request): Promise<Record<string, string> | null> {
  const declared = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;

  const contentType = request.headers.get('content-type') || '';
  try {
    if (contentType.includes('application/json')) {
      const data = await request.json();
      if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
      const fields: Record<string, string> = {};
      for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
        if (typeof value === 'string') fields[key] = value;
        else if (typeof value === 'number' || typeof value === 'boolean') fields[key] = String(value);
      }
      return boundedFields(fields);
    }

    const form = await request.formData();
    const fields: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === 'string') fields[key] = value;
    }
    return boundedFields(fields);
  } catch {
    return null;
  }
}

function boundedFields(fields: Record<string, string>): Record<string, string> | null {
  const total = Object.values(fields).reduce((sum, value) => sum + value.length, 0);
  return total > MAX_BODY_BYTES ? null : fields;
}

function honeypotTripped(fields: Record<string, string>): boolean {
  return Boolean(fields[HONEYPOT_FIELD]?.trim());
}

export function buildLead(
  fields: Record<string, string>,
  receivedAt: string,
  referer: string | null,
): Lead | null {
  const name = oneLine(fields.name || '', 120);
  const email = oneLine(fields.email || '', 160).toLowerCase();
  const phone = oneLine(fields.phone || '', 40);
  const company = oneLine(fields.company || '', 160);
  const service = oneLine(fields.service || '', 40);
  const message = plainText(fields.message || '', 4000);
  const digits = phone.replace(/\D/g, '');

  const phoneOk = phone.length === 0 || (digits.length >= 7 && digits.length <= 15);
  if (name.length < 2 || !isEmail(email) || !phoneOk || !isService(service)) {
    return null;
  }

  const pageFromField = sanitizePageUrl(fields.page_url);
  const pageFromReferer = sanitizePageUrl(referer ?? undefined);
  const refererHost = pageFromReferer ? new URL(pageFromReferer).hostname : '';
  const pageUrl = pageFromField || (pageFromReferer && hostAllowed(refererHost) ? pageFromReferer : undefined);

  const attribution = attributionFromUrl(pageUrl);
  for (const key of ATTRIBUTION_KEYS) {
    const value = attributionValue(fields[key]);
    if (value) attribution[key] = value;
  }

  const lang = fields.lang === 'en' || fields.lang === 'es' ? fields.lang : undefined;
  const submitted = oneLine(fields.submitted_at || '', 40);
  const submittedAt = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(submitted)
    ? submitted
    : undefined;

  return {
    name,
    email,
    phone,
    ...(company ? { company } : {}),
    service,
    ...(message ? { message } : {}),
    originPage: sanitizeOrigin(fields.origin_page),
    pageUrl,
    lang,
    submittedAt,
    receivedAt,
    attribution,
  };
}

export function buildLeadEmail(lead: Lead, from: string, to: string): LeadEmail {
  const serviceLabel = SERVICE_LABELS[lead.service];
  const lines = [
    'Nuevo lead del formulario de www.77studio.co',
    '',
    `Nombre: ${lead.name}`,
    `Empresa: ${lead.company || 'No indicada'}`,
    `Correo: ${lead.email}`,
    `Teléfono: ${lead.phone}`,
    `Servicio: ${serviceLabel} (${lead.service})`,
    'Mensaje:',
    lead.message || 'Sin mensaje.',
    '',
    `Página de origen: ${lead.originPage || 'No indicada'}`,
    `URL: ${lead.pageUrl || 'No indicada'}`,
    `Idioma: ${lead.lang || 'No indicado'}`,
    `Recibido: ${lead.receivedAt}`,
    ...(lead.submittedAt ? [`Marca del navegador: ${lead.submittedAt}`] : []),
    '',
    'Atribución:',
  ];

  const present = ATTRIBUTION_KEYS.filter((key) => lead.attribution[key]);
  if (present.length === 0) {
    lines.push('Sin UTM ni gclid.');
  } else {
    for (const key of present) lines.push(`${key}: ${lead.attribution[key]}`);
  }

  const origin = lead.originPage || 'sitio';
  return {
    to,
    from,
    replyTo: lead.email,
    subject: oneLine(`Nuevo lead: ${lead.name} · ${lead.service} · ${origin}`, 150),
    text: lines.join('\n'),
  };
}

export function readContactEnv(source: Record<string, string | undefined> = process.env): ContactEnv {
  const read = (key: string) => {
    const value = source[key];
    return typeof value === 'string' && value.trim() ? value.trim() : undefined;
  };
  return {
    resendApiKey: read('RESEND_API_KEY'),
    fromEmail: read('CONTACT_FROM_EMAIL'),
    toEmail: read('CONTACT_TO_EMAIL'),
  };
}

export async function deliverLead(
  email: LeadEmail,
  apiKey: string,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      from: email.from,
      to: [email.to],
      reply_to: email.replyTo,
      subject: email.subject,
      text: email.text,
    }),
  });

  if (!response.ok) {
    throw new Error(`resend_status_${response.status}`);
  }
}

export async function handleContactRequest(request: Request, deps: ContactHandlerDeps): Promise<Response> {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method' });
  if (!requestHostAllowed(request)) return json(403, { ok: false, error: 'forbidden' });

  const fields = await readFields(request);
  if (!fields) return json(400, { ok: false, error: 'validation' });
  if (honeypotTripped(fields)) return json(200, { ok: true });

  const receivedAt = (deps.now ?? (() => new Date()))().toISOString();
  const lead = buildLead(fields, receivedAt, request.headers.get('referer'));
  if (!lead) return json(400, { ok: false, error: 'validation' });

  const from = deps.env.fromEmail ? parseMailbox(deps.env.fromEmail) : undefined;
  const to = mailboxAddress(deps.env.toEmail || DEFAULT_CONTACT_TO);
  if (!deps.env.resendApiKey || !from || !to) {
    return json(503, { ok: false, error: 'unavailable' });
  }

  const email = buildLeadEmail(lead, from, to);
  const send = deps.send ?? ((message: LeadEmail) => deliverLead(message, deps.env.resendApiKey as string, deps.fetchImpl));

  try {
    await send(email);
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'unknown';
    console.error('contact delivery failed', detail.slice(0, 80));
    return json(502, { ok: false, error: 'delivery' });
  }

  return json(200, { ok: true });
}
