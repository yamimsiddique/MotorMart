// MotorMart production interactions: catalogue filtering, enquiry basket, modals and mobile navigation.
import { products } from './data/products.js';

const state = {
  basket: [],
  activeProductName: 'General parts enquiry',
};

const selectors = {
  menuToggle: document.querySelector('#menuToggle'),
  primaryMenu: document.querySelector('#primaryMenu'),
  productGrid: document.querySelector('#productGrid'),
  emptyState: document.querySelector('#emptyState'),
  catalogueStatus: document.querySelector('#catalogueStatus'),
  searchInput: document.querySelector('#searchInput'),
  brandFilter: document.querySelector('#brandFilter'),
  conditionFilter: document.querySelector('#conditionFilter'),
  rangeFilter: document.querySelector('#rangeFilter'),
  basketButton: document.querySelector('#basketButton'),
  basketCount: document.querySelector('#basketCount'),
  basketTotal: document.querySelector('#basketTotal'),
  basketModal: document.querySelector('#basketModal'),
  basketList: document.querySelector('#basketList'),
  basketModalTotal: document.querySelector('#basketModalTotal'),
  basketEnquiryButton: document.querySelector('#basketEnquiryButton'),
  enquiryModal: document.querySelector('#enquiryModal'),
  modalProduct: document.querySelector('#modalProduct'),
  requestForm: document.querySelector('#requestForm'),
  enquiryForm: document.querySelector('#enquiryForm'),
  toast: document.querySelector('#toast'),
};

const money = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

function formatPrice(value) {
  return 'BDT ' + money.format(value);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function showToast(message) {
  selectors.toast.textContent = message;
  selectors.toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    selectors.toast.classList.remove('is-visible');
  }, 2600);
}

// Plays the opening animation once per browser session, while respecting reduced-motion users.
function showSplashOnce() {
  const splash = document.querySelector('#splash');
  if (!splash) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasSeenSplash = false;

  try {
    hasSeenSplash = sessionStorage.getItem('motormartSplashProductionV1') === '1';
    if (!hasSeenSplash) sessionStorage.setItem('motormartSplashProductionV1', '1');
  } catch (error) {
    hasSeenSplash = false;
  }

  if (hasSeenSplash || prefersReducedMotion) {
    splash.remove();
    return;
  }

  window.setTimeout(() => splash.classList.add('is-done'), 2750);
  window.setTimeout(() => splash.remove(), 3300);
}

// Keeps catalogue filtering client-side for speed and simple static hosting.
function getFilteredProducts() {
  const search = selectors.searchInput.value.trim().toLowerCase();
  const brand = selectors.brandFilter.value;
  const condition = selectors.conditionFilter.value;
  const range = selectors.rangeFilter.value;

  return products
    .filter((product) => brand === 'all' || product.brand === brand)
    .filter((product) => condition === 'all' || product.condition === condition)
    .filter((product) => range === 'all' || product.range === range)
    .filter((product) => {
      const haystack = [
        product.name,
        product.brand,
        product.category,
        product.model,
        product.condition,
        product.range,
      ].join(' ').toLowerCase();
      return haystack.includes(search);
    });
}

function createMetaTag(text) {
  return createElement('span', '', text);
}

// Product cards are built with DOM nodes so product text stays safely escaped.
function createProductCard(product, index) {
  const article = createElement('article', 'product-card');

  const media = createElement('div', 'product-card__media');
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name;
  image.width = 720;
  image.height = 540;
  image.decoding = 'async';
  image.loading = index < 3 ? 'eager' : 'lazy';
  if (index < 3) image.fetchPriority = 'high';
  image.addEventListener('error', () => {
    image.src = '/assets/product-placeholder.svg';
  }, { once: true });

  const badge = createElement('span', product.range === 'Radex' ? 'product-card__badge product-card__badge--radex' : 'product-card__badge', product.range);
  media.append(image, badge);

  const body = createElement('div', 'product-card__body');
  const heading = createElement('h3', '', product.name);

  const meta = createElement('div', 'product-card__meta');
  meta.append(createMetaTag(product.brand), createMetaTag(product.model), createMetaTag(product.condition));

  const note = createElement('p', 'product-card__note', 'Category: ' + product.category + ' | Warranty: ' + product.warranty);

  const priceRow = createElement('div', 'product-card__price-row');
  priceRow.append(createElement('strong', 'product-card__price', formatPrice(product.price)), createElement('span', 'product-card__stock', product.stock));

  const actions = createElement('div', 'product-card__actions');
  const addButton = createElement('button', 'button button--dark button--small', 'Add to Basket');
  addButton.type = 'button';
  addButton.addEventListener('click', () => addToBasket(product));

  const enquireButton = createElement('button', 'button button--outline button--small', 'Enquire');
  enquireButton.type = 'button';
  enquireButton.addEventListener('click', () => openEnquiry(product.name));
  actions.append(addButton, enquireButton);

  body.append(heading, meta, note, priceRow, actions);
  article.append(media, body);
  return article;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  selectors.productGrid.replaceChildren();
  filteredProducts.forEach((product, index) => {
    selectors.productGrid.append(createProductCard(product, index));
  });

  selectors.emptyState.hidden = filteredProducts.length > 0;
  selectors.catalogueStatus.textContent = filteredProducts.length + ' product' + (filteredProducts.length === 1 ? '' : 's') + ' shown';
}

