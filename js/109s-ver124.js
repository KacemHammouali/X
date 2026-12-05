/* 109s-ver124.js - v127.0 "إصلاح طفو الشريط + زر الصعود + النصوص + نسبة التحديث" */
(function () {
  'use strict';
  if (window.__X127_INSTALLED) { return; }
  window.__X127_INSTALLED = true;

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

  /* نقل .bnav خارج #app إن وُجد داخله وإزالة التكرار حتى يثبت أسفل الشاشة دائماً */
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

  /* رفع زر الصعود (↑) فوق الشريط السفلي حتى لا يغطي أيقونة الإعدادات */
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
            b.style.bottom = '86px';
            b.style.left = '16px';
            b.style.zIndex = '950';
          }
        }
      }
    } catch (e) { /* صامت */ }
  }

  function injectCss() {
    try {
      if (document.getElementById('x127-style')) { return; }
      var st = document.createElement('style');
      st.id = 'x127-style';
      st.textContent = '#x116-rail{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت */ }
  }

  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '127.0';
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
            .replace(/([A-Za-z])([؀-ۿ])/g, '$1 $2')
            .replace(/([؀-ۿ])([A-Za-z])/g, '$1 $2');
          if (out !== v) { n.nodeValue = out; }
        }
        n = w.nextNode();
      }
    } catch (e) { /* صامت */ }
  }

  function tick() {
    syncAuthClass();
    fixNavMount();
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
        setTimeout(tick, 50);
      });
      setInterval(tick, 1200);
    } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
