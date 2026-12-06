import { CATALOG_ITEMS, REAL_COMPONENTS, FORMAT_SPECS } from './data.js';
import { initSharedPage, renderCatalogCard, bindCardSliders, setupScrollReveals } from './shared.js';

function boot() {
  initSharedPage('home');

  const featuredIds = ['silva-karkas-6', 'silva-brus-6', 'modul-7x4-cedar'];
  const featuredItems = featuredIds
    .map((id) => CATALOG_ITEMS.find((x) => x.id === id))
    .filter(Boolean);

  const featuredRoot = document.getElementById('featured-grid');
  if (featuredRoot) {
    featuredRoot.innerHTML = featuredItems.map((item, idx) => renderCatalogCard(item, idx)).join('');
    bindCardSliders(featuredRoot);
  }

  const compRoot = document.getElementById('home-components-grid');
  if (compRoot) {
    compRoot.innerHTML = REAL_COMPONENTS.map(
      (c, i) => `
        <article class="feat-card" data-reveal data-delay="${i * 90}">
          <div class="feat-photo" data-lightbox="${c.image}" data-caption="${c.title} — ${c.description}" role="button" tabindex="0">
            <img src="${c.image}" alt="${c.title}" loading="lazy" />
          </div>
          <h3>${c.title}</h3>
          <p>${c.description}</p>
        </article>
      `
    ).join('');
  }

  const specsRoot = document.getElementById('home-specs-matrix');
  if (specsRoot) {
    specsRoot.innerHTML = FORMAT_SPECS.map(
      (row) => `
        <a href="${row.href}" class="specs-matrix-row">
          <span class="sm-name">${row.name}</span>
          <span class="sm-sizes">${row.sizes}</span>
          <span class="sm-build">${row.build}</span>
          <span class="sm-price-link">${row.price} →</span>
        </a>
      `
    ).join('');
  }

  setupScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
