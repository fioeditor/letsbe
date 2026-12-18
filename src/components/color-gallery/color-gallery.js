// Theme gallery filtered by color: COLOR_GALLERY = { color: [image ids in order, 'video'] }. Photos
// missing from every list stay at the end of all colors, so a new photo in the admin still shows.
// GALLERY_VIDEO adds a muted loop slide; START_COLOR is the color selected when the page opens.
function setupColorGallery() {
    var sp = document.getElementById('single-product');
    var box = sp.querySelector('.js-swiper-product');
    var wrap = box && box.querySelector('.swiper-wrapper');
    var thumbBox = sp.querySelector('.js-swiper-product-thumbs');
    var thumbWrap = thumbBox && thumbBox.querySelector('.swiper-wrapper');
    if (!wrap) { throw new Error('product gallery not found'); }
    var slides = Array.prototype.slice.call(wrap.children);
    var thumbs = thumbWrap ? Array.prototype.slice.call(thumbWrap.children) : [];
    if (thumbs.length !== slides.length) { thumbs = []; }
    var listed = [];
    Object.keys(COLOR_GALLERY).forEach(function (c) { listed = listed.concat(COLOR_GALLERY[c]); });
    var video = videoSlide();

    function videoSlide() {
        var slide = document.createElement('div');
        slide.className = 'swiper-slide product-slide slider-slide lb-slide-video';
        slide.innerHTML = html('<div class="js-product-slide-link d-block position-relative" style="padding-bottom:' + GALLERY_VIDEO.ratio + '%"><video class="lb-loop" muted loop playsinline preload="metadata"></video></div>');
        var v = slide.querySelector('video');
        v.muted = true;
        v.src = html(GALLERY_VIDEO.src);
        v.poster = html(GALLERY_VIDEO.poster);
        v.setAttribute('aria-label', GALLERY_VIDEO.label);
        var thumb = null;
        if (thumbs.length) {
            thumb = document.createElement('div');
            thumb.className = 'swiper-slide w-auto';
            thumb.innerHTML = html('<a href="#" class="product-thumb d-block position-relative mr-3 mr-md-0 mb-md-3 lb-thumb-video" style="padding-bottom:' + GALLERY_VIDEO.ratio + '%"><img class="img-absolute img-absolute-centered" src="' + GALLERY_VIDEO.poster + '" alt=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.1a.8.8 0 0 0-1.2.7z"/></svg></a>');
            var link = thumb.querySelector('a');
            link.setAttribute('aria-label', GALLERY_VIDEO.label);
            on(link, 'click', function (e) {
                e.preventDefault();
                mark(link);
                if (box.swiper) { box.swiper.slideTo(slides.indexOf.call(wrap.children, slide)); }
            }, false);
        }
        return { slide: slide, thumb: thumb };
    }
    function mark(link) {
        each(thumbWrap.querySelectorAll('.product-thumb'), function (a) { a.classList.toggle('selected', a === link); });
    }
    function fill(parent, nodes, attr) {
        while (parent.firstChild) { parent.removeChild(parent.firstChild); }
        nodes.forEach(function (n, i) {
            parent.appendChild(n);
            (attr === 'data-thumb-loop' ? n.querySelector('a') : n).setAttribute(attr, i);
        });
    }
    function refresh() {
        if (thumbBox && thumbBox.swiper) { thumbBox.swiper.update(); thumbBox.swiper.slideTo(0, 0); }
        if (box.swiper) { box.swiper.update(); box.swiper.slideTo(0, 0); }
    }
    function show(color) {
        var ids = COLOR_GALLERY[color];
        if (!ids) { return; }
        var picks = [];
        ids.forEach(function (id) {
            if (id === 'video') { picks.push(video); return; }
            slides.forEach(function (s, i) {
                if (s.getAttribute('data-image') === id) { picks.push({ slide: s, thumb: thumbs[i] }); }
            });
        });
        slides.forEach(function (s, i) {
            if (listed.indexOf(s.getAttribute('data-image')) < 0) { picks.push({ slide: s, thumb: thumbs[i] }); }
        });
        fill(wrap, picks.map(function (p) { return p.slide; }), 'data-image-position');
        if (thumbs.length) {
            fill(thumbWrap, picks.map(function (p) { return p.thumb; }), 'data-thumb-loop');
            mark(thumbWrap.querySelector('.product-thumb'));
        }
        refresh();
    }
    function swatch(color) { return sp.querySelector('.js-insta-variant[data-variation-id="0"][data-option="' + color + '"]'); }
    function open() {
        var el = swatch(START_COLOR);
        if (el && !el.classList.contains('selected') && !/[?&]variant=/.test(location.search)) { el.click(); }
    }

    cleanups.push(function () {
        fill(wrap, slides, 'data-image-position');
        if (thumbs.length) { fill(thumbWrap, thumbs, 'data-thumb-loop'); }
        refresh();
    });
    on(document, 'click', function (e) {
        var el = e.target.closest && e.target.closest('#single-product .js-insta-variant[data-variation-id="0"]');
        if (el) { show(el.getAttribute('data-option')); }
    }, false);
    var current = sp.querySelector('.js-insta-variant[data-variation-id="0"].selected');
    if (current) { show(current.getAttribute('data-option')); }
    /* The theme binds its swatches inside LS.ready, which may still be pending here. */
    open();
    if (window.LS && LS.ready && LS.ready.then) { LS.ready.then(open); }
}
