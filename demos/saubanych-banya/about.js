import { ORDER_STEPS, MOSAIC_GALLERY } from './data.js';
import { initSharedPage, setupScrollReveals } from './shared.js';

function boot() {
  initSharedPage('about');

  const stepsRoot = document.getElementById('order-steps-grid');
  if (stepsRoot) {
    stepsRoot.innerHTML = ORDER_STEPS.map(
      (s, i) => `
        <article class="detail-node-card" data-reveal data-delay="${i * 90}">
          <span class="step-tag">${s.step}</span>
          <h3 style="margin-top: 6px;">${s.title}</h3>
          <p>${s.text}</p>
        </article>
      `
    ).join('');
  }

  const galRoot = document.getElementById('about-gallery-grid');
  if (galRoot) {
    galRoot.innerHTML = MOSAIC_GALLERY.map(
      (m, i) => `
        <article class="feat-card" data-reveal data-delay="${(i % 3) * 90}">
          <div class="feat-photo" data-lightbox="${m.image}" data-caption="${m.title}" role="button" tabindex="0">
            <img src="${m.image}" alt="${m.title}" loading="lazy" />
          </div>
          <p style="font-weight: 600; color: var(--forest);">${m.title}</p>
        </article>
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
