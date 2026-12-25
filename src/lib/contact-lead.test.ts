import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_CONTACT_TO,
  buildLead,
  buildLeadEmail,
  deliverLead,
  handleContactRequest,
  readContactEnv,
  type LeadEmail,
} from './contact-lead.ts';

const ENV = {
  resendApiKey: 're_test_key',
  fromEmail: '77 Studio <notificaciones@77studio.co>',
  toEmail: DEFAULT_CONTACT_TO,
};

const VALID = {
  name: 'Ana Pérez',
  email: 'Ana@Acme.com',
  phone: '+57 300 123 4567',
  company: 'Acme',
  service: 'web',
  message: 'Necesitamos una landing.',
  origin_page: 'marketing',
  lang: 'es',
  page_url: 'https://www.77studio.co/marketing/?utm_source=google&utm_campaign=us-brand&gclid=from-url',
  utm_source: 'google',
  utm_campaign: 'us-brand',
  gclid: 'from-form',
  submitted_at: '2026-12-02T20:00:00.000Z',
};

function post(fields: Record<string, string>, init: { origin?: string; json?: boolean } = {}) {
  const headers = new Headers();
  if (init.origin) headers.set('origin', init.origin);
  if (init.json) {
    headers.set('content-type', 'application/json');
    return new Request('https://www.77studio.co/api/contact/', {
      method: 'POST',
      headers,
      body: JSON.stringify(fields),
    });
  }
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  return new Request('https://www.77studio.co/api/contact/', {
    method: 'POST',
    headers,
    body,
  });
}

async function submit(
  fields: Record<string, string>,
  options: {
    origin?: string;
    json?: boolean;
    env?: typeof ENV | Record<string, string | undefined>;
    send?: (email: LeadEmail) => Promise<void>;
  } = {},
) {
  const sent: LeadEmail[] = [];
  const response = await handleContactRequest(post(fields, options), {
    env: options.env ?? ENV,
    now: () => new Date('2026-12-02T20:33:00.000Z'),
    send: options.send ?? (async (email) => {
      sent.push(email);
    }),
  });
  return { response, sent, body: await response.json() };
}

