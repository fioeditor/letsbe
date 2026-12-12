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
