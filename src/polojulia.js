/* Let's Be · Polo Julia product page.
   Loaded by the store's "Códigos externos > Para a loja" field (see loader.html).
   Runs only on the Polo Julia page. It keeps the theme's real purchase flow
   (gallery, color and size, price, Pix and installments, quantity, add to cart,
   shipping calculator, app slots) and only reorders and restyles it, then adds
   the page sections around it. Without this script the theme page shows as it is. */
(function () {
    'use strict';

    var PRODUCT_ID = 366637001;
    var SIZE_VARIATION = '1';
    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML_BUY = __HTML_BUY__;
    var HTML_MAIN = __HTML_MAIN__;
    var HTML_END = __HTML_END__;
    var FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap';
    var CLASSES = ['lb-on', 'lb-pj', 'lb-nopick', 'lb-need-pick'];

    /* Order of the purchase column. Theme children not listed (app slots, hidden inputs)
       keep the order of the item before them, so app injections stay where the theme put them. */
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

    var root = document.documentElement;
    var added = [];
    var ordered = [];
    var observers = [];
    var listeners = [];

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
        } catch (e) { /* LS not ready */ }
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

    /* The theme always preselects the first size. Here no size looks chosen until the
       visitor picks one, and a purchase without a size is stopped and nudged. */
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
        /* Smooth scrollIntoView does not move this page (tested in the store); window.scrollTo does. */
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
        on(document, 'submit', guard, true);
        on(document, 'click', picked, false);
    }

    function freeShipping() {
        var el = document.querySelector('.js-ship-free-min[data-pricemin]');
        var cents = el ? parseInt(el.getAttribute('data-pricemin'), 10) : 0;
        each(document.querySelectorAll('.lb-buy-node .js-lb-freemin, .lb-main .js-lb-freemin'), function (s) {
            if (cents > 0) { s.textContent = brl(cents); }
        });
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
        var els = document.querySelectorAll('.lb-main [data-rv], .lb-end [data-rv]');
        if (reducedMotion() || !('IntersectionObserver' in window)) { return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('lb-in'); io.unobserve(en.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        each(els, function (el) { el.classList.add('lb-rv'); io.observe(el); });
        observers.push(io);
    }

    function unmount() {
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
        observers.forEach(function (o) { o.disconnect(); });
        added.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
        ordered.forEach(function (el) { el.style.order = ''; el.classList.remove('lb-item'); });
        each(document.querySelectorAll('.lb-ship'), function (el) { el.classList.remove('lb-ship'); });
        CLASSES.forEach(function (c) { root.classList.remove(c); });
        listeners = []; observers = []; added = []; ordered = [];
        delete window.lbPoloJulia;
    }

    function mount() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var form = info && info.querySelector('#product_form');
        if (!info || !form) { throw new Error('product column not found'); }

        var style = document.createElement('style');
        style.id = 'lb-pj-css';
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
        setupPick();

        insert(sp.parentNode, sp.nextSibling, HTML_MAIN);
        var related = document.getElementById('related-products');
        var main = document.querySelector('.lb-main');
        var after = related && related.parentNode === sp.parentNode ? related : main;
        insert(after.parentNode, after.nextSibling, HTML_END);

        each(document.querySelectorAll('[data-lb-pick]'), function (b) { on(b, 'click', scrollToPicker, false); });
        freeShipping();
        syncPrice();
        root.classList.add('lb-on', 'lb-pj');
        revealOnScroll();
        window.lbPoloJulia = { unmount: unmount };
    }

    function start() {
        if (document.getElementById('lb-pj-css')) { reveal(); return; }
        if (productId() !== PRODUCT_ID) { reveal(); return; }
        try {
            mount();
        } catch (err) {
            console.error('[Let\'s Be · Polo Julia] layout disabled, showing the original page:', err);
            try { unmount(); } catch (e) { /* nothing left to undo */ }
        }
        reveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
