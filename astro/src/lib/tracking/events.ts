export type ContactEventName =
  | 'contact_phone_click'
  | 'contact_whatsapp_click'
  | 'contact_email_click'
  | 'contact_form_start'
  | 'contact_form_success'
  | 'contact_form_error';

export interface ContactEventPayload {
  page_path: string;
  placement: 'header' | 'hero' | 'footer' | 'contact_page' | 'inline_cta';
  contact_method: 'phone' | 'whatsapp' | 'email' | 'form';
  service_context: string;
}

type SendContactEvent = (name: ContactEventName, payload: ContactEventPayload) => void;
let activeCleanup: (() => void) | undefined;

const servicePaths = new Set([
  '/servicios/apertura_de_puerta',
  '/servicios/cambio_de_cerradura',
  '/servicios/amaestramiento_de_bombillos',
  '/servicios/reparacion_de_cerraduras',
  '/servicios/cerraduras_inteligentes',
  '/servicios/cerrajero_administradores_de_fincas',
]);

function safePath(path: string): string {
  // The caller supplies the canonical pathname, never window.location.href.
  const pathname = path.split(/[?#]/, 1)[0] || '/';
  if (!/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]*$/i.test(pathname)) return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function placementFor(element: Element, path: string): ContactEventPayload['placement'] {
  if (element.closest('header')) return 'header';
  if (element.closest('footer')) return 'footer';
  if (element.closest('.hero, .service-hero, .business-hero, .local-hero, .municipality-hero, .municipal-masthead')) return 'hero';
  if (path === '/presupuesto/contacto') return 'contact_page';
  return 'inline_cta';
}

function linkMethod(link: HTMLAnchorElement): Exclude<ContactEventPayload['contact_method'], 'form'> | undefined {
  const href = link.getAttribute('href')?.trim();
  if (!href) return;
  if (/^tel:/i.test(href)) return 'phone';
  if (/^mailto:/i.test(href)) return 'email';
  try {
    const url = new URL(href, document.baseURI);
    if (url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(url.hostname)) return 'whatsapp';
  } catch { /* Invalid links are never tracked. */ }
}

/** One listener layer; the caller gates delivery using the current consent.
 * Events are not buffered or persisted, including those before consent.
 */
export function initContactTracking(send: SendContactEvent, pagePath: string): () => void {
  activeCleanup?.();
  const path = safePath(pagePath);
  const service = servicePaths.has(path) ? path.slice('/servicios/'.length) : 'general';

  const emit = (name: ContactEventName, method: ContactEventPayload['contact_method'], element: Element) => {
    try {
      send(name, { page_path: path, placement: placementFor(element, path), contact_method: method, service_context: service });
    } catch { /* Measurement must never interrupt contact navigation or submission. */ }
  };

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    const method = linkMethod(link);
    if (method) emit(`contact_${method}_click`, method, link);
  };

  const onForm = (event: Event) => {
    if (!(event instanceof CustomEvent) || !(event.target instanceof HTMLFormElement) || event.target.id !== 'contact-form') return;
    const status: unknown = event.detail?.status;
    if (status === 'start' || status === 'success' || status === 'error') emit(`contact_form_${status}`, 'form', event.target);
  };

  document.addEventListener('click', onClick);
  document.addEventListener('tcl:contact-form', onForm);
  const cleanup = () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('tcl:contact-form', onForm);
    if (activeCleanup === cleanup) activeCleanup = undefined;
  };
  activeCleanup = cleanup;
  return cleanup;
}
