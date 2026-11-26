// Writes the product list as a plain file for hosts without a server (GitHub Pages).

const fs = require('node:fs');
const path = require('node:path');
const { buildCatalog } = require('../lib/catalog');

const out = path.join(__dirname, '../public/api/products.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(buildCatalog(), null, 2) + '\n');
console.log('Wrote public/api/products.json');
