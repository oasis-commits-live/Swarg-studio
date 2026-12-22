import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShareableUrl,
  getRouteHash,
  getRouteTitle,
  parseStudioRoute,
  parseStudioTarget,
} from './studioRouter';
import { SITE_DIRECTORY, filterDirectoryEntries } from '../data/siteDirectory';

test('parseStudioRoute resolves root and studio anchors to home', () => {
  assert.equal(parseStudioRoute('/', ''), 'home');
  assert.equal(parseStudioRoute('/', '#/'), 'home');
  assert.equal(parseStudioRoute('/', '#handle-with-care'), 'home');
  assert.equal(parseStudioRoute('/', '#/home/products'), 'home');
});

test('parseStudioRoute resolves hash and path Satyuga routes to satyuga', () => {
  assert.equal(parseStudioRoute('/', '#/satyuga'), 'satyuga');
  assert.equal(parseStudioRoute('/', '#/satyuga/realms'), 'satyuga');
  assert.equal(parseStudioRoute('/', '#satyuga-page'), 'satyuga');
  assert.equal(parseStudioRoute('/satyuga', ''), 'satyuga');
  assert.equal(parseStudioRoute('/satyuga/', ''), 'satyuga');
});

test('parseStudioRoute resolves CMS routes to cms', () => {
  assert.equal(parseStudioRoute('/', '#/cms'), 'cms');
  assert.equal(parseStudioRoute('/', '#/links'), 'cms');
  assert.equal(parseStudioRoute('/cms', ''), 'cms');
});

test('parseStudioTarget extracts section IDs for deep links', () => {
  assert.deepEqual(parseStudioTarget('/', '#/home/handle-with-care'), {
    route: 'home',
    sectionId: 'handle-with-care',
  });
  assert.deepEqual(parseStudioTarget('/', '#/satyuga/realms'), {
    route: 'satyuga',
    sectionId: 'realms',
  });
  assert.deepEqual(parseStudioTarget('/', '#hwc-gallery'), {
    route: 'home',
    sectionId: 'hwc-gallery',
  });
  assert.deepEqual(parseStudioTarget('/', '#realms'), {
    route: 'satyuga',
    sectionId: 'realms',
  });
  assert.deepEqual(parseStudioTarget('/', '#/cms'), {
    route: 'cms',
    sectionId: null,
  });
});

test('getRouteHash and buildShareableUrl create canonical links', () => {
  assert.equal(getRouteHash('home'), '#/');
  assert.equal(getRouteHash('home', 'top'), '#/');
  assert.equal(getRouteHash('home', 'contact'), '#/home/contact');
  assert.equal(getRouteHash('satyuga'), '#/satyuga');
  assert.equal(getRouteHash('satyuga', 'gateway'), '#/satyuga');
  assert.equal(getRouteHash('satyuga', 'careers'), '#/satyuga/careers');
  assert.equal(getRouteHash('cms'), '#/cms');

  assert.equal(
    buildShareableUrl('https://swarg.example/', 'home', 'handle-with-care'),
    'https://swarg.example/#/home/handle-with-care',
  );
  assert.equal(
    buildShareableUrl('https://swarg.example/#/old', 'satyuga', 'waitlist'),
    'https://swarg.example/#/satyuga/waitlist',
  );
  assert.equal(
    buildShareableUrl('https://swarg.example', 'cms'),
    'https://swarg.example/#/cms',
  );

  assert.match(getRouteTitle('home'), /Swarg Studios/i);
  assert.match(getRouteTitle('satyuga'), /Satyuga/i);
  assert.match(getRouteTitle('cms'), /Links|CMS/i);
});

test('SITE_DIRECTORY contains unique IDs and filters accurately', () => {
  const ids = SITE_DIRECTORY.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  const satyugaOnly = filterDirectoryEntries(SITE_DIRECTORY, 'satyuga', '');
  assert.ok(satyugaOnly.length >= 10);
  assert.ok(satyugaOnly.every((e) => e.site === 'satyuga'));
  const searchRealms = filterDirectoryEntries(SITE_DIRECTORY, 'all', 'realms');
  assert.equal(searchRealms.length, 1);
  assert.equal(searchRealms[0].sectionId, 'realms');
});
