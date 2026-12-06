/* 109s-ver124.js - v130.0 "الهوية العالمية: شريط إنستغرام أيقونات فقط + أيقونات المواد النظيفة + زر رجوع زجاجي" */
(function () {
  'use strict';
  if (window.__X128_INSTALLED) { return; }
  window.__X128_INSTALLED = true;

  /* ---------- 130.1 أيقونات نظيفة: الفيزياء بلا تشابك + أيقونة رياضيات جديدة + أيقونة تنزيل ---------- */
  try {
    if (typeof X17I !== 'undefined' && X17I) {
      /* الفيزياء: إهليلجات أصغر (8×3.2 بدل 9.5×4) فلا تتقاطع بشكل مشوه ولا تقترب من حواف الرسم */
      X17I.atom = '<circle cx="12" cy="12" r="1.4"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(120 12 12)"/>';
      /* الرياضيات: رمز الجذر مع سين — أيقونة خطية متسقة مع بقية المنظومة بدل أيقونة الكتاب */
      X17I.math = '<path d="M3.5 13.5h2l2.2 5L11 4.5h9.5"/><path d="M14.8 10.8 19 15"/><path d="M19 10.8 14.8 15"/>';
      /* التنزيل: سهم إلى خط — لزر التطبيق في المتصفح بأسلوب موحد بلا إيموجي */
      X17I.download = '<path d="M12 3.5v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4.5 20h15"/>';
    }
  } catch (eIcons) { /* صامت */ }

  /* ---------- 130.2 الشريط السفلي بأسلوب إنستغرام: أيقونات فقط بلا كتابة ---------- */
  /* المحرك في طبقة 78 يزرع الشريط بعد كل رسم؛ نستبدل دالة محتواه فبقية آليته (المراقب وإعادة الزرع) تعمل لصالح الشكل الجديد */
  window.x78NavHtml = function () {
    try {
      var page = ''; try { page = (ROUTE && ROUTE.page) || ''; } catch (e1) { page = ''; }
      var act = function (pages) { for (var i = 0; i < pages.length; i++) { if (pages[i] === page) { return ' bnav-on'; } } return ''; };
      var isApp = false; try { isApp = (typeof x76IsApp === 'function') ? x76IsApp() : false; } catch (e2) { isApp = false; }
      var av = '👤'; try { av = (typeof avatarHTML === 'function') ? avatarHTML(26, 'av-nav') : '👤'; } catch (e3) { av = '👤'; }
      var h = '';
      h += '<button class="bnav-btn x130-t' + act(['home', 'cycle', 'year', 'branch', 'subjecthub', 'pdflib']) + '" onclick="navigate(\'home\')" aria-label="الرئيسية">' + xi('home', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['subjects', 'subject', 'lesson', 'quiz']) + '" onclick="navigate(\'subjects\')" aria-label="المواد">' + xi('grid', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['dash', 'progress']) + '" onclick="navigate(\'dash\')" aria-label="التقدم">' + xi('chart', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['profile', 'account']) + '" onclick="navigate(\'profile\')" aria-label="ملفي">' + av + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['settings']) + '" onclick="navigate(\'settings\')" aria-label="الإعدادات">' + xi('gear', 25) + '</button>';
      if (!isApp) {
        h += '<button class="bnav-btn x130-t x130-appbtn" onclick="try{x77AppSheet()}catch(e){}" aria-label="التطبيق">' + xi('download', 25) + '</button>';
      }
      return h;
    } catch (eNav) { return ''; }
  };

  /* ---------- 130.3 مصلح الأيقونات: يستبدل القديم المتشابك وأيقونة الكتاب في بطاقات المواد والإيموجي ---------- */
  function x130IconSwap(el, name, sz) {
    try {
      if (!el || !el.parentNode) { return false; }
      var wrap = document.createElement('span');
      wrap.innerHTML = xi(name, sz);
      var nv = wrap.firstChild;
      if (!nv) { return false; }
      nv.setAttribute('data-x130', name);
      el.parentNode.replaceChild(nv, el);
      return true;
    } catch (eS) { return false; }
  }

  function x130FixIcons() {
    try {
      if (!document.body || typeof xi !== 'function' || typeof X17I === 'undefined') { return; }
      /* أ) أيقونة الفيزياء القديمة (إهليلجات 9.5) في أي مكان بالتطبيق */
      var olds = document.querySelectorAll('ellipse');
      for (var i = 0; i < olds.length; i++) {
        try {
          var el = olds[i];
          if (el.getAttribute('rx') !== '9.5') { continue; }
          var svg = el.closest ? el.closest('svg') : null;
          if (!svg || svg.getAttribute('data-x130') === 'atom') { continue; }
          var sz = parseInt(svg.getAttribute('width') || '24', 10) || 24;
          x130IconSwap(svg, 'atom', sz);
        } catch (e1) { /* صامت */ }
      }
      /* ب) بطاقات المواد: الرياضيات تأخذ أيقونة الجذر بدل الكتاب */
      var cards = document.querySelectorAll('.x17-subj');
      for (var j = 0; j < cards.length; j++) {
        try {
          var c = cards[j];
          var oc = c.getAttribute('onclick') || '';
          var want = (oc.indexOf("'math'") >= 0) ? 'math' : ((oc.indexOf("'phys'") >= 0) ? 'atom' : '');
          if (!want) { continue; }
          var row = c.querySelector('.x17-row');
          if (!row) { continue; }
          var svg2 = row.querySelector('svg');
          if (svg2 && svg2.getAttribute('data-x130') !== want) { x130IconSwap(svg2, want, 26); }
        } catch (e2) { /* صامت */ }
      }
      /* ج) مربعات الأيقونات بالإيموجي في الصفحات القديمة: 📐 و ⚛️ تصبح رسوم SVG نظيفة */
      var subs = document.querySelectorAll('.subject-icon.math,.subject-icon.phys');
      for (var k = 0; k < subs.length; k++) {
        try {
          var s2 = subs[k];
          var w2 = ((' ' + s2.className + ' ').indexOf('phys') >= 0) ? 'atom' : 'math';
          if (s2.getAttribute('data-x130') !== w2) {
            s2.innerHTML = xi(w2, 34);
            s2.setAttribute('data-x130', w2);
          }
        } catch (e3) { /* صامت */ }
      }
    } catch (e0) { /* صامت */ }
  }

  /* ---------- 130.4 حارس الشريط: إن أعادت طبقة قديمة الشكل المكتوب يُزرع شكل إنستغرام فورًا ---------- */
  function x130NavGuard() {
    try {
      var nav = document.querySelector('.bnav');
      if (!nav) { return; }
      var first = nav.querySelector('.bnav-btn');
      if (first && (' ' + first.className + ' ').indexOf(' x130-t ') < 0) {
        if (typeof x78Patch === 'function') { x78Patch(); }
      }
    } catch (eG) { /* صامت */ }
  }

  var ROOT_ROUTES = {
    '': 1, '#/': 1, '#/home': 1, '#/subjects': 1,
    '#/progress': 1, '#/account': 1, '#/settings': 1, '#/auth': 1
  };

  function syncAuthClass() {
    try {
      if (!document.body) { return; }
      var h = window.location.hash || '';
      var isAuth = (h.indexOf('#/auth') === 0);
      if (isAuth) {
        if (document.body.className.indexOf('is-auth') < 0) {
          document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'is-auth';
        }
      } else {
        document.body.className = document.body.className.replace(/\bis-auth\b/g, '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
      }
    } catch (e) { /* صامت */ }
  }

  /* نقل .bnav مباشرة تحت document.body حتى لا يلتصق بنهاية #app */
  function fixNavMount() {
    try {
      if (!document.body) { return; }
      var navs = document.querySelectorAll('.bnav');
      if (!navs.length) { return; }
      var mainNav = navs[navs.length - 1];
      for (var i = 0; i < navs.length - 1; i++) {
        if (navs[i] && navs[i].parentNode) {
          navs[i].parentNode.removeChild(navs[i]);
        }
      }
      if (mainNav.parentNode !== document.body) {
        document.body.appendChild(mainNav);
      }
    } catch (e) { /* صامت */ }
  }

  /* زر رجوع عائم زجاجي يظهر تلقائياً في كل صفحة فرعية إذا لم يكن هناك زر رجوع ظاهر */
  function ensureBackButton() {
    try {
      if (!document.body) { return; }
      var h = (window.location.hash || '').split('?')[0];
      var isRoot = !!ROOT_ROUTES[h];
      var existing = document.getElementById('x128-backbtn');
      var nativeBack = document.querySelector('.x41-back');
      if (isRoot || (nativeBack && nativeBack.offsetParent !== null)) {
        if (existing) { existing.style.display = 'none'; }
        return;
      }
      if (!existing) {
        existing = document.createElement('button');
        existing.id = 'x128-backbtn';
        existing.type = 'button';
        existing.innerHTML = '<span>→</span><span>رجوع</span>';
        existing.onclick = function () {
          if (window.history && window.history.length > 1) {
            window.history.back();
          } else {
            window.location.hash = '#/home';
          }
        };
        document.body.appendChild(existing);
      }
      existing.style.display = 'inline-flex';
    } catch (e) { /* صامت */ }
  }

  /* ضبط زر الصعود ↑ فوق الشريط السفلي */
  function fixTopButton() {
    try {
      if (!document.body) { return; }
      var btns = document.querySelectorAll('button, a');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b || (b.closest && b.closest('.bnav'))) { continue; }
        var txt = (b.textContent || '').replace(/\s+/g, '');
        if (txt === '↑' || txt === '▲') {
          var cs = window.getComputedStyle ? window.getComputedStyle(b) : null;
          if (cs && cs.position === 'fixed') {
            if (b.className.indexOf('x127-topbtn') < 0) {
              b.className = (b.className ? b.className + ' ' : '') + 'x127-topbtn';
            }
          }
        }
      }
    } catch (e) { /* صامت */ }
  }

  function injectCss() {
    try {
      if (document.getElementById('x128-style')) { return; }
      var st = document.createElement('style');
      st.id = 'x128-style';
      st.textContent =
        /* إخفاء السكة القديمة والحبوب المنزلقة كلها — إنستغرام لا يحتاج حبة تحت الأيقونة */
        '#x116-rail{display:none!important}' +
        '#x119-pill,#x120-pill,#x121-pill,#x122-pill,#x123-pill{display:none!important}' +
        '.bnav::before,.bnav::after{display:none!important}' +
        /* الشريط: أسود ممتد مثبت مثل إنستغرام في الوضع الليلي، أبيض في النهاري */
        '.bnav{background:#000000!important;border-top:1px solid #262626!important;box-shadow:none!important}' +
        'html[data-theme="light"] .bnav{background:#ffffff!important;border-top:1px solid #DBDBDB!important}' +
        '.bnav .bnav-btn{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;color:#F5F5F5!important}' +
        'html[data-theme="light"] .bnav .bnav-btn{color:#0F1419!important}' +
        '.bnav .bnav-btn span{display:none!important}' +
        '.bnav .bnav-btn svg{stroke-width:1.9!important}' +
        '.bnav .bnav-btn.bnav-on{color:#FFFFFF!important;background:none!important}' +
        'html[data-theme="light"] .bnav .bnav-btn.bnav-on{color:#0F1419!important}' +
        '.bnav .bnav-btn.bnav-on svg{stroke-width:2.6!important}' +
        '.bnav .bnav-btn:active{transform:scale(.86)}' +
        /* زر الرجوع: دائرة زجاجية بأيقونة سهم فقط مثل تيليجرام */
        '#x128-backbtn{top:calc(env(safe-area-inset-top,0px) + 10px)!important;right:12px!important;left:auto!important;bottom:auto!important;width:42px!important;height:42px!important;padding:0!important;border-radius:50%!important;background:rgba(14,22,33,.72)!important;border:1px solid rgba(255,255,255,.16)!important;color:#FFFFFF!important;align-items:center!important;justify-content:center!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 4px 14px rgba(0,0,0,.35)!important}' +
        '#x128-backbtn span+span{display:none!important}' +
        '#x128-backbtn span{font-size:19px;line-height:1}' +
        'html[data-theme="light"] #x128-backbtn{background:rgba(255,255,255,.88)!important;color:#0F1419!important;border-color:rgba(0,0,0,.10)!important}' +
        /* أيقونات المواد المستبدلة تتمركز داخل مربعها */
        '.subject-icon svg{width:34px!important;height:34px!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت */ }
  }

  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '130.0';
      APP_META.date = '2026-12-06';
      APP_META.lastUpdate = '2026-12-06';
      if (APP_META.changelog && APP_META.changelog.unshift) {
        var h130 = false;
        for (var ci = 0; ci < APP_META.changelog.length; ci++) {
          try { if (('' + (APP_META.changelog[ci].ver || '')) === '130.0') { h130 = true; break; } } catch (ec) { }
        }
        if (!h130) {
          APP_META.changelog.unshift({
            ver: '130.0', date: '2026-12-06',
            notes: 'الهوية العالمية: الشريط السفلي أصبح بأسلوب إنستغرام بالضبط — أيقونات فقط بلا كتابة على شريط أسود مثبت، والتبويب النشط يثقل وضوحًا. أيقونة الفيزياء أعيد رسمها بلا تشابك، والرياضيات أخذت أيقونة جذر جديدة بدل الكتاب، والإيموجي في مربعات المواد صار رسومًا نظيفة، وزر الرجوع أصبح دائرة زجاجية عائمة بأيقونة فقط، مع إصلاحات ثبات 129 باقية كاملة.'
          });
        }
      }
    } catch (e) { /* صامت */ }
  }

  var CORP_OK = 'منصة <bdi>X</bdi> التعليمية — من <b>مؤسسة <bdi>X.HAK</bdi> التقنية</b> (<bdi>X.HAK Technologies</bdi>)';
  var CORP2_OK = 'تديرها مؤسسة <bdi>X.HAK</bdi> التقنية · جميع الحقوق محفوظة © 2026';
  function fixCorps() {
    try {
      if (!document.body) { return; }
      var els = document.querySelectorAll('.x74-corp,.x74-corp2');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var cn = (el.className && el.className.indexOf) ? el.className : '';
        var want = (cn.indexOf('x74-corp2') >= 0) ? CORP2_OK : CORP_OK;
        if (el.getAttribute('data-x124') === '1') {
          if (el.innerHTML !== want) { el.innerHTML = want; }
          continue;
        }
        el.innerHTML = want;
        el.setAttribute('data-x124', '1');
      }
    } catch (e) { /* صامت */ }
  }

  function fixSpaces() {
    try {
      if (!document.body || !document.createTreeWalker) { return; }
      var w = document.createTreeWalker(document.body, 4, null, false);
      var n = w.nextNode();
      while (n) {
        var v = n.nodeValue;
        if (v) {
          var out = v
            .replace(/([A-Za-z])([\u0600-\u06FF])/g, '$1 $2')
            .replace(/([\u0600-\u06FF])([A-Za-z])/g, '$1 $2');
          if (out !== v) { n.nodeValue = out; }
        }
        n = w.nextNode();
      }
    } catch (e) { /* صامت */ }
  }

  function tick() {
    syncAuthClass();
    fixNavMount();
    ensureBackButton();
    fixTopButton();
    x130NavGuard();
    x130FixIcons();
    syncMeta();
    fixCorps();
    fixSpaces();
  }

  function init() {
    injectCss();
    tick();
    try {
      window.addEventListener('hashchange', function () {
        setTimeout(tick, 40);
      });
      setInterval(tick, 1000);
      /* 129/130: إزالة الشريط المكرر لحظة رسمه + إصلاح الأيقونات عند أي تغيير (بخنق 200ms) */
      if (window.MutationObserver) {
        var x130pend = false;
        var x128mo = new MutationObserver(function () {
          try { fixNavMount(); } catch (eMO) { /* صامت */ }
          try {
            if (!x130pend) {
              x130pend = true;
              setTimeout(function () {
                x130pend = false;
                try { x130FixIcons(); } catch (eF) { /* صامت */ }
              }, 200);
            }
          } catch (eMO2) { /* صامت */ }
        });
        x128mo.observe(document.documentElement, { childList: true, subtree: true });
      }
    } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
