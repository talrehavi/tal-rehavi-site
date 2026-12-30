/* /free-guide (free guide form) and /full-diary (buy button).
   Fill these in when the guide and the payment page are ready.
   Until then the matching buttons stay hidden or inactive. */
(function () {
  'use strict';
  var LINKS = window.GUIDE_LINKS || { guide: '', instagram: 'https://www.instagram.com/tal.ai.marketing/', buy: '' };
  function wire(sel, url) {
    document.querySelectorAll(sel).forEach(function (a) { if (url) a.href = url; else if (sel !== '[data-buy]') a.hidden = true; });
  }
  wire('[data-guide]', LINKS.guide); wire('[data-ig]', LINKS.instagram); wire('[data-buy]', LINKS.buy);
  var note = document.getElementById('buy-note');
  if (note && !LINKS.buy) note.textContent = 'הרכישה תיפתח בקרוב.';

  var form = document.getElementById('free');
  if (!form) return;
  var f = form.elements, status = document.getElementById('g-status'), btn = form.querySelector('[type=submit]');
  var started = Date.now(), label = btn.textContent;
  function setErr(input, msg) {
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    document.getElementById(input.id + '-e').textContent = msg;
  }
  [f.name, f.email].forEach(function (i) { i.addEventListener('input', function () { setErr(i, ''); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    setErr(f.name, f.name.value.trim().length < 2 ? 'חסר שם' : '');
    setErr(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? '' : 'צריך כתובת אימייל מלאה');
    var bad = form.querySelector('[aria-invalid=true]');
    if (bad) { bad.focus(); return; }
    var q = new URLSearchParams(location.search);
    btn.disabled = true; btn.textContent = 'שולח…';
    fetch('/api/lead', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        list: 'free-guide', name: f.name.value.trim(), email: f.email.value.trim(), service: 'מדריך חינמי',
        message: f.news.checked ? 'אישור לקבלת טיפים והצעות: כן' : 'אישור לקבלת טיפים והצעות: לא',
        website: f.website.value, elapsed: Date.now() - started, page: location.pathname,
        utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || ''
      })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'free_guide_signup' });
      form.querySelector('.ask').hidden = true;
      var done = form.querySelector('.done');
      done.hidden = false; done.focus();
    }).catch(function () {
      btn.disabled = false; btn.textContent = label;
      status.innerHTML = 'השליחה לא הצליחה. אפשר לנסות שוב, או לכתוב לי <a href="https://wa.me/972549599976">בוואטסאפ</a>.';
    });
  });
})();
