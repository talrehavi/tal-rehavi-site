/* /free-guide: the examples follow the reader's own field, city and clinic name.
   Nothing is sent anywhere; choices stay in this browser only. */
(function () {
  'use strict';
  var F = {
    cosmetics: { img: 'cosmetics', pro: 'קוסמטיקה', q: 'טיפול פנים', svc: 'טיפול פנים לעור רגיש', f: ['טיפול פנים', 'לעור רגיש'], pairs: [['הידרציה עמוקה', 'טיפול פנים לעור יבש'], ['אנטי אייג׳ינג', 'טיפול פנים לגיל 50'], ['טיפול לעור אקנאי', 'ניקוי פנים לנוער']], bio: ['טיפולי פנים לעור רגיש ולעור בוגר', 'אבחון לפני כל טיפול'], ask: 'מותר להתאפר אחרי הטיפול?' },
    aesthetics: { img: 'aesthetics', pro: 'רפואה אסתטית', q: 'רופאה אסתטית', svc: 'ייעוץ לפני טיפול אסתטי', f: ['רפואה אסתטית', 'ייעוץ ראשון'], pairs: [['אסתטיקה מתקדמת', 'רופאה אסתטית'], ['טיפול בנגעי פיגמנט', 'הסרת כתמים בלייזר'], ['אבחון קליני', 'ייעוץ לפני טיפול אסתטי']], bio: ['ייעוץ אישי לפני כל טיפול', 'מסבירים מה מתאים, ומה לא'], ask: 'איך יודעים מה מתאים לי?' },
    physio: { img: 'physio', pro: 'פיזיותרפיה', q: 'פיזיותרפיה לגב', svc: 'פיזיותרפיה לגב תחתון', f: ['פיזיותרפיה', 'לגב תחתון'], pairs: [['טיפול מנואלי', 'פיזיותרפיה לגב תחתון'], ['שיקום אורתופדי', 'פיזיותרפיה אחרי ניתוח ברך'], ['אימון פרופריוספטיבי', 'תרגילים לשיווי משקל']], bio: ['לכאבי גב, כתף וברך', 'טיפול אישי, ותרגול ברור לבית'], ask: 'צריך הפניה מרופא?' },
    massage: { img: 'massage', pro: 'שיאצו ועיסוי', q: 'עיסוי שיאצו', svc: 'עיסוי שיאצו לכתפיים תפוסות', f: ['עיסוי שיאצו', 'לכתפיים תפוסות'], pairs: [['עבודת מרידיאנים', 'עיסוי שיאצו'], ['שחרור מיופציאלי', 'עיסוי לכתפיים תפוסות'], ['טיפול פרה־נטאלי', 'עיסוי לנשים בהיריון']], bio: ['לצוואר, לכתפיים ולגב', 'מתחילים תמיד בשיחה קצרה'], ask: 'שיאצו עושים עם בגדים?' },
    reflexology: { img: 'reflexology', pro: 'רפלקסולוגיה', q: 'רפלקסולוגיה', svc: 'רפלקסולוגיה לנשים בהיריון', f: ['רפלקסולוגיה', 'לנשים בהיריון'], pairs: [['רפלקסולוגיה הוליסטית', 'עיסוי כפות רגליים'], ['ליווי פרה־נטאלי', 'רפלקסולוגיה בהיריון'], ['טיפול בנקודות רפלקס', 'טיפול בכפות הרגליים']], bio: ['טיפול בכפות הרגליים, גם בהיריון', 'מתחילים תמיד בשיחה קצרה'], ask: 'זה כואב?' },
    spa: { img: 'shelf', pro: 'ספא', q: 'ספא זוגי', svc: 'עיסוי זוגי ליום נישואין', f: ['עיסוי זוגי', 'ליום נישואין'], pairs: [['חוויה הוליסטית לשניים', 'עיסוי זוגי'], ['חבילת פינוק', 'ספא ליום הולדת'], ['Hot Stone', 'עיסוי באבנים חמות']], bio: ['עיסוי זוגי וטיפולי גוף', 'חדר שקט, וזמן שהוא רק שלכם'], ask: 'מה מביאים איתנו?' }
  };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var IMG = window.GUIDE_IMG || function (n) { return '/assets/guide/' + n + '.webp'; };
  var name = $('#c-name'), city = $('#c-city');
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  var saved = {}; try { saved = JSON.parse(store.get('guide-clinic')) || {}; } catch (e) { saved = {}; }
  if (saved.name) name.value = saved.name;
  if (saved.city) city.value = saved.city;
  var pick = $('input[name=field][value="' + (F[saved.field] ? saved.field : 'cosmetics') + '"]');
  pick.checked = true;

  function draw() {
    var key = $('input[name=field]:checked').value, d = F[key];
    var c = city.value.trim() || 'רעננה', n = name.value.trim() || 'הקליניקה של נועה', inC = 'ב' + c;
    var T = {
      name: n, city: inC, pro: d.pro, svc: d.svc, q: d.q + ' ' + inC, f1: d.f[0], f2: d.f[1], f3: inC, full: d.f[0] + ' ' + d.f[1] + ' ' + inC,
      ig: n + ' | ' + d.pro + ' ' + inC, b1: d.bio[0], b2: d.bio[1], ask: d.ask,
      msg: 'היי, תודה שהיית אצלנו ב' + n.replace(/^ה(?=קליניקה)/, '') + '. אם בא לך לספר בגוגל איך היה, זה עוזר לאנשים שמתלבטים. במילים שלך, ורק אם נוח: [קישור]'
    };
    $$('[data-t]').forEach(function (e) { var v = T[e.dataset.t]; if (e.textContent !== v) e.textContent = v; });
    $$('[data-pair]').forEach(function (e) { var p = e.dataset.pair.split('.'); e.textContent = d.pairs[p[0]][p[1]]; });
    $$('[data-img]').forEach(function (e) { e.src = IMG(d.img); });
    $('#doctors').hidden = key !== 'aesthetics';
    store.set('guide-clinic', JSON.stringify({ field: key, name: name.value.trim(), city: city.value.trim() }));
  }
  $('#clinic').addEventListener('input', draw);
  $('#clinic').addEventListener('submit', function (e) { e.preventDefault(); $('#p1').scrollIntoView(); });
  draw();

  // Copy buttons
  $$('[data-copy]').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var text = b.dataset.copy.split(' ').map(function (id) { return document.getElementById(id).innerText.trim(); }).join('\n');
      var ok = function () { b.textContent = 'הועתק'; setTimeout(function () { b.textContent = label; }, 2200); };
      var old = function () {
        var t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
        var done = false; try { done = document.execCommand('copy'); } catch (e) { done = false; }
        t.remove(); if (done) ok(); else b.textContent = 'סמנו את הטקסט והעתיקו';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, old); else old();
    });
  });

  // Month list
  var boxes = $$('#month input'), done = (store.get('guide-month') || '').split(',');
  function count() {
    var n = boxes.filter(function (x) { return x.checked; }).length;
    $('#month-n').textContent = n === 4 ? 'סיימתם. כל הכבוד.' : n ? 'סימנתם ' + n + ' מתוך 4' : 'סמנו כל שבוע שסיימתם. הסימון נשמר במכשיר הזה.';
  }
  boxes.forEach(function (b) {
    b.checked = done.indexOf(b.value) > -1;
    b.addEventListener('change', function () { store.set('guide-month', boxes.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }).join(',')); count(); });
  });
  count();

  // Mark the chapter being read
  var links = $$('.toc a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.hash === '#' + e.target.id;
          if (on) { a.setAttribute('aria-current', 'true'); var u = a.parentNode; u.scrollTo({ left: a.offsetLeft - (u.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); } else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -65% 0px' });
    $$('.ch').forEach(function (s) { io.observe(s); });
  }
})();
