import { COMPANY_INFO } from './data.js';

/**
 * Общее ядро для всех 6 страниц «Саубаныч»:
 * - Парящая белая шапка с реальным логотипом и отметкой активного раздела
 * - Тёмный футер с навигацией
 * - Плавный переход между страницами (.page-curtain)
 * - Мягкое появление элементов при скролле с небольшой ступенчатой задержкой
 * - Полноэкранный лайтбокс для просмотра фото и мини-слайдеры в карточках
 */
export function initSharedPage(activeKey) {
  const stack = window.StudioStack ? window.StudioStack.init({ lerp: 0.085, wheelMultiplier: 0.92 }) : null;

  renderHeader(activeKey);
  renderFooter();
  setupPageTransitions();
  setupScrollReveals();
  setupLightbox(stack);

  return stack;
}

function renderHeader(activeKey) {
  const root = document.getElementById('site-header-root');
  if (!root) return;

  const navItems = [
    { key: 'catalog', label: 'Каталог', href: './catalog.html' },
    { key: 'about', label: 'О производстве', href: './about.html' },
    { key: 'reviews', label: 'Отзывы', href: './reviews.html' },
    { key: 'contacts', label: 'Контакты', href: './contacts.html' },
  ];

  root.innerHTML = `
    <div class="site-header-wrap">
      <header class="site-header">
        <nav class="header-nav" aria-label="Разделы сайта">
          ${navItems
            .map(
              (n) =>
                `<a href="${n.href}" class="header-link ${activeKey === n.key ? 'is-current' : ''}">${n.label}</a>`
            )
            .join('')}
        </nav>

        <a href="./index.html" class="header-brand" aria-label="Саубаныч — главная страница">
          <img src="${COMPANY_INFO.logo}" alt="Логотип Саубаныч" class="header-logo" />
          <span class="header-brand-text">
            <strong>САУБАНЫЧ</strong>
            <span>модульные дома и бани</span>
          </span>
        </a>

        <div class="header-actions">
          <a href="${COMPANY_INFO.phones[0].href}" class="header-phone">${COMPANY_INFO.phones[0].label}</a>
          <a href="./contacts.html" class="btn-header-cta">Связаться</a>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-label="Меню">
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <nav class="mobile-nav-panel" id="mobile-nav-panel" hidden>
        <a href="./index.html" class="${activeKey === 'home' ? 'is-current' : ''}">Главная</a>
        ${navItems
          .map((n) => `<a href="${n.href}" class="${activeKey === n.key ? 'is-current' : ''}">${n.label}</a>`)
          .join('')}
        <a href="${COMPANY_INFO.phones[0].href}">${COMPANY_INFO.phones[0].label}</a>
      </nav>
    </div>
  `;

  const btn = document.getElementById('mobile-menu-btn');
  const panel = document.getElementById('mobile-nav-panel');
  if (btn && panel) {
    btn.addEventListener('click', () => {
      const open = !panel.hidden;
      panel.hidden = open;
      btn.setAttribute('aria-expanded', String(!open));
    });
  }
}

