/**
 * Markdown mínimo para la copia de las landings locales: **negrita** y [texto](destino).
 * Escapa el HTML antes de convertir. Solo acepta destinos internos (/ruta) o https://.
 */
const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

const LINK_CLASS = 'underline decoration-black/20 underline-offset-4 hover:text-opai-purple';

export function inlineMd(value: string): string {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, href: string) => {
      if (href.startsWith('/')) return `<a href="${href}" class="${LINK_CLASS}">${label}</a>`;
      if (href.startsWith('https://')) {
        return `<a href="${href}" class="${LINK_CLASS}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }
      return label;
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-background-13">$1</strong>');
}

/** Texto plano (sin Markdown) para JSON-LD o atributos. */
export function stripMd(value: string): string {
  return value.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1');
}
