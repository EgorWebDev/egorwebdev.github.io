import { REVIEW_PLATFORMS, REAL_REVIEWS, FAQ_ITEMS } from './data.js';
import { initSharedPage, setupScrollReveals } from './shared.js';

function boot() {
  initSharedPage('reviews');

  const platRoot = document.getElementById('platforms-grid');
  if (platRoot) {
    platRoot.innerHTML = REVIEW_PLATFORMS.map(
      (p, i) => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="platform-card" data-reveal data-delay="${i * 90}">
          <div class="platform-top">
            <strong>${p.name}</strong>
            <span class="platform-rating">${p.rating}</span>
          </div>
          <span style="font-size: 13.5px; color: var(--forest-muted);">${p.meta}</span>
          <span class="platform-cta">${p.cta}</span>
        </a>
      `
    ).join('');
  }

  const revRoot = document.getElementById('reviews-grid');
  if (revRoot) {
    revRoot.innerHTML = REAL_REVIEWS.map(
      (r, i) => `
        <article class="review-card" data-reveal data-delay="${(i % 3) * 90}">
          <div class="review-head">
            <span>${r.author}</span>
            <span class="review-stars">${r.rating}</span>
          </div>
          <p class="review-text">«${r.text}»</p>
          <div class="review-foot">
            <span>${r.date}</span>
            <a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.source} ↗</a>
          </div>
        </article>
      `
    ).join('');
  }

  const faqRoot = document.getElementById('faq-grid');
  if (faqRoot) {
    faqRoot.innerHTML = FAQ_ITEMS.map(
      (f, i) => `
        <div class="faq-item ${i === 0 ? 'is-open' : ''}" data-reveal data-delay="${(i % 2) * 80}">
          <button type="button" class="faq-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
            <span>${f.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-ans" ${i === 0 ? '' : 'hidden'}>
            ${f.a}
          </div>
        </div>
      `
    ).join('');

    faqRoot.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-btn');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const ans = item.querySelector('.faq-ans');
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      if (ans) ans.hidden = isOpen;
    });
  }

  setupScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
