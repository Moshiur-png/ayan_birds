// Builds the parts of index.html that come from data/products.json.
// They are written into the page itself so search engines can read them.

const data = require('../data/products.json');
const { buildCatalog } = require('./catalog');

const SITE = 'https://noyon-birds.vercel.app/';
const BIRD_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/></svg>';

const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const photo = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;

function birdCard(bird) {
    // "sample photo": these are not pictures of the actual birds on sale
    const media = bird.image
        ? photo(bird.image, `${bird.bn} (${bird.en})`) + '<span class="sample">নমুনা ছবি</span>'
        : BIRD_ICON + '<span class="coming">ছবি আসবে</span>';

    return `<article class="card bird-card" data-category="${esc(bird.category)}"><div class="bird-media">${media}<span class="badge">${esc(bird.kind)}</span></div>`
        + `<div class="card-body"><h3>${esc(bird.bn)}</h3><span class="english">${esc(bird.en)}</span><span class="price">৳${esc(bird.price)}</span>`
        + `<a class="btn btn-whatsapp" href="${esc(bird.orderUrl)}">Order on WhatsApp</a></div></article>`;
}

function foodCard(food) {
    return `<article class="card food-card">${photo(food.image, food.bn)}<div class="card-body"><h3>${esc(food.bn)}</h3>`
        + `<span class="line">${esc(food.line)}</span><a class="btn btn-whatsapp-outline" href="${esc(food.orderUrl)}">WhatsApp-এ নক দিন</a></div></article>`;
}

// Facts for Google about the shop (schema.org). Only what the page itself says.
function schema() {
    const shop = {
        '@type': 'PetStore',
        '@id': SITE + '#shop',
        name: 'Noyon Bird House',
        alternateName: ['নয়ন বার্ড হাউস', 'Noyon Birds'],
        url: SITE,
        logo: SITE + 'images/logo.webp',
        image: SITE + 'images/share.jpg',
        telephone: '+' + data.whatsapp,
        currenciesAccepted: 'BDT',
        founder: { '@type': 'Person', name: 'মোঃ নয়ন ইসলাম' },
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Station Road, near Chapainawabganj Railway Station',
            addressLocality: 'Chapainawabganj Sadar',
            addressRegion: 'Rajshahi Division',
            addressCountry: 'BD'
        },
        sameAs: ['https://www.facebook.com/share/1FVz642PN6/'],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'আমাদের পাখি',
            itemListElement: data.birds.map((bird) => ({
                '@type': 'Offer',
                name: `${bird.bn} (${bird.en})`,
                price: bird.price,
                priceCurrency: 'BDT'
            }))
        }
    };
    const site = { '@type': 'WebSite', '@id': SITE + '#website', url: SITE, name: 'Noyon Bird House', alternateName: 'Noyon Birds', inLanguage: 'bn', publisher: { '@id': shop['@id'] } };
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [site, shop] }, null, 2).replace(/</g, '\\u003c');
    return `<script type="application/ld+json">\n${json}\n</script>`;
}

// Replaces everything between <!-- build:name --> and <!-- /build:name -->
function fill(html, name, content) {
    const start = `<!-- build:${name} -->`;
    const end = `<!-- /build:${name} -->`;
    const from = html.indexOf(start);
    const to = html.indexOf(end);
    if (from < 0 || to < from) throw new Error(`index.html has no ${start} section`);
    return html.slice(0, from + start.length) + '\n' + content + '\n' + html.slice(to);
}

function renderPage(html) {
    const { birds, foods } = buildCatalog();
    html = fill(html, 'schema', schema());
    html = fill(html, 'birds', birds.map(birdCard).join('\n'));
    return fill(html, 'foods', foods.map(foodCard).join('\n'));
}

module.exports = { renderPage, SITE };