// Demo basket state is kept in memory; no customer data is sent anywhere.
function addToBasket(product) {
  const existing = state.basket.find((item) => item.name === product.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.basket.push({ ...product, quantity: 1 });
  }
  updateBasketUi();
  showToast(product.name + ' added to enquiry basket');
}

function removeFromBasket(productName) {
  state.basket = state.basket.filter((item) => item.name !== productName);
  updateBasketUi();
  renderBasket();
}

function getBasketTotal() {
  return state.basket.reduce((total, item) => total + item.price * item.quantity, 0);
}

function updateBasketUi() {
  const count = state.basket.reduce((total, item) => total + item.quantity, 0);
  const total = formatPrice(getBasketTotal());
  selectors.basketCount.textContent = String(count);
  selectors.basketTotal.textContent = total;
  selectors.basketModalTotal.textContent = total;
}

function renderBasket() {
  selectors.basketList.replaceChildren();

  if (state.basket.length === 0) {
    selectors.basketList.append(createElement('p', 'basket-empty', 'Your enquiry basket is empty.'));
    return;
  }

  state.basket.forEach((item) => {
    const row = createElement('article', 'basket-item');
    const content = createElement('div');
    content.append(createElement('strong', '', item.name), createElement('span', '', item.quantity + ' x ' + formatPrice(item.price)));

    const removeButton = createElement('button', 'button button--outline button--tiny', 'Remove');
    removeButton.type = 'button';
    removeButton.addEventListener('click', () => removeFromBasket(item.name));

    row.append(content, removeButton);
    selectors.basketList.append(row);
  });
}

function openBasket() {
  renderBasket();
  selectors.basketModal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeBasket() {
  selectors.basketModal.hidden = true;
  document.body.classList.remove('modal-open');
}

function openEnquiry(productName) {
  state.activeProductName = productName;
  selectors.modalProduct.textContent = productName;
  selectors.enquiryModal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeEnquiry() {
  selectors.enquiryModal.hidden = true;
  document.body.classList.remove('modal-open');
}

function toggleMenu(forceOpen) {
  const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !selectors.primaryMenu.classList.contains('is-open');
  selectors.primaryMenu.classList.toggle('is-open', shouldOpen);
  selectors.menuToggle.classList.toggle('is-open', shouldOpen);
  selectors.menuToggle.setAttribute('aria-expanded', String(shouldOpen));
  selectors.menuToggle.setAttribute('aria-label', shouldOpen ? 'Close menu' : 'Open menu');
}

function bindEvents() {
  selectors.menuToggle.addEventListener('click', () => toggleMenu());
  selectors.primaryMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  [selectors.searchInput, selectors.brandFilter, selectors.conditionFilter, selectors.rangeFilter].forEach((control) => {
    control.addEventListener('input', renderProducts);
    control.addEventListener('change', renderProducts);
  });

  document.querySelectorAll('[data-open-enquiry]').forEach((button) => {
    button.addEventListener('click', () => openEnquiry(button.dataset.openEnquiry));
  });

  selectors.basketButton.addEventListener('click', openBasket);
  selectors.basketEnquiryButton.addEventListener('click', () => {
    if (state.basket.length === 0) {
      showToast('Your enquiry basket is empty');
      return;
    }
    const productNames = state.basket.map((item) => item.name).join(', ');
    closeBasket();
    openEnquiry('Basket enquiry: ' + productNames);
  });

  document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeEnquiry));
  document.querySelectorAll('[data-close-basket]').forEach((button) => button.addEventListener('click', closeBasket));

  selectors.enquiryModal.addEventListener('click', (event) => {
    if (event.target === selectors.enquiryModal) closeEnquiry();
  });
  selectors.basketModal.addEventListener('click', (event) => {
    if (event.target === selectors.basketModal) closeBasket();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeEnquiry();
      closeBasket();
      toggleMenu(false);
    }
  });

  selectors.requestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    selectors.requestForm.reset();
    showToast('Part request received for follow-up');
  });

  selectors.enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    selectors.enquiryForm.reset();
    closeEnquiry();
    showToast('Enquiry received for follow-up');
  });
}

showSplashOnce();
renderProducts();
updateBasketUi();
bindEvents();
