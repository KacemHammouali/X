/* 109s-ver124.js - v128.1 "ثبات الشريط + زر الرجوع التلقائي + تنظيف الأيقونات" */
(function () {
  'use strict';
  if (window.__X128_INSTALLED) { return; }
  window.__X128_INSTALLED = true;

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

  /* زر رجوع احترافي يظهر تلقائياً في كل صفحة فرعية إذا لم يكن هناك زر رجوع ظاهر */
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
      st.textContent = '#x116-rail{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت */ }
  }

  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '128.1';
      APP_META.date = '2026-12-05';
      APP_META.lastUpdate = '2026-12-05';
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
    } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
