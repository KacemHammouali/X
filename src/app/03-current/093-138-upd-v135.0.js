/* ===== X1-SRC: js/138-upd-v135.0.js ===== */
/* 135.0 — التحديث بيد المستخدم: التطبيق المثبت لا يُحدَّث صامتًا أبدًا
   (أ) تمييز نافذة التطبيق المثبت (standalone) من تبويب المتصفح، وإبلاغ عامل الخدمة بذلك
       فيجمّد الصفحة المثبتة على نسختها: لا الشافي العالمي ولا شبكة-first تعيد النسخة الجديدة
       دون ضغط المستخدم. تبويب المتصفح يبقى تحديثًا تلقائيًا كما هو.
   (ب) زر تحديث عالمي احترافي: شارة زجاجية عائمة فوق الشريط السفلي تظهر عند توفر إصدار جديد
       (فحص دوري صامت لـ versions.json + فحوصات المنصة القائمة) بأيقونة نابضة واسم الإصدار،
       وبضغطة واحدة يبدأ مسار التحديث الكامل القائم (شاشة النسبة الحقيقية) ثم إعادة التشغيل.
   (ج) إخفاء اختياري للشارة (تُحفظ لكل إصدار وتعود في جلسة قادمة)، وزر «تحديث الآن» في
       الإعدادات يبقى يعمل كما هو. كل شيء ES5 داخل try/catch مع سقوط آمن. */
