import * as THREE from 'three';

const WHATSAPP_NUMBER = '79090811313';
const REVIEWS_2GIS_URL = 'https://2gis.ru/chelyabinsk/firm/70000001028680238/tab/reviews';

/* ==========================================================================
   ПРОВЕРЕННЫЕ ДАННЫЕ SAUBER AUTO (ЧЕЛЯБИНСК, ПР. ПОБЕДЫ, 285Б)
   ========================================================================== */
const COMPARE_IMAGE_PATHS = [
  './img/real/compare_wash_before.jpg',
  './img/real/bay_camry_led.jpg',
  './img/real/compare_gloss_before.jpg',
  './img/real/macro_hydro_beads.jpg',
];

const PROTOCOL_CHAPTERS = {
  bays: {
    photo: './img/real/detailer_audi_a6.jpg',
    caption: 'Ручной контроль порогов, арок и сложных зон кузова при ярком свете в тёплом боксе.',
  },
  chemistry: {
    photo: './img/real/chemistry_soft99.jpg',
    caption: 'Японский фторполимер Soft99 Fusso Coat 12M и итальянский крем Crema Pelle для матовой кожи.',
  },
  lounge: {
    photo: './img/real/lounge_loft.jpg',
    caption: 'Кирпичный лофт с кожаным диваном, кофе-машиной, ТВ, игровой приставкой и Wi-Fi.',
  },
  tires: {
    photo: './img/real/tire_service_wrench.jpg',
    caption: 'Колёсный пост, сезонная переобувка, ремонт проколов, а также мойка грузовиков и катеров.',
  },
};

const SERVICES = [
  {
    id: 'complex-wash',
    category: 'wash',
    categoryLabel: 'Мойка',
    title: 'Комплексная мойка автомобиля',
    priceLabel: 'от 1 300 ₽',
    durationLabel: '50–65 мин',
    photo: './img/real/bay_camry_led.jpg',
    summary: 'Кузов, проёмы, пороги, коврики, пылесос салона, влажная уборка пластика и стёкол.',
    steps: [
      'Предварительная бесконтактная пена с выдержкой по типу загрязнения',
      'Деликатная ручная фаза кузова, дверных проёмов, порогов и колёс',
      'Пылесос салона, чистка ковриков, панели и стёкол без разводов',
      'Финишная турбосушка воздухом и мягкой микрофиброй',
    ],
    tech: 'Контролируемая автохимия, мягкая микрофибра 600 GSM, продувка зеркал и замков сжатым воздухом.',
    story: 'Основной сценарий в Sauber Auto: за час машина становится чистой внутри и снаружи, пока вы отдыхаете в тёплом лофте с кофе и ТВ.',
  },
  {
    id: 'body-wash',
    category: 'wash',
    categoryLabel: 'Мойка',
    title: 'Мойка кузова (бесконтактная / ручная)',
    priceLabel: 'от 270 ₽',
    durationLabel: '20–30 мин',
    photo: './img/real/bay_rav4_green.jpg',
    summary: 'Оперативный смыв дорожного налёта, соли, арок и колёсных дисков на одном из 4 постов.',
    steps: [
      'Сбив реагентов и песка аппаратом высокого давления',
      'Бесконтактный состав или бережная ручная мойка по выбору',
      'Промывка арок, порогов и спиц колёсных дисков',
      'Досушка и осмотр результата под LED-светом',
    ],
    tech: 'Аппараты высокого давления, деликатный шампунь, мягкие полотенца для кузова.',
    story: 'Удобно заехать по пути по проспекту Победы — в отзывах клиенты также хвалят аккуратное чернение резины.',
  },
  {
    id: 'light-polish',
    category: 'polish',
    categoryLabel: 'Полировка и защита',
    title: 'Полировка кузова',
    priceLabel: 'от 3 000 ₽',
    durationLabel: '2–6 ч',
    photo: './img/real/gloss_mercedes_rear.jpg',
    summary: 'Лёгкая освежающая и восстановительная полировка: убираем парковочные притёртости и паутину.',
    steps: [
      'Глубокая мойка и очистка ЛКП от битума и дорожных вкраплений',
      'Осмотр глубины рисок под инспекционным LED-светом',
      'Полировка орбитальной машинкой с подбором связки паста-круг',
      'Обезжиривание и проверка глянца без голограмм',
    ],
    tech: 'Многошаговые полировальные пасты, мягкие круги, инспекционный свет.',
    story: 'Убираем притёртости дверей и бамперов без перекраса — цену честно согласуем на месте до начала работ.',
  },
  {
    id: 'hydro-protection',
    category: 'polish',
    categoryLabel: 'Полировка и защита',
    title: 'Защита кузова · Soft99, керамика и Антидождь',
    priceLabel: 'по осмотру',
    durationLabel: '1.5–4 ч',
    photo: './img/real/macro_hydro_beads.jpg',
    summary: 'Японский воск Soft99 Fusso Coat, жидкое стекло, керамика и «Антидождь» на полусферу.',
    steps: [
      'Двухфазная подготовка и глубокое обезжиривание лака',
      'Нанесение защитного слоя Soft99 Fusso Coat или керамики',
      'Располировка до оптической прозрачности и глубокого блеска',
      'По желанию — гидрофобное покрытие «Антидождь» на стёкла',
    ],
    tech: 'Японский фторполимер Soft99 Fusso Coat 12 Months, кварцевые составы, фторполимер для стекла.',
    story: 'Снижает прилипание уральских реагентов зимой и улучшает видимость в сильный дождь на скорости.',
  },
  {
    id: 'leather-care',
    category: 'interior',
    categoryLabel: 'Салон и кожа',
    title: 'Химчистка и матовый уход за кожей',
    priceLabel: 'по осмотру',
    durationLabel: '2–5 ч',
    photo: './img/real/interior_infiniti_leather.jpg',
    summary: 'Чистка перфорированной кожи щёткой с натуральным ворсом и питание бальзамом Crema Pelle.',
    steps: [
      'Пенная очистка кожи пенообразователем Detail Leather Cleaner',
      'Проработка швов, перфорации и руля щёткой из конского волоса',
      'Нанесение итальянского защитного крема Crema Pelle',
      'Уход за пластиком консоли и дверных карт',
    ],
    tech: 'Detail Leather Cleaner, итальянский бальзам Crema Pelle, мягкие щётки с натуральным ворсом.',
    story: 'Возвращает коже заводскую матовость и эластичность без липкого блеска.',
  },
  {
    id: 'fabric-dryclean',
    category: 'interior',
    categoryLabel: 'Салон и кожа',
    title: 'Глубокая химчистка сидений и текстиля',
    priceLabel: 'по осмотру',
    durationLabel: '2–6 ч',
    photo: './img/real/interior_white_seats.jpg',
    summary: 'Локальная или полная химчистка: спасаем даже светлые сиденья, ковролин и потолок от пятен.',
    steps: [
      'Сухая уборка и оценка типа обивки и характера пятен',
      'Деликатная проработка сложных загрязнений энзимными составами',
      'Глубокое вытягивание грязи моющим экстрактором',
      'Просушка салона и проверка равномерности оттенка',
    ],
    tech: 'Моющий экстрактор, щадящие составы для светлого текстиля и велюра.',
    story: 'Именно чистку запущенных сидений чаще всего хвалят гости в реальных отзывах на 2ГИС.',
  },
  {
    id: 'engine-presale',
    category: 'polish',
    categoryLabel: 'Полировка и защита',
    title: 'Мойка двигателя и предпродажная подготовка',
    priceLabel: 'по согласованию',
    durationLabel: '1–3 ч',
    photo: './img/real/exterior_ford_gloss.jpg',
    summary: 'Бережный смыв моторного отсека, днища и комплексное приведение авто в порядок перед продажей.',
    steps: [
      'Защита критичных электронных разъёмов и воздухозаборников',
      'Растворение масляного налёта безопасными очистителями',
      'Аккуратный смыв и тщательная продувка всех контактов сухим воздухом',
      'Матовая консервация пластика под капотом и обновление кузова',
    ],
    tech: 'Диэлектрические очистители, кисти, сжатый воздух и матовый консервант.',
    story: 'Чистый подкапотный отсек и ухоженный кузов заметно ускоряют продажу автомобиля.',
  },
  {
    id: 'tire-and-fleet',
    category: 'special',
    categoryLabel: 'Шиномонтаж и спецтехника',
    title: 'Шиномонтаж, коммерция и мойка катеров',
    priceLabel: 'по габариту',
    durationLabel: '30–90 мин',
    photo: './img/real/tire_service_wrench.jpg',
    summary: 'Шиномонтажный пост на площадке комплекса, мойка коммерческого транспорта и водных катеров.',
    steps: [
      'Заезд в широкие ворота или обслуживание на уличном посту',
      'Сезонный шиномонтаж, проверка и устранение проколов, подкачка',
      'Смыв тормозной пыли и реагентов с дисков и арок',
      'Мойка грузовых авто и катеров по договорённости с мастером',
    ],
    tech: 'Шиномонтажный станок, ударный инструмент, высокие въездные ворота.',
    story: 'Редкое удобство на проспекте Победы: можно закрыть и сезонную переобувку, и мойку нестандартной техники.',
  },
];

