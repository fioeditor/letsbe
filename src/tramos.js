(function () {
    'use strict';

    var PRODUCT_ID = 355104729;
    var SIZE_VARIATION = '1';
    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML_BUY = __HTML_BUY__;
    var HTML_MAIN = __HTML_MAIN__;
    var HTML_END = __HTML_END__;
    var FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap';
    var CLASSES = ['lb-on', 'lb-tr', 'lb-nopick', 'lb-need-pick', 'lb-bar'];
    var AUTOPLAY_MS = 3000;

    /* Unlisted theme children (app slots) keep the order of the item before them. */
    var ORDER = [
        ['.page-header-product', 10],
        ['#product-name', 20],
        ['.lb-promise', 25],
        ['.js-price-container', 30],
        ['.js-product-payments-container', 40],
        ['.lb-coupon', 45],
        ['.js-product-variants', 50],
        ['.lb-sizehelp', 55],
        ['.form-row', 60],
        ['.js-added-to-cart-product-message', 65],
        ['.lb-ship', 70],
        ['.lb-trust', 80]
    ];

    var ENTER = ['#product-name', '.lb-promise', '.js-price-container', '.js-product-payments-container', '.lb-coupon', '.js-product-variants', '.lb-sizehelp', '.form-row:not(.js-product-variants)', '.lb-trust'];

    var root = document.documentElement;
    var added = [];
    var ordered = [];
    var observers = [];
    var listeners = [];
    var cleanups = [];

    function reveal() { root.classList.remove('lb-loading'); }
    function each(list, fn) { Array.prototype.forEach.call(list, fn); }
    function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }
    function reducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    function on(target, type, fn, capture) {
        target.addEventListener(type, fn, capture);
        listeners.push([target, type, fn, capture]);
    }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    function insert(parent, before, markup) {
        var tpl = document.createElement('template');
        tpl.innerHTML = html(markup);
        var nodes = Array.prototype.slice.call(tpl.content.children);
        nodes.forEach(function (n) { parent.insertBefore(n, before); added.push(n); });
        return nodes;
    }

    function brl(cents) {
        var parts = (cents / 100).toFixed(2).split('.');
        var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'R$' + whole + (parts[1] === '00' ? '' : ',' + parts[1]);
    }

    function orderColumn(info) {
        var items = [];
        each(info.children, function (child) {
            if (child.id === 'product_form' || child.classList.contains('js-product-detail-bottom')) {
                each(child.children, function (c) { items.push(c); });
            } else {
                items.push(child);
            }
        });
        var current = 0;
        items.forEach(function (el) {
            for (var i = 0; i < ORDER.length; i++) {
                if (el.matches(ORDER[i][0])) { current = ORDER[i][1]; break; }
            }
            el.style.order = String(current);
            el.classList.add('lb-item');
            ordered.push(el);
        });
    }

    function enterColumn(info) {
        if (reducedMotion()) { return; }
        ENTER.forEach(function (sel, i) {
            var el = info.querySelector(sel);
            if (!el) { return; }
            el.style.setProperty('--lb-d', (120 + i * 60) + 'ms');
            el.classList.add('lb-enter');
        });
    }

    function sizeGroup() {
        return document.querySelector('#single-product .js-product-variants-group[data-variation-id="' + SIZE_VARIATION + '"]');
    }
    function nudge() {
        root.classList.remove('lb-need-pick');
        void root.offsetWidth;
        root.classList.add('lb-need-pick');
        scrollToPicker();
    }
    function scrollToPicker() {
        var target = sizeGroup() || document.querySelector('#single-product .js-product-variants');
        if (!target) { return; }
        var r = target.getBoundingClientRect();
        var top = r.top + window.pageYOffset - (window.innerHeight - r.height) / 2;
        window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
    function guard(e) {
        if (!root.classList.contains('lb-nopick')) { return; }
        var t = e.target;
        if (!t.closest || !t.closest('#single-product')) { return; }
        var buy = e.type === 'submit' ? t.matches('.js-product-form') : t.closest('.js-addtocart, .js-prod-submit-form');
        if (!buy) { return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        nudge();
    }
    /* The theme's fixed bar button only scrolls to the form; ask for the size or buy right away instead. */
    function barBuy(e) {
        var t = e.target;
        if (!t.closest || !t.closest('#single-product .js-fixed-product-form .js-scroll-to-form')) { return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        if (root.classList.contains('lb-nopick')) { nudge(); return; }
        var buy = document.querySelector('#single-product .form-row .js-addtocart');
        if (buy) { buy.click(); }
    }
    function picked(e) {
        var t = e.target;
        if (t.closest && t.closest('#single-product .js-insta-variant[data-variation-id="' + SIZE_VARIATION + '"]')) {
            root.classList.remove('lb-nopick', 'lb-need-pick');
        }
    }
    function setupPick() {
        var group = sizeGroup();
        if (!group) { throw new Error('size group not found'); }
        /* The group also holds a hidden <select> with its own label; use the visible one. */
        var current = group.querySelector('.js-insta-variation-label');
        var label = current && current.parentNode;
        if (label) {
            var hint = document.createElement('span');
            hint.className = 'lb-pick-label';
            hint.textContent = 'escolha';
            label.appendChild(hint);
            added.push(hint);
        }
        root.classList.add('lb-nopick');
        on(document, 'click', guard, true);
        on(document, 'click', barBuy, true);
        on(document, 'submit', guard, true);
        on(document, 'click', picked, false);
    }

    function freeShipping() {
        var el = document.querySelector('.js-ship-free-min[data-pricemin]');
        var cents = el ? parseInt(el.getAttribute('data-pricemin'), 10) : 0;
        each(document.querySelectorAll('.lb-buy-node .js-lb-freemin, .lb-main .js-lb-freemin'), function (s) {
            if (cents > 0) { s.textContent = brl(cents); }
        });
        /* This piece alone passes the minimum, so say it plainly instead of quoting the threshold. */
        var price = document.getElementById('price_display');
        var digits = price ? price.textContent.replace(/\D/g, '') : '';
        if (cents > 0 && digits && parseInt(digits, 10) >= cents) {
            each(document.querySelectorAll('.js-lb-freewhy'), function (s) { s.textContent = s.getAttribute('data-lb-alone'); });
        }
        if (!(cents > 0)) {
            each(document.querySelectorAll('.lb-buy-node.js-lb-free, .lb-buy-node .js-lb-free, .lb-main .js-lb-free'), function (s) {
                s.remove();
            });
        }
    }

    function syncPrice() {
        var src = document.getElementById('price_display');
        function copy() {
            var text = src ? src.textContent.trim() : '';
            each(document.querySelectorAll('.js-lb-price'), function (el) {
                if (el.textContent !== text) { el.textContent = text; }
            });
        }
        copy();
        if (src && window.MutationObserver) {
            var mo = new MutationObserver(copy);
            mo.observe(src, { childList: true, characterData: true, subtree: true });
            observers.push(mo);
        }
    }

    function revealOnScroll() {
        var els = document.querySelectorAll('.lb-main [data-rv], .lb-end [data-rv], .lb-related [data-rv]');
        if (reducedMotion() || !('IntersectionObserver' in window)) { return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('lb-in'); io.unobserve(en.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        each(els, function (el) {
            var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute('data-rv'); });
            var i = sibs.indexOf(el);
            if (i > 0) { el.style.setProperty('--lb-d', Math.min(i, 5) * 90 + 'ms'); }
            el.classList.add('lb-rv');
            io.observe(el);
        });
        observers.push(io);
    }

    function stickyBar() {
        var row = document.querySelector('#single-product .form-row:not(.js-product-variants)');
        if (!row || !('IntersectionObserver' in window)) { return; }
        var io = new IntersectionObserver(function (entries) {
            root.classList.toggle('lb-bar', !entries[0].isIntersecting);
        });
        io.observe(row);
        observers.push(io);
    }

    function galleryCount() {
        var box = document.querySelector('#single-product .js-swiper-product');
        var sw = box && box.swiper;
        var total = box ? box.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length : 0;
        if (!sw || total < 2) { return; }
        var badge = document.createElement('span');
        badge.className = 'lb-count';
        badge.setAttribute('aria-hidden', 'true');
        box.appendChild(badge);
        added.push(badge);
        function update() {
            var i = typeof sw.realIndex === 'number' ? sw.realIndex : sw.activeIndex;
            badge.textContent = (i + 1) + ' / ' + total;
        }
        update();
        sw.on('slideChange', update);
        cleanups.push(function () { sw.off('slideChange', update); });
    }

    function carousel(list, label, autoplay) {
        var items = list.children;
        var n = items.length;
        if (n < 2) { return; }
        var mobile = window.matchMedia('(max-width: 767px)');
        var dots = document.createElement('div');
        dots.className = 'lb-dots';
        for (var k = 0; k < n; k++) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lb-dot';
            b.setAttribute('aria-label', label + ' ' + (k + 1));
            b.appendChild(document.createElement('span'));
            dots.appendChild(b);
        }
        list.parentNode.insertBefore(dots, list.nextSibling);
        added.push(dots);

        var index = 0, timer = null, resume = null, visible = false, held = false;
        function step() { return items[1].offsetLeft - items[0].offsetLeft; }
        function mark(i) {
            index = i;
            each(dots.children, function (d, j) {
                d.classList.remove('is-on');
                if (j === i) { void d.offsetWidth; d.classList.add('is-on'); }
            });
        }
        function go(i) {
            i = (i + n) % n;
            list.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: reducedMotion() ? 'auto' : 'smooth' });
            mark(i);
        }
        function running() { return autoplay && mobile.matches && visible && !held && !document.hidden && !reducedMotion(); }
        function schedule() {
            clearTimeout(timer);
            dots.classList.toggle('is-playing', running());
            if (running()) { timer = setTimeout(function () { go(index + 1); schedule(); }, AUTOPLAY_MS); }
        }
        function hold() {
            held = true;
            schedule();
            clearTimeout(resume);
            resume = setTimeout(function () { held = false; mark(index); schedule(); }, AUTOPLAY_MS * 2);
        }
        var settle = null;
        on(list, 'scroll', function () {
            clearTimeout(settle);
            settle = setTimeout(function () {
                var i = Math.round(list.scrollLeft / step());
                if (i !== index) { mark(Math.max(0, Math.min(n - 1, i))); }
            }, 120);
        }, false);
        on(list, 'pointerdown', hold, false);
        on(list, 'touchstart', hold, false);
        each(dots.children, function (d, j) { on(d, 'click', function () { hold(); go(j); }, false); });
        on(document, 'visibilitychange', schedule, false);
        if (mobile.addEventListener) { on(mobile, 'change', schedule, false); }
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; schedule(); }, { threshold: 0.5 });
            io.observe(list);
            observers.push(io);
        }
        cleanups.push(function () { clearTimeout(timer); clearTimeout(resume); clearTimeout(settle); });
        mark(0);
    }

    function setupRelated() {
        var sec = document.getElementById('related-products');
        if (!sec) { return; }
        sec.classList.add('lb-related');
        var title = sec.querySelector('.products-section-title');
        if (title) {
            var original = title.textContent;
            title.textContent = 'Você também pode gostar';
            cleanups.push(function () { title.textContent = original; });
        }
        var parts = sec.querySelectorAll('.products-section-title-container, .products-section-container');
        each(parts, function (el) { el.setAttribute('data-rv', ''); });
        var slider = sec.querySelector('.js-swiper-related');
        var sw = slider && slider.swiper;
        if (sw) {
            /* Two whole cards on mobile instead of the theme's 2.25; breakpoints read originalParams on resize. */
            var spv = sw.params.slidesPerView;
            var ospv = sw.originalParams && sw.originalParams.slidesPerView;
            if (spv === 2.25) { sw.params.slidesPerView = 2; }
            if (ospv === 2.25) { sw.originalParams.slidesPerView = 2; }
            sw.update();
            if (window.ResizeObserver) {
                var lastWidth = slider.clientWidth;
                var ro = new ResizeObserver(function () {
                    if (slider.clientWidth !== lastWidth) { lastWidth = slider.clientWidth; sw.update(); }
                });
                ro.observe(slider);
                observers.push(ro);
            }
            cleanups.push(function () {
                sw.params.slidesPerView = spv;
                if (sw.originalParams) { sw.originalParams.slidesPerView = ospv; }
            });
        }
        cleanups.push(function () {
            sec.classList.remove('lb-related');
            if (sw) { sw.update(); }
            each(parts, function (el) {
                el.removeAttribute('data-rv');
                el.classList.remove('lb-rv', 'lb-in');
                el.style.removeProperty('--lb-d');
            });
        });
    }

    /* Muted close-up loop: plays only while on screen, never with reduced motion. */
    function loopVideos() {
        each(document.querySelectorAll('.lb-main .lb-loop'), function (v) {
            v.removeAttribute('autoplay');
            v.pause();
            if (reducedMotion()) { v.controls = true; return; }
            if (!('IntersectionObserver' in window)) { return; }
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    var p = v.play();
                    if (p && p.catch) { p.catch(function (err) { console.warn("[Let's Be · T Ramos] loop did not play:", err); }); }
                } else {
                    v.pause();
                }
            }, { threshold: 0.4 });
            io.observe(v);
            observers.push(io);
        });
    }

    function setupVideo() {
        each(document.querySelectorAll('.lb-main .lb-player'), function (box) {
            var video = box.querySelector('video');
            var play = box.querySelector('.lb-play');
            if (!video || !play) { return; }
            on(play, 'click', function () {
                box.classList.add('lb-playing');
                video.controls = true;
                video.focus();
                var p = video.play();
                if (p && p.catch) {
                    p.catch(function (err) {
                        console.error("[Let's Be · T Ramos] video did not play:", err);
                        box.classList.remove('lb-playing');
                    });
                }
            }, false);
            on(video, 'ended', function () {
                box.classList.remove('lb-playing');
                video.controls = false;
                video.load();
            }, false);
        });
    }

    function unmount() {
        cleanups.forEach(function (fn) { fn(); });
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
        observers.forEach(function (o) { o.disconnect(); });
        added.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
        ordered.forEach(function (el) {
            el.style.order = '';
            el.style.removeProperty('--lb-d');
            el.classList.remove('lb-item', 'lb-enter');
        });
        each(document.querySelectorAll('.lb-ship'), function (el) { el.classList.remove('lb-ship'); });
        CLASSES.forEach(function (c) { root.classList.remove(c); });
        listeners = []; observers = []; added = []; ordered = []; cleanups = [];
        delete window.lbTRamos;
    }

    function mount() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var form = info && info.querySelector('#product_form');
        if (!info || !form) { throw new Error('product column not found'); }

        var style = document.createElement('style');
        style.id = 'lb-tr-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        added.push(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = FONTS;
        document.head.appendChild(font);
        added.push(font);

        var ship = document.getElementById('product-shipping-container');
        if (ship && ship.parentNode.parentNode && ship.parentNode.parentNode.classList.contains('js-product-detail-bottom')) {
            ship.parentNode.classList.add('lb-ship');
        }
        insert(info, null, HTML_BUY).forEach(function (n) { n.classList.add('lb-buy-node'); });
        orderColumn(info);
        enterColumn(info);
        setupPick();

        insert(sp.parentNode, sp.nextSibling, HTML_MAIN);
        var related = document.getElementById('related-products');
        var main = document.querySelector('.lb-main');
        var after = related && related.parentNode === sp.parentNode ? related : main;
        insert(after.parentNode, after.nextSibling, HTML_END);

        each(document.querySelectorAll('[data-lb-pick]'), function (b) { on(b, 'click', scrollToPicker, false); });
        setupVideo();
        stickyBar();
        galleryCount();
        var steps = document.querySelector('.lb-main .lb-steps');
        if (steps) { carousel(steps, 'Ir para a etapa', true); }
        var close = document.querySelector('.lb-main .lb-close');
        if (close) { carousel(close, 'Ir para a foto', false); }
        loopVideos();
        freeShipping();
        syncPrice();
        setupRelated();
        root.classList.add('lb-on', 'lb-tr');
        revealOnScroll();
        window.lbTRamos = { unmount: unmount };
    }

    function start() {
        if (document.getElementById('lb-tr-css')) { reveal(); return; }
        if (productId() !== PRODUCT_ID) { reveal(); return; }
        try {
            mount();
        } catch (err) {
            console.error('[Let\'s Be · T Ramos] layout disabled, showing the original page:', err);
            try { unmount(); } catch (e) {}
        }
        reveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
