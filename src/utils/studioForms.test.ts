import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasFormErrors,
  validateNewsletterForm,
  validateRoleApplication,
} from './studioForms';

test('validateNewsletterForm rejects invalid emails and accepts valid player signups', () => {
  const bad = validateNewsletterForm({ email: 'not-an-email', platforms: ['PC / Steam'] });
  assert.equal(hasFormErrors(bad), true);
  assert.ok(bad.email);

  const ok = validateNewsletterForm({
    email: 'player@swarg.studio',
    platforms: ['PC / Steam', 'PlayStation 5'],
  });
  assert.equal(hasFormErrors(ok), false);
});

test('validateRoleApplication validates candidate fields and optional portfolio URL', () => {
  const bad = validateRoleApplication({
    name: 'A',
    email: 'bad',
    portfolioUrl: 'not-a-url',
    note: 'Hi',
  });
  assert.equal(hasFormErrors(bad), true);
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.portfolioUrl);
  assert.ok(bad.note);

  const ok = validateRoleApplication({
    name: 'Ananya Rao',
    email: 'ananya@portfolio.in',
    portfolioUrl: 'https://artstation.com/ananyarao',
    note: '5 years building stylized Unreal Engine 5 temple environments and modular sandstone kits.',
  });
  assert.equal(hasFormErrors(ok), false);
});