const REVIEWS_2GIS = [
  {
    author: 'Антон',
    date: '10 ноября 2025',
    text: 'Отличная мойка! Заезжал на чистку сидений. Я думал их ничто не спасёт, но Дмитрий сказал, что это всё поправимо. Результатом очень доволен. Большое спасибо Дмитрию за его нелёгкий труд.',
  },
  {
    author: 'Максим Зайцев',
    date: '9 марта 2025',
    text: 'Заехал к мужикам на полировку двери — быстро договорились, сделали, цена соответствует договорённости, посоветовали, что лучше сделать в дальнейшем.',
  },
  {
    author: "Yu'Ricken",
    date: '25 ноября 2026',
    text: 'Отличная автомойка, всё делают быстро и на совесть. Приезжаю сюда мыть машину в зимний период. Рядом находится большой магазин — удобно совместить с покупками!',
  },
];

const VEHICLE_CLASSES = [
  { id: 'sedan', title: 'Седан / Хэтчбек', sub: 'Базовый класс кузова', isBase: true },
  { id: 'crossover', title: 'Кроссовер / Универсал', sub: 'Увеличенные арки и багажник', isBase: false },
  { id: 'suv', title: 'Внедорожник / Минивэн', sub: 'Большой объём кузова и салона', isBase: false },
  { id: 'commercial', title: 'Коммерческий / Катер', sub: 'Индивидуальные габариты', isBase: false },
];

const CONFIG_ADDONS = [
  {
    id: 'body-wash',
    title: 'Мойка кузова',
    priceLabel: 'от 270 ₽',
    priceType: 'фиксированный старт',
    fixedPrice: 270,
    minTime: 20,
    maxTime: 30,
    durLabel: '20–30 мин',
    includes: ['Сбив реагентов и песка АВД', 'Бесконтактная или ручная фаза', 'Арки, пороги и диски'],
  },
  {
    id: 'complex',
    title: 'Комплексная мойка',
    priceLabel: 'от 1 300 ₽',
    priceType: 'фиксированный старт',
    fixedPrice: 1300,
    minTime: 50,
    maxTime: 65,
    durLabel: '50–65 мин',
    includes: ['Кузов, проёмы, пороги и коврики', 'Пылесос салона, уборка пластика', 'Стёкла и турбосушка'],
  },
  {
    id: 'polish',
    title: 'Лёгкая полировка',
    priceLabel: 'от 3 000 ₽',
    priceType: 'фиксированный старт',
    fixedPrice: 3000,
    minTime: 120,
    maxTime: 360,
    durLabel: '2–6 ч',
    includes: ['Очистка ЛКП от битума', 'Осмотр рисок под LED-светом', 'Орбитальная полировка'],
  },
  {
    id: 'soft99',
    title: 'Защита Soft99 / Керамика',
    priceLabel: 'по осмотру',
    priceType: 'цена после осмотра',
    fixedPrice: 0,
    minTime: 90,
    maxTime: 240,
    durLabel: '1.5–4 ч',
    includes: ['Обезжиривание кузова до скрипа', 'Soft99 Fusso Coat или керамика', 'Опция «Антидождь» на стёкла'],
  },
  {
    id: 'dryclean',
    title: 'Химчистка / Кожа салона',
    priceLabel: 'по осмотру',
    priceType: 'цена после осмотра',
    fixedPrice: 0,
    minTime: 120,
    maxTime: 300,
    durLabel: '2–5 ч',
    includes: ['Очистка Detail или экстрактором', 'Крем Crema Pelle для кожи', 'Сушка и контроль пятен'],
  },
  {
    id: 'tire',
    title: 'Шиномонтаж',
    priceLabel: 'по осмотру',
    priceType: 'цена после осмотра',
    fixedPrice: 0,
    minTime: 30,
    maxTime: 90,
    durLabel: '30–90 мин',
    includes: ['Сезонная переобувка колёс', 'Проверка и ремонт проколов', 'Смыв пыли с дисков'],
  },
];

