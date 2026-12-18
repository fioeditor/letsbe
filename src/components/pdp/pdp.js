// Product page lifecycle: mount puts the page together from the components, unmount restores the
// theme page (window[PAGE.global].unmount()), start runs only on PRODUCT_ID. Goes last in page.json.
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
    delete window[PAGE.global];
}

function mount() {
    var sp = document.getElementById('single-product');
    var info = sp && sp.querySelector('.product-info');
    var form = info && info.querySelector('#product_form');
    if (!info || !form) { throw new Error('product column not found'); }

    var style = document.createElement('style');
    style.id = 'lb-' + PAGE.key + '-css';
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
    if (PAGE.colorGallery) { setupColorGallery(); }
    galleryCount();
    if (PAGE.choice) { setupChoice(); }
    var steps = document.querySelector('.lb-main .lb-steps');
    if (steps) { carousel(steps, 'Ir para a etapa', true); }
    each(document.querySelectorAll('.lb-main .lb-close'), function (list) { carousel(list, 'Ir para a foto', false); });
    if (PAGE.loopVideos) { loopVideos(); }
    freeShipping();
    syncPrice();
    setupRelated();
    root.classList.add('lb-on', 'lb-' + PAGE.key);
    revealOnScroll();
    window[PAGE.global] = { unmount: unmount };
}

function start() {
    if (document.getElementById('lb-' + PAGE.key + '-css')) { reveal(); return; }
    if (productId() !== PRODUCT_ID) { reveal(); return; }
    try {
        mount();
    } catch (err) {
        console.error(LOG + ' layout disabled, showing the original page:', err);
        try { unmount(); } catch (e) {}
    }
    reveal();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
} else {
    start();
}
