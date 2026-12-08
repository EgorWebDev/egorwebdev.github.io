/* ==========================================================================
   РЕМОНТ КОЛЕС · STUDIO
   Нижняя плавающая панель с колесом (синхронизировано со скроллом),
   ручной + авто-слайдер Hero, проезд спорткара при прокрутке, калькулятор и FAQ
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.WHEEL_LAB_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. НИЖНЯЯ ДОК-ПАНЕЛЬ С КАТЯЩИМСЯ КОЛЕСОМ И ПЕРЕХОДОМ МЕЖДУ СТРАНИЦАМИ
     ------------------------------------------------------------------------ */
  function initBottomDock() {
    const navArea = document.getElementById('dockNavArea');
    const pillBg = document.getElementById('dockPillBg');
    const wheel = document.getElementById('dockWheel');
    const track = navArea?.querySelector('.dock-wheel-track');
    const trackFill = document.getElementById('dockTrackFill');
    const curtain = document.getElementById('pageCurtain');

    let isHoveringNav = false;
    let setPillTo = () => {};
    let placeWheelAt = () => {};
    let syncScrollProgress = () => {};
    let activeLink = null;

    if (navArea && pillBg && wheel && track) {
      const links = Array.from(navArea.querySelectorAll('.dock-link'));
      activeLink = navArea.querySelector('.dock-link.is-active') || links[0];

      setPillTo = (el) => {
        if (!el) return;
        pillBg.style.width = `${el.offsetWidth}px`;
        pillBg.style.transform = `translateX(${el.offsetLeft}px)`;
      };

      placeWheelAt = (xPx, animate) => {
        const trackW = track.offsetWidth || 0;
        const clampedX = Math.max(0, Math.min(trackW, xPx));
        const radius = 15;
        const deg = (clampedX / (2 * Math.PI * radius)) * 360 * 1.35;

        wheel.style.transition = animate
          ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'none';
        if (trackFill) {
          trackFill.style.transition = animate
            ? 'width 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none';
        }

        wheel.style.transform = `translateX(${clampedX}px) rotate(${deg}deg)`;
        if (trackFill) {
          trackFill.style.width = `${clampedX}px`;
        }
      };

      syncScrollProgress = (animate = false) => {
        const trackW = track.offsetWidth || 0;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        placeWheelAt(progress * trackW, animate);
      };

      requestAnimationFrame(() => {
        setPillTo(activeLink);
        syncScrollProgress(false);
      });

      window.addEventListener('resize', () => {
        setPillTo(activeLink);
        if (!isHoveringNav) syncScrollProgress(false);
      });

      links.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          isHoveringNav = true;
          setPillTo(link);
          const centerX = link.offsetLeft + link.offsetWidth / 2 - track.offsetLeft;
          placeWheelAt(centerX, true);
        });
      });

      navArea.addEventListener('mouseleave', () => {
        isHoveringNav = false;
        setPillTo(activeLink);
        syncScrollProgress(true);
      });

      window.addEventListener(
        'scroll',
        () => {
          if (!isHoveringNav) syncScrollProgress(false);
        },
        { passive: true }
      );
    }

    if (curtain) {
      window.addEventListener('pageshow', () => {
        curtain.classList.remove('is-active');
        isHoveringNav = false;
        if (navArea && activeLink) {
          setPillTo(activeLink);
          syncScrollProgress(false);
        }
      });

      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href]');
        if (!link) return;
        const href = link.getAttribute('href');
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('tel:') ||
          href.startsWith('mailto:') ||
          link.target === '_blank'
        ) {
          return;
        }
        e.preventDefault();
        if (track && link.closest('.dock-nav-area')) {
          isHoveringNav = true;
          placeWheelAt(track.offsetWidth, true);
        }
        curtain.classList.add('is-active');
        setTimeout(() => {
          window.location.href = href;
        }, 660);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. HERO: АВТОСМЕНА И РУЧНЫЕ СТРЕЛКИ СЛАЙДЕРА
     ------------------------------------------------------------------------ */
  function initHeroAutoplay() {
    const stage = document.getElementById('heroPhotoStage');
    const imgEl = document.getElementById('heroMainImg');
    const labelEl = document.getElementById('heroPhotoCaption');
    const progressWrap = document.getElementById('heroProgressWrap');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');

    if (!stage || !imgEl || !progressWrap || !DATA.heroSlides) return;

    const slides = DATA.heroSlides;
    let idx = 0;
    let timer = null;
    let isHovered = false;
    let swapTimeout = null;
    let initialized = false;

    const renderProgress = () => {
      progressWrap.innerHTML = slides
        .map(
          (_, i) => `
        <button type="button" class="hero-progress-seg ${i < idx ? 'is-done' : ''} ${i === idx ? 'is-active' : ''}" data-idx="${i}" aria-label="Слайд ${i + 1}">
          <div class="hero-progress-fill"></div>
        </button>
      `
        )
        .join('');
    };

    const showSlide = (nextIdx) => {
      idx = (nextIdx + slides.length) % slides.length;
      const slide = slides[idx];

      if (!initialized) {
        initialized = true;
        imgEl.src = slide.image;
        imgEl.alt = slide.alt;
        if (labelEl) labelEl.textContent = slide.caption;
        renderProgress();
        return;
      }

      clearTimeout(swapTimeout);
      imgEl.classList.add('is-fading');
      swapTimeout = setTimeout(() => {
        imgEl.src = slide.image;
        imgEl.alt = slide.alt;
        if (labelEl) labelEl.textContent = slide.caption;
        imgEl.classList.remove('is-fading');
      }, 200);

      renderProgress();
    };

    const scheduleNext = () => {
      clearInterval(timer);
      timer = setInterval(() => {
        if (!isHovered) showSlide(idx + 1);
      }, 4500);
    };

    prevBtn?.addEventListener('click', () => {
      showSlide(idx - 1);
      scheduleNext();
    });

    nextBtn?.addEventListener('click', () => {
      showSlide(idx + 1);
      scheduleNext();
    });

    progressWrap.addEventListener('click', (e) => {
      const seg = e.target.closest('.hero-progress-seg');
      if (!seg) return;
      showSlide(Number(seg.dataset.idx));
      scheduleNext();
    });

    stage.addEventListener('mouseenter', () => {
      isHovered = true;
    });
    stage.addEventListener('mouseleave', () => {
      isHovered = false;
    });

    showSlide(0);
    scheduleNext();
  }

  /* ------------------------------------------------------------------------
     3. ПЛАВНЫЙ ПРОЕЗД СПОРТКАРА НА СКРОЛЛЕ, ПОЯВЛЕНИЯ И МАГНИТНЫЕ КНОПКИ
     ------------------------------------------------------------------------ */
  function initKineticEffects() {
    if (window.StudioStack && typeof window.StudioStack.init === 'function') {
      try {
        window.StudioStack.init();
      } catch (_) {}
    }

    const carStage = document.getElementById('carDriveStage');
    const carVehicle = document.getElementById('carDriveVehicle');
    const carRoadProgress = document.getElementById('carRoadProgress');

    const initCarFallback = () => {
      if (!carStage || !carVehicle) return;
      const updateCarNative = () => {
        const rect = carStage.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const start = vh * 0.95;
        const end = -rect.height * 0.1;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const startX = -carVehicle.offsetWidth * 0.88;
        const endX = carStage.clientWidth + carVehicle.offsetWidth * 0.12;
        const x = startX + (endX - startX) * progress;
        carVehicle.style.transform = `translate3d(${x}px, 0, 0)`;
        if (carRoadProgress) {
          carRoadProgress.style.width = `${(progress * 100).toFixed(2)}%`;
        }
      };
      requestAnimationFrame(updateCarNative);
      window.addEventListener('scroll', updateCarNative, { passive: true });
      window.addEventListener('resize', updateCarNative);
    };

    if (window.gsap && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);

        if (carStage && carVehicle) {
          window.gsap.fromTo(
            carVehicle,
            { x: () => -carVehicle.offsetWidth * 0.88 },
            {
              x: () => carStage.clientWidth + carVehicle.offsetWidth * 0.12,
              ease: 'none',
              scrollTrigger: {
                trigger: carStage,
                start: 'top 95%',
                end: 'bottom 5%',
                scrub: 1.25,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (carRoadProgress) {
                    carRoadProgress.style.width = `${(self.progress * 100).toFixed(2)}%`;
                  }
                }
              }
            }
          );
        }

        window.gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
          window.gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            delay: (i % 3) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true
            }
          });
        });
      } catch (_) {
        initCarFallback();
      }
    } else {
      initCarFallback();
    }

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. МОДАЛЬНЫЙ НАВИГАТОР РАЗДЕЛОВ (БЕЗ ПОИСКА)
     ------------------------------------------------------------------------ */
  function initCatalogModal() {
    const backdrop = document.getElementById('catalogBackdrop');
    if (!backdrop) return;

    const leftEl = document.getElementById('cmLeft');
    const gridEl = document.getElementById('cmGrid');
    const titleEl = document.getElementById('cmTitle');
    const closeBtn = document.getElementById('cmClose');

    let activeSlug = 'all';

    const renderGrid = () => {
      if (!gridEl) return;
      const branch = DATA.branches.find((b) => b.catSlug === activeSlug);
      if (titleEl) {
        titleEl.textContent = branch ? branch.title : 'Все 12 операций студии';
      }

      const items =
        activeSlug === 'all'
          ? DATA.services
          : DATA.services.filter((s) => s.catSlug === activeSlug);

      gridEl.innerHTML =
        (branch
          ? `<a href="catalog.html?cat=${branch.catSlug}" class="cm-faq-link" style="grid-column:1/-1; background:#0D0D0D; color:#FFFFFF;"><span>Открыть раздел «${branch.title}» целиком</span><span>→</span></a>`
          : '') +
        items
          .map(
            (s) => `
          <a href="project.html?id=${s.id}" class="cm-card">
            <img src="${s.image}" alt="${s.title}" loading="lazy" />
            <div style="display:flex; flex-direction:column; justify-content:space-between;">
              <div style="font-size:0.86rem; font-weight:700; line-height:1.25;">${s.title}</div>
              <div style="display:flex; gap:10px; margin-top:6px; font-size:0.76rem;">
                <span style="font-weight:700;">от ${s.price}</span>
                <span class="mono" style="color:var(--text-muted);">${s.tolerance}</span>
              </div>
            </div>
          </a>
        `
          )
          .join('');
    };

    if (leftEl) {
      leftEl.innerHTML = `
        <div class="cm-left-title">Направления студии</div>
        <button type="button" class="cm-cat-btn is-active" data-slug="all">
          <span class="cm-cat-name">Все операции студии</span>
          <span class="cm-cat-desc">${DATA.services.length} фиксированных тарифов</span>
        </button>
        ${DATA.branches
          .map(
            (b) => `
          <button type="button" class="cm-cat-btn" data-slug="${b.catSlug}">
            <span class="cm-cat-name">${b.title}</span>
            <span class="cm-cat-desc">Ветка каталога и техкарты</span>
          </button>
        `
          )
          .join('')}
        <a href="faq.html" class="cm-cat-btn" style="margin-top:auto; border:1px solid rgba(255,255,255,0.2);">
          <span class="cm-cat-name">Частые вопросы (FAQ)</span>
          <span class="cm-cat-desc">${DATA.faq.length} подробных ответов</span>
        </a>
      `;

      leftEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button.cm-cat-btn');
        if (!btn) return;
        activeSlug = btn.dataset.slug;
        leftEl.querySelectorAll('.cm-cat-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderGrid();
      });
    }

    const openModal = () => {
      renderGrid();
      backdrop.classList.add('is-open');
    };
    const closeModal = () => backdrop.classList.remove('is-open');

    document.querySelectorAll('[data-open-catalog]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. ХАБ НАПРАВЛЕНИЙ, КАЛЬКУЛЯТОР И АНАТОМИЯ ДИСКА
     ------------------------------------------------------------------------ */
  function initBranchesHub() {
    const grid = document.getElementById('branchesHubGrid');
    if (!grid) return;

    grid.innerHTML = DATA.branches
      .map(
        (b) => `
      <a href="catalog.html?cat=${b.catSlug}" class="branch-card" data-reveal>
        <img src="${b.image}" alt="${b.title}" class="branch-card-img" loading="lazy" />
        <div class="branch-card-body">
          <h3 class="branch-card-title">${b.title}</h3>
          <p class="branch-card-desc">${b.summary}</p>
          <span class="pill-cta" style="align-self:flex-start; margin-top:6px;">
            <span>Открыть раздел</span>
            <span class="pill-cta-circle">→</span>
          </span>
        </div>
      </a>
    `
      )
      .join('');
  }

  function initRepairFinder() {
    const form = document.getElementById('repairFinderForm');
    const resultBox = document.getElementById('finderResult');
    if (!form || !resultBox) return;

    const diamEl = document.getElementById('finderDiameter');
    const diamGroup = document.getElementById('finderDiameterGroup');
    const issueEl = document.getElementById('finderIssue');
    const urgEl = document.getElementById('finderUrgency');
    const urgGroup = document.getElementById('finderUrgencyGroup');

    const resCode = document.getElementById('finderResCode');
    const resTime = document.getElementById('finderResTime');
    const resPrice = document.getElementById('finderResPrice');
    const resNote = document.getElementById('finderResNote');
    const resLink = document.getElementById('finderResLink');

    const compute = () => {
      const rules = DATA.finderRules;
      const dKey = diamEl ? diamEl.value : 'r16-18';
      const iKey = issueEl ? issueEl.value : 'dent';
      const uKey = urgEl ? urgEl.value : 'standard';

      const d = rules.diameters[dKey] || rules.diameters['r16-18'];
      const issue = rules.issues[iKey] || rules.issues['dent'];
      const urg = rules.urgency[uKey] || rules.urgency['standard'];
      const service = DATA.services.find((s) => s.id === issue.serviceId) || DATA.services[0];

      const rawPrice = Math.round((issue.basePrice * d.factor * urg.factor) / 50) * 50;
      const formattedPrice = rawPrice.toLocaleString('ru-RU');

      if (resCode) resCode.textContent = `${service.code} · ${service.category}`;
      if (resTime) resTime.textContent = `ВРЕМЯ: ${issue.time}`;
      if (resPrice) resPrice.textContent = `${formattedPrice} ₽`;
      if (resNote) resNote.textContent = `${service.title}. ${issue.note}`;
      if (resLink) resLink.setAttribute('href', `project.html?id=${service.id}`);
    };

    const bindSegGroup = (groupEl, inputEl) => {
      if (!groupEl || !inputEl) return;
      groupEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.calc-seg-btn');
        if (!btn) return;
        groupEl.querySelectorAll('.calc-seg-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        inputEl.value = btn.dataset.val;
        compute();
      });
    };

    bindSegGroup(diamGroup, diamEl);
    bindSegGroup(urgGroup, urgEl);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      compute();
    });

    issueEl?.addEventListener('change', compute);
    if (!diamGroup) diamEl?.addEventListener('change', compute);
    if (!urgGroup) urgEl?.addEventListener('change', compute);
    compute();
  }

  function initWheelAnatomy() {
    const pins = document.querySelectorAll('.wheel-pin');
    const zoneBtns = document.querySelectorAll('.zone-btn');
    if (!pins.length || !zoneBtns.length) return;

    const hsCode = document.getElementById('hsCode');
    const hsTolerance = document.getElementById('hsTolerance');
    const hsTitle = document.getElementById('hsTitle');
    const hsDesc = document.getElementById('hsDesc');
    const hsDefect = document.getElementById('hsDefect');
    const hsTech = document.getElementById('hsTech');
    const hsLink = document.getElementById('hsLink');
    const stageActiveBadge = document.getElementById('stageActiveBadge');

    const activateZone = (id) => {
      const zone = DATA.anatomyZones[id];
      if (!zone) return;

      pins.forEach((p) => p.classList.toggle('is-active', p.dataset.zone === String(id)));
      zoneBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.zone === String(id)));

      if (stageActiveBadge) stageActiveBadge.textContent = `УЗЕЛ 0${id} АКТИВЕН`;
      if (hsCode) hsCode.textContent = zone.code;
      if (hsTolerance) hsTolerance.textContent = zone.tolerance;
      if (hsTitle) hsTitle.textContent = zone.title;
      if (hsDesc) hsDesc.textContent = zone.desc;
      if (hsDefect) hsDefect.textContent = zone.defectMethod;
      if (hsTech) hsTech.textContent = zone.repairTech;
      if (hsLink) hsLink.setAttribute('href', `project.html?id=${zone.serviceId}`);
    };

    pins.forEach((pin) => {
      pin.addEventListener('click', () => activateZone(pin.dataset.zone));
    });
    zoneBtns.forEach((btn) => {
      btn.addEventListener('click', () => activateZone(btn.dataset.zone));
    });

    activateZone(1);
  }

  /* ------------------------------------------------------------------------
     6. КАТАЛОГ (12 УСЛУГ БЕЗ ПОИСКА) И СТРАНИЦА ПРАЙСА ОПЕРАЦИИ
     ------------------------------------------------------------------------ */
  function renderServiceCards(container, items) {
    container.innerHTML = items
      .map(
        (s) => `
      <article class="service-card" data-reveal>
        <a href="project.html?id=${s.id}" class="card-media">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="card-code-badge">${s.code}</span>
          <span class="card-tol-badge">${s.tolerance}</span>
        </a>
        <div class="card-body">
          <span class="card-cat">${s.category} · ${s.duration}</span>
          <h3 class="card-title"><a href="project.html?id=${s.id}">${s.title}</a></h3>
          <p class="card-desc">${s.shortDesc}</p>
          <div class="card-footer">
            <span class="card-price">от ${s.price}</span>
            <a href="project.html?id=${s.id}" class="pill-cta" style="padding:3px 3px 3px 12px;">
              <span>Тарифы</span>
              <span class="pill-cta-circle">→</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function initFullCatalogPage() {
    const grid = document.getElementById('fullCatalogGrid');
    if (!grid) return;

    const tabs = document.querySelectorAll('#catalogFilterTabs .filter-tab');
    const sortSelect = document.getElementById('catalogSort');

    const params = new URLSearchParams(window.location.search);
    let currentCat = params.get('cat') || 'all';
    let currentSort = 'default';

    tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.cat === currentCat));

    const update = () => {
      let list = [...DATA.services];
      if (currentCat !== 'all') list = list.filter((s) => s.catSlug === currentCat);
      if (currentSort === 'price-asc') list.sort((a, b) => a.priceNum - b.priceNum);
      if (currentSort === 'price-desc') list.sort((a, b) => b.priceNum - a.priceNum);
      renderServiceCards(grid, list);
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        currentCat = tab.dataset.cat;
        update();
      });
    });

    sortSelect?.addEventListener('change', (e) => {
      currentSort = e.target.value;
      update();
    });

    update();
  }

  function initProjectDetailPage() {
    const root = document.getElementById('projectDetailRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || DATA.services[0].id;
    const service = DATA.services.find((s) => s.id === id) || DATA.services[0];

    document.title = `${service.title} — ${DATA.company.name}`;

    const bcBranch = document.getElementById('bcBranch');
    const bcTitle = document.getElementById('bcTitle');
    if (bcBranch) {
      bcBranch.textContent = service.category;
      bcBranch.href = `catalog.html?cat=${service.catSlug}`;
    }
    if (bcTitle) bcTitle.textContent = service.title;

    const mainImg = document.getElementById('projectMainImg');
    const thumbsWrap = document.getElementById('projectThumbs');
    const pCode = document.getElementById('pCode');
    const pTitle = document.getElementById('pTitle');
    const pDesc = document.getElementById('pDesc');
    const pOverview = document.getElementById('pOverview');
    const pPrice = document.getElementById('pPrice');
    const pDuration = document.getElementById('pDuration');
    const pPriceTable = document.getElementById('pPriceTable');
    const pPricingNote = document.getElementById('pPricingNote');
    const pAftercare = document.getElementById('pAftercare');
    const pSteps = document.getElementById('pSteps');
    const pRelated = document.getElementById('pRelated');

    if (mainImg) {
      mainImg.src = service.gallery[0] || service.image;
      mainImg.alt = service.title;
    }
    if (thumbsWrap) {
      thumbsWrap.innerHTML = service.gallery
        .map(
          (src, idx) => `
        <button type="button" class="project-thumb ${idx === 0 ? 'is-active' : ''}" data-src="${src}">
          <img src="${src}" alt="${service.title} фото ${idx + 1}" />
        </button>
      `
        )
        .join('');
      thumbsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.project-thumb');
        if (!btn) return;
        thumbsWrap.querySelectorAll('.project-thumb').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (mainImg) mainImg.src = btn.dataset.src;
      });
    }

    if (pCode) pCode.textContent = `${service.code} · ${service.category} · ${service.tolerance}`;
    if (pTitle) pTitle.textContent = service.title;
    if (pDesc) pDesc.textContent = service.shortDesc;
    if (pPrice) pPrice.textContent = `от ${service.price}`;
    if (pDuration) pDuration.textContent = `СРОК: ${service.duration}`;
    if (pPricingNote) pPricingNote.textContent = service.pricingNote;
    if (pAftercare) pAftercare.textContent = service.aftercare;

    if (pPriceTable && service.priceTable) {
      pPriceTable.innerHTML = service.priceTable
        .map(
          (row) => `
        <div class="price-row">
          <span class="price-row-name">${row.item}</span>
          <span class="price-row-val">${row.price}</span>
        </div>
      `
        )
        .join('');
    }

    if (pOverview && service.overview) {
      pOverview.innerHTML = service.overview.map((p) => `<p>${p}</p>`).join('');
    }

    if (pSteps) {
      pSteps.innerHTML = service.steps
        .map(
          (st, i) => `
        <div class="step-detail-card">
          <span class="step-num">0${i + 1}</span>
          <div>
            <div class="step-detail-title">${st.title}</div>
            <p class="step-detail-text">${st.desc}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    if (pRelated && service.related) {
      const relItems = service.related
        .map((rid) => DATA.services.find((s) => s.id === rid))
        .filter(Boolean);
      renderServiceCards(pRelated, relItems);
    }
  }

  /* ------------------------------------------------------------------------
     7. FAQ С ПЛЮСИКАМИ И ФОРМЫ
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const containers = [
      { el: document.getElementById('homeFaqList'), limit: 5 },
      { el: document.getElementById('fullFaqList'), limit: DATA.faq.length }
    ];

    const hashId = window.location.hash ? window.location.hash.slice(1) : null;

    containers.forEach(({ el, limit }) => {
      if (!el) return;
      const items = DATA.faq.slice(0, limit);

      el.innerHTML = items
        .map((f, idx) => {
          const shouldOpen = hashId ? f.id === hashId : idx === 0;
          return `
          <div class="faq-row ${shouldOpen ? 'is-open' : ''}" id="${f.id}">
            <button type="button" class="faq-trigger" aria-expanded="${shouldOpen}">
              <span>${f.q}</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-body">
              <div class="faq-body-inner">
                <p>${f.a}</p>
              </div>
            </div>
          </div>
        `;
        })
        .join('');

      el.addEventListener('click', (e) => {
        const trigger = e.target.closest('.faq-trigger');
        if (!trigger) return;
        const row = trigger.closest('.faq-row');
        const isOpen = row.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  function initForms() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach((input) => {
      input.addEventListener('input', () => {
        let digits = input.value.replace(/\D/g, '');
        if (!digits.startsWith('7')) {
          if (digits.startsWith('8')) digits = '7' + digits.slice(1);
          else if (digits.length > 0) digits = '7' + digits;
        }
        digits = digits.slice(0, 11);
        let formatted = '';
        if (digits.length > 0) formatted = '+7';
        if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
        if (digits.length >= 4) formatted += ') ' + digits.slice(4, 7);
        if (digits.length >= 7) formatted += '-' + digits.slice(7, 9);
        if (digits.length >= 9) formatted += '-' + digits.slice(9, 11);
        input.value = formatted;
      });
    });

    document.querySelectorAll('.booking-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        const tel = form.querySelector('input[type="tel"]');
        if (tel && tel.value.replace(/\D/g, '').length < 11) {
          if (status) status.textContent = 'Введите корректный номер телефона (+7 ...)';
          tel.focus();
          return;
        }
        if (status) {
          status.textContent = 'Заявка принята! Мастер перезвонит в течение 10 минут.';
        }
        form.reset();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initBottomDock();
    initHeroAutoplay();
    initCatalogModal();
    initBranchesHub();
    initRepairFinder();
    initWheelAnatomy();
    initFullCatalogPage();
    initProjectDetailPage();
    initFaqAccordion();
    initForms();
    initKineticEffects();
  });
})();
