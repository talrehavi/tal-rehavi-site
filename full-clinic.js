/* /full-clinic: the fill-in example, and the "tell me when it's out" form.
   The form posts to /api/lead like the contact form, marked as the guide's list. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  /* ── Fill-in example ── */
  var what = $('f-what'), city = $('f-city'), who = $('f-who');
  var picks = [
    ['שיאצו', 'אנשים שעובדים מול מחשב'],
    ['רפלקסולוגיה', 'מי שמחפש רגע של שקט בגוף'],
    ['פיזיותרפיה', 'מי שחוזר לפעילות אחרי פציעה'],
    ['טיפולי פנים', 'נשים שרוצות טיפוח פשוט'],
    ['עיסוי', 'מי שמרגיש תפוס בסוף השבוע']
  ];
  var group = document.querySelector('.picks');
  picks.forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = p[0];
    b.addEventListener('click', function () { what.value = p[0]; who.value = p[1]; render(); });
    group.appendChild(b);
  });
  function val(el, fallback) { return el.value.trim().replace(/[.\s]+$/, '') || fallback; }
  function render() {
    var w = val(what, '______'), c = val(city, '______'), h = val(who, '______');
    var ig = w + ' ב' + c + '\nמתאים במיוחד ל' + h + '\nלקביעת תור שלחו הודעה';
    $('o-ig').textContent = ig;
    $('ig-count').textContent = ig.length <= 150 ? ig.length + ' תווים מתוך 150, נכנס' : ig.length + ' תווים. צריך לקצר ל־150';
    $('o-g').textContent = 'קליניקה ל' + w + ' ב' + c + '. הטיפול מתאים במיוחד ל' + h + '. בפגישה הראשונה נכיר, נבין מה אתם צריכים ונתאים את הטיפול. לקביעת תור אפשר להתקשר או לשלוח הודעה.';
    group.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === w)); });
  }
  [what, city, who].forEach(function (el) { el.addEventListener('input', render); });
  $('fill').addEventListener('submit', function (e) { e.preventDefault(); });
  document.querySelectorAll('.copy').forEach(function (b) {
    var label = b.textContent;
    function say(t) { b.textContent = t; $('copied').textContent = t; setTimeout(function () { b.textContent = label; }, 2000); }
    b.addEventListener('click', function () {
      var el = $(b.getAttribute('data-copy'));
      function select() {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
        say('הטקסט מסומן, אפשר להעתיק');
      }
      if (!navigator.clipboard) return select();
      navigator.clipboard.writeText(el.textContent).then(function () { say('הועתק'); }, select);
    });
  });
  render();

  /* ── Waiting list ── */
  var form = $('wait'), status = $('w-status'), btn = form.querySelector('[type=submit]');
  var started = Date.now(), label = btn.textContent;
  var f = form.elements;
  function setErr(input, msg) {
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    $(input.id + '-e').textContent = msg;
  }
  ['name', 'phone', 'email'].forEach(function (n) { f[n].addEventListener('input', function () { setErr(this, ''); }); });
  function valid() {
    var digits = f.phone.value.replace(/\D/g, '');
    var checks = [
      [f.name, f.name.value.trim().length < 2 ? 'נא לכתוב שם' : ''],
      [f.phone, digits.length < 9 || digits.length > 13 ? 'נא לכתוב מספר טלפון מלא' : ''],
      [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? '' : 'נא לכתוב כתובת אימייל מלאה']
    ];
    checks.forEach(function (c) { setErr(c[0], c[1]); });
    var bad = checks.filter(function (c) { return c[1]; })[0];
    if (bad) bad[0].focus();
    return !bad;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    if (!valid()) return;
    var q = new URLSearchParams(location.search);
    btn.disabled = true; btn.textContent = 'שולח…';
    fetch('/api/lead', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(),
        service: 'מדריך קליניקה מלאה', message: 'רשימת המתנה למדריך', website: f.website.value,
        elapsed: Date.now() - started, page: location.pathname,
        utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || ''
      })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'guide_waitlist', guide: 'full-clinic' });
      form.reset(); btn.hidden = true;
      status.textContent = 'נרשמתם. אעדכן אתכם כשהמדריך יוצא.';
    }).catch(function () {
      btn.disabled = false; btn.textContent = label;
      status.innerHTML = 'השליחה לא הצליחה. אפשר לנסות שוב, או לכתוב לי <a href="https://wa.me/972549599976">בוואטסאפ</a>.';
    });
  });
})();
