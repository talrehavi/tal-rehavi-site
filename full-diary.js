/* /full-diary: the before/after switch and the buy button. Put the payment address in LINKS.buy when it is ready. */
(function () {
  'use strict';
  var LINKS = window.GUIDE_LINKS || { buy: '' };
  document.querySelectorAll('[data-buy]').forEach(function (a) {
    if (LINKS.buy) a.href = LINKS.buy;
    else { a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true'); }
  });
  var note = document.getElementById('buy-note');
  if (note && !LINKS.buy) note.textContent = 'הרכישה תיפתח בקרוב.';

  var prof = document.getElementById('prof');
  var buttons = document.querySelectorAll('[data-state]');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      prof.setAttribute('data-now', b.getAttribute('data-state'));
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    });
  });
})();
