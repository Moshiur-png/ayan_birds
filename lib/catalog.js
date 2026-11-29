// Turns data/products.json into what the page shows:
// Bangla prices and ready-written WhatsApp order links.

const data = require('../data/products.json');

const PAIR_TYPES = {
    running: { label: 'রানিং পেয়ার', message: 'Running Pair' },
    baby: { label: 'টেম বাচ্চা (জোড়া)', message: 'Tame Baby Pair' },
    pair: { label: 'পেয়ার', message: 'Pair' }
};

function orderUrl(text) {
    return `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(text)}`;
}

function buildCatalog() {
    const birds = data.birds.map((bird) => {
        const type = PAIR_TYPES[bird.pair];
        return {
            category: bird.category,
            bn: bird.bn,
            en: bird.en,
            kind: type.label,
            price: bird.price.toLocaleString('en-US').replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]),
            image: bird.image,
            orderUrl: orderUrl(
                `Hello Noyon Bird House! I want to order: ${bird.en} - ${type.message} (Tk ${bird.price.toLocaleString('en-US')}). Is it available?`
            )
        };
    });

    const foods = data.foods.map((food) => ({
        bn: food.bn,
        line: food.line,
        image: food.image,
        orderUrl: orderUrl(
            `Hello Noyon Bird House! I want to order: ${food.en}. Please tell me the price and delivery details.`
        )
    }));

    return { birds, foods };
}

module.exports = { buildCatalog };
