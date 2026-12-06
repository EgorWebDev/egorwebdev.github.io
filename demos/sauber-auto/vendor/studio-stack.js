/**
 * StudioStack v1.0 — Единое ядро связок моушн-движков проекта `place`
 *
 * Связывает в один цикл кадров (без двойных requestAnimationFrame и фризов):
 *   1. Lenis (плавный инерционный скролл)
 *   2. GSAP + ScrollTrigger + Flip + SplitText + CustomEase (скролл-драматургия и раскладка)
 *   3. Three.js (3D WebGL-сцены с авто-паузой вне экрана через IntersectionObserver)
 *   4. Motion (пружинная физика карточек, кнопок и выезжающей шторки Product Story Drawer)
 *   5. Anime.js v5 (чертежи SVG, прорисовка контуров и техническая телеметрия)
 */
(function (global) {
  "use strict";

  const StudioStack = {
    version: "1.0.0",
    lenis: null,
    gsap: null,
    ScrollTrigger: null,
    Flip: null,
    SplitText: null,
    CustomEase: null,
    motion: null,
    anime: null,
    pointer: { x: 0, y: 0, nx: 0, ny: 0, smoothX: 0, smoothY: 0 },
    springs: {
      editorial: { type: "spring", stiffness: 220, damping: 28, mass: 1 },
      snappy: { type: "spring", stiffness: 380, damping: 30, mass: 0.8 },
      drawer: { type: "spring", stiffness: 290, damping: 32, mass: 1 },
    },
    _threeScenes: new Set(),
    _initialized: false,
  };

  /**
   * Инициализация главной связки страницы:
   * синхронизирует Lenis + GSAP ScrollTrigger + Anime.js (если подключён) в едином gsap.ticker.
   */
  StudioStack.init = function initStudioStack(options = {}) {
    if (StudioStack._initialized) return StudioStack;
    StudioStack._initialized = true;

    const g = global.gsap;
    const ST = global.ScrollTrigger;
    const Flip = global.Flip;
    const SplitText = global.SplitText;
    const CustomEase = global.CustomEase;
    const ScrollToPlugin = global.ScrollToPlugin;
    const Observer = global.Observer;
    const Draggable = global.Draggable;

    if (g) {
      StudioStack.gsap = g;
      const plugins = [ST, Flip, SplitText, CustomEase, ScrollToPlugin, Observer, Draggable].filter(Boolean);
      if (plugins.length) g.registerPlugin(...plugins);
      StudioStack.ScrollTrigger = ST || null;
      StudioStack.Flip = Flip || null;
      StudioStack.SplitText = SplitText || null;
      StudioStack.CustomEase = CustomEase || null;

      if (CustomEase) {
        CustomEase.create("editorial", "0.22, 1, 0.36, 1");
        CustomEase.create("poster", "0.16, 1, 0.3, 1");
      }
    }

    if (global.Motion) {
      StudioStack.motion = global.Motion;
    }

    if (global.anime) {
      StudioStack.anime = global.anime;
      // Переводим Anime.js v5 на единый такт с GSAP, если GSAP активен
      if (g && global.anime.engine) {
        global.anime.engine.useDefaultMainLoop = false;
      }
    }

    // Инициализация Lenis и жёсткая связка с GSAP ScrollTrigger
    const prefersReduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (global.Lenis && !prefersReduced && options.smoothScroll !== false) {
      const lenis = new global.Lenis({
        lerp: options.lerp ?? 0.09,
        wheelMultiplier: options.wheelMultiplier ?? 0.95,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: !g, // если есть GSAP — крутим строго через gsap.ticker!
        anchors: true,
        allowNestedScroll: true,
      });
      StudioStack.lenis = lenis;

      if (ST) {
        lenis.on("scroll", ST.update);
      }

      if (g) {
        g.ticker.add((time) => {
          const ms = time * 1000;
          lenis.raf(ms);
          if (StudioStack.anime && StudioStack.anime.engine) {
            StudioStack.anime.engine.update(ms);
          }
          StudioStack._updatePointer();
        });
        g.ticker.lagSmoothing(0);
      }
    } else if (g) {
      g.ticker.add((time) => {
        if (StudioStack.anime && StudioStack.anime.engine) {
          StudioStack.anime.engine.update(time * 1000);
        }
        StudioStack._updatePointer();
      });
    }

    // Глобальный трекинг курсора со сглаживанием (lerp 0.08) для параллакса, карточек и WebGL
    global.addEventListener(
      "pointermove",
      (e) => {
        StudioStack.pointer.x = e.clientX;
        StudioStack.pointer.y = e.clientY;
        StudioStack.pointer.nx = (e.clientX / Math.max(global.innerWidth, 1)) * 2 - 1;
        StudioStack.pointer.ny = -((e.clientY / Math.max(global.innerHeight, 1)) * 2 - 1);
      },
      { passive: true }
    );

    return StudioStack;
  };

  StudioStack._updatePointer = function _updatePointer() {
    const p = StudioStack.pointer;
    p.smoothX += (p.nx - p.smoothX) * 0.08;
    p.smoothY += (p.ny - p.smoothY) * 0.08;
  };

  /**
   * Блокировка/разблокировка фонового скролла при открытии боковой шторки Product Story Drawer
   */
  StudioStack.lockScroll = function lockScroll(drawerElement) {
    if (drawerElement) drawerElement.setAttribute("data-lenis-prevent", "");
    if (StudioStack.lenis) StudioStack.lenis.stop();
    document.documentElement.classList.add("drawer-open");
  };

  StudioStack.unlockScroll = function unlockScroll() {
    if (StudioStack.lenis) StudioStack.lenis.start();
    document.documentElement.classList.remove("drawer-open");
  };

  /**
   * Плавная фильтрация карточек витрины без рывков через GSAP Flip (если подключён)
   */
  StudioStack.filterCatalogWithFlip = function filterCatalogWithFlip(itemsSelector, predicateFn) {
    const items = Array.from(document.querySelectorAll(itemsSelector));
    if (!StudioStack.Flip || !StudioStack.gsap) {
      items.forEach((el) => {
        el.style.display = predicateFn(el) ? "" : "none";
      });
      if (StudioStack.ScrollTrigger) StudioStack.ScrollTrigger.refresh();
      return;
    }

    const state = StudioStack.Flip.getState(items);
    items.forEach((el) => {
      el.style.display = predicateFn(el) ? "" : "none";
    });

    StudioStack.Flip.from(state, {
      duration: 0.55,
      ease: StudioStack.CustomEase ? "editorial" : "power3.out",
      stagger: 0.03,
      scale: true,
      absolute: false,
      onEnter: (els) =>
        StudioStack.gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4 }),
      onLeave: (els) =>
        StudioStack.gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.25 }),
      onComplete: () => {
        if (StudioStack.ScrollTrigger) StudioStack.ScrollTrigger.refresh();
      },
    });
  };

  /**
   * Монтирует сцену Three.js с ограничением DPR <= 2, авто-ресайзом и авто-паузой вне вьюпорта,
   * чтобы 3D работало в 60 FPS и не нагружало видеокарту, когда пользователь скроллит другие секции.
   *
   * @param {HTMLElement} container - DOM-контейнер для <canvas>
   * @param {Object} THREE - импортированный модуль Three.js
   * @param {Function} setupFn - ({ scene, camera, renderer, container, pointer }) => (dt, elapsed) => void
   */
  StudioStack.mountThreeScene = function mountThreeScene(container, THREE, setupFn) {
    if (!container || !THREE) return null;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const onFrame = setupFn({
      scene,
      camera,
      renderer,
      container,
      pointer: StudioStack.pointer,
    });

    let visible = true;
    let disposed = false;
    const clock = new THREE.Clock();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "150px" }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    function renderStep() {
      if (disposed || !visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (typeof onFrame === "function") onFrame(dt, elapsed);
      renderer.render(scene, camera);
    }

    if (StudioStack.gsap) {
      StudioStack.gsap.ticker.add(renderStep);
    } else {
      (function loop() {
        if (disposed) return;
        renderStep();
        requestAnimationFrame(loop);
      })();
    }

    const handle = {
      scene,
      camera,
      renderer,
      dispose() {
        disposed = true;
        io.disconnect();
        ro.disconnect();
        if (StudioStack.gsap) StudioStack.gsap.ticker.remove(renderStep);
        renderer.dispose();
      },
    };
    StudioStack._threeScenes.add(handle);
    return handle;
  };

  global.StudioStack = StudioStack;
})(typeof window !== "undefined" ? window : globalThis);
