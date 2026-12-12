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
