// GET /api/products
// Used by local-server.js, and picked up as a serverless function by Vercel.

const { buildCatalog } = require('../lib/catalog');

module.exports = (req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(buildCatalog()));
};
