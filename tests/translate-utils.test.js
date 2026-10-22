// Glass Translate Visual — pure-logic tests (node --test).
// Run from the app dir: node --test tests/translate-utils.test.js
const assert = require('assert');
const test = require('node:test');
const TU = require('../translate-utils.js');

test('module exports surface', () => {
  assert.ok(TU);
  ['freeScansLeft', 'truncate', 'paywallActive'].forEach(function (k) {
    assert.strictEqual(typeof TU[k], 'function', 'missing ' + k);
  });
});

test('freeScansLeft mirrors Math.max(0, FREE_LIMIT - transCount)', () => {
  assert.strictEqual(TU.freeScansLeft(0, 5), 5);
  assert.strictEqual(TU.freeScansLeft(3, 5), 2);
  assert.strictEqual(TU.freeScansLeft(5, 5), 0);
  assert.strictEqual(TU.freeScansLeft(7, 5), 0);      // clamped
  assert.strictEqual(TU.freeScansLeft(3), 2);         // default FREE_LIMIT=5
  assert.strictEqual(TU.freeScansLeft('3', 5), 2);     // string input
});

test('truncate ellipsizes long text within budget', () => {
  assert.strictEqual(TU.truncate('abc', 5), 'abc');
  assert.strictEqual(TU.truncate('abcdef', 5), 'abcd\u2026');
  assert.strictEqual(TU.truncate('hello world', 8), 'hello w\u2026');
  assert.strictEqual(TU.truncate('', 5), '');
  assert.strictEqual(TU.truncate(null, 5), '');
  assert.strictEqual(TU.truncate('abc', 0), '');
});

test('paywallActive gates free-scan exhaustion', () => {
  assert.strictEqual(TU.paywallActive(3, 5, false), false);  // free left
  assert.strictEqual(TU.paywallActive(5, 5, false), true);   // exhausted
  assert.strictEqual(TU.paywallActive(6, 5, false), true);
  assert.strictEqual(TU.paywallActive(5, 5, true), false);   // subscribed always ok
  assert.strictEqual(TU.paywallActive(99, 5, true), false);
});
