/* ===== X1-SRC: js/142-aurora-v138.0.js ===== */
/* 138.0 — «الأبهى: ذروة الصقل» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   1) الشريط العلوي الأمير 2.0: سطر واحد أنيق في الصفحات الرئيسية (بلا مسار زائد يضخّم الشريط)، زجاج أدكن وأصفى، خط هوية متدرج رفيع أسفله، وقياس ارتفاع يعاد بعد الخطوط والحلقات كي لا يسبق الحشو الشريط أبدًا.
   2) لا فراغ ميت ولا حجب: ضغط الحشو المزدوج أعلى «تقدّمي»، وحشو الجسم يتبع الشريط المقاس + 10، ومساطر تمرير لكل البطاقات الكبيرة.
   3) الشريط السفلي: مسافة تنفّس أوسع للمحتوى فوقه (74px)، توهّج هوية للتبويب النشط، وأفاتار دائرة صارمة.
   4) التوست مؤدب: عرض أقصى وخط أصغر وظل أرقى فلا يفيض على منتصف الشاشة مهما تكدّست الرسائل.
   5) إتقان النصوص: «منصة X التعليمية» بمسافاتها الحقيقية (مصدرًا) وضبط هامش جوهرة X.
   كل الأسماء x138/X138 فريدة، ES5 خالص، كل قسم داخل try/catch — طبقة فائزة آخر الملف.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
/* ---------- 1) ورقة تصميم الأبهى ---------- */
function x138Css(){
  try{
    if(document.getElementById('x138-style'))return;
    var st=document.createElement('style');st.id='x138-style';
    st.textContent=
     ':root{--x138grad:linear-gradient(135deg,#229ED9 0%,#7C3AED 52%,#E1306C 100%)}'+
     /* الشريط الأمير 2.0: زجاج داكن كثيف + خط هوية رفيع + ظل عميق */
     '#x136bar{background:linear-gradient(180deg,rgba(10,15,24,.985),rgba(7,11,19,.965))!important;backdrop-filter:blur(26px) saturate(175%);-webkit-backdrop-filter:blur(26px) saturate(175%);border-bottom:1px solid rgba(255,255,255,.055)!important;box-shadow:0 10px 30px rgba(0,0,0,.42)!important}'+
     '#x136bar:after{content:""!important;position:absolute!important;left:0!important;right:0!important;bottom:0!important;height:1.5px!important;background:var(--x138grad)!important;opacity:.9!important;pointer-events:none!important}'+
     'html[data-theme="light"] #x136bar{background:linear-gradient(180deg,rgba(255,255,255,.985),rgba(250,251,253,.965))!important;border-bottom:1px solid rgba(15,23,42,.08)!important;box-shadow:0 8px 26px rgba(15,23,42,.10)!important}'+
     '#x136bar .x136t{gap:0!important}'+
     '#x136bar .x136t span:empty{display:none!important}'+
     '#x136bar .x136t b{font-size:17px!important;font-weight:800!important;letter-spacing:.2px!important}'+
     /* لا فراغ ميت: الحشو يتبع الشريط المقاس بهامش أمان، وحشو #app يُصفَّر لأن الجسم يحمل المساحة */
     'body.x136pad{padding-top:calc(env(safe-area-inset-top,0px) + var(--x141barh,58px) + 10px)!important}'+
     'body.x136pad #app{padding-top:0!important}'+
     'html{scroll-padding-top:calc(env(safe-area-inset-top,0px) + var(--x141barh,58px) + 14px)!important}'+
     '.dashboard,.pv-head,.set-card,.stat-card,.x54-admhero,.upd-card,.h15-card,.x17-card,section.glass{scroll-margin-top:calc(env(safe-area-inset-top,0px) + var(--x141barh,58px) + 16px)!important}'+
     /* ضغط الفراغ الميت أعلى تقدّمي */
     '.dashboard{padding-top:2px!important}'+
     '.dashboard .section-header{padding:2px 0 14px!important}'+
     /* الشريط السفلي: تنفّس أوسع + توهّج هوية للتبويب النشط (هاتف فقط؛ سطح المكتب شريط جانبي) */
     '@media(max-width:899.9px){body{padding-bottom:calc(74px + env(safe-area-inset-bottom,0px))!important}}'+
     '.bnav-btn.bnav-on{color:#fff!important}'+
     'html[data-theme="light"] .bnav-btn.bnav-on{color:#0F1419!important}'+
     '.bnav-btn.bnav-on svg{filter:drop-shadow(0 0 7px rgba(124,58,237,.80)) drop-shadow(0 0 14px rgba(225,48,108,.35))!important}'+
     '.bnav-btn .avatar,.bnav-btn .avatar img,.avatar img{border-radius:50%!important}'+
     /* التوست مؤدب */
     '#toasts{gap:8px!important;max-width:min(92vw,400px)!important}'+
     '#toasts>*{font-size:13.5px!important;line-height:1.7!important;padding:10px 14px!important;border-radius:14px!important;box-shadow:0 10px 30px rgba(0,0,0,.45)!important;max-width:100%!important;box-sizing:border-box!important}'+
     /* جوهرة X بمسافاتها الحقيقية */
     'html body .x-gem{margin:0 .1em!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(eC1){}
}
try{x138Css()}catch(eS1){}

/* ---------- 2) الشريط سطر واحد في الصفحات الرئيسية + إعادة قياس صارمة ---------- */
function x138TopLine(){
  try{
    var p='';try{p=(typeof ROUTE!=='undefined'&&ROUTE)?ROUTE.page:''}catch(eP0){}
    var top=(p==='home'||p==='dash'||p==='profile'||p==='settings'||p==='admin');
    var bar=document.getElementById('x136bar');
    if(!bar)return;
    if(top){
      var ts=bar.querySelector('.x136t span');
      if(ts)ts.textContent='';
    }
    var bk=bar.querySelector('.x136back');
    if(bk)bk.style.display=(p==='home')?'none':'flex';
  }catch(eT1){}
}
function x138Measure(){
  try{
    var bar=document.getElementById('x136bar');
    if(!bar)return;
    var h=0;
    try{h=Math.round(bar.getBoundingClientRect().height)}catch(eM0){h=bar.offsetHeight||0}
    if(h>26&&h<240){
      try{document.documentElement.style.setProperty('--x141barh',h+'px')}catch(eM1){}
    }
  }catch(eM2){}
}
function x138Sync(){try{x138TopLine()}catch(eX0){}try{x138Measure()}catch(eX1){}}
var __x138R=render;
render=function(){var o=__x138R();try{x138Sync()}catch(eX2){}return o};
try{x138Sync()}catch(eB1){}
try{setTimeout(x138Sync,120)}catch(eT0){}
try{setTimeout(x138Sync,450)}catch(eT1){}
try{setTimeout(x138Sync,1200)}catch(eT2){}
try{setTimeout(x138Sync,3000)}catch(eT3){}
try{
  if(document.fonts&&document.fonts.ready&&document.fonts.ready.then){document.fonts.ready.then(function(){try{x138Sync()}catch(eF1){}}).catch(function(){})}
}catch(eF0){}
window.addEventListener('resize',function(){try{x138Sync()}catch(eR1){}},{passive:true});
window.addEventListener('orientationchange',function(){try{setTimeout(x138Sync,250)}catch(eR2){}},{passive:true});

/* ---------- 3) ختم الإصدار 138.0 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='138.0';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF){}
try{
  APP_META.notes='الإصدار 138.0 «الأبهى: ذروة الصقل»: الشريط العلوي الأمير في أبهى صورة — سطر واحد أنيق في الصفحات الرئيسية، زجاج أدكن وأصفى، وخط هوية متدرج رفيع أسفله، وقياس ارتفاع يعاد بعد الخطوط فلا يسبق الحشو الشريط أبدًا ولا يبقى فراغ ميت فوق «تقدّمي» ولا حجب لأي بطاقة، والشريط السفلي أخذ مسافة تنفّس أوسع وتوهّج هوية للتبويب النشط وأفاتار دائرة صارمة، والتنبيهات مؤدبة بعرض أقصى وخط أصغر فلا تفيض على الشاشة، وعلامة «منصة X التعليمية» بمسافاتها الحقيقية في كل مكان.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'138.0',date:'2026-12-17',notes:'الأبهى: ذروة الصقل — شريط علوي سطر واحد بخط هوية متدرج، لا فراغ ميت ولا حجب، تنفّس أوسع فوق الشريط السفلي، توهّج التبويب النشط، توست مؤدب، ومسافات العلامة صحيحة في كل مكان.'});
  }
}catch(eN1){}
window.x138t={ver:APP_META.ver};
})();
