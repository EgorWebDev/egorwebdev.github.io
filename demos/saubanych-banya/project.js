import { COMPANY_INFO, CATALOG_ITEMS, REAL_COMPONENTS } from './data.js';
import { initSharedPage, renderCatalogCard, bindCardSliders, setupScrollReveals } from './shared.js';

function bootProjectPage() {
  initSharedPage('catalog');

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const item = CATALOG_ITEMS.find((x) => x.id === id) || CATALOG_ITEMS[1];

  document.title = `${item.name} (${item.size}) — Саубаныч`;
  const bcTitle = document.getElementById('bc-title');
  const catLabel = document.getElementById('proj-cat-label');
  const titleEl = document.getElementById('proj-title');
  const buildTimeEl = document.getElementById('proj-build-time');
  const storyEl = document.getElementById('proj-story-text');
  const calcLink = document.getElementById('proj-calc-link');

  if (bcTitle) bcTitle.textContent = item.name;
  if (catLabel) catLabel.textContent = item.categoryLabel;
  if (titleEl) titleEl.textContent = `${item.name} · ${item.size}`;
  if (buildTimeEl) buildTimeEl.textContent = item.buildTime;
  if (storyEl) storyEl.textContent = item.story;
  if (calcLink) calcLink.href = `./contacts.html?model=${encodeURIComponent(item.id)}&tab=delivery`;

  const metricsRoot = document.getElementById('key-metrics-row');
  if (metricsRoot) {
    metricsRoot.innerHTML = `
      <div class="km-card"><strong>${item.size}</strong><span>Наружные габариты</span></div>
      <div class="km-card"><strong>${item.area}</strong><span>${item.roomsShort}</span></div>
      <div class="km-card"><strong>${item.insulation}</strong><span>Стены и контур</span></div>
      <div class="km-card"><strong>${item.buildTime}</strong><span>Срок сборки</span></div>
    `;
  }

  // Фотогалерея
  const gallery = item.gallery && item.gallery.length ? item.gallery : [item.image];
  let galIdx = 0;
  const mainImg = document.getElementById('gallery-main-img');
  const counterEl = document.getElementById('gal-counter');
  const thumbsRoot = document.getElementById('gallery-thumbs');

  function updateGallery(idx) {
    galIdx = (idx + gallery.length) % gallery.length;
    if (mainImg) {
      mainImg.src = gallery[galIdx];
      mainImg.alt = `${item.name} — фото ${galIdx + 1}`;
    }
    if (counterEl) counterEl.textContent = `${galIdx + 1} / ${gallery.length}`;
    if (thumbsRoot) {
      thumbsRoot.querySelectorAll('.thumb-btn').forEach((b, i) => {
        b.classList.toggle('is-active', i === galIdx);
      });
    }
  }

  if (thumbsRoot) {
    thumbsRoot.innerHTML = gallery
      .map(
        (src, i) => `
          <button type="button" class="thumb-btn ${i === 0 ? 'is-active' : ''}" data-thumb-idx="${i}">
            <img src="${src}" alt="" />
          </button>
        `
      )
      .join('');
    thumbsRoot.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-thumb-idx]');
      if (btn) updateGallery(Number(btn.dataset.thumbIdx));
    });
  }
  updateGallery(0);

  document.getElementById('gal-prev')?.addEventListener('click', () => updateGallery(galIdx - 1));
  document.getElementById('gal-next')?.addEventListener('click', () => updateGallery(galIdx + 1));

  // Открытие текущего кадра галереи в общем лайтбоксе
  document.getElementById('gal-expand')?.addEventListener('click', () => {
    const expander = document.createElement('button');
    expander.dataset.lightbox = gallery[galIdx];
    expander.dataset.caption = `${item.name} (${item.size})`;
    expander.style.display = 'none';
    document.body.appendChild(expander);
    expander.click();
    expander.remove();
  });

  // Комплектации
  const tierGrid = document.getElementById('tier-grid');
  const checklistEl = document.getElementById('tier-checklist');
  const selPriceEl = document.getElementById('selected-tier-price');
  const vkBtn = document.getElementById('proj-vk-btn');
  const tiers = item.tiers || [
    {
      id: 'base',
      title: 'Базовая комплектация',
      subtitle: 'Готовая баня под ключ',
      price: item.price,
      items: [{ text: item.shortDesc, included: true }],
    },
  ];

  function selectTier(idx) {
    const t = tiers[idx] || tiers[0];
    if (tierGrid) {
      tierGrid.querySelectorAll('.tier-card').forEach((c, i) => {
        c.classList.toggle('is-active', i === idx);
      });
    }
    if (checklistEl) {
      checklistEl.innerHTML = t.items
        .map(
          (row) => `
            <li class="${row.included ? '' : 'is-excluded'}">
              <span>${row.text}</span>
              <span class="${row.included ? 'check-mark' : ''}">${row.included ? '✓' : '—'}</span>
            </li>
          `
        )
        .join('');
    }
    if (selPriceEl) selPriceEl.textContent = t.price;
    if (vkBtn) vkBtn.href = COMPANY_INFO.vkMessages;
  }

  if (tierGrid) {
    tierGrid.innerHTML = tiers
      .map(
        (t, i) => `
          <button type="button" class="tier-card ${i === 0 ? 'is-active' : ''}" data-tier-idx="${i}">
            <strong>${t.title}</strong>
            <small>${t.subtitle}</small>
            <span class="tier-price">${t.price}</span>
          </button>
        `
      )
      .join('');
    tierGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-tier-idx]');
      if (card) selectTier(Number(card.dataset.tierIdx));
    });
  }
  selectTier(0);

  // 6-блочное подробное устройство бани
  const nodesRoot = document.getElementById('detailed-nodes-grid');
  if (nodesRoot && item.detailedSections) {
    nodesRoot.innerHTML = item.detailedSections
      .map(
        (sec, i) => `
          <article class="detail-node-card" data-reveal data-delay="${(i % 3) * 80}">
            <h3>${sec.heading}</h3>
            <p>${sec.text}</p>
          </article>
        `
      )
      .join('');
  }

  // Характеристики
  const specsEl = document.getElementById('specs-table');
  if (specsEl) {
    specsEl.innerHTML = (item.specs || [])
      .map(
        (sp) => `
          <div class="spec-row">
            <dt>${sp.label}</dt>
            <dd>${sp.value}</dd>
          </div>
        `
      )
      .join('');
  }

  // Материалы
  const matsEl = document.getElementById('proj-materials-grid');
  if (matsEl) {
    matsEl.innerHTML = REAL_COMPONENTS.map(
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

  // Другие модели
  const moreEl = document.getElementById('more-grid');
  if (moreEl) {
    const others = CATALOG_ITEMS.filter((x) => x.id !== item.id).slice(0, 3);
    moreEl.innerHTML = others.map((o, i) => renderCatalogCard(o, i)).join('');
    bindCardSliders(moreEl);
  }

  setupScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootProjectPage);
} else {
  bootProjectPage();
}
