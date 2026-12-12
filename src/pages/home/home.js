(function () {
    'use strict';

    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML_TOPBAR = __HTML_TOPBAR__;
    var HTML_MAIN = __HTML_MAIN__;
    var FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&display=swap';
    var CLASSES = ['lb-on', 'lb-home', 'lb-search-open', 'lb-motion', 'lb-scrolled'];
    var MAX_PER_SHELF = 8;

    /* Old baked-text 10% OFF slides in Nuvemshop; replaced automatically until the store uploads a new clean Slide 1 */
    var LEGACY_HERO_TOKENS = ['1787274684814', '1787255893879'];


    var root = document.documentElement;
    var added = [];
    var listeners = [];
    var cleanups = [];

    function reveal() { root.classList.remove('lb-loading'); }
    function each(list, fn) { Array.prototype.forEach.call(list, fn); }
    function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }
    function on(target, type, fn, capture) {
        target.addEventListener(type, fn, capture);
        listeners.push([target, type, fn, capture]);
    }

    function isHome() {
        var path = location.pathname.replace(/\/?$/, '/');
        return path === '/' && !!(document.body.classList.contains('template-home') || document.querySelector('.js-home-sections-container'));
    }

    function insert(parent, before, markup) {
        var tpl = document.createElement('template');
        tpl.innerHTML = html(markup);
        var nodes = Array.prototype.slice.call(tpl.content.children);
        nodes.forEach(function (n) { parent.insertBefore(n, before); added.push(n); });
        return nodes;
    }

    function cleanUrl(url) {
        if (!url) { return ''; }
        var u = url.trim();
        if (u.indexOf('//') === 0) { u = 'https:' + u; }
        return u.replace(/^https?:\/\/(?:www\.)?(?:letsbe\.com\.br|letsbe3\.lojavirtualnuvem\.com\.br)/i, '') || '/';
    }

    function cleanMediaUrl(url) {
        if (!url) { return ''; }
        var u = url.trim();
        if (u.indexOf('data:') === 0) { return ''; }
        if (u.indexOf('//') === 0) { return 'https:' + u; }
        return u;
    }

    function pickSrcset(srcset, targetW) {
        if (!srcset) { return ''; }
        var candidates = srcset.split(',').map(function (entry) {
            var parts = entry.trim().split(/\s+/);
            var url = cleanMediaUrl(parts[0]);
            var w = parts[1] ? parseInt(parts[1], 10) : 0;
            return { url: url, w: isNaN(w) ? 0 : w };
        }).filter(function (c) { return !!c.url; });
        if (!candidates.length) { return ''; }
        candidates.sort(function (a, b) { return a.w - b.w; });
        for (var i = 0; i < candidates.length; i++) {
            if (candidates[i].w >= targetW) { return candidates[i].url; }
        }
        return candidates[candidates.length - 1].url;
    }

    function brl(num) {
        if (typeof num !== 'number' || !isFinite(num) || num <= 0) { return ''; }
        var parts = num.toFixed(2).split('.');
        var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'R$' + whole + ',' + parts[1];
    }

    function parsePriceText(str) {
        if (!str) { return 0; }
        var m = str.replace(/\./g, '').replace(',', '.').match(/(\d+(?:\.\d+)?)/);
        return m ? parseFloat(m[1]) : 0;
    }

    function isLegacyHero(url) {
        if (!url) { return true; }
        for (var i = 0; i < LEGACY_HERO_TOKENS.length; i++) {
            if (url.indexOf(LEGACY_HERO_TOKENS[i]) !== -1) { return true; }
        }
        return false;
    }

    /* Reads Slide 1 from Nuvemshop's native desktop/mobile sliders so the hero stays editable in the panel */
    function readNativeSlide(selector, targetW) {
        var slide = document.querySelector(selector);
        if (!slide) { return null; }
        var img = slide.querySelector('img');
        if (!img) { return null; }
        var url = pickSrcset(img.getAttribute('data-srcset') || img.getAttribute('srcset'), targetW)
            || cleanMediaUrl(img.getAttribute('data-src'))
            || cleanMediaUrl(img.getAttribute('src'));
        if (!url) { return null; }
        var link = slide.querySelector('a[href]');
        return {
            url: url,
            alt: (img.getAttribute('alt') || '').trim(),
            href: link ? cleanUrl(link.getAttribute('href')) : ''
        };
    }

    function setupHero(mainEl) {
        var hero = mainEl.querySelector('.lb-hero');
        if (!hero) { return; }
        var dSlide = readNativeSlide('.js-home-slider .swiper-slide:not(.swiper-slide-duplicate)', 1600);
        var mSlide = readNativeSlide('.js-home-slider-mobile .swiper-slide:not(.swiper-slide-duplicate)', 900);

        var useCustomDesktop = dSlide && !isLegacyHero(dSlide.url);
        var useCustomMobile = mSlide && !isLegacyHero(mSlide.url);

        if (useCustomDesktop || useCustomMobile) {
            var srcD = hero.querySelector('.js-lb-hero-src-d');
            var imgM = hero.querySelector('.js-lb-hero-img');
            if (useCustomDesktop && srcD) { srcD.setAttribute('srcset', dSlide.url); }
            if (useCustomMobile && imgM) {
                imgM.setAttribute('src', mSlide.url);
                if (mSlide.alt && !/^carrossel\s*\d+$/i.test(mSlide.alt)) { imgM.setAttribute('alt', mSlide.alt); }
            } else if (useCustomDesktop && imgM) {
                imgM.setAttribute('src', dSlide.url);
            }
            hero.classList.add('lb-hero--custom');
        } else {
            hero.classList.add('lb-hero--editorial');
        }
        splitWords(hero.querySelector('h1'));
    }

    /* Wraps each word in a mask span for the hero entrance; keeps inline elements such as <em> */
    function splitWords(h) {
        if (!h) { return; }
        var n = 0;
        function walk(node) {
            Array.prototype.slice.call(node.childNodes).forEach(function (child) {
                if (child.nodeType === 1) { walk(child); return; }
                if (child.nodeType !== 3 || !child.nodeValue.trim()) { return; }
                var frag = document.createDocumentFragment();
                child.nodeValue.split(/(\s+)/).forEach(function (part) {
                    if (!part) { return; }
                    if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
                    var mask = document.createElement('span');
                    mask.className = 'lb-w';
                    var inner = document.createElement('span');
                    inner.style.setProperty('--w', String(n++));
                    inner.textContent = part;
                    mask.appendChild(inner);
                    frag.appendChild(mask);
                });
                node.replaceChild(frag, child);
            });
        }
        walk(h);
        h.classList.add('is-split');
    }

    function setupHeader() {
        var head = document.querySelector('header.js-head-main');
        if (!head) { return; }

        /* Rename English 'Best sellers' nav item to Portuguese 'Mais vendidas' */
        each(head.querySelectorAll('.js-nav-desktop-list a, #nav-hamburger a'), function (a) {
            if (a.textContent.trim().toLowerCase() === 'best sellers') {
                var orig = a.textContent;
                a.textContent = 'Mais vendidas';
                cleanups.push(function () { a.textContent = orig; });
            }
        });

        /* Update placeholders on all header search inputs (mobile, desktop, fixed bar) */
        each(document.querySelectorAll('header .js-search-input, .js-head-fixed .js-search-input'), function (inp) {
            var origPh = inp.getAttribute('placeholder') || '';
            inp.setAttribute('placeholder', 'Buscar blusas, polos, jeans...');
            cleanups.push(function () { inp.setAttribute('placeholder', origPh); });
        });

        /* Target the mobile search container (.search-mobile) and inject magnifying glass toggle next to the mobile cart */
        var mobileSearch = head.querySelector('.search-mobile') || (head.querySelector('form.js-search-form') && head.querySelector('form.js-search-form').parentNode);
        var mobileInput = mobileSearch && mobileSearch.querySelector('.js-search-input');
        if (mobileSearch) {
            mobileSearch.classList.add('lb-search-host');
            cleanups.push(function () { mobileSearch.classList.remove('lb-search-host'); });
        }

        /* Flex renders 2 #ajax-cart nodes (desktop first, mobile second); attach toggle to every cart container so mobile always has it */
        var carts = head.querySelectorAll('#ajax-cart, .js-cart-summary');
        var toggleBtns = [];
        if (carts.length && mobileSearch) {
            function setOpen(open) {
                root.classList.toggle('lb-search-open', open);
                toggleBtns.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
                if (open && mobileInput) {
                    setTimeout(function () { try { mobileInput.focus(); } catch (e) {} }, 30);
                }
            }
            each(carts, function (cart) {
                var parent = cart.parentNode;
                if (!parent || parent.querySelector('.lb-search-toggle')) { return; }
                parent.classList.add('lb-head-right');
                cleanups.push(function () { parent.classList.remove('lb-head-right'); });

                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'lb-search-toggle';
                btn.setAttribute('aria-label', 'Buscar produtos');
                btn.setAttribute('aria-expanded', 'false');
                btn.innerHTML = '<svg class="lb-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
                parent.insertBefore(btn, cart);
                added.push(btn);
                toggleBtns.push(btn);
                on(btn, 'click', function () { setOpen(!root.classList.contains('lb-search-open')); }, false);
            });
            on(document, 'keydown', function (e) {
                if (e.key === 'Escape' && root.classList.contains('lb-search-open')) {
                    setOpen(false);
                    var vis = toggleBtns.filter(function (b) { return !!b.offsetParent; })[0];
                    if (vis) { vis.focus(); }
                }
            }, false);
        }

        /* Ensure desktop nav bar wrapper background is white (overriding inline/theme dark row classes) */
        var desktopNav = head.querySelector('.js-nav-desktop-list');
        if (desktopNav) {
            var navRow = desktopNav.closest('.nav-desktop, .row, section, nav');
            var navWrap = navRow && navRow.parentNode && navRow.parentNode !== head ? navRow.parentNode : navRow;
            [navRow, navWrap].forEach(function (el) {
                if (!el || el === head) { return; }
                el.classList.add('lb-nav-white');
                var prevBg = el.style.backgroundColor;
                el.style.setProperty('background-color', '#ffffff', 'important');
                cleanups.push(function () {
                    el.classList.remove('lb-nav-white');
                    if (prevBg) { el.style.backgroundColor = prevBg; }
                    else { el.style.removeProperty('background-color'); }
                });
            });
        }
    }

    function setupCoupon(mainEl) {
        var btn = mainEl.querySelector('.js-lb-copy');
        var status = mainEl.querySelector('.js-lb-copy-status');
        if (!btn) { return; }
        var timer = null;
        function done() {
            btn.classList.add('is-copied');
            if (status) { status.textContent = 'Cupom copiado!'; }
            clearTimeout(timer);
            timer = setTimeout(function () {
                btn.classList.remove('is-copied');
                if (status) { status.textContent = ''; }
            }, 2400);
        }
        on(btn, 'click', function () {
            var code = btn.getAttribute('data-code') || 'BEMVINDA';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(done, function () { fallbackCopy(code, done); });
            } else {
                fallbackCopy(code, done);
            }
        }, false);
        cleanups.push(function () { clearTimeout(timer); });
    }

    function fallbackCopy(text, cb) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            cb();
        } catch (e) {}
    }

    function extractInstallment(variants, priceNum) {
        var maxCount = 0;
        var instValue = 0;
        if (variants && variants.length && variants[0].installments_data) {
            try {
                var data = typeof variants[0].installments_data === 'string'
                    ? JSON.parse(variants[0].installments_data)
                    : variants[0].installments_data;
                var provider = data['Nuvem Pago'] || data[Object.keys(data)[0]];
                if (provider) {
                    Object.keys(provider).forEach(function (k) {
                        var n = parseInt(k, 10);
                        var row = provider[k];
                        if (row && row.without_interests && n > maxCount) {
                            maxCount = n;
                            instValue = Number(row.installment_value);
                        }
                    });
                }
            } catch (e) {}
        }
        if (maxCount > 1 && instValue > 0) {
            return maxCount + 'x de ' + brl(instValue) + ' sem juros';
        }
        if (priceNum > 0) {
            return '6x de ' + brl(priceNum / 6) + ' sem juros';
        }
        return '';
    }

    function extractProducts(sectionSelector, seen, limit) {
        var sec = document.querySelector(sectionSelector);
        if (!sec) { return []; }
        var items = [];
        each(sec.querySelectorAll('.js-item-product'), function (el) {
            if (items.length >= limit) { return; }
            var box = el.querySelector('.js-product-container') || el;
            var variants = null;
            var rawVars = box.getAttribute('data-variants');
            if (rawVars) {
                try { variants = JSON.parse(rawVars); } catch (e) {}
            }
            var linkEl = el.querySelector('a.js-product-item-image-link-private, a.item-link, a[href*="/produtos/"]');
            var href = linkEl ? cleanUrl(linkEl.getAttribute('href')) : '';
            if (!href) { return; }

            var id = (variants && variants[0] && variants[0].product_id) ? String(variants[0].product_id) : href;
            if (seen[id]) { return; }

            var nameEl = el.querySelector('.js-item-name, .item-name');
            var name = nameEl ? nameEl.textContent.trim() : (linkEl.getAttribute('title') || '').trim();
            if (!name) { return; }

            var imgEl = el.querySelector('img.js-item-image, .item-image img');
            var imgUrl = '';
            if (imgEl) {
                imgUrl = pickSrcset(imgEl.getAttribute('data-srcset') || imgEl.getAttribute('srcset'), 640)
                    || cleanMediaUrl(imgEl.getAttribute('data-src'))
                    || cleanMediaUrl(imgEl.getAttribute('src'));
            }
            if (!imgUrl && variants && variants[0] && variants[0].image_url) {
                imgUrl = cleanMediaUrl(variants[0].image_url);
            }
            if (!imgUrl) { return; }

            var altEl = el.querySelector('img.item-image-secondary, img.js-product-item-secondary-image-private');
            var altUrl = altEl ? (pickSrcset(altEl.getAttribute('data-srcset') || altEl.getAttribute('srcset'), 640) || cleanMediaUrl(altEl.getAttribute('data-src'))) : '';
            if (altUrl === imgUrl) { altUrl = ''; }

            var priceEl = el.querySelector('.js-price-display, .item-price');
            var priceText = (variants && variants[0] && variants[0].price_short)
                || (priceEl ? priceEl.textContent.trim() : '');
            var priceNum = (variants && variants[0] && variants[0].price_number)
                ? Number(variants[0].price_number)
                : parsePriceText(priceText);
            if (!priceText && priceNum > 0) { priceText = brl(priceNum); }

            var swatches = [];
            var seenColors = {};
            each(el.querySelectorAll('.js-color-variant.item-colors-bullet'), function (sw) {
                var bg = sw.style && sw.style.background ? sw.style.background : (sw.getAttribute('style') || '');
                var title = sw.getAttribute('title') || sw.getAttribute('data-option') || '';
                if (!bg || seenColors[title || bg]) { return; }
                seenColors[title || bg] = true;
                swatches.push({ title: title, style: bg });
            });

            seen[id] = true;
            items.push({
                id: id,
                name: name,
                href: href,
                img: imgUrl,
                alt: altUrl,
                price: priceText,
                installment: extractInstallment(variants, priceNum),
                swatches: swatches
            });
        });
        return items;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function renderCard(p) {
        var swHtml = '';
        if (p.swatches.length) {
            var shown = p.swatches.slice(0, 5);
            swHtml = '<div class="lb-swatches" aria-label="Cores disponíveis">' + shown.map(function (s) {
                var st = s.style.indexOf(':') !== -1 ? s.style : ('background:' + s.style);
                return '<span class="lb-swatch" title="' + escapeHtml(s.title) + '" style="' + escapeHtml(st) + '"></span>';
            }).join('') + (p.swatches.length > 5 ? '<span class="lb-swatch-more">+' + (p.swatches.length - 5) + '</span>' : '') + '</div>';
        }
        return '<article class="lb-card' + (p.alt ? ' has-alt' : '') + '">'
            + '<a class="lb-card-media" href="' + escapeHtml(p.href) + '">'
            + '<img src="' + escapeHtml(p.img) + '" alt="' + escapeHtml(p.name) + '" width="640" height="800" loading="lazy" decoding="async">'
            + (p.alt ? '<img class="lb-card-alt" src="' + escapeHtml(p.alt) + '" alt="" aria-hidden="true" width="640" height="800" loading="lazy" decoding="async">' : '')
            + '</a>'
            + '<div class="lb-card-body">'
            + swHtml
            + '<a class="lb-card-name" href="' + escapeHtml(p.href) + '">' + escapeHtml(p.name) + '</a>'
            + (p.installment ? '<p class="lb-card-inst">' + escapeHtml(p.installment) + '</p>' : '')
            + (p.price ? '<p class="lb-card-price">' + escapeHtml(p.price) + '</p>' : '')
            + '</div></article>';
    }

    function setupShelves(mainEl) {
        var seen = {};
        var config = [
            { key: 'best', sel: 'section[data-store="home-products-best-seller"]', limit: MAX_PER_SHELF },
            { key: 'new', sel: 'section[data-store="home-products-new"]', limit: MAX_PER_SHELF },
            { key: 'jeans', sel: 'section[data-store="home-products-featured"]', limit: MAX_PER_SHELF }
        ];
        config.forEach(function (cfg) {
            var products = extractProducts(cfg.sel, seen, cfg.limit);
            var section = mainEl.querySelector('[data-lb-shelf="' + cfg.key + '"]');
            var grid = mainEl.querySelector('.js-lb-grid[data-shelf="' + cfg.key + '"]');
            if (!section || !grid) { return; }
            if (!products.length) {
                section.style.display = 'none';
                return;
            }
            grid.innerHTML = products.map(renderCard).join('');
            if (products.length % 2 === 1 && products.length >= 3) {
                grid.classList.add('is-odd');
            }
            if (products.length === 3 || products.length === 6) {
                grid.classList.add('is-cols-3');
            }
        });
    }

    function setupReviews(mainEl) {
        var track = mainEl.querySelector('.js-lb-reviews-track');
        var dotsWrap = mainEl.querySelector('.js-lb-reviews-dots');
        if (!track || !dotsWrap) { return; }
        var cards = track.children;
        var dots = dotsWrap.children;
        if (cards.length < 2) { return; }

        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function mark(idx) {
            each(dots, function (d, j) { d.classList.toggle('is-on', j === idx); });
        }
        each(dots, function (d, j) {
            on(d, 'click', function () {
                var target = cards[j];
                if (!target) { return; }
                track.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
                mark(j);
            }, false);
        });
        var settle = null;
        on(track, 'scroll', function () {
            clearTimeout(settle);
            settle = setTimeout(function () {
                var step = cards[1].offsetLeft - cards[0].offsetLeft;
                if (!(step > 0)) { return; }
                var idx = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step)));
                mark(idx);
            }, 90);
        }, false);
        cleanups.push(function () { clearTimeout(settle); });
    }

    function setupMotion(mainEl) {
        /* Mobile sticky header lifts with a soft shadow once the page scrolls (state, not decoration) */
        var ticking = false;
        function onScroll() {
            if (ticking) { return; }
            ticking = true;
            requestAnimationFrame(function () {
                root.classList.toggle('lb-scrolled', window.scrollY > 8);
                ticking = false;
            });
        }
        on(window, 'scroll', onScroll, { passive: true });
        onScroll();

        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !('IntersectionObserver' in window)) { return; }
        each(mainEl.querySelectorAll('.lb-sec-head'), function (h) { h.setAttribute('data-rv', ''); });
        var targets = mainEl.querySelectorAll('[data-rv]');
        each(targets, function (t) {
            /* Index children so lists stagger; cap the total delay */
            var i = 0;
            each(t.querySelectorAll(':scope > *'), function (c) {
                c.style.setProperty('--i', String(Math.min(i, 6)));
                i++;
            });
        });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('is-in');
                    io.unobserve(en.target);
                    if (en.target.classList.contains('lb-metrics')) { countUp(en.target); }
                }
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
        each(targets, function (t) { io.observe(t); });
        cleanups.push(function () {
            io.disconnect();
            each(targets, function (t) { t.classList.remove('is-in'); });
        });
        root.classList.add('lb-motion');
    }

    /* Counts only the percentage up; "0" and the year stay as written */
    function countUp(metrics) {
        each(metrics.querySelectorAll('dt'), function (dt) {
            var m = dt.textContent.match(/^(\d+)%$/);
            if (!m) { return; }
            var end = parseInt(m[1], 10);
            var t0 = null;
            var dur = 1300;
            function frame(t) {
                if (!dt.isConnected) { return; }
                if (t0 === null) { t0 = t; }
                var p = Math.min(1, (t - t0) / dur);
                dt.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + '%';
                if (p < 1) { requestAnimationFrame(frame); }
            }
            requestAnimationFrame(frame);
        });
    }

    function setupNewsletterAndFooter(mainEl) {
        var slot = mainEl.querySelector('.js-lb-news-slot');
        var nativeNews = document.querySelector('.js-footer .js-newsletter, .js-footer [data-store="newsletter-form"]');
        if (slot && nativeNews) {
            var origParent = nativeNews.parentNode;
            var origNext = nativeNews.nextSibling;
            var submit = nativeNews.querySelector('input[type="submit"], button[type="submit"]');
            var origSubmitVal = submit ? (submit.tagName === 'INPUT' ? submit.value : submit.textContent) : '';
            if (submit) {
                if (submit.tagName === 'INPUT') { submit.value = 'Quero meus 10% off'; }
                else { submit.textContent = 'Quero meus 10% off'; }
            }
            var origCol = origParent && origParent.closest ? origParent.closest('[class*="col-"], .newsletter-container') : null;
            slot.appendChild(nativeNews);
            if (origCol && !origCol.textContent.trim()) {
                origCol.classList.add('lb-footer-news-moved');
            }
            cleanups.push(function () {
                if (origParent) { origParent.insertBefore(nativeNews, origNext); }
                if (origCol) { origCol.classList.remove('lb-footer-news-moved'); }
                if (submit) {
                    if (submit.tagName === 'INPUT') { submit.value = origSubmitVal; }
                    else { submit.textContent = origSubmitVal; }
                }
            });
        }

        /* Fix 'UNICA' typo in footer 'Sobre nós' */
        var footer = document.querySelector('.js-footer');
        if (footer) {
            each(footer.querySelectorAll('p, div'), function (el) {
                if (el.children.length === 0 && el.textContent.indexOf('UNICA.') !== -1) {
                    var orig = el.textContent;
                    el.textContent = orig.replace('UNICA.', 'ÚNICA.');
                    cleanups.push(function () { el.textContent = orig; });
                }
            });
        }
    }

    function unmount() {
        cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
        added.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
        CLASSES.forEach(function (c) { root.classList.remove(c); });
        listeners = []; added = []; cleanups = [];
        delete window.lbHome;
    }

    function mount() {
        var homeContainer = document.querySelector('.js-home-sections-container');
        var head = document.querySelector('header.js-head-main');
        if (!homeContainer || !head) { throw new Error('home container or header not found'); }

        var style = document.createElement('style');
        style.id = 'lb-home-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        added.push(style);

        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = FONTS;
        document.head.appendChild(font);
        added.push(font);

        insert(head.parentNode, head, HTML_TOPBAR);
        var mainNodes = insert(homeContainer.parentNode, homeContainer, HTML_MAIN);
        var mainEl = mainNodes[0];

        setupHeader();
        setupHero(mainEl);
        setupCoupon(mainEl);
        setupShelves(mainEl);
        setupReviews(mainEl);
        setupNewsletterAndFooter(mainEl);

        root.classList.add('lb-on', 'lb-home');
        setupMotion(mainEl);
        window.lbHome = { unmount: unmount };
    }

    function start() {
        if (document.getElementById('lb-home-css')) { reveal(); return; }
        if (!isHome()) { reveal(); return; }
        try {
            mount();
        } catch (err) {
            console.error('[Let\'s Be · Home] layout disabled, showing the original page:', err);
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
