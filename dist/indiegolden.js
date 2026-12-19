(function () {
    'use strict';

    // Shared state for unmount (added nodes, ordered items, observers, listeners, cleanups) and DOM helpers.
    // lb-loading is set by the loader to hide the product until the page is ready.
    var root = document.documentElement;
    var added = [];
    var ordered = [];
    var observers = [];
    var listeners = [];
    var cleanups = [];

    function reveal() { root.classList.remove('lb-loading'); }
    function each(list, fn) { Array.prototype.forEach.call(list, fn); }
    function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }
    function reducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    function on(target, type, fn, capture) {
        target.addEventListener(type, fn, capture);
        listeners.push([target, type, fn, capture]);
    }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    function insert(parent, before, markup) {
        var tpl = document.createElement('template');
        tpl.innerHTML = html(markup);
        var nodes = Array.prototype.slice.call(tpl.content.children);
        nodes.forEach(function (n) { parent.insertBefore(n, before); added.push(n); });
        return nodes;
    }

    // Price in cents to R$ text, without ,00 (as the store shows it).
    function brl(cents) {
        var parts = (cents / 100).toFixed(2).split('.');
        var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'R$' + whole + (parts[1] === '00' ? '' : ',' + parts[1]);
    }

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

    // Free-shipping minimum read from the theme (.js-ship-free-min); copy without it is removed.
    function freeShipping() {
        var el = document.querySelector('.js-ship-free-min[data-pricemin]');
        var cents = el ? parseInt(el.getAttribute('data-pricemin'), 10) : 0;
        each(document.querySelectorAll('.lb-buy-node .js-lb-freemin, .lb-main .js-lb-freemin'), function (s) {
            if (cents > 0) { s.textContent = brl(cents); }
        });
        /* This piece alone passes the minimum, so say it plainly instead of quoting the threshold. */
        var price = document.getElementById('price_display');
        var digits = price ? price.textContent.replace(/\D/g, '') : '';
        if (cents > 0 && digits && parseInt(digits, 10) >= cents) {
            each(document.querySelectorAll('.js-lb-freewhy'), function (s) { s.textContent = s.getAttribute('data-lb-alone'); });
        }
        if (!(cents > 0)) {
            each(document.querySelectorAll('.lb-buy-node.js-lb-free, .lb-buy-node .js-lb-free, .lb-main .js-lb-free'), function (s) {
                s.remove();
            });
        }
    }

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

    // Shows the theme's fixed buy bar (lb-bar) once the buy row leaves the screen.
    function stickyBar() {
        var row = document.querySelector('#single-product .form-row:not(.js-product-variants)');
        if (!row || !('IntersectionObserver' in window)) { return; }
        var io = new IntersectionObserver(function (entries) {
            root.classList.toggle('lb-bar', !entries[0].isIntersecting);
        });
        io.observe(row);
        observers.push(io);
    }

    // "n / total" counter on the theme's product gallery (Swiper).
    function galleryCount() {
        var box = document.querySelector('#single-product .js-swiper-product');
        var sw = box && box.swiper;
        /* Counted on every update: the color gallery changes how many slides there are. */
        function total() { return box.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length; }
        if (!sw || total() < 2) { return; }
        var badge = document.createElement('span');
        badge.className = 'lb-count';
        badge.setAttribute('aria-hidden', 'true');
        box.appendChild(badge);
        added.push(badge);
        function update() {
            var i = typeof sw.realIndex === 'number' ? sw.realIndex : sw.activeIndex;
            badge.textContent = (i + 1) + ' / ' + total();
        }
        update();
        sw.on('slideChange update', update);
        cleanups.push(function () { sw.off('slideChange update', update); });
    }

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

    // Player with cover (.lb-player) and muted close-up loops (.lb-loop).
    /* Muted close-up loop: plays only while on screen, never with reduced motion. */
    function loopVideos() {
        each(document.querySelectorAll('.lb-main .lb-loop, #single-product .lb-loop'), function (v) {
            v.removeAttribute('autoplay');
            v.pause();
            if (reducedMotion()) { v.controls = !v.hasAttribute('data-lb-own'); return; }
            if (!('IntersectionObserver' in window)) { return; }
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    var p = v.play();
                    if (p && p.catch) { p.catch(function (err) { console.warn(LOG + ' loop did not play:', err); }); }
                } else {
                    v.pause();
                }
            }, { threshold: 0.4 });
            io.observe(v);
            observers.push(io);
        });
    }

    function setupVideo() {
        each(document.querySelectorAll('.lb-main .lb-player'), function (box) {
            var video = box.querySelector('video');
            var play = box.querySelector('.lb-play');
            if (!video || !play) { return; }
            on(play, 'click', function () {
                box.classList.add('lb-playing');
                video.controls = true;
                video.focus();
                var p = video.play();
                if (p && p.catch) {
                    p.catch(function (err) {
                        console.error(LOG + ' video did not play:', err);
                        box.classList.remove('lb-playing');
                    });
                }
            }, false);
            on(video, 'ended', function () {
                box.classList.remove('lb-playing');
                video.controls = false;
                video.load();
            }, false);
        });
    }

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

    var PRODUCT_ID = 355066475;
    var SIZE_VARIATION = '1';
    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/letsbe@1/assets";
    var CSS = ".lb-ig {\n--lb-ink: #181818;\n--lb-soft: #5f5a53;\n--lb-line: #e7e2da;\n--lb-sand: #f5f1eb;\n--lb-alert: #a3402a;\n--lb-serif: \"Fraunces\", Georgia, serif;\n--lb-ease: cubic-bezier(.2, .7, .2, 1);\n}\n.lb-ico { width: 22px; height: 22px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.lb-ig #single-product .product-info { display: flex; flex-direction: column; min-width: 0; }\n.lb-ig #single-product #product_form,\n.lb-ig #single-product .js-product-detail-bottom { display: contents; }\n.lb-ig #single-product .lb-item { flex: 0 0 auto; max-width: 100%; min-width: 0; }\n.lb-ig #single-product .product-info > .divider,\n.lb-ig #single-product #product_form > .divider,\n.lb-ig #single-product [data-store^=\"product-description\"] { display: none; }\n.lb-ig #single-product #product-name { font-size: 30px; font-weight: 500; line-height: 1.1; letter-spacing: -.01em; margin: 4px 0 8px; }\n.lb-ig .lb-promise { font-family: var(--lb-serif); font-size: 17px; line-height: 1.45; color: #2b2925; margin: 0 0 18px; max-width: 38ch; }\n.lb-ig #single-product .js-price-container { margin-bottom: 6px !important; }\n.lb-ig #single-product .js-product-payments-container { width: 100%; max-width: 100%; margin-bottom: 8px !important; }\n.lb-ig #single-product .js-max-installments-container { font-size: 15px; }\n.lb-ig .lb-coupon { display: flex; align-items: center; gap: 10px; margin: 4px 0 24px; padding: 11px 14px; border-radius: 10px; background: var(--lb-sand); font-size: 14px; line-height: 1.4; }\n.lb-ig .lb-coupon b { font-weight: 600; letter-spacing: .04em; }\n.lb-ig .lb-coupon .lb-ico { width: 20px; height: 20px; }\n.lb-ig #single-product .js-product-variants .form-label { font-size: 15px; margin-bottom: 10px; }\n.lb-ig #single-product .js-insta-variant.bullet-variation { border-radius: 8px; transition: border-color .2s, background-color .2s, color .2s, transform .2s var(--lb-ease); }\n.lb-ig #single-product .js-insta-variant.bullet-variation:hover { border-color: var(--lb-ink); }\n.lb-ig .lb-pick-label { display: none; font-weight: 600; }\n.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variation-label { display: none; }\n.lb-nopick #single-product [data-variation-id=\"1\"] .lb-pick-label { display: inline; }\n.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variant,\n.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variant .btn-variant-content { transition: none !important; }\n.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variant.selected { background: transparent !important; color: var(--lb-ink) !important; border-color: rgba(24, 24, 24, .3) !important; box-shadow: none !important; }\n.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variant.selected .btn-variant-content { color: var(--lb-ink) !important; }\n.lb-need-pick #single-product [data-variation-id=\"1\"] { animation: lb-shake .45s var(--lb-ease); }\n.lb-need-pick.lb-nopick #single-product [data-variation-id=\"1\"] .js-insta-variant { border-color: var(--lb-alert) !important; }\n.lb-ig .lb-sizehelp { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; margin: 0 0 20px; font-size: 14px; color: var(--lb-soft); }\n.lb-ig .lb-sizehelp a { color: var(--lb-ink); text-decoration: underline; text-underline-offset: 3px; }\n.lb-ig .lb-pickmsg { display: none; width: 100%; margin: 0 0 4px; color: var(--lb-alert); font-weight: 500; }\n.lb-need-pick .lb-pickmsg { display: block; }\n.lb-ig #single-product .btn-add-to-cart { min-height: 54px; border-radius: 10px; font-size: 16px; letter-spacing: .02em; transition: background-color .2s, opacity .2s, transform .2s var(--lb-ease); }\n.lb-ig #single-product .form-quantity { border-radius: 10px; }\n.lb-ig #single-product .btn-whats { width: 100%; border-radius: 10px; }\n.lb-ig #single-product .lb-ship { margin: 20px 0 0 !important; padding: 0 !important; }\n.lb-ig #single-product .lb-ship .shipping-calculator { margin: 0 !important; border: 1px solid var(--lb-line); border-radius: 12px; }\n.lb-ig #single-product .lb-ship .js-accordion-private-toggle { pointer-events: none; padding: 14px 16px 6px !important; }\n.lb-ig #single-product .lb-ship .js-accordion-private-toggle .col-auto { display: none; }\n.lb-ig #single-product .lb-ship .h6 { font-size: 15px; font-weight: 500; letter-spacing: 0; text-transform: none !important; }\n.lb-ig #single-product .lb-ship .js-accordion-private-content { display: block !important; padding: 0 16px 14px !important; }\n.lb-ig .lb-trust { list-style: none; margin: 18px 0 0; padding: 0; border-top: 1px solid var(--lb-line); }\n.lb-ig .lb-trust li { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--lb-line); font-size: 14px; line-height: 1.4; color: var(--lb-soft); }\n.lb-ig .lb-trust b { font-weight: 500; color: var(--lb-ink); }\n.lb-ig .lb-trust .lb-ico { color: var(--lb-ink); }\n.lb-main, .lb-end { color: var(--lb-ink); }\n.lb-ig .lb-wrap { max-width: 1180px; margin: 0 auto; padding: 0 20px; }\n.lb-ig .lb-sec { padding: 52px 0; border-top: 1px solid var(--lb-line); }\n.lb-ig .lb-main h2 { font-family: var(--lb-serif); font-size: clamp(28px, 3.4vw, 40px); font-weight: 400; line-height: 1.1; letter-spacing: -.01em; text-transform: none; text-wrap: balance; margin: 0 0 12px; }\n.lb-ig .lb-main h3 { font-size: 17px; font-weight: 500; line-height: 1.3; text-transform: none; letter-spacing: 0; margin: 0 0 6px; }\n.lb-ig .lb-main p { font-size: 16px; line-height: 1.6; }\n.lb-ig .lb-lead { max-width: 58ch; margin: 0 0 28px; color: var(--lb-soft); }\n.lb-ig .lb-main img, .lb-ig .lb-main video, .lb-ig .lb-end img { display: block; max-width: 100%; height: auto; }\n.lb-ig .lb-scroller { display: grid; grid-auto-flow: column; grid-auto-columns: 78%; gap: 14px; margin: 0 -20px; padding: 0 20px 4px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scroll-padding-left: 20px; scrollbar-width: none; }\n.lb-ig .lb-scroller::-webkit-scrollbar { display: none; }\n.lb-ig .lb-scroller > * { scroll-snap-align: start; min-width: 0; }\n.lb-ig .lb-step { margin: 0; }\n.lb-ig .lb-media { overflow: hidden; border-radius: 12px; background: var(--lb-sand); }\n.lb-ig .lb-media img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; transition: transform 1.2s var(--lb-ease); }\n.lb-ig .lb-rv.lb-media img, .lb-ig .lb-rv .lb-media img { transform: scale(1.06); }\n.lb-ig .lb-in.lb-media img, .lb-ig .lb-in .lb-media img { transform: none; }\n.lb-ig .lb-step figcaption { padding-top: 16px; }\n.lb-ig .lb-step h3 { display: flex; align-items: baseline; gap: 10px; }\n.lb-ig .lb-step h3 span { font-family: var(--lb-serif); font-weight: 400; color: var(--lb-soft); }\n.lb-ig .lb-step p { margin: 0; font-size: 15px; color: var(--lb-soft); }\n.lb-ig .lb-story { background: var(--lb-sand); border-top: 0; }\n.lb-ig .lb-split { display: grid; gap: 28px; align-items: center; }\n.lb-ig .lb-split > img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 30%; border-radius: 14px; }\n.lb-ig .lb-split p { margin: 0 0 14px; color: var(--lb-soft); max-width: 46ch; }\n.lb-ig .lb-main .lb-quote { font-family: var(--lb-serif); font-size: clamp(20px, 2.2vw, 26px); line-height: 1.4; color: var(--lb-ink); margin: 6px 0 16px; }\n.lb-ig .lb-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; margin: 32px 0 0; }\n.lb-ig .lb-specs div { padding: 14px 0; border-top: 1px solid var(--lb-line); }\n.lb-ig .lb-specs dt { margin: 0 0 2px; font-size: 14px; font-weight: 400; color: var(--lb-soft); }\n.lb-ig .lb-specs dd { margin: 0; font-size: 16px; line-height: 1.4; }\n.lb-ig .lb-player { position: relative; width: 100%; max-width: 380px; margin: 0 auto; overflow: hidden; border-radius: 18px; background: #111; box-shadow: 0 24px 48px -28px rgba(24, 24, 24, .45); isolation: isolate; }\n.lb-ig .lb-player video { width: 100%; aspect-ratio: 9 / 16; object-fit: cover; transition: transform 1s var(--lb-ease); }\n.lb-ig .lb-play { position: absolute; inset: 0; z-index: 1; display: flex; align-items: center; justify-content: center; width: 100%; padding: 0; border: 0; background: linear-gradient(180deg, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, .55)); color: #fff; cursor: pointer; transition: opacity .4s var(--lb-ease), visibility .4s; }\n.lb-ig .lb-play-btn { position: relative; display: grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: rgba(24, 24, 24, .32); border: 1px solid rgba(255, 255, 255, .6); -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4); box-shadow: 0 8px 24px rgba(0, 0, 0, .18); transition: transform .5s var(--lb-ease), background-color .3s; }\n.lb-ig .lb-play-btn::after { content: \"\"; position: absolute; inset: -1px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, .7); animation: lb-ring 2.8s var(--lb-ease) infinite; }\n.lb-ig .lb-play-btn svg { width: 26px; height: 26px; margin-left: 3px; fill: currentColor; }\n.lb-ig .lb-play-cap { position: absolute; left: 20px; right: 20px; bottom: 18px; display: flex; align-items: baseline; justify-content: space-between; gap: 12px; text-align: left; font-size: 14px; }\n.lb-ig .lb-play-cap b { font-family: var(--lb-serif); font-size: 19px; font-weight: 400; }\n.lb-ig .lb-play-cap span { padding: 3px 9px; border-radius: 99px; background: rgba(0, 0, 0, .35); font-variant-numeric: tabular-nums; }\n.lb-ig .lb-play:hover .lb-play-btn, .lb-ig .lb-play:focus-visible .lb-play-btn { transform: scale(1.08); background: rgba(24, 24, 24, .45); }\n.lb-ig .lb-player:hover video { transform: scale(1.03); }\n.lb-ig .lb-play:focus-visible { outline: 2px solid #fff; outline-offset: -6px; }\n.lb-ig .lb-playing .lb-play { opacity: 0; visibility: hidden; }\n.lb-ig .lb-playing video, .lb-ig .lb-playing:hover video { transform: none; }\n.lb-ig .lb-video .lb-btn { margin-top: 10px; }\n.lb-ig .lb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 24px; border: 0; border-radius: 10px; background: var(--lb-ink); color: #fff; font: inherit; font-size: 16px; cursor: pointer; transition: background-color .2s, transform .2s var(--lb-ease); }\n.lb-ig .lb-btn:active, .lb-ig #single-product .btn-add-to-cart:active, .lb-ig #single-product .js-insta-variant.bullet-variation:active { transform: scale(.97); }\n.lb-ig .lb-btn:hover { background: #000; }\n.lb-ig .lb-btn .lb-ico { width: 20px; height: 20px; transition: transform .3s var(--lb-ease); }\n.lb-ig .lb-btn:hover .lb-ico { transform: translateX(3px); }\n.lb-ig .lb-guar { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 12px; }\n.lb-ig .lb-guar li { padding: 22px; border: 1px solid var(--lb-line); border-radius: 14px; }\n.lb-ig .lb-guar .lb-ico { width: 26px; height: 26px; margin-bottom: 14px; }\n.lb-ig .lb-guar p { margin: 0; font-size: 15px; color: var(--lb-soft); }\n.lb-ig .lb-guar a, .lb-ig .lb-more a { color: var(--lb-ink); text-decoration: underline; text-underline-offset: 3px; }\n.lb-ig .lb-main .lb-more { margin: 18px 0 0; font-size: 15px; }\n.lb-ig .lb-faq { max-width: 820px; }\n.lb-ig .lb-faq details { border-bottom: 1px solid var(--lb-line); }\n.lb-ig .lb-faq details:first-child { border-top: 1px solid var(--lb-line); }\n.lb-ig .lb-faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0; font-size: 17px; font-weight: 500; list-style: none; cursor: pointer; }\n.lb-ig .lb-faq summary::-webkit-details-marker { display: none; }\n.lb-ig .lb-faq summary .lb-ico { width: 20px; height: 20px; transition: transform .3s var(--lb-ease); }\n.lb-ig .lb-faq details[open] summary .lb-ico { transform: rotate(45deg); }\n.lb-ig .lb-faq details p { margin: 0 0 18px; max-width: 64ch; color: var(--lb-soft); }\n.lb-ig .lb-faq details[open] p { animation: lb-up .45s var(--lb-ease) both; }\n.lb-ig .lb-faq summary { transition: color .2s; }\n.lb-ig .lb-faq summary:hover { color: #000; }\n.lb-ig .lb-end { padding: 8px 0 56px; }\n.lb-ig .lb-final { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; padding: 16px; border-radius: 16px; background: var(--lb-sand); }\n.lb-ig .lb-final img { width: 64px; height: 80px; object-fit: cover; border-radius: 10px; }\n.lb-ig .lb-final-t { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 15px; color: var(--lb-soft); }\n.lb-ig .lb-final-t b { font-size: 18px; font-weight: 500; color: var(--lb-ink); }\n.lb-ig .lb-final .lb-btn { width: 100%; }\n.lb-ig .lb-main a:focus-visible, .lb-ig .lb-btn:focus-visible, .lb-ig .lb-faq summary:focus-visible, .lb-ig .lb-sizehelp a:focus-visible { outline: 2px solid var(--lb-ink); outline-offset: 3px; }\n.lb-ig .lb-rv { opacity: 0; transform: translateY(18px); transition: opacity .8s var(--lb-ease), transform .8s var(--lb-ease); transition-delay: var(--lb-d, 0ms); }\n.lb-ig .lb-main h2.lb-rv { filter: blur(6px); transition-property: opacity, transform, filter; }\n.lb-ig .lb-main h2.lb-rv.lb-in { filter: none; }\n.lb-ig .lb-rv .lb-draw * { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.4s var(--lb-ease) calc(var(--lb-d, 0ms) + .3s); }\n.lb-ig .lb-rv.lb-in .lb-draw * { stroke-dashoffset: 0; }\n.lb-ig #single-product .lb-enter { animation: lb-up .7s var(--lb-ease) both; animation-delay: var(--lb-d, 0ms); }\n.lb-ig .lb-rv.lb-in { opacity: 1; transform: none; }\n@keyframes lb-up {\nfrom { opacity: 0; transform: translateY(10px); }\nto { opacity: 1; transform: none; }\n}\n@keyframes lb-fill {\nfrom { transform: scaleX(0); }\nto { transform: none; }\n}\n@keyframes lb-bar-in {\nfrom { transform: translateY(100%); }\nto { transform: none; }\n}\n@keyframes lb-ring {\n0% { transform: scale(1); opacity: .8; }\n70%, 100% { transform: scale(1.45); opacity: 0; }\n}\n@keyframes lb-shake {\n0%, 100% { transform: none; }\n25% { transform: translateX(-6px); }\n50% { transform: translateX(5px); }\n75% { transform: translateX(-3px); }\n}\n#related-products.lb-related { padding: 52px 0 12px; border-top: 1px solid var(--lb-line); }\n.lb-related > .container { max-width: 1180px; padding: 0 20px; }\n.lb-related .products-section-title-container { margin: 0 0 20px; padding-right: 0; }\n.lb-ig .lb-related h2.products-section-title { font-family: var(--lb-serif); font-size: clamp(28px, 3.4vw, 40px); font-weight: 400; line-height: 1.1; letter-spacing: -.01em; text-align: left !important; text-transform: none; color: var(--lb-ink); margin: 0; }\n.lb-related .products-section-container { position: relative; }\n.lb-related .item-image-padding { padding-bottom: 125% !important; overflow: hidden; border-radius: 12px; background: var(--lb-sand); }\n.lb-related .item-image-padding .js-item-image { top: 0 !important; left: 0 !important; width: 100% !important; height: 100% !important; max-width: none; max-height: none; transform: none !important; object-fit: cover; transition: transform 1s var(--lb-ease), opacity .3s; }\n.lb-related .js-item-product:hover .item-image-padding .js-item-image { transform: scale(1.04) !important; }\n.lb-related .item-description { padding-top: 12px; }\n.lb-related .item-name { font-size: 15px; line-height: 1.35; color: var(--lb-ink); }\n.lb-related .item-price { font-size: 15px; font-weight: 500; color: var(--lb-ink); }\n.lb-related .item-colors-bullet { box-shadow: inset 0 0 0 1px rgba(24, 24, 24, .15); }\n.lb-related .swiper-button-prev, .lb-related .swiper-button-next { top: -66px; left: auto; width: 44px; height: 44px; margin: 0; display: none; align-items: center; justify-content: center; border: 1px solid var(--lb-line); border-radius: 50%; background: #fff; color: var(--lb-ink); box-shadow: none; transition: border-color .2s, opacity .2s, transform .2s var(--lb-ease); }\n.lb-related .swiper-button-prev { right: 52px; }\n.lb-related .swiper-button-next { right: 0; }\n.lb-related .swiper-button-prev:hover, .lb-related .swiper-button-next:hover { border-color: var(--lb-ink); }\n.lb-related .swiper-button-prev:active, .lb-related .swiper-button-next:active { transform: scale(.94); }\n.lb-related .swiper-button-disabled { opacity: .35; pointer-events: none; }\n.lb-related .products-section-slider-control { width: 16px; height: 16px; }\n.lb-ig .lb-count { position: absolute; right: 12px; bottom: 12px; z-index: 2; padding: 4px 10px; border-radius: 99px; background: rgba(24, 24, 24, .55); color: #fff; font-size: 13px; font-variant-numeric: tabular-nums; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); pointer-events: none; }\n.lb-ig .lb-dots { display: flex; justify-content: center; gap: 6px; margin-top: 18px; }\n.lb-ig .lb-dot { position: relative; width: 18px; height: 4px; padding: 0; border: 0; border-radius: 99px; background: var(--lb-line); overflow: hidden; cursor: pointer; transition: width .4s var(--lb-ease); }\n.lb-ig .lb-dot::before { content: \"\"; position: absolute; inset: -10px -3px; }\n.lb-ig .lb-dot span { position: absolute; inset: 0; border-radius: inherit; background: var(--lb-ink); transform: scaleX(0); transform-origin: left; }\n.lb-ig .lb-dot.is-on { width: 36px; }\n.lb-ig .lb-dot.is-on span { transform: none; }\n.lb-ig .lb-dots.is-playing .lb-dot.is-on span { animation: lb-fill 3s linear both; }\n@media (max-width: 767px) {\n.lb-ig #single-product .js-swiper-product .js-product-slide-link { padding-bottom: 120% !important; }\n.lb-ig #single-product .js-swiper-product .product-slider-image { width: 100%; height: 100%; object-fit: cover; }\n.lb-ig #single-product .js-swiper-product { border-radius: 12px; }\n.lb-ig #single-product .product-thumbs-container,\n.lb-ig #single-product div:has(> .product-thumbs-container) { display: none; }\n.lb-ig #single-product #product-name { font-size: 26px; margin: 2px 0 6px; }\n.lb-ig .lb-promise { font-size: 15px; margin: 0 0 12px; }\n.lb-ig .lb-coupon { order: 62 !important; margin: 14px 0 4px; }\n.lb-ig .lb-scroller { grid-auto-columns: 100%; gap: 20px; }\n.lb-ig.lb-bar #single-product .js-fixed-product-form { display: block !important; position: fixed; left: 0; right: 0; bottom: 0; top: auto; z-index: 1000; padding: 10px 6px calc(10px + env(safe-area-inset-bottom)); background: #fff; box-shadow: 0 -8px 24px rgba(17, 17, 17, .1); animation: lb-bar-in .35s var(--lb-ease) both; }\n.lb-ig:not(.lb-bar) #single-product .js-fixed-product-form { display: none !important; }\n.lb-ig.lb-bar .btn-whatsapp { bottom: 96px; transition: bottom .35s var(--lb-ease); }\n}\n.lb-ig .lb-dots, .lb-ig .lb-count { display: none; }\n@media (max-width: 767px) { .lb-ig .lb-dots { display: flex; } .lb-ig .lb-count { display: block; } }\n@media (min-width: 768px) {\n.lb-ig #single-product #product-name { font-size: 34px; }\n.lb-ig .lb-promise { font-size: 18px; }\n.lb-ig .lb-sec { padding: 80px 0; }\n.lb-ig .lb-wrap { padding: 0 32px; }\n.lb-ig .lb-scroller { grid-auto-flow: row; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; overflow: visible; }\n.lb-ig .lb-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; }\n.lb-ig .lb-split > img { max-height: 640px; }\n.lb-ig .lb-specs { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.lb-ig .lb-guar { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }\n.lb-ig .lb-final { flex-wrap: nowrap; padding: 16px 16px 16px 20px; }\n#related-products.lb-related { padding: 80px 0 24px; }\n.lb-related > .container { padding: 0 32px; }\n.lb-related .products-section-title-container { margin-bottom: 28px; padding-right: 120px; }\n.lb-related .swiper-button-prev, .lb-related .swiper-button-next { display: flex; }\n.lb-ig .lb-final .lb-btn { width: auto; }\n}\n@media (prefers-reduced-motion: reduce) {\n.lb-ig .lb-rv, .lb-ig .lb-main h2.lb-rv { opacity: 1; transform: none; filter: none; transition: none; }\n.lb-ig .lb-media img, .lb-ig .lb-rv .lb-media img, .lb-ig .lb-rv.lb-media img, .lb-ig .lb-player video { transform: none !important; transition: none; }\n.lb-ig #single-product .lb-enter, .lb-ig .lb-faq details[open] p, .lb-ig .lb-play-btn::after, .lb-ig.lb-bar #single-product .js-fixed-product-form, .lb-ig .lb-dots.is-playing .lb-dot.is-on span { animation: none; }\n.lb-ig .lb-dot { transition: none; }\n.lb-ig .lb-btn, .lb-ig .lb-play, .lb-ig .lb-play-btn { transition: none; }\n.lb-related .item-image-padding .js-item-image, .lb-related .js-item-product:hover .item-image-padding .js-item-image { transform: none !important; transition: none; }\n.lb-need-pick #single-product [data-variation-id=\"1\"] { animation: none; }\n.lb-ig .lb-btn .lb-ico, .lb-ig .lb-faq summary .lb-ico, .lb-ig #single-product .js-insta-variant.bullet-variation { transition: none; }\n}\n.lb-ig .lb-slide-video video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }\n.lb-ig .lb-thumb-video svg { position: absolute; left: 50%; top: 50%; z-index: 2; width: 36px; height: 36px; padding: 8px; border-radius: 50%; background: rgba(24, 24, 24, .62); fill: #fff; transform: translate(-50%, -50%); }\n.lb-ig .lb-count { display: block; }\n.lb-ig .lb-watch { position: absolute; left: 12px; bottom: 12px; z-index: 3; display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 16px 0 12px; border: 0; border-radius: 99px; background: #fff; color: var(--lb-ink); font: inherit; font-size: 14px; font-weight: 500; box-shadow: 0 4px 16px rgba(17, 17, 17, .16); cursor: pointer; }\n.lb-ig .lb-watch[hidden] { display: none; }\n.lb-ig .lb-watch svg { width: 18px; height: 18px; fill: currentColor; }\n.lb-ig .lb-arrow { display: none; }\n@media (min-width: 768px) {\n.lb-ig #single-product .js-swiper-product { border-radius: 12px; }\n.lb-ig #single-product .js-swiper-product .js-product-slide-link,\n.lb-ig #single-product .js-swiper-product-thumbs .product-thumb { padding-bottom: 125% !important; }\n.lb-ig #single-product .js-swiper-product .product-slider-image,\n.lb-ig #single-product .js-swiper-product-thumbs .product-thumb img { width: 100%; height: 100%; max-width: none; object-fit: cover; }\n.lb-ig #single-product .product-thumbs-container { width: 100px; height: 0; min-height: 100%; }\n.lb-ig #single-product .js-swiper-product-thumbs { position: absolute; inset: 0; height: auto; }\n.lb-ig #single-product .product-thumb { overflow: hidden; border-radius: 8px; opacity: 1; }\n.lb-ig #single-product .product-thumb img { opacity: 1; }\n.lb-ig #single-product .product-thumb::after { content: \"\"; position: absolute; inset: 0; z-index: 1; border: 2px solid transparent; border-radius: inherit; transition: border-color .2s; }\n.lb-ig #single-product .product-thumb.selected::after { border-color: var(--lb-ink); }\n.lb-ig .lb-watch { top: 16px; bottom: auto; left: 16px; }\n.lb-ig .lb-arrow { position: absolute; top: 50%; z-index: 3; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; margin-top: -22px; padding: 0; border: 0; border-radius: 50%; background: #fff; color: var(--lb-ink); box-shadow: 0 4px 16px rgba(17, 17, 17, .16); cursor: pointer; transition: opacity .2s, transform .2s var(--lb-ease); }\n.lb-ig .lb-arrow-prev { left: 16px; }\n.lb-ig .lb-arrow-next { right: 16px; }\n.lb-ig .lb-arrow:active { transform: scale(.94); }\n.lb-ig .lb-arrow:disabled { opacity: 0; pointer-events: none; }\n}\n.lb-ig .lb-stock { margin: -8px 0 18px; font-size: 14px; font-weight: 500; color: var(--lb-alert); }\n.lb-ig .lb-stock[hidden] { display: none; }\n.lb-ig .lb-bar-choice { margin-left: 6px; color: var(--lb-soft); }\n.lb-ig .lb-stars { display: flex; gap: 4px; margin: 0 0 14px; color: #b98a2f; }\n.lb-ig .lb-stars svg { width: 22px; height: 22px; fill: currentColor; }\n.lb-ig .lb-msgs .lb-media { border: 1px solid var(--lb-line); }\n.lb-ig #single-product [data-toggle=\"#size-guide-modal\"] { display: none !important; }\n.lb-ig .stories-video-planweb, .lb-ig .stories-video-planweb-widget { display: none !important; }\n.lb-ig #single-product [data-image=\"1231031025\"] .product-slider-image,\n.lb-ig #single-product [data-lb-image=\"1231031025\"] img { object-position: 50% 14%; }\n.lb-ig #single-product [data-image=\"1230928045\"] .product-slider-image,\n.lb-ig #single-product [data-lb-image=\"1230928045\"] img { object-position: 50% 100%; }";
    var HTML_BUY = "<p class=\"lb-promise\">Um top de miçangas em degradê dourado, bordado à mão numa t-shirt 100% algodão. Brilho de festa, conforto de camiseta.</p>\n\n<p class=\"lb-coupon\">\n  <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/></svg>\n  <span>Primeira compra? Use o cupom <b>BEMVINDA</b> e ganhe 10% off.</span>\n</p>\n\n<div class=\"lb-sizehelp\">\n  <p class=\"lb-pickmsg\" role=\"alert\">Escolha um tamanho para continuar.</p>\n  <span>Entre dois tamanhos?</span>\n  <a href=\"https://wa.me/5531993421357?text=Ol%C3%A1%21%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20tamanho%20da%20T%20Indie%20Golden.\" target=\"_blank\" rel=\"noopener\">Pergunte no WhatsApp</a>\n</div>\n\n<p class=\"lb-stock\" role=\"status\" hidden></p>\n\n<ul class=\"lb-trust\">\n  <li class=\"js-lb-free\">\n    <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h11v10H3z\"/><path d=\"M14 9h4l3 3v4h-7\"/><circle cx=\"7\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/></svg>\n    <span><b>Frete grátis</b> para todo o Brasil <span class=\"js-lb-freewhy\" data-lb-alone=\"nesta peça\">acima de <span class=\"js-lb-freemin\"></span></span></span>\n  </li>\n  <li>\n    <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/></svg>\n    <span><b>7 dias</b> para devolver ou trocar</span>\n  </li>\n  <li>\n    <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z\"/><path d=\"m9 12 2 2 4-4\"/></svg>\n    <span><b>90 dias</b> de garantia contra defeito</span>\n  </li>\n</ul>\n";
    var HTML_MAIN = "<div class=\"lb-main\">\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-process\">\n    <div class=\"lb-wrap\">\n      <h2 id=\"lb-h-process\" data-rv>Por que a T Indie Golden não é uma t-shirt comum</h2>\n      <p class=\"lb-lead\" data-rv>Feita à mão, do primeiro ao último ponto.</p>\n      <div class=\"lb-steps lb-scroller\">\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/tr-micanga.jpg\" alt=\"Mãos aplicando miçangas sobre a malha, ao lado de potes de miçangas\" loading=\"lazy\" width=\"720\" height=\"1280\"></div>\n          <figcaption><h3><span>1</span>As miçangas</h3><p>Escolhidas e separadas uma a uma no ateliê.</p></figcaption>\n        </figure>\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/ig-franjas.webp\" alt=\"Franjas de miçangas douradas e prateadas da T Indie Golden preta, de perto\" loading=\"lazy\" width=\"800\" height=\"1294\"></div>\n          <figcaption><h3><span>2</span>O bordado</h3><p>Fio a fio, as franjas formam o degradê. Tudo à mão, por isso nenhuma sai igual.</p></figcaption>\n        </figure>\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/ig-malha.webp\" alt=\"Mulher vestindo a T Indie Golden preta com calça preta\" loading=\"lazy\" width=\"800\" height=\"1192\"></div>\n          <figcaption><h3><span>3</span>A malha</h3><p>100% algodão premium, macia no corpo. Pode ir à máquina.</p></figcaption>\n        </figure>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-video\">\n    <div class=\"lb-wrap lb-split lb-video\">\n      <div class=\"lb-player\" data-rv>\n        <video src=\"__ASSETS__/ig-video.mp4\" poster=\"__ASSETS__/ig-poster.webp\" playsinline preload=\"none\" aria-label=\"Vídeo da T Indie Golden vestida\"></video>\n        <button type=\"button\" class=\"lb-play\" aria-label=\"Assistir ao vídeo da T Indie Golden\">\n          <span class=\"lb-play-btn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.1a.8.8 0 0 0-1.2.7z\"/></svg></span>\n          <span class=\"lb-play-cap\"><b>T Indie Golden</b><span>0:11</span></span>\n        </button>\n      </div>\n      <div data-rv>\n        <h2 id=\"lb-h-video\">Veja de perto, com som</h2>\n        <p>As franjas balançando, como nenhuma foto mostra.</p>\n        <button type=\"button\" class=\"lb-btn\" data-lb-pick>Escolher meu tamanho\n          <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg>\n        </button>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-looks\">\n    <div class=\"lb-wrap\">\n      <h2 id=\"lb-h-looks\" data-rv>Três jeitos de usar</h2>\n      <div class=\"lb-close lb-scroller\">\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/ig-jeans.webp\" alt=\"Mulher vestindo a T Indie Golden preta com calça jeans\" loading=\"lazy\" width=\"800\" height=\"1107\"></div>\n          <figcaption><h3>Com jeans</h3><p>No dia a dia, a camiseta faz o look sozinha.</p></figcaption>\n        </figure>\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/ig-saia.webp\" alt=\"Mulher vestindo a T Indie Golden preta com saia longa xadrez e cinto\" loading=\"lazy\" width=\"800\" height=\"1201\" style=\"object-position:50% 78%\"></div>\n          <figcaption><h3>Com saia longa</h3><p>À noite, o brilho das miçangas vira a peça de festa.</p></figcaption>\n        </figure>\n        <figure class=\"lb-step\" data-rv>\n          <div class=\"lb-media\"><img src=\"__ASSETS__/ig-shorts.webp\" alt=\"Mulher vestindo a T Indie Golden branca com shorts listrado\" loading=\"lazy\" width=\"800\" height=\"1200\" style=\"object-position:50% 85%\"></div>\n          <figcaption><h3>Com shorts</h3><p>No verão, a branca com miçangas prateadas.</p></figcaption>\n        </figure>\n      </div>\n      <dl class=\"lb-specs\" data-rv>\n        <div><dt>Tecido</dt><dd>Malha 100% algodão premium</dd></div>\n        <div><dt>Bordado</dt><dd>À mão, com franjas de miçangas</dd></div>\n        <div><dt>Lavagem</dt><dd>Pode ser lavada na máquina</dd></div>\n        <div><dt>Tamanhos</dt><dd>PP ao G1</dd></div>\n        <div><dt>Fabricação</dt><dd>Própria, da Let's Be, marca mineira</dd></div>\n        <div><dt>Cada peça</dt><dd>Única: pequenas variações são a assinatura do feito à mão</dd></div>\n      </dl>\n    </div>\n  </section>\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-reviews\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-stars\" aria-hidden=\"true\" data-rv><svg viewBox=\"0 0 24 24\"><path d=\"m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/></svg><svg viewBox=\"0 0 24 24\"><path d=\"m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/></svg></div>\n      <h2 id=\"lb-h-reviews\" data-rv>Avaliações</h2>\n      <p class=\"lb-lead\" data-rv>Mensagens de quem já recebeu a sua Let's Be.</p>\n      <div class=\"lb-close lb-scroller lb-msgs\">\n        <div class=\"lb-media\" data-rv><img src=\"__ASSETS__/home-review-01.webp\" alt=\"Mensagens de clientes elogiando a delicadeza do saquinho para lavar, a coleção e a camiseta bordada recebida\" loading=\"lazy\" width=\"900\" height=\"1125\"></div>\n        <div class=\"lb-media\" data-rv><img src=\"__ASSETS__/home-review-02.webp\" alt=\"Mensagens de clientes dizendo que amaram as peças, o jeans perfeito e a blusa branca bordada\" loading=\"lazy\" width=\"900\" height=\"1125\"></div>\n        <div class=\"lb-media\" data-rv><img src=\"__ASSETS__/home-review-03.webp\" alt=\"Mensagem de cliente elogiando a blusa e foto real vestindo o jeans bordado da Let's Be\" loading=\"lazy\" width=\"900\" height=\"1125\"></div>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-guar\">\n    <div class=\"lb-wrap\">\n      <h2 id=\"lb-h-guar\" data-rv>Comprar sem medo de errar</h2>\n      <ul class=\"lb-guar\">\n        <li data-rv>\n          <svg class=\"lb-ico lb-draw\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M9 14 4 9l5-5\"/><path pathLength=\"1\" d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/></svg>\n          <h3>7 dias para devolver ou trocar</h3>\n          <p>Não serviu ou não gostou: devolução ou troca em até 7 dias após receber.</p>\n        </li>\n        <li data-rv>\n          <svg class=\"lb-ico lb-draw\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z\"/><path pathLength=\"1\" d=\"m9 12 2 2 4-4\"/></svg>\n          <h3>90 dias de garantia</h3>\n          <p>Defeito de fabricação: 90 dias para trocar ou devolver.</p>\n        </li>\n        <li class=\"js-lb-free\" data-rv>\n          <svg class=\"lb-ico lb-draw\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M3 6h11v10H3z\"/><path pathLength=\"1\" d=\"M14 9h4l3 3v4h-7\"/><circle pathLength=\"1\" cx=\"7\" cy=\"17.5\" r=\"1.8\"/><circle pathLength=\"1\" cx=\"17\" cy=\"17.5\" r=\"1.8\"/></svg>\n          <h3>Frete grátis</h3>\n          <p>Para todo o Brasil em compras acima de <span class=\"js-lb-freemin\"></span>.</p>\n        </li>\n      </ul>\n      <p class=\"lb-more\" data-rv><a href=\"/trocas-e-devolucoes/\">Ler a política de trocas e devoluções</a></p>\n    </div>\n  </section>\n\n  <section class=\"lb-sec\" aria-labelledby=\"lb-h-faq\">\n    <div class=\"lb-wrap\">\n      <h2 id=\"lb-h-faq\" data-rv>Perguntas antes de comprar</h2>\n      <div class=\"lb-faq\" data-rv>\n        <details>\n          <summary>Qual tamanho escolher?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Na dúvida entre dois tamanhos, mande sua altura e o tamanho que costuma usar no WhatsApp (31) 99342-1357.</p>\n        </details>\n        <details>\n          <summary>Quando chega?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Digite seu CEP em \"Meios de envio\", abaixo do botão Comprar, para ver o prazo.<span class=\"js-lb-free\"> O frete é grátis para todo o Brasil <span class=\"js-lb-freewhy\" data-lb-alone=\"nesta peça\">acima de <span class=\"js-lb-freemin\"></span></span>.</span></p>\n        </details>\n        <details>\n          <summary>As miçangas soltam?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Defeito de fabricação tem 90 dias de garantia. Para durar mais, lave do avesso, sem torcer.</p>\n        </details>\n        <details>\n          <summary>É feita à mão mesmo?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Sim, 100%. Veja o vídeo e o close das miçangas na galeria.</p>\n        </details>\n        <details>\n          <summary>E se não servir?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Você tem 7 dias após receber para pedir troca ou devolução, com a peça sem uso e com etiqueta. Defeito de fabricação: 90 dias.</p>\n        </details>\n        <details>\n          <summary>Como lavar?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Pode ir à máquina. Para o bordado durar mais, lave do avesso e não torça.</p>\n        </details>\n        <details>\n          <summary>Tem desconto no Pix?<svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></summary>\n          <p>Sim, 5%. E na primeira compra o cupom BEMVINDA dá 10%.</p>\n        </details>\n      </div>\n    </div>\n  </section>\n\n</div>\n";
    var HTML_END = "<div class=\"lb-end\">\n  <div class=\"lb-wrap\">\n    <div class=\"lb-final\" data-rv>\n      <img src=\"__ASSETS__/ig-frente.webp\" alt=\"\" loading=\"lazy\" width=\"800\" height=\"1425\">\n      <div class=\"lb-final-t\">\n        <b>T Indie Golden</b>\n        <span class=\"js-lb-price\"></span>\n      </div>\n      <button type=\"button\" class=\"lb-btn\" data-lb-pick>Escolher meu tamanho\n        <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg>\n      </button>\n    </div>\n  </div>\n</div>\n";
    var FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap';
    var CLASSES = ['lb-on', 'lb-ig', 'lb-nopick', 'lb-need-pick', 'lb-bar'];
    var AUTOPLAY_MS = 3000;

    /* Unlisted theme children (app slots) keep the order of the item before them. */
    var ORDER = [
        ['.page-header-product', 10],
        ['#product-name', 20],
        ['.lb-promise', 25],
        ['.js-price-container', 30],
        ['.js-product-payments-container', 40],
        ['.lb-coupon', 45],
        ['.js-product-variants', 50],
        ['.lb-sizehelp', 55],
        ['.lb-stock', 57],
        ['.form-row', 60],
        ['.js-added-to-cart-product-message', 65],
        ['.lb-ship', 70],
        ['.lb-trust', 80]
    ];

    var ENTER = ['#product-name', '.lb-promise', '.js-price-container', '.js-product-payments-container', '.lb-coupon', '.js-product-variants', '.lb-sizehelp', '.form-row:not(.js-product-variants)', '.lb-trust'];

    var PAGE = { key: 'ig', global: 'lbIndieGolden', loopVideos: true, colorGallery: true, choice: true };
    var LOG = "[Let's Be · T Indie Golden]";

    /* Image ids from the admin (data-image of each slide). */
    var START_COLOR = 'Preto';
    var COLOR_GALLERY = {
        'Preto': ['1231031025', 'video', '1231031027', '1230928019', '1231031026', '1230928025', '1230928017'],
        'Branco': ['1230928013', '1230928045', '1230928040', '1230928072']
    };
    var GALLERY_VIDEO = { src: '__ASSETS__/ig-video.mp4', poster: '__ASSETS__/ig-poster.webp', ratio: 150, label: 'Vídeo da T Indie Golden preta vestida' };

    // Product page lifecycle: mount puts the page together from the components, unmount restores the
    // theme page (window[PAGE.global].unmount()), start runs only on PRODUCT_ID. Goes last in page.json.
    function unmount() {
        cleanups.forEach(function (fn) { fn(); });
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
        observers.forEach(function (o) { o.disconnect(); });
        added.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
        ordered.forEach(function (el) {
            el.style.order = '';
            el.style.removeProperty('--lb-d');
            el.classList.remove('lb-item', 'lb-enter');
        });
        each(document.querySelectorAll('.lb-ship'), function (el) { el.classList.remove('lb-ship'); });
        CLASSES.forEach(function (c) { root.classList.remove(c); });
        listeners = []; observers = []; added = []; ordered = []; cleanups = [];
        delete window[PAGE.global];
    }

    function mount() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var form = info && info.querySelector('#product_form');
        if (!info || !form) { throw new Error('product column not found'); }

        var style = document.createElement('style');
        style.id = 'lb-' + PAGE.key + '-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        added.push(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = FONTS;
        document.head.appendChild(font);
        added.push(font);

        var ship = document.getElementById('product-shipping-container');
        if (ship && ship.parentNode.parentNode && ship.parentNode.parentNode.classList.contains('js-product-detail-bottom')) {
            ship.parentNode.classList.add('lb-ship');
        }
        insert(info, null, HTML_BUY).forEach(function (n) { n.classList.add('lb-buy-node'); });
        orderColumn(info);
        enterColumn(info);
        setupPick();

        insert(sp.parentNode, sp.nextSibling, HTML_MAIN);
        var related = document.getElementById('related-products');
        var main = document.querySelector('.lb-main');
        var after = related && related.parentNode === sp.parentNode ? related : main;
        insert(after.parentNode, after.nextSibling, HTML_END);

        each(document.querySelectorAll('[data-lb-pick]'), function (b) { on(b, 'click', scrollToPicker, false); });
        setupVideo();
        stickyBar();
        if (PAGE.colorGallery) { setupColorGallery(); }
        galleryCount();
        if (PAGE.choice) { setupChoice(); }
        var steps = document.querySelector('.lb-main .lb-steps');
        if (steps) { carousel(steps, 'Ir para a etapa', true); }
        each(document.querySelectorAll('.lb-main .lb-close'), function (list) { carousel(list, 'Ir para a foto', false); });
        if (PAGE.loopVideos) { loopVideos(); }
        freeShipping();
        syncPrice();
        setupRelated();
        root.classList.add('lb-on', 'lb-' + PAGE.key);
        revealOnScroll();
        window[PAGE.global] = { unmount: unmount };
    }

    function start() {
        if (document.getElementById('lb-' + PAGE.key + '-css')) { reveal(); return; }
        if (productId() !== PRODUCT_ID) { reveal(); return; }
        try {
            mount();
        } catch (err) {
            console.error(LOG + ' layout disabled, showing the original page:', err);
            try { unmount(); } catch (e) {}
        }
        reveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