/* ==========================================================================
   ТОЧКА ВХОДА
   ========================================================================== */
function boot() {
  const stack = window.StudioStack ? window.StudioStack.init({ lerp: 0.075, wheelMultiplier: 0.95 }) : null;

  preloadCompareImages();
  setupRailAndMobileMenu(stack);
  setupHeroWebGLCaustics(stack);
  setupCompareDuo(stack);
  setupProtocolScrollytelling(stack);
  renderServiceLedger(stack);
  setupReelMarquee(stack);
  renderReviews();
  setupConfigurator();
  setupDrawerAndLightbox(stack);
  setupScrollAnimations(stack);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

function preloadCompareImages() {
  COMPARE_IMAGE_PATHS.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

/* ==========================================================================
   1. ВЕРХНИЙ РЕЛЬС, АНКЕРНЫЙ СКРОЛЛ LENIS И МОБИЛЬНОЕ МЕНЮ
   ========================================================================== */
function setupRailAndMobileMenu(stack) {
  const rail = document.getElementById('top-rail');
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');

  const onScroll = () => {
    if (rail) rail.classList.toggle('is-scrolled', window.scrollY > 28);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      drawer.hidden = isOpen;
    });
    drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      if (stack && stack.lenis) {
        e.preventDefault();
        stack.lenis.scrollTo(target, { offset: -74 });
      }
    });
  });

  // Анимация тонкого SVG-знака логотипа через Anime.js v5
  const animeApi = (stack && stack.anime) || window.anime;
  if (animeApi && animeApi.svg && typeof animeApi.svg.createDrawable === 'function') {
    try {
      const drawables = animeApi.svg.createDrawable('.brand-stroke');
      animeApi.animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 900,
        ease: 'outCubic',
        delay: typeof animeApi.stagger === 'function' ? animeApi.stagger(80) : 0,
      });
    } catch {
      // Статический SVG остаётся видимым
    }
  }
}

/* ==========================================================================
   2. THREE.JS GLSL ШЕЙДЕР ОПТИЧЕСКИХ СВЕТОВЫХ КАУСТИК В ФОНЕ HERO
   ========================================================================== */
