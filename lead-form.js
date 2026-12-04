/* Contact form: validates in the browser, posts JSON to /api/lead (a Vercel
   function that forwards the lead to Zapier), pushes `generate_lead` to the
   dataLayer for GTM, then sends the visitor to /thanks.
   First-touch UTM parameters are kept in sessionStorage so a visitor who lands
   on a blog post and converts on the home page is still attributed. */
(function () {
  var UTM_KEY = 'tm-utm';
  function readUtm() { try { return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}'); } catch (e) { return {}; } }
  (function captureUtm() {
    try {
      var q = new URLSearchParams(location.search);
      if (!q.get('utm_source')) return;
      if (sessionStorage.getItem(UTM_KEY)) return;
      sessionStorage.setItem(UTM_KEY, JSON.stringify({
        utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '',
        utm_campaign: q.get('utm_campaign') || '', landing: location.pathname
      }));
    } catch (e) {}
  })();

  var form = document.getElementById('leadForm');
  if (!form) return;
  var status = document.getElementById('lf-status');
  var btn = form.querySelector('button[type="submit"]');
  var started = Date.now();

  function setErr(input, msg) {
    var el = document.getElementById(input.id + '-err');
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    if (el) el.textContent = msg || '';
  }
  function validate() {
    var ok = true, first = null;
    var name = form.elements.name, phone = form.elements.phone, email = form.elements.email;
    var digits = phone.value.replace(/[^\d]/g, '');
    var checks = [
      [name, name.value.trim().length < 2 ? 'נא לכתוב שם' : ''],
      [phone, digits.length < 9 || digits.length > 13 ? 'נא לכתוב מספר טלפון תקין' : ''],
      [email, email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? 'כתובת האימייל לא נראית תקינה' : '']
    ];
    checks.forEach(function (c) { setErr(c[0], c[1]); if (c[1]) { ok = false; first = first || c[0]; } });
    if (first) first.focus();
    return ok;
  }
  ['name', 'phone', 'email'].forEach(function (n) {
    form.elements[n].addEventListener('input', function () { if (this.getAttribute('aria-invalid')) setErr(this, ''); });
  });

  function fail() {
    status.className = 'lf-status is-error';
    status.innerHTML = 'משהו השתבש בשליחה. אפשר לנסות שוב, או לכתוב לי ישירות <a href="https://wa.me/972549599976">בוואטסאפ</a>.';
    btn.disabled = false; btn.textContent = 'שליחת הפרטים';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'lf-status'; status.textContent = '';
    if (!validate()) return;
    var utm = readUtm();
    var data = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      business: form.elements.business.value.trim(),
      service: form.elements.service.value,
      budget: form.elements.budget.value,
      message: form.elements.message.value.trim(),
      website: form.elements.website.value,
      elapsed: Date.now() - started,
      page: location.pathname,
      utm_source: utm.utm_source || '',
      utm_medium: utm.utm_medium || '',
      utm_campaign: utm.utm_campaign || ''
    };
    btn.disabled = true; btn.textContent = 'שולח…';
    fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function () {
        var go = function () { location.href = '/thanks'; };
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead', lead_service: data.service || 'לא צוין', lead_budget: data.budget || 'לא צוין', eventCallback: go, eventTimeout: 1200 });
        setTimeout(go, 1500);
      })
      .catch(fail);
  });
})();
