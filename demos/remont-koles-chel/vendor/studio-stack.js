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
    version: "1.1.0",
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
        lerp: options.lerp ?? 0.08,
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

    if (options.autoMotion !== false) {
      const bootMotion = () => StudioStack.initMotionPresets(options);
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootMotion, { once: true });
      } else {
        bootMotion();
      }
    }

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
   * Деликатная шторка раскрытия фотографий через clip-path: inset(...) при появлении в кадре.
   */
  StudioStack.revealPhotos = function revealPhotos(selector = "[data-reveal-photo], .reveal-photo", options = {}) {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return [];

    const prefersReduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      els.forEach((el) => {
        el.style.clipPath = "inset(0% 0% 0% 0%)";
        el.style.opacity = "1";
      });
      return els;
    }

    const getFromInset = (el) => {
      const dir = el.getAttribute("data-reveal-dir") || options.dir || "up";
      if (dir === "down") return "inset(0% 0% 16% 0%)";
      if (dir === "left") return "inset(0% 16% 0% 0%)";
      if (dir === "right") return "inset(0% 0% 0% 16%)";
      return "inset(16% 0% 0% 0%)";
    };

    const g = StudioStack.gsap;
    const ST = StudioStack.ScrollTrigger;
    const easeName = StudioStack.CustomEase ? "editorial" : "power3.out";

    if (g && ST) {
      els.forEach((el) => {
        if (el.dataset.studioPhotoBound) return;
        el.dataset.studioPhotoBound = "1";

        g.fromTo(
          el,
          { clipPath: getFromInset(el), opacity: 0.01 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: options.duration ?? 0.95,
            ease: easeName,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: el,
              start: options.start || "top 88%",
              once: true,
            },
          }
        );
      });
      return els;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.transition = `clip-path ${options.duration ?? 0.95}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease`;
          el.style.clipPath = "inset(0% 0% 0% 0%)";
          el.style.opacity = "1";
          io.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => {
      if (el.dataset.studioPhotoBound) return;
      el.dataset.studioPhotoBound = "1";
      el.style.clipPath = getFromInset(el);
      el.style.opacity = "0.01";
      io.observe(el);
    });

    return els;
  };

  /**
   * Лёгкий внутренний параллакс изображений внутри контейнеров (scrub: true, сдвиг ±25px).
   */
  StudioStack.parallaxImages = function parallaxImages(selector = "[data-parallax-img], .parallax-img", options = {}) {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return [];

    const prefersReduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const g = StudioStack.gsap;
    const ST = StudioStack.ScrollTrigger;
    if (prefersReduced || !g || !ST) return els;

    els.forEach((el) => {
      if (el.dataset.studioParallaxBound) return;
      el.dataset.studioParallaxBound = "1";

      const container = el.closest("[data-parallax-container]") || el.parentElement || el;
      if (container !== el && global.getComputedStyle(container).overflow === "visible") {
        container.style.overflow = "hidden";
      }

      const shift = Number(el.getAttribute("data-parallax-shift")) || options.shift || 25;
      const scale = Number(el.getAttribute("data-parallax-scale")) || options.scale || 1.08;

      g.fromTo(
        el,
        { y: -shift, scale },
        {
          y: shift,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return els;
  };

  /**
   * Каскадное появление текстовых блоков и карточек с кривой cubic-bezier(0.22, 1, 0.36, 1).
   */
  StudioStack.staggerReveals = function staggerReveals(selector = "[data-reveal], [data-reveal-stagger], .reveal-stagger", options = {}) {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return [];

    const prefersReduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return els;
    }

    const g = StudioStack.gsap;
    const ST = StudioStack.ScrollTrigger;
    const easeName = StudioStack.CustomEase ? "editorial" : "power3.out";
    const yOffset = options.y ?? 24;
    const duration = options.duration ?? 0.75;
    const stagger = options.stagger ?? 0.08;

    if (g && ST) {
      const unbound = els.filter((el) => !el.dataset.studioRevealBound);
      if (!unbound.length) return els;
      unbound.forEach((el) => {
        el.dataset.studioRevealBound = "1";
        g.set(el, { opacity: 0, y: yOffset });
      });

      ST.batch(unbound, {
        start: options.start || "top 88%",
        once: true,
        onEnter: (batch) => {
          g.to(batch, {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease: easeName,
            clearProps: "transform",
          });
        },
      });
      return els;
    }

    if (StudioStack.motion && typeof StudioStack.motion.animate === "function") {
      const io = new IntersectionObserver(
        (entries) => {
          const visibleBatch = entries
            .filter((e) => e.isIntersecting)
            .map((e) => e.target);
          if (!visibleBatch.length) return;
          visibleBatch.forEach((el, idx) => {
            io.unobserve(el);
            StudioStack.motion.animate(
              el,
              { opacity: [0, 1], transform: [`translateY(${yOffset}px)`, "translateY(0px)"] },
              { duration, delay: idx * stagger, easing: [0.22, 1, 0.36, 1] }
            );
          });
        },
        { threshold: 0.1 }
      );
      els.forEach((el) => {
        if (el.dataset.studioRevealBound) return;
        el.dataset.studioRevealBound = "1";
        el.style.opacity = "0";
        io.observe(el);
      });
      return els;
    }

    const io = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.transition = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s`;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          idx += 1;
          io.unobserve(el);
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => {
      if (el.dataset.studioRevealBound) return;
      el.dataset.studioRevealBound = "1";
      el.style.opacity = "0";
      el.style.transform = `translateY(${yOffset}px)`;
      io.observe(el);
    });

    return els;
  };

  /**
   * Единый запуск базовых редакционных моушн-эффектов на странице.
   */
  StudioStack.initMotionPresets = function initMotionPresets(options = {}) {
    StudioStack.revealPhotos(options.photoSelector, options.photoOptions);
    StudioStack.parallaxImages(options.parallaxSelector, options.parallaxOptions);
    StudioStack.staggerReveals(options.revealSelector, options.revealOptions);
    if (StudioStack.ScrollTrigger) {
      StudioStack.ScrollTrigger.refresh();
    }
    return StudioStack;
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