describe('contact lead delivery', () => {
  it('sends every field, the origin page and attribution to the studio inbox', async () => {
    const { response, sent, body } = await submit(VALID, { origin: 'https://www.77studio.co' });
    assert.equal(response.status, 200);
    assert.deepEqual(body, { ok: true });
    assert.equal(sent.length, 1);
    const email = sent[0];
    assert.equal(email.to, 'gerencia@77studio.co');
    assert.equal(email.from, '77 Studio <notificaciones@77studio.co>');
    assert.equal(email.replyTo, 'ana@acme.com');
    assert.equal(email.subject.includes('\n'), false);
    assert.match(email.subject, /Ana Pérez/);
    assert.match(email.text, /Nombre: Ana Pérez/);
    assert.match(email.text, /Empresa: Acme/);
    assert.match(email.text, /Correo: ana@acme.com/);
    assert.match(email.text, /Teléfono: \+57 300 123 4567/);
    assert.match(email.text, /Desarrollo Web & Landing Pages \(web\)/);
    assert.match(email.text, /Necesitamos una landing\./);
    assert.match(email.text, /Página de origen: marketing/);
    assert.match(email.text, /URL: https:\/\/www\.77studio\.co\/marketing\//);
    assert.match(email.text, /utm_source: google/);
    assert.match(email.text, /utm_campaign: us-brand/);
    assert.match(email.text, /^gclid: from-form$/m);
    assert.doesNotMatch(email.text, /^gclid: from-url$/m);
  });

  it('collapses line breaks in the name before the message leaves the server', async () => {
    const { response, sent } = await submit(
      { ...VALID, name: 'Ana\r\nPérez' },
      { origin: 'https://www.77studio.co' },
    );
    assert.equal(response.status, 200);
    assert.match(sent[0].text, /Nombre: Ana Pérez/);
    assert.equal(sent[0].subject.includes('\n'), false);
    assert.equal(sent[0].subject.includes('\r'), false);
  });

  it('keeps UTM and gclid found only on the page URL', async () => {
    const fields = { ...VALID };
    delete fields.utm_source;
    delete fields.utm_campaign;
    delete fields.gclid;
    const { sent } = await submit(fields, { origin: 'https://web-77-studio.vercel.app' });
    assert.match(sent[0].text, /utm_source: google/);
    assert.match(sent[0].text, /gclid: from-url/);
  });

  it('uses the studio inbox when CONTACT_TO_EMAIL is omitted', async () => {
    const { sent } = await submit(VALID, {
      origin: 'http://localhost:4321',
      env: { resendApiKey: 're_test_key', fromEmail: 'notificaciones@77studio.co' },
    });
    assert.equal(sent[0].to, DEFAULT_CONTACT_TO);
    assert.equal(sent[0].from, 'notificaciones@77studio.co');
  });

  it('accepts the verified portal subdomain as the Resend sender', async () => {
    const fromEmail = '77 Studio <notificaciones@portal.77studio.co>';
    const { response, sent, body } = await submit(VALID, {
      origin: 'https://web-77-studio.vercel.app',
      env: {
        resendApiKey: 're_test_key',
        fromEmail,
        toEmail: 'gerencia@77studio.co',
      },
    });
    assert.equal(response.status, 200);
    assert.deepEqual(body, { ok: true });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].from, fromEmail);
    assert.equal(sent[0].to, 'gerencia@77studio.co');
    assert.equal(sent[0].replyTo, 'ana@acme.com');
  });

  it('accepts an empty phone and still rejects a short one', async () => {
    const empty = await submit({ ...VALID, phone: '', lang: 'en' }, { origin: 'https://77studio.co' });
    assert.equal(empty.response.status, 200);
    assert.deepEqual(empty.body, { ok: true });
    assert.equal(empty.sent.length, 1);
    assert.match(empty.sent[0].text, /Teléfono: $/m);

    const short = await submit({ ...VALID, phone: '123' }, { origin: 'https://77studio.co' });
    assert.equal(short.response.status, 400);
    assert.equal(short.sent.length, 0);
  });

  it('rejects invalid leads and does not send them', async () => {
    const cases = [
      { ...VALID, email: 'no-es-correo' },
      { ...VALID, name: 'A' },
      { ...VALID, phone: '123' },
      { ...VALID, service: 'otro' },
    ];
    for (const fields of cases) {
      const { response, sent, body } = await submit(fields, { origin: 'https://77studio.co' });
      assert.equal(response.status, 400);
      assert.deepEqual(body, { ok: false, error: 'validation' });
      assert.equal(sent.length, 0);
    }
  });

  it('includes gclid, gbraid, wbraid and fbclid when the form sends them', () => {
    const email = buildLeadEmail(
      {
        name: 'Ana Pérez',
        email: 'ana@acme.com',
        phone: '+57 300 123 4567',
        service: 'marketing',
        receivedAt: '2026-12-02T20:33:00.000Z',
        attribution: { gclid: 'click-1', gbraid: 'b', wbraid: 'w', fbclid: 'f' },
        originPage: 'home',
      },
      'notificaciones@77studio.co',
      DEFAULT_CONTACT_TO,
    );
    assert.match(email.text, /gclid: click-1/);
    assert.match(email.text, /gbraid: b/);
    assert.match(email.text, /wbraid: w/);
    assert.match(email.text, /fbclid: f/);
    assert.match(email.text, /Sin mensaje\./);
    assert.equal(email.subject.includes('\n'), false);
  });

  it('accepts a honeypot submission without sending mail', async () => {
    const { response, sent, body } = await submit(
      { ...VALID, fax_number: 'https://spam.test', email: 'no' },
      { origin: 'https://www.77studio.co' },
    );
    assert.equal(response.status, 200);
    assert.deepEqual(body, { ok: true });
    assert.equal(sent.length, 0);
  });

  it('drops a javascript page URL and falls back to an allowed referer', () => {
    const lead = buildLead(
      { ...VALID, page_url: 'javascript:alert(1)' },
      '2026-12-02T20:33:00.000Z',
      'https://www.77studio.co/contacto/',
    );
    assert.ok(lead);
    assert.equal(lead.pageUrl, 'https://www.77studio.co/contacto/');
    assert.equal(lead.attribution.gclid, 'from-form');
  });

  it('ignores a page URL with credentials and a referer from another site', () => {
    const lead = buildLead(
      { ...VALID, page_url: 'https://user:pass@www.77studio.co/contacto/' },
      '2026-12-02T20:33:00.000Z',
      'https://evil.example/contacto/',
    );
    assert.ok(lead);
    assert.equal(lead.pageUrl, undefined);
  });

  it('refuses a sender that is not an email address', async () => {
    const { response, sent, body } = await submit(VALID, {
      origin: 'https://www.77studio.co',
      env: { resendApiKey: 're_test_key', fromEmail: 'no es un correo' },
    });
    assert.equal(response.status, 503);
    assert.deepEqual(body, { ok: false, error: 'unavailable' });
    assert.equal(sent.length, 0);
  });

  it('refuses posts from other sites', async () => {
    const { response, sent, body } = await submit(VALID, { origin: 'https://evil.example' });
    assert.equal(response.status, 403);
    assert.deepEqual(body, { ok: false, error: 'forbidden' });
    assert.equal(sent.length, 0);
  });

  it('reports that mail is not configured instead of pretending success', async () => {
    const { response, sent, body } = await submit(VALID, {
      origin: 'https://www.77studio.co',
      env: { fromEmail: 'notificaciones@77studio.co' },
    });
    assert.equal(response.status, 503);
    assert.deepEqual(body, { ok: false, error: 'unavailable' });
    assert.equal(sent.length, 0);
  });

  it('returns a delivery error when Resend rejects the message', async () => {
    const { response, body } = await submit(VALID, {
      origin: 'https://www.77studio.co',
      json: true,
      send: async () => {
        throw new Error('resend_status_403');
      },
    });
    assert.equal(response.status, 502);
    assert.deepEqual(body, { ok: false, error: 'delivery' });
  });

  it('rejects methods other than POST', async () => {
    const response = await handleContactRequest(new Request('https://www.77studio.co/api/contact/'), {
      env: ENV,
    });
    assert.equal(response.status, 405);
    assert.deepEqual(await response.json(), { ok: false, error: 'method' });
  });
});

