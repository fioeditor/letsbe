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
