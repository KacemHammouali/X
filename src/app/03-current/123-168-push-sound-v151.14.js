/* ============ الطبقة 168 — الإصدار 151.14 «صوت الإشعارات الفورية» ============ */
/* 1) مرآة اختيار النغمة إلى Cache API ('x167-snd' → '/snd') ليقرأها عامل الخدمة عند كل push
   (localStorage غير متاح في عامل الخدمة) — تُكتب عند الإقلاع وعند كل تغيير.
   2) مستمع رسائل العامل: عند push والمنصة ظاهرة يعرض عامل الخدمة إشعارًا نظاميًا صامتًا
   والمنصة تشغّل صوت الاختيار وتعرض البطاقة العلوية — مثل واتساب ويب.
   3) نص قسم النغمات يوضح أنه يسري أيضًا على الإشعارات الفورية أثناء فتح المنصة. */
try{
(function(){
  function mirror(){
    try{
      if(!window.caches||!caches.open)return;
      var sel=(typeof x167GetSound==='function')?x167GetSound():'ding';
      caches.open('x167-snd').then(function(c){return c.put('/snd',new Response(sel))}).catch(function(){});
    }catch(eX168a){}
  }
  if(typeof x167SetSound==='function'&&!x167SetSound.__x168){
    var __x168set=x167SetSound;
    x167SetSound=function(v){
      var r=__x168set.apply(this,arguments);
      try{mirror()}catch(eX168b){}
      return r;
    };
    x167SetSound.__x168=true;
  }
  try{mirror()}catch(eX168c){}
  try{
    navigator.serviceWorker.addEventListener('message',function(ev){
      try{
        var d=ev.data||{};
        if(d.t!=='x167push')return;
        if(typeof window.x167Sound==='function')window.x167Sound('info');
        if(typeof toast==='function'){
          var m=String(d.title||'منصة X');
          if(d.body)m+=' — '+d.body;
          toast('🔔 '+m,'info');
        }
      }catch(eX168d){}
    });
  }catch(eX168e){}
})();
}catch(eC168a){}
try{
  APP_META.ver='151.14';APP_META.date='2026-12-30';APP_META.lastUpdate='2026-12-30';
  APP_META.notes='الإصدار 151.14 «صوت الإشعارات الفورية»: الإشعارات الفورية من السيرفر صارت تعمل فعلًا لأول مرة — عامل الخدمة يستقبل push ويعرض إشعارًا نظاميًا بأيقونة المنصة بالعربية، والنقر عليه يفتح المنصة؛ وصوت الإشعارات الذي يختاره المستخدم من الإعدادات يسري الآن أيضًا على الإشعارات الفورية أثناء فتح المنصة: الإشعار النظامي يصمت وتشغّل المنصة نغمته المختارة من الأعلى (نمط واتساب ويب)، واختيار «صامت» يُصمت به كل شيء حتى والمنصة مغلقة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift('الإشعارات الفورية تعمل لأول مرة (معالج push + نقرة تفتح المنصة) + نغمة الاختيار تسري عليها أثناء فتح المنصة و«صامت» يصمت بها دائمًا.');
  }
}catch(e){}
window.x168t={ver:'151.14',pushSound:true};
