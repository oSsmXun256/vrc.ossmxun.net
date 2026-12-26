'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
test('published gallery manifest points to local images used by the grid and lightbox', () => {
  const photos = JSON.parse(fs.readFileSync(path.join(root, 'memories/list.json'), 'utf8'));
  assert.ok(Array.isArray(photos), 'the gallery loader expects an array');
  for (const [i, photo] of photos.entries()) {
    assert.ok(Number.isInteger(photo.y), `photo ${i}: numeric year for the filter`);
    assert.ok(Number.isInteger(photo.m) && photo.m >= 1 && photo.m <= 12, `photo ${i}: month 1–12`);
    for (const name of new Set([photo.src, photo.thumb || photo.src])) {
      assert.equal(typeof name, 'string', `photo ${i}: image path`);
      assert.ok(name.length && fs.statSync(path.join(root, name), { throwIfNoEntry: false })?.isFile(),
        `photo ${i}: image not found: ${name}`);
    }
  }
});
