(function () {
  "use strict";

  const TG_BASE_URL = "https://t.me/Asdfgagd";
  const MAX_BASE_URL =
    "https://max.ru/u/f9LHodD0cOLWAisSRVOoLFoD-rRyj6ZUgW0k7usoQcEBp4lF1fAaYKa2UgM";
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     6 REAL PORTFOLIO CASES DATA
     ======================================================================== */
  const CASES_DATA = {
    saubanych: {
      kicker: "01 / МНОГОСТРАНИЧНЫЙ КАТАЛОГ · УРАЛ",
      title: "Бани «Саубаныч»",
      briefTopic: "Сайты и каталоги с 3D и моушном",
      demoUrl: "./demos/saubanych-banya/",
      summary:
        "Журнальный многостраничный сайт-витрина для производителя бань из уральского леса. Реальный прайс линейки «Сильва», размеры срубов и каркасов, интерактивный выбор комплектаций, фотогалереи и живые отзывы клиентов из 2ГИС (рейтинг 4.6★).",
      views: [
        { label: "Первый экран", src: "./img/cases/saubanych_hero.png" },
        { label: "Каталог линейки «Сильва»", src: "./img/cases/saubanych_catalog.png" },
        { label: "Карточка проекта и комплектации", src: "./img/cases/saubanych_project.png" },
      ],
      features: [
        "Многостраничная архитектура с плавными переходами и каскадным скроллом (Lenis + GSAP)",
        "Реальные проекты линейки «Сильва» от 280 000 ₽ с переключением комплектаций",
        "Фотогалереи экстерьера, парной, помывочной и печей без стоковых заглушек",
        "Подтянуты живые отзывы покупателей с 2ГИС и схема проезда на выставку",
      ],
      stack: ["HTML5 / CSS3", "Lenis Smooth Scroll", "GSAP ScrollTrigger", "Multi-Page Architecture"],
    },
    botanica: {
      kicker: "02 / SPECIALTY КОФЕЙНЯ · ЧЕЛЯБИНСК",
      title: "Botanica Coffee",
      briefTopic: "Сайты и каталоги с 3D и моушном",
      demoUrl: "./demos/botanica-coffee/",
      summary:
        "Editorial-витрина городской кофейни на 56 реальных позиций бара и десертов. Главная фишка — конструктор предзаказа «Заберу по пути», подбор напитка по вкусу и живая Canvas-анимация 60 FPS без комиссий агрегаторов доставки.",
      views: [
        { label: "Первый экран и Canvas-сцена", src: "./img/cases/botanica_desktop.jpg" },
        { label: "Конструктор «Заберу по пути»", src: "./img/cases/botanica_builder.jpg" },
        { label: "Меню — 56 позиций", src: "./img/cases/botanica_menu.jpg" },
      ],
      features: [
        "Полный каталог из 56 позиций с реальными граммовками, объёмами и ценами",
        "Конструктор заказа «Заберу по пути» с расчётом итога без абонплаты за конструкторы",
        "Живая 60 FPS Canvas-сцена с зёрнами на первом экране",
        "Интеграция рейтинга 4.7★ с Яндекс Карт и точной карты входа",
      ],
      stack: ["Editorial UI", "60 FPS Canvas", "Order Builder", "Zero Monthly Fee"],
    },
    sauber: {
      kicker: "03 / ДЕТЕЙЛИНГ-ЦЕНТР · ПРОСПЕКТ ПОБЕДЫ",
      title: "Sauber Auto",
      briefTopic: "Сайты и каталоги с 3D и моушном",
      demoUrl: "./demos/sauber-auto/",
      summary:
        "Инженерный уход за кузовом и салоном для детейлинг-мойки на пр. Победы, 285Б: интерактивные слайдеры «До и после», 8 программ ухода (полировка, защита Soft99, кожа Crema Pelle, шиномонтаж), реальные фото работ и запись в WhatsApp.",
      views: [
        { label: "Первый экран", src: "./img/cases/sauber_hero.jpg" },
        { label: "Слайдер «До и после»", src: "./img/cases/sauber_before_after.jpg" },
        { label: "8 программ ухода", src: "./img/cases/sauber_services.jpg" },
      ],
      features: [
        "Интерактивные слайдеры «До и после» на комплексной мойке и полировке кузова",
        "Каталог из 8 программ ухода с фильтрацией, временем работ и реальными фото",
        "Подбор программы под запрос, калькулятор услуг и живые отзывы",
        "Предзаполненная запись в тёплый бокс через WhatsApp и телефон в один клик",
      ],
      stack: ["Editorial Dark UI", "Before / After Slider", "Interactive Catalog", "WhatsApp Flow"],
    },
    auren: {
      kicker: "04 / АРХИТЕКТУРА И СТРОИТЕЛЬСТВО · КОНЦЕПТ",
      title: "Auren Frame",
      briefTopic: "Сайты и каталоги с 3D и моушном",
      demoUrl: "./demos/auren-frame/",
      summary:
        "Премиальный сайт загородного строительства в эстетике Dark Architectural Glass: глубокий обсидиановый фон, сверхлёгкая типографика Manrope 200/300, матовые стеклянные карточки метрик, фильтры домов, 3D-планировка и калькулятор комплектаций.",
      views: [
        { label: "Первый экран · Dark Glass UI", src: "./img/cases/auren_desktop.png" },
        { label: "3D-планировка дома", src: "./img/cases/auren_floorplan.jpg", pos: "center" },
        { label: "Каталог проектов и смет", src: "./img/cases/auren_project.jpg", pos: "center" },
      ],
      features: [
        "Эстетика Dark Architectural Glass: матовые карточки backdrop-filter и тонкие линии 1px",
        "Фильтрация каталога проектов и шторка выбора комплектаций и сметы",
        "Интерактивная 3D-планировка помещений с таблицей площадей",
        "Плавный инерционный скролл Lenis и полная адаптация под мобильные экраны",
      ],
      stack: ["Dark Glass UI", "Manrope 200/300", "Interactive Floorplan", "Responsive Grid"],
    },
    vpn: {
      kicker: "05 / КОММЕРЧЕСКИЙ ПРОДУКТ ПОД КЛЮЧ",
      title: "VPN-сервис под ключ",
      briefTopic: "VPN-сервис или интеграция",
      summary:
        "Готовая инфраструктура собственного коммерческого VPN-сервиса: настройка серверов на WireGuard и VLESS Reality, автоматическая выдача конфигов и QR-кодов после оплаты, биллинг в рублях (СБП/карты) и криптовалюте / Telegram Stars.",
      views: [],
      features: [
        "Развёртывание мульти-локаций (Нидерланды, Финляндия, Германия, США) с мониторингом пинга",
        "Протоколы WireGuard и VLESS (Xray) с высокой скоростью и обходом блокировок",
        "Личный кабинет прямо в Telegram-боте и Mini App: продление, рефералка, выдача ключей",
        "Приём оплат в ₽ (СБП, карты РФ) и $ (USDT, TON, Telegram Stars) полностью автоматически",
      ],
      stack: ["WireGuard / VLESS", "Telegram Bot & Mini App", "VPS Automation", "Billing ₽ / $"],
    },
    wheels: {
      kicker: "06 / КОЛЁСНАЯ СТУДИЯ И ДЕТЕЙЛИНГ · 6 СТРАНИЦ",
      title: "Ремонт колес · Studio",
      briefTopic: "Сайты и каталоги с 3D и моушном",
      demoUrl: "./demos/remont-koles-chel/",
      summary:
        "Многостраничный сайт-витрина колёсной мастерской в светлой Awwwards Bento-эстетике: 12 операций с прозрачными таблицами фиксированных цен, интерактивная анатомия реального литого диска, калькулятор тарифа с живым расчётом, сравнение стендовой правки с ударной и фирменный нижний док с катящимся колесом.",
      views: [
        { label: "Первый экран · Light Bento UI", src: "./img/cases/wheels_hero.jpg" },
        { label: "Интерактивная анатомия диска", src: "./img/cases/wheels_anatomy.jpg" },
        { label: "Сравнение технологий и калькулятор", src: "./img/cases/wheels_calculator.jpg" },
      ],
      features: [
        "Интерактивная анатомия реального литого диска с 5 калиброванными зонами диагностики и разбором технологии",
        "Сравнение «после кувалды / стендовая гидравлика» и интерактивный калькулятор тарифа с мгновенным расчётом",
        "Скролл-переход со спорткаром в профиль (GSAP ScrollTrigger) и нижняя док-панель с катящимся колесом прогресса",
        "6 связанных страниц, подробные прайс-таблицы без расплывчатых формулировок, FAQ и карта проезда без рекламы",
      ],
      stack: ["Light Bento UI", "GSAP ScrollTrigger", "Lenis Smooth Scroll", "6-Page Architecture"],
    },
  };

  /* ========================================================================
     PROCESS STAGES DATA ("ОТ ИДЕИ ДО ЗАПУСКА")
     ======================================================================== */
  const PROCESS_STAGES = [
    {
      windowTitle: "Разбор задачи",
      render() {
        return `
          <div>
            <h3 class="stage-heading">Фиксируем цель, бюджет и точку входа клиента</h3>
            <p class="stage-lead">
              Короткая переписка или 15-минутный разбор: определяем, что именно принесёт вам заявки —
              витрина с WebGL, бот или Mini App внутри Telegram.
            </p>
            <div class="stage-checklist">
              <div class="stage-check-row">
                <span>1. Аудит текущих продаж и портрета клиента</span>
                <span class="stage-check-tag">ГОТОВО</span>
              </div>
              <div class="stage-check-row">
                <span>2. Сценарий заявки: Telegram / WhatsApp / Оплата</span>
                <span class="stage-check-tag">ИНТЕГРАЦИЯ</span>
              </div>
              <div class="stage-check-row">
                <span>3. Фиксированная стоимость и срок без скрытых доплат</span>
                <span class="stage-check-tag">ДОГОВОРЁННОСТЬ</span>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      windowTitle: "Прототип за 2 дня",
      render() {
        return `
          <div>
            <h3 class="stage-heading">Единый рабочий прототип — сразу под десктоп и смартфон</h3>
            <p class="stage-lead">
              Полная кроссплатформенность без отдельных урезанных версий: один адаптивный интерфейс
              одинаково чисто открывается на широких мониторах, ноутбуках и телефонах.
            </p>
            <div class="stage-crossplatform">
              <div class="cross-browser">
                <div class="cross-browser-bar">
                  <div class="cross-dots"><span></span><span></span><span></span></div>
                </div>
                <img
                  src="./img/cases/botanica_desktop.jpg"
                  alt="Кроссплатформенный макет на компьютере"
                  class="cross-browser-img"
                />
              </div>
              <div class="cross-phone">
                <img
                  src="./img/cases/botanica_mobile.jpg"
                  alt="Кроссплатформенный макет на телефоне"
                />
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      windowTitle: "Разработка и интеграции",
      render() {
        return `
          <div>
            <h3 class="stage-heading">Подключаю заявки в Telegram, WhatsApp и онлайн-оплату</h3>
            <p class="stage-lead">
              Все обращения с сайта мгновенно приходят вам в мессенджер. Если проекту нужен
              приём оплат, бот или автоматическая выдача доступов — подключаю под задачу.
            </p>
            <div class="stage-pipeline">
              <div class="stage-pipe-card">
                <span class="stage-pipe-num">01</span>
                <div class="stage-pipe-body">
                  <strong>Заявка с сайта</strong>
                  <span>Клиент выбирает услугу и оставляет контакты за 15 секунд</span>
                </div>
              </div>
              <div class="stage-pipe-card">
                <span class="stage-pipe-num">02</span>
                <div class="stage-pipe-body">
                  <strong>Сразу в Telegram / WhatsApp</strong>
                  <span>Заявка прилетает вам в мессенджер без задержек</span>
                </div>
              </div>
              <div class="stage-pipe-card">
                <span class="stage-pipe-num">03</span>
                <div class="stage-pipe-body">
                  <strong>Оплата и бот (по задаче)</strong>
                  <span>Приём СБП/карт или автовыдача доступов, если нужно проекту</span>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      windowTitle: "Запуск под ключ",
      render() {
        return `
          <div>
            <h3 class="stage-heading">Запускаю готовый сайт под ключ — без головной боли с техникой</h3>
            <p class="stage-lead">
              Сам подключаю домен, хостинг и защиту HTTPS, проверяю сайт на телефонах и отдаю
              полностью готовую рабочую ссылку. Вам остаётся только раз в год продлевать домен и хостинг.
            </p>
            <div class="stage-metrics-grid">
              <div class="stage-stat-card">
                <span class="stage-stat-num stage-stat-num--red">Под ключ</span>
                <span class="stage-stat-label">Готовый сайт работает на вашем домене</span>
              </div>
              <div class="stage-stat-card">
                <span class="stage-stat-num">1 раз в год</span>
                <span class="stage-stat-label">Остаётся только продлить домен и хостинг</span>
              </div>
              <div class="stage-stat-card">
                <span class="stage-stat-num">HTTPS</span>
                <span class="stage-stat-label">Замочек безопасности и аналитика настроены</span>
              </div>
              <div class="stage-stat-card">
                <span class="stage-stat-num">Ваши права</span>
                <span class="stage-stat-label">Доступы и резервная копия файлов у вас</span>
              </div>
            </div>
          </div>
        `;
      },
    },
  ];

  /* ========================================================================
     1. CORE MOTION STACK & CONTINUOUS FEED SCROLL WITH CALM SEAM WAVES
     ======================================================================== */
  function isOverlayOpen() {
    return Boolean(
      document.querySelector(".modal-backdrop.is-open") ||
        document.querySelector(".mobile-drawer.is-open")
    );
  }

  function initMotionAndScroll() {
    if (window.StudioStack) {
      window.StudioStack.init({
        lerp: 0.085,
        wheelMultiplier: 1.0,
        autoMotion: false,
      });
    }

    const g = window.gsap;
    const ST = window.ScrollTrigger;

    // Header signature draws immediately on load
    const headerSig = document.querySelector(".signature-svg--header");
    if (headerSig) {
      requestAnimationFrame(() => headerSig.classList.add("is-drawn"));
    }

    // Hero staggered reveal
    const heroAnims = document.querySelectorAll("[data-hero-anim]");
    if (g && heroAnims.length && !prefersReduced) {
      g.fromTo(
        heroAnims,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: window.StudioStack?.CustomEase ? "editorial" : "power3.out",
          delay: 0.14,
          clearProps: "transform",
        }
      );
    }

    window.__heroScrollProgress = 0;

    // Clear stale reveal flags before binding all feed reveals
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      delete el.dataset.studioRevealBound;
    });
    if (window.StudioStack) {
      window.StudioStack.staggerReveals("[data-reveal]", {
        y: 24,
        duration: 0.68,
        stagger: 0.07,
      });
    }

    const header = document.getElementById("site-header");
    const acts = Array.from(document.querySelectorAll(".world-act"));

    function setHeaderTheme(theme) {
      if (header && theme) {
        header.dataset.theme = theme;
      }
    }

    if (g && ST) {
      // Hero 3D camera & curved filmstrip depth on continuous vertical scroll
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        ST.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            window.__heroScrollProgress = self.progress;
          },
        });
      }

      // Flagship parallax image
      const flagshipImg = document.querySelector(".parallax-media");
      if (flagshipImg && !prefersReduced) {
        g.fromTo(
          flagshipImg,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".case-card--flagship",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Footer signature draw-on when reaching finale
      const footerEl = document.getElementById("site-footer");
      const footerSig = document.querySelector(".signature-svg--footer");
      if (footerEl && footerSig) {
        ST.create({
          trigger: footerEl,
          start: "top 90%",
          once: true,
          onEnter: () => footerSig.classList.add("is-drawn"),
        });
      }

      // Adaptive header contrast across all acts (symmetrical down & up)
      acts.forEach((actEl) => {
        const theme = actEl.dataset.theme || "dark";
        ST.create({
          trigger: actEl,
          start: "top 78px",
          end: "bottom 78px",
          onEnter: () => setHeaderTheme(theme),
          onEnterBack: () => setHeaderTheme(theme),
        });
      });

      // Non-blocking calm FBM wave ribbon across major contrast seams (symmetrical at 50% vh)
      let lastWaveKey = "";
      let lastWaveAt = 0;
      function triggerSeamWave(dir, mode = 0, selector = "") {
        if (prefersReduced || isOverlayOpen()) return;
        const now = performance.now();
        const key = `${selector}:${dir}`;
        if (key === lastWaveKey && now - lastWaveAt < 260) return;
        lastWaveKey = key;
        lastWaveAt = now;
        if (window.PortfolioInk && typeof window.PortfolioInk.playWave === "function") {
          window.PortfolioInk.playWave({ mode, dir, duration: 0.78 });
        }
      }

      const seamDefs = [
        { selector: "#works", mode: 0 },
        { selector: "#services", mode: 1 },
        { selector: "#contact", mode: 2 },
      ];

      seamDefs.forEach(({ selector, mode }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        ST.create({
          trigger: el,
          start: "top 50%",
          onEnter: () => triggerSeamWave(1, mode, selector),
          onLeaveBack: () => triggerSeamWave(-1, mode, selector),
        });
      });

      ST.refresh();
      window.addEventListener("load", () => ST.refresh(), { once: true });
    }

    // Smooth continuous anchor navigation via Lenis (never locks scroll)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        closeMobileDrawer();

        const offset = href === "#hero" ? 0 : -74;
        if (window.StudioStack?.lenis) {
          window.StudioStack.lenis.scrollTo(target, { offset, duration: 1.05 });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      });
    });
  }

  /* ========================================================================
     2. 3D HOVER TILT ON CASE CARDS (DESKTOP FINE POINTER)
     ======================================================================== */
  function initTiltCards() {
    if (prefersReduced) return;
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        // Keep VPN controls flat and effortless when hovering inside the live widget
        if (e.target.closest("[data-stop-modal]")) {
          card.style.transform = "";
          return;
        }
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
        const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

        const rx = (0.5 - py) * 5.2;
        const ry = (px - 0.5) * 6.0;

        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ========================================================================
     3. LIVE INTERACTIVE VPN WIDGET (CASE 05)
     ======================================================================== */
  function initVpnWidget() {
    const widget = document.getElementById("vpn-widget");
    if (!widget) return;

    const statusText = document.getElementById("vpn-status-text");
    const connectBtn = document.getElementById("vpn-connect-btn");
    const powerLabel = document.getElementById("vpn-power-label");
    const pingEl = document.getElementById("vpn-ping");
    const protoEl = document.getElementById("vpn-proto-readout");
    const sessionLabel = document.getElementById("vpn-session-label");
    const sessionValue = document.getElementById("vpn-session-value");
    const priceEl = document.getElementById("vpn-price");
    const payMethodsEl = document.getElementById("vpn-pay-methods");

    const state = {
      status: "idle", // idle | connecting | connected
      location: "Нидерланды",
      code: "AMS",
      basePing: 24,
      protocol: "WireGuard",
      currency: "RUB",
      seconds: 0,
      timerId: null,
      connectTimeout: null,
    };

    function formatDuration(totalSec) {
      const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
      const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
      const s = String(totalSec % 60).padStart(2, "0");
      return `${h}:${m}:${s}`;
    }

    function stopTimers() {
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      if (state.connectTimeout) {
        clearTimeout(state.connectTimeout);
        state.connectTimeout = null;
      }
    }

    function syncUI() {
      widget.classList.toggle("is-connecting", state.status === "connecting");
      widget.classList.toggle("is-connected", state.status === "connected");
      connectBtn.setAttribute("aria-pressed", String(state.status === "connected"));

      protoEl.textContent = state.protocol;

      if (state.status === "idle") {
        statusText.textContent = "Готов к подключению";
        powerLabel.textContent = "Подключиться";
        pingEl.textContent = `${state.basePing} мс`;
        sessionLabel.textContent = "ЛОКАЦИЯ";
        sessionValue.textContent = state.location;
      } else if (state.status === "connecting") {
        statusText.textContent = `Рукопожатие ${state.protocol}...`;
        powerLabel.textContent = "Подключение...";
        sessionLabel.textContent = "СЕРВЕР";
        sessionValue.textContent = `${state.location} · ${state.code}`;
      } else {
        statusText.textContent = `Защищено · ${state.location} (${state.code})`;
        powerLabel.textContent = "Отключиться";
        sessionLabel.textContent = "СЕССИЯ";
        sessionValue.textContent = formatDuration(state.seconds);
      }

      if (state.currency === "RUB") {
        priceEl.textContent = "290 ₽ / мес";
        payMethodsEl.textContent = "СБП · Карты РФ · Автовыдача ключа";
      } else {
        priceEl.textContent = "$3.50 / mo";
        payMethodsEl.textContent = "USDT · TON · Telegram Stars";
      }
    }

    connectBtn.addEventListener("click", () => {
      if (state.status === "idle") {
        stopTimers();
        state.status = "connecting";
        syncUI();
        state.connectTimeout = setTimeout(() => {
          state.status = "connected";
          state.seconds = 0;
          syncUI();
          state.timerId = setInterval(() => {
            state.seconds += 1;
            const jitter = Math.floor(Math.random() * 3) - 1;
            pingEl.textContent = `${Math.max(12, state.basePing + jitter)} мс`;
            sessionValue.textContent = formatDuration(state.seconds);
          }, 1000);
        }, 420);
      } else {
        stopTimers();
        state.status = "idle";
        state.seconds = 0;
        syncUI();
      }
    });

    widget.querySelectorAll("[data-loc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        widget.querySelectorAll("[data-loc]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.location = btn.dataset.loc;
        state.code = btn.dataset.code;
        state.basePing = Number(btn.dataset.ping) || 24;
        pingEl.textContent = `${state.basePing} мс`;
        syncUI();
      });
    });

    widget.querySelectorAll("[data-vpn-proto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        widget.querySelectorAll("[data-vpn-proto]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.protocol = btn.dataset.vpnProto;
        syncUI();
      });
    });

    widget.querySelectorAll("[data-currency]").forEach((btn) => {
      btn.addEventListener("click", () => {
        widget.querySelectorAll("[data-currency]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.currency = btn.dataset.currency;
        syncUI();
      });
    });

    syncUI();
  }

  /* ========================================================================
     4. INTERACTIVE 4-STEP AUTO-ADVANCING HOTBAR ("ОТ ИДЕИ ДО ЗАПУСКА")
     ======================================================================== */
  function initProcessInteractive() {
    const range = document.getElementById("process-range");
    const counter = document.getElementById("process-counter");
    const progressFill = document.getElementById("process-progress-fill");
    const stageEl = document.getElementById("process-stage");
    const windowTitleEl = document.getElementById("stage-window-title");
    const tabs = Array.from(document.querySelectorAll(".process-tab"));
    const tabBars = tabs.map((t) => t.querySelector(".process-tab-bar"));

    if (!stageEl || !tabs.length) return;

    const STEP_DURATION = 9000;
    let currentIdx = -1;
    let stepElapsed = 0;
    let lastTime = performance.now();
    let processInView = !("IntersectionObserver" in window);

    const processSection = document.getElementById("process");
    if (processSection && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            processInView = entry.isIntersecting;
            if (entry.isIntersecting) {
              lastTime = performance.now();
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(processSection);
    }

    function selectStep(idx, resetTimer = true) {
      const clamped = Math.max(0, Math.min(PROCESS_STAGES.length - 1, Number(idx) || 0));
      if (resetTimer) stepElapsed = 0;
      if (clamped === currentIdx) return;
      currentIdx = clamped;

      const stage = PROCESS_STAGES[clamped];

      tabs.forEach((tab, i) => {
        const active = i === clamped;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        if (!active && tabBars[i]) {
          tabBars[i].style.transform = "scaleX(0)";
        }
      });

      if (range) range.value = String(clamped);
      if (counter) counter.textContent = `0${clamped + 1} / 0${PROCESS_STAGES.length}`;
      if (windowTitleEl) windowTitleEl.textContent = stage.windowTitle;

      stageEl.innerHTML = stage.render();
      if (typeof stage.onMount === "function") {
        stage.onMount(stageEl);
      }
      if (window.gsap && !prefersReduced) {
        window.gsap.fromTo(
          stageEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", clearProps: "transform" }
        );
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectStep(tab.dataset.step, true));
    });

    if (range) {
      range.addEventListener("input", (e) => selectStep(e.target.value, true));
    }

    selectStep(0, true);

    // Continuous smooth hotbar auto-advancement (~9s per step, NEVER pauses on mouse hover)
    function tick(now) {
      const dt = Math.min(now - lastTime, 120);
      lastTime = now;

      if (!prefersReduced && processInView && !isOverlayOpen()) {
        stepElapsed += dt;
        if (stepElapsed >= STEP_DURATION) {
          stepElapsed = 0;
          selectStep((currentIdx + 1) % PROCESS_STAGES.length, false);
        }
      }

      const frac = prefersReduced ? 1 : Math.min(stepElapsed / STEP_DURATION, 1);
      if (progressFill) {
        const overallPct = ((currentIdx + frac) / PROCESS_STAGES.length) * 100;
        progressFill.style.width = `${overallPct.toFixed(2)}%`;
      }
      if (tabBars[currentIdx]) {
        tabBars[currentIdx].style.transform = `scaleX(${frac.toFixed(4)})`;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ========================================================================
     5. CASE STUDY MODAL & QUICK BRIEF MODAL
     ======================================================================== */
  const caseModal = document.getElementById("case-modal");
  const caseModalBody = document.getElementById("case-modal-body");
  const briefModal = document.getElementById("brief-modal");

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    const dialog = modalEl.querySelector(".modal-dialog");
    if (window.StudioStack) window.StudioStack.lockScroll(dialog);
  }

  function closeLightbox() {
    const lb = document.getElementById("case-lightbox");
    if (!lb || !lb.classList.contains("is-open")) return false;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    return true;
  }

  function getOrCreateLightbox() {
    let lb = document.getElementById("case-lightbox");
    if (lb) return lb;

    lb = document.createElement("div");
    lb.id = "case-lightbox";
    lb.className = "case-lightbox";
    lb.setAttribute("aria-hidden", "true");
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `
      <div class="case-lightbox-inner">
        <button type="button" class="case-lightbox-close" aria-label="Закрыть фото">✕</button>
        <img class="case-lightbox-img" src="" alt="" />
        <p class="case-lightbox-caption"></p>
      </div>
    `;
    document.body.appendChild(lb);

    const closeBtn = lb.querySelector(".case-lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    return lb;
  }

  function openLightbox(src, alt, caption) {
    const lb = getOrCreateLightbox();
    const img = lb.querySelector(".case-lightbox-img");
    const cap = lb.querySelector(".case-lightbox-caption");
    if (img) {
      img.src = src;
      img.alt = alt || "";
    }
    if (cap) cap.textContent = caption || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeAllModals() {
    closeLightbox();
    [caseModal, briefModal].forEach((m) => {
      if (!m) return;
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    if (window.StudioStack) window.StudioStack.unlockScroll();
  }

  function openCaseModal(caseKey) {
    const data = CASES_DATA[caseKey];
    if (!data || !caseModal || !caseModalBody) return;

    const viewsHtml = data.views.length
      ? `
        <div class="case-modal-gallery">
          ${data.views
            .map(
              (v, i) => `
                <button
                  type="button"
                  class="case-shot ${i === 0 ? "case-shot--lead" : ""}"
                  data-zoom-src="${v.src}"
                  data-zoom-alt="${data.title} — ${v.label}"
                  data-zoom-caption="0${i + 1} · ${v.label}"
                  aria-label="Увеличить: ${data.title} — ${v.label}"
                >
                  <img
                    src="${v.src}"
                    alt="${data.title} — ${v.label}"
                    ${v.pos ? `style="object-position: ${v.pos};"` : ""}
                  />
                  <span class="case-shot-caption">
                    <span class="case-shot-num">0${i + 1}</span>
                    <span>${v.label}</span>
                  </span>
                </button>
              `
            )
            .join("")}
        </div>
      `
      : `
        <div class="vpn-modal-cards">
          <div class="vpn-modal-card">
            <span class="vpn-modal-num">01</span>
            <h4>Мульти-локации</h4>
            <p>AMS · HEL · FRA · NYC — быстрые ноды на WireGuard и VLESS Reality с мониторингом пинга.</p>
          </div>
          <div class="vpn-modal-card">
            <span class="vpn-modal-num">02</span>
            <h4>Личный кабинет</h4>
            <p>Telegram Bot &amp; Mini App — мгновенная выдача ключей, QR-кодов, продление и рефералка.</p>
          </div>
          <div class="vpn-modal-card">
            <span class="vpn-modal-num">03</span>
            <h4>Авто-биллинг</h4>
            <p>Приём оплат в ₽ (СБП и карты РФ) и $ (USDT, TON, Telegram Stars) без ручной рутины.</p>
          </div>
        </div>
      `;

    caseModalBody.innerHTML = `
      <span class="case-modal-kicker">${data.kicker}</span>
      <h3 class="case-modal-title" id="case-modal-title">${data.title}</h3>
      <p class="case-modal-summary">${data.summary}</p>
      ${viewsHtml}
      <div class="case-modal-grid">
        <div>
          <h4 class="case-modal-subtitle">Что реализовано</h4>
          <ul class="case-modal-list">
            ${data.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4 class="case-modal-subtitle">Стек и подход</h4>
          <div class="case-tags case-tags--dark" style="margin-bottom: 20px;">
            ${data.stack.map((s) => `<span>${s}</span>`).join("")}
          </div>
          <div class="case-modal-actions">
            ${
              data.demoUrl
                ? `<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-full"><span>Открыть живой сайт</span><span aria-hidden="true">↗</span></a>`
                : ""
            }
            <button
              type="button"
              class="btn btn-primary btn-full"
              data-jump-brief="${data.briefTopic}"
            >
              <span>Хочу похожий проект</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    `;

    caseModalBody.querySelectorAll(".case-shot").forEach((shot) => {
      shot.addEventListener("click", () => {
        openLightbox(
          shot.dataset.zoomSrc,
          shot.dataset.zoomAlt,
          shot.dataset.zoomCaption
        );
      });
    });

    const jumpBtn = caseModalBody.querySelector("[data-jump-brief]");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        closeAllModals();
        openBriefModal(jumpBtn.dataset.jumpBrief);
      });
    }

    openModal(caseModal);
  }

  /* Brief Modal State + Telegram Draft Builder */
  const briefState = {
    topic: "Сайты и каталоги с 3D и моушном",
    budget: "от 25 000 ₽",
  };

  function updateBriefDraft() {
    const nameInput = document.getElementById("brief-name");
    const nicheInput = document.getElementById("brief-niche");
    const detailsInput = document.getElementById("brief-details");
    const previewEl = document.getElementById("brief-draft-preview");
    const tgLinkEl = document.getElementById("brief-tg-link");
    const maxLinkEl = document.getElementById("brief-max-link");

    if (!previewEl || !tgLinkEl) return;

    const name = nameInput?.value.trim() || "не указано";
    const niche = nicheInput?.value.trim() || "не указана";
    const details = detailsInput?.value.trim() || "Хочу обсудить прототип за 2 дня и сроки запуска.";

    const text = [
      "Привет, Egor! Хочу обсудить проект:",
      `• Направление: ${briefState.topic}`,
      `• Бюджет: ${briefState.budget}`,
      `• Имя: ${name}`,
      `• Ниша / проект: ${niche}`,
      `• Задача: ${details}`,
    ].join("\n");

    previewEl.textContent = text;
    tgLinkEl.href = `${TG_BASE_URL}?text=${encodeURIComponent(text)}`;
    if (maxLinkEl) {
      maxLinkEl.href = MAX_BASE_URL;
    }
  }

  function openBriefModal(preselectedTopic) {
    if (preselectedTopic) {
      briefState.topic = preselectedTopic;
      document.querySelectorAll("#brief-topic-pills .brief-pill").forEach((pill) => {
        pill.classList.toggle("is-active", pill.dataset.topic === preselectedTopic);
      });
    }
    updateBriefDraft();
    openModal(briefModal);
  }

  function initModalsAndDrawer() {
    // Open Case Modal when clicking case cards (ignoring interactive widget inside Case 05)
    document.querySelectorAll("[data-case]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        openCaseModal(card.dataset.case);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("[data-stop-modal]")) return;
          e.preventDefault();
          openCaseModal(card.dataset.case);
        }
      });
    });

    document.querySelectorAll("[data-open-case]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCaseModal(btn.dataset.openCase);
      });
    });

    // Open Brief Modal buttons
    document.querySelectorAll("[data-open-brief]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobileDrawer();
        openBriefModal(btn.dataset.briefTopic || "");
      });
      if (btn.getAttribute("role") === "button") {
        btn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            closeMobileDrawer();
            openBriefModal(btn.dataset.briefTopic || "");
          }
        });
      }
    });

    // Brief pill selectors
    document.querySelectorAll("#brief-topic-pills .brief-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#brief-topic-pills .brief-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        briefState.topic = pill.dataset.topic;
        updateBriefDraft();
      });
    });

    document.querySelectorAll("#brief-budget-pills .brief-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#brief-budget-pills .brief-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        briefState.budget = pill.dataset.budget;
        updateBriefDraft();
      });
    });

    ["brief-name", "brief-niche", "brief-details"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateBriefDraft);
    });

    const copyBtn = document.getElementById("brief-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const preview = document.getElementById("brief-draft-preview");
        if (!preview) return;
        try {
          await navigator.clipboard.writeText(preview.textContent);
          copyBtn.textContent = "Скопировано ✓";
          setTimeout(() => (copyBtn.textContent = "Скопировать"), 1800);
        } catch {
          copyBtn.textContent = "Выделите текст";
        }
      });
    }

    const maxLinkEl = document.getElementById("brief-max-link");
    if (maxLinkEl) {
      maxLinkEl.addEventListener("click", () => {
        const preview = document.getElementById("brief-draft-preview");
        if (preview && navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(preview.textContent).catch(() => {});
        }
      });
    }

    // Close modals
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });

    [caseModal, briefModal].forEach((backdrop) => {
      if (!backdrop) return;
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (closeLightbox()) return;
        closeAllModals();
        closeMobileDrawer();
      }
    });

    // Burger mobile drawer
    const burger = document.getElementById("burger-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (burger && drawer) {
      burger.addEventListener("click", () => {
        const next = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", next);
        drawer.setAttribute("aria-hidden", String(!next));
        burger.classList.toggle("is-open", next);
        burger.setAttribute("aria-expanded", String(next));
      });
    }

    updateBriefDraft();
  }

  function closeMobileDrawer() {
    const burger = document.getElementById("burger-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!burger || !drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  function boot() {
    initMotionAndScroll();
    initTiltCards();
    initVpnWidget();
    initProcessInteractive();
    initModalsAndDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
