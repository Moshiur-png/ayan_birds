const test = require('node:test');
const assert = require('node:assert');
const { buildCatalog } = require('../lib/catalog');

const catalog = buildCatalog();
const bird = (en) => catalog.birds.find((b) => b.en === en);
const message = (url) => new URL(url).searchParams.get('text');

test('lists all 14 birds and 7 foods from the design', () => {
    assert.strictEqual(catalog.birds.length, 14);
    assert.strictEqual(catalog.foods.length, 7);
});

test('shows prices in Bangla digits', () => {
    assert.strictEqual(bird('Forpus Fallow').price, '১২,০০০');
    assert.strictEqual(bird('Budgerigar (Budgies)').price, '৭০০');
});

test('writes the WhatsApp order message for each pair type', () => {
    assert.strictEqual(
        message(bird('Lutino Cockatiel').orderUrl),
        'Hello Noyon Bird House! I want to order: Lutino Cockatiel - Running Pair (Tk 5,000). Is it available?'
    );
    assert.match(message(bird('Pied Cockatiel Baby').orderUrl), /Tame Baby Pair \(Tk 1,200\)/);
    assert.match(message(bird('Forpus Fallow').orderUrl), /Forpus Fallow - Pair \(Tk 12,000\)/);
});

test('every referenced image file exists', () => {
    const fs = require('node:fs');
    const path = require('node:path');
    for (const item of [...catalog.birds, ...catalog.foods]) {
        if (item.image) {
            assert.ok(fs.existsSync(path.join(__dirname, '../public', item.image)), item.image);
        }
    }
});
