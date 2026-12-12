// Buy column reordered by inline order (ORDER from the page), with a staggered entrance (ENTER).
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
