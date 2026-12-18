var PRODUCT_ID = 355066475;
var SIZE_VARIATION = '1';
var ASSETS = '__ASSETS__';
var CSS = __CSS__;
var HTML_BUY = __HTML_BUY__;
var HTML_MAIN = __HTML_MAIN__;
var HTML_END = __HTML_END__;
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
