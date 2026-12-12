// .lb-scroller carousel: one item at a time on mobile with dots; optional autoplay every AUTOPLAY_MS.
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
