// Size picker over the theme's variants (SIZE_VARIATION): nothing preselected, buying is blocked
// until a size is chosen (lb-nopick), and the theme's fixed bar button buys or asks for the size.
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