(function(){
'use strict';
var SA=false;
try{
  SA=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||
     (window.matchMedia&&window.matchMedia('(display-mode: minimal-ui)').matches)||
     (window.matchMedia&&window.matchMedia('(display-mode: window-controls-overlay)').matches)||
     (window.navigator&&window.navigator.standalone===true);
}catch(e0){SA=false}
try{window.X135SA=SA}catch(e00){}
/* ---------- 138.أ إبلاغ عامل الخدمة: هذه نافذة تطبيق مثبت — جمّد النسخة ---------- */
function x138Tell(){
  try{
    if(!SA){return}
    if(navigator.serviceWorker&&navigator.serviceWorker.controller){
      navigator.serviceWorker.controller.postMessage('x135sa');
    }
  }catch(e1){}
}
try{x138Tell()}catch(e2){}
try{
  if(navigator.serviceWorker&&navigator.serviceWorker.addEventListener){
    navigator.serviceWorker.addEventListener('controllerchange',function(){try{x138Tell()}catch(e1b){}});
  }
}catch(e3){}
/* ---------- 138.ب قمع توست «توفر إصدار جديد» أثناء الفحوصات الصامتة في التطبيق المثبت ---------- */
var X138_QUIET=false;
try{
  var __x138Toast=window.toast;
  if(typeof __x138Toast==='function'){
    window.toast=function(msg,kind){
      try{if(X138_QUIET&&(''+msg).indexOf('إصدار جديد')>=0){return}}catch(eT0){}
      try{return __x138Toast(msg,kind)}catch(eT1){}
    };
  }
}catch(e4){}
/* ---------- 138.ج الزر العائم العالمي ---------- */
var X138_DISM='x135dismiss';
var X138_CSS=''+
  '#x138pill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom,0px));'+
    'z-index:2147483000;display:flex;align-items:center;gap:10px;direction:rtl;'+
    'background:rgba(12,16,24,.92);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);'+
    'border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:9px 14px 9px 10px;'+
    'box-shadow:0 12px 36px rgba(0,0,0,.45);cursor:pointer;max-width:92vw;box-sizing:border-box;'+
    'font-family:Tajawal,-apple-system,sans-serif;transition:transform .18s ease,background .18s ease}'+
  '#x138pill:active{transform:translateX(-50%) scale(.96)}'+
  '#x138pill .x138ic{width:30px;height:30px;flex:0 0 30px;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
    'background:linear-gradient(135deg,#35BDF2,#8B6CFF);box-shadow:0 4px 14px rgba(53,189,242,.35);animation:x138Pulse 2.2s ease-in-out infinite}'+
  '#x138pill .x138ic svg{width:16px;height:16px;stroke:#fff;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'+
  '@keyframes x138Pulse{0%,100%{box-shadow:0 4px 14px rgba(53,189,242,.35)}50%{box-shadow:0 4px 22px rgba(139,108,255,.55)}}'+
  '#x138pill .x138tx{display:flex;flex-direction:column;align-items:flex-start;gap:1px;white-space:nowrap;overflow:hidden}'+
  '#x138pill .x138tx b{font-size:13px;font-weight:800;color:#F5F7FC;letter-spacing:.1px}'+
  '#x138pill .x138tx span{font-size:11px;font-weight:700;color:rgba(255,255,255,.55)}'+
  '#x138pill .x138x{width:24px;height:24px;flex:0 0 24px;border-radius:50%;background:rgba(255,255,255,.08);'+
    'color:rgba(255,255,255,.65);font-size:11px;display:flex;align-items:center;justify-content:center;margin-right:2px}'+
  'html[data-theme="light"] #x138pill{background:rgba(255,255,255,.95);border-color:rgba(15,20,25,.12);box-shadow:0 12px 30px rgba(15,20,25,.18)}'+
  'html[data-theme="light"] #x138pill .x138tx b{color:#0F1419}'+
  'html[data-theme="light"] #x138pill .x138tx span{color:rgba(15,20,25,.55)}'+
  'html[data-theme="light"] #x138pill .x138x{background:rgba(15,20,25,.07);color:rgba(15,20,25,.6)}'+
  '@media (prefers-reduced-motion: reduce){#x138pill .x138ic{animation:none}}';
function x138Css(){
  try{
    if(document.getElementById('x138-style')){return}
    var stl=document.createElement('style');stl.id='x138-style';
    try{stl.textContent=X138_CSS}catch(eS){}
    (document.head||document.documentElement).appendChild(stl);
  }catch(e5){}
}
function x138Newer(){
  try{return (window.XUPD&&XUPD.newer&&XUPD.newer.ver)?XUPD.newer:null}catch(e6){return null}
}
function x138Dismissed(v){
  try{return localStorage.getItem(X138_DISM)===String(v)}catch(e7){return false}
}
var X138_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10.5 12 15.5l5-5"/><path d="M5 19.5h14"/></svg>';
function x138Sync(){
  try{
    x138Css();
    if(!SA){return}
    var n=x138Newer();
    var pill=document.getElementById('x138pill');
    if(!n||x138Dismissed(n.ver)){
      if(pill&&pill.parentElement){try{pill.parentElement.removeChild(pill)}catch(eR1){}}
      return;
    }
    if(!pill){
      pill=document.createElement('button');
      pill.type='button';pill.id='x138pill';
      pill.setAttribute('aria-label','تحديث التطبيق إلى الإصدار '+n.ver);
      pill.innerHTML='<span class="x138ic">'+X138_SVG+'</span>'+
        '<span class="x138tx"><b>تحديث جديد متاح</b><span>الإصدار '+n.ver+' — اضغط للتثبيت</span></span>'+
        '<span class="x138x" aria-label="إخفاء">✕</span>';
      pill.addEventListener('click',function(ev){
        try{
          var t=ev.target||ev.srcElement;
          if(t&&(' '+(''+t.className)+' ').indexOf(' x138x ')>=0){
            try{localStorage.setItem(X138_DISM,String((x138Newer()||{}).ver||''))}catch(eD1){}
            x138Sync();
            return;
          }
          try{if(typeof window.applyUpdate==='function'){window.applyUpdate();return}}catch(eU1){}
          try{location.reload()}catch(eU2){}
        }catch(eC1){}
      });
      document.body.appendChild(pill);
    }else{
      var sp=pill.querySelector('.x138tx span');
      if(sp){try{sp.textContent='الإصدار '+n.ver+' — اضغط للتثبيت'}catch(eU3){}}
      pill.style.display='flex';
    }
  }catch(e8){}
}
/* ---------- 138.د فحص دوري صامت في التطبيق المثبت (كل 12 دقيقة + عند العودة للتطبيق) ---------- */
var X138_LAST=0;
function x138Check(){
  try{
    if(!SA){return}
    var now=Date.now();
    if(now-X138_LAST<720000){return}
    X138_LAST=now;
    X138_QUIET=true;
    try{if(typeof checkUpdate==='function'){checkUpdate(true)}}catch(eC2){}
    X138_QUIET=false;
  }catch(e9){}
}
try{
  document.addEventListener('visibilitychange',function(){
    try{if(document.visibilityState==='visible'){X138_LAST=0;x138Check()}}catch(eV1){}
  });
}catch(e10){}
try{setTimeout(function(){try{x138Check()}catch(eC3){}},6000)}catch(e11){}
try{setInterval(function(){try{x138Check()}catch(eC4){}},180000)}catch(e12){}
/* ---------- 138.هـ مزامنة الشارة مع كل رسم + الميتاداتا ---------- */
var __x138R=render;
render=function(){var o=__x138R();try{x138Sync()}catch(eX1){}return o};
try{x138Sync()}catch(eX2){}
try{setTimeout(function(){try{x138Sync()}catch(eT1){}},800)}catch(eT2){}
try{
  APP_META.ver='137.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';
  APP_META.notes='الإصدار 135.0 «X-1 — التحديث بيد المستخدم»: التطبيق المثبت لا يُحدَّث صامتًا أبدًا — شارة زجاجية عائمة أنيقة تظهر عند توفر إصدار جديد، وبضغطة واحدة تنزل النسخة الجديدة بنسبة حقيقية ثم يعاد التشغيل. الموقع في المتصفح يبقى تحديثًا تلقائيًا كما هو.';
  APP_META.changelog.unshift({ver:'135.0',date:'2026-12-11',notes:'التحديث بيد المستخدم: التطبيق المثبت يتجمّد على نسخته ولا يُحدَّث إلا بزر التحديث العائم العالمي، والموقع في المتصفح يبقى تحديثًا تلقائيًا.'});
}catch(eM138){}
window.x138t={ver:APP_META.ver,manualOnly:SA,standalone:SA};
})();
