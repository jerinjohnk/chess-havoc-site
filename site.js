// Small progressive touches. The page reads and works with this file missing.
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sections rise into place as they come into view.
  var items = document.querySelectorAll('.reveal');
  if (still || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { seen.observe(el); });
  }

  // The moving picture behind the title is fetched after the page has loaded, and not at all
  // for someone who asked for less motion or to save data.
  var clip = document.querySelector('.hero-media video');
  var saving = navigator.connection && navigator.connection.saveData;
  if (clip && !still && !saving) {
    var start = function () {
      clip.src = clip.getAttribute('data-src');
      clip.addEventListener('playing', function () { clip.classList.add('on'); }, { once: true });
      var p = clip.play();
      if (p && p.catch) p.catch(function () {});
    };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    // Nothing plays while the title is off screen.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (!clip.src) return;
        if (entries[0].isIntersecting) { var p = clip.play(); if (p && p.catch) p.catch(function () {}); }
        else clip.pause();
      }).observe(clip);
    }
  }

  // The header gains its backing once the page has moved.
  var header = document.querySelector('.site-header');
  if (header) {
    var mark = function () { header.classList.toggle('scrolled', window.scrollY > 24); };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
  }
})();
