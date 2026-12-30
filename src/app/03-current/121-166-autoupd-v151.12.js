/* ============ الطبقة 166 — الإصدار 151.12 «المحدّث الصامت العالمي» ============ */
/* 1) تباين الزرين: طبقة 145 تفرض على كل .btn خلفية زجاجية !important فتغلب أنماط
   زرَي «متابعة عبر جوجل» و«فهمت» المضمّنة — هذا النمط يأتي بعد كل شيء ويقصدهما بالاسم.
   2) التحديث بمعايير التطبيقات العالمية: عند كل فتح وكل عودة للواجهة وكل 4 دقائق
   يجلب versions.json من الشبكة؛ إن وُجد إصدار أحدث يستدعي reg.update() فيثبّت عامل
   الخدمة الجديد (skipWaiting + claim) وتعيد x135ClaimNav توجيه النوافذ المفتوحة تلقائيًا —
   مع قفزة شبكية احتياطية واحدة ?xv= بعد 12 ثانية إن لم يتغير المتحكم. بلا أي نقرة من المستخدم،
   وبحارس حلقة (sessionStorage) حتى لا يتكرر القفز لنفس الإصدار. */
try{
(function(){
  var st=document.createElement('style');
  st.id='x166-style';
  st.textContent=''
   +'html body .btn.x45g{background:#ffffff!important;color:#1a1a2e!important;border:1px solid #dadce0!important;box-shadow:0 1px 3px rgba(0,0,0,.18)!important}'
   +'html body .btn.x45g:active{background:#f1f3f4!important}'
   +'html body #x110-try{background:#0e6fa8!important;color:#ffffff!important;border:0!important;box-shadow:0 1px 3px rgba(0,0,0,.28)!important}'
   +'html body #x110-try:active{background:#0b5c8c!important}';
  (document.head||document.documentElement).appendChild(st);
})();
}catch(eC166a){}
try{
(function(){
  if(typeof APP_META==='undefined')return;
  var BUSY=false;
  function curVer(){
    var v=0;
    try{var m=/(\d+)\.(\d+)/.exec(String(APP_META.ver||''));if(m)v=(parseInt(m[1],10)*1000)+parseInt(m[2],10)}catch(e1){}
    return v;
  }
  function parseVer(t){
    try{var j=JSON.parse(t);var m=/(\d+)\.(\d+)/.exec(String(j.ver||j.appVer||''));if(m)return{v:(parseInt(m[1],10)*1000)+parseInt(m[2],10),raw:String(j.ver||'')}}catch(e2){}
    return null;
  }
  function jumpOnce(raw){
    try{
      var done=window.sessionStorage&&window.sessionStorage.getItem('x166done');
      if(done===String(raw))return;
      if(window.sessionStorage)window.sessionStorage.setItem('x166done',String(raw));
      var u=location.pathname+'?xv='+Date.now()+(location.hash||'');
      location.replace(u);
    }catch(e3){}
  }
  function check(){
    if(BUSY)return;
    BUSY=true;
    var myv=curVer();
    var done=false;
    function fin(){BUSY=false}
    fetch('versions.json',{cache:'no-store',credentials:'same-origin'}).then(function(r){
      if(!r||!r.ok)throw 0;return r.text();
    }).then(function(t){
      var p=parseVer(t);
      if(!p||p.v<=myv){fin();return}
      /* إشعار «جارٍ التحديث…» من الأعلى قبل التثبيت (نمط التطبيقات العالمية) */
      try{if(typeof toast==='function')toast('⏳ جارٍ التحديث إلى نسخة أحدث…','info')}catch(eX166t){}
      /* إصدار أحدث على الشبكة — حدّث عامل الخدمة فورًا */
      try{
        if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration){
          navigator.serviceWorker.getRegistration().then(function(reg){
            if(reg&&reg.update){try{reg.update()}catch(e4){}}
          }).catch(function(){});
        }
      }catch(e5){}
      /* حارس قفزة: إن كنا قادمين من قفزة هذا الإصدار وبقينا قدماء فلا تكرّر */
      try{
        var doneMark=window.sessionStorage&&window.sessionStorage.getItem('x166done');
        if(doneMark===p.raw){fin();return}
      }catch(e6){}
      /* انتظار controllerchange (تثبيت العامل الجديد) ثم قفزة احتياطية واحدة بعد 12 ثانية */
      var jumped=false;
      try{
        navigator.serviceWorker.addEventListener('controllerchange',function(){
          if(jumped)return;jumped=true;
          setTimeout(function(){jumpOnce(p.raw)},400);
        });
      }catch(e7){}
      setTimeout(function(){
        if(jumped){fin();return}
        jumped=true;jumpOnce(p.raw);fin();
      },12000);
    }).catch(function(){fin()});
  }
  try{window.addEventListener('load',function(){setTimeout(check,1800)})}catch(e8){}
  try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')check()})}catch(e9){}
  try{setInterval(check,240000)}catch(e10){}
  window.x166Check=check;
})();
}catch(eC166b){}
try{
  APP_META.ver='151.12';APP_META.date='2026-12-30';APP_META.lastUpdate='2026-12-30';
  APP_META.notes='الإصدار 151.12 «المحدّث الصامت العالمي»: التحديث أصبح تلقائيًا بالكامل بمعايير التطبيقات العالمية — عند كل فتح وعند كل عودة للمنصة وعند كل 4 دقائق يجلب المنصُّ الإصدار الحي من الشبكة ويثبّت التحديث ويعيد فتح النافذة على النسخة الجديدة وحدها دون أي نقرة ودون حذف بيانات، مع حارس يمنع التكرار؛ وأُصلح تباين زرَّي «متابعة عبر جوجل» (أبيض صافٍ بنص داكن) و«فهمت — لن أفتحها من المتصفح» (أزرق داكن بنص أبيض) اللذين كان يبتلعهما نمط الأزرار الزجاجي — أصبحا واضحين تمامًا في الثيمين.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift('المحدّث الصامت: تحديث تلقائي كامل بلا تدخل المستخدم (فتح/عودة/كل 4 دقائق) + إصلاح تباين زرَّي جوجل وفهمت.');
  }
}catch(e){}
window.x166t={ver:'151.12',autoupd:true};
