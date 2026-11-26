// Step 1: Select elements

const birdList = document.querySelector('#bird-list');
const foodList = document.querySelector('#food-list');
const foodMore = document.querySelector('#food-more');
const loadError = document.querySelector('#load-error');
const tabs = document.querySelectorAll('.tab');
const menuButton = document.querySelector('#menu-button');
const mainNav = document.querySelector('#main-nav');
const floatButton = document.querySelector('.float-whatsapp');
const heroActions = document.querySelector('.hero-actions');


// Step 2: Small helper to create an element

function el(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}


// Step 3: Build the cards

const BIRD_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/></svg>';

function photo(src, alt) {
    const img = el('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    return img;
}

function birdCard(bird) {
    const card = el('article', 'card bird-card');
    card.dataset.category = bird.category;

    const media = el('div', 'bird-media');
    if (bird.image) {
        // "sample photo": these are not pictures of the actual birds on sale
        media.append(photo(bird.image, bird.bn), el('span', 'sample', 'নমুনা ছবি'));
    } else {
        media.innerHTML = BIRD_ICON;
        media.append(el('span', 'coming', 'ছবি আসবে'));
    }
    media.append(el('span', 'badge', bird.kind));

    const body = el('div', 'card-body');
    const order = el('a', 'btn btn-whatsapp', 'Order on WhatsApp');
    order.href = bird.orderUrl;
    body.append(
        el('h3', '', bird.bn),
        el('span', 'english', bird.en),
        el('span', 'price', '৳' + bird.price),
        order
    );

    card.append(media, body);
    return card;
}

function foodCard(food) {
    const card = el('article', 'card food-card');

    const body = el('div', 'card-body');
    const order = el('a', 'btn btn-whatsapp-outline', 'WhatsApp-এ নক দিন');
    order.href = food.orderUrl;
    body.append(el('h3', '', food.bn), el('span', 'line', food.line), order);

    card.append(photo(food.image, food.bn), body);
    return card;
}


// Step 4: Load the products
// (local-server.js builds this file on request; on GitHub Pages it is a real file)

async function loadProducts() {
    try {
        const response = await fetch('api/products.json');
        if (!response.ok) throw new Error('HTTP ' + response.status);

        const { birds, foods } = await response.json();
        birdList.append(...birds.map(birdCard));
        foods.forEach((food) => foodList.insertBefore(foodCard(food), foodMore));

        // a tab may have been pressed while the list was loading
        showCategory(document.querySelector('.tab[aria-pressed="true"]').dataset.category);
    } catch (error) {
        console.error('Could not load products:', error);
        loadError.hidden = false;
    }
}


// Step 5: Category tabs

function showCategory(category) {
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.category === category));
    birdList.querySelectorAll('.bird-card').forEach((card) => {
        card.hidden = category !== 'all' && card.dataset.category !== category;
    });
}

tabs.forEach((tab) => tab.addEventListener('click', () => showCategory(tab.dataset.category)));


// Step 6: Phone menu

function setMenu(open) {
    mainNav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন');
}

menuButton.addEventListener('click', () => setMenu(!mainNav.classList.contains('open')));

mainNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});


// Step 7: Hide the floating button while the hero buttons are on screen,
// so it does not cover them

new IntersectionObserver(([entry]) => {
    floatButton.classList.toggle('away', entry.isIntersecting);
}).observe(heroActions);


loadProducts();
