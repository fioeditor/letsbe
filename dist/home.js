(function () {
    'use strict';

    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/letsbe@1/assets";
    var CSS = ".lb-home {\n--lb-bg: #ffffff;\n--lb-ivory: #faf8f5;\n--lb-sand: #f5f1eb;\n--lb-line: #e7e2da;\n--lb-ink: #181818;\n--lb-soft: #5f5a53;\n--lb-gold: #c8a96e;\n--lb-bronze: #7a5c2e;\n--lb-serif: \"Fraunces\", Georgia, serif;\n--lb-sans: \"Outfit\", -apple-system, BlinkMacSystemFont, sans-serif;\n--lb-ease: cubic-bezier(.2, .7, .2, 1);\n--nav-desktop-background: #ffffff;\n--nav-desktop-foreground: #181818;\n--nav-desktop-hover: #f5f1eb;\noverflow-x: clip;\n}\n.lb-home ::selection { background: var(--lb-line); color: var(--lb-ink); }\n.lb-home body { background: var(--lb-bg); color: var(--lb-ink); overflow-x: clip; }\n.lb-home .js-adbar,\n.lb-home .js-home-sections-container { display: none !important; }\n.lb-home .lb-wrap { max-width: 1240px; margin: 0 auto; padding: 0 16px; }\n.lb-home .lb-ico { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.lb-home .lb-ico-xs { width: 15px; height: 15px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }\n.lb-home .lb-home-main a:focus-visible,\n.lb-home .lb-home-main button:focus-visible,\n.lb-home .lb-search-toggle:focus-visible,\n.lb-home .lb-topbar a:focus-visible {\noutline: 2px solid var(--lb-ink);\noutline-offset: 2px;\n}\n.lb-topbar {\nbackground: var(--lb-ink);\ncolor: var(--lb-sand);\npadding: 8px 0;\nfont-family: var(--lb-sans);\nfont-size: 12px;\nline-height: 1.45;\ntext-align: center;\n}\n.lb-topbar-text {\nmargin: 0;\ndisplay: flex;\nflex-wrap: wrap;\nalign-items: center;\njustify-content: center;\ngap: 2px 8px;\n}\n.lb-topbar .lb-sep { opacity: .45; }\n.lb-topbar-gift { color: var(--lb-gold); font-weight: 500; }\n.lb-home header.js-head-main {\nbackground: var(--lb-bg) !important;\nborder-bottom: 1px solid var(--lb-line);\nbox-shadow: none !important;\n}\n.lb-home header.js-head-main .row-logo-search { align-items: center; }\n.lb-search-toggle {\ndisplay: inline-flex;\nalign-items: center;\njustify-content: center;\nwidth: 44px;\nheight: 44px;\npadding: 0;\nborder: 0;\nbackground: transparent;\ncolor: var(--lb-ink);\ncursor: pointer;\nborder-radius: 50%;\ntransition: background-color .2s var(--lb-ease);\n}\n.lb-search-toggle:hover { background: var(--lb-sand); }\n.lb-search-toggle .lb-ico { width: 21px; height: 21px; }\n.lb-home.lb-search-open .lb-search-toggle { background: var(--lb-sand); }\n@media (max-width: 767px) {\n.lb-home header.js-head-main {\nposition: sticky;\ntop: 0;\nz-index: 900;\npadding: 4px 0 !important;\n}\n.lb-home header.js-head-main .container-fluid,\n.lb-home header.js-head-main .container { padding-top: 0 !important; padding-bottom: 0 !important; }\n.lb-home header.js-head-main .logo-img-container { padding: 4px 0 !important; }\n.lb-home header.js-head-main .logo-img { max-height: 28px !important; width: auto !important; }\n.lb-home header.js-head-main .btn-hamburger { min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; justify-content: center; }\n.lb-home header.js-head-main .lb-head-right {\ndisplay: flex !important;\nalign-items: center;\njustify-content: flex-end;\ngap: 2px;\n}\n.lb-home header.js-head-main .js-cart-summary { display: inline-flex; align-items: center; }\n.lb-home header.js-head-main .js-cart-link {\nmin-width: 44px;\nmin-height: 44px;\ndisplay: inline-flex !important;\nalign-items: center;\njustify-content: center;\n}\n.lb-home:not(.lb-search-open) header.js-head-main .search-mobile,\n.lb-home:not(.lb-search-open) header.js-head-main .lb-search-host { display: none !important; }\n.lb-home.lb-search-open header.js-head-main .search-mobile,\n.lb-home.lb-search-open header.js-head-main .lb-search-host {\ndisplay: block !important;\npadding: 8px 16px 12px !important;\nborder-top: 1px solid var(--lb-line);\nbackground: var(--lb-bg);\n}\n.lb-home header.js-head-main .js-search-form { margin: 0 !important; }\n.lb-home header.js-head-main .js-search-input {\nheight: 44px;\nborder-radius: 8px !important;\nborder-color: var(--lb-line) !important;\nbackground: var(--lb-ivory) !important;\nfont-size: 15px;\n}\n}\n@media (min-width: 768px) {\n.lb-search-toggle { display: none !important; }\n.lb-home header.js-head-main .nav-desktop,\n.lb-home header.js-head-main .nav-desktop-container,\n.lb-home header.js-head-main .section-nav-desktop,\n.lb-home header.js-head-main .nav-desktop-background,\n.lb-home header.js-head-main .nav-row,\n.lb-home header.js-head-main .head-nav-desktop {\nbackground: var(--lb-bg) !important;\nbackground-color: var(--lb-bg) !important;\n}\n.lb-home header.js-head-main .nav-desktop { border-top: 1px solid var(--lb-line); }\n.lb-home .js-nav-desktop-list > li > a,\n.lb-home .js-nav-desktop-list > .nav-item > a,\n.lb-home .js-nav-desktop-list > li > .nav-item-container > a,\n.lb-home .js-nav-desktop-list .nav-list-link,\n.lb-home .js-nav-desktop-list .desktop-list-subitems-toggle {\ncolor: var(--lb-ink) !important;\nfont-weight: 400;\nfont-size: 13.5px;\nletter-spacing: .02em;\n}\n.lb-home .js-nav-desktop-list > li:hover > a,\n.lb-home .js-nav-desktop-list > .nav-item:hover > a,\n.lb-home .js-nav-desktop-list > li:hover > .nav-item-container > a {\nbackground: transparent !important;\ncolor: var(--lb-bronze) !important;\n}\n.lb-home .js-nav-desktop-list .nav-list-arrow svg,\n.lb-home .js-nav-desktop-list .icon-inline { fill: var(--lb-ink) !important; color: var(--lb-ink) !important; }\n.lb-home .js-head-main .js-search-input,\n.lb-home .js-head-fixed .js-search-input {\nborder-radius: 999px !important;\nborder-color: var(--lb-line) !important;\nbackground: var(--lb-ivory) !important;\nfont-size: 14px;\n}\n}\n.lb-hero {\nposition: relative;\nwidth: 100%;\noverflow: hidden;\nbackground: var(--lb-sand);\naspect-ratio: 4 / 5;\nmax-height: 540px;\n}\n.lb-hero-picture,\n.lb-hero-img {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\n}\n.lb-hero-img {\nobject-fit: cover;\nobject-position: 50% 20%;\n}\n.lb-hero-scrim {\nposition: absolute;\ninset: 0;\npointer-events: none;\nbackground: linear-gradient(180deg, rgba(24, 24, 24, 0) 40%, rgba(24, 24, 24, .52) 72%, rgba(24, 24, 24, .78) 100%);\n}\n.lb-hero-inner {\nposition: absolute;\ninset: 0;\ndisplay: flex;\nalign-items: flex-end;\npadding: 18px 0;\n}\n.lb-hero-inner > .lb-wrap { width: 100%; }\n.lb-hero-copy { max-width: 520px; color: #ffffff; }\n.lb-hero-copy h1 {\nfont-family: var(--lb-serif);\nfont-size: clamp(26px, 6.9vw, 48px);\nfont-weight: 400;\nline-height: 1.08;\nletter-spacing: -.015em;\ncolor: inherit;\ntext-transform: none;\ntext-wrap: balance;\nmargin: 0 0 16px;\n}\n.lb-hero-actions {\ndisplay: grid;\ngrid-template-columns: 1fr 1fr;\ngap: 10px;\n}\n.lb-home .lb-btn {\ndisplay: inline-flex;\nalign-items: center;\njustify-content: center;\ngap: 8px;\nmin-height: 46px;\npadding: 0 20px;\nborder-radius: 6px;\nfont-family: var(--lb-sans);\nfont-size: 14.5px;\nfont-weight: 500;\nletter-spacing: .01em;\ntext-decoration: none;\ncursor: pointer;\nborder: 1px solid transparent;\ntransition: background-color .2s var(--lb-ease), color .2s var(--lb-ease), border-color .2s var(--lb-ease), transform .18s var(--lb-ease);\n}\n.lb-home .lb-btn:active { transform: scale(.98); }\n.lb-home .lb-btn-hero-primary { background: #ffffff; color: var(--lb-ink); }\n.lb-home .lb-btn-hero-primary:hover { background: var(--lb-sand); color: var(--lb-ink); }\n.lb-home .lb-btn-hero-secondary {\nbackground: rgba(24, 24, 24, .34);\nborder: 1px solid rgba(255, 255, 255, .85) !important;\ncolor: #ffffff;\n-webkit-backdrop-filter: blur(8px);\nbackdrop-filter: blur(8px);\n}\n.lb-home .lb-btn-hero-secondary:hover { background: rgba(24, 24, 24, .58); color: #ffffff; }\n.lb-home .lb-btn-dark { background: var(--lb-ink); color: #ffffff; }\n.lb-home .lb-btn-dark:hover { background: #000000; color: #ffffff; }\n.lb-home .lb-btn-light { background: #ffffff; color: var(--lb-ink); }\n.lb-home .lb-btn-light:hover { background: var(--lb-sand); color: var(--lb-ink); }\n.lb-home .lb-btn-outline { background: transparent; border: 1px solid var(--lb-ink) !important; color: var(--lb-ink); }\n.lb-home .lb-btn-outline:hover { background: var(--lb-ink); color: #ffffff; }\n.lb-text-link {\ndisplay: inline-flex;\nalign-items: center;\ngap: 5px;\nfont-size: 14px;\nfont-weight: 500;\ncolor: var(--lb-ink);\ntext-decoration: underline;\ntext-underline-offset: 4px;\ntext-decoration-thickness: 1px;\nwhite-space: nowrap;\ntransition: color .2s var(--lb-ease);\n}\n.lb-text-link:hover { color: var(--lb-bronze); }\n.lb-coupon-bar {\nbackground: var(--lb-sand);\nborder-bottom: 1px solid var(--lb-line);\npadding: 8px 0;\n}\n.lb-coupon-inner {\ndisplay: flex;\nflex-wrap: wrap;\nalign-items: center;\njustify-content: center;\ngap: 4px 10px;\nfont-size: 12.5px;\nline-height: 1.35;\ncolor: var(--lb-ink);\n}\n.lb-coupon-lead {\ndisplay: inline-flex;\nalign-items: center;\ngap: 6px;\n}\n.lb-coupon-lead p { margin: 0; }\n.lb-coupon-lead .lb-ico { width: 16px; height: 16px; color: var(--lb-bronze); }\n.lb-code-btn {\ndisplay: inline-flex;\nalign-items: center;\ngap: 4px;\nmargin: 0 2px;\npadding: 2px 8px;\nmin-height: 28px;\nborder-radius: 5px;\nborder: 1px dashed var(--lb-bronze);\nbackground: var(--lb-bg);\ncolor: var(--lb-ink);\nfont: inherit;\nfont-size: 12px;\nfont-weight: 600;\nletter-spacing: .05em;\ncursor: pointer;\ntransition: background-color .2s var(--lb-ease), color .2s var(--lb-ease), border-color .2s var(--lb-ease);\n}\n.lb-code-btn:hover { background: var(--lb-ink); color: #ffffff; border-color: var(--lb-ink); }\n.lb-code-btn.is-copied { background: var(--lb-ink); color: var(--lb-gold); border-color: var(--lb-ink); border-style: solid; }\n.lb-copy-status {\nfont-size: 12px;\nfont-weight: 500;\ncolor: var(--lb-bronze);\n}\n.lb-copy-status:empty { display: none; }\n.lb-coupon-link { font-size: 13px; }\n@media (max-width: 520px) { .lb-coupon-link { display: none; } }\n.lb-cats {\nbackground: var(--lb-bg);\npadding: 16px 0 8px;\n}\n.lb-cats-list {\nlist-style: none;\nmargin: 0 -16px;\npadding: 4px 16px;\ndisplay: flex;\ngap: 8px;\noverflow-x: auto;\noverscroll-behavior-x: contain;\nscrollbar-width: none;\n}\n.lb-cats-list::-webkit-scrollbar { display: none; }\n.lb-cats-list li { flex: none; }\n.lb-cats-list a {\ndisplay: inline-flex;\nalign-items: center;\nmin-height: 44px;\npadding: 0 18px;\nborder-radius: 999px;\nborder: 1px solid var(--lb-line);\nbackground: var(--lb-ivory);\ncolor: var(--lb-ink);\nfont-size: 14px;\nfont-weight: 500;\ntext-decoration: none;\nwhite-space: nowrap;\ntransition: background-color .2s var(--lb-ease), border-color .2s var(--lb-ease), color .2s var(--lb-ease);\n}\n.lb-cats-list a:hover {\nbackground: var(--lb-ink);\nborder-color: var(--lb-ink);\ncolor: #ffffff;\n}\n.lb-sec { padding: 40px 0; scroll-margin-top: 84px; }\n.lb-sec-border { border-top: 1px solid var(--lb-line); }\n.lb-sec-warm { background: var(--lb-ivory); border-top: 1px solid var(--lb-line); }\n.lb-sec-head {\ndisplay: flex;\nalign-items: flex-end;\njustify-content: space-between;\ngap: 16px;\nmargin-bottom: 20px;\n}\n.lb-home-main h2 {\nfont-family: var(--lb-serif);\nfont-size: clamp(25px, 5.8vw, 36px);\nfont-weight: 400;\nline-height: 1.14;\nletter-spacing: -.015em;\ncolor: var(--lb-ink);\ntext-transform: none;\ntext-wrap: balance;\nmargin: 0;\n}\n.lb-sec-sub {\nmargin: 6px 0 0;\nfont-size: 14.5px;\nline-height: 1.45;\ncolor: var(--lb-soft);\n}\n.lb-sec-foot { margin-top: 24px; text-align: center; }\n.lb-sec-foot .lb-btn { width: 100%; }\n.lb-grid {\ndisplay: grid;\ngrid-template-columns: repeat(2, minmax(0, 1fr));\ngap: 22px 12px;\n}\n.lb-card {\ndisplay: flex;\nflex-direction: column;\nmin-width: 0;\n}\n.lb-card-media {\nposition: relative;\ndisplay: block;\noverflow: hidden;\nborder-radius: 10px;\nbackground: var(--lb-sand);\naspect-ratio: 4 / 5;\n}\n.lb-card-media img {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\nobject-fit: cover;\nobject-position: 50% 18%;\ntransition: transform .7s var(--lb-ease);\n}\n.lb-card:hover .lb-card-media img { transform: scale(1.035); }\n.lb-card-body {\ndisplay: flex;\nflex-direction: column;\ngap: 4px;\npadding-top: 10px;\n}\n.lb-swatches {\ndisplay: flex;\nalign-items: center;\ngap: 5px;\nmin-height: 14px;\nmargin-bottom: 2px;\n}\n.lb-swatch {\nwidth: 12px;\nheight: 12px;\nborder-radius: 50%;\nbox-shadow: inset 0 0 0 1px rgba(24, 24, 24, .18);\nflex: none;\n}\n.lb-swatch-more {\nfont-size: 11px;\ncolor: var(--lb-soft);\nline-height: 1;\n}\n.lb-card-name {\nfont-size: 14px;\nfont-weight: 400;\nline-height: 1.35;\ncolor: var(--lb-ink);\ntext-decoration: none;\ndisplay: -webkit-box;\n-webkit-line-clamp: 2;\n-webkit-box-orient: vertical;\noverflow: hidden;\n}\n.lb-card-name:hover { text-decoration: underline; text-underline-offset: 3px; }\n.lb-card-inst {\nmargin: 2px 0 0;\nfont-size: 14px;\nfont-weight: 600;\nline-height: 1.3;\ncolor: var(--lb-ink);\nfont-variant-numeric: tabular-nums;\n}\n.lb-card-price {\nmargin: 0;\nfont-size: 13px;\nfont-weight: 400;\nline-height: 1.3;\ncolor: var(--lb-soft);\nfont-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n.lb-grid.is-odd .lb-card:first-child { grid-column: 1 / -1; }\n.lb-grid.is-odd .lb-card:first-child .lb-card-media { aspect-ratio: 4 / 5; max-height: 430px; background: #ffffff; border: 1px solid var(--lb-line); }\n.lb-grid.is-odd .lb-card:first-child .lb-card-media img { object-fit: contain; object-position: 50% 50%; }\n.lb-grid.is-odd .lb-card:first-child .lb-card-name { font-size: 16px; }\n.lb-grid.is-odd .lb-card:first-child .lb-card-inst { font-size: 15.5px; }\n}\n[data-lb-shelf=\"jeans\"] .lb-card-media { background: #ffffff; border: 1px solid var(--lb-line); }\n[data-lb-shelf=\"jeans\"] .lb-card-media img { object-fit: contain; object-position: 50% 50%; }\n.lb-craft {\nbackground: var(--lb-sand);\npadding: 48px 0;\n}\n.lb-craft-split {\ndisplay: grid;\ngap: 28px;\nalign-items: center;\n}\n.lb-craft-media {\noverflow: hidden;\nborder-radius: 12px;\nbackground: var(--lb-line);\naspect-ratio: 4 / 5;\n}\n.lb-craft-media img {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\nobject-fit: cover;\n}\n.lb-craft-lead {\nmargin: 14px 0 28px;\nfont-size: 15.5px;\nline-height: 1.6;\ncolor: var(--lb-soft);\nmax-width: 52ch;\n}\n.lb-metrics {\ndisplay: grid;\ngrid-template-columns: repeat(3, minmax(0, 1fr));\ngap: 14px;\nposition: relative;\nmargin: 0 0 28px;\npadding: 22px 0 0;\n}\n.lb-metrics dt {\nfont-family: var(--lb-serif);\nfont-size: clamp(26px, 6.5vw, 40px);\nfont-weight: 400;\nline-height: 1.05;\ncolor: var(--lb-ink);\nfont-variant-numeric: tabular-nums;\nmargin: 0 0 6px;\n}\n.lb-metrics dd {\nmargin: 0;\nfont-size: 13px;\nline-height: 1.35;\ncolor: var(--lb-soft);\n}\n.lb-craft-body .lb-btn { width: 100%; }\n.lb-reviews {\nbackground: var(--lb-bg);\n}\n.lb-reviews-track {\ndisplay: grid;\ngrid-auto-flow: column;\ngrid-auto-columns: 84%;\ngap: 12px;\nmargin: 0 -16px;\npadding: 0 16px 4px;\noverflow-x: auto;\noverscroll-behavior-x: contain;\nscroll-snap-type: x mandatory;\nscroll-padding-left: 16px;\nscrollbar-width: none;\n}\n.lb-reviews-track::-webkit-scrollbar { display: none; }\n.lb-review-card {\nmargin: 0;\nscroll-snap-align: start;\noverflow: hidden;\nborder-radius: 12px;\nborder: 1px solid var(--lb-line);\nbackground: var(--lb-sand);\naspect-ratio: 4 / 5;\n}\n.lb-review-card img {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\nobject-fit: cover;\n}\n.lb-dots {\ndisplay: flex;\njustify-content: center;\ngap: 6px;\nmargin-top: 16px;\n}\n.lb-dot {\nposition: relative;\nwidth: 18px;\nheight: 4px;\npadding: 0;\nborder: 0;\nborder-radius: 99px;\nbackground: var(--lb-line);\ncursor: pointer;\ntransition: width .3s var(--lb-ease), background-color .3s var(--lb-ease);\n}\n.lb-dot::before { content: \"\"; position: absolute; inset: -12px -4px; }\n.lb-dot.is-on { width: 32px; background: var(--lb-ink); }\n.lb-newsletter {\nbackground: var(--lb-sand);\nborder-top: 1px solid var(--lb-line);\npadding: 48px 0;\n}\n.lb-news-box {\nmax-width: 560px;\nmargin: 0 auto;\ntext-align: center;\n}\n.lb-news-lead {\nmargin: 10px 0 24px;\nfont-size: 15px;\nline-height: 1.55;\ncolor: var(--lb-soft);\n}\n.lb-news-lead strong { color: var(--lb-ink); font-weight: 600; letter-spacing: .04em; }\n.lb-news-slot .js-newsletter,\n.lb-news-slot .newsletter { margin: 0 !important; padding: 0 !important; background: transparent !important; }\n.lb-news-slot .h4,\n.lb-news-slot h4 { display: none !important; }\n.lb-news-slot form {\ndisplay: grid;\ngap: 10px;\ntext-align: left;\n}\n.lb-news-slot .form-group { margin: 0 !important; }\n.lb-news-slot input[type=\"text\"],\n.lb-news-slot input[type=\"email\"] {\nwidth: 100%;\nheight: 48px;\npadding: 0 14px;\nborder-radius: 6px !important;\nborder: 1px solid #d9d2c7 !important;\nbackground: var(--lb-bg) !important;\ncolor: var(--lb-ink) !important;\nfont-family: var(--lb-sans);\nfont-size: 15px;\n}\n.lb-news-slot input[type=\"text\"]:focus,\n.lb-news-slot input[type=\"email\"]:focus {\nborder-color: var(--lb-ink) !important;\noutline: none;\n}\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] {\nwidth: 100%;\nmin-height: 48px;\nborder-radius: 6px !important;\nborder: 0 !important;\nbackground: var(--lb-ink) !important;\ncolor: #ffffff !important;\nfont-family: var(--lb-sans);\nfont-size: 15px;\nfont-weight: 500;\nletter-spacing: .01em;\ntext-transform: none !important;\ncursor: pointer;\ntransition: background-color .2s var(--lb-ease);\n}\n.lb-news-slot input[type=\"submit\"]:hover,\n.lb-news-slot button[type=\"submit\"]:hover { background: #000000 !important; }\n.lb-home .js-footer .lb-footer-news-moved { display: none !important; }\n.lb-home .js-notification-cookie-banner {\nleft: 12px !important;\nright: 12px !important;\nbottom: 12px !important;\nwidth: auto !important;\nmax-width: 640px;\nmargin: 0 auto !important;\npadding: 8px 12px !important;\nborder-radius: 10px !important;\nborder: 1px solid var(--lb-line) !important;\nbackground: rgba(255, 255, 255, .96) !important;\nbox-shadow: 0 10px 28px rgba(24, 24, 24, .12) !important;\n-webkit-backdrop-filter: blur(8px);\nbackdrop-filter: blur(8px);\nz-index: 950 !important;\ndisplay: flex !important;\nflex-direction: row !important;\nflex-wrap: nowrap !important;\nalign-items: center !important;\njustify-content: space-between !important;\ngap: 10px !important;\ntext-align: left !important;\n}\n.lb-home .js-notification-cookie-banner > div,\n.lb-home .js-notification-cookie-banner .container,\n.lb-home .js-notification-cookie-banner .row {\ndisplay: flex !important;\nflex-direction: row !important;\nflex-wrap: nowrap !important;\nalign-items: center !important;\njustify-content: space-between !important;\ngap: 10px !important;\nwidth: 100% !important;\nmargin: 0 !important;\npadding: 0 !important;\n}\n.lb-home .js-notification-cookie-banner [class*=\"col-\"],\n.lb-home .js-notification-cookie-banner p,\n.lb-home .js-notification-cookie-banner span {\nwidth: auto !important;\nmax-width: none !important;\npadding: 0 !important;\nmargin: 0 !important;\nfont-size: 11.5px !important;\nline-height: 1.3 !important;\n}\n.lb-home .js-notification-cookie-banner .btn,\n.lb-home .js-notification-cookie-banner .js-acknowledge-cookies {\nflex: none !important;\nmin-height: 32px !important;\npadding: 5px 12px !important;\nmargin: 0 !important;\nborder-radius: 6px !important;\nfont-size: 11.5px !important;\nwhite-space: nowrap !important;\n}\n@media (min-width: 768px) {\n.lb-home .lb-wrap { padding: 0 32px; }\n.lb-topbar { font-size: 12.5px; padding: 9px 0; }\n.lb-hero {\naspect-ratio: 21 / 9;\nmax-height: 600px;\nmin-height: 440px;\n}\n.lb-hero-img { object-position: 60% 20%; }\n.lb-hero-inner { align-items: center; padding: 40px 0; }\n.lb-hero-copy { max-width: 540px; }\n.lb-hero-copy h1 { margin-bottom: 24px; }\n.lb-hero-actions {\ndisplay: flex;\nflex-wrap: wrap;\ngap: 12px;\n}\n.lb-hero-actions .lb-btn { min-width: 158px; padding: 0 26px; }\n.lb-hero.lb-hero--editorial .lb-hero-scrim {\nbackground: linear-gradient(90deg, rgba(250, 248, 245, .72) 0%, rgba(250, 248, 245, .32) 45%, rgba(250, 248, 245, 0) 68%);\n}\n.lb-hero.lb-hero--editorial .lb-hero-copy { color: var(--lb-ink); }\n.lb-home .lb-hero.lb-hero--editorial .lb-btn-hero-primary { background: var(--lb-ink); color: #ffffff; }\n.lb-home .lb-hero.lb-hero--editorial .lb-btn-hero-primary:hover { background: #000000; color: #ffffff; }\n.lb-home .lb-hero.lb-hero--editorial .lb-btn-hero-secondary {\nbackground: rgba(255, 255, 255, .72);\nborder: 1px solid var(--lb-ink) !important;\ncolor: var(--lb-ink);\n}\n.lb-home .lb-hero.lb-hero--editorial .lb-btn-hero-secondary:hover { background: var(--lb-ink); color: #ffffff; }\n.lb-hero.lb-hero--custom .lb-hero-scrim {\nbackground: linear-gradient(90deg, rgba(24, 24, 24, .74) 0%, rgba(24, 24, 24, .42) 46%, rgba(24, 24, 24, .08) 76%);\n}\n.lb-cats { padding: 26px 0 8px; }\n.lb-cats-list {\nmargin: 0;\npadding: 0;\njustify-content: center;\nflex-wrap: wrap;\noverflow: visible;\ngap: 10px;\n}\n.lb-sec { padding: 72px 0; }\n.lb-sec-head { margin-bottom: 28px; }\n.lb-sec-foot { margin-top: 32px; }\n.lb-sec-foot .lb-btn { width: auto; min-width: 240px; }\n.lb-grid {\ngrid-template-columns: repeat(4, minmax(0, 1fr));\ngap: 32px 22px;\n}\n.lb-grid.is-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.lb-card-name { font-size: 15px; }\n.lb-card-inst { font-size: 14.5px; }\n.lb-craft { padding: 80px 0; }\n.lb-craft-split {\ngrid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);\ngap: 64px;\n}\n.lb-craft-media { max-height: 600px; }\n.lb-craft-body .lb-btn { width: auto; padding: 0 28px; }\n.lb-reviews-track {\ngrid-auto-flow: row;\ngrid-template-columns: repeat(4, minmax(0, 1fr));\ngrid-auto-columns: auto;\ngap: 20px;\nmargin: 0;\npadding: 0;\noverflow: visible;\n}\n.lb-dots { display: none; }\n.lb-newsletter { padding: 76px 0; }\n.lb-news-slot form {\ngrid-template-columns: 1fr 1fr;\ngap: 12px;\n}\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] { grid-column: 1 / -1; }\n}\n@media (prefers-reduced-motion: reduce) {\n.lb-home .lb-btn,\n.lb-home .lb-card-media img,\n.lb-home .lb-cats-list a,\n.lb-home .lb-code-btn,\n.lb-home .lb-search-toggle,\n.lb-home .lb-dot,\n.lb-home .lb-text-link { transition: none !important; transform: none !important; }\n}\n.lb-home { --lb-out: cubic-bezier(.16, 1, .3, 1); --lb-sew: cubic-bezier(.65, 0, .35, 1); --lb-stitch-c: rgba(122, 92, 46, .62); }\n.lb-stitch,\n.lb-rail-stitch {\ndisplay: block;\nheight: 2px;\nbackground: repeating-linear-gradient(90deg, var(--lb-stitch-c) 0 8px, transparent 8px 14px);\nborder-radius: 2px;\n}\n.lb-metrics .lb-stitch { position: absolute; top: 0; left: 0; right: 0; }\n@keyframes lb-hero-settle { from { transform: scale(1.07); } to { transform: none; } }\n@keyframes lb-hero-rise { from { opacity: 0; transform: translateY(22px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }\n@keyframes lb-fade-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n.lb-hero-img { animation: lb-hero-settle 1.8s var(--lb-out) both; }\n.lb-hero-copy h1 { animation: lb-hero-rise .95s var(--lb-out) .15s both; }\n.lb-hero-actions { animation: lb-fade-up .8s var(--lb-out) .5s both; }\n.lb-home .lb-btn .lb-ico-xs { transition: transform .3s var(--lb-out); }\n.lb-home .lb-btn:hover .lb-ico-xs,\n.lb-home .lb-text-link:hover .lb-ico-xs { transform: translateX(3px); }\n.lb-home .lb-text-link .lb-ico-xs { transition: transform .3s var(--lb-out); }\n.lb-card-media .lb-card-alt {\nposition: absolute;\ninset: 0;\nopacity: 0;\ntransition: opacity .55s var(--lb-out), transform .9s var(--lb-out);\n}\n@media (hover: hover) {\n.lb-card:hover .lb-card-media .lb-card-alt { opacity: 1; }\n.lb-card.has-alt:hover .lb-card-media img:first-child { transform: none; }\n}\n.lb-card-media img { transition: transform .9s var(--lb-out); }\n.lb-card-inst { transition: color .2s var(--lb-ease); }\n.lb-card:hover .lb-card-inst { color: var(--lb-bronze); }\n.lb-motion [data-rv] .lb-card,\n.lb-motion .lb-reviews-track[data-rv] .lb-review-card,\n.lb-motion .lb-assure-list[data-rv] li,\n.lb-motion .lb-metrics[data-rv] > div {\ntransition: opacity .8s var(--lb-out), transform .8s var(--lb-out);\ntransition-delay: calc(var(--i, 0) * 70ms);\n}\n.lb-motion [data-rv]:not(.is-in) .lb-card,\n.lb-motion .lb-reviews-track[data-rv]:not(.is-in) .lb-review-card,\n.lb-motion .lb-assure-list[data-rv]:not(.is-in) li,\n.lb-motion .lb-metrics[data-rv]:not(.is-in) > div {\nopacity: 0;\ntransform: translateY(20px);\n}\n.lb-motion .lb-news-box[data-rv] { transition: opacity .9s var(--lb-out), transform .9s var(--lb-out); }\n.lb-motion .lb-news-box[data-rv]:not(.is-in) { opacity: 0; transform: translateY(24px); }\n.lb-craft-media { clip-path: inset(0 0 0 0 round 12px); }\n.lb-motion .lb-craft-media[data-rv] { transition: clip-path 1.2s var(--lb-out); }\n.lb-motion .lb-craft-media[data-rv] img { transition: transform 1.6s var(--lb-out); }\n.lb-motion .lb-craft-media[data-rv]:not(.is-in) { clip-path: inset(14% 6% 0 6% round 12px); }\n.lb-motion .lb-craft-media[data-rv]:not(.is-in) img { transform: scale(1.1); }\n.lb-motion .lb-metrics[data-rv] .lb-stitch { transition: clip-path 1.3s var(--lb-sew); }\n.lb-motion .lb-metrics[data-rv]:not(.is-in) .lb-stitch { clip-path: inset(0 100% 0 0); }\n.lb-assure { background: var(--lb-bg); padding: 8px 0; }\n.lb-assure-list {\nlist-style: none;\nmargin: 0;\npadding: 0;\n}\n.lb-assure-list li {\ndisplay: grid;\ngrid-template-columns: 112px 1fr;\nalign-items: baseline;\ngap: 16px;\npadding: 20px 0;\nborder-top: 1px solid var(--lb-line);\n}\n.lb-assure-list li:first-child { border-top: 0; }\n.lb-assure-list b {\nfont-family: var(--lb-serif);\nfont-size: 24px;\nfont-weight: 400;\nline-height: 1.1;\nletter-spacing: -.01em;\ncolor: var(--lb-ink);\n}\n.lb-assure-list span { font-size: 14px; line-height: 1.5; color: var(--lb-soft); }\n.lb-assure-list a {\ncolor: var(--lb-ink);\nfont-weight: 500;\ntext-decoration: underline;\ntext-underline-offset: 3px;\nwhite-space: nowrap;\n}\n.lb-news-box {\nposition: relative;\npadding: 36px 22px 26px;\nborder-radius: 8px;\nbackground: var(--lb-ivory);\noutline: 1.5px dashed var(--lb-stitch-c);\noutline-offset: -9px;\n}\n@media (min-width: 768px) {\n.lb-assure { padding: 0; }\n.lb-assure-list {\ndisplay: grid;\ngrid-template-columns: repeat(3, minmax(0, 1fr));\nborder-top: 1px solid var(--lb-line);\n}\n.lb-assure-list li {\ngrid-template-columns: 1fr;\ngap: 8px;\npadding: 36px 32px;\nborder-top: 0;\nborder-left: 1px solid var(--lb-line);\n}\n.lb-assure-list li:first-child { border-left: 0; padding-left: 0; }\n.lb-assure-list b { font-size: 32px; }\n.lb-news-box { padding: 52px 48px 40px; outline-offset: -12px; }\n}\n@media (prefers-reduced-motion: reduce) {\n.lb-hero-img,\n.lb-hero-copy h1,\n.lb-hero-actions,\n.lb-motion .lb-gift-card.is-in .lb-meter-fill::after { animation: none !important; }\n.lb-card-media .lb-card-alt,\n.lb-gift-media img,\n.lb-home .lb-btn .lb-ico-xs,\n.lb-home .lb-text-link .lb-ico-xs { transition: opacity .2s linear !important; transform: none !important; }\n}\n.lb-gift-sec { background: var(--lb-bg); padding: 8px 0 40px; }\n.lb-gift-card {\nposition: relative;\ndisplay: grid;\ngrid-template-columns: 104px minmax(0, 1fr);\ngap: 18px 16px;\npadding: 16px;\nborder-radius: 20px;\nborder: 1px solid var(--lb-line);\nbackground:\nradial-gradient(90% 120% at 0% 0%, #fffaf1 0%, rgba(255, 250, 241, 0) 60%),\nvar(--lb-sand);\noverflow: hidden;\n}\n.lb-gift-media {\nposition: relative;\nwidth: 104px;\nheight: 104px;\nborder-radius: 14px;\noverflow: hidden;\nbackground: #ebe3d6;\n}\n.lb-gift-media img {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\nobject-fit: cover;\ntransform: scale(1.32);\ntransform-origin: 50% 52%;\ntransition: transform .9s var(--lb-out);\n}\n.lb-gift-chip {\nposition: absolute;\nleft: 6px;\nbottom: 6px;\npadding: 3px 7px;\nborder-radius: 99px;\nbackground: rgba(255, 255, 255, .72);\n-webkit-backdrop-filter: blur(8px) saturate(1.3);\nbackdrop-filter: blur(8px) saturate(1.3);\nfont-size: 10.5px;\nfont-weight: 600;\ncolor: var(--lb-ink);\nfont-variant-numeric: tabular-nums;\n}\n.lb-gift-head { display: flex; flex-direction: column; justify-content: center; gap: 14px; min-width: 0; }\n.lb-gift-head h2 {\nfont-size: clamp(20px, 5.4vw, 30px);\nline-height: 1.12;\nletter-spacing: -.015em;\n}\n.lb-gift-head p { margin: 6px 0 0; font-size: 13.5px; line-height: 1.45; color: var(--lb-soft); }\n.lb-gift-head .lb-gift-cta { display: none; }\n.lb-gift-card > .lb-meter { grid-column: 1 / -1; }\n.lb-meter { padding-top: 2px; }\n.lb-meter-track {\nposition: relative;\nheight: 6px;\nmargin: 0 7px;\nborder-radius: 99px;\nbackground: rgba(122, 92, 46, .14);\n}\n.lb-meter-fill {\nposition: absolute;\ninset: 0;\nborder-radius: inherit;\nbackground: linear-gradient(90deg, #b99a63 0%, var(--lb-gold) 70%, #dcc28f 100%);\ntransform-origin: left center;\noverflow: hidden;\n}\n.lb-meter-fill::after {\ncontent: \"\";\nposition: absolute;\ninset: 0;\nwidth: 40%;\nbackground: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, .75), rgba(255, 255, 255, 0));\ntransform: translateX(-120%);\n}\n.lb-meter-dot {\nposition: absolute;\ntop: 50%;\nwidth: 14px;\nheight: 14px;\nborder-radius: 50%;\ntransform: translate(-50%, -50%);\nbackground: var(--lb-bg);\nbox-shadow: 0 0 0 2px #b99a63, 0 2px 6px rgba(24, 24, 24, .12);\n}\n.lb-meter-dot--mid { left: 42.8%; }\n.lb-meter-dot--end {\nleft: 100%;\nwidth: 18px;\nheight: 18px;\nbackground: var(--lb-gold);\nbox-shadow: 0 0 0 3px var(--lb-bg), 0 0 0 4px rgba(200, 169, 110, .5), 0 3px 10px rgba(122, 92, 46, .28);\n}\n.lb-meter-labels { position: relative; height: 36px; margin-top: 12px; }\n.lb-ml {\nposition: absolute;\ntop: 0;\ndisplay: flex;\nflex-direction: column;\nfont-size: 12px;\nline-height: 1.3;\ncolor: var(--lb-soft);\nwhite-space: nowrap;\n}\n.lb-ml b { font-size: 13px; font-weight: 600; color: var(--lb-ink); font-variant-numeric: tabular-nums; }\n.lb-ml--mid { left: 42.8%; align-items: center; transform: translateX(-50%); }\n.lb-ml--end { right: 0; align-items: flex-end; }\n.lb-ml--end { color: var(--lb-bronze); }\n.lb-gift-card > .lb-gift-cta-m { grid-column: 1 / -1; }\n.lb-motion .lb-gift-card[data-rv] { transition: opacity .8s var(--lb-out), transform .8s var(--lb-out); }\n.lb-motion .lb-gift-card[data-rv]:not(.is-in) { opacity: 0; transform: translateY(18px); }\n.lb-motion .lb-gift-card[data-rv] .lb-meter-fill { transition: transform 1.4s var(--lb-sew) .35s; }\n.lb-motion .lb-gift-card[data-rv]:not(.is-in) .lb-meter-fill { transform: scaleX(0); }\n.lb-motion .lb-gift-card[data-rv] .lb-meter-dot { transition: transform .45s var(--lb-out), opacity .3s var(--lb-ease); }\n.lb-motion .lb-gift-card[data-rv] .lb-meter-dot--mid { transition-delay: .9s; }\n.lb-motion .lb-gift-card[data-rv] .lb-meter-dot--end { transition-delay: 1.7s; }\n.lb-motion .lb-gift-card[data-rv]:not(.is-in) .lb-meter-dot { opacity: 0; transform: translate(-50%, -50%) scale(0); }\n.lb-motion .lb-gift-card[data-rv] .lb-ml { transition: opacity .5s var(--lb-ease); }\n.lb-motion .lb-gift-card[data-rv] .lb-ml--mid { transition-delay: .95s; }\n.lb-motion .lb-gift-card[data-rv] .lb-ml--end { transition-delay: 1.75s; }\n.lb-motion .lb-gift-card[data-rv]:not(.is-in) .lb-ml { opacity: 0; }\n@keyframes lb-sweep { to { transform: translateX(320%); } }\n.lb-motion .lb-gift-card.is-in .lb-meter-fill::after { animation: lb-sweep 1.1s var(--lb-ease) 2s 1 both; }\n@media (hover: hover) {\n.lb-gift-card:hover .lb-gift-media img { transform: scale(1.4) rotate(-2deg); }\n}\n@media (max-width: 767px) {\n.lb-gift-card::after { content: none; }\n}\n@media (min-width: 768px) {\n.lb-gift-sec { padding: 16px 0 72px; }\n.lb-gift-card {\ngrid-template-columns: 220px minmax(0, 1fr);\ngrid-template-rows: 1fr auto;\ngap: 22px 40px;\npadding: 22px 36px 22px 22px;\nborder-radius: 24px;\n}\n.lb-gift-media { grid-row: 1 / span 2; width: 220px; height: 220px; border-radius: 16px; }\n.lb-gift-chip { left: 10px; bottom: 10px; padding: 5px 10px; font-size: 12px; }\n.lb-gift-head { flex-direction: row; align-items: center; justify-content: space-between; gap: 24px; }\n.lb-gift-head h2 { font-size: clamp(26px, 2.5vw, 34px); max-width: 18ch; }\n.lb-gift-head p { font-size: 15px; }\n.lb-gift-head .lb-gift-cta { display: inline-flex; flex: none; padding: 0 24px; }\n.lb-gift-card > .lb-meter { grid-column: 2; align-self: end; }\n.lb-ml { font-size: 13px; }\n}\n@media (min-width: 768px) { .lb-gift-card > .lb-gift-cta-m { display: none; } }\nhtml.lb-home { scrollbar-color: #cdbfa6 var(--lb-ivory); accent-color: var(--lb-ink); }\n.lb-home .lb-home-main input { caret-color: var(--lb-bronze); }\n.lb-home .lb-home-main a:focus-visible,\n.lb-home .lb-home-main button:focus-visible { border-radius: 6px; outline-offset: 3px; }\n.lb-home-main h1 em,\n.lb-home-main h2 em { font-style: italic; font-weight: 400; letter-spacing: -.02em; }\n.lb-home-main h2 em { color: var(--lb-bronze); }\n@media (min-width: 768px) {\n.lb-hero--editorial .lb-hero-copy h1 em { color: var(--lb-bronze); }\n}\n.lb-hero-copy h1 { margin-bottom: 14px; }\n.lb-hero-copy h1.is-split { animation: none; }\n.lb-hero-copy h1 .lb-w {\ndisplay: inline-block;\noverflow: clip;\nvertical-align: top;\npadding: 0 .04em .12em;\nmargin: 0 -.04em -.12em;\n}\n.lb-hero-copy h1 .lb-w > span {\ndisplay: inline-block;\nanimation: lb-word-up 1.05s var(--lb-out) both;\nanimation-delay: calc(.12s + var(--w, 0) * 55ms);\n}\n@keyframes lb-word-up { from { transform: translateY(108%); } to { transform: none; } }\n.lb-hero-stitch {\nwidth: 92px;\nmargin: 0 0 18px;\n--lb-stitch-c: rgba(232, 208, 160, .95);\nanimation: lb-sew 1.1s var(--lb-sew) .8s both;\n}\n@keyframes lb-sew { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }\n.lb-hero-actions { animation-delay: 1.05s; }\n@media (min-width: 768px) {\n.lb-hero-stitch { width: 120px; margin-bottom: 26px; }\n.lb-hero--editorial .lb-hero-stitch { --lb-stitch-c: rgba(122, 92, 46, .72); }\n}\n@supports (animation-timeline: view()) {\n@media (prefers-reduced-motion: no-preference) {\n.lb-hero-picture {\nanimation: lb-hero-drift linear both;\nanimation-timeline: view();\nanimation-range: exit 0% exit 100%;\n}\n@keyframes lb-hero-drift { to { translate: 0 16%; } }\n}\n}\n@media (max-width: 767px) {\n.lb-home header.js-head-main { transition: box-shadow .3s var(--lb-ease), border-color .3s var(--lb-ease); }\n.lb-home.lb-scrolled header.js-head-main {\nborder-bottom-color: transparent;\nbox-shadow: 0 8px 22px -14px rgba(24, 24, 24, .28) !important;\n}\n}\n.lb-home .lb-btn,\n.lb-cats-list a { position: relative; isolation: isolate; }\n.lb-home .lb-btn::after,\n.lb-cats-list a::after {\ncontent: \"\";\nposition: absolute;\ninset: 4px;\nborder: 1px dashed var(--lb-sew-c, #dcc28f);\nborder-radius: 3px;\npointer-events: none;\nclip-path: inset(0 100% 0 0);\ntransition: clip-path .18s var(--lb-ease);\n}\n.lb-cats-list a::after { inset: 4px 5px; border-radius: 999px; }\n.lb-home .lb-btn-light,\n.lb-home .lb-btn-hero-primary { --lb-sew-c: rgba(122, 92, 46, .6); }\n@media (min-width: 768px) {\n.lb-home .lb-hero--editorial .lb-btn-hero-primary { --lb-sew-c: #dcc28f; }\n}\n@media (hover: hover) {\n.lb-home .lb-btn:hover::after,\n.lb-cats-list a:hover::after { clip-path: inset(0 0 0 0); transition: clip-path .5s var(--lb-sew); }\n}\n.lb-cats-list a { transition: background-color .25s var(--lb-ease), border-color .25s var(--lb-ease), color .25s var(--lb-ease), transform .15s var(--lb-ease); }\n.lb-cats-list a:active { transform: scale(.97); }\n@keyframes lb-pop { 0% { transform: scale(1); } 40% { transform: scale(1.07); } 100% { transform: scale(1); } }\n.lb-code-btn.is-copied { animation: lb-pop .4s var(--lb-out); }\n.lb-copy-status:not(:empty) { animation: lb-fade-up .35s var(--lb-out) both; }\n.lb-motion .lb-sec-head[data-rv] > * { transition: opacity .8s var(--lb-out), transform .8s var(--lb-out), filter .8s var(--lb-out); transition-delay: calc(var(--i, 0) * 120ms); }\n.lb-motion .lb-sec-head[data-rv]:not(.is-in) > * { opacity: 0; transform: translateY(14px); filter: blur(5px); }\n.lb-motion [data-rv]:not(.is-in) .lb-card { opacity: 1; transform: none; }\n.lb-motion [data-rv] .lb-card-media {\nclip-path: inset(0 round 10px);\ntransition: clip-path 1.05s var(--lb-out);\ntransition-delay: calc(var(--i, 0) * 80ms);\n}\n.lb-motion [data-rv]:not(.is-in) .lb-card-media { clip-path: inset(14% 12% 14% 12% round 10px); }\n.lb-motion [data-rv]:not(.is-in) .lb-card-media > img:first-child { transform: scale(1.18); transition-duration: 0s; }\n.lb-motion [data-rv] .lb-card-body { transition: opacity .7s var(--lb-out), transform .7s var(--lb-out); transition-delay: calc(var(--i, 0) * 80ms + .22s); }\n.lb-motion [data-rv]:not(.is-in) .lb-card-body { opacity: 0; transform: translateY(8px); }\n.lb-card-name { text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .45s var(--lb-out); }\n.lb-card-name:hover { text-decoration: none; }\n@media (hover: hover) { .lb-card:hover .lb-card-name { background-size: 100% 1px; } }\n@media (min-width: 768px) {\n.lb-review-card {\n--tilt: 0deg;\ntransform: rotate(var(--tilt));\nbox-shadow: 0 1px 2px rgba(24, 24, 24, .04), 0 18px 34px -22px rgba(24, 24, 24, .3);\ntransition: transform .6s var(--lb-out), box-shadow .6s var(--lb-out);\n}\n.lb-review-card:nth-child(1) { --tilt: -1.6deg; }\n.lb-review-card:nth-child(2) { --tilt: 1.1deg; }\n.lb-review-card:nth-child(3) { --tilt: -.7deg; }\n.lb-review-card:nth-child(4) { --tilt: 1.5deg; }\n.lb-motion .lb-reviews-track[data-rv] .lb-review-card { transition: opacity .8s var(--lb-out), transform 1s var(--lb-out), box-shadow .6s var(--lb-out); transition-delay: calc(var(--i, 0) * 90ms); }\n.lb-motion .lb-reviews-track[data-rv]:not(.is-in) .lb-review-card { transform: translateY(34px) rotate(calc(var(--tilt) * 3)); }\n.lb-motion .lb-reviews-track.is-in .lb-review-card { transform: rotate(var(--tilt)); }\n}\n@media (min-width: 768px) and (hover: hover) {\n.lb-reviews-track .lb-review-card:hover {\n--tilt: 0deg;\nbox-shadow: 0 1px 2px rgba(24, 24, 24, .05), 0 26px 44px -22px rgba(24, 24, 24, .38);\ntransition-delay: 0s;\n}\n}\n@media (prefers-reduced-motion: reduce) {\n.lb-hero-copy h1 .lb-w > span,\n.lb-hero-stitch,\n.lb-code-btn.is-copied,\n.lb-copy-status:not(:empty) { animation: none !important; }\n.lb-home .lb-btn::after,\n.lb-cats-list a::after { clip-path: none; opacity: 0; transition: opacity .2s linear !important; }\n.lb-home .lb-btn:hover::after,\n.lb-cats-list a:hover::after { opacity: 1; }\n.lb-review-card { transition: box-shadow .2s linear !important; }\n.lb-card-name { transition: none; }\n}\n.lb-cats { background: var(--lb-bg); padding: 36px 0 8px; }\n.lb-cats-inner { text-align: center; }\n.lb-home-main .lb-cats-title {\nfont-size: clamp(24px, 6.4vw, 32px);\nline-height: 1.15;\nmargin: 0;\n}\n.lb-cats-stitch { width: 56px; margin: 14px auto 20px; }\n.lb-cats-list,\n.lb-cats-inner .lb-cats-list {\nmargin: 0;\npadding: 0;\ndisplay: flex;\nflex-wrap: wrap;\njustify-content: center;\ngap: 8px;\noverflow: visible;\n}\n.lb-cats-list a {\nmin-height: 44px;\npadding: 0 14px;\nborder-radius: 6px;\nborder: 1px solid #d6ccbb;\nbackground: var(--lb-bg);\ncolor: var(--lb-ink);\nfont-size: 14px;\nfont-weight: 500;\nletter-spacing: .005em;\nbox-shadow: 0 1px 2px rgba(24, 24, 24, .05);\n}\n.lb-cats-list a::after {\ninset: 4px;\nborder-radius: 3px;\nborder-color: rgba(122, 92, 46, .38);\nclip-path: none;\ntransition: border-color .25s var(--lb-ease);\n}\n@media (hover: hover) {\n.lb-cats-list a:hover {\nbackground: var(--lb-ink);\nborder-color: var(--lb-ink);\ncolor: #ffffff;\nbox-shadow: 0 6px 16px -8px rgba(24, 24, 24, .45);\n}\n.lb-cats-list a:hover::after { border-color: #dcc28f; clip-path: none; }\n}\n.lb-cats-list a:active { background: var(--lb-ink); border-color: var(--lb-ink); color: #ffffff; }\n.lb-cats-list a:active::after { border-color: #dcc28f; }\n.lb-motion .lb-cats[data-rv] .lb-cats-stitch { transition: clip-path 1s var(--lb-sew) .15s; }\n.lb-motion .lb-cats[data-rv]:not(.is-in) .lb-cats-stitch { clip-path: inset(0 100% 0 0); }\n@media (min-width: 768px) {\n.lb-cats { padding: 64px 0 8px; }\n.lb-cats-stitch { width: 72px; margin: 16px auto 28px; }\n.lb-cats-list,\n.lb-cats-inner .lb-cats-list { gap: 12px; }\n.lb-cats-list a { min-height: 50px; padding: 0 26px; font-size: 15px; }\n}\n@media (prefers-reduced-motion: reduce) {\n.lb-cats-list a::after { opacity: 1; }\n}\n@media (max-width: 767px) {\n.lb-craft { padding: 36px 0 40px; }\n.lb-craft-split { gap: 22px; }\n.lb-craft-media { aspect-ratio: 4 / 3; }\n.lb-craft-media img { object-position: 50% 46%; }\n.lb-craft-lead { margin: 10px 0 20px; font-size: 15px; line-height: 1.55; }\n.lb-metrics { gap: 10px; margin-bottom: 22px; padding-top: 18px; }\n.lb-metrics dt { font-size: 28px; margin-bottom: 4px; }\n.lb-metrics dd { font-size: 12.5px; }\n}\n.lb-hero-copy h1 {\nfont-size: clamp(34px, 9.6vw, 44px);\nline-height: 1.02;\nletter-spacing: -.028em;\nfont-optical-sizing: auto;\ntext-shadow: 0 1px 22px rgba(24, 24, 24, .28);\n}\n.lb-hero-copy h1 em { color: #ecd6a8; letter-spacing: -.03em; }\n.lb-hero-copy h1 .lb-w { padding: .1em .04em .14em; margin: -.1em -.04em -.14em; }\n@media (min-width: 768px) {\n.lb-hero-copy { max-width: 660px; }\n.lb-hero-copy h1 {\nfont-size: clamp(48px, 4.6vw, 68px);\nline-height: 1;\nletter-spacing: -.032em;\nmax-width: 14ch;\n}\n.lb-hero--editorial .lb-hero-copy h1 { text-shadow: none; }\n.lb-hero--editorial .lb-hero-copy h1 em { color: var(--lb-bronze); }\n.lb-hero--custom .lb-hero-copy h1 em { color: #ecd6a8; }\n}\n.lb-hero-copy h1 em { white-space: nowrap; }\n@media (max-width: 767px) {\n.lb-hero { aspect-ratio: auto; height: min(150vw, 600px); max-height: none; }\n.lb-hero-img { object-position: 50% 0%; }\n.lb-hero-scrim { background: linear-gradient(180deg, rgba(24, 24, 24, 0) 42%, rgba(24, 24, 24, .5) 62%, rgba(24, 24, 24, .84) 100%); }\n.lb-hero-copy h1 { font-size: clamp(30px, 8.4vw, 40px); }\n}\n.lb-news-slot form {\ndisplay: grid !important;\ngrid-template-columns: minmax(0, 1fr);\ngap: 10px;\nmargin: 0 !important;\n}\n.lb-news-slot form > input:not([type=\"hidden\"]) { margin: 0 !important; min-width: 0; }\n.lb-news-slot input[type=\"text\"],\n.lb-news-slot input[type=\"email\"],\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] {\nheight: 50px !important;\nmin-height: 50px;\nbox-shadow: none !important;\n}\n.lb-news-slot input[type=\"text\"],\n.lb-news-slot input[type=\"email\"] { padding: 0 16px !important; }\n.lb-news-slot input::placeholder { color: #8a8278; opacity: 1; }\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] { padding: 0 28px !important; }\n@media (min-width: 768px) {\n.lb-news-box { max-width: 780px; }\n.lb-news-lead { max-width: 46ch; margin-left: auto; margin-right: auto; }\n.lb-news-slot form { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 12px; }\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] { grid-column: auto; width: auto; white-space: nowrap; }\n}\n.lb-news-lead { text-wrap: balance; }\n.lb-newsletter { padding: 36px 0; }\n.lb-news-box { padding: 28px 20px 22px; }\n.lb-home-main .lb-news-box h2 { font-size: clamp(22px, 5.6vw, 28px); }\n.lb-news-lead { margin: 8px 0 18px; font-size: 14px; }\n.lb-news-slot form { gap: 8px; }\n.lb-news-slot input[type=\"text\"],\n.lb-news-slot input[type=\"email\"],\n.lb-news-slot input[type=\"submit\"],\n.lb-news-slot button[type=\"submit\"] { height: 44px !important; min-height: 44px; font-size: 14px; }\n@media (min-width: 768px) {\n.lb-newsletter { padding: 48px 0; }\n.lb-news-box { max-width: 640px; padding: 34px 36px 30px; }\n.lb-news-slot form { gap: 10px; }\n}\n.lb-news-lead { text-align: center; }\n@media (min-width: 768px) { .lb-news-lead { max-width: none; } }";
    var HTML_TOPBAR = "<div class=\"lb-topbar\" role=\"region\" aria-label=\"Benefícios da loja\">\n  <div class=\"lb-wrap\">\n    <p class=\"lb-topbar-text\">\n      <span>Frete grátis acima de R$299</span>\n      <span class=\"lb-sep\" aria-hidden=\"true\">·</span>\n      <span>6x sem juros</span>\n      <span class=\"lb-sep\" aria-hidden=\"true\">·</span>\n      <strong class=\"lb-topbar-gift\">Bolsa bordada de presente acima de R$699</strong>\n    </p>\n  </div>\n</div>\n";
    var HTML_MAIN = "<main class=\"lb-home-main\" id=\"lb-home-main\">\n\n  <section class=\"lb-hero\" aria-labelledby=\"lb-hero-title\">\n    <picture class=\"lb-hero-picture\">\n      <source class=\"js-lb-hero-src-d\" media=\"(min-width: 768px)\" srcset=\"__ASSETS__/home-hero-desktop.webp\">\n      <img class=\"js-lb-hero-img lb-hero-img\" src=\"__ASSETS__/home-hero-mobile.webp\" alt=\"Mulher encostada em arcos de pedra usando camiseta branca bordada à mão com medalhões da bandeira do Brasil em miçangas ao redor da gola e calça jeans com franjas de miçangas nas cores do Brasil\" width=\"1080\" height=\"1350\" fetchpriority=\"high\" decoding=\"async\">\n    </picture>\n    <div class=\"lb-hero-scrim\" aria-hidden=\"true\"></div>\n    <div class=\"lb-hero-inner\">\n      <div class=\"lb-wrap\">\n        <div class=\"lb-hero-copy\">\n          <h1 id=\"lb-hero-title\">Roupas com bordado autoral, <em>feito à mão</em> peça por peça.</h1>\n          <span class=\"lb-stitch lb-hero-stitch\" aria-hidden=\"true\"></span>\n          <div class=\"lb-hero-actions\">\n            <a class=\"lb-btn lb-btn-hero-primary\" href=\"/camisas/\">Ver blusas</a>\n            <a class=\"lb-btn lb-btn-hero-secondary\" href=\"/jeans/\">Ver jeans</a>\n          </div>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-coupon-bar\" aria-label=\"Cupom de primeira compra\">\n    <div class=\"lb-wrap lb-coupon-inner\">\n      <div class=\"lb-coupon-lead\">\n        <svg class=\"lb-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/></svg>\n        <p>Primeira compra? Use <button type=\"button\" class=\"lb-code-btn js-lb-copy\" data-code=\"BEMVINDA\" aria-label=\"Copiar cupom BEMVINDA\"><span>BEMVINDA</span><svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg></button> e ganhe 10% off</p>\n      </div>\n      <span class=\"lb-copy-status js-lb-copy-status\" role=\"status\" aria-live=\"polite\"></span>\n      <a class=\"lb-text-link lb-coupon-link\" href=\"/maisvendidos/\">Ver peças<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n    </div>\n  </section>\n\n  <nav class=\"lb-cats\" aria-labelledby=\"lb-h-cats\" data-rv>\n    <div class=\"lb-wrap lb-cats-inner\">\n      <h2 id=\"lb-h-cats\" class=\"lb-cats-title\">Compre por categoria</h2>\n      <span class=\"lb-stitch lb-cats-stitch\" aria-hidden=\"true\"></span>\n      <ul class=\"lb-cats-list\">\n        <li><a href=\"/camisas/\">Blusas</a></li>\n        <li><a href=\"/camisas/t-shirt/\">T-shirts</a></li>\n        <li><a href=\"/camisas/polo/\">Polos</a></li>\n        <li><a href=\"/jeans/\">Jeans</a></li>\n        <li><a href=\"/conjuntos/\">Conjuntos</a></li>\n        <li><a href=\"/lancamentos/\">Lançamentos</a></li>\n        <li><a href=\"/maisvendidos/\">Mais vendidas</a></li>\n      </ul>\n    </div>\n  </nav>\n\n  <section class=\"lb-sec lb-sec-products\" data-lb-shelf=\"best\" aria-labelledby=\"lb-h-best\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-sec-head\">\n        <div>\n          <h2 id=\"lb-h-best\">Mais vendidas</h2>\n          <p class=\"lb-sec-sub\">A ideia não é ter mais roupas. É ter peças que você realmente queira usar.</p>\n        </div>\n        <a class=\"lb-text-link\" href=\"/maisvendidos/\">Ver todas<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n      <div class=\"lb-grid js-lb-grid\" data-shelf=\"best\" data-rv></div>\n      <div class=\"lb-sec-foot\">\n        <a class=\"lb-btn lb-btn-outline\" href=\"/maisvendidos/\">Ver todas as mais vendidas</a>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec lb-craft\" aria-labelledby=\"lb-h-craft\">\n    <div class=\"lb-wrap lb-craft-split\">\n      <div class=\"lb-craft-media\" data-rv>\n        <img src=\"https://acdn-us.mitiendanube.com/stores/006/686/167/products/f3c4c872-fb43-4fe5-8ede-e7b2b10ffcb8-44aece59459304ba1a17946616997613-1024-1024.webp\" alt=\"Detalhe aproximado sob luz natural do bordado manual em miçangas, pérolas e paetês sobre algodão claro da Let's Be\" width=\"576\" height=\"1024\" loading=\"lazy\" decoding=\"async\">\n      </div>\n      <div class=\"lb-craft-body\">\n        <h2 id=\"lb-h-craft\">Feito à mão. <em>Sem pressa, obviamente.</em></h2>\n        <p class=\"lb-craft-lead\">Cada bordado nasce de um desenho nosso e é aplicado à mão, miçanga por miçanga, vidrilho por vidrilho. Por isso não existem duas peças iguais. E por isso leva tempo: tudo que é bom dá trabalho.</p>\n        <dl class=\"lb-metrics\" data-rv>\n          <span class=\"lb-stitch\" aria-hidden=\"true\"></span>\n          <div>\n            <dt>100%</dt>\n            <dd>bordado à mão</dd>\n          </div>\n          <div>\n            <dt>0</dt>\n            <dd>peças iguais</dd>\n          </div>\n          <div>\n            <dt>2020</dt>\n            <dd>marca mineira, fabricação própria</dd>\n          </div>\n        </dl>\n        <a class=\"lb-btn lb-btn-dark\" href=\"/camisas/\">Ver as peças bordadas<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec lb-reviews\" aria-labelledby=\"lb-h-reviews\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-sec-head\">\n        <div>\n          <h2 id=\"lb-h-reviews\">Mais linda ainda <em>em mãos</em></h2>\n          <p class=\"lb-sec-sub\">Mensagens reais de quem já recebeu a sua Let's Be.</p>\n        </div>\n        <a class=\"lb-text-link\" href=\"https://www.instagram.com/letsbeoficial/\" target=\"_blank\" rel=\"noopener\">@letsbeoficial<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n      <div class=\"lb-reviews-track js-lb-reviews-track\" role=\"region\" aria-label=\"Mensagens reais de clientes\" data-rv>\n        <figure class=\"lb-review-card\">\n          <img src=\"__ASSETS__/home-review-01.webp\" alt=\"Mensagens de clientes elogiando a delicadeza do saquinho para lavar, a coleção e a camiseta bordada recebida\" width=\"900\" height=\"1125\" loading=\"lazy\" decoding=\"async\">\n        </figure>\n        <figure class=\"lb-review-card\">\n          <img src=\"__ASSETS__/home-review-02.webp\" alt=\"Mensagens de clientes dizendo que amaram as peças, o jeans perfeito e a blusa branca bordada\" width=\"900\" height=\"1125\" loading=\"lazy\" decoding=\"async\">\n        </figure>\n        <figure class=\"lb-review-card\">\n          <img src=\"__ASSETS__/home-review-03.webp\" alt=\"Mensagem de cliente elogiando a blusa e foto real vestindo o jeans bordado da Let's Be\" width=\"900\" height=\"1125\" loading=\"lazy\" decoding=\"async\">\n        </figure>\n        <figure class=\"lb-review-card\">\n          <img src=\"__ASSETS__/home-review-04.webp\" alt=\"Mensagens de clientes confirmando que deu tudo certo, que amaram a blusa e aguardam as novidades\" width=\"900\" height=\"1125\" loading=\"lazy\" decoding=\"async\">\n        </figure>\n      </div>\n      <div class=\"lb-dots js-lb-reviews-dots\" aria-label=\"Navegar entre avaliações\">\n        <button type=\"button\" class=\"lb-dot is-on\" aria-label=\"Avaliação 1\"></button>\n        <button type=\"button\" class=\"lb-dot\" aria-label=\"Avaliação 2\"></button>\n        <button type=\"button\" class=\"lb-dot\" aria-label=\"Avaliação 3\"></button>\n        <button type=\"button\" class=\"lb-dot\" aria-label=\"Avaliação 4\"></button>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-gift-sec\" aria-labelledby=\"lb-h-gift\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-gift-card\" data-rv>\n        <div class=\"lb-gift-media\">\n          <img src=\"__ASSETS__/home-gift-bag.webp\" alt=\"Bolsa Let's Be em lona clara, bordada com flores de miçanga dourada e o nome da marca, com pontas de couro caramelo\" width=\"1000\" height=\"1000\" loading=\"lazy\" decoding=\"async\">\n          <span class=\"lb-gift-chip\">R$199,80</span>\n        </div>\n        <div class=\"lb-gift-head\">\n          <div>\n            <h2 id=\"lb-h-gift\">Passou de R$699, a bolsa vai junto.</h2>\n            <p>Bordada em miçanga, ela vai de presente no seu pedido.</p>\n          </div>\n          <a class=\"lb-btn lb-btn-dark lb-gift-cta\" href=\"/maisvendidos/\">Montar meu look<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n        </div>\n        <div class=\"lb-meter\" role=\"img\" aria-label=\"Frete grátis a partir de R$299 e bolsa de presente a partir de R$699\">\n          <div class=\"lb-meter-track\" aria-hidden=\"true\">\n            <span class=\"lb-meter-fill\"></span>\n            <span class=\"lb-meter-dot lb-meter-dot--mid\"></span>\n            <span class=\"lb-meter-dot lb-meter-dot--end\"></span>\n          </div>\n          <div class=\"lb-meter-labels\" aria-hidden=\"true\">\n            <span class=\"lb-ml lb-ml--mid\"><b>R$299</b>frete grátis</span>\n            <span class=\"lb-ml lb-ml--end\"><b>R$699</b>bolsa de presente</span>\n          </div>\n        </div>\n        <a class=\"lb-btn lb-btn-dark lb-gift-cta-m\" href=\"/maisvendidos/\">Montar meu look<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-assure\" aria-label=\"Garantias e atendimento\">\n    <div class=\"lb-wrap\">\n      <ul class=\"lb-assure-list\" data-rv>\n        <li>\n          <b>7 dias</b>\n          <span>para trocar ou devolver, com a peça sem uso e com etiquetas.</span>\n        </li>\n        <li>\n          <b>90 dias</b>\n          <span>de garantia contra defeito de fabricação, após a entrega.</span>\n        </li>\n        <li>\n          <b>WhatsApp</b>\n          <span>Ficou na dúvida do tamanho? Chama a gente: <a href=\"https://wa.me/5531993421357?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20ajuda%20para%20escolher%20minha%20pe%C3%A7a.\" target=\"_blank\" rel=\"noopener\">(31) 99342-1357</a></span>\n        </li>\n      </ul>\n    </div>\n  </section>\n\n  <section class=\"lb-sec lb-sec-products lb-sec-border\" data-lb-shelf=\"new\" aria-labelledby=\"lb-h-new\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-sec-head\">\n        <div>\n          <h2 id=\"lb-h-new\">Lançamentos</h2>\n          <p class=\"lb-sec-sub\">Coleção Wish: as novidades que acabaram de chegar ao site.</p>\n        </div>\n        <a class=\"lb-text-link\" href=\"/lancamentos/\">Ver todos<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n      <div class=\"lb-grid js-lb-grid\" data-shelf=\"new\" data-rv></div>\n      <div class=\"lb-sec-foot\">\n        <a class=\"lb-btn lb-btn-outline\" href=\"/lancamentos/\">Ver todos os lançamentos</a>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec lb-sec-products lb-sec-warm\" data-lb-shelf=\"jeans\" aria-labelledby=\"lb-h-jeans\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-sec-head\">\n        <div>\n          <h2 id=\"lb-h-jeans\">Jeans bordados à mão</h2>\n          <p class=\"lb-sec-sub\">O bordado não aparece só em ocasião especial. Ele vai do café ao jantar.</p>\n        </div>\n        <a class=\"lb-text-link\" href=\"/jeans/\">Ver todos<svg class=\"lb-ico-xs\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>\n      </div>\n      <div class=\"lb-grid js-lb-grid\" data-shelf=\"jeans\" data-rv></div>\n      <div class=\"lb-sec-foot\">\n        <a class=\"lb-btn lb-btn-outline\" href=\"/jeans/\">Explorar todos os jeans</a>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"lb-sec lb-newsletter\" aria-labelledby=\"lb-h-news\">\n    <div class=\"lb-wrap\">\n      <div class=\"lb-news-box\" data-rv>\n        <h2 id=\"lb-h-news\">10% na sua primeira Let's Be</h2>\n        <p class=\"lb-news-lead\">Deixe seu e-mail para receber o cupom <strong>BEMVINDA</strong> e as novidades da marca.</p>\n        <div class=\"lb-news-slot js-lb-news-slot\"></div>\n      </div>\n    </div>\n  </section>\n\n</main>\n";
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
