/* /prompts: copy buttons, and links such as /prompts#p6 that open the right prompt. */
(function () {
  'use strict';
  function openHash() {
    var d = /^#p\d+$/.test(location.hash) && document.querySelector(location.hash);
    if (d) { d.open = true; d.scrollIntoView(); }
  }
  addEventListener('hashchange', openHash); openHash();

  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var label = b.querySelector('span'), box = document.getElementById(b.dataset.copy), timer;
    function say(text, done) {
      label.textContent = text; b.classList.toggle('done', done); clearTimeout(timer);
      timer = setTimeout(function () { label.textContent = 'להעתיק'; b.classList.remove('done'); }, 3000);
      if (done) b.parentNode.querySelector('.gpt').hidden = false;
    }
    function fallback() {
      var t = document.createElement('textarea'), ok = false;
      t.value = box.textContent; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, t.value.length);
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      t.remove();
      if (ok) return say('הועתק', true);
      getSelection().selectAllChildren(box); say('הטקסט מסומן, העתיקו אותו', false);
    }
    b.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.textContent).then(function () { say('הועתק', true); }, fallback);
      else fallback();
    });
  });
})();
