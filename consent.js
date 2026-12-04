/* Cookie consent + Google Consent Mode v2.
   Loaded in <head> before analytics.js, so Google tags start with consent
   denied and only set analytics/ads cookies after the visitor agrees.
   The choice is stored in localStorage ("tm-consent": "all" | "essential").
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
  var css = '#tm-consent{position:fixed;z-index:90;inset-inline:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));max-width:560px;margin-inline-start:auto;background:#282C2D;color:#F9F7F3;border-radius:20px;padding:20px 22px;box-shadow:0 24px 48px -16px rgba(0,0,0,.45);font-family:Assistant,system-ui,sans-serif;font-size:16px;line-height:1.6;direction:rtl;text-align:right}'
    + '#tm-consent h2{margin:0 0 6px;font-family:Heebo,Assistant,sans-serif;font-weight:500;font-size:19px;color:#F9F7F3}'
    + '#tm-consent p{margin:0 0 14px;color:#D8D4CC}'
    + '#tm-consent a{color:#F9F7F3;font-weight:600;text-decoration:underline}'
    + '#tm-consent .tm-c-btns{display:flex;flex-wrap:wrap;gap:10px}'
    + '#tm-consent button{min-height:44px;padding:10px 20px;border-radius:999px;font:600 16px Assistant,system-ui,sans-serif;cursor:pointer;border:1px solid rgba(249,247,243,.55);background:transparent;color:#F9F7F3}'
    + '#tm-consent button.tm-c-yes{background:#F9F7F3;color:#282C2D;border-color:#F9F7F3}'
    + '#tm-consent button:focus-visible,#tm-consent a:focus-visible{outline:2px solid #B7C7BC;outline-offset:3px}';

  function open() {
    if (box) { box.querySelector('button').focus(); return; }
    lastFocus = d.activeElement;
    if (!d.getElementById('tm-consent-css')) {
      var st = d.createElement('style'); st.id = 'tm-consent-css'; st.textContent = css; d.head.appendChild(st);
    }
    box = d.createElement('section');
    box.id = 'tm-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-labelledby', 'tm-consent-h');
    box.innerHTML = '<h2 id="tm-consent-h">עוגיות באתר</h2>'
      + '<p>אני משתמשת בעוגיות של Google Analytics כדי להבין איך משתמשים באתר ולשפר אותו. אפשר לאשר, או להשאיר רק את מה שהאתר צריך כדי לעבוד. פרטים ב<a href="/privacy">מדיניות הפרטיות</a>.</p>'
      + '<div class="tm-c-btns"><button type="button" class="tm-c-yes" data-c="all">אישור כל העוגיות</button><button type="button" data-c="essential">רק עוגיות חיוניות</button></div>';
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