describe('Resend payload', () => {
  it('posts the lead to Resend without putting the secret in the error', async () => {
    let captured: { url: string; init: RequestInit } | undefined;
    const fetchImpl: typeof fetch = async (input, init) => {
      captured = { url: String(input), init: init ?? {} };
      return new Response('invalid api key re_test_key', { status: 403 });
    };
    const email: LeadEmail = {
      to: DEFAULT_CONTACT_TO,
      from: '77 Studio <notificaciones@77studio.co>',
      replyTo: 'ana@acme.com',
      subject: 'Nuevo lead: Ana',
      text: 'Nombre: Ana',
    };
    await assert.rejects(
      () => deliverLead(email, 're_test_key', fetchImpl),
      (error: unknown) => {
        assert.ok(error instanceof Error);
        assert.equal(error.message, 'resend_status_403');
        assert.equal(error.message.includes('re_test_key'), false);
        return true;
      },
    );
    assert.equal(captured?.url, 'https://api.resend.com/emails');
    assert.equal(captured?.init.redirect, 'error');
    const headers = captured?.init.headers as Record<string, string>;
    assert.equal(headers.Authorization, 'Bearer re_test_key');
    const payload = JSON.parse(String(captured?.init.body));
    assert.deepEqual(payload.to, ['gerencia@77studio.co']);
    assert.equal(payload.reply_to, 'ana@acme.com');
    assert.equal(payload.from, email.from);
    assert.equal(payload.subject, email.subject);
    assert.equal(payload.text, email.text);
  });
});

describe('readContactEnv', () => {
  it('trims server variables and ignores blanks', () => {
    assert.deepEqual(
      readContactEnv({
        RESEND_API_KEY: '  re_live  ',
        CONTACT_FROM_EMAIL: ' notificaciones@77studio.co ',
        CONTACT_TO_EMAIL: '   ',
      }),
      {
        resendApiKey: 're_live',
        fromEmail: 'notificaciones@77studio.co',
        toEmail: undefined,
      },
    );
  });

  it('keeps the Vercel sender on portal.77studio.co and the studio inbox', () => {
    assert.deepEqual(
      readContactEnv({
        RESEND_API_KEY: 're_live',
        CONTACT_FROM_EMAIL: '77 Studio <notificaciones@portal.77studio.co>',
        CONTACT_TO_EMAIL: 'gerencia@77studio.co',
      }),
      {
        resendApiKey: 're_live',
        fromEmail: '77 Studio <notificaciones@portal.77studio.co>',
        toEmail: 'gerencia@77studio.co',
      },
    );
  });
});