function renderFooter() {
  const root = document.getElementById('site-footer-root');
  if (!root) return;

  root.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <img src="${COMPANY_INFO.logo}" alt="Саубаныч" />
            <div>
              <strong>САУБАНЫЧ</strong>
              <div style="font-size: 13px; color: rgba(255,255,255,0.72);">
                ${COMPANY_INFO.address} · ${COMPANY_INFO.hours}
              </div>
            </div>
          </div>

          <nav class="footer-nav" aria-label="Меню в подвале">
            <a href="./index.html">Главная</a>
            <a href="./catalog.html">Каталог бань</a>
            <a href="./about.html">О производстве</a>
            <a href="./reviews.html">Отзывы</a>
            <a href="./contacts.html">Контакты</a>
          </nav>
        </div>

        <div class="footer-bottom">
          <span>© Саубаныч — строительство бань и модульных домов</span>
          <span>${COMPANY_INFO.email} · ${COMPANY_INFO.phones[0].label}</span>
        </div>
      </div>
    </footer>
  `;
}

function setupPageTransitions() {
  let curtain = document.getElementById('page-curtain');
  if (!curtain) {
    curtain = document.createElement('div');
    curtain.id = 'page-curtain';
    curtain.className = 'page-curtain is-active';
    document.body.prepend(curtain);
  }

  requestAnimationFrame(() => {
    curtain.classList.remove('is-active');
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) curtain.classList.remove('is-active');
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
      return;
    }

    e.preventDefault();
    curtain.classList.add('is-active');
    setTimeout(() => {
      window.location.href = a.href;
    }, 260);
  });
}

export function setupScrollReveals() {
  const els = Array.from(document.querySelectorAll('[data-reveal]:not(.is-visible)'));
  if (!els.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.delay || 0);
        setTimeout(() => {
          el.classList.add('is-visible');
        }, delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => io.observe(el));
}

function setupLightbox(stack) {
  let lb = document.getElementById('lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Закрыть фото">✕</button>
      <figure>
        <img id="lightbox-img" src="./img/real/parnaya-1.jpg" alt="" />
        <figcaption id="lightbox-caption"></figcaption>
      </figure>
    `;
    document.body.appendChild(lb);
  }

  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  const open = (src, caption) => {
    if (!img) return;
    img.src = src;
    img.alt = caption || 'Фото бани Саубаныч';
    if (cap) cap.textContent = caption || '';
    lb.hidden = false;
    if (stack) stack.lockScroll(lb);
    closeBtn?.focus({ preventScroll: true });
  };

  const close = () => {
    if (lb.hidden) return;
    lb.hidden = true;
    if (stack) stack.unlockScroll();
  };

  document.addEventListener('click', (e) => {
    const tr = e.target.closest('[data-lightbox]');
    if (tr) {
      open(tr.dataset.lightbox, tr.dataset.caption);
    } else if (e.target === lb) {
      close();
    }
  });
  closeBtn?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/**
 * Рендерит карточку модели с мини-слайдером (newsfeedrealestateru) и привязывает перелистывание.
 */
export function renderCatalogCard(item, idx = 0) {
  const dotsHtml = item.gallery
    .map(
      (_, di) =>
        `<button type="button" class="cs-dot ${di === 0 ? 'is-active' : ''}" data-dot-idx="${di}" aria-label="Фото ${di + 1}"></button>`
    )
    .join('');

  const delay = (idx % 3) * 95;
  return `
    <article class="cat-card" data-reveal data-delay="${delay}" data-category="${item.category}" data-slider-index="0" data-gallery='${JSON.stringify(item.gallery)}'>
      <div class="card-slider">
        <span class="card-size-badge">${item.size}</span>
        <img src="${item.gallery[0]}" alt="${item.name}" class="card-slider-img" loading="lazy" />
        ${
          item.gallery.length > 1
            ? `<button type="button" class="cs-arrow cs-prev" aria-label="Назад">‹</button>
               <button type="button" class="cs-arrow cs-next" aria-label="Вперёд">›</button>
               <div class="cs-dots">${dotsHtml}</div>`
            : ''
        }
      </div>
      <div class="card-body">
        <div class="card-head-row">
          <h3 class="card-title">${item.name}</h3>
          <div class="card-price-stack">
            <span class="card-price">от ${item.price}</span>
            ${item.oldPrice ? `<span class="card-old-price">${item.oldPrice}</span>` : ''}
          </div>
        </div>
        <div class="card-specs-summary">
          <span><strong>Габарит и зоны:</strong> ${item.area} · ${item.roomsShort} · ${item.buildTime}</span>
          <span><strong>Конструкция:</strong> ${item.wood} · ${item.insulation}</span>
        </div>
        <a href="./project.html?id=${encodeURIComponent(item.id)}" class="card-btn">
          Открыть проект →
        </a>
      </div>
    </article>
  `;
}

export function bindCardSliders(container) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    const gallery = JSON.parse(card.dataset.gallery || '[]');
    if (gallery.length < 2) return;

    let idx = Number(card.dataset.sliderIndex || 0);
    if (e.target.closest('.cs-prev')) {
      idx = (idx - 1 + gallery.length) % gallery.length;
    } else if (e.target.closest('.cs-next')) {
      idx = (idx + 1) % gallery.length;
    } else if (e.target.closest('.cs-dot')) {
      idx = Number(e.target.closest('.cs-dot').dataset.dotIdx || 0);
    } else {
      return;
    }

    card.dataset.sliderIndex = String(idx);
    const img = card.querySelector('.card-slider-img');
    if (img) img.src = gallery[idx];
    card.querySelectorAll('.cs-dot').forEach((d, di) => {
      d.classList.toggle('is-active', di === idx);
    });
  });
}
