/* ===== X1-SRC: js/141-ui-fix-v137.1.js ===== */
/* 137.1 — «الشريط الأمير وسلامة الواجهة» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   1) الشريط العلوي يقيس ارتفاعه الحقيقي بنفسه ويفتح للمحتوى مساحة تامة — لا حجب لأي صورة أو عنوان أو زر على أي جهاز.
   2) عنوان الشريط في الوسط تمامًا بأسلوب تيليغرام × إنستقرام، وسهم الرجوع طائر على حافة البداية لا يقف في وجهه.
   3) رسائل التنبيه (التوست) أسفل الشاشة فوق الشريط السفلي — لا تغطي زر الرجوع ولا عنوان الصفحة أبدًا.
   4) صورة الملف في العرض الكبير دائرة تامة (كانت تظهر مربعة بسبب حلقة الدوران).
   5) هوية ألوان موحدة لكل الأزرار والمؤشرات: خليط تيليغرام × إنستقرام (أزرق → بنفسجي → وردي).
   6) عناوين أقسام صفحة الملف في الوسط، وتصحيحات إملائية دقيقة.
   كل الأسماء x141/X141 فريدة، ES5 خالص، كل قسم داخل try/catch — طبقة فائزة آخر الملف.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
/* ---------- 1) قياس ارتفاع الشريط العلوي الحقيقي وتغذيته كمتغير CSS ---------- */
function x141Measure(){
  try{
    var bar=document.getElementById('x136bar');
    if(!bar)return;
    var h=0;
    try{h=Math.round(bar.getBoundingClientRect().height)}catch(eM0){h=bar.offsetHeight||0}
    if(h>30&&h<220){
      try{document.documentElement.style.setProperty('--x141barh',h+'px')}catch(eM1){}
    }
  }catch(eM2){}
}
var X141_RO=null,X141_barEl=null;
function x141ArmRO(){
  try{
    if(!window.ResizeObserver)return;
    var b=document.getElementById('x136bar');
    if(b&&b!==X141_barEl){
      try{if(X141_RO)X141_RO.disconnect()}catch(eR0){}
      if(!X141_RO){X141_RO=new ResizeObserver(function(){try{x141Measure()}catch(eR1){}})}
      X141_RO.observe(b);X141_barEl=b;
    }
  }catch(eR2){}
}
var __x141R=render;
render=function(){var o=__x141R();try{x141ArmRO()}catch(eX0){}try{x141Measure()}catch(eX1){}return o};
try{x141Measure()}catch(eB1){}
try{setTimeout(x141Measure,150)}catch(eT0){}
try{setTimeout(x141Measure,700)}catch(eT1){}
window.addEventListener('resize',function(){try{x141Measure()}catch(eR3){}},{passive:true});
window.addEventListener('orientationchange',function(){try{setTimeout(x141Measure,200)}catch(eR4){}},{passive:true});

/* ---------- 2) ورقة التصميم ---------- */
function x141Css(){
  try{
    if(document.getElementById('x141-style'))return;
    var st=document.createElement('style');st.id='x141-style';
    st.textContent=
     /* المتغيرات: ارتفاع الشريط المقاس + تدرج الهوية الموحد تيليغرام × إنستقرام */
     ':root{--x141barh:58px;--x141grad:linear-gradient(135deg,#229ED9 0%,#7C3AED 52%,#E1306C 100%)}'+
     /* لا حجب أبدًا: المحتوى يفتح تحت الشريط بمقدار ارتفاعه الحقيقي المقاس + هامش أمان */
     'body.x136pad{padding-top:calc(env(safe-area-inset-top,0px) + var(--x141barh) + 6px)!important}'+
     'html{scroll-padding-top:calc(env(safe-area-inset-top,0px) + var(--x141barh) + 12px)!important}'+
     'h2.sec15,.pv98,.x38-tabs,.lesson-header,.x51-hero,.x48-hero{scroll-margin-top:calc(env(safe-area-inset-top,0px) + var(--x141barh) + 14px)!important}'+
     /* الشريط ثابت أعلى الشاشة دائمًا وفوق كل شيء */
     '#x136bar{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:900!important}'+
     /* عنوان في الوسط تمامًا وسهم رجوع طائر على حافة البداية */
     '#x136bar .x136back{position:absolute!important;inset-inline-start:12px!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important}'+
     '#x136bar .x136back:active{transform:translateY(-50%) scale(.9)!important}'+
     '#x136bar .x136t{align-items:center!important;text-align:center!important;padding-inline:46px!important}'+
     /* التوست أسفل الشاشة فوق الشريط السفلي — لا يغطي الشريط العلوي ولا زر الرجوع أبدًا */
     '#toasts{top:auto!important;bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;align-items:center!important;z-index:4000!important}'+
     /* صورة الملف دائرة تامة في العرض الكبير (الحلقة الدوارة تبقى) */
     '#x97avc img{border-radius:50%!important}'+
     /* هوية الأزرار الموحدة: خليط تيليغرام × إنستقرام */
     '.btn-primary{background:var(--x141grad)!important;border:none!important;color:#fff!important;box-shadow:0 6px 18px rgba(124,58,237,.30)!important}'+
     '.btn-primary:active{box-shadow:0 3px 10px rgba(124,58,237,.28)!important}'+
     'html[data-theme="light"] .btn-primary{background:linear-gradient(135deg,#1B8AC4 0%,#6D28D9 52%,#C22B60 100%)!important}'+
     '.sec15:before{background:var(--x141grad)!important}'+
     '#readfill{background:var(--x141grad)!important}'+
     '#x119-pill{background:linear-gradient(90deg,#229ED9,#7C3AED,#E1306C)!important;box-shadow:0 0 14px rgba(225,48,108,.45)!important}'+
     '.bnav .bnav-btn .x97line{background:linear-gradient(90deg,#229ED9,#7C3AED,#E1306C)!important;box-shadow:0 0 6px 1px rgba(124,58,237,.65)!important}'+
     /* أزرار صفحة الملف: تدرج موحد هادئ من الخليط نفسه (خارج الخطر والخروج) */
     '.pv98 .btn:not(.pv98-out):not(.pv98-del):not(.btn-danger-ghost){border-color:rgba(124,58,237,.28)!important;background:linear-gradient(125deg,rgba(34,158,217,.13),rgba(124,58,237,.09),rgba(225,48,108,.07))!important}'+
     /* عناوين أقسام الملف في الوسط */
     '.pv98-t{text-align:center!important}'+
     /* سطح المكتب: الشريط المتمركز كما هو */
     '@media(min-width:900px){#x136bar{left:calc(50% - 320px)!important;right:calc(50% - 320px)!important}}';
    (document.head||document.documentElement).appendChild(st);
  }catch(eC1){}
}
try{x141Css()}catch(eS1){}

