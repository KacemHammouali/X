/* ===== X1-SRC: js/145-audit-v139.1.js ===== */
/* 139.1 — «الصقل العالمي: تقرير الفحص الكامل» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   تنفيذ بنود تقرير الفحص الشامل الذي أرسله المالك:
   (1) تباين الأزرار: الزر الأساسي تدرج أزرق متوهج مميز (CTA واضح للعين) والثانوي زجاجي هادئ.
   (2) تنظيف وسوم <style> الفارغة الميتة من الذاكرة بعد الإقلاع.
   (3) شاشة الدخول نقية: لا شريط سفلي عائم ولا زر صعود ولا بطاقة تحديث فيها.
   باقي بنود التقرير (حلقة Supabase وretryScript والتشخيص والشريط العلوي وSendPulse) أُصلحت
   في مواضعها الأصلية داخل الملف. كل شيء ES5 خالص داخل try/catch — طبقة ختم آخر الملف.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
/* ---------- 1) تباين الأزرار الرئيسية بمستوى التطبيقات العالمية ---------- */
try{
  var x1391s=document.createElement('style');x1391s.id='x1391-cta';
  x1391s.textContent=
   'html body .btn-primary,html body button.btn-primary{background:linear-gradient(135deg,#2AABEE 0%,#229ED9 55%,#6366F1 100%)!important;border:0!important;color:#fff!important;font-weight:800!important;border-radius:14px!important;box-shadow:0 4px 16px rgba(42,171,238,.30)!important}'+
   'html body .btn-primary:active{transform:scale(.97)}'+
   'html body .btn,html body button.btn{border-radius:14px!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.14)!important;color:#E8EEF6!important}'+
   'html[data-theme="light"] body .btn,html[data-theme="light"] body button.btn{background:rgba(20,40,70,.05)!important;border:1px solid rgba(35,125,200,.30)!important;color:#1b2430!important}'+
   'html body .btn[disabled],html body .btn.disabled{opacity:.55;pointer-events:none}';
  (document.head||document.documentElement).appendChild(x1391s);
}catch(eC1){}
/* ---------- 2) تنظيف وسوم الأنماط الفارغة الميتة بعد الإقلاع ---------- */
try{
  setTimeout(function(){
    try{
      var tags=document.getElementsByTagName('style');
      for(var i=tags.length-1;i>=0;i--){
        var el=tags[i];
        if(el&&el.id&&(''+el.id).indexOf('x')===0&&!(''+el.textContent).trim()){if(el.parentNode){el.parentNode.removeChild(el)}}
      }
    }catch(eS1){}
  },3000);
}catch(eS0){}
/* ---------- 3) شاشة الدخول نقية: لا عناصر ميتة فيها ---------- */
try{
  setInterval(function(){
    try{
      if(typeof ROUTE==='undefined'||!ROUTE||ROUTE.page!=='auth'){return}
      var bn=document.querySelector('.bnav');if(bn&&bn.parentNode){bn.parentNode.removeChild(bn)}
      var tp=document.getElementById('x75top');if(tp&&tp.parentNode){tp.parentNode.removeChild(tp)}
    }catch(eA1){}
  },2000);
}catch(eA0){}
/* ---------- 4) ختم الإصدار 139.1 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='139.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF1391){}
try{
  APP_META.notes='الإصدار 139.1 «الصقل العالمي»: تنفيذ كامل بنود تقرير الفحص — إيقاف حلقة حقن سكربتات Supabase اللانهائية من جذريها، وتحديث ذاتي أذكى لا يمسح شيئًا في أول زيارة ولا يتعارض مع وضع ملء الشاشة، وشريط «أنت داخل المتصفح» صار شريطًا سفليًا هادئًا لا يغطي شيئًا، ونافذة الإشعارات لا تظهر إلا بعد تسجيل الدخول، وأزرار رئيسية بتدرج أزرق متوهج واضح للعين، وشاشة دخول نقية بلا بطاقات ولا عناصر ميتة، وشريط التشخيص الأحمر صار للمطوّر فقط، وعامل خدمة بلا أي ازدواجية. كل إصلاحات 139.0 باقية كاملة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'139.1',date:'2026-12-17',notes:'الصقل العالمي: إيقاف حلقة حقن Supabase اللانهائية، تحديث ذاتي بلا مسح في أول زيارة، شريط المتصفح صار سفليًا هادئًا، إشعارات بعد الدخول فقط، أزرار CTA متوهجة مميزة، وشاشة دخول نقية.'});
  }
}catch(eN1391){}
try{if(window.x139ut){window.x139ut.ver=APP_META.ver}}catch(eXU1){}
try{if(window.x138bt){window.x138bt.ver=APP_META.ver}}catch(eXB1){}
window.x1391={ver:APP_META.ver,audit:true};
})();
