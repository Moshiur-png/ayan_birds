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

test('public/index.html is up to date (run: npm run build)', () => {
    const { renderPage } = require('../lib/render');
    assert.strictEqual(renderPage(read('index.html')), read('index.html'));
});

test('search engines can read every product without JavaScript', () => {
    const html = read('index.html');
    const { birds, foods } = buildCatalog();
    for (const bird of birds) assert.ok(html.includes(`<h3>${bird.bn}</h3>`) && html.includes('৳' + bird.price), bird.en);
    for (const food of foods) assert.ok(html.includes(`<h3>${food.bn}</h3>`), food.bn);

    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const shop = schema['@graph'].find((item) => item['@type'] === 'PetStore');
    assert.strictEqual(shop.hasOfferCatalog.itemListElement.length, birds.length);
});

test('canonical, robots.txt and sitemap.xml agree on the address', () => {
    const { SITE } = require('../lib/render');
    assert.ok(read('index.html').includes(`<link rel="canonical" href="${SITE}">`));
    assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}sitemap.xml`));
    assert.ok(read('sitemap.xml').includes(`<loc>${SITE}</loc>`));
});
