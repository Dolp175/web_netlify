import { submitContact, validateContact, type ContactField, type ContactValues } from '../utils/contactSubmission';

const form = document.querySelector<HTMLFormElement>('#contact-form');
if (form && form.dataset.contactEnhanced !== 'true') {
  const fields = {
    name: form.querySelector<HTMLInputElement>('#contact-name')!,
    phone: form.querySelector<HTMLInputElement>('#contact-phone')!,
    email: form.querySelector<HTMLInputElement>('#contact-email')!,
    message: form.querySelector<HTMLTextAreaElement>('#contact-message')!,
  };
  const fieldset = form.querySelector<HTMLFieldSetElement>('fieldset')!;
  const honey = form.querySelector<HTMLInputElement>('[name="_honey"]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const buttonLabel = button.querySelector<HTMLElement>('[data-submit-label]')!;
  const summary = form.querySelector<HTMLElement>('#contact-errors')!;
  const errorList = summary.querySelector<HTMLUListElement>('ul')!;
  const status = form.querySelector<HTMLElement>('#contact-status')!;
  const failure = form.querySelector<HTMLElement>('#contact-failure')!;
  const success = form.querySelector<HTMLElement>('#contact-success')!;
  const again = form.querySelector<HTMLButtonElement>('[data-new-message]')!;
  let attempted = false;
  let submitting = false;
  let submitted = false;
  let started = false;
  let previousErrors = '';

  const emitFormEvent = (status: 'start' | 'success' | 'error') => {
    form.dispatchEvent(new CustomEvent('tcl:contact-form', { bubbles: true, detail: { status } }));
  };
  const markStarted = (event: Event) => {
    // No values are inspected or copied into the tracking event.
    if (started || !event.isTrusted || !Object.values(fields).includes(event.target as HTMLInputElement)) return;
    started = true;
    emitFormEvent('start');
  };
  form.addEventListener('input', markStarted);
  form.addEventListener('change', markStarted);

  const readValues = (): ContactValues => ({
    name: fields.name.value, phone: fields.phone.value, email: fields.email.value,
    message: fields.message.value, honey: honey.value,
  });

  const showValidation = () => {
    const errors = validateContact(readValues());
    const signature = JSON.stringify(errors);
    if (signature === previousErrors) return errors;
    previousErrors = signature;
    errorList.replaceChildren();
    for (const key of Object.keys(fields) as ContactField[]) {
      const message = errors[key];
      const input = fields[key];
      const error = form.querySelector<HTMLElement>(`#contact-${key}-error`)!;
      const invalid = message ? 'true' : 'false';
      if (input.getAttribute('aria-invalid') !== invalid) input.setAttribute('aria-invalid', invalid);
      if (error.textContent !== (message || '')) error.textContent = message || '';
      if (error.hidden !== !message) error.hidden = !message;
      if (message) {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${input.id}`;
        link.textContent = message;
        link.addEventListener('click', (event) => { event.preventDefault(); input.focus(); });
        li.append(link);
        errorList.append(li);
      }
    }
    summary.hidden = !Object.keys(errors).length;
    return errors;
  };

  for (const input of Object.values(fields)) {
    input.addEventListener('input', () => {
      if (attempted) showValidation();
      failure.hidden = true;
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting || submitted) return;
    attempted = true;
    failure.hidden = true;
    if (Object.keys(showValidation()).length) { summary.focus(); return; }
    // A filled trap must never produce a success message or a network request.
    if (honey.value.trim()) { failure.hidden = false; failure.focus(); return; }

    const values = readValues();
    submitting = true;
    form.dataset.state = 'sending';
    fieldset.disabled = true;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    buttonLabel.textContent = 'Enviando…';
    status.textContent = 'Enviando tu consulta. Espera un momento.';
    try {
      await submitContact(form.dataset.endpoint!, values);
      submitted = true;
      form.dataset.state = 'success';
      form.reset();
      fieldset.hidden = true;
      button.hidden = true;
      success.hidden = false;
      // submitContact only resolves after an explicit, positive FormSubmit response.
      emitFormEvent('success');
    } catch {
      form.dataset.state = 'error';
      failure.hidden = false;
      emitFormEvent('error');
    } finally {
      submitting = false;
      fieldset.disabled = false;
      button.disabled = false;
      form.removeAttribute('aria-busy');
      buttonLabel.textContent = 'Enviar consulta';
      status.textContent = '';
    }
    if (submitted) success.focus();
    else failure.focus();
  });

  again.addEventListener('click', () => {
    submitted = false;
    attempted = false;
    started = false;
    form.dataset.state = 'idle';
    success.hidden = true;
    fieldset.hidden = false;
    button.hidden = false;
    fields.name.focus();
  });

  // Enable only when the phone-or-email validation and confirmed-response path exist.
  fieldset.disabled = false;
  button.disabled = false;
  form.querySelector<HTMLElement>('#contact-unavailable')!.hidden = true;
  form.dataset.contactEnhanced = 'true';
}
