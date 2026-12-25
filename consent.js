/* Cookie consent + Google Consent Mode v2.
   Loaded in <head> before analytics.js, so Google tags start with consent
   denied and only set analytics/ads cookies after the visitor agrees.
   The choice is stored in localStorage ("tm-consent": "all" | "essential").
   Closing the banner with the X counts as "essential": nothing is granted.
   Any element with [data-consent-settings] reopens the banner. */
(function () {
  var KEY = 'tm-consent';
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function state(all) {
    var v = all ? 'granted' : 'denied';
    return { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v };
  }

  var def = state(false);
  def.wait_for_update = 500;
  gtag('consent', 'default', def);
  var stored = read();
  if (stored === 'all') gtag('consent', 'update', state(true));

  function apply(choice) {
    save(choice);
    gtag('consent', 'update', state(choice === 'all'));
    w.dataLayer.push({ event: 'consent_update', consent_choice: choice });
    close();
  }

  var box = null, lastFocus = null;
  var css = '#tm-consent{position:fixed;z-index:90;inset-inline:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));max-width:520px;margin-inline:auto;box-sizing:border-box;display:flex;align-items:center;gap:12px;background:rgba(40,44,45,.97);color:#F9F7F3;border:1px solid rgba(183,199,188,.3);border-radius:18px;padding:10px 14px 10px 6px;box-shadow:0 16px 40px -12px rgba(0,0,0,.5);font-family:Assistant,system-ui,sans-serif;font-size:15px;line-height:1.4;direction:rtl;text-align:right;animation:tm-c-in .4s ease-out}'
    + '@keyframes tm-c-in{from{opacity:0;transform:translateY(16px)}}'
    + '@media (prefers-reduced-motion:reduce){#tm-consent{animation:none}}'
    + '#tm-consent svg{flex:none;display:block}'
    + '#tm-consent p{flex:1;min-width:0;margin:0;color:#D8D4CC}'
    + '#tm-consent a{color:#B7C7BC;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}'
    + '#tm-consent button{flex:none;min-height:44px;border:0;cursor:pointer;font:700 15px Assistant,system-ui,sans-serif}'
    + '#tm-consent .tm-c-yes{padding:10px 18px;border-radius:12px;background:#B7C7BC;color:#282C2D;white-space:nowrap}'
    + '#tm-consent .tm-c-yes:hover{background:#F9F7F3}'
    + '#tm-consent .tm-c-no{width:44px;margin-inline-start:-8px;padding:0;display:grid;place-items:center;border-radius:12px;background:transparent;color:#D8D4CC}'
    + '#tm-consent .tm-c-no:hover{color:#F9F7F3}'
    + '#tm-consent button:focus-visible,#tm-consent a:focus-visible{outline:2px solid #F9F7F3;outline-offset:2px}'
    + '@media (max-width:400px){#tm-consent{gap:10px;font-size:14px}#tm-consent .tm-c-yes{padding:10px 13px}}';
  var cookie = '<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2a14 14 0 1 0 14 14 5 5 0 0 1-6-5 5 5 0 0 1-6-5 5 5 0 0 1-2-4Z" fill="#E2DDD3"/><g fill="#282C2D"><circle cx="11" cy="11" r="2"/><circle cx="9" cy="19" r="1.7"/><circle cx="17" cy="16" r="1.8"/><circle cx="16" cy="24" r="2"/><circle cx="23" cy="20" r="1.7"/></g></svg>';
  var cross = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function open() {
    if (box) { box.querySelector('button').focus(); return; }
    lastFocus = d.activeElement;
    if (!d.getElementById('tm-consent-css')) {
      var st = d.createElement('style'); st.id = 'tm-consent-css'; st.textContent = css; d.head.appendChild(st);
    }
    box = d.createElement('section');
    box.id = 'tm-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'עוגיות באתר');
    box.innerHTML = cookie
      + '<p>אני משתמשת בעוגיות כדי לשפר את האתר. <a href="/privacy">פרטיות</a></p>'
      + '<button type="button" class="tm-c-yes" data-c="all">אישור הכול</button>'
      + '<button type="button" class="tm-c-no" data-c="essential" aria-label="סגירה, רק עוגיות חיוניות" title="רק עוגיות חיוניות">' + cross + '</button>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]');
      if (b) apply(b.getAttribute('data-c'));
    });
    d.body.appendChild(box);
  }
  function close() {
    if (!box) return;
    box.remove(); box = null;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  function init() {
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-consent-settings]');
      if (t) { e.preventDefault(); lastFocus = t; open(); }
    });
    if (stored !== 'all' && stored !== 'essential') open();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
