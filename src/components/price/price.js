// Copies the theme's live price into .js-lb-price.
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
