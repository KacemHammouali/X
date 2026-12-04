/* 109s-ver124.js - v125.0 "إعادة التثبيت + أمان الشبكة والإشعارات"
   هذه الطبقة تُعدَّل في مكانها بطلب المالك (لا ملفات مرقّمة جديدة):
   1) تثبيت الشريط السفلي: fixed + inset-inline:0 + margin-inline:auto
      مع max-width:720px — تثبيت متوافق مع الاتجاهين ومتمركز على سطح المكتب.
   2) إخفاء #x116-rail (طبقة 116): خط زخرفي عالق أعلى الشاشة بلا وظيفة.
   3) ترتيب النص المختلط عربي/لاتيني بمقاطع <bdi> وماصّ فراغات العقد النصية.
   4) مزامنة APP_META (الإصدار/آخر تحديث) مع النشر الفعلي 125.0. */
(function () {
  'use strict';
  if (window.__X124_INSTALLED) { return; }
  window.__X124_INSTALLED = true;

  /* 1) ورقة أنماط تُضاف بعد أوراق كل الطبقات السابقة في ترتيب DOM،
        فتغلبها بنفس القوة (important) وبنفس الخصوصية. */
  function injectCss() {
    try {
      var st = document.createElement('style');
      st.id = 'x124-style';
      st.textContent =
        '.bnav{position:fixed!important;bottom:0!important;inset-inline:0!important;margin-inline:auto!important;max-width:720px!important;z-index:60!important}' +
        '#x116-rail{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت: لا نكسر الإقلاع أبدًا */ }
  }

  /* 2) تثبيت مباشر احتياطي على العنصر نفسه (يكرر قيم الورقة، بلا ضرر) */
  function pinNav() {
    try {
      var n = document.querySelector('.bnav');
      if (!n) { return; }
      n.style.position = 'fixed';
      n.style.bottom = '0';
      n.style.left = '0';
      n.style.right = '0';
      n.style.marginLeft = 'auto';
      n.style.marginRight = 'auto';
    } catch (e) { /* صامت */ }
  }

  /* 2.ب مزامنة رقم الإصدار في بطاقة الإعدادات مع الإصدار الفعلي المنشور */
  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '125.0';
      APP_META.date = '2026-12-04';
      APP_META.lastUpdate = '2026-12-04';
    } catch (e) { /* صامت */ }
  }

  /* 3) إصلاح سطرَي التذييل المؤسسي بمقاطع bdi — يعاد التحقق دوريًا
        لأن الصفحات تُرسم من جديد عند كل تنقل */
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

  /* 4) ماصّ الفراغات المفقودة بين اللاتيني والعربي — يعمل على العقد
        النصية فقط بلا أي regex عبر وسوم، ولا يلمس شيئًا آخر */
  function fixSpaces() {
    try {
      if (!document.body || !document.createTreeWalker) { return; }
      var w = document.createTreeWalker(document.body, 4 /* SHOW_TEXT */, null, false);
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
    pinNav();
    syncMeta();
    fixCorps();
    fixSpaces();
  }

  function init() {
    injectCss();
    tick();
    try { setInterval(tick, 2000); } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
