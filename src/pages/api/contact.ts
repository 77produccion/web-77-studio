import type { APIRoute } from 'astro';
import { handleContactRequest, readContactEnv } from '@/lib/contact-lead';

export const prerender = false;

export const ALL: APIRoute = ({ request }) => handleContactRequest(request, { env: readContactEnv() });
