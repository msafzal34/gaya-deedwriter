(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Scroll reveal
  var reveals = document.querySelectorAll('.fx-reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 0.08 + 's';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (reduceMotion || !finePointer) return;

  // 3D tilt on service cards, with a glow that follows the cursor
  document.querySelectorAll('[data-fx-tilt]').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', (x - 0.5) * 14 + 'deg');
      card.style.setProperty('--rx', (0.5 - y) * 14 + 'deg');
      card.style.setProperty('--mx', x * 100 + '%');
      card.style.setProperty('--my', y * 100 + '%');
    });
    card.addEventListener('mouseleave', function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  // Hero document stack follows the mouse
  var scene = document.querySelector('[data-fx-parallax]');
  if (scene) {
    var stack = scene.querySelector('.fx-stack');
    window.addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5;
      var y = e.clientY / window.innerHeight - 0.5;
      stack.style.setProperty('--ry', -24 + x * 30 + 'deg');
      stack.style.setProperty('--rx', 14 - y * 20 + 'deg');
    });
  }
})();
