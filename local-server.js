// Small web server with no dependencies: serves public/ and /api/products.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const products = require('./api/products');

const PUBLIC = path.join(__dirname, 'public');
const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8'
};

function send(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        return send(res, 405, 'Method not allowed');
    }

    let pathname;
    try {
        pathname = decodeURIComponent(req.url.split('?')[0]);
    } catch {
        return send(res, 400, 'Bad request');
    }

    if (pathname === '/api/products' || pathname === '/api/products.json') {
        return products(req, res);
    }

    const file = path.join(PUBLIC, pathname === '/' ? 'index.html' : pathname);

    // never serve anything outside public/
    if (!file.startsWith(PUBLIC + path.sep)) {
        return send(res, 404, 'Not found');
    }

    fs.readFile(file, (error, content) => {
        if (error) {
            return send(res, 404, 'Not found');
        }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
        res.end(content);
    });
});

if (require.main === module) {
    const port = process.env.PORT || 3000;
    server.listen(port, () => console.log(`Noyon Bird House: http://localhost:${port}`));
}

module.exports = server;
