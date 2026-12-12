// [data-rv] items fade in when scrolled into view (off with reduced motion).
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
