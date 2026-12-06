/* ==========================================================================
   AUREN FRAME · ДАННЫЕ ПРОЕКТОВ, ПЛАНИРОВКИ И ИНТЕРАКТИВ
   ========================================================================== */

const AUREN_PROJECTS = {
  nord118: {
    id: 'nord118',
    title: 'Auren Nord 118',
    specs: '9 × 13 м · 118 м² · 3 спальни · второй свет 5,2 м · терраса 28 м²',
    photo: './img/hero_house.jpg',
    warmPrice: '6 400 000 ₽',
    turnkeyPrice: '8 900 000 ₽',
    warmScope: [
      'Свайно-ростверковый или плитный фундамент под геологию участка',
      'Силовой каркас из сухой строганой доски камерной сушки 45×195 мм',
      'Перекрёстное утепление 250 мм с герметизацией стыков',
      'Панорамные энергоэффективные стеклопакеты в алюминиевом профиле',
      'Фасад из обожжённой лиственницы и фальцевая кровля Grand Line',
    ],
    turnkeyScope: [
      'Всё из комплектации «Тёплый контур»',
      'Водяные тёплые полы, скрытая электрика и приточно-вытяжная вентиляция',
      'Чистовая отделка стен планкеном и интерьерный свет',
      'Монтаж сауны, сантехники и открытой террасы из лиственницы',
    ],
  },
  glass142: {
    id: 'glass142',
    title: 'Auren Glass 142',
    specs: '11 × 14 м · 142 м² · 1 этаж · 3 спальни · плоская кровля',
    photo: './img/project_01.jpg',
    warmPrice: '7 800 000 ₽',
    turnkeyPrice: '10 600 000 ₽',
    warmScope: [
      'Утеплённая монолитная плита с закладными под коммуникации',
      'Усиленный каркас с широкими пролётами и консольным выносом кровли',
      'Трёхкамерные угловые панорамные окна с мультифункциональным напылением',
      'Мембранная плоская кровля с внутренним обогреваемым водостоком',
    ],
    turnkeyScope: [
      'Всё из комплектации «Тёплый контур»',
      'Инженерный блок Buderus и автоматика климат-контроля',
      'Напольное покрытие из инженерного дуба и скрытые двери',
      'Архитектурная подсветка свесов кровли и придомового патио',
    ],
  },
  villa165: {
    id: 'villa165',
    title: 'Auren Villa 165',
    specs: '10 × 12 м · 165 м² · 2 этажа · 4 спальни · консольный балкон',
    photo: './img/project_02.jpg',
    warmPrice: '9 600 000 ₽',
    turnkeyPrice: '13 100 000 ₽',
    warmScope: [
      'Железобетонный фундамент под рельеф участка с перепадом высот',
      'Двухуровневый каркас с LVL-балками для безраспорного остекления',
      'Стеклянное ограждение балкона из закалённого триплекса 12 мм',
      'Фасад из тёмного брашированного дерева и скрытых капельников',
    ],
    turnkeyScope: [
      'Всё из комплектации «Тёплый контур»',
      'Монолитная лестница с парящими ступенями из массива ясеня',
      'Две полностью укомплектованные ванные комнаты и встроенный камин',
      'Ландшафтная отмостка и освещение каменных ступеней',
    ],
  },
  forest96: {
    id: 'forest96',
    title: 'Auren Forest 96',
    specs: '8 × 12 м · 96 м² · 2 спальни · панорамный фронтон · камин',
    photo: './img/project_03.jpg',
    warmPrice: '5 100 000 ₽',
    turnkeyPrice: '7 200 000 ₽',
    warmScope: [
      'Компактный тёплый контур с минимальными теплопотерями для лесного участка',
      'Двойное панорамное остекление главного фронтона на высоту 4,8 м',
      'Термообработанная терраса со встроенной контурной подсветкой ступеней',
      'Готовая проходка кровли под дровяной камин',
    ],
    turnkeyScope: [
      'Всё из комплектации «Тёплый контур»',
      'Внутренняя отделка скандинавской хвоей и матовым воском',
      'Полный цикл инженерии и установка дровяной печи-камина',
      'Подготовка и подключение умного управления отоплением со смартфона',
    ],
  },
};

