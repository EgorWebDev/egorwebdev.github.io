import { CATALOG_ITEMS } from './data.js';
import { initSharedPage, renderCatalogCard, bindCardSliders, setupScrollReveals } from './shared.js';

function boot() {
  initSharedPage('catalog');

  const grid = document.getElementById('catalog-grid');
  const emptyEl = document.getElementById('catalog-empty');
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const tabsRoot = document.getElementById('catalog-tabs');

  let activeCat = 'all';
  let query = '';
  let sortMode = 'default';

  function render() {
    let list = CATALOG_ITEMS.filter((item) => {
      const matchCat = activeCat === 'all' || item.category === activeCat;
      if (!matchCat) return false;
      if (!query) return true;
      const hay = `${item.name} ${item.size} ${item.wood} ${item.shortDesc} ${item.categoryLabel}`.toLowerCase();
      return hay.includes(query);
    });

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.priceNum - b.priceNum);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.priceNum - a.priceNum);
    }

    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    grid.innerHTML = list.map((item, idx) => renderCatalogCard(item, idx)).join('');
    setupScrollReveals();
  }

  if (grid) bindCardSliders(grid);

  tabsRoot?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    tabsRoot.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
    render();
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value.trim().toLowerCase();
    render();
  });

  sortSelect?.addEventListener('change', () => {
    sortMode = sortSelect.value;
    render();
  });

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