function setupHeroWebGLCaustics(stack) {
  const container = document.getElementById('hero-webgl-bg');
  if (!container || !stack || typeof stack.mountThreeScene !== 'function') return;

  try {
    stack.mountThreeScene(container, THREE, ({ scene, camera, pointer }) => {
      camera.position.set(0, 0, 5);

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      };

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv - 0.5;
          uv.x *= 1.65;

          float t = uTime * 0.22;
          vec2 m = uMouse * 0.28;

          float wave1 = sin((uv.x + uv.y * 0.72) * 4.2 - t + m.x * 1.8) * 0.5 + 0.5;
          float wave2 = cos((uv.x * 0.6 - uv.y) * 5.1 + t * 0.8 + m.y * 1.5) * 0.5 + 0.5;

          float beam = smoothstep(0.62, 0.99, wave1 * 0.65 + wave2 * 0.45);
          float vignette = 1.0 - smoothstep(0.15, 0.95, length(uv - m * 0.35));

          vec3 champagne = vec3(0.839, 0.620, 0.361);
          vec3 silver = vec3(0.55, 0.60, 0.68);
          vec3 glow = mix(silver, champagne, wave1) * beam * vignette * 0.14;

          gl_FragColor = vec4(glow, beam * 0.55 + 0.01);
        }
      `;

      const planeGeo = new THREE.PlaneGeometry(24, 12);
      const planeMat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(planeGeo, planeMat);
      mesh.position.set(0, 0, -1);
      scene.add(mesh);

      return (_dt, elapsed) => {
        uniforms.uTime.value = elapsed;
        uniforms.uMouse.value.set(pointer.smoothX, pointer.smoothY);
      };
    });
  } catch {
    // Плавный CSS-фон остаётся без ошибок
  }
}

/* ==========================================================================
   3. ДВА НЕЗАВИСИМЫХ ОТКРЫТЫХ СРАВНЕНИЯ «ДО И ПОСЛЕ»
   ========================================================================== */
function setupCompareDuo(stack) {
  const nodes = Array.from(document.querySelectorAll('.qled-compare'));
  if (!nodes.length) return;

  const instances = nodes.map((el) => {
    const card = el.closest('.compare-card');
    const pill = el.querySelector('.compare-state-pill');
    const snapButtons = card ? Array.from(card.querySelectorAll('[data-snap]')) : [];

    const inst = {
      el,
      card,
      pill,
      snapButtons,
      target: 55,
      current: 55,
      dragging: false,
    };

    const applyVisual = (val) => {
      const pctStr = `${val.toFixed(2)}%`;
      el.style.setProperty('--split', pctStr);
      if (card) card.style.setProperty('--split', pctStr);
      el.setAttribute('aria-valuenow', String(Math.round(inst.target)));

      if (pill) {
        if (val <= 15) {
          pill.textContent = 'ДО';
          pill.classList.remove('is-after');
        } else if (val >= 85) {
          pill.textContent = 'ПОСЛЕ';
          pill.classList.add('is-after');
        } else {
          pill.textContent = 'ДО / ПОСЛЕ';
          pill.classList.remove('is-after');
        }
      }

      snapButtons.forEach((btn) => {
        const snapVal = Number(btn.dataset.snap);
        const isActive = (snapVal === 0 && val <= 15) || (snapVal === 100 && val >= 85);
        btn.classList.toggle('is-active', isActive);
      });
    };

    inst.applyVisual = applyVisual;

    const setTarget = (nextPct) => {
      inst.target = Math.max(0, Math.min(100, nextPct));
      if (!stack || !stack.gsap) {
        inst.current = inst.target;
        applyVisual(inst.current);
      }
    };

    const setFromClientX = (clientX) => {
      const rect = el.getBoundingClientRect();
      const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      setTarget(pct);
    };

    el.addEventListener('pointerdown', (e) => {
      inst.dragging = true;
      el.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    });

    el.addEventListener('pointermove', (e) => {
      if (!inst.dragging) return;
      setFromClientX(e.clientX);
    });

    el.addEventListener('pointerup', () => {
      inst.dragging = false;
    });

    el.addEventListener('pointercancel', () => {
      inst.dragging = false;
    });

    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTarget(inst.target - 8);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTarget(inst.target + 8);
      }
    });

    snapButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setTarget(Number(btn.dataset.snap));
      });
    });

    applyVisual(55);
    return inst;
  });

  if (stack && stack.gsap) {
    stack.gsap.ticker.add(() => {
      for (let i = 0; i < instances.length; i++) {
        const inst = instances[i];
        if (Math.abs(inst.target - inst.current) < 0.01) continue;
        inst.current += (inst.target - inst.current) * 0.2;
        if (Math.abs(inst.target - inst.current) < 0.05) {
          inst.current = inst.target;
        }
        inst.applyVisual(inst.current);
      }
    });
  }
}

/* ==========================================================================
   4. STICKY SCROLLYTELLING + ANIME.JS ЛИНИИ ПРОГРЕССА (#protocol)
   ========================================================================== */
function setupProtocolScrollytelling(stack) {
  const chapters = Array.from(document.querySelectorAll('.protocol-chapter'));
  const photo = document.getElementById('protocol-photo');
  const photoCaption = document.getElementById('protocol-photo-caption');

  if (!chapters.length || !photo) return;

  let activeKey = 'bays';
  const animeApi = (stack && stack.anime) || window.anime;

  function activateChapter(key) {
    const data = PROTOCOL_CHAPTERS[key];
    if (!data) return;
    activeKey = key;

    chapters.forEach((ch) => {
      const isMatch = ch.dataset.chapter === key;
      ch.classList.toggle('is-active', isMatch);
      const fill = ch.querySelector('.chapter-line-fill');
      if (fill) {
        if (isMatch && animeApi && typeof animeApi.animate === 'function') {
          animeApi.animate(fill, { width: ['0%', '100%'], duration: 580, ease: 'outQuart' });
        } else {
          fill.style.width = isMatch ? '100%' : '0%';
        }
      }
    });

    if (photo.getAttribute('src') !== data.photo) {
      photo.src = data.photo;
      if (window.Motion && typeof window.Motion.animate === 'function') {
        window.Motion.animate(photo, { opacity: [0.65, 1], scale: [1.02, 1] }, { duration: 0.38 });
      }
    }
    if (photoCaption) photoCaption.textContent = data.caption;
  }

  chapters.forEach((ch) => {
    ch.addEventListener('click', () => activateChapter(ch.dataset.chapter));
  });

  const ST = stack ? stack.ScrollTrigger : window.ScrollTrigger;
  if (ST && window.innerWidth > 1080) {
    chapters.forEach((ch) => {
      ST.create({
        trigger: ch,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => {
          if (activeKey !== ch.dataset.chapter) activateChapter(ch.dataset.chapter);
        },
        onEnterBack: () => {
          if (activeKey !== ch.dataset.chapter) activateChapter(ch.dataset.chapter);
        },
      });
    });
  }

  activateChapter('bays');
}

/* ==========================================================================
   5. АРХИТЕКТУРНЫЙ РЕЕСТР УСЛУГ + STICKY-ПРЕВЬЮ + GSAP FLIP
   ========================================================================== */
function renderServiceLedger(stack) {
  const ledger = document.getElementById('service-ledger');
  const stage = document.getElementById('service-preview-stage');
  const stageImg = document.getElementById('preview-stage-img');
  const stageCat = document.getElementById('preview-stage-cat');
  const stagePrice = document.getElementById('preview-stage-price');
  const stageTitle = document.getElementById('preview-stage-title');
  const stageTech = document.getElementById('preview-stage-tech');
  const stageOpenBtn = document.getElementById('preview-open-drawer-btn');

  if (!ledger) return;

  let focusedId = SERVICES[0].id;

  ledger.innerHTML = SERVICES.map(
    (s, idx) => `
    <button
      type="button"
      class="service-row ${idx === 0 ? 'is-focused' : ''}"
      data-category="${s.category}"
      data-service-id="${s.id}"
      data-open-service="${s.id}"
    >
      <div class="row-main">
        <h3 class="row-title">${s.title}</h3>
        <p class="row-summary">${s.summary}</p>
        <div class="row-mobile-thumb">
          <img src="${s.photo}" alt="${s.title}" loading="lazy" />
        </div>
      </div>
      <div class="row-right">
        <span class="row-price">${s.priceLabel}</span>
        <span class="row-dur">${s.durationLabel}</span>
        <span class="row-arrow">→</span>
      </div>
    </button>
  `
  ).join('');

  function syncPreview(serviceId) {
    const s = SERVICES.find((item) => item.id === serviceId) || SERVICES[0];
    focusedId = s.id;

    ledger.querySelectorAll('.service-row').forEach((row) => {
      row.classList.toggle('is-focused', row.dataset.serviceId === s.id);
    });

    if (stageImg && stageImg.getAttribute('src') !== s.photo) {
      stageImg.src = s.photo;
      stageImg.alt = s.title;
      if (stage && window.Motion && typeof window.Motion.animate === 'function') {
        window.Motion.animate(stageImg, { opacity: [0.65, 1] }, { duration: 0.26 });
      }
    }
    if (stageCat) stageCat.textContent = s.categoryLabel.toUpperCase();
    if (stagePrice) stagePrice.textContent = s.priceLabel;
    if (stageTitle) stageTitle.textContent = s.title;
    if (stageTech) stageTech.textContent = s.tech;
    if (stageOpenBtn) stageOpenBtn.dataset.openService = s.id;
  }

  ledger.addEventListener('pointerover', (e) => {
    const row = e.target.closest('.service-row');
    if (row && row.dataset.serviceId !== focusedId) {
      syncPreview(row.dataset.serviceId);
    }
  });

  ledger.addEventListener('focusin', (e) => {
    const row = e.target.closest('.service-row');
    if (row && row.dataset.serviceId !== focusedId) {
      syncPreview(row.dataset.serviceId);
    }
  });

  syncPreview(SERVICES[0].id);

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (stack && typeof stack.filterCatalogWithFlip === 'function') {
        stack.filterCatalogWithFlip('.service-row', (el) => cat === 'all' || el.dataset.category === cat);
      } else {
        ledger.querySelectorAll('.service-row').forEach((el) => {
          el.style.display = cat === 'all' || el.dataset.category === cat ? '' : 'none';
        });
      }

      const firstVisible = SERVICES.find((s) => cat === 'all' || s.category === cat);
      if (firstVisible) syncPreview(firstVisible.id);
    });
  });
}

/* ==========================================================================
   6. МЕДЛЕННАЯ БЕГУЩАЯ ГАЛЕРЕЯ + ПЕРЕТАСКИВАНИЕ + ИНДИКАТОР
   ========================================================================== */
function setupReelMarquee(stack) {
  const viewport = document.getElementById('reel-viewport');
  const track = document.getElementById('reel-track');
  const progressBar = document.getElementById('reel-progress-bar');

  if (!viewport || !track) return;

  const originals = Array.from(track.children);
  if (!originals.length) return;

  // Клонируем карточки один раз для бесшовного цикла
  originals.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    track.appendChild(clone);
  });

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AUTO_SPEED = 42; // px в секунду — плавно и легко читается
  const GAP_PX = 18;

  let trackHalf = 1;
  let offset = 0;
  let isVisible = true;
  let isPointerDown = false;
  let didDrag = false;
  let suppressClick = false;
  let startX = 0;
  let lastX = 0;
  let inertiaVel = 0;
  let lastTickMs = performance.now();

  function measure() {
    trackHalf = Math.max((track.scrollWidth + GAP_PX) / 2, 1);
  }
  measure();

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(measure).observe(track);
  } else {
    window.addEventListener('resize', measure, { passive: true });
  }

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((e) => e.isIntersecting);
      if (isVisible) lastTickMs = performance.now();
    },
    { rootMargin: '120px' }
  );
  io.observe(viewport);

  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    didDrag = false;
    startX = e.clientX;
    lastX = e.clientX;
    inertiaVel = 0;
    viewport.classList.add('is-dragging');
  });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (!didDrag && Math.abs(e.clientX - startX) > 6) {
        didDrag = true;
      }
      if (didDrag) {
        offset -= dx;
        inertiaVel = -dx * 14;
      }
    },
    { passive: true }
  );

  const endDrag = () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    viewport.classList.remove('is-dragging');
    if (didDrag) {
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 80);
    }
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  viewport.addEventListener(
    'click',
    (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  function wrapOffset() {
    if (trackHalf <= 1) return;
    offset = ((offset % trackHalf) + trackHalf) % trackHalf;
  }

  function step() {
    const now = performance.now();
    const dt = Math.min((now - lastTickMs) / 1000, 0.08);
    lastTickMs = now;

    if (isVisible) {
      if (!isPointerDown) {
        if (Math.abs(inertiaVel) > 0.5) {
          offset += inertiaVel * dt;
          inertiaVel *= 0.92;
        } else {
          inertiaVel = 0;
          if (!prefersReduced) {
            offset += AUTO_SPEED * dt;
          }
        }
      }
      wrapOffset();
      track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
      if (progressBar) {
        progressBar.style.width = `${((offset / trackHalf) * 100).toFixed(2)}%`;
      }
    }
  }

  if (stack && stack.gsap) {
    stack.gsap.ticker.add(step);
  } else {
    (function loop() {
      step();
      requestAnimationFrame(loop);
    })();
  }
}

/* ==========================================================================
   7. ОТЗЫВЫ 2ГИС (РЕАЛЬНЫЕ ВЫДЕРЖКИ С ОФОРМЛЕНИЕМ ПЛОЩАДКИ)
   ========================================================================== */
function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  grid.innerHTML = REVIEWS_2GIS.map((r) => {
    const initial = r.author.trim().charAt(0).toUpperCase() || 'Г';
    return `
      <article class="review-2gis-card">
        <div class="review-2gis-author-row">
          <span class="review-avatar" aria-hidden="true">${initial}</span>
          <div>
            <span class="review-2gis-name">${r.author}</span>
            <span class="review-2gis-date">${r.date}</span>
          </div>
        </div>
        <p class="review-2gis-text">${r.text}</p>
        <div class="review-2gis-foot">
          <span>Опубликовано в 2ГИС</span>
          <a href="${REVIEWS_2GIS_URL}" target="_blank" rel="noopener noreferrer">Открыть оригинал ↗</a>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   8. ЗАПИСЬ В БОКС: КЛАСС, МОДЕЛЬ, УСЛУГИ, ДАТА/ВРЕМЯ, ИМЯ И ЧЕСТНЫЙ РАСЧЁТ
   ========================================================================== */
function getChelyabinskNow() {
  const now = new Date();
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Yekaterinburg',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
    return {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      hour: Number(parts.hour === '24' ? 0 : parts.hour),
      minute: Number(parts.minute),
    };
  } catch {
    return {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
      hour: now.getHours(),
      minute: now.getMinutes(),
    };
  }
}

function toUtcNoonMs(d) {
  return Date.UTC(d.year, d.month - 1, d.day, 12, 0, 0);
}

function fromUtcNoonMs(ms) {
  const dt = new Date(ms);
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

function formatSelectedDateLabel(sel, today) {
  const todayMs = toUtcNoonMs(today);
  const selMs = toUtcNoonMs(sel);
  const diffDays = Math.round((selMs - todayMs) / 86400000);
  const shortFmt = new Intl.DateTimeFormat('ru-RU', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
  });
  const wdFmt = new Intl.DateTimeFormat('ru-RU', {
    timeZone: 'UTC',
    weekday: 'short',
  });
  const shortDate = shortFmt.format(new Date(selMs)).replace(/\.$/, '');
  if (diffDays === 0) return `Сегодня (${shortDate})`;
  if (diffDays === 1) return `Завтра (${shortDate})`;
  const wdRaw = wdFmt.format(new Date(selMs)).replace(/\.$/, '');
  const wd = wdRaw ? wdRaw.charAt(0).toUpperCase() + wdRaw.slice(1) : '';
  const yearSuffix = sel.year !== today.year ? ` ${sel.year}` : '';
  return `${wd}, ${shortDate}${yearSuffix}`;
}

function formatDurationRange(minM, maxM) {
  const fmtOne = (m) => {
    if (m < 60) return `${m} мин`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem > 0 ? `${h} ч ${rem} мин` : `${h} ч`;
  };
  if (minM === maxM) return `≈ ${fmtOne(minM)}`;
  if (minM < 60 && maxM < 60) return `≈ ${minM}–${maxM} мин`;
  return `≈ ${fmtOne(minM)} – ${fmtOne(maxM)}`;
}

function setupConfigurator() {
  const MONTHS_RU = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
  ];
  const classEl = document.getElementById('class-selector');
  const addonEl = document.getElementById('addon-selector');
  const quickRow = document.getElementById('date-quick-row');
  const calGrid = document.getElementById('cal-grid');
  const calMonthLabel = document.getElementById('cal-month-label');
  const calPrev = document.getElementById('cal-prev');
  const calNext = document.getElementById('cal-next');
  const timeEl = document.getElementById('time-selector');
  const modelInput = document.getElementById('car-model');
  const nameInput = document.getElementById('client-name');

  const sumCar = document.getElementById('summary-car');
  const sumDatetime = document.getElementById('summary-datetime');
  const sumList = document.getElementById('summary-selected-list');
  const sumDur = document.getElementById('summary-duration');
  const sumPrice = document.getElementById('summary-price');
  const sumInspectBox = document.getElementById('summary-inspect-box');
  const sumInspectList = document.getElementById('summary-inspect-list');
  const sumClassNote = document.getElementById('summary-class-note');
  const sumWarning = document.getElementById('summary-warning');
  const sumMessage = document.getElementById('summary-message');
  const sumWaBtn = document.getElementById('summary-wa-btn');

  if (!classEl || !addonEl || !calGrid || !timeEl) return;

  const now = getChelyabinskNow();
  const today = { year: now.year, month: now.month, day: now.day };
  const currentHour = now.hour;
  const todayMs = toUtcNoonMs(today);
  const maxDateMs = todayMs + 90 * 86400000;
  const maxDate = fromUtcNoonMs(maxDateMs);
  const minMonthKey = today.year * 12 + (today.month - 1);
  const maxMonthKey = maxDate.year * 12 + (maxDate.month - 1);

  const timeSlots = [{ id: 'any', label: 'Любое время', hour: null }];
  for (let h = 9; h <= 19; h++) {
    timeSlots.push({ id: `${String(h).padStart(2, '0')}:00`, label: `${String(h).padStart(2, '0')}:00`, hour: h });
  }

  let activeClassId = 'sedan';
  const pickedIds = new Set(['complex']);
  let selectedDate = { ...today };
  let viewYear = today.year;
  let viewMonth = today.month;
  let activeTimeId = 'any';

  classEl.innerHTML = VEHICLE_CLASSES.map(
    (c) => `
    <button
      type="button"
      class="class-btn ${c.id === activeClassId ? 'is-active' : ''}"
      data-class-id="${c.id}"
      role="radio"
      aria-checked="${c.id === activeClassId}"
    >
      <span class="class-btn-title">${c.title}</span>
      <span class="class-btn-sub">${c.sub}</span>
    </button>
  `
  ).join('');

  addonEl.innerHTML = CONFIG_ADDONS.map(
    (a) => `
    <button
      type="button"
      class="addon-btn ${pickedIds.has(a.id) ? 'is-selected' : ''}"
      data-addon-id="${a.id}"
      aria-pressed="${pickedIds.has(a.id)}"
    >
      <div class="addon-top">
        <span class="addon-name">${a.title}</span>
        <span class="addon-price-col">
          <span class="addon-price">${a.priceLabel}</span>
          <span class="addon-price-type">${a.priceType}</span>
        </span>
      </div>
      <span class="addon-meta">Длительность: ${a.durLabel}</span>
      <ul class="addon-includes">
        ${a.includes.map((inc) => `<li>${inc}</li>`).join('')}
      </ul>
    </button>
  `
  ).join('');

  function renderCalendar() {
    const viewKey = viewYear * 12 + (viewMonth - 1);
    if (calMonthLabel) calMonthLabel.textContent = `${MONTHS_RU[viewMonth - 1]} ${viewYear}`;
    if (calPrev) calPrev.disabled = viewKey <= minMonthKey;
    if (calNext) calNext.disabled = viewKey >= maxMonthKey;

    const firstDay = new Date(Date.UTC(viewYear, viewMonth - 1, 1, 12, 0, 0));
    const startOffset = (firstDay.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth, 0, 12, 0, 0)).getUTCDate();
    const selMs = toUtcNoonMs(selectedDate);

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<span class="cal-empty" aria-hidden="true"></span>');
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cellMs = Date.UTC(viewYear, viewMonth - 1, d, 12, 0, 0);
      const disabled = cellMs < todayMs || cellMs > maxDateMs;
      const isToday = cellMs === todayMs;
      const isSelected = cellMs === selMs;
      const cls = ['cal-day', isToday ? 'is-today' : '', isSelected ? 'is-selected' : ''].filter(Boolean).join(' ');
      cells.push(
        `<button type="button" class="${cls}" data-cal-day="${d}" aria-selected="${isSelected}" ${disabled ? 'disabled' : ''}>${d}</button>`
      );
    }
    calGrid.innerHTML = cells.join('');

    if (quickRow) {
      const diffDays = Math.round((selMs - todayMs) / 86400000);
      quickRow.querySelectorAll('[data-quick-offset]').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.quickOffset) === diffDays);
      });
    }
  }

  function renderTimeChips() {
    const isTodaySelected = toUtcNoonMs(selectedDate) === todayMs;
    if (isTodaySelected && activeTimeId !== 'any') {
      const slot = timeSlots.find((t) => t.id === activeTimeId);
      if (slot && slot.hour !== null && slot.hour <= currentHour) {
        activeTimeId = 'any';
      }
    }

    timeEl.innerHTML = timeSlots
      .map((t) => {
        const disabled = isTodaySelected && t.hour !== null && t.hour <= currentHour;
        const active = t.id === activeTimeId;
        return `
          <button
            type="button"
            class="chip ${active ? 'is-active' : ''}"
            data-time-id="${t.id}"
            role="radio"
            aria-checked="${active}"
            ${disabled ? 'disabled' : ''}
          >
            ${t.label}
          </button>
        `;
      })
      .join('');
  }

  function sync() {
    const vc = VEHICLE_CLASSES.find((c) => c.id === activeClassId) || VEHICLE_CLASSES[0];
    const picked = CONFIG_ADDONS.filter((a) => pickedIds.has(a.id));
    const dateLabel = formatSelectedDateLabel(selectedDate, today);
    const timeObj = timeSlots.find((t) => t.id === activeTimeId) || timeSlots[0];
    const modelText = modelInput ? modelInput.value.trim() : '';
    const clientName = nameInput ? nameInput.value.trim() : '';

    const carSummary = modelText ? `${vc.title} · ${modelText}` : vc.title;
    const whenSummary = `${dateLabel} · ${timeObj.label}`;

    if (sumCar) sumCar.textContent = carSummary;
    if (sumDatetime) sumDatetime.textContent = whenSummary;

    const fixedItems = picked.filter((p) => p.fixedPrice > 0);
    const inspectItems = picked.filter((p) => p.fixedPrice === 0);
    const minTotal = picked.reduce((acc, p) => acc + p.minTime, 0);
    const maxTotal = picked.reduce((acc, p) => acc + p.maxTime, 0);
    const fixedSum = fixedItems.reduce((acc, p) => acc + p.fixedPrice, 0);

    if (!picked.length) {
      sumList.innerHTML = '<div class="sheet-item-row"><span>Выберите хотя бы одну услугу</span><span>—</span></div>';
      sumDur.textContent = '—';
      sumPrice.textContent = '—';
      if (sumInspectBox) sumInspectBox.hidden = true;
      if (sumWarning) sumWarning.hidden = true;
    } else {
      sumList.innerHTML = picked
        .map(
          (p) => `
        <div class="sheet-item-row">
          <span>${p.title}</span>
          <span class="sheet-item-meta">${p.priceLabel} · ${p.durLabel}</span>
        </div>`
        )
        .join('');

      sumDur.textContent = formatDurationRange(minTotal, maxTotal);
      sumPrice.textContent = fixedSum > 0 ? `от ${fixedSum.toLocaleString('ru-RU')} ₽` : 'по осмотру';

      if (sumInspectBox && sumInspectList) {
        sumInspectBox.hidden = inspectItems.length === 0;
        sumInspectList.textContent = inspectItems.map((i) => i.title).join(', ');
      }

      if (sumWarning) {
        const overClosing = timeObj.hour !== null && timeObj.hour * 60 + maxTotal > 20 * 60;
        sumWarning.hidden = !overClosing;
      }
    }

    if (sumClassNote) {
      sumClassNote.hidden = vc.isBase;
    }

    const lines = ['Здравствуйте, Sauber Auto!'];
    if (clientName) lines.push(`Имя: ${clientName}`);
    lines.push(`Автомобиль: ${carSummary}`);
    if (picked.length) {
      lines.push(`Услуги: ${picked.map((p) => `${p.title} (${p.priceLabel})`).join(', ')}`);
      lines.push(`Ориентир времени: ${formatDurationRange(minTotal, maxTotal).replace('≈ ', '')}`);
    } else {
      lines.push('Нужна консультация по подбору услуг.');
    }
    lines.push(`Дата и время: ${whenSummary}`);
    lines.push('Адрес: пр. Победы, 285Б');

    const waText = lines.join('\n');
    if (sumMessage) sumMessage.textContent = waText;
    if (sumWaBtn) {
      sumWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    }
  }

  classEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-class-id]');
    if (!btn) return;
    activeClassId = btn.dataset.classId;
    classEl.querySelectorAll('.class-btn').forEach((b) => {
      const on = b.dataset.classId === activeClassId;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', String(on));
    });
    sync();
  });

  addonEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-addon-id]');
    if (!btn) return;
    const id = btn.dataset.addonId;
    if (pickedIds.has(id)) {
      pickedIds.delete(id);
    } else {
      pickedIds.add(id);
    }
    btn.classList.toggle('is-selected', pickedIds.has(id));
    btn.setAttribute('aria-pressed', String(pickedIds.has(id)));
    sync();
  });

  if (quickRow) {
    quickRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-offset]');
      if (!btn) return;
      const offset = Number(btn.dataset.quickOffset);
      selectedDate = fromUtcNoonMs(todayMs + offset * 86400000);
      viewYear = selectedDate.year;
      viewMonth = selectedDate.month;
      renderCalendar();
      renderTimeChips();
      sync();
    });
  }

  if (calPrev) {
    calPrev.addEventListener('click', () => {
      const viewKey = viewYear * 12 + (viewMonth - 1);
      if (viewKey <= minMonthKey) return;
      viewMonth -= 1;
      if (viewMonth < 1) {
        viewMonth = 12;
        viewYear -= 1;
      }
      renderCalendar();
    });
  }

  if (calNext) {
    calNext.addEventListener('click', () => {
      const viewKey = viewYear * 12 + (viewMonth - 1);
      if (viewKey >= maxMonthKey) return;
      viewMonth += 1;
      if (viewMonth > 12) {
        viewMonth = 1;
        viewYear += 1;
      }
      renderCalendar();
    });
  }

  calGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cal-day]');
    if (!btn || btn.disabled) return;
    selectedDate = { year: viewYear, month: viewMonth, day: Number(btn.dataset.calDay) };
    renderCalendar();
    renderTimeChips();
    sync();
  });

  timeEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-time-id]');
    if (!btn || btn.disabled) return;
    activeTimeId = btn.dataset.timeId;
    renderTimeChips();
    sync();
  });

  if (modelInput) modelInput.addEventListener('input', sync);
  if (nameInput) nameInput.addEventListener('input', sync);

  renderCalendar();
  renderTimeChips();
  sync();
}

