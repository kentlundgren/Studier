/* Gemensam bläddring för bildspelen.
   UPPDATERING 2026-12-23: första versionen. */
(function () {
  var d = document;
  var root = d.documentElement;
  var slides = [].slice.call(d.querySelectorAll('.slide'));
  var links = [].slice.call(d.querySelectorAll('.steps a'));
  var modal = d.getElementById('modal');
  var i = 0;
  var $ = function (id) { return d.getElementById(id); };

  root.classList.add('js');

  function show(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    links.forEach(function (a, k) { a.classList.toggle('on', k === +slides[i].dataset.steg); });
    $('nr').textContent = (i + 1) + ' av ' + slides.length;
    $('prev').disabled = i === 0;
    $('next').disabled = i === slides.length - 1;
  }

  function go(n) {
    show(n);
    history.replaceState(null, '', '#bild-' + (i + 1));
  }

  function fromHash() {
    var m = location.hash.match(/^#bild-(\d+)$/);
    show(m ? m[1] - 1 : 0);
  }

  function all(on) {
    root.classList.toggle('all', on);
    $('allBtn').textContent = on ? 'En i taget' : 'Visa alla';
    $('allBtn').setAttribute('aria-pressed', on);
  }

  function modalOpen() { return modal.classList.contains('show'); }

  /* Klick på rubriken kopierar länken till bilden. */
  slides.forEach(function (s) {
    var h = s.querySelector('h2');
    var a = h.querySelector('a.anchor');
    h.style.cursor = 'pointer';
    h.addEventListener('click', function (e) {
      e.preventDefault();
      var url = location.href.split('#')[0] + a.getAttribute('href');
      history.replaceState(null, '', a.getAttribute('href'));
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(url).then(function () {
        var t = d.createElement('span');
        t.className = 'copied';
        t.textContent = 'Länken är kopierad';
        h.appendChild(t);
        setTimeout(function () { t.remove(); }, 1600);
      });
    });
  });

  addEventListener('hashchange', function () { all(false); fromHash(); });
  $('prev').addEventListener('click', function () { go(i - 1); });
  $('next').addEventListener('click', function () { go(i + 1); });
  $('allBtn').addEventListener('click', function () { all(!root.classList.contains('all')); });

  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { modal.classList.remove('show'); return; }
    if (e.altKey || e.ctrlKey || e.metaKey || modalOpen()) return;
    var onControl = e.target.closest && e.target.closest('button, a');
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) {
      e.preventDefault();
      go(i + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      go(i - 1);
    } else if (/^[1-9]$/.test(e.key)) {
      go(+e.key - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      if (d.fullscreenElement) d.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
    }
  });

  var x = null;
  var y = null;
  var t0 = 0;
  addEventListener('touchstart', function (e) {
    var skip = modalOpen() || (e.target.closest && e.target.closest('.table-wrap'));
    x = skip ? null : e.touches[0].clientX;
    y = e.touches[0].clientY;
    t0 = Date.now();
  }, { passive: true });
  addEventListener('touchend', function (e) {
    if (x === null || root.classList.contains('all')) return;
    var dx = e.changedTouches[0].clientX - x;
    var dy = e.changedTouches[0].clientY - y;
    x = null;
    if (Date.now() - t0 < 800 && Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(i + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  $('techBtn').addEventListener('click', function () {
    modal.classList.add('show');
    $('close').focus();
  });
  $('close').addEventListener('click', function () { modal.classList.remove('show'); });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.classList.remove('show');
  });

  fromHash();
})();
