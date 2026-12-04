/** Evento directo de un enlace, antes de clasificar WhatsApp o salidas. */
export function clickEventForHref(href: string): 'click_email' | 'click_phone' | null {
  if (href.startsWith('mailto:')) return 'click_email';
  if (href.startsWith('tel:')) return 'click_phone';
  return null;
}
