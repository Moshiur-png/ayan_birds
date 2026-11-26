const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const server = require('../local-server');

let base;

test.before(async () => {
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('GET / serves the home page', async () => {
    const res = await fetch(base + '/');
    assert.strictEqual(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
});

test('GET /api/products returns the catalog', async () => {
    const res = await fetch(base + '/api/products');
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.birds.length, 14);
});

test('files outside public/ are not served', async () => {
    // http.get keeps the path as written; fetch would normalise ".." away
    const status = await new Promise((resolve) => {
        http.get(base + '/..%2fpackage.json', (res) => {
            res.resume();
            resolve(res.statusCode);
        });
    });
    assert.strictEqual(status, 404);
});

test('a bad URL gets an error, not a crash', async () => {
    const res = await fetch(base + '/%');
    assert.strictEqual(res.status, 400);
});

test('only GET and HEAD are allowed', async () => {
    const res = await fetch(base + '/', { method: 'POST' });
    assert.strictEqual(res.status, 405);
});
