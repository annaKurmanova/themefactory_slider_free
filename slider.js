/* ============================================================
   HERO SLIDER — модуль
   Версия: 1.0
   Зависимости: window.HERO_SLIDER_CONFIG (slider.config.js)
   API: window.BPSlider.next() / prev() / goTo(i) / getIndex()
   ============================================================ */

(function () {
    'use strict';

    // Конфиг с fallback-значениями, если slider.config.js не подключён
    var cfg = Object.assign({
        autoplay: true,
        interval: 6000,
        pauseOnHover: true,
        pauseOnFocus: true,
        loop: true,
        swipe: true,
        keyboard: true,
        startIndex: 0
    }, window.HERO_SLIDER_CONFIG || {});

    var sliderRoot = document.getElementById('heroSlider');
    if (!sliderRoot) return;

    var slides = Array.prototype.slice.call(
        sliderRoot.querySelectorAll('.hero-slide')
    );
    if (slides.length < 2) return;

    var dotsWrap = sliderRoot.querySelector('.hero-slider__dots');
    var prevBtn = sliderRoot.querySelector('.hero-slider__arrow--prev');
    var nextBtn = sliderRoot.querySelector('.hero-slider__arrow--next');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var index = Math.min(Math.max(cfg.startIndex, 0), slides.length - 1);
    var timer = null;
    var isPaused = false;

    /* ===== Точки ===== */
    var dots = slides.map(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-slider__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
        dot.addEventListener('click', function () { goTo(i, true); });
        if (dotsWrap) dotsWrap.appendChild(dot);
        return dot;
    });

    /* ===== Рендер ===== */
    function render() {
        slides.forEach(function (s, i) {
            var active = i === index;
            s.classList.toggle('is-active', active);
            s.setAttribute('aria-hidden', String(!active));
        });
        dots.forEach(function (d, i) {
            var active = i === index;
            d.classList.toggle('is-active', active);
            d.setAttribute('aria-selected', String(active));
        });

        sliderRoot.dispatchEvent(new CustomEvent('slider:change', {
            detail: { index: index, total: slides.length }
        }));
    }

    /* ===== Переход ===== */
    function goTo(i, userInitiated) {
        if (i === index) return;
        if (i < 0) i = cfg.loop ? slides.length - 1 : 0;
        if (i >= slides.length) i = cfg.loop ? 0 : slides.length - 1;
        index = i;
        render();
        if (userInitiated) restartAutoplay();
    }

    function next(userInitiated) { goTo(index + 1, userInitiated); }
    function prev(userInitiated) { goTo(index - 1, userInitiated); }

    /* ===== Автопрокрутка ===== */
    function startAutoplay() {
        if (!cfg.autoplay || reduceMotion) return;
        stopAutoplay();
        timer = setInterval(function () {
            if (!isPaused) next();
        }, cfg.interval);
    }
    function stopAutoplay() {
        if (timer) { clearInterval(timer); timer = null; }
    }
    function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    /* ===== Кнопки ===== */
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(true); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(true); });

    /* ===== Пауза при hover ===== */
    if (cfg.pauseOnHover) {
        sliderRoot.addEventListener('mouseenter', function () { isPaused = true; });
        sliderRoot.addEventListener('mouseleave', function () { isPaused = false; });
    }

    /* ===== Пауза при фокусе ===== */
    if (cfg.pauseOnFocus) {
        sliderRoot.addEventListener('focusin', function () { isPaused = true; });
        sliderRoot.addEventListener('focusout', function () { isPaused = false; });
    }

    /* ===== Клавиатура ===== */
    if (cfg.keyboard) {
        sliderRoot.setAttribute('tabindex', '0');
        sliderRoot.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); prev(true); }
            if (e.key === 'ArrowRight') { e.preventDefault(); next(true); }
        });
    }

    /* ===== Свайп ===== */
    if (cfg.swipe) {
        var startX = 0, startY = 0, moved = false;
        var THRESHOLD = 40;

        sliderRoot.addEventListener('touchstart', function (e) {
            var t = e.touches[0];
            startX = t.clientX;
            startY = t.clientY;
            moved = false;
        }, { passive: true });

        sliderRoot.addEventListener('touchmove', function (e) {
            var t = e.touches[0];
            var dx = t.clientX - startX;
            var dy = t.clientY - startY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) moved = true;
        }, { passive: true });

        sliderRoot.addEventListener('touchend', function (e) {
            if (!moved) return;
            var t = e.changedTouches[0];
            var dx = t.clientX - startX;
            if (Math.abs(dx) < THRESHOLD) return;
            if (dx < 0) next(true);
            else prev(true);
        }, { passive: true });
    }

    /* ===== Пауза при скрытой вкладке ===== */
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) stopAutoplay();
        else startAutoplay();
    });

    /* ===== Инициализация ===== */
    render();
    startAutoplay();

    /* ===== Публичный API ===== */
    window.BPSlider = {
        next: function () { next(true); },
        prev: function () { prev(true); },
        goTo: function (i) { goTo(i, true); },
        getIndex: function () { return index; },
        pause: function () { isPaused = true; stopAutoplay(); },
        resume: function () { isPaused = false; startAutoplay(); },
        getTotal: function () { return slides.length; },
        destroy: function () {
            stopAutoplay();
            if (dotsWrap) dotsWrap.innerHTML = '';
            sliderRoot.removeAttribute('tabindex');
        }
    };

})();