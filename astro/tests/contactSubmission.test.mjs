import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Exercise the shipped TypeScript without installing a test runner or contacting FormSubmit.
const source = readFileSync(new URL('../src/utils/contactSubmission.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const { validateContact, contactPayload, isSubmissionAccepted, submitContact } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const valid = { name: 'Prueba local', phone: '+34 600 000 000', email: '', message: 'Consulta ficticia de prueba; no enviar.', honey: '' };

test('allows phone only, email only, or both; requires a reply channel', () => {
  assert.deepEqual(validateContact(valid), {});
  assert.deepEqual(validateContact({ ...valid, phone: '', email: 'prueba@example.com' }), {});
  assert.deepEqual(validateContact({ ...valid, email: 'prueba@example.com' }), {});
  assert.ok(validateContact({ ...valid, phone: ' ', email: ' ' }).phone);
});

test('rejects empty/whitespace name and message and malformed optional fields', () => {
  assert.ok(validateContact({ ...valid, name: ' ' }).name);
  assert.ok(validateContact({ ...valid, message: '\n ' }).message);
  assert.ok(validateContact({ ...valid, name: 'x'.repeat(101) }).name);
  assert.ok(validateContact({ ...valid, phone: 'abcdefgh' }).phone);
  assert.ok(validateContact({ ...valid, phone: '123' }).phone);
  assert.ok(validateContact({ ...valid, email: 'not-an-email' }).email);
  assert.ok(validateContact({ ...valid, email: 'persona@ejemplo..com' }).email);
  assert.ok(validateContact({ ...valid, email: 'persona@.ejemplo.com' }).email);
  assert.ok(validateContact({ ...valid, email: 'persona@-ejemplo.com' }).email);
  assert.ok(validateContact({ ...valid, email: 'persona<>@ejemplo.com' }).email);
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(5001) }).message);
});

test('phone-only payload omits email, trims content and includes honeypot and no-CAPTCHA setting', () => {
  const data = contactPayload({ ...valid, name: ' Prueba local ', message: ' Consulta ' });
  assert.equal(data.name, 'Prueba local');
  assert.equal(data.message, 'Consulta');
  assert.equal('email' in data, false);
  assert.equal(data.phone, valid.phone);
  assert.equal(data._honey, '');
  assert.equal(data._captcha, 'false');
  assert.equal('_next' in data, false);
  assert.equal('privacy' in data, false);
  assert.equal('consent' in data, false);
});

test('the contact request needs no privacy checkbox or consent field and cannot forward obsolete consent data', () => {
  assert.equal('privacy' in valid, false);
  assert.deepEqual(validateContact(valid), {});
  assert.deepEqual(validateContact({ ...valid, privacy: false }), {});
  assert.deepEqual(contactPayload({ ...valid, privacy: true, consent: 'obsolete' }), contactPayload(valid));
  const markup = readFileSync(new URL('../src/components/ContactForm.astro', import.meta.url), 'utf8');
  assert.doesNotMatch(markup, /type="checkbox"|name="privacy"|contact-privacy|acepto el tratamiento/);
  assert.match(markup, /href="\/legal\/politica_privacidad#proveedores"/);
  assert.match(markup, /medidas precontractuales/);
  assert.match(markup, /data-clarity-mask="true"/);
});

test('success requires positive provider JSON, never just a truthy value', () => {
  for (const success of [true, 'true']) assert.equal(isSubmissionAccepted({ success, message: 'The form was submitted successfully.' }), true);
  for (const result of [null, {}, '<html>OK</html>', { success: 'false' }, { success: 1 }, { success: true },
    { success: true, message: 'Please activate your email' }, { success: true, message: 'Check your email to confirm' },
    { success: true, message: 'Pending verification' }, { success: true, message: 'The form was submitted successfully.', error: 'rejected' }]) {
    assert.equal(isSubmissionAccepted(result), false);
  }
});

test('invalid values and a filled honeypot never issue a request or simulate success', async () => {
  let calls = 0;
  const fakeFetch = async () => { calls++; throw new Error('Should not reach network'); };
  await assert.rejects(submitContact('/test-only', { ...valid, honey: 'spam' }, fakeFetch));
  await assert.rejects(submitContact('/test-only', { ...valid, phone: '', email: '' }, fakeFetch));
  assert.equal(calls, 0);
});

test('successful POST works without acceptance and sends no consent, cookies or redirects', async () => {
  await submitContact('/test-only', valid, async (url, options) => {
    assert.equal(url, '/test-only');
    assert.equal(options.method, 'POST');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    const payload = JSON.parse(options.body);
    assert.equal(payload.phone, valid.phone);
    assert.equal('privacy' in payload, false);
    assert.equal('consent' in payload, false);
    assert.equal(Object.values(payload).some(value => /acepto|consentimiento/i.test(value)), false);
    return new Response(JSON.stringify({ success: 'true', message: 'The form was submitted successfully.' }));
  });
});

test('HTTP failure, rejected JSON, activation and non-JSON bodies never become success', async () => {
  for (const response of [new Response('{}', { status: 500 }), new Response('{"success":"false"}'),
    new Response('{"success":"true","message":"Please activate your form"}'), new Response('<html>Redirect</html>')]) {
    await assert.rejects(submitContact('/test-only', valid, async () => response));
  }
});

test('network failures and timeout reject without automatic resend', async () => {
  let calls = 0;
  await assert.rejects(submitContact('/test-only', valid, async () => { calls++; throw new Error('Offline'); }));
  assert.equal(calls, 1);
  await assert.rejects(submitContact('/test-only', valid, async (_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new Error('Aborted')), { once: true });
  }), 5));
});
