/* ===== X1-SRC: js/147-hashed-switch-v144.0.js ===== */
/* 144.0 — «التبديل المهشّم» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   المرحلة 4-ب من الترحيل المعماري:
   (1) index.html صار يحمّل الأصول مُسمّاة بالمحتوى (assets/x-app.<md5-8>.js وassets/x.<md5-8>.css)
       — كاش ثابت للأبد، وصفر غموض بين نسخة الجهاز ونسخة الخادم.
   (2) sw.js يخزّن مسبقًا الأسماء المهشّمة نفسها (CORE للـcss وEXTRA للـx-app) —
       والمعالج الافتراضي يخزّن وقت التشغيل أي أصل نفسِي الأصل، فالعمل بلا إنترنت مكفول.
   (3) محدّث x106 يبني قائمة تنزيله من تحليل sw.js — الأسماء المهشّمة تتدفق إليه تلقائيًا
       دون تغيير سطر واحد في كوده الحساس.
   (4) x147: بعد أي تحديث x106 (علامات x106=/xv=/xheal/x135up في الرابط) يُطلَق تحقق
       x146 فوري بلا خانق — أي انحراف بين ذاكرة الجهاز والبصمات الرسمية يُعلَّم فورًا.
   (5) ختم الإصدار 144.0 — الكلمة الأخيرة بعد كل الطبقات.
   كل شيء ES5 خالص داخل try/catch.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
try{
  var X147_POST=/x106=|xv=|xheal|x135up/;
  function x147boot(){
    try{
      var q='';
      try{q=String(window.location&&window.location.search)||''}catch(eQ0){}
      if(X147_POST.test(q)&&window.x146&&window.x146.verify){
        try{window.x146.verify()}catch(eV1){}
        try{if(window.console&&console.info)console.info('[x147] post-update integrity check started')}catch(eC0){}
      }
    }catch(eB1){}
  }
  function x147later(){try{setTimeout(x147boot,2500)}catch(eT1){}}
  try{
    if(document.readyState==='complete'){x147later()}
    else if(window.addEventListener){window.addEventListener('load',x147later,false)}
    else{window.attachEvent('onload',x147later)}
  }catch(eB0){x147later()}
}catch(e147){}
/* ---------- ختم الإصدار 144.0 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='144.0';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF1440){}
try{
  APP_META.notes='الإصدار 144.0 «التبديل المهشّم»: الصفحة تحمّل الأصول مُسمّاة بالمحتوى (بصمة داخل الاسم — كاش ثابت للأبد وصفر غموض بين نسخة الجهاز والخادم)، وعامل الخدمة يخزّنها مسبقًا، ومحدّث x106 يلتقطها تلقائيًا من sw.js، وبعد أي تحديث يعمل تحقق بصمات x146 فورًا. كل إصلاحات 143.0 باقية كاملة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'144.0',date:'2026-12-17',notes:'التبديل المهشّم: تحميل الأصول بأسماء مُسمّاة بالمحتوى + تخزين مسبق في عامل الخدمة + تحقق بصمات فوري بعد كل تحديث.'});
  }
}catch(eN1440){}
try{if(window.x139ut){window.x139ut.ver=APP_META.ver}}catch(eXU3){}
try{if(window.x138bt){window.x138bt.ver=APP_META.ver}}catch(eXB3){}
try{if(window.x1391){window.x1391.ver=APP_META.ver}}catch(eX92){}
try{if(window.x146){window.x146.ver=APP_META.ver}}catch(eX46){}
})();