/* ==========================================================================
   9. ШТОРКА ПРОТОКОЛА (#service-drawer) И ЛАЙТБОКС
   ========================================================================== */
function setupDrawerAndLightbox(stack) {
  const drawer = document.getElementById('service-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  const dPhoto = document.getElementById('drawer-photo');
  const dCat = document.getElementById('drawer-category');
  const dPrice = document.getElementById('drawer-price');
  const dTime = document.getElementById('drawer-time');
  const dTitle = document.getElementById('drawer-title');
  const dDesc = document.getElementById('drawer-desc');
  const dSteps = document.getElementById('drawer-steps');
  const dTech = document.getElementById('drawer-tech');
  const dStory = document.getElementById('drawer-story');
  const dWaBtn = document.getElementById('drawer-wa-btn');

  let lastFocus = null;

  function openDrawer(serviceId, trigger) {
    const s = SERVICES.find((x) => x.id === serviceId);
    if (!s || !drawer || !backdrop) return;
    lastFocus = trigger || document.activeElement;

    dPhoto.src = s.photo;
    dPhoto.alt = s.title;
    dCat.textContent = s.categoryLabel;
    dPrice.textContent = s.priceLabel;
    dTime.textContent = s.durationLabel;
    dTitle.textContent = s.title;
    dDesc.textContent = s.summary;
    dSteps.innerHTML = s.steps.map((step) => `<li>${step}</li>`).join('');
    dTech.textContent = s.tech;
    dStory.textContent = s.story;
    dWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Здравствуйте, Sauber Auto! Хочу записаться на услугу «${s.title}» (пр. Победы, 285Б).`
    )}`;

    backdrop.hidden = false;
    drawer.hidden = false;
    if (stack) stack.lockScroll(drawer);

    if (window.Motion && typeof window.Motion.animate === 'function') {
      window.Motion.animate(backdrop, { opacity: [0, 1] }, { duration: 0.22 });
      window.Motion.animate(
        drawer,
        { x: ['100%', '0%'] },
        stack ? stack.springs.drawer : { type: 'spring', stiffness: 290, damping: 32 }
      );
    }

    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (!drawer || !backdrop || drawer.hidden) return;
    const hideNow = () => {
      drawer.hidden = true;
      backdrop.hidden = true;
      if (stack) stack.unlockScroll();
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    };

    if (window.Motion && typeof window.Motion.animate === 'function') {
      window.Motion.animate(backdrop, { opacity: [1, 0] }, { duration: 0.2 });
      const ctrl = window.Motion.animate(drawer, { x: ['0%', '100%'] }, { duration: 0.25 });
      if (ctrl && ctrl.finished && typeof ctrl.finished.then === 'function') {
        ctrl.finished.then(hideNow).catch(hideNow);
      } else {
        setTimeout(hideNow, 260);
      }
    } else {
      hideNow();
    }
  }

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');

  function openLightbox(src, cap) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = cap || 'Фото Sauber Auto';
    if (lbCap) lbCap.textContent = cap || '';
    lightbox.hidden = false;
    if (stack) stack.lockScroll(lightbox);
    if (window.Motion && typeof window.Motion.animate === 'function') {
      window.Motion.animate(lightbox, { opacity: [0, 1] }, { duration: 0.2 });
    }
    if (lbClose) lbClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (stack) stack.unlockScroll();
  }

  // Делегирование кликов для услуг и карточек (включая клоны бегущей ленты)
  document.addEventListener('click', (e) => {
    const svcTrigger = e.target.closest('[data-open-service]');
    if (svcTrigger) {
      openDrawer(svcTrigger.dataset.openService, svcTrigger);
      return;
    }
    const lbTrigger = e.target.closest('[data-lightbox]');
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.lightbox, lbTrigger.dataset.caption);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDrawer();
    }
  });
}

