/* Julpynt för bildspelet om delprov 2. Alla figurer är ritade i SVG här.
   UPPDATERING 2026-12-23: första versionen. */
(function () {
  var d = document;
  var body = d.body;
  /* Utan eget val är julen på till och med annandag jul. */
  var SLUT = new Date(2026, 11, 27);

  var nisse = [
    '<svg viewBox="0 0 40 60" aria-hidden="true">',
    '<path d="M6 60 Q8 34 20 34 Q32 34 34 60 Z" fill="#7b8794"/>',
    '<circle cx="20" cy="28" r="10" fill="#f2c9a8"/>',
    '<path d="M8 30 Q20 62 32 30 Q20 38 8 30 Z" fill="#f4f4f4"/>',
    '<path d="M8 23 Q18 -6 34 6 Q26 8 32 23 Z" fill="#c62b36"/>',
    '<circle cx="34" cy="7" r="4" fill="#fff"/>',
    '<circle cx="16" cy="27" r="1.6" fill="#14222e"/>',
    '<circle cx="24" cy="27" r="1.6" fill="#14222e"/>',
    '<circle cx="20" cy="31" r="2.6" fill="#e59a85"/>',
    '</svg>'
  ].join('');

  function ren(x, nos) {
    return [
      '<g transform="translate(' + x + ' 8)">',
      '<path d="M8 30 L4 46 M16 31 L18 46 M30 31 L28 46 M38 29 L44 44" ',
      'stroke="#6b4423" stroke-width="3" fill="none"/>',
      '<ellipse cx="22" cy="26" rx="19" ry="9" fill="#8a5a2e"/>',
      '<path d="M36 24 L46 12" stroke="#8a5a2e" stroke-width="7"/>',
      '<ellipse cx="50" cy="11" rx="9" ry="6" fill="#8a5a2e"/>',
      '<path d="M46 6 L42 -5 M44 0 L37 -2 M50 5 L53 -6 M52 0 L59 -2" ',
      'stroke="#d9b98c" stroke-width="2" fill="none"/>',
      '<circle cx="59" cy="12" r="3" fill="' + nos + '"/>',
      '</g>'
    ].join('');
  }

  var slade = [
    '<svg class="jul-slade" viewBox="0 0 300 64" aria-hidden="true">',
    '<path d="M70 36 L150 34 L225 34" stroke="#ffd76a" stroke-width="1.5" fill="none"/>',
    '<path d="M18 30 Q14 52 36 52 L76 52 Q84 46 80 30 L68 42 L40 42 Z" fill="#b3232f"/>',
    '<path d="M10 58 L84 58 Q94 58 92 48 M28 52 L26 58 M68 52 L70 58" ',
    'stroke="#ffd76a" stroke-width="3" fill="none"/>',
    '<circle cx="28" cy="30" r="11" fill="#5a3b1e"/>',
    '<path d="M42 44 Q42 22 56 22 Q68 24 68 44 Z" fill="#c62b36"/>',
    '<circle cx="55" cy="20" r="8" fill="#f2c9a8"/>',
    '<path d="M47 22 Q55 40 63 22 Q55 27 47 22 Z" fill="#fff"/>',
    '<path d="M47 15 Q52 -1 68 6 L63 15 Z" fill="#c62b36"/>',
    '<circle cx="68" cy="7" r="3.5" fill="#fff"/>',
    ren(105, '#5a3b1e'),
    ren(165, '#5a3b1e'),
    ren(228, '#ff4040'),
    '</svg>'
  ].join('');

  function slinga() {
    var farger = ['#ff5a5a', '#ffd76a', '#6fd08c', '#6ab4ff'];
    var s = '<svg class="jul-slinga" aria-hidden="true">';
    s += '<line x1="0" y1="3" x2="100%" y2="3" stroke="#2f6b46" stroke-width="2"/>';
    for (var k = 0; k < 24; k++) {
      s += '<circle cx="' + (2 + k * 4.2) + '%" cy="9" r="4" fill="' + farger[k % 4] + '"/>';
    }
    return s + '</svg>';
  }

  function mark() {
    var lampor = '';
    var farger = ['#ff5a5a', '#ffd76a', '#6fd08c'];
    [0, 120, 240].forEach(function (grader) {
      lampor += '<g transform="rotate(' + grader + ')">';
      lampor += '<path d="M-3 0 L0 -46 L4 0 Z" fill="#fff"/>';
      [14, 25, 36].forEach(function (r, k) {
        lampor += '<circle cx="0" cy="' + -r + '" r="2.6" fill="' + farger[k] + '"/>';
      });
      lampor += '</g>';
    });
    return [
      '<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">',
      '<path d="M0 104 Q90 84 190 102 T400 96 V130 H0 Z" fill="#f4f8ff"/>',
      '<path d="M296 102 L299 52 L303 52 L306 102 Z" fill="#dfe8f2"/>',
      '<g transform="translate(301 52)"><g class="jul-rotor">' + lampor + '</g></g>',
      '<g fill="#2f6b46">',
      '<path d="M60 100 L78 60 L96 100 Z"/>',
      '<path d="M88 102 L102 72 L116 102 Z"/>',
      '</g>',
      '<circle cx="78" cy="58" r="4" fill="#ffd76a"/>',
      '<text x="200" y="122" text-anchor="middle" font-size="15" font-weight="700" ',
      'fill="#b3232f">God jul!</text>',
      '</svg>'
    ].join('');
  }

  function element(klass, html) {
    var e = d.createElement('div');
    e.className = klass;
    e.innerHTML = html;
    return e;
  }

  /* Snö */
  var sno = element('jul-sno', '');
  sno.setAttribute('aria-hidden', 'true');
  var antal = innerWidth < 600 ? 30 : 70;
  for (var k = 0; k < antal; k++) {
    var flinga = d.createElement('i');
    var storlek = 3 + Math.random() * 5;
    flinga.style.left = Math.random() * 100 + '%';
    flinga.style.width = flinga.style.height = storlek + 'px';
    flinga.style.animationDuration = 9 + Math.random() * 12 + 's';
    flinga.style.animationDelay = -Math.random() * 20 + 's';
    sno.appendChild(flinga);
  }
  body.appendChild(sno);

  /* Himlen med släde och nissar */
  var himmel = element('jul-himmel', slinga() + slade);
  var nissar = [0, 1, 2].map(function () {
    var n = element('jul-nisse', nisse);
    himmel.appendChild(n);
    return n;
  });
  var main = d.querySelector('main');
  main.insertBefore(himmel, main.firstChild);

  /* Marken med vindkraftverket */
  var controls = d.querySelector('.controls');
  controls.parentNode.insertBefore(element('jul-mark', mark()), controls.nextSibling);

  /* Nissens replik på diskussionsbilden */
  var sista = d.getElementById('bild-13');
  if (sista) {
    sista.appendChild(element('jul-only jul-replik',
      nisse + '<p>God jul! Vem granskar tomtens AI-genererade önskelista?</p>'));
  }

  function flyttaNissar() {
    var platser = [8, 40, 72];
    nissar.forEach(function (n, k) {
      n.style.left = platser[k] + Math.random() * 16 + '%';
    });
  }
  flyttaNissar();
  new MutationObserver(flyttaNissar).observe(d.getElementById('nr'), { childList: true });

  /* Knappen */
  var knapp = d.createElement('button');
  knapp.type = 'button';
  knapp.className = 'jul-knapp';
  controls.appendChild(knapp);

  function visa(pa) {
    body.classList.toggle('jul', pa);
    knapp.textContent = pa ? 'Jul av' : 'Jul på';
    knapp.setAttribute('aria-pressed', pa);
  }

  var val = null;
  try { val = localStorage.getItem('jul'); } catch (e) { /* lagring avstängd */ }
  visa(val ? val === 'on' : new Date() < SLUT);

  knapp.addEventListener('click', function () {
    var pa = !body.classList.contains('jul');
    visa(pa);
    try { localStorage.setItem('jul', pa ? 'on' : 'off'); } catch (e) { /* lagring avstängd */ }
  });
})();
