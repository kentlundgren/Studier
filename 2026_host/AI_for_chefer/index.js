/* Startsidan för AI för chefer och ledare. UPPDATERING 2026-12-23: första versionen. */
(function () {
  var d = document;

  /* Figurernas repliker. Den första står redan i HTML. */
  var repliker = {
    deltagare: [
      'Hör ni mig? Jag tror att jag har mikrofonen avstängd.',
      'Går det att spåra ett fel tillbaka till rätt dokument?',
      'Vem äger datan? Inte IT, tydligen.'
    ],
    uggla: [
      'Fråga 1: Har du läst boken? Fråga 2: Helt säkert?',
      'Hoho! Vad är generativ AI?',
      'Vissa svar ser rätt ut och är fel. Gäller inte bara quiz.'
    ],
    controller: [
      'Vad finns, och vad har jag faktiskt prövat?',
      'En idé är inte samma sak som något jag har testat.',
      'Data är knepigare än koden.'
    ],
    granskare: [
      'Ekonomen: Jag räknar för hand mot kända exempel.',
      'Juristen: Är det en lag eller bara ett förslag?',
      'Båda: Inget publiceras förrän vi har tittat.'
    ],
    robot: [
      'Jag har skrivit tusen rader kod! Får jag publicera nu?',
      'Nej? Inte ens en liten siffra?',
      'Okej. Jag väntar på verksamhetsledaren.'
    ],
    flagga: [
      'Högst 3,5 minuter. Klockan går!',
      'En bild, två bilder, tre bilder. Sedan stopp.',
      'God jul först!'
    ]
  };
  var nasta = {};

  d.querySelectorAll('.figur').forEach(function (figur) {
    figur.addEventListener('click', function () {
      var namn = figur.getAttribute('data-figur');
      nasta[namn] = ((nasta[namn] || 0) + 1) % repliker[namn].length;
      d.getElementById('b-' + namn).textContent = repliker[namn][nasta[namn]];
      figur.classList.remove('hopp');
      void figur.offsetWidth;
      figur.classList.add('hopp');
    });
  });

  /* Klick på en rubrik kopierar länken dit. */
  function visaMeddelande(text) {
    var m = d.createElement('div');
    m.className = 'meddelande';
    m.setAttribute('role', 'status');
    m.textContent = text;
    d.body.appendChild(m);
    setTimeout(function () { m.remove(); }, 2500);
  }
  d.querySelectorAll('main h2[id], main h3[id], .hero h1[id]').forEach(function (rubrik) {
    rubrik.tabIndex = 0;
    function dela() {
      history.replaceState(null, '', '#' + rubrik.id);
      if (!navigator.clipboard) { return; }
      navigator.clipboard.writeText(location.href).then(function () {
        visaMeddelande('Direktlänk kopierad: ' + location.href);
      }, function () {
        visaMeddelande('Länken finns i adressfältet.');
      });
    }
    rubrik.addEventListener('click', dela);
    rubrik.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { dela(); }
    });
  });

  /* Julen: snö och tomte, av tills någon slår på den. */
  var tomte = [
    '<svg viewBox="0 0 60 80">',
    '<path d="M6 80 Q8 46 30 46 Q52 46 54 80 Z" fill="#c62b36"/>',
    '<circle cx="30" cy="36" r="14" fill="#f2c9a8"/>',
    '<path d="M13 38 Q30 82 47 38 Q30 50 13 38 Z" fill="#fff"/>',
    '<path d="M14 28 Q24 -8 50 8 Q38 12 46 28 Z" fill="#c62b36"/>',
    '<circle cx="50" cy="9" r="5" fill="#fff"/>',
    '<circle cx="25" cy="35" r="2" fill="#14222e"/>',
    '<circle cx="35" cy="35" r="2" fill="#14222e"/>',
    '<circle cx="30" cy="40" r="3.5" fill="#e59a85"/>',
    '</svg>'
  ].join('');
  var knapp = d.getElementById('julknapp');
  var pynt = [];

  function julPa() {
    var sno = d.createElement('div');
    sno.className = 'sno';
    var antal = innerWidth < 600 ? 25 : 55;
    for (var k = 0; k < antal; k++) {
      var flinga = d.createElement('i');
      var storlek = 3 + Math.random() * 4;
      flinga.style.left = Math.random() * 100 + '%';
      flinga.style.width = flinga.style.height = storlek + 'px';
      flinga.style.animationDuration = 9 + Math.random() * 12 + 's';
      flinga.style.animationDelay = -Math.random() * 20 + 's';
      sno.appendChild(flinga);
    }
    var t = d.createElement('div');
    t.className = 'tomte';
    t.innerHTML = tomte;
    pynt = [sno, t];
    pynt.forEach(function (e) {
      e.setAttribute('aria-hidden', 'true');
      d.body.appendChild(e);
    });
  }

  function visaJul(pa) {
    pynt.forEach(function (e) { e.remove(); });
    pynt = [];
    if (pa) { julPa(); }
    d.body.classList.toggle('jul', pa);
    knapp.textContent = pa ? 'Jul av' : 'Jul på';
    knapp.setAttribute('aria-pressed', pa);
  }

  var val = null;
  try { val = localStorage.getItem('jul-start'); } catch (e) { /* lagring avstängd */ }
  visaJul(val === 'on');
  knapp.addEventListener('click', function () {
    var pa = !d.body.classList.contains('jul');
    visaJul(pa);
    try { localStorage.setItem('jul-start', pa ? 'on' : 'off'); } catch (e) { /* lagring avstängd */ }
  });

  /* Teknikrutan */
  var modal = d.getElementById('modal');
  function visaModal(pa) { modal.classList.toggle('show', pa); }
  d.getElementById('techBtn').addEventListener('click', function () { visaModal(true); });
  d.getElementById('close').addEventListener('click', function () { visaModal(false); });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) { visaModal(false); }
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { visaModal(false); }
  });
})();
