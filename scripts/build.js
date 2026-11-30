// Writes the product list into public/: as a plain JSON file, and into index.html.

const fs = require('node:fs');
const path = require('node:path');
const { buildCatalog } = require('../lib/catalog');
const { renderPage } = require('../lib/render');

const out = path.join(__dirname, '../public/api/products.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(buildCatalog(), null, 2) + '\n');
console.log('Wrote public/api/products.json');

const page = path.join(__dirname, '../public/index.html');
fs.writeFileSync(page, renderPage(fs.readFileSync(page, 'utf8')));
console.log('Wrote public/index.html');
