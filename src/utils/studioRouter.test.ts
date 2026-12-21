import test from 'node:test';
import assert from 'node:assert/strict';
import { getRouteHash, getRouteTitle, parseStudioRoute } from './studioRouter';

test('parseStudioRoute resolves root and studio anchors to home', () => {
  assert.equal(parseStudioRoute('/', ''), 'home');
  assert.equal(parseStudioRoute('/', '#/'), 'home');
  assert.equal(parseStudioRoute('/', '#handle-with-care'), 'home');
  assert.equal(parseStudioRoute('/', '#studio'), 'home');
});

test('parseStudioRoute resolves hash and path Satyuga routes to satyuga', () => {
  assert.equal(parseStudioRoute('/', '#/satyuga'), 'satyuga');
  assert.equal(parseStudioRoute('/', '#/satyuga/realms'), 'satyuga');
  assert.equal(parseStudioRoute('/', '#satyuga-page'), 'satyuga');
  assert.equal(parseStudioRoute('/satyuga', ''), 'satyuga');
  assert.equal(parseStudioRoute('/satyuga/', ''), 'satyuga');
});

test('getRouteHash and getRouteTitle return stable route metadata', () => {
  assert.equal(getRouteHash('home'), '#/');
  assert.equal(getRouteHash('satyuga'), '#/satyuga');
  assert.match(getRouteTitle('home'), /Swarg Studios/i);
  assert.match(getRouteTitle('satyuga'), /Satyuga/i);
});
