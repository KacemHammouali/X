/* 109s-ver124.js - v126.0 "التصميم العالمي + الاستقرار التام"
   1) إخفاء شريط التنقل .bnav تلقائياً في شاشة تسجيل الدخول (#/auth)
   2) إزالة التثبيت المتعارض حتى يعمل الشريط العائم في الهاتف والجانبي في سطح المكتب
   3) إخفاء #x116-rail الزخرفي العالق أعلى الشاشة
   4) مزامنة APP_META مع الإصدار 126.0 وتصحيح نص المؤسسة */
(function () {
  'use strict';
  if (window.__X126_INSTALLED) { return; }
  window.__X126_INSTALLED = true;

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

  function injectCss() {
    try {
      if (document.getElementById('x126-style')) { return; }
      var st = document.createElement('style');
      st.id = 'x126-style';
      st.textContent = '#x116-rail{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت */ }
  }

  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '126.0';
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
        if (v && (v.indexOf('Xالتعليمية') >= 0 || v.indexOf('X.HAKالتقنية') >= 0)) {
          var out = v.split('Xالتعليمية').join('X التعليمية');
          out = out.split('X.HAKالتقنية').join('X.HAK التقنية');
          if (out !== v) { n.nodeValue = out; }
        }
        n = w.nextNode();
      }
    } catch (e) { /* صامت */ }
  }

  function tick() {
    syncAuthClass();
    syncMeta();
    fixCorps();
    fixSpaces();
  }

  function init() {
    injectCss();
    tick();
    try {
      window.addEventListener('hashchange', syncAuthClass);
      setInterval(tick, 2000);
    } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