const FLOORPLANS = {
  nord118: {
    badge: 'Auren Nord · 118 м²',
    total: 'Общая площадь — 118 м²',
    rooms: [
      ['Гостиная со вторым светом', '34,2 м²'],
      ['Кухня-столовая', '16,8 м²'],
      ['Мастер-спальня', '17,4 м²'],
      ['Спальня / кабинет', '13,6 м²'],
      ['Санузел и сауна', '9,4 м²'],
      ['Гардероб и холл', '11,2 м²'],
      ['Терраса под крышей', '15,4 м²'],
    ],
  },
  glass142: {
    badge: 'Auren Glass · 142 м²',
    total: 'Общая площадь — 142 м²',
    rooms: [
      ['Панорамная гостиная-студия', '44,0 м²'],
      ['Кухонный остров и кладовая', '18,5 м²'],
      ['Мастер-блок с гардеробом', '24,2 м²'],
      ['Две детские спальни', '26,4 м²'],
      ['Два санузла', '12,6 м²'],
      ['Техническая котельная', '6,3 м²'],
      ['Патио-терраса', '10,0 м²'],
    ],
  },
  villa165: {
    badge: 'Auren Villa · 165 м²',
    total: 'Общая площадь — 165 м²',
    rooms: [
      ['Гостиная и каминная зона', '38,6 м²'],
      ['Кухня-столовая', '21,4 м²'],
      ['Мастер-спальня с балконом', '26,8 м²'],
      ['Три спальни второго этажа', '42,0 м²'],
      ['Три санузла и постирочная', '18,2 м²'],
      ['Холл и парящая лестница', '18,0 м²'],
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const navPills = Array.from(document.querySelectorAll('.nav-pill'));
  const sections = ['hero', 'projects', 'floorplan', 'technology', 'about', 'contacts']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // 1. Состояние шапки при прокрутке
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);

    const probeY = 140;
    let activeId = 'hero';
    for (let i = 0; i < sections.length; i++) {
      const r = sections[i].getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        activeId = sections[i].id;
        break;
      }
    }
    navPills.forEach((pill) => {
      const target = pill.getAttribute('href')?.slice(1);
      pill.classList.toggle('is-active', target === activeId);
    });
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 2. Мобильное меню
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    const closeMob = () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    };
    mobileBtn.addEventListener('click', () => {
      const next = mobileNav.hidden;
      mobileNav.hidden = !next;
      mobileBtn.setAttribute('aria-expanded', String(next));
    });
    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeMob);
    });
  }

  // 3. Плавное появление при скролле + лёгкий count-up достижений
  const revealEls = Array.from(document.querySelectorAll('.reveal-up'));
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Фильтрация каталога проектов
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter') || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.hidden = cat !== 'all' && !cats.includes(cat);
      });
    });
  });

  // 5. Интерактивная таблица планировки
  const planTabs = Array.from(document.querySelectorAll('.plan-tab'));
  const planTotal = document.getElementById('plan-total');
  const planTable = document.getElementById('plan-table');
  const planBadge = document.getElementById('floorplan-badge');

  function renderFloorplan(key) {
    const data = FLOORPLANS[key];
    if (!data || !planTable) return;
    if (planTotal) planTotal.textContent = data.total;
    if (planBadge) planBadge.textContent = data.badge;
    planTable.innerHTML = '';
    data.rooms.forEach(([name, area]) => {
      const li = document.createElement('li');
      const s1 = document.createElement('span');
      s1.textContent = name;
      const s2 = document.createElement('span');
      s2.textContent = area;
      li.append(s1, s2);
      planTable.appendChild(li);
    });
  }

  planTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-plan');
      if (!key) return;
      planTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderFloorplan(key);
    });
  });
  renderFloorplan('nord118');

  // 6. Шторка проекта с переключением комплектации
  const drawer = document.getElementById('project-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSpecs = document.getElementById('drawer-specs');
  const drawerPhoto = document.getElementById('drawer-photo');
  const drawerPkgPrice = document.getElementById('drawer-pkg-price');
  const drawerScope = document.getElementById('drawer-scope');
  const pkgWarmBtn = document.getElementById('pkg-warm');
  const pkgTurnkeyBtn = document.getElementById('pkg-turnkey');
  const drawerConsultBtn = document.getElementById('drawer-consult-btn');

  let currentProject = null;
  let currentPkg = 'warm';

  function renderDrawerPackage(pkg) {
    if (!currentProject) return;
    currentPkg = pkg;
    const isTurnkey = pkg === 'turnkey';
    if (pkgWarmBtn && pkgTurnkeyBtn) {
      pkgWarmBtn.classList.toggle('is-active', !isTurnkey);
      pkgWarmBtn.setAttribute('aria-selected', String(!isTurnkey));
      pkgTurnkeyBtn.classList.toggle('is-active', isTurnkey);
      pkgTurnkeyBtn.setAttribute('aria-selected', String(isTurnkey));
    }
    if (drawerPkgPrice) {
      drawerPkgPrice.textContent = isTurnkey ? currentProject.turnkeyPrice : currentProject.warmPrice;
    }
    if (drawerScope) {
      drawerScope.innerHTML = '';
      const list = isTurnkey ? currentProject.turnkeyScope : currentProject.warmScope;
      list.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        drawerScope.appendChild(li);
      });
    }
  }

  function openProjectDrawer(projectId) {
    const data = AUREN_PROJECTS[projectId];
    if (!data || !drawer || !drawerBackdrop) return;
    currentProject = data;
    if (drawerTitle) drawerTitle.textContent = data.title;
    if (drawerSpecs) drawerSpecs.textContent = data.specs;
    if (drawerPhoto) {
      drawerPhoto.src = data.photo;
      drawerPhoto.alt = data.title;
    }
    renderDrawerPackage('warm');
    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  if (pkgWarmBtn) pkgWarmBtn.addEventListener('click', () => renderDrawerPackage('warm'));
  if (pkgTurnkeyBtn) pkgTurnkeyBtn.addEventListener('click', () => renderDrawerPackage('turnkey'));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeProjectDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeProjectDrawer);

  document.querySelectorAll('[data-open-project]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-project');
      if (id) openProjectDrawer(id);
    });
  });

  // Клик по самой карточке проекта также открывает шторку
  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const id = card.getAttribute('data-project-id');
      if (id) openProjectDrawer(id);
    });
  });

  // 7. Модалка консультации
  const modal = document.getElementById('consult-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const consultForm = document.getElementById('consult-form');
  const consultProjectSelect = document.getElementById('consult-project');
  const consultName = document.getElementById('consult-name');
  const consultContact = document.getElementById('consult-contact');
  const consultStatus = document.getElementById('consult-status');

  function openConsultModal(presetProject) {
    if (!modal || !modalBackdrop) return;
    closeProjectDrawer();
    if (consultProjectSelect && presetProject) {
      const match = Array.from(consultProjectSelect.options).find((o) => o.value === presetProject);
      if (match) consultProjectSelect.value = presetProject;
    }
    if (consultStatus) consultStatus.hidden = true;
    modalBackdrop.hidden = false;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeConsultModal() {
    if (!modal || !modalBackdrop) return;
    modal.hidden = true;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-consult]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-open-consult');
      openConsultModal(preset);
    });
  });

  if (drawerConsultBtn) {
    drawerConsultBtn.addEventListener('click', () => {
      openConsultModal(currentProject ? currentProject.title : 'Auren Nord 118');
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeConsultModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeConsultModal);

  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!consultStatus) return;
      const nameVal = consultName?.value.trim() || 'Клиент';
      const projVal = consultProjectSelect?.value || 'Auren Frame';
      consultStatus.hidden = false;
      consultStatus.textContent = `${nameVal}, заявка по проекту «${projVal}» сформирована. Архитектор свяжется с вами по указанному контакту.`;
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectDrawer();
      closeConsultModal();
      if (mobileNav && !mobileNav.hidden && mobileBtn) {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
});
