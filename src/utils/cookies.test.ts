import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_VERSION,
  COOKIE_NAMES,
  createCookieConsent,
  hasConsentFor,
  parseCookieConsent,
  parseCookieString,
  serializeCookie,
} from './cookies';

test('parseCookieString parses encoded cookies and ignores malformed segments', () => {
  const parsed = parseCookieString(
    'swarg_hwc_autoplay=paused; invalid; swarg_cms_filter=satyuga; note=hello%20world',
  );
  assert.deepEqual(parsed, {
    swarg_hwc_autoplay: 'paused',
    swarg_cms_filter: 'satyuga',
    note: 'hello world',
  });
});

test('serializeCookie emits SameSite=Lax, Path=/, Max-Age, and optional Secure', () => {
  const httpCookie = serializeCookie('swarg_cms_filter', 'home', {
    maxAgeSeconds: 3600,
    secure: false,
  });
  assert.equal(httpCookie, 'swarg_cms_filter=home; Path=/; Max-Age=3600; SameSite=Lax');

  const httpsCookie = serializeCookie('swarg_cookie_consent', '{"a":1}', {
    maxAgeSeconds: 86400,
    secure: true,
  });
  assert.match(httpsCookie, /^swarg_cookie_consent=%7B%22a%22%3A1%7D;/);
  assert.match(httpsCookie, /; Secure$/);
});

test('parseCookieConsent validates version and booleans safely', () => {
  const valid = createCookieConsent(true, false, '2026-12-24T00:00:00.000Z');
  const roundTripped = parseCookieConsent(JSON.stringify(valid));
  assert.deepEqual(roundTripped, {
    version: CONSENT_VERSION,
    necessary: true,
    preferences: true,
    analytics: false,
    updatedAt: '2026-12-24T00:00:00.000Z',
  });

  assert.equal(parseCookieConsent(undefined), null);
  assert.equal(parseCookieConsent('not-json'), null);
  assert.equal(
    parseCookieConsent(JSON.stringify({ version: 999, preferences: true, analytics: true })),
    null,
  );
  assert.equal(
    parseCookieConsent(JSON.stringify({ version: CONSENT_VERSION, preferences: 'yes', analytics: false })),
    null,
  );
});

test('hasConsentFor always permits necessary and gates optional categories', () => {
  assert.equal(hasConsentFor(null, 'necessary'), true);
  assert.equal(hasConsentFor(null, 'preferences'), false);
  assert.equal(hasConsentFor(null, 'analytics'), false);

  const prefsOnly = createCookieConsent(true, false);
  assert.equal(hasConsentFor(prefsOnly, 'necessary'), true);
  assert.equal(hasConsentFor(prefsOnly, 'preferences'), true);
  assert.equal(hasConsentFor(prefsOnly, 'analytics'), false);

  const all = createCookieConsent(true, true);
  assert.equal(hasConsentFor(all, 'analytics'), true);
});

test('COOKIE_NAMES uses stable swarg_ prefix', () => {
  for (const name of Object.values(COOKIE_NAMES)) {
    assert.match(name, /^swarg_/);
  }
});
