// Theme's related products restyled: title, two whole cards on mobile, reveal.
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
