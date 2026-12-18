// Chosen color and size next to the name in the theme's fixed bar, and a real low-stock notice
// (.lb-stock, up to 3 pieces, read from data-variants) once a size is picked.
function setupChoice() {
    var sp = document.getElementById('single-product');
    var variants = JSON.parse(sp.getAttribute('data-variants') || '[]');
    var name = sp.querySelector('.js-fixed-product-form .product-name-fixed');
    var notice = sp.querySelector('.lb-stock');
    var tag = null;
    if (name) {
        tag = document.createElement('span');
        tag.className = 'lb-bar-choice';
        name.appendChild(tag);
        added.push(tag);
    }
    function option(id) {
        var el = sp.querySelector('.js-insta-variant.selected[data-variation-id="' + id + '"]');
        return el ? el.getAttribute('data-option') : '';
    }
    function update() {
        var color = option('0');
        var size = root.classList.contains('lb-nopick') ? '' : option(SIZE_VARIATION);
        if (tag) { tag.textContent = color + (size ? ', ' + size : ''); }
        if (!notice) { return; }
        var v = size && variants.filter(function (x) { return x.option0 === color && x['option' + SIZE_VARIATION] === size; })[0];
        var left = v && typeof v.stock === 'number' ? v.stock : 0;
        notice.textContent = left === 1 ? 'Última peça em ' + color + ', ' + size + '.' : 'Últimas ' + left + ' peças em ' + color + ', ' + size + '.';
        notice.hidden = !(left > 0 && left <= 3);
    }
    var timer = null;
    on(document, 'click', function (e) {
        if (!e.target.closest || !e.target.closest('#single-product .js-insta-variant')) { return; }
        clearTimeout(timer);
        timer = setTimeout(update, 0);
    }, false);
    cleanups.push(function () { clearTimeout(timer); });
    update();
}
