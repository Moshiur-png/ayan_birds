// Step 1: Select elements

const birdList = document.querySelector('#bird-list');
const tabs = document.querySelectorAll('.tab');
const menuButton = document.querySelector('#menu-button');
const mainNav = document.querySelector('#main-nav');
const floatButton = document.querySelector('.float-whatsapp');
const heroActions = document.querySelector('.hero-actions');


// Step 2: Category tabs

function showCategory(category) {
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.category === category));
    birdList.querySelectorAll('.bird-card').forEach((card) => {
        card.hidden = category !== 'all' && card.dataset.category !== category;
    });
}

tabs.forEach((tab) => tab.addEventListener('click', () => showCategory(tab.dataset.category)));


// Step 3: Phone menu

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


// Step 4: Hide the floating button while the hero buttons are on screen,
// so it does not cover them

new IntersectionObserver(([entry]) => {
    floatButton.classList.toggle('away', entry.isIntersecting);
}).observe(heroActions);
