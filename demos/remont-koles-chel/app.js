/* ==========================================================================
   РЕМОНТ КОЛЕС · АРТИЛЛЕРИЙСКАЯ, 43/1
   Модульная логика: 60fps Canvas геометрии, 8 техкарт, 3D-tilt, Drawer, Hotspots
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ИНЖЕНЕРНЫЕ ДАННЫЕ 8 ОПЕРАЦИЙ КАТАЛОГА (с векторными SVG-схемами узлов)
     ------------------------------------------------------------------------ */
  const SERVICES = [
    {
      id: 'alloy-straightening',
      code: 'OP-01',
      category: 'Геометрия дисков',
      title: 'Осевая и радиальная правка литых дисков',
      shortDesc: 'Восстановление геометрии легкосплавных и кованых дисков на гидравлическом стенде с контролем по индикатору часового типа.',
      subtitle: 'Устранение «восьмёрки» (осевого смещения) и радиальных вмятин внутренней полки без ударных нагрузок кувалдой и потери жёсткости сплава.',
      tolerance: '≤ 0.30 мм',
      duration: '40–90 мин',
      price: 'от 1 200 ₽',
      pills: ['ИЧ-10 · 0.01 мм', 'R14–R23', 'Гидравлика'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <line x1="16" y1="50" x2="224" y2="50" stroke="rgba(142,164,184,0.16)" stroke-dasharray="4 3"/>
          <circle cx="84" cy="50" r="36" stroke="rgba(243,245,247,0.45)" stroke-width="1.6"/>
          <circle cx="84" cy="50" r="26" stroke="#C8824B" stroke-width="1.4" stroke-dasharray="5 3"/>
          <circle cx="84" cy="50" r="8" stroke="#8EA4B8" stroke-width="1.4"/>
          <path d="M114 30 L142 30 L142 42" stroke="#8EA4B8" stroke-width="1.5"/>
          <circle cx="156" cy="42" r="14" fill="#16191F" stroke="#8EA4B8" stroke-width="1.4"/>
          <line x1="156" y1="42" x2="164" y2="34" stroke="#C8824B" stroke-width="1.6"/>
          <path d="M84 92 L84 78" stroke="#C8824B" stroke-width="2.2"/>
          <polygon points="84,74 79,81 89,81" fill="#C8824B"/>
          <text x="142" y="74" fill="#9AA6B2" font-family="JetBrains Mono, monospace" font-size="9">ΔR ≤ 0.3 ММ</text>
        </svg>
      `,
      steps: [
        'Установка чистого диска на конусный вал стенда с центровкой по ступичному ЦО и снятие карты первичного биения индикатором ИЧ-10 (цена деления 0.01 мм).',
        'Осмотрительная дефектовка зоны замятия на предмет скрытых микротрещин у основания спиц и кромки хампов.',
        'Локальный контролируемый подогрев зоны пластической деформации (строго в рабочем коридоре для сплавов AlSi7Mg без отпуска закалки T6).',
        'Плавное ступенчатое выведение геометрии профильными насадками гидроцилиндра с промежуточным снятием напряжений.',
        'Финальный замер осевого и радиального биения на обеих закраинах обода — сдача в допуске не более 0.25–0.30 мм.'
      ],
      equipment: [
        'Гидравлический дископравный стенд',
        'Индикатор часового типа ИЧ-10 (0.01 мм)',
        'Пирометрический термоконтроль',
        'Профильные рихтовочные пуансоны',
        'Центровочные адаптеры R14–R23'
      ],
      impact: 'Даже небольшое замятие внутренней полки в 1.5–2 мм невозможно честно «компенсировать грузиками»: колесо остаётся овальным, создаёт циклический удар в рулевую рейку, разбивает ступичный подшипник за 15–20 тыс. км и провоцирует неравномерный пятнистый износ протектора.'
    },
    {
      id: 'steel-rolling',
      code: 'OP-02',
      category: 'Геометрия дисков',
      title: 'Прокатка стальных штампованных дисков',
      shortDesc: 'Роликовая калибровка деформированных закраин и посадочной полки стальных дисков с восстановлением герметичности бескамерного борта.',
      subtitle: 'Одновременная обкатка внешней и внутренней реборды прижимными роликами с возвратом штатного профиля посадки шины.',
      tolerance: 'R13–R17 · ≤ 0.4 мм',
      duration: '20–35 мин',
      price: 'от 600 ₽',
      pills: ['Роликовая группа', 'Хампы H2', 'Герметичность'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <path d="M46 32 L46 68 L74 68 L84 58 L142 58 L152 68 L180 68 L180 32" stroke="rgba(243,245,247,0.6)" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="46" cy="22" r="9" stroke="#C8824B" stroke-width="1.8"/>
          <circle cx="180" cy="22" r="9" stroke="#C8824B" stroke-width="1.8"/>
          <circle cx="46" cy="78" r="9" stroke="#8EA4B8" stroke-width="1.6"/>
          <circle cx="180" cy="78" r="9" stroke="#8EA4B8" stroke-width="1.6"/>
          <line x1="28" y1="50" x2="198" y2="50" stroke="rgba(142,164,184,0.22)" stroke-dasharray="4 4"/>
          <text x="86" y="44" fill="#8EA4B8" font-family="JetBrains Mono, monospace" font-size="9">ПРОФИЛЬ ПОЛКИ</text>
        </svg>
      `,
      steps: [
        'Фиксация штампованного диска на планшайбе по штатным крепёжным отверстиям и центральному пояску.',
        'Сведение опорных и прижимных калибровочных роликов по радиусу закраины и посадочного ручья.',
        'Плавная роликовая прокатка с выведением замятий после наезда на бордюр или рельсы без утонения стенки металла.',
        'Обработка посадочного пояска от ржавчины и нанесение антикоррозийного уплотнения под бескамерную шину.'
      ],
      equipment: [
        'Роликовый прокаточный станок',
        'Сменные профильные ролики J / JJ',
        'Планшайба по разболтовке PCD',
        'Кордщётка и бортовой герметик'
      ],
      impact: 'Замятая кромка штампованного диска стравливает давление в мороз и при боковых нагрузках в повороте. Роликовая прокатка возвращает точную геометрию прилегания борта шины к хампу и убирает биение на руле.'
    },
    {
      id: 'tig-argon-welding',
      code: 'OP-03',
      category: 'Сварка в аргоне',
      title: 'Аргонно-дуговая сварка трещин и наплавка борта',
      shortDesc: 'Глубокий провар трещин обода и восстановление отколотых фрагментов закраины методом TIG AC/DC в среде аргона 99.99%.',
      subtitle: 'Металлургически чистый двусторонний шов с подбором присадочного прутка AlSi5 / AlMg5 под марку алюминиевого сплава диска.',
      tolerance: 'Ar 99.99% · TIG AC',
      duration: '45–120 мин',
      price: 'от 1 500 ₽',
      pills: ['AlSi5 / AlMg5', 'Полный провар', 'Проточка шва'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <path d="M34 68 Q120 56 206 68" stroke="rgba(243,245,247,0.5)" stroke-width="4"/>
          <path d="M104 62 L114 76 L124 62" stroke="#C8824B" stroke-width="2.2" fill="rgba(200,130,75,0.22)"/>
          <path d="M136 20 L122 48 L116 56" stroke="#8EA4B8" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="116" cy="59" r="9" fill="rgba(200,130,75,0.28)"/>
          <circle cx="116" cy="59" r="3.5" fill="#C8824B"/>
          <path d="M92 38 L112 56" stroke="#F3F5F7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <text x="144" y="36" fill="#C8824B" font-family="JetBrains Mono, monospace" font-size="9">TIG AC · Ar</text>
        </svg>
      `,
      steps: [
        'Определение границ трещины, обязательное засверливание её вершины для остановки дальнейшего раскрытия металла.',
        'V-образная разделка кромок борфрезой на всю толщину полки и химико-механическое удаление оксидной плёнки Al₂O₃.',
        'Провар корня и заполнение разделки на переменном токе TIG AC в защитной среде аргона высшей чистоты (99.99%) присадкой 4043 (AlSi5) или 5356 (AlMg5).',
        'Механическая зачистка и калибровка посадочной полки в ноль, чтобы борт шины ложился на абсолютно гладкий профиль без ступеньки.',
        'Контроль геометрии сварной зоны на дископравном стенде и проверка на полную герметичность под давлением.'
      ],
      equipment: [
        'Инверторный пост TIG AC/DC с пульсом',
        'Аргон высшей чистоты 99.99% (ВЧ)',
        'Присадочные прутки ER4043 (AlSi5) и ER5356 (AlMg5)',
        'Твердосплавные борфрезы по алюминию',
        'Вольфрамовые электроды WL-20'
      ],
      impact: 'Поверхностное «замазывание» трещины без разделки корня лопается повторно через неделю. Двусторонний провар с засверливанием вершины и последующей правкой полки убирает концентратор напряжений и возвращает герметичность колеса. При трещинах на силовых спицах честно предупреждаем об ограничениях безопасности.'
    },
    {
      id: 'moto-wheels',
      code: 'OP-04',
      category: 'Геометрия дисков',
      title: 'Ремонт и правка мотоциклетных дисков',
      shortDesc: 'Прецизионная правка литых и кованых мото-колёс на специализированной оснастке с учётом посадки тормозных роторов и подшипников.',
      subtitle: 'Деликатное выведение вмятин обоих бортов мото-обода на переходных центровочных валах без повреждения ступицы.',
      tolerance: '≤ 0.25 мм · Мото',
      duration: '60–120 мин',
      price: 'от 2 000 ₽',
      pills: ['Мото-валы', 'Два борта', 'Без снятия лака'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <circle cx="120" cy="50" r="36" stroke="rgba(243,245,247,0.52)" stroke-width="2"/>
          <circle cx="120" cy="50" r="28" stroke="#8EA4B8" stroke-width="1" stroke-dasharray="3 3"/>
          <circle cx="120" cy="50" r="9" stroke="#C8824B" stroke-width="1.8"/>
          <line x1="68" y1="50" x2="172" y2="50" stroke="#8EA4B8" stroke-width="2"/>
          <line x1="120" y1="14" x2="120" y2="41" stroke="rgba(243,245,247,0.35)" stroke-width="1.5"/>
          <line x1="92" y1="74" x2="113" y2="55" stroke="rgba(243,245,247,0.35)" stroke-width="1.5"/>
          <line x1="148" y1="74" x2="127" y2="55" stroke="rgba(243,245,247,0.35)" stroke-width="1.5"/>
          <text x="166" y="28" fill="#C8824B" font-family="JetBrains Mono, monospace" font-size="8.5">MOTO AXIS</text>
        </svg>
      `,
      steps: [
        'Установка мото-диска через прецизионную сквозную ось и дистанционные втулки, имитирующие рабочую посадку в маятнике или вилке.',
        'Одновременный контроль биения обеих закраин обода и плоскостей крепления тормозных дисков.',
        'Синхронная гидравлическая правка «раскрытых» закраин через фторопластовые и капролоновые проставки для сохранения ЛКП.',
        'Статическая и динамическая балансировка мото-колеса с точностью до 1 грамма.'
      ],
      equipment: [
        'Мотоциклетная центровочная оснастка и оси',
        'Капролоновые защитные башмаки',
        'Индикаторная стойка биения роторов',
        'Мото-адаптер балансировочного вала'
      ],
      impact: 'Для двухколёсной техники даже малейшее радиальное или осевое биение переднего колеса провоцирует опасный резонанс руля (вобблинг) на сбросе газа и пульсацию рычага переднего тормоза.'
    },
    {
      id: 'hot-vulcanization',
      code: 'OP-05',
      category: 'Ремонт шин',
      title: 'Горячая вулканизация боковых порезов и грыж',
      shortDesc: 'Молекулярное сваривание повреждённой боковины на термопрессе при 145 °C с установкой многослойного кордового пластыря.',
      subtitle: 'Восстановление разорванных нитей каркаса шины сырой резиной под давлением вместо временных холодных латок.',
      tolerance: '145 °C · 4.0 Бар',
      duration: '90–180 мин',
      price: 'от 1 800 ₽',
      pills: ['Термопресс', 'Кордовый пластырь', 'Монолит резины'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <path d="M74 18 C54 38 54 62 74 82" stroke="rgba(243,245,247,0.55)" stroke-width="6" stroke-linecap="round"/>
          <path d="M81 24 C66 40 66 60 81 76" stroke="#8EA4B8" stroke-width="1.6" stroke-dasharray="4 3"/>
          <rect x="44" y="38" width="12" height="24" rx="2" fill="#C8824B"/>
          <rect x="78" y="34" width="8" height="32" rx="2" fill="#8EA4B8"/>
          <line x1="28" y1="50" x2="42" y2="50" stroke="#C8824B" stroke-width="2"/>
          <line x1="102" y1="50" x2="88" y2="50" stroke="#8EA4B8" stroke-width="2"/>
          <text x="116" y="46" fill="#F3F5F7" font-family="JetBrains Mono, monospace" font-size="9">t° = 145 °C</text>
          <text x="116" y="62" fill="#9AA6B2" font-family="JetBrains Mono, monospace" font-size="8.5">АРМИРОВАНИЕ КОРДА</text>
        </svg>
      `,
      steps: [
        'Инспекция длины и направления разрыва нитей каркаса; честная выбраковка шины, если порез заходит в критическую зону бортового кольца.',
        'Вышлифовка воронки повреждения снаружи без перегрева резины (низкооборотистой фрезой) и удаление расслоившихся нитей.',
        'Заполнение полости экструдером с сырой резиной и горячая вулканизация на двустороннем пневмотермопрессе при 140–150 °C (резина спекается в единый монолит).',
        'Вклейка изнутри многослойного армированного кордового пластыря (радиального типа под индекс нагрузки шины) и опрессовка колеса.'
      ],
      equipment: [
        'Вулканизатор с двусторонним прижимом и таймером',
        'Экструдер для горячей сырой резины',
        'Радиальные кордовые пластыри (Германия / США)',
        'Низкооборотистые полусферические карбидные фрезы'
      ],
      impact: 'Боковина шины испытывает миллионы циклов изгиба за поездку. Горячая вулканизация соединяет ремонтный состав со штатной резиной на молекулярном уровне, а внутренний кордовый пластырь принимает на себя внутреннее давление воздуха, исключая повторное вздутие грыжи.'
    },
    {
      id: 'seasonal-tire-service',
      code: 'OP-06',
      category: 'Шиномонтаж и баланс',
      title: 'Сезонный шиномонтаж (RunFlat и низкий профиль)',
      shortDesc: 'Бережная переобувка колёс R13–R23 на станке со вспомогательной «третьей рукой» и затяжкой крепежа динамометрическим ключом.',
      subtitle: 'Никаких царапин на лицевой проточке диска и сорванной резьбы ступичных шпилек от бесконтрольного пневмогайковёрта.',
      tolerance: '110–140 Н·м',
      duration: '35–50 мин',
      price: 'от 1 600 ₽',
      pills: ['RunFlat / UHP', 'Третья рука', 'Тарированный ключ'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <circle cx="92" cy="52" r="32" stroke="rgba(243,245,247,0.48)" stroke-width="2"/>
          <circle cx="92" cy="52" r="18" stroke="#8EA4B8" stroke-width="1.4"/>
          <path d="M92 52 L176 34" stroke="#C8824B" stroke-width="3" stroke-linecap="round"/>
          <circle cx="92" cy="52" r="5" fill="#C8824B"/>
          <path d="M158 22 A 28 28 0 0 1 182 48" stroke="#8EA4B8" stroke-width="1.4" stroke-dasharray="3 2"/>
          <text x="136" y="74" fill="#F3F5F7" font-family="JetBrains Mono, monospace" font-size="9">120 Н·м TORQUE</text>
        </svg>
      `,
      steps: [
        'Подъём автомобиля через резиновые опоры строго по заводским поддомкратным площадкам порога.',
        'Демонтаж и монтаж шин с использованием прижимной «третьей руки», пластиковых защитных накладок на лапки и профессиональной монтажной пасты (без отработки и мыла).',
        'Проверка геометрии каждого голого диска на биение перед сборкой, чтобы поставить самые ровные колёса на переднюю управляемую ось.',
        'Очистка ступичного пояска ЦО и привалочной плоскости тормозного диска, финальная ручная протяжка болтов/гаек динамометрическим ключом строго по моменту автомобиля (110–140 Н·м).'
      ],
      equipment: [
        'Шиномонтажный стенд с пневмоманипулятором «третья рука»',
        'Полимерная защита монтажной головки и зажимов',
        'Поверенный динамометрический ключ 40–210 Н·м',
        'Монтажная паста с ингибитором коррозии'
      ],
      impact: 'Перетяжка колёсных болтов ударным гайковёртом ведёт к короблению тормозных дисков, вытягиванию витков резьбы и невозможности открутить колесо штатным ключом на загородной трассе.'
    },
    {
      id: 'laser-balancing',
      code: 'OP-07',
      category: 'Шиномонтаж и баланс',
      title: 'Лазерная балансировка с оптимизацией и скрытыми грузами',
      shortDesc: 'Высокоточная балансировка в двух плоскостях с совмещением векторов тяжёлых точек шины и диска и программой Split Weight.',
      subtitle: 'Минимизация итоговой массы грузов и аккуратная расклейка чёрных или серебристых адгезивных грузиков строго за спицами диска.',
      tolerance: '± 1 г · Split',
      duration: '20–35 мин',
      price: 'от 800 ₽',
      pills: ['Лазерный указатель', 'Грузы за спицами', 'Оптимизация'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <line x1="26" y1="50" x2="214" y2="50" stroke="rgba(142,164,184,0.22)" stroke-dasharray="4 3"/>
          <rect x="74" y="22" width="92" height="56" rx="6" stroke="rgba(243,245,247,0.45)" stroke-width="1.8"/>
          <line x1="90" y1="22" x2="90" y2="78" stroke="#C8824B" stroke-width="1.5" stroke-dasharray="3 2"/>
          <line x1="150" y1="22" x2="150" y2="78" stroke="#8EA4B8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <rect x="85" y="26" width="10" height="6" rx="1" fill="#C8824B"/>
          <rect x="145" y="68" width="10" height="6" rx="1" fill="#8EA4B8"/>
          <text x="82" y="16" fill="#C8824B" font-family="JetBrains Mono, monospace" font-size="8.5">P1 0 г</text>
          <text x="140" y="16" fill="#8EA4B8" font-family="JetBrains Mono, monospace" font-size="8.5">P2 0 г</text>
        </svg>
      `,
      steps: [
        'Мойка внутренней полки от налипшего песка и реагентов, удаление старого скотча резиновым диском без царапин на лаке.',
        'Если статика превышает 50–60 г — запуск программы оптимизации: проворот шины на диске на расчётный угол для взаимной компенсации дисбаланса резины и металла.',
        'Расчёт разнесения внешнего груза в две точки за соседними спицами (режим Split / ALU), чтобы снаружи не было видно свинцовых полосок.',
        'Обезжиривание зоны наклейки и точная фиксация адгезивного груза по лазерному целеуказателю с контрольным нулевым прокрутом.'
      ],
      equipment: [
        'Балансировочный стенд с лазерным указателем плоскости',
        'Программа оптимизации статики и Split Weight',
        'Тонкие адгезивные грузы (графит / чёрные / серебро)',
        'Деликатный карамельный круг для снятия скотча'
      ],
      impact: 'Оптимизация положения шины относительно диска снижает массу навешиваемых грузов в 2–3 раза и убирает высокоскоростную вибрацию на 110–150 км/ч, с которой не справляется обычная конвейерная балансировка.'
    },
    {
      id: 'bead-sealing-tpms',
      code: 'OP-08',
      category: 'Шиномонтаж и баланс',
      title: 'Чистка полок от коррозии, герметизация и сервис TPMS',
      shortDesc: 'Устранение медленного спускания колеса из-за окисления алюминиевого борта, замена вентилей и ремкомплектов датчиков давления.',
      subtitle: 'Полная зачистка белёсой коррозии на посадочных полках диска, выравнивание микрораковин и бережное обслуживание электроники TPMS.',
      tolerance: '100% Гермет.',
      duration: '15–30 мин',
      price: 'от 350 ₽',
      pills: ['Чистка окислов', 'Датчики TPMS', 'Хром / Резина вентили'],
      svg: `
        <svg viewBox="0 0 240 100" fill="none">
          <path d="M52 68 L98 68 L112 52 L178 52" stroke="rgba(243,245,247,0.55)" stroke-width="3" stroke-linecap="round"/>
          <path d="M98 68 L106 30" stroke="#8EA4B8" stroke-width="3" stroke-linecap="round"/>
          <rect x="92" y="20" width="28" height="12" rx="3" fill="#16191F" stroke="#C8824B" stroke-width="1.5"/>
          <path d="M126 20 Q138 26 126 32" stroke="#8EA4B8" stroke-width="1.3"/>
          <path d="M132 16 Q148 26 132 36" stroke="rgba(142,164,184,0.5)" stroke-width="1.2"/>
          <text x="136" y="72" fill="#9AA6B2" font-family="JetBrains Mono, monospace" font-size="8.5">TPMS 433 MHz</text>
        </svg>
      `,
      steps: [
        'Поиск микроутечки в проверочной ванне: по закраине борта, посадочному отверстию вентиля, гайке датчика TPMS или микропоре в литье.',
        'Деликатная абразивно-полимерная зачистка посадочных полок от солевой коррозии алюминия и остатков старой резины.',
        'Нанесение каучукового бортового уплотнителя, сохраняющего эластичность при уральских морозах до −35 °C.',
        'Замена резинового/металлического вентиля или сервисного штуцера и уплотнительного кольца датчика давления TPMS с затяжкой динамометрической отвёрткой (4 Н·м).'
      ],
      equipment: [
        'Полимерные зачистные круги (без съёма живого алюминия)',
        'Низкотемпературный каучуковый герметик борта',
        'Ремкомплекты штуцеров и колец датчиков TPMS',
        'Микродинамометрический ключ 4 Н·м для TPMS'
      ],
      impact: 'Зимой реагенты вызывают вспучивание лака на внутренней кромке литого диска — колесо теряет по 0.3–0.5 атм каждые три дня, а езда на полуспущенной шине мгновенно «съедает» боковой корд.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. ДАННЫЕ 5 ИНТЕРАКТИВНЫХ ТОЧЕК АНАТОМИИ КОЛЕСА (HOTSPOTS)
     ------------------------------------------------------------------------ */
  const HOTSPOTS = {
    1: {
      code: 'УЗЕЛ 01 // РАДИАЛЬНЫЙ ПРОФИЛЬ',
      tolerance: 'ДОПУСК ≤ 0.30 ММ',
      title: 'Внутренняя полка обода — зона радиального удара',
      desc: 'При попадании колеса в острую кромку ямы основной импульс принимает внутренняя консоль диска (дальняя от жестких спиц). Образуется локальное замятие («полка»), вызывающее вертикальную вибрацию кузова на 80–120 км/ч и ускоренный износ ступичного подшипника.',
      metric1Label: 'ДЕФЕКТОВКА',
      metric1Val: 'Индикатор часового типа на валу',
      metric2Label: 'ТЕХНОЛОГИЯ',
      metric2Val: 'Гидравлическая правка без кувалды',
      serviceId: 'alloy-straightening'
    },
    2: {
      code: 'УЗЕЛ 02 // ОСЕВАЯ СООСНОСТЬ И ЦО',
      tolerance: 'БИЕНИЕ ≤ 0.30 ММ',
      title: 'Спицы и ступичное ЦО — контроль осевого биения ≤ 0.3 мм',
      desc: 'Боковой скользящий удар о бордюр или колею уводит плоскость обода относительно привалочной поверхности ступицы («восьмёрка»). Мы проверяем соосность центрального отверстия (ЦО) и выводим осевую геометрию до чистовой балансировки.',
      metric1Label: 'БАЗИРОВАНИЕ',
      metric1Val: 'Конусный адаптер по пояску ЦО',
      metric2Label: 'ФИНИШНЫЙ РЕГЛАМЕНТ',
      metric2Val: 'Затяжка крепежа 110–140 Н·м',
      serviceId: 'seasonal-tire-service'
    },
    3: {
      code: 'УЗЕЛ 03 // МЕТАЛЛУРГИЯ КРОМКИ',
      tolerance: 'TIG AC · Ar 99.99%',
      title: 'Кромка борта — зона TIG-наплавки в среде аргона',
      desc: 'Усталостные трещины внутренней закраины и сколы внешнего борта требуют полного провара корня шва. Вершина трещины засверливается, выполняется двусторонняя разделка и наплавка присадкой AlSi5 / AlMg5 в чистом аргоне с последующей проточкой посадочного ручья.',
      metric1Label: 'ПРИСАДОЧНЫЙ СПЛАВ',
      metric1Val: 'ER4043 (AlSi5) / ER5356 (AlMg5)',
      metric2Label: 'ЗАЩИТНАЯ СРЕДА',
      metric2Val: 'Аргон высшей чистоты 99.99%',
      serviceId: 'tig-argon-welding'
    },
    4: {
      code: 'УЗЕЛ 04 // КАРКАС БОКОВИНЫ ШИНЫ',
      tolerance: 'ПРЕСС 145 °C · КОРД',
      title: 'Боковина шины — армирование корда и горячая вулканизация',
      desc: 'При защемлении шины между кромкой ямы и ребордой диска рвутся нити нейлонового каркаса — возникает сквозной порез или вздутие («грыжа»). Горячая вулканизация сырой резиной на термопрессе и многослойный кордовый пластырь восстанавливают прочность стенки.',
      metric1Label: 'РЕЖИМ СПЕКАНИЯ',
      metric1Val: 'Двусторонний нагрев 145 °C под прессом',
      metric2Label: 'СИЛОВОЙ СЛОЙ',
      metric2Val: 'Радиальный кордовый пластырь',
      serviceId: 'hot-vulcanization'
    },
    5: {
      code: 'УЗЕЛ 05 // ДИНАМИЧЕСКИЙ БАЛАНС P1/P2',
      tolerance: 'ТОЧНОСТЬ ± 1 ГРАММ',
      title: 'Плоскости дисбаланса — распределение скрытых адгезивных грузов',
      desc: 'Чтобы не портить вид открытого литого диска полоской грузиков на полке, лазерный стенд рассчитывает раскладку внешнего веса в две плоскости строго за соседними спицами (режим Split Weight) с предварительной оптимизацией положения шины.',
      metric1Label: 'ОПТИМИЗАЦИЯ',
      metric1Val: 'Совмещение статики шины и диска',
      metric2Label: 'ЭСТЕТИКА И ТОЧНОСТЬ',
      metric2Val: 'Скрытая установка грузов за спицами',
      serviceId: 'laser-balancing'
    }
  };

  /* ------------------------------------------------------------------------
     3. ИНТЕРАКТИВНЫЙ 60FPS CANVAS (РАДИАЛЬНОЕ ПОЛЕ ГЕОМЕТРИИ И ВЕКТОРОВ)
     ------------------------------------------------------------------------ */
  function initWheelCanvas() {
    const canvas = document.getElementById('wheelFieldCanvas');
    const hero = document.getElementById('hero');
    const readoutEl = document.getElementById('heroVectorReadout');
    const dialLine = document.getElementById('dialVectorLine');
    const dialTip = document.getElementById('dialVectorTip');

    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    // Инерционный курсор строго по формуле lerp: targetX += (mouseX - targetX) * 0.08
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let prevTargetX = 0;
    let prevTargetY = 0;
    let pointerActive = false;

    function buildField() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(480, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Центр радиальной геометрии колеса (смещён к правой трети десктопа)
      const hubX = width > 1000 ? width * 0.62 : width * 0.5;
      const hubY = height * 0.5;

      if (!pointerActive) {
        mouseX = hubX;
        mouseY = hubY;
        targetX = hubX;
        targetY = hubY;
        prevTargetX = hubX;
        prevTargetY = hubY;
      }

      particles = [];

      // А) Радиальные кольца микро-капсул (концентрическая геометрия обода и спиц)
      const maxRingR = Math.min(width, height) * 0.56;
      const ringRadii = [86, 134, 184, 238, 296, 358, 424].filter((r) => r <= maxRingR + 70);

      ringRadii.forEach((radius, rIdx) => {
        const count = Math.max(18, Math.floor((2 * Math.PI * radius) / 34));
        for (let i = 0; i < count; i++) {
          const theta = (i / count) * Math.PI * 2 + (rIdx % 2) * 0.08;
          const hx = hubX + Math.cos(theta) * radius;
          const hy = hubY + Math.sin(theta) * radius;
          if (hx < -30 || hx > width + 30 || hy < -30 || hy > height + 30) continue;

          // Касательный угол обода + лёгкий наклон спицы
          const baseAngle = theta + Math.PI * 0.5;
          const isCopperRing = rIdx === 1 || rIdx === 4;

          particles.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            baseAngle,
            phase: theta * 2 + rIdx * 0.7,
            len: rIdx % 2 === 0 ? 11 : 8.5,
            thick: rIdx === 1 ? 2.1 : 1.6,
            tone: isCopperRing ? 'copper' : 'steel'
          });
        }
      });

      // Б) Ортогональная метрологическая периферийная сетка (заполняет левую и дальнюю зоны)
      const step = width < 640 ? 64 : 56;
      for (let gx = step * 0.6; gx < width; gx += step) {
        for (let gy = step * 0.6; gy < height; gy += step) {
          const distToHub = Math.hypot(gx - hubX, gy - hubY);
          if (distToHub < 290) continue; // Не дублируем плотное ядро ротора
          const angleToHub = Math.atan2(gy - hubY, gx - hubX);
          particles.push({
            hx: gx,
            hy: gy,
            x: gx,
            y: gy,
            vx: 0,
            vy: 0,
            baseAngle: angleToHub,
            phase: (gx + gy) * 0.015,
            len: 7.5,
            thick: 1.4,
            tone: 'muted'
          });
        }
      }
    }

    buildField();

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildField, 120);
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        const rect = hero.getBoundingClientRect();
        if (e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80) {
          mouseX = e.clientX - rect.left;
          mouseY = e.clientY - rect.top;
          pointerActive = true;
        }
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', () => {
      pointerActive = false;
    });

    let lastReadoutTick = 0;

    function render(now) {
      const t = now * 0.001;
      const hubX = width > 1000 ? width * 0.62 : width * 0.5;
      const hubY = height * 0.5;

      // Если курсор не активен — плавный калибровочный орбитальный обход (живой стенд на скриншоте и в покое)
      if (!pointerActive) {
        mouseX = hubX + Math.cos(t * 0.65) * 145;
        mouseY = hubY + Math.sin(t * 0.9) * 95;
      }

      prevTargetX = targetX;
      prevTargetY = targetY;
      targetX += (mouseX - targetX) * 0.08;
      targetY += (mouseY - targetY) * 0.08;

      const cursorVx = targetX - prevTargetX;
      const cursorVy = targetY - prevTargetY;
      const cursorSpeed = Math.hypot(cursorVx, cursorVy);

      ctx.clearRect(0, 0, width, height);

      // Тонкие эталонные окружности стенда вокруг оси колеса
      ctx.save();
      ctx.strokeStyle = 'rgba(142, 164, 184, 0.07)';
      ctx.lineWidth = 1;
      [134, 238, 358].forEach((r) => {
        ctx.beginPath();
        ctx.arc(hubX, hubY, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Мягкое вольфрамовое свечение в точке сглаженного курсора
      const glow = ctx.createRadialGradient(targetX, targetY, 0, targetX, targetY, 210);
      glow.addColorStop(0, 'rgba(200, 130, 75, 0.11)');
      glow.addColorStop(0.55, 'rgba(142, 164, 184, 0.05)');
      glow.addColorStop(1, 'rgba(14, 16, 19, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      const influenceRadius = 215;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Гармоническое дыхание в покое
        const waveX = Math.cos(t * 1.35 + p.phase) * 1.8;
        const waveY = Math.sin(t * 1.35 + p.phase) * 1.8;

        const dx = p.x - targetX;
        const dy = p.y - targetY;
        const dist = Math.hypot(dx, dy) || 1;

        let proximity = 0;
        if (dist < influenceRadius) {
          proximity = 1 - dist / influenceRadius;
          const easeProx = proximity * proximity;
          // Сочетание радиального вытеснения и закручивания за вектором скорости курсора
          const push = easeProx * 2.15;
          p.vx += (dx / dist) * push + cursorVx * easeProx * 0.14;
          p.vy += (dy / dist) * push + cursorVy * easeProx * 0.14;
        }

        // Упругий возврат к базовому узлу сетки
        p.vx += (p.hx + waveX - p.x) * 0.075;
        p.vy += (p.hy + waveY - p.y) * 0.075;
        p.vx *= 0.84;
        p.vy *= 0.84;

        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.hypot(p.vx, p.vy);
        const motionAngle = speed > 0.12 ? Math.atan2(p.vy, p.vx) : p.baseAngle + Math.sin(t + p.phase) * 0.08;
        // Плавная интерполяция угла и вытягивание капсулы вдоль вектора скорости
        const blend = Math.min(1, speed * 0.45);
        const drawAngle = p.baseAngle + Math.atan2(Math.sin(motionAngle - p.baseAngle), Math.cos(motionAngle - p.baseAngle)) * blend;
        const stretch = Math.min(14, speed * 2.6);
        const halfLen = (p.len + stretch) * 0.5;

        const cosA = Math.cos(drawAngle);
        const sinA = Math.sin(drawAngle);

        ctx.beginPath();
        ctx.moveTo(p.x - cosA * halfLen, p.y - sinA * halfLen);
        ctx.lineTo(p.x + cosA * halfLen, p.y + sinA * halfLen);
        ctx.lineCap = 'round';
        ctx.lineWidth = p.thick + proximity * 0.7;

        if (proximity > 0.22) {
          const alpha = (0.38 + proximity * 0.55).toFixed(2);
          ctx.strokeStyle = p.tone === 'copper'
            ? `rgba(200, 130, 75, ${alpha})`
            : `rgba(243, 245, 247, ${alpha})`;
        } else if (p.tone === 'copper') {
          ctx.strokeStyle = 'rgba(200, 130, 75, 0.42)';
        } else if (p.tone === 'steel') {
          ctx.strokeStyle = 'rgba(142, 164, 184, 0.30)';
        } else {
          ctx.strokeStyle = 'rgba(154, 166, 178, 0.15)';
        }

        ctx.stroke();
      }

      // Прецизионная перекрестная метка на сглаженном курсоре
      ctx.save();
      ctx.strokeStyle = 'rgba(200, 130, 75, 0.42)';
      ctx.lineWidth = 1;
      const rCross = 10 + Math.min(10, cursorSpeed * 0.8);
      ctx.beginPath();
      ctx.arc(targetX, targetY, rCross, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Живое обновление приборного лимба в правом модуле Hero (раз в ~60мс для экономии DOM)
      if (now - lastReadoutTick > 60) {
        lastReadoutTick = now;
        const angleRad = Math.atan2(targetY - hubY, targetX - hubX);
        const deg = Math.round(((angleRad * 180) / Math.PI + 360) % 360);
        const runout = (0.06 + Math.min(0.22, cursorSpeed * 0.018 + Math.abs(Math.sin(t * 1.2)) * 0.08)).toFixed(2);

        if (readoutEl) {
          readoutEl.textContent = `ΔR ${runout} мм · ${String(deg).padStart(3, '0')}°`;
        }
        if (dialLine && dialTip) {
          const nx = Math.cos(angleRad) * 62;
          const ny = Math.sin(angleRad) * 62;
          dialLine.setAttribute('x2', nx.toFixed(1));
          dialLine.setAttribute('y2', ny.toFixed(1));
          dialTip.setAttribute('cx', nx.toFixed(1));
          dialTip.setAttribute('cy', ny.toFixed(1));
        }
      }

      if (!prefersReduced) {
        window.requestAnimationFrame(render);
      }
    }

    window.requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     4. РЕНДЕР КАТАЛОГА, ФИЛЬТРАЦИЯ И ПЛАВНЫЙ 3D-TILT КАРТОЧЕК С LERP
     ------------------------------------------------------------------------ */
  const tiltStates = new WeakMap();
  let activeTiltCards = new Set();
  let tiltRafId = 0;

  function tickCardTilts() {
    activeTiltCards.forEach((card) => {
      const st = tiltStates.get(card);
      if (!st) {
        activeTiltCards.delete(card);
        return;
      }

      st.rx += (st.trx - st.rx) * 0.14;
      st.ry += (st.try - st.ry) * 0.14;

      card.style.setProperty('--rx', `${st.rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${st.ry.toFixed(2)}deg`);

      if (!st.hovering && Math.abs(st.rx) < 0.03 && Math.abs(st.ry) < 0.03) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        activeTiltCards.delete(card);
      }
    });

    if (activeTiltCards.size > 0) {
      tiltRafId = window.requestAnimationFrame(tickCardTilts);
    } else {
      tiltRafId = 0;
    }
  }

  function bindCardTilt(card) {
    const state = { rx: 0, ry: 0, trx: 0, try: 0, hovering: false };
    tiltStates.set(card, state);

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      // До 5deg с мягким металлическим бликом
      state.trx = (0.5 - py) * 9.2; // max ±4.6deg
      state.try = (px - 0.5) * 9.2; // max ±4.6deg
      state.hovering = true;

      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-opacity', '1');

      activeTiltCards.add(card);
      if (!tiltRafId) {
        tiltRafId = window.requestAnimationFrame(tickCardTilts);
      }
    });

    card.addEventListener('pointerleave', () => {
      state.trx = 0;
      state.try = 0;
      state.hovering = false;
      card.style.setProperty('--glare-opacity', '0');

      activeTiltCards.add(card);
      if (!tiltRafId) {
        tiltRafId = window.requestAnimationFrame(tickCardTilts);
      }
    });
  }

  function initCatalog(openDrawerFn) {
    const grid = document.getElementById('catalogGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!grid) return;

    function renderCards(category) {
      const items = category === 'all'
        ? SERVICES
        : SERVICES.filter((item) => item.category === category);

      grid.innerHTML = '';

      items.forEach((service) => {
        const card = document.createElement('article');
        card.className = 'service-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${service.title} — открыть инженерный протокол`);
        card.dataset.serviceId = service.id;

        const pillsHtml = service.pills
          .map((p) => `<span class="mono spec-pill">${p}</span>`)
          .join('');

        card.innerHTML = `
          <div class="card-top">
            <span class="mono card-code">${service.code}</span>
            <span class="card-cat">${service.category}</span>
          </div>
          <div class="card-diagram" aria-hidden="true">
            ${service.svg}
          </div>
          <h3 class="card-title">${service.title}</h3>
          <p class="card-summary">${service.shortDesc}</p>
          <div class="card-specs">${pillsHtml}</div>
          <div class="card-footer">
            <span class="mono card-price">${service.price}</span>
            <span class="mono card-open-hint">Протокол →</span>
          </div>
        `;

        card.addEventListener('click', () => openDrawerFn(service.id, card));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDrawerFn(service.id, card);
          }
        });

        bindCardTilt(card);
        grid.appendChild(card);
      });
    }

    renderCards('all');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderCards(filter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. ВЫЕЗЖАЮЩАЯ ПАНЕЛЬ ТЕХКАРТЫ (PRODUCT STORY DRAWER)
     ------------------------------------------------------------------------ */
  function initDrawer() {
    const drawer = document.getElementById('storyDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerCloseBtn');
    const scrollContainer = document.getElementById('drawerScrollContainer');

    const codeEl = document.getElementById('drawerCode');
    const catEl = document.getElementById('drawerCategory');
    const schematicEl = document.getElementById('drawerSchematic');
    const titleEl = document.getElementById('drawerTitle');
    const subtitleEl = document.getElementById('drawerSubtitle');
    const tolEl = document.getElementById('drawerTolerance');
    const durEl = document.getElementById('drawerDuration');
    const priceEl = document.getElementById('drawerPrice');
    const stepsEl = document.getElementById('drawerSteps');
    const equipEl = document.getElementById('drawerEquip');
    const impactEl = document.getElementById('drawerImpact');

    let lastTriggerEl = null;

    function openDrawer(serviceId, triggerEl) {
      const item = SERVICES.find((s) => s.id === serviceId);
      if (!item || !drawer || !backdrop) return;

      lastTriggerEl = triggerEl || document.activeElement;

      codeEl.textContent = item.code;
      catEl.textContent = item.category;
      schematicEl.innerHTML = item.svg;
      titleEl.textContent = item.title;
      subtitleEl.textContent = item.subtitle;
      tolEl.textContent = item.tolerance;
      durEl.textContent = item.duration;
      priceEl.textContent = item.price;

      stepsEl.innerHTML = item.steps
        .map((step, idx) => `
          <li>
            <span class="step-idx">0${idx + 1}</span>
            <span>${step}</span>
          </li>
        `)
        .join('');

      equipEl.innerHTML = item.equipment
        .map((eq) => `<span class="equip-tag">${eq}</span>`)
        .join('');

      impactEl.textContent = item.impact;

      if (scrollContainer) scrollContainer.scrollTop = 0;

      backdrop.hidden = false;
      // Принудительный reflow для плавной CSS-анимации прозрачности
      void backdrop.offsetWidth;
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('drawer-open');

      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeDrawer() {
      if (!drawer || !backdrop || !drawer.classList.contains('is-open')) return;

      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('drawer-open');

      window.setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          backdrop.hidden = true;
        }
      }, 340);

      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });

    return { openDrawer, closeDrawer };
  }

  /* ------------------------------------------------------------------------
     6. ИНТЕРАКТИВНЫЕ ТОЧКИ ЧЕРТЕЖА КОЛЕСА (5 HOTSPOTS)
     ------------------------------------------------------------------------ */
  function initHotspots(openDrawerFn) {
    const pins = document.querySelectorAll('.bp-pin');
    const zones = document.querySelectorAll('.bp-zone');
    const listBtns = document.querySelectorAll('.hotspot-item');
    const activeTag = document.getElementById('blueprintActiveTag');

    const hsCode = document.getElementById('hsCode');
    const hsTolerance = document.getElementById('hsTolerance');
    const hsTitle = document.getElementById('hsTitle');
    const hsDesc = document.getElementById('hsDesc');
    const hsMetrics = document.getElementById('hsMetrics');
    const hsOpenBtn = document.getElementById('hsOpenProtocolBtn');

    function activateHotspot(id) {
      const data = HOTSPOTS[id];
      if (!data) return;

      const strId = String(id);

      zones.forEach((z) => {
        z.classList.toggle('is-active', z.dataset.zone === strId);
      });

      pins.forEach((p) => {
        p.classList.toggle('is-active', p.dataset.hotspot === strId);
      });

      listBtns.forEach((btn) => {
        const active = btn.dataset.hotspot === strId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (activeTag) {
        activeTag.textContent = `УЗЕЛ 0${strId} АКТИВЕН`;
      }
      if (hsCode) hsCode.textContent = data.code;
      if (hsTolerance) hsTolerance.textContent = data.tolerance;
      if (hsTitle) hsTitle.textContent = data.title;
      if (hsDesc) hsDesc.textContent = data.desc;
      if (hsMetrics) {
        hsMetrics.innerHTML = `
          <div class="tm-item">
            <span class="mono tm-label">${data.metric1Label}</span>
            <span class="tm-val">${data.metric1Val}</span>
          </div>
          <div class="tm-item">
            <span class="mono tm-label">${data.metric2Label}</span>
            <span class="tm-val">${data.metric2Val}</span>
          </div>
        `;
      }
      if (hsOpenBtn) {
        hsOpenBtn.dataset.serviceId = data.serviceId;
      }
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => activateHotspot(pin.dataset.hotspot));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateHotspot(pin.dataset.hotspot);
        }
      });
    });

    listBtns.forEach((btn) => {
      btn.addEventListener('click', () => activateHotspot(btn.dataset.hotspot));
    });

    if (hsOpenBtn) {
      hsOpenBtn.addEventListener('click', () => {
        const sid = hsOpenBtn.dataset.serviceId;
        if (sid) openDrawerFn(sid, hsOpenBtn);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. ПЛАВНОЕ ПОЯВЛЕНИЕ СЕКЦИЙ ПРИ СКРОЛЛЕ И КОПИРОВАНИЕ АДРЕСА
     ------------------------------------------------------------------------ */
  function initRevealAndUtilities() {
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );

      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const copyBtn = document.getElementById('copyAddressBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = 'г. Челябинск, ул. Артиллерийская, 43/1 (55.1725, 61.4259)';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          }
          const orig = copyBtn.textContent;
          copyBtn.textContent = 'Адрес скопирован ✓';
          window.setTimeout(() => {
            copyBtn.textContent = orig;
          }, 2200);
        } catch (_err) {
          copyBtn.textContent = 'Артиллерийская, 43/1';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     ЗАПУСК ВСЕХ СИСТЕМ
     ------------------------------------------------------------------------ */
  const { openDrawer } = initDrawer();
  initCatalog(openDrawer);
  initHotspots(openDrawer);
  initWheelCanvas();
  initRevealAndUtilities();
})();
