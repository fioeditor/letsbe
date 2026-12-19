// Theme gallery filtered by color: COLOR_GALLERY = { color: [image ids in order, 'video'] }. Photos
// missing from every list stay at the end of all colors, so a new photo in the admin still shows.
// GALLERY_VIDEO adds a muted loop slide; START_COLOR is the color selected when the page opens.
// Adds arrows (desktop) and a video button: jumps to the video, then pauses and resumes it.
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
        slide.innerHTML = html('<div class="js-product-slide-link d-block position-relative" style="padding-bottom:' + GALLERY_VIDEO.ratio + '%"><video class="lb-loop" data-lb-own muted loop playsinline preload="metadata"></video></div>');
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
                goTo(slide);
            }, false);
        }
        return { slide: slide, thumb: thumb, media: v };
    }
    function goTo(slide) {
        if (box.swiper) { box.swiper.slideTo(slides.indexOf.call(wrap.children, slide)); }
    }
    /* The theme lazy-loads by position and leaves off-screen slides blank for seconds. */
    function load(node, sizes, first) {
        var img = node && node.querySelector('img[data-srcset]');
        if (!img || !img.classList.contains('lazyload')) { return; }
        img.classList.remove('lazyload');
        if (!first) { img.setAttribute('fetchpriority', 'low'); }
        img.sizes = sizes;
        img.srcset = img.getAttribute('data-srcset');
    }
    function button(cls, label, markup, fn) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = cls;
        if (label) { b.setAttribute('aria-label', label); }
        b.innerHTML = markup;
        on(b, 'click', fn, false);
        box.appendChild(b);
        added.push(b);
        return b;
    }
    var prev = button('lb-arrow lb-arrow-prev', 'Foto anterior', '<svg class="lb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>', function () { box.swiper.slidePrev(); });
    var next = button('lb-arrow lb-arrow-next', 'Próxima foto', '<svg class="lb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>', function () { box.swiper.slideNext(); });
    var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.1a.8.8 0 0 0-1.2.7z"/></svg>';
    var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
    var media = video.media;
    var watch = button('lb-watch', '', '', function () {
        if (!onVideo()) { goTo(video.slide); return; }
        if (media.paused) { media.play().catch(function (err) { console.error(LOG + ' video did not play:', err); }); } else { media.pause(); }
    });
    function onVideo() { return !!box.swiper && wrap.children[box.swiper.activeIndex] === video.slide; }
    function sync() {
        if (!box.swiper) { return; }
        var i = box.swiper.activeIndex;
        prev.disabled = i === 0;
        next.disabled = i >= wrap.children.length - 1;
        watch.hidden = video.slide.parentNode !== wrap;
        watch.innerHTML = !onVideo() ? PLAY + 'Ver vídeo' : media.paused ? PLAY + 'Assistir' : PAUSE + 'Pausar';
        var thumb = thumbs.length && thumbWrap.children[i];
        if (thumb) {
            mark(thumb.querySelector('.product-thumb'));
            if (thumbBox.swiper) { thumbBox.swiper.update(); thumbBox.swiper.slideTo(Math.max(0, i - 1)); }
        }
    }
    on(media, 'play', sync, false);
    on(media, 'pause', sync, false);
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
        /* Without a position the theme does not jump to another photo when a size is picked. */
        picks.forEach(function (p, i) {
            p.slide.removeAttribute('data-image-position');
            load(p.slide, '(min-width: 768px) 50vw, 100vw', i === 0);
            load(p.thumb, '100px', false);
            if (p.thumb && p.slide !== video.slide) { p.thumb.setAttribute('data-lb-image', p.slide.getAttribute('data-image')); }
        });
        refresh();
        sync();
    }
    function swatch(color) { return sp.querySelector('.js-insta-variant[data-variation-id="0"][data-option="' + color + '"]'); }
    function open() {
        var el = swatch(START_COLOR);
        if (el && !el.classList.contains('selected') && !/[?&]variant=/.test(location.search)) { el.click(); }
    }

    if (box.swiper) {
        /* With fractional slide widths Swiper never reports the last slide as active. */
        var rounded = box.swiper.params.roundLengths;
        box.swiper.params.roundLengths = true;
        box.swiper.on('slideChange', sync);
    }
    cleanups.push(function () {
        if (box.swiper) { box.swiper.params.roundLengths = rounded; box.swiper.off('slideChange', sync); }
        thumbs.forEach(function (t) { t.removeAttribute('data-lb-image'); });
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
