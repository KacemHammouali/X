/* ===== X1-SRC: js/140-perf-design-v137.0.js ===== */
/* 137.0 — «الأداء والتصميم العالمي» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   تيليغرام × إنستقرام بأقصى كفاءة:
   1) الأداء: مستمعو اللمس والتمرير سلبيون (passive) فلا يعلق التمرير، صور بالتحميل الكسول،
      اتصال مسبق بالسحابة قبل الحاجة إليها، واللمسات الخفيفة تُنفَّذ عبر CSS لا JS.
   2) التصميم: الشريط السفلي بروح إنستقرام (أيقونة تنبض ويشتد لونها)، ضغط الصفوف والأزرار
      بلمسة تيليغرام (استجابة فورية هادئة)، حلقة تركيز واضحة للوحة المفاتيح، واهتزاز خفيف
      عند تبديل التبويبات كتطبيقات العالم.
   كل الأسماء x140/X140 فريدة، ES5 خالص، كل قسم داخل try/catch — طبقة فائزة آخر الملف.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
/* ---------- 1) الأداء: مستمعو اللمس والتمرير السلبيون — التمرير يبقى سلسًا مهما كثت المستمعون ---------- */
try{
  var X140_PAS={'touchstart':1,'touchmove':1,'touchend':1,'scroll':1,'wheel':1};
  var X140_AE=window.EventTarget&&EventTarget.prototype&&EventTarget.prototype.addEventListener;
  if(X140_AE&&!EventTarget.prototype.__x140p){
    EventTarget.prototype.__x140p=true;
    EventTarget.prototype.addEventListener=function(t,f,o){
      try{
        if(X140_PAS[''+t]){
          if(o===undefined||o===null||o===false){o={passive:true}}
          else if(typeof o==='boolean'){o={capture:o,passive:true}}
          else if(typeof o==='object'&&!o.passive){o.passive=true}
        }
      }catch(eP0){}
      return X140_AE.call(this,t,f,o);
    };
  }
}catch(eP1){}
/* ---------- 2) الأداء: اتصال مسبق بالسحابة (يستيقظ Supabase أسرع عند أول طلب) ---------- */
try{
  var X140_HD=document.head||document.documentElement;
  var X140_PC=['https://ykbvibkeguikrppvghir.supabase.co'];
  for(var X140_i=0;X140_i<X140_PC.length;X140_i++){
    try{
      var X140_hit=false;
      try{X140_hit=!!X140_HD.querySelector('link[href="'+X140_PC[X140_i]+'"]')}catch(eq0){}
      if(!X140_hit){
        var X140_lk=document.createElement('link');
        X140_lk.setAttribute('rel','preconnect');
        X140_lk.setAttribute('href',X140_PC[X140_i]);
        X140_lk.setAttribute('crossorigin','anonymous');
        X140_HD.appendChild(X140_lk);
      }
    }catch(ePC1){}
  }
}catch(ePC2){}
/* ---------- 3) الأداء: تحميل كسول للصور — لا تُنزَّل صورة إلا عند اقترابها من الشاشة ---------- */
function x140Lazy(){
  try{
    var ims=document.images;
    for(var i=0;i<ims.length;i++){
      var im=ims[i];
      if(!im.getAttribute('loading')){
        im.setAttribute('loading','lazy');
      }
      if(!im.getAttribute('decoding')){
        im.setAttribute('decoding','async');
      }
    }
  }catch(eL1){}
}
/* ---------- 4) التصميم: صقل تيليغرام × إنستقرام — بأداء CSS خالص (بلا مسح DOM ثقيل) ---------- */
function x140Css(){
  try{
    if(document.getElementById('x140-style'))return;
    var st=document.createElement('style');st.id='x140-style';
    st.textContent=
     /* الشريط السفلي بروح إنستقرام: أيقونة تنبض عند الضغط والتبويب النشط يشتد ويضيء */
     '.bnav-btn{transition:transform .16s cubic-bezier(.2,.8,.3,1),color .16s,opacity .16s!important;will-change:auto}'+
     '.bnav-btn:active{transform:scale(.88)!important}'+
     '.bnav-btn.bnav-on{transform:none!important}'+
     '.bnav-btn.bnav-on>span{font-weight:800!important}'+
     /* ضغط تيليغرام: استجابة فورية هادئة على الصفوف والأزرار — CSS فقط */
     '.x51-row:active,.x71-chrow:active,.sum-row:active,.btn:active,.set-line:active{filter:brightness(1.14)}'+
     '.x51-row{transition:transform .14s,background .14s,border-color .14s!important}'+
     /* بطاقات أنحف الظلال وأصفى الحواف */
     '.x17-card{box-shadow:0 1px 2px rgba(0,0,0,.18),0 8px 22px rgba(0,0,0,.10)!important}'+
     'html[data-theme="light"] .x17-card{box-shadow:0 1px 2px rgba(15,20,25,.06),0 8px 22px rgba(15,20,25,.07)!important}'+
     /* حلقة تركيز واضحة بلون الهوية للتنقل بلوحة المفاتيح */
     '.bnav-btn:focus-visible,.x51-row:focus-visible,.btn:focus-visible{outline:2px solid #35BDF2!important;outline-offset:2px!important}'+
     /* احترام تفضيل تقليل الحركة */
     '@media (prefers-reduced-motion: reduce){.bnav-btn,.x51-row{transition:none!important}.bnav-btn:active{transform:none!important}}';
    (document.head||document.documentElement).appendChild(st);
  }catch(eC1){}
}
/* ---------- 5) لمسة تيليغرام: اهتزاز خفيف جدًا عند تبديل تبويب الشريط السفلي ---------- */
try{
  document.addEventListener('click',function(e){
    try{
      if(!window.navigator||!navigator.vibrate)return;
      var t=e.target;
      while(t&&t!==document){
        if(t.className&&(''+t.className).indexOf('bnav-btn')>=0){try{navigator.vibrate(8)}catch(eH0){}break}
        t=t.parentNode;
      }
    }catch(eH1){}
  },false);
}catch(eH2){}
/* ---------- 6) الوصل: بعد كل رسم — كسول الصور (خفيف ومؤجَّل إلى إطار الرسم) ---------- */
var __x140R=render;
render=function(){var o=__x140R();try{x140Lazy()}catch(eX1){}return o};
/* ---------- 7) الإقلاع ---------- */
try{x140Css()}catch(eB1){}
try{x140Lazy()}catch(eB2){}
/* ---------- 8) ختم الإصدار 137.0 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='137.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF){}
try{
  APP_META.notes='الإصدار 137.0 «الأداء والتصميم العالمي»: المنصة أسرع وأقوى بروح تيليغرام × إنستقرام — مستمعو اللمس والتمرير صاروا سلبيين فلا يعلق التمرير مهما كثرت العناصر، والصور تُحمَّل بكسل عند اقترابها من الشاشة فقط، واتصال مسبق بالسحابة يجعل الخدمات تستيقظ أسرع. الشريط السفلي بروح إنستقرام: الأيقونة تنبض عند الضغط والتبويب النشط يشتد لونًا ووضوحًا، وضغط الصفوف والأزرار يستجيب فورًا بلمسة تيليغرام هادئة عبر CSS خالص لا JS ثقيل، مع حلقة تركيز واضحة للوحة المفاتيح واهتزاز خفيف عند تبديل التبويبات كتطبيقات العالم، مع احترام تفضيل تقليل الحركة. ميزات 136.0 كاملة: الرجوع بمكدس المسارات، الشريط العلوي الواحد، منع تكرار التوست، وسطر الحقوق مرة واحدة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'137.0',date:'2026-12-17',notes:'الأداء والتصميم العالمي: لمس وتمرير سلبيان بلا تعليق، تحميل كسول للصور واتصال مسبق بالسحابة، الشريط السفلي بروح إنستقرام وأيقونة تنبض، ضغط الصفوف بلمسة تيليغرام عبر CSS خالص، حلقة تركيز واضحة واهتزاز خفيف عند تبديل التبويبات.'});
  }
}catch(eN1){}
window.x140t={ver:APP_META.ver};
})();
