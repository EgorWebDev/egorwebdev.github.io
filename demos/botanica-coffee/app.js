/**
 * Botanica coffee — Editorial Scroll Storytelling
 * 100% реальное меню, реальные цены и живые фотографии из кофейни на Энгельса, 63.
 */
(function () {
  "use strict";

  function safePhotoUrl(url) {
    if (typeof url === "string" && /^\.\/img\/[A-Za-z0-9_./-]+$/.test(url) && !url.includes("..")) {
      return url;
    }
    return "./img/real/hero_bar.jpg";
  }

  function safeHexColor(color) {
    if (typeof color === "string" && /^#[0-9a-fA-F]{3,8}$/.test(color)) {
      return color;
    }
    return "#89B399";
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const val = attrs[k];
        if (val === null || val === undefined || val === false) return;
        if (k === "className") {
          node.className = String(val);
        } else if (k === "textContent") {
          node.textContent = String(val);
        } else if (k === "disabled") {
          node.disabled = Boolean(val);
        } else if (k === "dataset" && typeof val === "object") {
          Object.keys(val).forEach((dk) => {
            node.dataset[dk] = String(val[dk]);
          });
        } else {
          node.setAttribute(k, val === true ? "" : String(val));
        }
      });
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  const CATEGORY_NAMES = {
    classic: "Классика и фильтр",
    raf_matcha: "Рафы и матча",
    hot: "Горячие напитки",
    cold: "Холодные и милкшейки",
    breakfast: "Круассаны и каша",
    desserts: "Десерты и моти",
    tea_water: "Чай и вода"
  };

  /* ------------------------------------------------------------------------
     1. ЕДИНЫЙ КАТАЛОГ МЕНЮ (56 РЕАЛЬНЫХ ПОЗИЦИЙ С РЕАЛЬНЫМИ ФОТО)
     ------------------------------------------------------------------------ */
  const MENU_CATALOG = [
    // --- КЛАССИКА И ФИЛЬТР (8) ---
    {
      id: "double-espresso",
      category: "classic",
      badge: "9 бар",
      photo: "./img/menu/espresso.jpg",
      title: "Двойной эспрессо",
      volume: "60 мл",
      price: "170 ₽",
      priceNum: 170,
      hasMilk: false,
      milkText: "Чёрный эспрессо",
      descriptors: "Двойной шот свежего эспрессо · Плотная золотистая крема",
      origin: "Кофемашина Nuova Simonelli Appia Life",
      extraction: "Классическая экстракция при 9 бар, ~26–28 сек",
      yieldInfo: "60 мл · в демитассе или стаканчике с собой",
      serveTime: "В наличии с открытия в 08:30",
      story: "Чистая концентрированная основа всех кофейных напитков Botanica coffee с мягкой орехово-шоколадной сладостью.",
      layers: [
        { name: "Золотистая крема", ratio: "Верхний слой", color: "#B87A4B" },
        { name: "Двойной эспрессо", ratio: "60 мл", color: "#3A2014" }
      ]
    },
    {
      id: "americano",
      category: "classic",
      badge: "На каждый день",
      photo: "./img/menu/americano.jpg",
      title: "Американо",
      volume: "350 мл",
      price: "270 ₽",
      priceNum: 270,
      hasMilk: true,
      descriptors: "Свежий эспрессо · Подготовленная горячая вода · По желанию молоко",
      origin: "Эспрессо-бленд на итальянском оборудовании",
      extraction: "Прямой пролив без переэкстракции и лишней горечи",
      yieldInfo: "350 мл · можно добавить сливки или безлактозное молоко",
      serveTime: "2 минуты · с собой или в зале",
      story: "Мягкий чёрный кофе большого объёма — идеально сочетается с круассанами на завтрак или шоколадным брауни.",
      layers: [
        { name: "Слой свежего эспрессо", ratio: "2 шота", color: "#4E2E1E" },
        { name: "Подготовленная вода 92 °C", ratio: "До 350 мл", color: "#2D1910" }
      ]
    },
    {
      id: "cappuccino",
      category: "classic",
      badge: "Классика бара",
      photo: "./img/menu/cappuccino_eda.jpg",
      title: "Капучино",
      volume: "200 / 300 / 400 мл",
      price: "от 240 ₽",
      priceNum: 300,
      builderId: "cappuccino",
      hasMilk: true,
      descriptors: "200 мл — 240 ₽ · 300 мл — 300 ₽ · 400 мл — 350 ₽",
      origin: "Эспрессо-бленд + фермерское или безлактозное молоко",
      extraction: "9 бар на Nuova Simonelli Appia Life · глянцевая микропена",
      yieldInfo: "Три объёма на выбор: 200, 300 или 400 мл",
      serveTime: "Готовим с 08:30 · 7-й напиток в подарок",
      story: "Сбалансированный капучино с плотной сладкой пеной и латте-артом. По запросу добавим корицу или сироп DaVinci.",
      layers: [
        { name: "Бархатная молочная микропена", ratio: "Температура ~60 °C", color: "#EFE6D8" },
        { name: "Тёплое молоко", ratio: "Есть безлактозное", color: "#FAF6EE" },
        { name: "Свежий эспрессо", ratio: "Appia Life · 9 бар", color: "#5E3924" }
      ]
    },
    {
      id: "latte",
      category: "classic",
      badge: "Мягкий молочный",
      photo: "./img/menu/latte_eda.jpg",
      title: "Латте",
      volume: "200 / 300 / 400 мл",
      price: "от 220 ₽",
      priceNum: 280,
      builderId: "latte",
      hasMilk: true,
      descriptors: "200 мл — 220 ₽ · 300 мл — 280 ₽ · 400 мл — 340 ₽",
      origin: "Больше шелковистого молока + мягкий шот эспрессо",
      extraction: "Взбивание паром с тонким слоем сливочной пены",
      yieldInfo: "Три объёма на выбор: 200, 300 или 400 мл",
      serveTime: "В зале подаётся в высоком стекле или кружке",
      story: "Нежный и обволакивающий молочный кофе для спокойного утра на диване или прогулки по улице Энгельса.",
      layers: [
        { name: "Лёгкая шёлковая пена", ratio: "Топ-слой", color: "#F2ECE1" },
        { name: "Основная порция молока", ratio: "Можно без лактозы", color: "#FAF6EE" },
        { name: "Эспрессо-база", ratio: "Мягкая обжарка", color: "#6A422B" }
      ]
    },
    {
      id: "flat-white",
      category: "classic",
      badge: "Двойной шот",
      photo: "./img/menu/flat_white_eda.jpg",
      title: "Флэт Уайт",
      volume: "200 / 300 / 400 мл",
      price: "от 300 ₽",
      priceNum: 350,
      builderId: "flat-white",
      hasMilk: true,
      descriptors: "200 мл — 300 ₽ · 300 мл — 350 ₽ · 400 мл — 410 ₽",
      origin: "Двойная порция эспрессо + тонкая глянцевая микропена",
      extraction: "Двойной шот на Nuova Simonelli",
      yieldInfo: "Доступен в 200, 300 и 400 мл",
      serveTime: "С собой или в изумрудной кружке в зале",
      story: "Для тех, кому в капучино слишком много молока. Выразительный вкус зерна и гладкая сливочная текстура.",
      layers: [
        { name: "Тонкий глянцевый слой пены", ratio: "3–5 мм", color: "#E6DAC8" },
        { name: "Двойной эспрессо + молоко", ratio: "Максимум кофейного тела", color: "#4E3021" }
      ]
    },
    {
      id: "pourover",
      category: "classic",
      badge: "Альтернатива",
      photo: "./img/menu/pourover_eda.jpg",
      title: "Фильтр-кофе Пуровер",
      volume: "350 мл",
      price: "300 ₽",
      priceNum: 300,
      builderId: "pourover",
      hasMilk: false,
      milkText: "Чёрный фильтр без молока",
      descriptors: "Ручное заваривание через воронку · Зерно на выбор бариста",
      origin: "Светлая обжарка · актуальный лот на баре",
      extraction: "Ручной пролив через бумажный фильтр в стеклянный сервер",
      yieldInfo: "350 мл · прозрачный, ягодный и чистый вкус",
      serveTime: "Заваривается индивидуально (~4 минуты)",
      story: "Авторский чёрный кофе без горечи. Отлично раскрывается по мере остывания в паре с классическим чизкейком.",
      layers: [
        { name: "Фильтр-экстракция", ratio: "350 мл", color: "#4E2715" },
        { name: "Свежемолотое зерно под воронку", ratio: "Крупный помол", color: "#8C583A" }
      ]
    },
    {
      id: "arabika-crema",
      category: "classic",
      badge: "На сливках",
      photo: "./img/menu/arabika_crema.jpg",
      title: "Арабика крема́",
      volume: "300 мл",
      price: "420 ₽",
      priceNum: 420,
      hasMilk: false,
      milkText: "На нежных сливках",
      descriptors: "Свежий эспрессо · Бархатные сливки · Мягкая кремовая текстура",
      origin: "Кофе, приготовленный полностью на подогретых сливках",
      extraction: "Бережное взбивание со сливками до плотной пенки",
      yieldInfo: "300 мл · без приторной сладости",
      serveTime: "В наличии ежедневно",
      story: "Для ценителей плотной сливочной текстуры и чистого вкуса арабики без ярких сиропов.",
      layers: [
        { name: "Нежные взбитые сливки", ratio: "Основа 300 мл", color: "#EFE6D4" },
        { name: "Свежий шот арабики", ratio: "Насыщенный аромат", color: "#583522" }
      ]
    },
    {
      id: "raf-classic",
      category: "classic",
      badge: "Сливочный хит",
      photo: "./img/menu/raf_classic.jpg",
      title: "Раф Классический",
      volume: "300 мл",
      price: "310 ₽",
      priceNum: 310,
      hasMilk: false,
      milkText: "На сливках с ванильным сахаром",
      descriptors: "Эспрессо · Сливки 11% · Ванильный сахар · Взбит в одну пену",
      origin: "Классическая рецептура рафа на нежных сливках",
      extraction: "Взбивается единым циклом со сливками и ванилью",
      yieldInfo: "300 мл · десертная бархатная текстура",
      serveTime: "Готовим с открытия",
      story: "Плотный, ароматный и по-настоящему сливочный классический раф, который согревает с первого глотка.",
      layers: [
        { name: "Сливочно-ванильная пена", ratio: "300 мл", color: "#F2E9D8" },
        { name: "Эспрессо", ratio: "Мягкий баланс", color: "#68422C" }
      ]
    },

    // --- РАФЫ И МАТЧА (12) ---
    {
      id: "lavender-raf",
      category: "raf_matcha",
      badge: "Авторский раф",
      photo: "./img/real/lavender_raf.jpg",
      title: "Раф с лавандой",
      volume: "300 мл",
      price: "370 ₽",
      priceNum: 370,
      builderId: "lavender-raf",
      hasMilk: false,
      milkText: "На сливках с лавандой",
      descriptors: "Сливки · Натуральные цветки и сироп лаванды · Ванильный сахар",
      origin: "Эспрессо + цветки крымской лаванды + сироп DaVinci",
      extraction: "Взбивается единым циклом со сливками",
      yieldInfo: "300 мл · фирменный хит гостей",
      serveTime: "В наличии ежедневно · 7-й напиток в подарок",
      story: "Флагманский авторский напиток на Энгельса, 63: цветочный аромат лаванды нежно раскрывается в тёплой сливочной пене.",
      layers: [
        { name: "Цветки крымской лаванды", ratio: "Финиш", color: "#8C7AA8" },
        { name: "Сливки и ванильный сахар", ratio: "300 мл", color: "#EFEAE0" },
        { name: "Эспрессо-основа", ratio: "Nuova Simonelli", color: "#5A3825" }
      ]
    },
    {
      id: "honey-raf",
      category: "raf_matcha",
      badge: "С мёдом",
      photo: "./img/real/cup_bar.jpg",
      title: "Медовый раф",
      volume: "300 мл",
      price: "370 ₽",
      priceNum: 370,
      hasMilk: false,
      milkText: "На сливках с натуральным мёдом",
      descriptors: "Сливки 11% · Натуральный цветочный мёд · Свежий эспрессо",
      origin: "Природная сладость мёда вместо рафинированного сахара",
      extraction: "Медленно распускается в тёплом эспрессо и сливках",
      yieldInfo: "300 мл · тёплое уютное послевкусие",
      serveTime: "В наличии ежедневно",
      story: "Согревающий раф с цветочно-медовой нотой — отличный выбор на прохладную челябинскую погоду.",
      layers: [
        { name: "Натуральный мёд", ratio: "Цветочный баланс", color: "#D69E36" },
        { name: "Взбитые сливки и эспрессо", ratio: "300 мл", color: "#EAE0CE" }
      ]
    },
    {
      id: "choco-raf",
      category: "raf_matcha",
      badge: "Шоколадный",
      photo: "./img/menu/raf_choco.jpg",
      title: "Раф шоколадный",
      volume: "300 мл",
      price: "370 ₽",
      priceNum: 370,
      hasMilk: false,
      milkText: "На сливках с шоколадом",
      descriptors: "Сливки · Молочный шоколад · Какао · Двойная сливочная пенка",
      origin: "Десертное сочетание кофе и насыщенного шоколада",
      extraction: "Взбивается единым циклом со сливками",
      yieldInfo: "300 мл · густой шоколадный аромат",
      serveTime: "С собой или в зале",
      story: "Для тех, кто хочет более глубокую шоколадную горчинку внутри мягкого сливочного рафа.",
      layers: [
        { name: "Сливочная пена с какао", ratio: "Плотная шапка", color: "#6F432A" },
        { name: "Шоколад и эспрессо", ratio: "300 мл", color: "#3E2216" }
      ]
    },
    {
      id: "cheese-raf",
      category: "raf_matcha",
      badge: "Нежный вкус",
      photo: "./img/real/latte_cup.jpg",
      title: "Сырный раф",
      volume: "300 мл",
      price: "370 ₽",
      priceNum: 370,
      hasMilk: false,
      milkText: "На сливочно-сырной основе",
      descriptors: "Сливки · Творожно-сырная паста · Мягкий солоноватый контраст",
      origin: "Любимая классика гостей среди необычных рафов",
      extraction: "Тщательно эмульгируется со сливками в однородный крем",
      yieldInfo: "300 мл · напоминает жидкий чизкейк с кофе",
      serveTime: "Готовим под заказ",
      story: "Деликатная сырная нотка подчёркивает природную сладость сливок и даёт благородный кремовый финиш.",
      layers: [
        { name: "Сливочно-сырный крем", ratio: "Бархатная пена", color: "#F4EBD7" },
        { name: "Эспрессо-база", ratio: "300 мл", color: "#6B432C" }
      ]
    },
    {
      id: "halva-raf",
      category: "raf_matcha",
      badge: "Восточный",
      photo: "./img/menu/raf_halva.jpg",
      title: "Халва-раф",
      volume: "300 мл",
      price: "370 ₽",
      priceNum: 370,
      hasMilk: false,
      milkText: "На сливках с халвой",
      descriptors: "Подсолнечная халва · Сливки 11% · Ваниль · Свежий эспрессо",
      origin: "Насыщенный орехово-семечковый вкус восточной халвы",
      extraction: "Взбивается до плотной однородной пены со сливочной сладостью",
      yieldInfo: "300 мл · сытный и ароматный",
      serveTime: "Один из лидеров заказов на доставке",
      story: "Плотный десертный раф с ярким вкусом семечек и карамелизованной халвы.",
      layers: [
        { name: "Пена с крошкой халвы", ratio: "300 мл", color: "#D6C5A9" },
        { name: "Сливки и эспрессо", ratio: "Пряная сладость", color: "#664028" }
      ]
    },
    {
      id: "malina-raf",
      category: "raf_matcha",
      badge: "Ягодный хит",
      photo: "./img/menu/raf_malina.jpg",
      title: "Малиновый раф",
      volume: "300 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Сливки 11% + малина",
      descriptors: "Сливки 11% · Малиновый сироп · Сублимированная малина сверху",
      origin: "Сливочная основа + ягодный контраст",
      extraction: "Нежное взбивание с ароматным сиропом и ягодной посыпкой",
      yieldInfo: "300 мл · нежный розовый оттенок и ягодный финиш",
      serveTime: "В наличии ежедневно",
      story: "Сочетает сливочную мягкость классического рафа с живой кислинкой хрустящей сублимированной малины.",
      layers: [
        { name: "Сублимированная малина", ratio: "Хрустящий верх", color: "#B83B5E" },
        { name: "Малиновые сливки и эспрессо", ratio: "300 мл", color: "#E8BAC7" }
      ]
    },
    {
      id: "bounty-raf",
      category: "raf_matcha",
      badge: "Кокос + шоколад",
      photo: "./img/real/coffee_set.jpg",
      title: "Раф Баунти",
      volume: "300 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Сливки, кокос и шоколад",
      descriptors: "Кокосовый сироп · Сливки · Тёмный шоколад · Эспрессо",
      origin: "Десертный кокосово-шоколадный купаж на сливках",
      extraction: "Взбивается единым циклом до тропической кремовой пены",
      yieldInfo: "300 мл · сладкий тропический десерт в стакане",
      serveTime: "В наличии ежедневно",
      story: "Узнаваемый баланс нежного кокоса и шоколада — вкус тропического батончика в горячем кофе.",
      layers: [
        { name: "Шоколадно-кокосовая пенка", ratio: "300 мл", color: "#8B5E42" },
        { name: "Сливочный эспрессо", ratio: "Насыщенный баланс", color: "#4D2C1C" }
      ]
    },
    {
      id: "peanut-raf",
      category: "raf_matcha",
      badge: "Ореховый",
      photo: "./img/menu/latte_glass.jpg",
      title: "Раф арахисовый",
      volume: "300 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "На сливках с арахисовой пастой",
      descriptors: "Натуральная арахисовая паста · Сливки · Эспрессо · Карамельные ноты",
      origin: "Сытный авторский раф с густой ореховой текстурой",
      extraction: "Взбивается с арахисовой пастой до шёлковой плотности",
      yieldInfo: "300 мл · заменяет полноценный перекус",
      serveTime: "Готовим с открытия в 08:30",
      story: "Глубокий жареный аромат арахиса в бархатных сливках делает этот напиток идеальным к прохладному утру.",
      layers: [
        { name: "Сливочно-ореховая эмульсия", ratio: "300 мл", color: "#C99F6D" },
        { name: "Свежий эспрессо", ratio: "Базовая горчинка", color: "#54321F" }
      ]
    },
    {
      id: "malina-latte",
      category: "raf_matcha",
      badge: "Ягодный латте",
      photo: "./img/menu/latte_malina.jpg",
      title: "Малиновый латте",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: true,
      descriptors: "Молоко · Малиновый сироп · Эспрессо · Сублимированная малина",
      origin: "Более лёгкая молочная альтернатива малиновому рафу",
      extraction: "Взбитое молоко, эспрессо и яркая ягодная нота",
      yieldInfo: "300 мл · можно на безлактозном молоке",
      serveTime: "В наличии ежедневно",
      story: "Если хочется нежности латте с приятным малиновым ароматом и без лишней плотности сливок.",
      layers: [
        { name: "Сублимированная малина", ratio: "Ягодная посыпка", color: "#C24064" },
        { name: "Молоко с малиновым сиропом", ratio: "300 мл", color: "#F1D4DD" }
      ]
    },
    {
      id: "green-matcha",
      category: "raf_matcha",
      badge: "Японский чай",
      photo: "./img/menu/green_matcha.jpg",
      title: "Зелёная матча",
      volume: "300 мл",
      price: "310 ₽",
      priceNum: 310,
      hasMilk: true,
      descriptors: "Церемониальная зелёная матча · Фермерское или безлактозное молоко",
      origin: "Классический японский порошковый чай",
      extraction: "Взбивается до ровной изумрудной микропены без комочков",
      yieldInfo: "300 мл · мягкий природный тонус без кофе",
      serveTime: "Ежедневно с 08:30",
      story: "Бодрящий растительный вкус матчи с шелковистым молочным балансом — в стиле самого интерьера Botanica.",
      layers: [
        { name: "Матча + микропена молока", ratio: "300 мл", color: "#6F9263" }
      ]
    },
    {
      id: "blue-matcha",
      category: "raf_matcha",
      badge: "Без кофеина",
      photo: "./img/menu/blue_matcha.jpg",
      title: "Синяя Матча",
      volume: "300 мл",
      price: "310 ₽",
      priceNum: 310,
      hasMilk: true,
      descriptors: "Тайский голубой чай Чанг шу (анчан) · Молоко на выбор",
      origin: "Натуральные лепестки клитории тройчатой без кофеина",
      extraction: "Взбивается со сладким паром до небесно-голубого латте",
      yieldInfo: "300 мл · спокойно пить даже вечером",
      serveTime: "Доступна до закрытия в 20:00",
      story: "Красивый нежный напиток небесного оттенка с лёгкой травянисто-цветочной нотой и нулевым содержанием кофеина.",
      layers: [
        { name: "Небесный чай Чанг шу + молоко", ratio: "300 мл", color: "#7B98B8" }
      ]
    },
    {
      id: "berry-matcha",
      category: "raf_matcha",
      badge: "Хит без кофе",
      photo: "./img/real/berry_matcha.jpg",
      title: "Свекольно-малиновая матча",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      builderId: "berry-matcha",
      hasMilk: true,
      descriptors: "Свекольная пудра · Малиновый сироп · Молоко · Сублимированная малина",
      origin: "Розовый авторский микс без кофеина",
      extraction: "Бархатное взбивание с молоком до кремовой пенки",
      yieldInfo: "300 мл · можно на безлактозном молоке",
      serveTime: "Визитная карточка ягодного меню",
      story: "Природная мягкая сладость свекольного сока и свежесть малины создают яркий десертный напиток без кофеина.",
      layers: [
        { name: "Сублимированная малина", ratio: "Хрустящая шапка", color: "#B83B5E" },
        { name: "Свекольная основа и молоко", ratio: "300 мл", color: "#E6A4B4" }
      ]
    },

    // --- ГОРЯЧИЕ НАПИТКИ (8) ---
    {
      id: "cacao",
      category: "hot",
      badge: "Уютное тепло",
      photo: "./img/menu/cacao.jpg",
      title: "Какао с маршмеллоу",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: true,
      descriptors: "Какао-порошок · Тёплое молоко · Воздушные маршмеллоу сверху",
      origin: "Детский и взрослый фаворит в прохладную погоду",
      extraction: "Подогревается паровой форсункой до шёлковой гладкости",
      yieldInfo: "300 мл · тающие маршмеллоу поверх пены",
      serveTime: "Ежедневно до 20:00",
      story: "Насыщенный домашний какао без кофейной горчинки, который приятно взять на вечернюю прогулку по центру.",
      layers: [
        { name: "Мини-маршмеллоу", ratio: "Тёплый финиш", color: "#F6F1EA" },
        { name: "Молочный какао", ratio: "300 мл", color: "#68402C" }
      ]
    },
    {
      id: "hot-chocolate",
      category: "hot",
      badge: "Густой десерт",
      photo: "./img/menu/hot_choco.jpg",
      title: "Горячий шоколад",
      volume: "300 мл",
      price: "450 ₽",
      priceNum: 450,
      hasMilk: true,
      descriptors: "Натуральный молочный шоколад · Тёплое молоко · Бархатная густота",
      origin: "Готовится на настоящем растопленном молочном шоколаде",
      extraction: "Медленное взбивание до густой тягучей консистенции",
      yieldInfo: "300 мл · плотный шоколадный напиток",
      serveTime: "Готовим под заказ",
      story: "Не путать с обычным какао — это насыщенный жидкий шоколад на натуральном молоке для настоящих сладкоежек.",
      layers: [
        { name: "Густой молочный шоколад", ratio: "300 мл", color: "#3A1F14" }
      ]
    },
    {
      id: "spiced-bumble",
      category: "hot",
      badge: "Горячий микс",
      photo: "./img/real/spiced_cup.jpg",
      title: "Пряный Бамбл",
      volume: "350 мл",
      price: "420 ₽",
      priceNum: 420,
      builderId: "spiced-bumble",
      hasMilk: false,
      milkText: "Апельсиновый сок и специи",
      descriptors: "Горячий апельсиновый сок · Свежий эспрессо · Пряный сироп со специями",
      origin: "Фирменный горячий цитрусово-пряный кофе",
      extraction: "Слоистая заливка свежего шота поверх подогретого сока",
      yieldInfo: "350 мл · яркий бодрящий вкус",
      serveTime: "Есть также холодный «Бамбл Шмель»",
      story: "Согревающий цитрусовый бестселлер: специи и апельсин подчеркивают плотную сладость свежего эспрессо.",
      layers: [
        { name: "Слой свежего эспрессо", ratio: "Крема сверху", color: "#3A2014" },
        { name: "Апельсиновый сок и специи", ratio: "350 мл", color: "#D9822B" }
      ]
    },
    {
      id: "glintvein",
      category: "hot",
      badge: "Без алкоголя",
      photo: "./img/menu/glintvein.jpg",
      title: "Глинтвейн безалкогольный",
      volume: "350 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Ягодно-виноградный согревающий",
      descriptors: "Вишнёвый/виноградный сок · Корица · Гвоздика · Апельсин и специи",
      origin: "Согревающий классический напиток без алкоголя и кофеина",
      extraction: "Прогревается паром вместе с цитрусом и пряностями",
      yieldInfo: "350 мл · аромат глинтвейна с собой",
      serveTime: "Готовим ежедневно",
      story: "Ароматные зимние и осенние специи, долька цитруса и ягодная основа создают уют в любой сезон.",
      layers: [
        { name: "Пряный ягодный купаж со специями", ratio: "350 мл", color: "#7B1E2E" }
      ]
    },
    {
      id: "punsh-oblepiha",
      category: "hot",
      badge: "Витаминный",
      photo: "./img/menu/punsh_oblepiha.jpg",
      title: "Облепиховый пунш",
      volume: "350 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Натуральная ягода облепихи",
      descriptors: "Пюре облепихи · Апельсин · Мёд/сироп · Согревающие специи",
      origin: "Насыщенный витаминный пунш без кофеина",
      extraction: "Прогревается до яркого золотистого настоя",
      yieldInfo: "350 мл · освежающая ягодная кислинка",
      serveTime: "С собой или в зале",
      story: "Янтарный густой напиток на спелой облепихе, который моментально согревает и поднимает настроение.",
      layers: [
        { name: "Ягодное пюре облепихи и цитрус", ratio: "350 мл", color: "#D87A24" }
      ]
    },
    {
      id: "punsh-asian",
      category: "hot",
      badge: "Экзотика",
      photo: "./img/menu/punsh_asian.jpg",
      title: "Азиатский пунш",
      volume: "350 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Грейпфрут, банан, имбирь",
      descriptors: "Грейпфрутовый сок · Пюре банана · Свежий имбирь · Специи",
      origin: "Необычный авторский пряно-фруктовый микс",
      extraction: "Прогревается со свежим имбирём до мягкой пряности",
      yieldInfo: "350 мл · пикантный цитрус и шелковистый банан",
      serveTime: "Доступен в горячем меню",
      story: "Бархатная текстура банана сглаживает яркую горчинку грейпфрута и согревающую остроту свежего имбиря.",
      layers: [
        { name: "Грейпфрут, банан и свежий имбирь", ratio: "350 мл", color: "#D96A4F" }
      ]
    },
    {
      id: "punsh-xmas",
      category: "hot",
      badge: "Праздничный",
      photo: "./img/menu/punsh_xmas.jpg",
      title: "Рождественский пунш",
      volume: "350 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Апельсин, манго, брусника",
      descriptors: "Апельсин · Манго · Брусника · Ягодный сироп со специями",
      origin: "Сезонный фруктово-ягодный хит без кофеина",
      extraction: "Бережный прогрев для раскрытия аромата ягод",
      yieldInfo: "350 мл · баланс тропиков и лесной брусники",
      serveTime: "Ежедневно до 20:00",
      story: "Лесная брусника в союзе со сладким манго и апельсином — яркий вкус в любое время года.",
      layers: [
        { name: "Ягодный микс с брусникой и манго", ratio: "350 мл", color: "#B83B48" }
      ]
    },
    {
      id: "punsh-ginger",
      category: "hot",
      badge: "Имбирь и лимон",
      photo: "./img/menu/bumble_spiced.jpg",
      title: "Имбирный пунш",
      volume: "300 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Имбирь, лимон, корица, мускатный орех",
      descriptors: "Свежий имбирь · Сок лимона · Корица · Мускатный орех",
      origin: "Натуральный тонизирующий напиток без кофеина",
      extraction: "Паровой прогрев свежего имбиря со специями",
      yieldInfo: "300 мл · мощный согревающий эффект",
      serveTime: "Готовим с открытия в 08:30",
      story: "Островато-свежий пряный букет с лимоном, корицей и щепоткой мускатного ореха — то, что нужно после ветра на улице.",
      layers: [
        { name: "Имбирно-лимонный настой со специями", ratio: "300 мл", color: "#C68436" }
      ]
    },

    // --- ХОЛОДНЫЕ И МИЛКШЕЙКИ (12) ---
    {
      id: "ice-latte",
      category: "cold",
      badge: "Со льдом",
      photo: "./img/menu/ice_latte.jpg",
      title: "Айс латте",
      volume: "300 мл",
      price: "320 ₽",
      priceNum: 320,
      hasMilk: true,
      descriptors: "Свежий эспрессо · Холодное молоко · Кубики льда",
      origin: "Классический холодный молочный кофе",
      extraction: "Свежий шот охлаждается в молоке со льдом",
      yieldInfo: "300 мл · можно на безлактозном молоке",
      serveTime: "С собой в прозрачном стакане или в зале",
      story: "Лёгкий и освежающий молочный кофе со льдом на каждый солнечный день в центре Челябинска.",
      layers: [
        { name: "Свежий эспрессо сверху", ratio: "Красивый мрамор", color: "#68422C" },
        { name: "Холодное молоко и лёд", ratio: "300 мл", color: "#F6EFE5" }
      ]
    },
    {
      id: "espresso-tonic",
      category: "cold",
      badge: "Игристый кофе",
      photo: "./img/menu/espresso_tonic.jpg",
      title: "Эспрессо-тоник",
      volume: "300 мл",
      price: "320 ₽",
      priceNum: 320,
      hasMilk: false,
      milkText: "На тонике со льдом",
      descriptors: "Охлаждённый тоник · Кубики льда · Двойной шот эспрессо",
      origin: "Чистая бодрящая альтернатива без молока",
      extraction: "Плавное наслаивание эспрессо поверх игристого тоника",
      yieldInfo: "300 мл · освежающая хинная горчинка",
      serveTime: "Популярный выбор после обеда",
      story: "Контраст газированного тоника, льда и свежесваренного эспрессо мгновенно освежает и заряжает энергией.",
      layers: [
        { name: "Свежесваренный эспрессо", ratio: "Верхний слой", color: "#4D2C1C" },
        { name: "Тоник и лёд", ratio: "300 мл", color: "#D6DFD8" }
      ]
    },
    {
      id: "bumble-ice",
      category: "cold",
      badge: "Холодный цитрус",
      photo: "./img/menu/bumble_ice.jpg",
      title: "Бамбл Шмель",
      volume: "300 мл",
      price: "400 ₽",
      priceNum: 400,
      hasMilk: false,
      milkText: "Апельсиновый сок, лёд, карамельный сироп",
      descriptors: "Охлаждённый апельсиновый сок · Эспрессо · Карамельный сироп · Лёд",
      origin: "Холодная версия любимого бамбла с полосатым переходом слоёв",
      extraction: "Слоистая подача поверх льда",
      yieldInfo: "300 мл · сочный апельсин + бодрящий эспрессо",
      serveTime: "В наличии ежедневно",
      story: "Яркий слоистый кофейный лимонад со сладким карамельным акцентом и свежим эспрессо.",
      layers: [
        { name: "Слой эспрессо", ratio: "Верх", color: "#3A2014" },
        { name: "Апельсиновый сок со льдом и карамелью", ratio: "300 мл", color: "#E3902E" }
      ]
    },
    {
      id: "green-special",
      category: "cold",
      badge: "Авторский айс",
      photo: "./img/menu/green_special.jpg",
      title: "Грин Спешл",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: false,
      milkText: "Матча, вишня и грейпфрут",
      descriptors: "Зелёная матча · Вишнёвый сироп · Грейпфрутовый сок · Лёд",
      origin: "Тонизирующий бескофейный микс бара",
      extraction: "Эффектная подача слоями в прозрачном стакане",
      yieldInfo: "300 мл · без молока",
      serveTime: "Ежедневно до 20:00",
      story: "Необычное сочетание травянистой зелёной матчи, сочного грейпфрута и сладкой вишни — ярко и бодро без кофе.",
      layers: [
        { name: "Холодная зелёная матча", ratio: "Верхний слой", color: "#5E8852" },
        { name: "Грейпфрутовый сок и вишня", ratio: "300 мл", color: "#C64552" }
      ]
    },
    {
      id: "frappuccino",
      category: "cold",
      badge: "Со сливками 33%",
      photo: "./img/menu/frappuccino.jpg",
      title: "Фраппучино",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: false,
      milkText: "Со взбитыми сливками 33%",
      descriptors: "Эспрессо · Молоко · Сливки 33% · Карамельный и шоколадный топпинг",
      origin: "Холодный кофейный десерт в большом стакане",
      extraction: "Взбивается со льдом и подаётся под шапкой сливок 33%",
      yieldInfo: "300 мл · прохладный и сливочный",
      serveTime: "С собой через трубочку",
      story: "Густой кофейный шейк со льдом, увенчанный нежными сливками 33% и карамельно-шоколадным рисунком.",
      layers: [
        { name: "Взбитые сливки 33%, карамель и шоколад", ratio: "Десертная шапка", color: "#F6EFE5" },
        { name: "Кофейная основа со льдом", ratio: "300 мл", color: "#9C7554" }
      ]
    },
    {
      id: "thai-frappe",
      category: "cold",
      badge: "Кардамон и кокос",
      photo: "./img/menu/thai_frappe.jpg",
      title: "Тай фраппе",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: false,
      milkText: "Кокосовое и сгущённое молоко",
      descriptors: "Эспрессо · Кардамон · Кокосовое и сгущённое молоко · Сливки 33%",
      origin: "Ароматный холодный кофе в азиатском стиле",
      extraction: "Смешивается со специей кардамона и кокосом",
      yieldInfo: "300 мл · экзотическая сладость и свежесть",
      serveTime: "В наличии ежедневно",
      story: "Сладкое сгущённое и кокосовое молоко смягчают крепкий кофе, а молотый кардамон добавляет тонкий восточный шлейф.",
      layers: [
        { name: "Сливки 33% и кардамон", ratio: "Ароматный верх", color: "#EDE4D5" },
        { name: "Эспрессо с кокосом и сгущёнкой", ratio: "300 мл", color: "#9E7857" }
      ]
    },
    {
      id: "limonad-blue",
      category: "cold",
      badge: "Лимонад",
      photo: "./img/menu/limonad_blue.jpg",
      title: "Лимонад Блю кюрасао",
      volume: "300 мл",
      price: "300 ₽",
      priceNum: 300,
      hasMilk: false,
      milkText: "Цитрусовый газированный",
      descriptors: "Сироп Блю кюрасао · Лимон · Свежая мята · Газированная вода · Лёд",
      origin: "Яркий освежающий лимонад для жаркой погоды",
      extraction: "Готовится сразу перед отдачей со льдом и мятой",
      yieldInfo: "300 мл · чистая цитрусовая свежесть",
      serveTime: "Быстро готовим с собой",
      story: "Насыщенный лазурный оттенок, свежая мята и бодрящая кислинка лимона — отличный выбор без кофеина.",
      layers: [
        { name: "Мята, лимон и цитрусовый лимонад", ratio: "300 мл", color: "#4C8EB5" }
      ]
    },
    {
      id: "limonad-alpiyskie",
      category: "cold",
      badge: "Лимонад + розмарин",
      photo: "./img/menu/limonad_alpiyskie.jpg",
      title: "Лимонад Альпийские травы",
      volume: "300 мл",
      price: "330 ₽",
      priceNum: 330,
      hasMilk: false,
      milkText: "Свежий апельсин и розмарин",
      descriptors: "Травяной сироп · Дольки апельсина · Веточка розмарина · Содовая",
      origin: "Свежий ботанический лимонад",
      extraction: "Настаивается на свежем апельсине и хвойном розмарине",
      yieldInfo: "300 мл · несладкий освежающий профиль",
      serveTime: "В наличии ежедневно",
      story: "Свежая хвойная нота розмарина в союзе со сладким апельсином — фирменный «ботанический» характер.",
      layers: [
        { name: "Розмарин, апельсин и травяной сироп", ratio: "300 мл", color: "#7AA874" }
      ]
    },
    {
      id: "limonad-sunrise",
      category: "cold",
      badge: "Лимонад",
      photo: "./img/menu/limonad_sunrise.jpg",
      title: "Лимонад Санрайз",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: false,
      milkText: "Апельсин и гранат",
      descriptors: "Апельсиновый сок · Гранатовый сироп гренадин · Содовая · Лёд",
      origin: "Безалкогольная классика с градиентом заката",
      extraction: "Слоистая подача апельсина и гренадина поверх льда",
      yieldInfo: "300 мл · сладкий фруктовый вкус",
      serveTime: "С собой или в зале",
      story: "Лёгкий и яркий цитрусово-гранатовый лимонад, который любят и дети, и взрослые.",
      layers: [
        { name: "Апельсиновый сок + гренадин", ratio: "300 мл", color: "#DF6F42" }
      ]
    },
    {
      id: "limonad-ginger",
      category: "cold",
      badge: "Освежающий",
      photo: "./img/menu/limonad_ginger.jpg",
      title: "Лимонад Имбирный",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: false,
      milkText: "Имбирь и цитрус",
      descriptors: "Настой свежего имбиря · Лимонный сок · Газированная вода · Лёд",
      origin: "Тонизирующий пряный лимонад",
      extraction: "Игристая вода + живая остринка имбиря",
      yieldInfo: "300 мл · отлично освежает",
      serveTime: "Ежедневно до 20:00",
      story: "Баланс лёгкой имбирной остроты и лимонной свежести без излишней сладости.",
      layers: [
        { name: "Имбирь, лимон и содовая со льдом", ratio: "300 мл", color: "#D1AF56" }
      ]
    },
    {
      id: "milkshake-berry-mango",
      category: "cold",
      badge: "Милкшейк · 2 вкуса",
      photo: "./img/menu/milkshake_strawberry.jpg",
      title: "Милкшейк: Клубника / Манго",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: true,
      descriptors: "Молоко · Пломбир/сливки · Клубничный или Банан-манго на выбор",
      origin: "Холодные ягодно-тропические молочные коктейли Botanica",
      extraction: "Взбивается до воздушной прохладной пены",
      yieldInfo: "300 мл · уточните вкус у бариста (Клубника или Банан-манго)",
      serveTime: "В наличии ежедневно",
      story: "Сладкие сливочные коктейли со спелой клубникой или тропическим дуэтом банана и манго.",
      layers: [
        { name: "Сливочно-фруктовый милкшейк", ratio: "300 мл", color: "#E68CA4" }
      ]
    },
    {
      id: "milkshake-classic-choco",
      category: "cold",
      badge: "Милкшейк · 2 вкуса",
      photo: "./img/menu/milkshake_choco.jpg",
      title: "Милкшейк: Ваниль / Шоколад",
      volume: "300 мл",
      price: "350 ₽",
      priceNum: 350,
      hasMilk: true,
      descriptors: "Молоко · Сливочная база · Ванильный или Шоколадный вкус на выбор",
      origin: "Классические молочные коктейли бара",
      extraction: "Пышная охлаждённая текстура",
      yieldInfo: "300 мл · Ванильный или Шоколадный",
      serveTime: "С собой в прозрачном купольном стакане",
      story: "Густые классические милкшейки, с которыми приятно посидеть на диване или пройтись по парку.",
      layers: [
        { name: "Молочно-сливочный шейк", ratio: "300 мл", color: "#6F432B" }
      ]
    },

    // --- КРУАССАНЫ И КАША (4) ---
    {
      id: "oatmeal-chia",
      category: "breakfast",
      badge: "Завтрак · 180 г",
      photo: "./img/real/oatmeal.jpg",
      title: "Каша овсяная с чиа",
      volume: "180 г",
      price: "180 ₽",
      priceNum: 180,
      descriptors: "Овсяные хлопья · Семена чиа · Сливки · На воде или молоке",
      origin: "Утреннее меню кофейни на Энгельса, 63",
      extraction: "По желанию добавим ягоды, орехи или сухофрукты",
      yieldInfo: "180 г · с собой или позавтракать на диване",
      serveTime: "Ежедневно с открытия в 08:30",
      story: "Тёплый, нежный и питательный завтрак перед парами или рабочим днём в центре города.",
      layers: [
        { name: "Ягоды, орехи и сухофрукты", ratio: "Топпинг по желанию", color: "#A23E48" },
        { name: "Овсянка с чиа и сливками", ratio: "180 г", color: "#E6DAC2" }
      ]
    },
    {
      id: "croissant-veg",
      category: "breakfast",
      badge: "Сытный круассан",
      photo: "./img/menu/kruassan_ovoschi.jpg",
      title: "Круассан с овощами и сыром",
      volume: "150 г",
      price: "420 ₽",
      priceNum: 420,
      descriptors: "Пшеничный круассан · Сливочный и плавленый сыры · Томат · Огурец",
      origin: "Сытный свежий сэндвич-круассан",
      extraction: "Собирается из свежих овощей и мягкой сырной пары",
      yieldInfo: "150 г · без мяса, лёгкий хрустящий вариант",
      serveTime: "В наличии на витрине",
      story: "Воздушный слоёный круассан с сочными томатами, хрустящим огурцом и сразу двумя видами сыра.",
      layers: [
        { name: "Свежий томат и огурец", ratio: "Сочность", color: "#79A269" },
        { name: "Сливочный и плавленый сыры", ratio: "Нежная начинка", color: "#F2DFAC" },
        { name: "Хрустящий круассан", ratio: "150 г", color: "#C8955B" }
      ]
    },
    {
      id: "croissant-turkey",
      category: "breakfast",
      badge: "Сытный круассан",
      photo: "./img/menu/kruassan_indeyka.jpg",
      title: "Круассан с ветчиной из индейки",
      volume: "160 г",
      price: "440 ₽",
      priceNum: 440,
      descriptors: "Мягкий круассан · Ветчина из индейки · Два сыра · Сочные томаты",
      origin: "Один из самых сытных перекусов в кофейне",
      extraction: "Слоёный круассан, нежная индейка и спелые томаты",
      yieldInfo: "160 г · полноценный завтрак или ланч",
      serveTime: "С собой или в зале с американо",
      story: "Удачный баланс нежного мяса индейки, сливочного и плавленого сыра и спелых помидоров.",
      layers: [
        { name: "Ветчина из индейки и томаты", ratio: "Сытный центр", color: "#C97D6E" },
        { name: "Два сыра + пшеничный круассан", ratio: "160 г", color: "#D4A36A" }
      ]
    },
    {
      id: "croissant-fish",
      category: "breakfast",
      badge: "Хит перекуса",
      photo: "./img/menu/kruassan_ryba.jpg",
      title: "Круассан с рыбой",
      volume: "120 г",
      price: "460 ₽",
      priceNum: 460,
      descriptors: "Слабосолёная красная рыба · Творожный сыр · Свежий огурец",
      origin: "Премиальный круассан витрины Botanica",
      extraction: "Хрустящий круассан, мягкий творожный крем и филе красной рыбы",
      yieldInfo: "120 г · идеальная пара к фильтр-пуроверу или капучино",
      serveTime: "В наличии на баре",
      story: "Сочетание слабосолёной красной рыбы, нежного творожного сыра и хрустящего огурца в тёплом слоёном круассане.",
      layers: [
        { name: "Слабосолёная красная рыба", ratio: "Главный акцент", color: "#D67C68" },
        { name: "Творожный сыр и свежий огурец", ratio: "Сбалансированная начинка", color: "#EAE5DA" },
        { name: "Слоёный круассан", ratio: "120 г", color: "#C8955B" }
      ]
    },

    // --- ДЕСЕРТЫ И МОТИ (8) ---
    {
      id: "cheesecake-ny",
      category: "desserts",
      badge: "Классика · 100 г",
      photo: "./img/real/filter_cheesecake.jpg",
      title: "Чизкейк Нью-Йорк",
      volume: "100 г",
      price: "250 ₽",
      priceNum: 250,
      descriptors: "Сливочный сыр · Тонкий песочный корж · Классическое запекание",
      origin: "Витрина десертов кофейни Botanica",
      extraction: "Плотная шелковистая структура без приторности",
      yieldInfo: "100 г · классический вкус",
      serveTime: "Ежедневно с 08:30",
      story: "Неизменная кофейная классика к фильтру или капучино — нежный творожно-сливочный вкус на рассыпчатой основе.",
      layers: [
        { name: "Сливочно-сырный слой", ratio: "85 г", color: "#F5EAD4" },
        { name: "Песочная основа", ratio: "15 г", color: "#C69A6B" }
      ]
    },
    {
      id: "cheesecake-berry",
      category: "desserts",
      badge: "Ягодный · 100 г",
      photo: "./img/menu/cheesecake_blueberry.jpg",
      title: "Чизкейк черничный / клубничный",
      volume: "100 г",
      price: "от 275 ₽",
      priceNum: 275,
      descriptors: "Сливочный чизкейк · Ягодный слой (Черника 300 ₽ / Клубника 275 ₽)",
      origin: "Лёгкая ягодная версия классического чизкейка",
      extraction: "Свежее ягодное желе/конфитюр поверх нежного сырного мусса",
      yieldInfo: "100 г · на витрине в цоколе",
      serveTime: "С собой или на тарелке в зале",
      story: "Сочетает кремовую текстуру чизкейка с приятной ягодной кислинкой спелой черники или клубники.",
      layers: [
        { name: "Ягодный верх (черника / клубника)", ratio: "Свежая кислинка", color: "#68426E" },
        { name: "Творожно-сливочная основа", ratio: "100 г", color: "#F3E8D2" }
      ]
    },
    {
      id: "cheesecake-banana-mango",
      category: "desserts",
      badge: "Фруктовый · 100 г",
      photo: "./img/menu/cheesecake_banana.jpg",
      title: "Чизкейк банановый / Манго",
      volume: "100–120 г",
      price: "от 280 ₽",
      priceNum: 280,
      descriptors: "Шоколадное печенье или манго-маракуйя · Сливочный сыр",
      origin: "Десертные сезонные вариации на витрине",
      extraction: "Насыщенный шоколадный корж или тропический топпинг",
      yieldInfo: "100–120 г · в наличии по сезону",
      serveTime: "Уточняйте актуальный вкус дня у бариста",
      story: "Банановый чизкейк с крошкой шоколадного печенья и тропический вариант Манго-маракуйя для тех, кто ищет яркие сочетания.",
      layers: [
        { name: "Банан-шоколад или Манго-маракуйя", ratio: "Десертный слой", color: "#D69E36" },
        { name: "Сливочный мусс на корже", ratio: "100–120 г", color: "#4D3324" }
      ]
    },
    {
      id: "whoopie-pie",
      category: "desserts",
      badge: "Хит витрины",
      photo: "./img/real/whoopie_pie.jpg",
      title: "Вупи-пай",
      volume: "120 г",
      price: "350 ₽",
      priceNum: 350,
      descriptors: "Два мягких какао-бисквита · Воздушная прослойка сливочного крема",
      origin: "Фирменный шоколадный десерт на Энгельса, 63",
      extraction: "Хранится охлаждённым в стеклянной витрине",
      yieldInfo: "120 г · удобно забрать в боксе с собой",
      serveTime: "В наличии ежедневно",
      story: "Самый узнаваемый бисквитный сэндвич кофейни: влажные шоколадные коржи с лёгким, не приторным кремом внутри.",
      layers: [
        { name: "Мягкий какао-бисквит", ratio: "Верх и низ", color: "#362218" },
        { name: "Сливочный крем", ratio: "Густая середина", color: "#F2EDE2" }
      ]
    },
    {
      id: "brownie-caramel",
      category: "desserts",
      badge: "Шоколад · орех",
      photo: "./img/real/brownie.jpg",
      title: "Брауни с карамелью / вишней",
      volume: "75–100 г",
      price: "от 300 ₽",
      priceNum: 350,
      descriptors: "Плотный шоколад · Карамель и пекан (350 ₽) или с вишней (300 ₽)",
      origin: "Концентрированный шоколадный брауни",
      extraction: "Идеальная пара к чёрному эспрессо или американо",
      yieldInfo: "75–100 г",
      serveTime: "На витрине бара",
      story: "Влажное, насыщенное пирожное из тёмного шоколада с тягучей карамелью и орехами или сочной вишней.",
      layers: [
        { name: "Карамель и орех / вишня", ratio: "Верхний слой", color: "#A66332" },
        { name: "Влажный шоколадный брауни", ratio: "75–100 г", color: "#2D180F" }
      ]
    },
    {
      id: "tart-cherry",
      category: "desserts",
      badge: "Тарталетка",
      photo: "./img/menu/tart_cherry.jpg",
      title: "Тарталетка шоколадная с вишней",
      volume: "100 г",
      price: "340 ₽",
      priceNum: 340,
      descriptors: "Шоколадное сабле · Ганаш из тёмного шоколада · Спелая вишня",
      origin: "Десерт с яркой ягодной кислинкой",
      extraction: "Хрустящая основа и нежный шоколадный ганаш",
      yieldInfo: "100 г",
      serveTime: "Доступна на витрине",
      story: "Хрустящая песочная тарталетка с густым шоколадным ганашем и сочными ягодами вишни.",
      layers: [
        { name: "Спелая вишня в желе", ratio: "Ягодный центр", color: "#8C1E33" },
        { name: "Шоколадный ганаш и корж сабле", ratio: "100 г", color: "#3A2218" }
      ]
    },
    {
      id: "dubai-chocolate",
      category: "desserts",
      badge: "Хрустящий хит",
      photo: "./img/menu/dubai_choco.jpg",
      title: "Дубайский шоколад",
      volume: "45 г",
      price: "450 ₽",
      priceNum: 450,
      descriptors: "Фисташковая паста · Молочный шоколад · Тесто катаифи · Урбеч",
      origin: "Ручная витрина сладостей Botanica",
      extraction: "Хрустящая начинка из теста катаифи в настоящей фисташковой пасте",
      yieldInfo: "45 г · порция под чашку эспрессо",
      serveTime: "Малые партии на витрине",
      story: "Тот самый хрустящий дубайский шоколад с щедрым слоем ореховой фисташковой пасты и золотистых нитей катаифи.",
      layers: [
        { name: "Оболочка из молочного шоколада", ratio: "Глянцевый корпус", color: "#522E1E" },
        { name: "Фисташковая паста, катаифи и урбеч", ratio: "45 г", color: "#7B9854" }
      ]
    },
    {
      id: "mochi-assorted",
      category: "desserts",
      badge: "Японские моти",
      photo: "./img/menu/moti_marakuya.jpg",
      title: "Моти: Маракуйя / Малина / Черника",
      volume: "85 г",
      price: "295 ₽",
      priceNum: 295,
      descriptors: "Рисовое тесто · Сливочно-сырный крем · Ягодный/тропический центр",
      origin: "Также бывают Моти Банан-Нутелла и Орео на витрине",
      extraction: "Нежная тянущаяся оболочка из рисовой муки",
      yieldInfo: "85 г · охлаждённое хранение",
      serveTime: "В наличии на витрине",
      story: "Лёгкий японский десерт из мягкого рисового теста с нежным сливочным кремом и яркой ягодной серединкой.",
      layers: [
        { name: "Тонкое рисовое тесто", ratio: "Мягкая оболочка", color: "#F2D492" },
        { name: "Сливочный крем и фруктовый центр", ratio: "85 г", color: "#D68246" }
      ]
    },

    // --- ЧАЙ И ВОДА (4) ---
    {
      id: "spiced-chai-latte",
      category: "tea_water",
      badge: "Пряный чай",
      photo: "./img/real/latte_cup.jpg",
      title: "Пряный чай-латте",
      volume: "300 мл",
      price: "280 ₽",
      priceNum: 280,
      hasMilk: true,
      descriptors: "Индийский чай масала со специями · Взбитая молочная пена",
      origin: "Ароматный чайный латте с кардамоном и корицей",
      extraction: "Взбивается паром с молоком (есть безлактозное)",
      yieldInfo: "300 мл · согревает мягче кофе",
      serveTime: "Ежедневно с 08:30",
      story: "Пряная композиция корицы, гвоздики и имбиря в сочетании с мягкой молочной пенкой.",
      layers: [
        { name: "Пряности и чёрный чай со взбитым молоком", ratio: "300 мл", color: "#C69A6B" }
      ]
    },
    {
      id: "leaf-tea-puer",
      category: "tea_water",
      badge: "Листовой чай",
      photo: "./img/real/cup_bar.jpg",
      title: "Чай зелёный / чёрный / Пуэр",
      volume: "350 мл",
      price: "от 220 ₽",
      priceNum: 220,
      hasMilk: false,
      milkText: "Чистый листовой чай",
      descriptors: "Классический зелёный или чёрный (220 ₽) · Выдержанный Пуэр (260 ₽)",
      origin: "Крупнолистовой чай без искусственных ароматизаторов",
      extraction: "Чистое горячее заваривание в 350 мл",
      yieldInfo: "350 мл · с собой или в кружке",
      serveTime: "Ежедневно до 20:00",
      story: "Для спокойного чаепития в зале — лёгкий зелёный, классический чёрный или глубокий землистый Пуэр.",
      layers: [
        { name: "Настой листового чая", ratio: "350 мл", color: "#685535" }
      ]
    },
    {
      id: "fruit-tea-summer",
      category: "tea_water",
      badge: "Ягодный сбор",
      photo: "./img/menu/malina_cup.jpg",
      title: "Чай Клубничный фреш / Летний дар",
      volume: "350 мл",
      price: "370 ₽",
      priceNum: 370,
      hasMilk: false,
      milkText: "Фруктово-ягодный чай",
      descriptors: "Ягодное пюре и фрукты · Ароматная чайная основа · Согревает",
      origin: "Два ярких согревающих ягодно-фруктовых купажа",
      extraction: "Настаивается с ягодами, фруктами и мягким сиропом",
      yieldInfo: "350 мл · Клубничный фреш или Летний дар",
      serveTime: "В наличии ежедневно",
      story: "Ароматный ягодный чай, который прекрасно заменяет десерт в прохладную погоду.",
      layers: [
        { name: "Ягодно-фруктовый чайный настой", ratio: "350 мл", color: "#B83B5E" }
      ]
    },
    {
      id: "water-bottled",
      category: "tea_water",
      badge: "Вода с собой",
      photo: "./img/menu/water_still.jpg",
      title: "Питьевая вода",
      volume: "330 / 500 мл",
      price: "от 90 ₽",
      priceNum: 150,
      hasMilk: false,
      milkText: "Бутилированная вода",
      descriptors: "Негазированная или газированная 500 мл (150 ₽) · Детская 330 мл (90 ₽)",
      origin: "Охлаждённая или комнатной температуры на баре",
      extraction: "Удобная бутылка с собой",
      yieldInfo: "500 мл (негаз / газ) или 330 мл (детская)",
      serveTime: "В наличии в холодильнике",
      story: "Чистая бутилированная питьевая вода — негазированная, газированная 0,5 л или компактная детская бутылочка 0,33 л к кофе и в дорогу.",
      layers: [
        { name: "Питьевая вода (негазированная / газированная)", ratio: "330 / 500 мл", color: "#89B399" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. ПОДВИЖНАЯ ВИТРИНА ДЕСЕРТОВ, МОТИ И КРУАССАНОВ (100% РЕАЛЬНЫЕ ФОТО)
     ------------------------------------------------------------------------ */
  const BAKERY_VITRINE = [
    {
      category: "desserts",
      bakeTime: "Десерт · 120 г",
      photo: "./img/real/whoopie_pie.jpg",
      title: "Вупи-пай шоколадный",
      volume: "120 г",
      price: "350 ₽",
      priceNum: 350,
      descriptors: "Какао-бисквит · Воздушный сливочный крем",
      origin: "Фирменная витрина десертов Botanica coffee",
      extraction: "Подаётся охлаждённым или в коробочке с собой",
      yieldInfo: "120 г · насыщенный шоколад и нежный крем",
      serveTime: "Ежедневно с 08:30",
      story: "Мягкие шоколадные половинки с густым сливочным кремом внутри — один из самых популярных десертов к капучино и латте.",
      layers: [
        { name: "Шоколадный бисквит", ratio: "2 коржа", color: "#362218" },
        { name: "Сливочный крем", ratio: "Прослойка", color: "#F2EDE2" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Хит витрины · 45 г",
      photo: "./img/menu/dubai_choco.jpg",
      title: "Дубайский шоколад",
      volume: "45 г",
      price: "450 ₽",
      priceNum: 450,
      descriptors: "Фисташковая паста · Молочный шоколад · Тесто катаифи · Урбеч",
      origin: "Ручная витрина сладостей Botanica coffee",
      extraction: "Хрустящие золотистые нити катаифи в фисташковой пасте",
      yieldInfo: "45 г · идеально к двойному эспрессо",
      serveTime: "В наличии на баре",
      story: "Популярный хрустящий шоколад с нежной фисташковой пастой и хрустящим тестом катаифи внутри.",
      layers: [
        { name: "Молочный шоколад", ratio: "Корпус", color: "#522E1E" },
        { name: "Фисташковая паста и катаифи", ratio: "45 г", color: "#7B9854" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Моти · 85 г",
      photo: "./img/menu/moti_malina.jpg",
      title: "Моти Малина",
      volume: "85 г",
      price: "295 ₽",
      priceNum: 295,
      descriptors: "Рисовое тесто · Сливочный мусс · Яркий малиновый центр",
      origin: "Японская серия десертов на витрине",
      extraction: "Охлаждённое нежное рисовое тесто",
      yieldInfo: "85 г · в наличии также Маракуйя и Черника",
      serveTime: "С открытия в 08:30",
      story: "Лёгкий нежный моти со сладким малиновым наполнением и воздушным сливочным кремом.",
      layers: [
        { name: "Мягкое рисовое тесто", ratio: "Оболочка", color: "#E8A7B8" },
        { name: "Крем и ягода малины", ratio: "85 г", color: "#B83B5E" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Моти · 85 г",
      photo: "./img/menu/moti_blueberry.jpg",
      title: "Моти Черника",
      volume: "85 г",
      price: "295 ₽",
      priceNum: 295,
      descriptors: "Рисовое тесто · Творожно-сливочный крем · Черничный конфитюр",
      origin: "Японская серия десертов Botanica",
      extraction: "Деликатное охлаждённое хранение",
      yieldInfo: "85 г",
      serveTime: "В наличии на витрине",
      story: "Шелковистый крем и лесная черника в тонком тянущемся рисовом тесте.",
      layers: [
        { name: "Рисовое тесто + черничный крем", ratio: "85 г", color: "#68426E" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Тарталетка · 100 г",
      photo: "./img/menu/tart_cherry.jpg",
      title: "Тарталетка с вишней",
      volume: "100 г",
      price: "340 ₽",
      priceNum: 340,
      descriptors: "Шоколадное сабле · Густой ганаш · Сочная вишня",
      origin: "Витрина авторской выпечки",
      extraction: "Хрустящая песочная основа + нежный ганаш",
      yieldInfo: "100 г",
      serveTime: "С собой или в зале",
      story: "Насыщенный тёмный шоколад подчёркивает природную кислинку цельных ягод вишни.",
      layers: [
        { name: "Спелая вишня и ганаш", ratio: "100 г", color: "#8C1E33" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Брауни · 100 г",
      photo: "./img/menu/brownie_cherry.jpg",
      title: "Брауни с вишней",
      volume: "100 г",
      price: "300 ₽",
      priceNum: 300,
      descriptors: "Плотный шоколад · Ягоды вишни · Нежная помадка",
      origin: "Витрина шоколадных десертов",
      extraction: "Влажная бархатная текстура без сухости",
      yieldInfo: "100 г · есть также брауни с карамелью и пеканом",
      serveTime: "В наличии на витрине",
      story: "Яркая вишнёвая кислинка балансирует глубину тёмного шоколада.",
      layers: [
        { name: "Шоколадный бисквит и вишня", ratio: "100 г", color: "#3B1E18" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Классика · 100 г",
      photo: "./img/real/filter_cheesecake.jpg",
      title: "Чизкейк Нью-Йорк",
      volume: "100 г",
      price: "250 ₽",
      priceNum: 250,
      descriptors: "Есть также Черничный (300 ₽), Банановый (300 ₽) и Манго (280 ₽)",
      origin: "Творожный сливочный крем на тонком песочном корже",
      extraction: "Медленное запекание до кремовой однородности",
      yieldInfo: "100 г · на витрине в цоколе",
      serveTime: "С 08:30 ежедневно",
      story: "Нежный классический чизкейк с плотной шелковистой текстурой — прекрасно сочетается с фильтр-пуровером.",
      layers: [
        { name: "Сливочно-сырный слой", ratio: "85 г", color: "#F5EAD4" },
        { name: "Песочная основа", ratio: "15 г", color: "#C69A6B" }
      ]
    },
    {
      category: "breakfast",
      bakeTime: "Круассан · 120 г",
      photo: "./img/menu/kruassan_ryba.jpg",
      title: "Круассан с красной рыбой",
      volume: "120 г",
      price: "460 ₽",
      priceNum: 460,
      descriptors: "Красная рыба · Творожный сыр · Свежий огурец · Хрустящий круассан",
      origin: "Сытный перекус витрины Botanica",
      extraction: "Свежая сборка с нежным кремом",
      yieldInfo: "120 г · есть также с индейкой (440 ₽) и овощами (420 ₽)",
      serveTime: "Ежедневно на витрине",
      story: "Полноценный сытный завтрак или перекус в центре, который удобно взять вместе с чашкой кофе.",
      layers: [
        { name: "Красная рыба и творожный сыр", ratio: "120 г", color: "#D67C68" }
      ]
    },
    {
      category: "breakfast",
      bakeTime: "Завтрак · 180 г",
      photo: "./img/real/oatmeal.jpg",
      title: "Каша овсяная с чиа",
      volume: "180 г",
      price: "180 ₽",
      priceNum: 180,
      descriptors: "Семена чиа · Сливки · На воде или молоке (топпинг на выбор)",
      origin: "Утреннее меню кофейни на Энгельса, 63",
      extraction: "По желанию добавим ягоды, орехи или сухофрукты",
      yieldInfo: "180 г · в удобной порции с собой или в зале",
      serveTime: "С открытия в 08:30",
      story: "Тёплый и лёгкий завтрак со сливками и семенами чиа перед учёбой или работой.",
      layers: [
        { name: "Овсянка с чиа и сливками", ratio: "180 г", color: "#E6DAC2" }
      ]
    },
    {
      category: "desserts",
      bakeTime: "Витрина · Ассорти",
      photo: "./img/real/macarons.jpg",
      title: "Макаронс ассорти",
      volume: "Ассорти",
      price: "от 250 ₽",
      priceNum: 250,
      descriptors: "Миндальные пирожные в пастельных вкусах на витрине дня",
      origin: "Классическая миндальная меренга + нежный ганаш",
      extraction: "Малые партии на витрине в цоколе",
      yieldInfo: "Идеально как сладкий комплимент к латте или рафу",
      serveTime: "Вкусы дня уточняйте у бариста",
      story: "Хрустящая миндальная крышечка и шелковистая начинка — аккуратный лёгкий десерт к кофе.",
      layers: [
        { name: "Миндальная меренга и ганаш", ratio: "Ручная витрина", color: "#7AA874" }
      ]
    }
  ];

  let openProductDrawer = null;
  let addItemToOrderBuilder = null;

  /* ------------------------------------------------------------------------
     5. ПРОЗРАЧНАЯ ШАПКА И СКРОЛЛ-ПАРАЛЛАКС
     ------------------------------------------------------------------------ */
  function initScrollChoreography() {
    const header = document.getElementById("site-header");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

    function updateScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", y > 60);
      }

      if (window.innerWidth > 900 && parallaxEls.length) {
        const vh = window.innerHeight;
        for (let i = 0; i < parallaxEls.length; i++) {
          const el = parallaxEls[i];
          const speed = parseFloat(el.getAttribute("data-parallax")) || 0;
          const rect = el.getBoundingClientRect();
          const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
          const shift = Math.max(-60, Math.min(60, -centerOffset * speed));
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      } else {
        for (let i = 0; i < parallaxEls.length; i++) {
          parallaxEls[i].style.transform = "";
        }
      }
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(() => {
            updateScroll();
            ticking = false;
          });
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScroll);
    updateScroll();
  }

  /* ------------------------------------------------------------------------
     6. ДЕЛИКАТНЫЙ 60FPS CANVAS КОФЕЙНЫХ ЗЁРЕН В POSTER HERO (LERP 0.08)
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const heroSection = canvas.closest(".poster-hero");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let pointerActive = false;

    const SPRITE = 96;
    function makeBean(base, dark) {
      const c = document.createElement("canvas");
      c.width = SPRITE;
      c.height = SPRITE;
      const g = c.getContext("2d");
      const cx = SPRITE / 2;
      const cy = SPRITE / 2;
      const rx = SPRITE * 0.28;
      const ry = SPRITE * 0.38;

      g.beginPath();
      g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      const grad = g.createRadialGradient(cx - rx * 0.4, cy - ry * 0.4, 2, cx, cy, ry * 1.1);
      grad.addColorStop(0, base);
      grad.addColorStop(1, dark);
      g.fillStyle = grad;
      g.fill();

      g.strokeStyle = "#160A05";
      g.lineWidth = 3.2;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(cx, cy - ry * 0.85);
      g.bezierCurveTo(cx - rx * 0.35, cy - ry * 0.3, cx + rx * 0.35, cy + ry * 0.3, cx, cy + ry * 0.85);
      g.stroke();
      return c;
    }

    const sprites = [makeBean("#6A3D26", "#23120A"), makeBean("#522E1C", "#190C06")];
    let beans = [];

    function buildBeans() {
      beans = [];
      const isMobile = width < 720;
      const count = isMobile ? 12 : 24;
      for (let i = 0; i < count; i++) {
        // Размещаем зёрна мягко по периферии, чтобы не мешать центральной композиции и слову BOTANICA
        const angle = (i / count) * Math.PI * 2;
        const radiusX = width * (0.32 + (i % 3) * 0.14);
        const radiusY = height * (0.28 + ((i + 1) % 3) * 0.12);
        const hx = Math.max(24, Math.min(width - 24, width * 0.5 + Math.cos(angle) * radiusX));
        const hy = Math.max(24, Math.min(height - 24, height * 0.42 + Math.sin(angle) * radiusY));
        const depth = (i * 0.618) % 1;
        beans.push({
          hx,
          hy,
          x: hx,
          y: hy,
          vx: 0,
          vy: 0,
          depth,
          size: 16 + depth * 18,
          alpha: 0.35 + depth * 0.45,
          sprite: sprites[i % sprites.length],
          angle,
          spin: (Math.random() - 0.5) * 0.0012,
          phase: i * 0.7,
          freq: 0.00055 + (i % 5) * 0.0001,
          drift: 6 + depth * 6
        });
      }
    }

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 420);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointerActive) {
        mouseX = width * 0.5;
        mouseY = height * 0.45;
        cursorX = mouseX;
        cursorY = mouseY;
      }
      buildBeans();
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
          pointerActive = true;
          mouseX = e.clientX - rect.left;
          mouseY = e.clientY - rect.top;
        } else {
          pointerActive = false;
        }
      },
      { passive: true }
    );

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(heroSection);
    } else {
      window.addEventListener("resize", resize);
    }
    resize();

    let last = performance.now();
    function render(now) {
      const dt = Math.min(now - last, 48);
      last = now;
      if (!document.hidden) {
        cursorX += (mouseX - cursorX) * 0.08;
        cursorY += (mouseY - cursorY) * 0.08;
        ctx.clearRect(0, 0, width, height);

        const rSq = 180 * 180;
        for (let i = 0; i < beans.length; i++) {
          const b = beans[i];
          const thx = b.hx + Math.cos(now * b.freq + b.phase) * b.drift;
          const thy = b.hy + Math.sin(now * b.freq * 1.1 + b.phase) * b.drift;

          if (pointerActive) {
            const dx = b.x - cursorX;
            const dy = b.y - cursorY;
            const dSq = dx * dx + dy * dy;
            if (dSq < rSq && dSq > 0.01) {
              const d = Math.sqrt(dSq);
              const f = (1 - d / 180) * 0.9;
              b.vx += (dx / d) * f;
              b.vy += (dy / d) * f;
            }
          }

          b.vx += (thx - b.x) * 0.035;
          b.vy += (thy - b.y) * 0.035;
          b.vx *= 0.87;
          b.vy *= 0.87;
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.spin * dt + b.vx * 0.004;

          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.angle);
          ctx.globalAlpha = b.alpha;
          ctx.drawImage(b.sprite, -b.size / 2, -b.size / 2, b.size, b.size);
          ctx.restore();
        }
      }
      window.requestAnimationFrame(render);
    }
    window.requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     7. БЕСШОВНАЯ ФОТО-СЕТКА МЕНЮ + БОКОВАЯ ШТОРКА (DRAWER)
     ------------------------------------------------------------------------ */
  function initCatalogAndDrawer() {
    const grid = document.getElementById("product-grid");
    const tabs = document.querySelectorAll(".filter-tab");
    const moreWrap = document.getElementById("catalog-more-wrap");
    const moreBtn = document.getElementById("catalog-more-btn");
    const drawer = document.getElementById("product-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");

    if (!grid || !drawer || !backdrop || !closeBtn) return;

    let lastFocused = null;
    let currentDrawerItem = null;
    let mobileExpanded = false;
    let currentCategoryCount = 0;

    function syncMobileMoreBtn() {
      if (!moreWrap || !moreBtn) return;
      if (currentCategoryCount <= 6) {
        moreWrap.hidden = true;
        grid.classList.remove("is-mobile-expanded");
        return;
      }
      moreWrap.hidden = false;
      grid.classList.toggle("is-mobile-expanded", mobileExpanded);
      moreBtn.textContent = mobileExpanded
        ? "Свернуть список ↑"
        : `Показать ещё ${currentCategoryCount - 6} поз. ↓`;
    }

    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        mobileExpanded = !mobileExpanded;
        syncMobileMoreBtn();
      });
    }
    const tiltStates = new Map();
    let tiltRaf = null;

    function updateTilts() {
      let running = false;
      tiltStates.forEach((st, card) => {
        st.cx += (st.tx - st.cx) * 0.12;
        st.cy += (st.ty - st.cy) * 0.12;
        card.style.transform = `perspective(900px) rotateX(${st.cx.toFixed(2)}deg) rotateY(${st.cy.toFixed(2)}deg)`;
        if (Math.abs(st.tx - st.cx) + Math.abs(st.ty - st.cy) > 0.04 || st.hover) {
          running = true;
        }
      });
      if (running) {
        tiltRaf = window.requestAnimationFrame(updateTilts);
      } else {
        tiltRaf = null;
      }
    }

    function bindTilt(card) {
      const st = { cx: 0, cy: 0, tx: 0, ty: 0, hover: false };
      tiltStates.set(card, st);

      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        st.hover = true;
        st.tx = (0.5 - py) * 9;
        st.ty = (px - 0.5) * 9;
        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        if (!tiltRaf) tiltRaf = window.requestAnimationFrame(updateTilts);
      });

      card.addEventListener("pointerleave", () => {
        st.hover = false;
        st.tx = 0;
        st.ty = 0;
        if (!tiltRaf) tiltRaf = window.requestAnimationFrame(updateTilts);
      });
    }

    function openDrawer(item, triggerEl) {
      lastFocused = triggerEl || null;
      currentDrawerItem = item || null;
      document.getElementById("drawer-category").textContent = CATEGORY_NAMES[item.category] || "Меню";
      const drawerArt = document.getElementById("drawer-art");
      if (drawerArt) {
        drawerArt.replaceChildren(
          el("img", { src: safePhotoUrl(item.photo), alt: item.title || "" })
        );
      }
      document.getElementById("drawer-title").textContent = item.title;
      document.getElementById("drawer-descriptors").textContent = item.descriptors;
      document.getElementById("drawer-price").textContent = item.price;
      document.getElementById("drawer-volume").textContent = item.volume;
      document.getElementById("drawer-story").textContent = item.story;
      document.getElementById("drawer-origin").textContent = item.origin;
      document.getElementById("drawer-extraction").textContent = item.extraction;
      document.getElementById("drawer-yield").textContent = item.yieldInfo;
      document.getElementById("drawer-time").textContent = item.serveTime;

      const drawerLayers = document.getElementById("drawer-layers");
      if (drawerLayers) {
        const frag = document.createDocumentFragment();
        (item.layers || []).forEach((l) => {
          const swatch = el("span", { className: "layer-swatch" });
          swatch.style.backgroundColor = safeHexColor(l.color);
          frag.appendChild(
            el("li", { className: "layer-item" }, [
              el("span", { className: "layer-name" }, [swatch, l.name || ""]),
              el("span", { className: "layer-ratio", textContent: l.ratio || "" })
            ])
          );
        });
        drawerLayers.replaceChildren(frag);
      }

      backdrop.hidden = false;
      drawer.hidden = false;
      window.requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        drawer.classList.add("is-open");
        closeBtn.focus({ preventScroll: true });
      });
    }

    openProductDrawer = openDrawer;

    function closeDrawer() {
      if (drawer.hidden) return;
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      window.setTimeout(() => {
        if (!drawer.classList.contains("is-open")) {
          backdrop.hidden = true;
          drawer.hidden = true;
          if (lastFocused) lastFocused.focus({ preventScroll: true });
        }
      }, 380);
    }

    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) closeDrawer();
    });

    const drawerOrderBtn = document.getElementById("drawer-order-btn");
    if (drawerOrderBtn) {
      drawerOrderBtn.addEventListener("click", () => {
        if (!currentDrawerItem || !addItemToOrderBuilder) return;
        const picked = currentDrawerItem;
        closeDrawer();
        addItemToOrderBuilder(picked);
        const studioEl = document.getElementById("order-studio");
        if (studioEl) {
          window.setTimeout(() => {
            studioEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 220);
        }
      });
    }

    function render(filterKey) {
      tiltStates.clear();
      const list = filterKey === "all" ? MENU_CATALOG : MENU_CATALOG.filter((p) => p.category === filterKey);
      const frag = document.createDocumentFragment();

      list.forEach((p) => {
        const card = el(
          "article",
          {
            className: "menu-poster-card",
            tabindex: "0",
            role: "button",
            "data-product-id": p.id,
            "aria-label": `${p.title}, ${p.price}`
          },
          [
            el("div", { className: "menu-poster-media" }, [
              el("span", { className: "menu-poster-badge", textContent: p.badge }),
              el("img", { src: safePhotoUrl(p.photo), alt: p.title, decoding: "async" }),
              el("span", { className: "menu-poster-glare", "aria-hidden": "true" })
            ]),
            el("div", { className: "menu-poster-head" }, [
              el("h3", { className: "menu-poster-title", textContent: p.title }),
              el("strong", { className: "menu-poster-price", textContent: p.price })
            ]),
            el("p", { className: "menu-poster-sub", textContent: p.descriptors })
          ]
        );

        bindTilt(card);
        card.addEventListener("click", () => openDrawer(p, card));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDrawer(p, card);
          }
        });
        frag.appendChild(card);
      });

      grid.replaceChildren(frag);
      currentCategoryCount = list.length;
      mobileExpanded = false;
      syncMobileMoreBtn();
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-filter") || "classic";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        render(key);
        if (window.matchMedia && window.matchMedia("(max-width: 720px)").matches) {
          tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    });

    render("classic");
  }

  /* ------------------------------------------------------------------------
     8. СТУДИЯ ЗАКАЗА «ЗАБЕРУ ПО ПУТИ» И ПОДБОР ВКУСА (СОМЕЛЬЕ ПО 56 ПОЗИЦИЯМ)
     ------------------------------------------------------------------------ */
  function initOrderStudio() {
    const tabBtns = document.querySelectorAll("[data-studio-tab]");
    const builderPanel = document.getElementById("studio-builder");
    const sommelierPanel = document.getElementById("studio-sommelier");
    if (!builderPanel || !sommelierPanel) return;

    const drinkCatsWrap = document.getElementById("builder-drink-cats");
    const drinksWrap = document.getElementById("builder-drinks");
    const drinkOptionsWrap = document.getElementById("builder-drink-options");
    const volumesWrap = document.getElementById("builder-volumes");
    const milkGroup = document.getElementById("builder-milk-group");
    const milksWrap = document.getElementById("builder-milks");
    const extraCatsWrap = document.getElementById("builder-extra-cats");
    const extrasWrap = document.getElementById("builder-extras");
    const timesWrap = document.getElementById("builder-times");
    const chipsWrap = document.getElementById("builder-selected-chips");
    const clearBtn = document.getElementById("builder-clear");

    const visualBox = document.querySelector(".builder-visual");
    const photoEl = document.getElementById("builder-photo");
    const visualTitleEl = document.getElementById("builder-visual-title");
    const visualMetaEl = document.getElementById("builder-visual-meta");
    const summaryEl = document.getElementById("builder-summary");
    const totalEl = document.getElementById("builder-total");
    const copyBtn = document.getElementById("builder-copy");
    const mobileBadgeEl = document.getElementById("mobile-order-badge");

    const DRINK_CATS = [
      { key: "classic", label: "Классика" },
      { key: "raf_matcha", label: "Рафы и матча" },
      { key: "hot", label: "Горячие" },
      { key: "cold", label: "Холодные" },
      { key: "tea_water", label: "Чай и вода" }
    ];

    const EXTRA_CATS = [
      { key: "breakfast", label: "Завтраки" },
      { key: "desserts", label: "Десерты и моти" }
    ];

    const DRINK_VOLUME_PRESETS = {
      cappuccino: {
        volumes: [
          { label: "200 мл", price: 240 },
          { label: "300 мл", price: 300 },
          { label: "400 мл", price: 350 }
        ],
        defaultVol: 1
      },
      latte: {
        volumes: [
          { label: "200 мл", price: 220 },
          { label: "300 мл", price: 280 },
          { label: "400 мл", price: 340 }
        ],
        defaultVol: 1
      },
      "flat-white": {
        volumes: [
          { label: "200 мл", price: 300 },
          { label: "300 мл", price: 350 },
          { label: "400 мл", price: 410 }
        ],
        defaultVol: 0
      },
      "leaf-tea-puer": {
        volumes: [
          { label: "Зелёный / Чёрный 350 мл", price: 220 },
          { label: "Пуэр 350 мл", price: 260 }
        ],
        defaultVol: 0
      },
      "water-bottled": {
        volumes: [
          { label: "Негазированная 500 мл", price: 150, photo: "./img/menu/water_still.jpg" },
          { label: "Газированная 500 мл", price: 150, photo: "./img/menu/water_gas.jpg" },
          { label: "Детская 330 мл", price: 90, photo: "./img/menu/water_kids.jpg" }
        ],
        defaultVol: 0
      }
    };

    const DRINK_CAT_KEYS = DRINK_CATS.map((c) => c.key);
    const EXTRA_CAT_KEYS = EXTRA_CATS.map((c) => c.key);

    const BUILDER_DRINKS = MENU_CATALOG.filter((p) => DRINK_CAT_KEYS.includes(p.category)).map((p) => {
      const preset = DRINK_VOLUME_PRESETS[p.id];
      const basePrice = typeof p.priceNum === "number" ? p.priceNum : 350;
      return {
        id: p.id,
        category: p.category,
        title: p.title,
        photo: safePhotoUrl(p.photo),
        hasMilk: Boolean(p.hasMilk),
        milkText: p.milkText || p.origin || "Классическая рецептура",
        volumes: preset ? preset.volumes : [{ label: p.volume || "300 мл", price: basePrice }],
        defaultVol: preset ? preset.defaultVol : 0
      };
    });

    const BUILDER_EXTRAS = MENU_CATALOG.filter((p) => EXTRA_CAT_KEYS.includes(p.category)).map((p) => {
      const basePrice = typeof p.priceNum === "number" ? p.priceNum : 250;
      return {
        id: p.id,
        category: p.category,
        title: p.title,
        photo: safePhotoUrl(p.photo),
        label: `${p.title} +${basePrice} ₽`,
        short: p.title,
        price: basePrice
      };
    });

    const BUILDER_TIMES = [
      { id: "10m", label: "Через 10 мин", pill: "ГОТОВО ЧЕРЕЗ 10 МИН · ЭНГЕЛЬСА, 63" },
      { id: "20m", label: "Через 20 мин", pill: "ГОТОВО ЧЕРЕЗ 20 МИН · ЭНГЕЛЬСА, 63" },
      { id: "hall", label: "Посижу в зале", pill: "ПОДАЧА В ИЗУМРУДНОМ ЗАЛЕ · ЦОКОЛЬ" }
    ];

    const state = {
      drinkCat: "classic",
      drinkId: "cappuccino",
      volIdx: 1,
      milk: "Классическое молоко",
      extraCat: "breakfast",
      selectedExtraIds: [],
      timeIdx: 0
    };

    function switchStudioTab(tabKey) {
      tabBtns.forEach((b) => {
        const active = b.getAttribute("data-studio-tab") === tabKey;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      builderPanel.hidden = tabKey !== "builder";
      sommelierPanel.hidden = tabKey !== "sommelier";
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchStudioTab(btn.getAttribute("data-studio-tab")));
    });

    function swapPreviewPhoto(src, alt) {
      if (!photoEl) return;
      const safeSrc = safePhotoUrl(src);
      photoEl.setAttribute("alt", alt || "Выбранная позиция в Botanica coffee");
      if (photoEl.getAttribute("src") !== safeSrc) {
        if (visualBox) visualBox.classList.add("is-swapping");
        window.setTimeout(() => {
          photoEl.setAttribute("src", safeSrc);
          if (visualBox) visualBox.classList.remove("is-swapping");
        }, 120);
      }
    }

    function renderBuilder() {
      const drink = state.drinkId !== null ? BUILDER_DRINKS.find((d) => d.id === state.drinkId) || null : null;
      const vol = drink ? drink.volumes[state.volIdx] || drink.volumes[0] : null;
      const selectedExtras = state.selectedExtraIds
        .map((id) => BUILDER_EXTRAS.find((ex) => ex.id === id))
        .filter(Boolean);
      const time = state.timeIdx !== null ? BUILDER_TIMES[state.timeIdx] || null : null;

      if (drinkCatsWrap) {
        const frag = document.createDocumentFragment();
        DRINK_CATS.forEach((cat) => {
          const catDrinks = BUILDER_DRINKS.filter((d) => d.category === cat.key);
          const hasSelected = Boolean(drink && drink.category === cat.key);
          const btn = el("button", {
            type: "button",
            className: `builder-subtab${cat.key === state.drinkCat ? " is-active" : ""}${hasSelected ? " has-selection" : ""}`,
            role: "tab",
            "aria-selected": cat.key === state.drinkCat ? "true" : "false",
            textContent: `${cat.label} · ${catDrinks.length}`
          });
          btn.addEventListener("click", () => {
            state.drinkCat = cat.key;
            renderBuilder();
          });
          frag.appendChild(btn);
        });
        drinkCatsWrap.replaceChildren(frag);
      }

      if (drinksWrap) {
        const visibleDrinks = BUILDER_DRINKS.filter((d) => d.category === state.drinkCat);
        const frag = document.createDocumentFragment();
        visibleDrinks.forEach((d) => {
          const active = Boolean(drink && drink.id === d.id);
          const btn = el("button", {
            type: "button",
            className: `choice-pill is-toggleable${active ? " is-active" : ""}`,
            "aria-pressed": active ? "true" : "false",
            textContent: d.title
          });
          btn.addEventListener("click", () => {
            if (state.drinkId === d.id) {
              state.drinkId = null;
            } else {
              state.drinkId = d.id;
              state.volIdx = d.defaultVol || 0;
            }
            renderBuilder();
          });
          frag.appendChild(btn);
        });
        drinksWrap.replaceChildren(frag);
      }

      if (!drink) {
        if (drinkOptionsWrap) drinkOptionsWrap.hidden = true;
        if (volumesWrap) volumesWrap.replaceChildren();
        if (milksWrap) milksWrap.replaceChildren();
      } else {
        if (drinkOptionsWrap) {
          drinkOptionsWrap.hidden = false;
          drinkOptionsWrap.classList.toggle("is-single-col", !drink.hasMilk);
        }

        if (volumesWrap) {
          const frag = document.createDocumentFragment();
          drink.volumes.forEach((v, i) => {
            const btn = el("button", {
              type: "button",
              className: `choice-pill${i === state.volIdx ? " is-active" : ""}`,
              textContent: `${v.label} · ${v.price} ₽`
            });
            btn.addEventListener("click", () => {
              state.volIdx = i;
              renderBuilder();
            });
            frag.appendChild(btn);
          });
          volumesWrap.replaceChildren(frag);
        }

        if (drink.hasMilk) {
          if (milkGroup) milkGroup.hidden = false;
          if (milksWrap) {
            const frag = document.createDocumentFragment();
            ["Классическое молоко", "Безлактозное"].forEach((m) => {
              const btn = el("button", {
                type: "button",
                className: `choice-pill${state.milk === m ? " is-active" : ""}`,
                textContent: m
              });
              btn.addEventListener("click", () => {
                state.milk = m;
                renderBuilder();
              });
              frag.appendChild(btn);
            });
            milksWrap.replaceChildren(frag);
          }
        } else {
          if (milkGroup) milkGroup.hidden = true;
          if (milksWrap) milksWrap.replaceChildren();
        }
      }

      if (extraCatsWrap) {
        const frag = document.createDocumentFragment();
        EXTRA_CATS.forEach((cat) => {
          const catExtras = BUILDER_EXTRAS.filter((ex) => ex.category === cat.key);
          const hasSelected = catExtras.some((ex) => state.selectedExtraIds.includes(ex.id));
          const btn = el("button", {
            type: "button",
            className: `builder-subtab${cat.key === state.extraCat ? " is-active" : ""}${hasSelected ? " has-selection" : ""}`,
            role: "tab",
            "aria-selected": cat.key === state.extraCat ? "true" : "false",
            textContent: `${cat.label} · ${catExtras.length}`
          });
          btn.addEventListener("click", () => {
            state.extraCat = cat.key;
            renderBuilder();
          });
          frag.appendChild(btn);
        });
        extraCatsWrap.replaceChildren(frag);
      }

      if (extrasWrap) {
        const visibleExtras = BUILDER_EXTRAS.filter((ex) => ex.category === state.extraCat);
        const frag = document.createDocumentFragment();
        visibleExtras.forEach((ex) => {
          const active = state.selectedExtraIds.includes(ex.id);
          const btn = el("button", {
            type: "button",
            className: `choice-pill is-toggleable${active ? " is-active" : ""}`,
            "aria-pressed": active ? "true" : "false",
            textContent: ex.label
          });
          btn.addEventListener("click", () => {
            if (state.selectedExtraIds.includes(ex.id)) {
              state.selectedExtraIds = state.selectedExtraIds.filter((id) => id !== ex.id);
            } else {
              state.selectedExtraIds.push(ex.id);
            }
            renderBuilder();
          });
          frag.appendChild(btn);
        });
        extrasWrap.replaceChildren(frag);
      }

      if (timesWrap) {
        const frag = document.createDocumentFragment();
        BUILDER_TIMES.forEach((tm, i) => {
          const active = state.timeIdx === i;
          const btn = el("button", {
            type: "button",
            className: `choice-pill is-toggleable${active ? " is-active" : ""}`,
            "aria-pressed": active ? "true" : "false",
            textContent: tm.label
          });
          btn.addEventListener("click", () => {
            state.timeIdx = state.timeIdx === i ? null : i;
            renderBuilder();
          });
          frag.appendChild(btn);
        });
        timesWrap.replaceChildren(frag);
      }

      const hasItems = Boolean(drink || selectedExtras.length);

      if (chipsWrap) {
        const frag = document.createDocumentFragment();
        if (drink && vol) {
          const chip = el("button", {
            type: "button",
            className: "builder-chip",
            title: "Нажмите, чтобы убрать напиток",
            textContent: `${drink.title} ${vol.label} ×`
          });
          chip.addEventListener("click", () => {
            state.drinkId = null;
            renderBuilder();
          });
          frag.appendChild(chip);
        }
        selectedExtras.forEach((ex) => {
          const chip = el("button", {
            type: "button",
            className: "builder-chip",
            title: "Нажмите, чтобы убрать позицию",
            textContent: `${ex.short} ×`
          });
          chip.addEventListener("click", () => {
            state.selectedExtraIds = state.selectedExtraIds.filter((id) => id !== ex.id);
            renderBuilder();
          });
          frag.appendChild(chip);
        });
        chipsWrap.replaceChildren(frag);
        chipsWrap.hidden = !hasItems;
      }

      if (clearBtn) {
        clearBtn.hidden = !hasItems;
      }

      const extrasTotal = selectedExtras.reduce((sum, ex) => sum + ex.price, 0);
      const total = (vol ? vol.price : 0) + extrasTotal;
      const extrasText = selectedExtras.map((ex) => ex.short).join(" + ");

      if (drink && vol) {
        swapPreviewPhoto(vol.photo || drink.photo, drink.title);
        if (visualTitleEl) visualTitleEl.textContent = `${drink.title} · ${vol.label}`;
        if (visualMetaEl) {
          visualMetaEl.textContent = drink.hasMilk
            ? extrasText ? `${state.milk} · ${extrasText}` : state.milk
            : extrasText || drink.milkText || "";
        }
        const orderBase = drink.hasMilk
          ? `${drink.title} ${vol.label} (${state.milk.toLowerCase()})`
          : `${drink.title} ${vol.label}`;
        const orderStr = extrasText ? `${orderBase} + ${extrasText}` : orderBase;
        if (summaryEl) summaryEl.textContent = time ? `${orderStr} · ${time.label.toLowerCase()}` : orderStr;
      } else if (selectedExtras.length) {
        const lastExtra = selectedExtras[selectedExtras.length - 1];
        swapPreviewPhoto(lastExtra.photo, lastExtra.title);
        if (visualTitleEl) {
          visualTitleEl.textContent =
            selectedExtras.length === 1 ? lastExtra.title : `С витрины · ${selectedExtras.length} поз.`;
        }
        if (visualMetaEl) visualMetaEl.textContent = extrasText;
        if (summaryEl) summaryEl.textContent = time ? `${extrasText} · ${time.label.toLowerCase()}` : extrasText;
      } else {
        swapPreviewPhoto("./img/real/hero_bar.jpg", "Барная стойка Botanica coffee");
        if (visualTitleEl) visualTitleEl.textContent = "Соберите ваш заказ";
        if (visualMetaEl) visualMetaEl.textContent = "Напитки и витрина на Энгельса, 63";
        if (summaryEl) summaryEl.textContent = "Выберите напиток или позицию с витрины";
      }

      if (totalEl) totalEl.textContent = `${total} ₽`;
      if (copyBtn) copyBtn.disabled = !hasItems;
      if (mobileBadgeEl) {
        if (hasItems && total > 0) {
          mobileBadgeEl.textContent = `${total} ₽`;
          mobileBadgeEl.hidden = false;
        } else {
          mobileBadgeEl.hidden = true;
        }
      }
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.drinkId = null;
        state.selectedExtraIds = [];
        renderBuilder();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (copyBtn.disabled) return;
        const text = `Предзаказ в Botanica coffee (ул. Энгельса, 63): ${summaryEl ? summaryEl.textContent : ""}. Итого: ${totalEl ? totalEl.textContent : ""}.`;
        const finish = () => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = "Заказ скопирован ✓";
          window.setTimeout(() => (copyBtn.textContent = orig), 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(finish).catch(finish);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.readOnly = true;
          ta.setAttribute("aria-hidden", "true");
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (_) {}
          ta.remove();
          finish();
        }
      });
    }

    // СОМЕЛЬЕ ПО ВКУСУ (реальные позиции с Яндекс Карт и Яндекс Еды)
    const SOMMELIER_ITEMS = [
      { temp: "hot", caffeine: "coffee", mood: "classic", tag: "Классика 9 бар", title: "Капучино", price: "240–350 ₽", volume: "200 / 300 / 400 мл", desc: "Эспрессо и сладкая молочная микропена. Доступен на безлактозном молоке.", photo: "./img/menu/cappuccino_eda.jpg", builderId: "cappuccino", productId: "cappuccino" },
      { temp: "hot", caffeine: "coffee", mood: "classic", tag: "Максимум кофе", title: "Флэт Уайт", price: "300–410 ₽", volume: "200 / 300 / 400 мл", desc: "Двойной шот эспрессо с тонким слоем глянцевой пены.", photo: "./img/menu/flat_white_eda.jpg", builderId: "flat-white", productId: "flat-white" },
      { temp: "hot", caffeine: "coffee", mood: "classic", tag: "Альтернатива", title: "Фильтр-кофе Пуровер", price: "300 ₽", volume: "350 мл", desc: "Ручное заваривание через воронку — чистый, чайный вкус зерна.", photo: "./img/menu/pourover_eda.jpg", builderId: "pourover", productId: "pourover" },

      { temp: "hot", caffeine: "coffee", mood: "floral", tag: "Хит с цветками", title: "Раф с лавандой", price: "370 ₽", volume: "300 мл", desc: "Сливки, ваниль, сироп и натуральные соцветия горной лаванды.", photo: "./img/real/lavender_raf.jpg", builderId: "lavender-raf", productId: "lavender-raf" },
      { temp: "hot", caffeine: "coffee", mood: "floral", tag: "Ягодный баланс", title: "Малиновый раф", price: "400 ₽", volume: "300 мл", desc: "На сливках 11% с яркой сублимированной малиной сверху.", photo: "./img/menu/raf_malina.jpg", productId: "malina-raf", hasMilk: false, milkText: "На сливках 11%", priceNum: 400 },
      { temp: "hot", caffeine: "coffee", mood: "floral", tag: "Латте с ягодой", title: "Малиновый латте", price: "350 ₽", volume: "300 мл", desc: "Нежный молочный кофе с малиновым сиропом и хрустящей ягодой.", photo: "./img/menu/latte_malina.jpg", productId: "malina-latte", hasMilk: true, priceNum: 350 },

      { temp: "hot", caffeine: "coffee", mood: "spiced", tag: "Цитрус + специи", title: "Пряный Бамбл", price: "420 ₽", volume: "350 мл", desc: "Горячий апельсиновый сок, свежий эспрессо и пряный сироп.", photo: "./img/real/spiced_cup.jpg", builderId: "spiced-bumble", productId: "spiced-bumble" },
      { temp: "hot", caffeine: "coffee", mood: "spiced", tag: "Сытный раф", title: "Халва-раф", price: "370 ₽", volume: "300 мл", desc: "Насыщенный сливочный раф с ореховым вкусом восточной халвы.", photo: "./img/menu/raf_halva.jpg", productId: "halva-raf", hasMilk: false, milkText: "На сливках с халвой", priceNum: 370 },
      { temp: "hot", caffeine: "coffee", mood: "spiced", tag: "На сливках", title: "Арабика крема́", price: "420 ₽", volume: "300 мл", desc: "Мягкий насыщенный кофе, приготовленный целиком на сливках.", photo: "./img/menu/arabika_crema.jpg", productId: "arabika-crema", hasMilk: false, milkText: "На нежных сливках", priceNum: 420 },

      { temp: "hot", caffeine: "decaf", mood: "classic", tag: "Японский чай", title: "Зелёная матча", price: "310 ₽", volume: "300 мл", desc: "Классическая церемониальная зелёная матча с молоком.", photo: "./img/menu/green_matcha.jpg", productId: "green-matcha", hasMilk: true, priceNum: 310 },
      { temp: "hot", caffeine: "decaf", mood: "classic", tag: "Шоколад", title: "Какао с маршмеллоу", price: "350 ₽", volume: "300 мл", desc: "Уютный молочный какао, согревающий после прогулки в центре.", photo: "./img/menu/cacao.jpg", productId: "cacao", hasMilk: true, priceNum: 350 },
      { temp: "hot", caffeine: "decaf", mood: "classic", tag: "Листовой чай", title: "Чай зелёный / чёрный / Пуэр", price: "220–260 ₽", volume: "350 мл", desc: "Чистый горячий чай без добавок.", photo: "./img/real/cup_bar.jpg", productId: "leaf-tea-puer", hasMilk: false, milkText: "Без молока", priceNum: 220 },

      { temp: "hot", caffeine: "decaf", mood: "floral", tag: "Хит без кофе", title: "Свекольно-малиновая матча", price: "350 ₽", volume: "300 мл", desc: "На свекольном соке с малиновым сиропом и сублимированной малиной.", photo: "./img/real/berry_matcha.jpg", builderId: "berry-matcha", productId: "berry-matcha" },
      { temp: "hot", caffeine: "decaf", mood: "floral", tag: "Ягодный чай", title: "Чай Клубничный фреш", price: "370 ₽", volume: "350 мл", desc: "Тёплый ароматный чай со свежей ягодной сладостью.", photo: "./img/menu/malina_cup.jpg", productId: "fruit-tea-summer", hasMilk: false, milkText: "Чай без молока", priceNum: 370 },
      { temp: "hot", caffeine: "decaf", mood: "floral", tag: "Витаминный пунш", title: "Облепиховый пунш", price: "400 ₽", volume: "350 мл", desc: "Густой согревающий облепиховый напиток без кофеина.", photo: "./img/menu/punsh_oblepiha.jpg", productId: "punsh-oblepiha", hasMilk: false, milkText: "Ягодная основа", priceNum: 400 },

      { temp: "hot", caffeine: "decaf", mood: "spiced", tag: "Специи и фрукты", title: "Азиатский пунш", price: "400 ₽", volume: "350 мл", desc: "Грейпфрут, банан, свежий имбирь и согревающие специи.", photo: "./img/menu/punsh_asian.jpg", productId: "punsh-asian", hasMilk: false, milkText: "Пряная основа", priceNum: 400 },
      { temp: "hot", caffeine: "decaf", mood: "spiced", tag: "Зимняя классика", title: "Глинтвейн безалкогольный", price: "400 ₽", volume: "350 мл", desc: "Насыщенный пряно-ягодный напиток без алкоголя и кофеина.", photo: "./img/menu/glintvein.jpg", productId: "glintvein", hasMilk: false, milkText: "Без молока", priceNum: 400 },
      { temp: "hot", caffeine: "decaf", mood: "spiced", tag: "Индийский чай", title: "Пряный чай-латте", price: "280 ₽", volume: "300 мл", desc: "Чай со специями и нежной молочной пеной.", photo: "./img/real/latte_cup.jpg", productId: "spiced-chai-latte", hasMilk: true, priceNum: 280 },

      { temp: "cold", caffeine: "coffee", mood: "classic", tag: "Со льдом", title: "Айс латте", price: "320 ₽", volume: "300 мл", desc: "Холодный эспрессо с молоком и кубиками льда.", photo: "./img/menu/ice_latte.jpg", productId: "ice-latte", hasMilk: true, priceNum: 320 },
      { temp: "cold", caffeine: "coffee", mood: "classic", tag: "Тонизирующий", title: "Эспрессо-тоник", price: "320 ₽", volume: "300 мл", desc: "Чистый освежающий микс двойного эспрессо, тоника и льда.", photo: "./img/menu/espresso_tonic.jpg", productId: "espresso-tonic", hasMilk: false, milkText: "Со льдом и тоником", priceNum: 320 },

      { temp: "cold", caffeine: "coffee", mood: "floral", tag: "Холодный микс", title: "Бамбл Шмель", price: "400 ₽", volume: "300 мл", desc: "Апельсиновый сок со льдом, слоем эспрессо и карамельным сиропом.", photo: "./img/menu/bumble_ice.jpg", productId: "bumble-ice", hasMilk: false, milkText: "Апельсиновый сок и лёд", priceNum: 400 },
      { temp: "cold", caffeine: "coffee", mood: "floral", tag: "Сливочный холодный", title: "Фраппучино", price: "350 ₽", volume: "300 мл", desc: "Холодный кофейный напиток со сливками 33%, карамелью и шоколадом.", photo: "./img/menu/frappuccino.jpg", productId: "frappuccino", hasMilk: false, milkText: "Со сливками 33%", priceNum: 350 },

      { temp: "cold", caffeine: "coffee", mood: "spiced", tag: "Кардамон и кокос", title: "Тай фраппе", price: "350 ₽", volume: "300 мл", desc: "Эспрессо с кардамоном, кокосовым и сгущённым молоком и сливками 33%.", photo: "./img/menu/thai_frappe.jpg", productId: "thai-frappe", hasMilk: false, milkText: "Кокосовая база", priceNum: 350 },
      { temp: "cold", caffeine: "coffee", mood: "spiced", tag: "Бодрящий холод", title: "Эспрессо-тоник", price: "320 ₽", volume: "300 мл", desc: "Игристая горчинка тоника и свежесваренный эспрессо.", photo: "./img/menu/espresso_tonic.jpg", productId: "espresso-tonic", hasMilk: false, milkText: "Без молока", priceNum: 320 },

      { temp: "cold", caffeine: "decaf", mood: "classic", tag: "Для жаркого дня", title: "Милкшейк Клубничный", price: "350 ₽", volume: "300 мл", desc: "Холодный сливочный молочный коктейль со спелой клубникой.", photo: "./img/menu/milkshake_strawberry.jpg", productId: "milkshake-berry-mango", hasMilk: true, priceNum: 350 },
      { temp: "cold", caffeine: "decaf", mood: "classic", tag: "Освежает", title: "Лимонад Блю кюрасао", price: "300 ₽", volume: "300 мл", desc: "Газированная вода, лимон, мята, лёд и цитрусовый сироп.", photo: "./img/menu/limonad_blue.jpg", productId: "limonad-blue", hasMilk: false, milkText: "Лимонад со льдом", priceNum: 300 },

      { temp: "cold", caffeine: "decaf", mood: "floral", tag: "Травы и цитрус", title: "Лимонад Альпийские травы", price: "330 ₽", volume: "300 мл", desc: "Свежий апельсин, веточка розмарина, лёд и травяной сироп.", photo: "./img/menu/limonad_alpiyskie.jpg", productId: "limonad-alpiyskie", hasMilk: false, milkText: "С розмарином", priceNum: 330 },
      { temp: "cold", caffeine: "decaf", mood: "floral", tag: "Матча и грейпфрут", title: "Грин Спешл", price: "350 ₽", volume: "300 мл", desc: "Зелёная матча, вишнёвый сироп, грейпфрутовый сок и лёд.", photo: "./img/menu/green_special.jpg", productId: "green-special", hasMilk: false, milkText: "Без молока", priceNum: 350 },

      { temp: "cold", caffeine: "decaf", mood: "spiced", tag: "Имбирь и цитрус", title: "Лимонад Имбирный", price: "350 ₽", volume: "300 мл", desc: "Яркий освежающий лимонад с имбирём и лимонной кислотностью.", photo: "./img/menu/limonad_ginger.jpg", productId: "limonad-ginger", hasMilk: false, milkText: "Лимонад со льдом", priceNum: 350 },
      { temp: "cold", caffeine: "decaf", mood: "spiced", tag: "Тропики", title: "Милкшейк Банан-манго", price: "350 ₽", volume: "300 мл", desc: "Холодный сливочный коктейль со вкусом спелого манго и банана.", photo: "./img/menu/milkshake_mango.jpg", productId: "milkshake-berry-mango", hasMilk: true, priceNum: 350 }
    ];

    const sommState = { temp: "hot", caffeine: "coffee", mood: "floral" };
    const sommResults = document.getElementById("sommelier-results");

    function renderSommelier() {
      if (!sommResults) return;
      let matches = SOMMELIER_ITEMS.filter(
        (x) => x.temp === sommState.temp && x.caffeine === sommState.caffeine && x.mood === sommState.mood
      );
      if (matches.length < 2) {
        matches = SOMMELIER_ITEMS.filter((x) => x.temp === sommState.temp && x.caffeine === sommState.caffeine).slice(0, 3);
      }

      const shown = matches.slice(0, 3);
      const frag = document.createDocumentFragment();

      shown.forEach((item) => {
        const infoBtn = el("button", { type: "button", className: "btn-editorial btn-outline-light", textContent: "Состав" });
        const orderBtn = el("button", { type: "button", className: "btn-editorial btn-cream", textContent: "В заказ →" });

        infoBtn.addEventListener("click", () => {
          if (!openProductDrawer) return;
          const prod =
            (item.productId && MENU_CATALOG.find((p) => p.id === item.productId)) ||
            MENU_CATALOG.find((p) => p.title === item.title) || {
              category: "raf_matcha",
              title: item.title,
              volume: item.volume,
              price: item.price,
              photo: safePhotoUrl(item.photo),
              descriptors: item.desc,
              origin: "Меню Botanica coffee на Энгельса, 63",
              extraction: "Готовим под заказ на баре",
              yieldInfo: item.volume,
              serveTime: "С собой или в зале · 7-й напиток в подарок",
              story: item.desc,
              layers: [{ name: item.title, ratio: item.volume, color: "#89B399" }]
            };
          openProductDrawer(prod, infoBtn);
        });

        orderBtn.addEventListener("click", () => {
          if (addItemToOrderBuilder) addItemToOrderBuilder(item);
        });

        frag.appendChild(
          el("article", { className: "sommelier-card" }, [
            el("div", { className: "sommelier-card-main" }, [
              el("div", { className: "sommelier-thumb" }, [
                el("img", { src: safePhotoUrl(item.photo), alt: item.title, loading: "lazy" })
              ]),
              el("div", { className: "sommelier-info" }, [
                el("div", { className: "sommelier-meta-row" }, [
                  el("span", { className: "sommelier-match-tag", textContent: item.tag }),
                  el("strong", { className: "sommelier-card-price", textContent: item.price })
                ]),
                el("h3", { className: "sommelier-card-title", textContent: item.title }),
                el("p", { className: "sommelier-card-desc", textContent: item.desc })
              ])
            ]),
            el("div", { className: "sommelier-card-actions" }, [infoBtn, orderBtn])
          ])
        );
      });

      sommResults.replaceChildren(frag);
    }

    document.querySelectorAll("[data-somm-temp]").forEach((b) => {
      b.addEventListener("click", () => {
        sommState.temp = b.getAttribute("data-somm-temp");
        document.querySelectorAll("[data-somm-temp]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderSommelier();
      });
    });
    document.querySelectorAll("[data-somm-caffeine]").forEach((b) => {
      b.addEventListener("click", () => {
        sommState.caffeine = b.getAttribute("data-somm-caffeine");
        document.querySelectorAll("[data-somm-caffeine]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderSommelier();
      });
    });
    document.querySelectorAll("[data-somm-mood]").forEach((b) => {
      b.addEventListener("click", () => {
        sommState.mood = b.getAttribute("data-somm-mood");
        document.querySelectorAll("[data-somm-mood]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderSommelier();
      });
    });

    addItemToOrderBuilder = function (item) {
      if (!item) return;
      const isFood = item.category === "breakfast" || item.category === "desserts" || item.category === "food";
      const parsedPrice =
        typeof item.priceNum === "number"
          ? item.priceNum
          : parseInt(String(item.price || "").replace(/[^\d]/g, ""), 10) || 250;

      if (isFood) {
        const targetId = item.id || "";
        const targetTitle = (item.title || "").toLowerCase();
        let ex = BUILDER_EXTRAS.find(
          (x) => (targetId && x.id === targetId) || x.short.toLowerCase() === targetTitle
        );
        if (!ex) {
          const extraCat = EXTRA_CAT_KEYS.includes(item.category) ? item.category : "desserts";
          ex = {
            id: targetId || "extra-" + BUILDER_EXTRAS.length,
            category: extraCat,
            title: item.title,
            photo: safePhotoUrl(item.photo),
            label: `${item.title} +${parsedPrice} ₽`,
            short: item.title,
            price: parsedPrice
          };
          BUILDER_EXTRAS.push(ex);
        }
        state.extraCat = EXTRA_CAT_KEYS.includes(ex.category) ? ex.category : "desserts";
        if (!state.selectedExtraIds.includes(ex.id)) {
          state.selectedExtraIds.push(ex.id);
        }
      } else {
        const lookupId = item.productId || item.builderId || item.id || "";
        const lookupTitle = (item.title || "").toLowerCase();
        let drink = BUILDER_DRINKS.find(
          (d) => (lookupId && d.id === lookupId) || d.title.toLowerCase() === lookupTitle
        );
        if (!drink) {
          const drinkCat = DRINK_CAT_KEYS.includes(item.category) ? item.category : "classic";
          drink = {
            id: lookupId || "cat-" + BUILDER_DRINKS.length,
            category: drinkCat,
            title: item.title,
            photo: safePhotoUrl(item.photo),
            hasMilk: Boolean(item.hasMilk),
            milkText: item.milkText || item.origin || "Классическая рецептура",
            volumes: [{ label: item.volume || "300 мл", price: parsedPrice }],
            defaultVol: 0
          };
          BUILDER_DRINKS.push(drink);
        }
        state.drinkCat = DRINK_CAT_KEYS.includes(drink.category) ? drink.category : "classic";
        state.drinkId = drink.id;
        state.volIdx = drink.defaultVol || 0;
      }

      renderBuilder();
      switchStudioTab("builder");
    };

    renderBuilder();
    renderSommelier();
  }

  /* ------------------------------------------------------------------------
     9. ВЕЕРНАЯ ПОДВИЖНАЯ ВИТРИНА ДЕСЕРТОВ И ЗАВТРАКОВ
     ------------------------------------------------------------------------ */
  function initBakeryShowcase() {
    const viewport = document.getElementById("bakery-viewport");
    const track = document.getElementById("bakery-track");
    if (!viewport || !track || !BAKERY_VITRINE.length) return;

    const prevBtn = document.getElementById("bakery-prev");
    const nextBtn = document.getElementById("bakery-next");
    const toggleBtn = document.getElementById("bakery-toggle");

    const items = [...BAKERY_VITRINE, ...BAKERY_VITRINE, ...BAKERY_VITRINE];
    const trackFrag = document.createDocumentFragment();
    items.forEach((item, idx) => {
      trackFrag.appendChild(
        el(
          "article",
          {
            className: "bakery-card",
            tabindex: "0",
            role: "button",
            "data-bakery-idx": String(idx % BAKERY_VITRINE.length),
            "aria-label": `${item.title}, ${item.price}`
          },
          [
            el("div", { className: "bakery-card-media" }, [
              el("span", { className: "bakery-time-pill", textContent: item.bakeTime }),
              el("img", { src: safePhotoUrl(item.photo), alt: item.title, loading: "lazy", decoding: "async" })
            ]),
            el("div", { className: "bakery-card-body" }, [
              el("div", { className: "bakery-card-meta" }, [
                el("span", { className: "mono-micro", textContent: item.volume }),
                el("strong", { className: "bakery-price", textContent: item.price })
              ]),
              el("h3", { className: "bakery-card-title", textContent: item.title }),
              el("p", { className: "bakery-card-desc", textContent: item.descriptors })
            ])
          ]
        )
      );
    });
    track.replaceChildren(trackFrag);

    const cards = Array.from(track.querySelectorAll(".bakery-card"));
    let singleWidth = 0;
    let offset = 0;
    let velocity = 0;
    let paused = false;
    let hovering = false;
    let dragging = false;
    let lastX = 0;
    let movedDist = 0;

    function measure() {
      if (!cards.length) return;
      const gap = parseFloat(window.getComputedStyle(track).gap) || 24;
      const w = cards[0].getBoundingClientRect().width;
      if (w > 0) {
        singleWidth = (w + gap) * BAKERY_VITRINE.length;
        if (offset === 0) offset = -singleWidth * 0.2;
      }
    }
    window.addEventListener("resize", measure);
    measure();

    viewport.addEventListener("pointerenter", () => (hovering = true));
    viewport.addEventListener("pointerleave", () => (hovering = false));
    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      lastX = e.clientX;
      movedDist = 0;
      velocity = 0;
      viewport.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      movedDist += Math.abs(dx);
      offset += dx;
      velocity = dx * 0.85;
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("is-dragging");
    });

    cards.forEach((card) => {
      const open = () => {
        const item = BAKERY_VITRINE[Number(card.getAttribute("data-bakery-idx"))];
        if (item && openProductDrawer) openProductDrawer(item, card);
      };
      card.addEventListener("click", (e) => {
        if (movedDist > 7) {
          e.preventDefault();
          return;
        }
        open();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => (velocity += 18));
    if (nextBtn) nextBtn.addEventListener("click", () => (velocity -= 18));
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        paused = !paused;
        toggleBtn.textContent = paused ? "Движение" : "Пауза";
        toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      });
    }

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;
      if (!singleWidth) measure();

      if (!document.hidden && singleWidth > 0) {
        if (!dragging) {
          const speed = paused ? 0 : hovering ? -0.2 : -0.68;
          offset += speed * (dt / 16.67) + velocity;
          velocity *= 0.92;
          if (Math.abs(velocity) < 0.02) velocity = 0;
        }
        while (offset <= -singleWidth) offset += singleWidth;
        while (offset > 0) offset -= singleWidth;
        track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;

        // Эффект веера как в референсе subexpress.pro
        const vpRect = viewport.getBoundingClientRect();
        const vpCenter = vpRect.left + vpRect.width * 0.5;
        const maxHalf = Math.max(vpRect.width * 0.5, 220);

        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          const r = c.getBoundingClientRect();
          if (r.right < vpRect.left - 80 || r.left > vpRect.right + 80) continue;
          const cardCenter = r.left + r.width * 0.5;
          const norm = Math.max(-1.2, Math.min(1.2, (cardCenter - vpCenter) / maxHalf));
          const rotY = -norm * 5.2;
          const rotZ = norm * 1.4;
          const lift = (1 - Math.min(Math.abs(norm), 1)) * 10;
          c.style.transform = `perspective(1000px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) translateY(${(-lift).toFixed(1)}px)`;
        }
      }
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     10. ПРОЯВЛЕНИЕ ПРИ СКРОЛЛЕ И ЖИВОЙ СТАТУС РАБОТЫ (UTC+5)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("js-ready");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        obs.observe(el);
      }
    });

    window.setTimeout(() => els.forEach((el) => el.classList.add("is-visible")), 1800);
  }

  function initLiveOpenStatus() {
    const el = document.getElementById("hero-open-status");
    if (!el) return;
    try {
      const now = new Date();
      const chel = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 5 * 3600000);
      const day = chel.getDay();
      const mins = chel.getHours() * 60 + chel.getMinutes();
      const weekend = day === 0 || day === 6;
      const openMin = weekend ? 10 * 60 : 8 * 60 + 30;
      const closeMin = 20 * 60;
      if (mins >= openMin && mins < closeMin) {
        el.textContent = "Открыты до 20:00 · Энгельса, 63";
      } else {
        el.textContent = weekend ? "Сб–Вс: 10:00–20:00" : "Пн–Пт: 08:30–20:00";
      }
    } catch (_) {
      el.textContent = "Пн–Пт: 08:30–20:00";
    }
  }

  /* ------------------------------------------------------------------------
     11. МОБИЛЬНЫЙ UX: СИНХРОНИЗАЦИЯ СВАЙП-КАРУСЕЛЕЙ И НИЖНЕГО ТАБ-БАРА
     ------------------------------------------------------------------------ */
  function initMobileUX() {
    document.querySelectorAll("[data-carousel-for]").forEach((dotsWrap) => {
      const targetId = dotsWrap.getAttribute("data-carousel-for");
      const scroller = targetId ? document.getElementById(targetId) : null;
      const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));
      if (!scroller || !dots.length) return;

      const updateDots = () => {
        const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
        if (maxScroll <= 4) return;
        const ratio = Math.max(0, Math.min(1, scroller.scrollLeft / maxScroll));
        const idx = Math.round(ratio * (dots.length - 1));
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
      };

      scroller.addEventListener("scroll", updateDots, { passive: true });
      window.addEventListener("resize", updateDots, { passive: true });

      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
          const x = dots.length > 1 ? (maxScroll * idx) / (dots.length - 1) : 0;
          scroller.scrollTo({ left: x, behavior: "smooth" });
        });
      });
    });

    const tabItems = Array.from(document.querySelectorAll(".mobile-tab-item[data-tab-target]"));
    if (!tabItems.length) return;

    const setActiveTab = (id) => {
      tabItems.forEach((item) => {
        item.classList.toggle("is-active", item.getAttribute("data-tab-target") === id);
      });
    };

    tabItems.forEach((item) => {
      item.addEventListener("click", () => {
        const id = item.getAttribute("data-tab-target");
        if (id) setActiveTab(id);
      });
    });

    if ("IntersectionObserver" in window) {
      const sectionIds = tabItems.map((t) => t.getAttribute("data-tab-target")).filter(Boolean);
      const obs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length && visible[0].target.id) {
            setActiveTab(visible[0].target.id);
          }
        },
        { threshold: [0.15, 0.4], rootMargin: "-35% 0px -45% 0px" }
      );
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) obs.observe(sec);
      });
      window.addEventListener(
        "scroll",
        () => {
          if (window.scrollY < 160) setActiveTab(sectionIds[0]);
        },
        { passive: true }
      );
    }
  }

  function boot() {
    initScrollChoreography();
    initHeroCanvas();
    initCatalogAndDrawer();
    initOrderStudio();
    initBakeryShowcase();
    initScrollReveal();
    initLiveOpenStatus();
    initMobileUX();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
