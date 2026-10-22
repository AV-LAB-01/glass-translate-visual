const assert = require('assert');
const test = require('node:test');
const TU = require('../translate-utils.js');

test('M2 CSV surface exported', () => {
  assert.ok(Array.isArray(TU.CSV_HEADERS) && TU.CSV_HEADERS.length === 5);
  assert.strictEqual(typeof TU.exportTranslations, 'function');
  assert.strictEqual(typeof TU.clipPayload, 'function');
});

test('exportTranslations returns header-only for empty', () => {
  assert.strictEqual(TU.exportTranslations([]), TU.CSV_HEADERS.join(',') + '\n');
});

test('exportTranslations quotes fields with commas + uses dateFmt', () => {
  var rows = [{ from: 'en', to: 'es', original: 'Hello, world', translated: 'Hola mundo', ts: 123 }];
  var csv = TU.exportTranslations(rows, { dateFmt: function () { return '2026-10-07'; } });
  var lines = csv.split('\n');
  assert.strictEqual(lines[0], 'Date,Source,Target,Original,Translated');
  assert.strictEqual(lines[1], '2026-10-07,en,es,"Hello, world",Hola mundo');
  assert.strictEqual(lines.length, 3);
});

test('exportTranslations escapes double quotes', () => {
  var csv = TU.exportTranslations([{ original: 'say "hi"' }], { dateFmt: function () { return 'd'; } });
  assert.ok(csv.indexOf('"say ""hi"""') >= 0);
});

test('clipPayload wraps text + defaults', () => {
  assert.deepStrictEqual(TU.clipPayload('x', 't.csv'), { text: 'x', filename: 't.csv', type: 'text/csv' });
  assert.strictEqual(TU.clipPayload(null).type, 'text/csv');
});

test('CSV quotes multiline OCR and custom separators, tolerates invalid dates', () => {
  const csv = TU.exportTranslations([{original:'one\ntwo;three',ts:'bad'}], {sep:';'});
  assert.ok(csv.includes('"one\ntwo;three"'));
  assert.ok(csv.startsWith('Date;Source;Target;Original;Translated\n'));
});