/* ==========================================================================
   10. GSAP SCROLLTRIGGER + SPLITTEXT + СЧЁТЧИКИ ANIME.JS
   ========================================================================== */
function setupScrollAnimations(stack) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = stack ? stack.gsap : window.gsap;
  const ST = stack ? stack.ScrollTrigger : window.ScrollTrigger;
  const SplitText = stack ? stack.SplitText : window.SplitText;
  const animeApi = (stack && stack.anime) || window.anime;

  const metricsStrip = document.getElementById('metrics-strip');
  if (metricsStrip) {
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      metricsStrip.querySelectorAll('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || '';
        if (prefersReduced || !animeApi || typeof animeApi.animate !== 'function') {
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
          return;
        }
        const st = { val: 0 };
        animeApi.animate(st, {
          val: target,
          duration: 1000,
          ease: 'outCubic',
          onUpdate: () => {
            el.textContent = `${st.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(metricsStrip);
  }

  if (prefersReduced || !g || !ST) return;

  const cinemaFrame = document.getElementById('hero-cinema-frame');
  if (cinemaFrame && window.innerWidth > 900) {
    g.to(cinemaFrame, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.cinema-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  ready.then(() => {
    if (!SplitText) return;
    document.querySelectorAll('.split-reveal').forEach((el) => {
      try {
        const split = new SplitText(el, { type: 'lines', mask: 'lines' });
        g.from(split.lines, {
          yPercent: 105,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'editorial',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      } catch {
        // Запасной вариант
      }
    });
    ST.refresh();
  });
}
