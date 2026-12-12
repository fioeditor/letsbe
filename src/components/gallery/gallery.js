// "n / total" counter on the theme's product gallery (Swiper).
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