/* ---------- 3) مصحح لغوي خفيف: أخطاء إملائية دقيقة لا تمس المعادلات ولا المفاتيح ---------- */
var X141_TXT=[[/محفوطة/g,'محفوظة'],[/بالنسبه/g,'بالنسبة'],[/لروية/g,'لرؤية'],[/علمنًا/g,'علمًا']];
function x141Sweep(root){
  try{
    var w=root||document.body;
    if(!w||!w.querySelectorAll)return;
    var els=w.querySelectorAll('h1,h2,h3,h4,p,span,button,li,a,b,div');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.getAttribute&&el.getAttribute('data-x141f')==='1')continue;
      if(el.childNodes&&el.childNodes.length===1&&el.childNodes[0].nodeType===3){
        var t=el.childNodes[0].nodeValue;
        if(t&&t.length>2){
          var o=t,chg=false;
          for(var k=0;k<X141_TXT.length;k++){try{var n=o.replace(X141_TXT[k][0],X141_TXT[k][1]);if(n!==o){o=n;chg=true}}catch(eT0){}}
          if(chg){
            try{el.childNodes[0].nodeValue=o;el.setAttribute('data-x141f','1')}catch(eT1){}
          }else{
            try{el.setAttribute('data-x141f','1')}catch(eT2){}
          }
        }
      }
    }
  }catch(eS2){}
}
var __x141R2=render;
render=function(){var o=__x141R2();try{x141Sweep()}catch(eX2){}return o};
try{x141Sweep()}catch(eS3){}
try{setTimeout(function(){try{x141Sweep()}catch(eS4){}},500)}catch(eT2){}

/* ---------- 4) ختم الإصدار 137.1 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='137.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF){}
try{
  APP_META.notes='الإصدار 137.1 «الشريط الأمير وسلامة الواجهة»: الشريط العلوي يقيس ارتفاعه الحقيقي بنفسه ويفتح للمحتوى مساحة تامة فلا يحجب صورة ولا عنوانًا ولا زرًا على أي جهاز، وعنوان الشريط صار في الوسط تمامًا بأسلوب تيليغرام × إنستقرام وسهم الرجوع طائر على الحافة لا يقف في وجهه، ورسائل التنبيه نزلت أسفل الشاشة فوق الشريط السفلي فلا تغطي الرجوع ولا العنوان أبدًا، وصورة الملف في العرض الكبير عادت دائرةً تامة مع بقاء حلقتها الدوارة، وهوية ألوان موحدة لكل الأزرار والمؤشرات بخليط تيليغرام × إنستقرام (أزرق → بنفسجي → وردي)، وعناوين أقسام الملف في الوسط، مع تصحيحات إملائية دقيقة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'137.1',date:'2026-12-17',notes:'الشريط الأمير وسلامة الواجهة: الشريط العلوي يقيس ارتفاعه فلا يحجب شيئًا، عنوان في الوسط وسهم طائر، التوست أسفل الشاشة، صورة الملف دائرة تامة، ألوان أزرار موحدة تيليغرام × إنستقرام، عناوين الأقسام في الوسط، وتصحيحات إملائية.'});
  }
}catch(eN1){}
window.x141t={ver:APP_META.ver};
})();
