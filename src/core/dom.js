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
