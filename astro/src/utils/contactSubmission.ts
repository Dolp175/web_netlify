export interface ContactValues {
  name: string;
  phone: string;
  email: string;
  message: string;
  honey: string;
}

export type ContactField = 'name' | 'phone' | 'email' | 'message';
export type ContactErrors = Partial<Record<ContactField, string>>;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const phone = values.phone.trim();
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = 'Indica tu nombre.';
  else if (values.name.trim().length > 100) errors.name = 'El nombre no puede superar los 100 caracteres.';
  if (!phone && !email) {
    errors.phone = 'Deja un teléfono o un correo electrónico para que podamos responderte.';
  }
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) {
    errors.phone = 'Revisa el teléfono. Puedes incluir el prefijo del país.';
  }
  const domainLabels = (email.split('@')[1] || '').split('.');
  const validDomain = domainLabels.length > 1 && domainLabels.every(label => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label));
  const validLocal = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+$/i.test(email.split('@')[0] || '');
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !validLocal || !validDomain || email.length > 254)) {
    errors.email = 'Escribe un correo electrónico válido, por ejemplo nombre@correo.es.';
  }
  if (!values.message.trim()) errors.message = 'Cuéntanos qué trabajo necesitas o qué ocurre con la cerradura.';
  else if (values.message.trim().length > 5000) errors.message = 'El mensaje no puede superar los 5.000 caracteres.';
  return errors;
}

export function contactPayload(values: ContactValues): Record<string, string> {
  return {
    name: values.name.trim(),
    ...(values.phone.trim() && { phone: values.phone.trim() }),
    ...(values.email.trim() && { email: values.email.trim() }),
    message: values.message.trim(),
    _subject: 'Nueva consulta de contacto y presupuesto — Tu Cerrajero Local',
    _template: 'table',
    _captcha: 'false',
    _honey: values.honey,
  };
}

// Never infer success from HTTP 200 alone, a redirect, or a URL parameter.
export function isSubmissionAccepted(result: unknown): boolean {
  if (typeof result !== 'object' || result === null) return false;
  const data = result as Record<string, unknown>;
  if (data.success !== true && data.success !== 'true') return false;
  if (data.error || data.errors) return false;
  if (typeof data.message !== 'string' || !data.message.trim()) return false;
  return !/activat|activaci[oó]n|pending|pendiente|confirm|verif|captcha|error|fail|invalid|unable|not sent|not submitted/i.test(data.message);
}

export async function submitContact(
  endpoint: string,
  values: ContactValues,
  fetcher: typeof fetch = fetch,
  timeoutMs = 20000,
): Promise<void> {
  if (Object.keys(validateContact(values)).length || values.honey.trim()) {
    throw new Error('Invalid contact submission');
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(contactPayload(values)),
      credentials: 'omit',
      redirect: 'error',
      signal: controller.signal,
    });
    if (!response.ok || !isSubmissionAccepted(await response.json())) {
      throw new Error('Contact submission was not confirmed');
    }
  } finally {
    clearTimeout(timeout);
  }
}
