/* /full-diary: the buy button. Put the payment address here when it is ready. */
(function () {
  'use strict';
  var LINKS = window.GUIDE_LINKS || { buy: '' };
  document.querySelectorAll('[data-buy]').forEach(function (a) { if (LINKS.buy) a.href = LINKS.buy; });
  var note = document.getElementById('buy-note');
  if (note && !LINKS.buy) note.textContent = 'הרכישה תיפתח בקרוב.';
})();
