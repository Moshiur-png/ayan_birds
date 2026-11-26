// GitHub Pages serves public/ as plain files under /<repo-name>/, with no server.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { buildCatalog } = require('../lib/catalog');

const read = (file) => fs.readFileSync(path.join(__dirname, '../public', file), 'utf8');

test('public/api/products.json is up to date (run: npm run build)', () => {
    assert.deepStrictEqual(JSON.parse(read('api/products.json')), buildCatalog());
});

test('pages use relative links, so they work under a sub-folder', () => {
    for (const file of ['index.html', 'credits.html', 'script.js']) {
        assert.doesNotMatch(read(file), /(href|src)="\/|fetch\('\//, file);
    }
});
