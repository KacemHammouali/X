/* ===== X1-SRC: js/151-verlock-v146.1.js ===== */
/* ============ الطبقة 151 — الإصدار 146.1 «قفل الحقيقة»: لا كتابة قديمة تُنكر رقم الإصدار أبدًا ============ */
/* الجريمة الجذرية التي كشفها تقرير جهاز المالك الحي (2026-12-20): مزامِنة الهوية في طبقة 128/130
   تعمل بعد الإقلاع كل ثانية (setInterval) وتكتب APP_META.ver='137.1' فوق ختم الطبقات الأخيرة —
   فيعرض التطبيق 137.1 وهو يشغّل فعليًا الكود الجديد، ويرى بطاقة «هناك تحديث» إلى الأبد، ويعيد
   حلقات المسح وإعادة التشغيل بلا نهاية. كل إصلاحات الخادم كانت صحيحة؛ الجريمة داخل الكود نفسه.
   الحل هنا (نهائي لكل العائلة، لا لهذه الطبقة فقط): قفل الإصدار بـ Object.defineProperty (ES5) —
   أي محاولة كتابة رقم أقل من المثبَّت تُرفض صمتًا، والترقيات تُقبل دائمًا فلا يعيق القفل إصدارًا مستقبليًا.
   يشمل ver وdate وlastUpdate حتى لا تعود شاشة «حول» إلى تاريخ قديم مع رقم جديد. */
(function(){
try{
  var x1vnL=window.x1vn||function(s){var p=String(s||'0').split('.');var n=0,i;for(i=0;i<p.length&&i<4;i++){n=n*1000+(parseInt(p[i],10)||0)}return n};
  try{window.x1vn=window.x1vn||x1vnL}catch(eV0){}
  APP_META.ver='146.1';APP_META.date='2026-12-20';APP_META.lastUpdate='2026-12-20';
  try{
    APP_META.notes='الإصدار 146.1 «قفل الحقيقة»: وجد الخلل الجذري الحقيقي — مزامِنة هوية قديمة كانت تعيد كتابة 137.1 فوق رقم الإصدار كل ثانية بعد الإقلاع، فيعرض التطبيق 137.1 وهو يشغّل الكود الجديد ويصر بوجود تحديث إلى الأبد. الآن رقم الإصدار مقفول: أي كتابة أقدم منه تُرفض، والترقيات تعمل دائمًا. جهازك الذي كان يعرض 137.1 سيعرض 146.1 من أول فتح بعد هذا الإصدار — بلا أي خطوات.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'146.1',date:'2026-12-20',notes:'قفل الحقيقة: الخلل الجذري الحقيقي أخيرًا — مزامِنة قديمة تُعيد كتابة 137.1 فوق رقم الإصدار كل ثانية فيعرض التطبيق إصدارًا قديمًا زائفًا ويصرّ بوجود تحديث. رقم الإصدار الآن مقفول ضد أي تراجع، والترقيات مستقبلية دائمًا.'});
    }
  }catch(eN1){}
  var curV=APP_META.ver,curD=APP_META.date,curL=APP_META.lastUpdate;
  function x151Better(nv,cur){try{return x1vnL(nv)>=x1vnL(cur)}catch(eB){return true}}
  function x151BetterDate(nd,cur){try{return (''+nd)>=(''+cur)}catch(eB2){return true}}
  try{
    Object.defineProperty(APP_META,'ver',{get:function(){return curV},set:function(nv){try{nv=''+nv;if(x151Better(nv,curV)){curV=nv}}catch(eS1){}},configurable:true});
    Object.defineProperty(APP_META,'date',{get:function(){return curD},set:function(nd){try{nd=''+nd;if(x151BetterDate(nd,curD)){curD=nd}}catch(eS2){}},configurable:true});
    Object.defineProperty(APP_META,'lastUpdate',{get:function(){return curL},set:function(nl){try{nl=''+nl;if(x151BetterDate(nl,curL)){curL=nl}}catch(eS3){}},configurable:true});
  }catch(eD1){}
  try{if(window.x139ut){window.x139ut.ver=APP_META.ver}}catch(eXU1){}
  try{if(window.x138bt){window.x138bt.ver=APP_META.ver}}catch(eXB1){}
  try{if(window.x1391){window.x1391.ver=APP_META.ver}}catch(eX91){}
  try{if(window.x146){window.x146.ver=APP_META.ver}}catch(eX41){}
  try{if(window.x147t){window.x147t.ver=APP_META.ver}}catch(eX51){}
  window.x151t={ver:'146.1',verLock:true};
}catch(e0){}
})();
