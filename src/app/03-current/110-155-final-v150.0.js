/* ===== X1-SRC: js/155-final-v150.0.js ===== */
/* ============ الطبقة 155 — الإصدار 150.0 «الأداء والتنقل والتصميم العالمي» ============ */
/* تنفيذ خطة 150.0: شريط عدم اتصال واحد رفيع بدل الإشعارات المتراكمة، تصفير التمرير الفوري عند
   كل تنقل، زر التبويب يعيد قسم الإعدادات إلى جذره (إصلاح الجذر: طبقة 58 كانت تستبدل navigate
   فتُلغي تصفير X51.page)، أزرار المساعدة صفوف كاملة العرض، توحيد الهوية على الأزرق/النيلي،
   إزالة الكبسولات العائمة، وعزل الأرقام LTR في الإحصاءات.
   لا مساس بـ css/x.css المحمي ولا بملف المفاتيح js/00-keys.js. */
(function(){
try{
  var s='';
  /* 1. الشريط العلوي: تعتيم 0.96 وفق الفحص + z-index */
  s+="#x136bar{background:rgba(8,13,24,.96)!important;-webkit-backdrop-filter:blur(20px) saturate(150%)!important;backdrop-filter:blur(20px) saturate(150%)!important;z-index:300!important}";
  s+="html[data-theme=\"light\"] #x136bar{background:rgba(255,255,255,.94)!important}";
  /* 2. لا قصّ لعناصر الأهداف خلف الشريط العلوي عند التمرير الداخلي */
  s+="html{scroll-padding-top:calc(var(--x141barh,58px) + env(safe-area-inset-top,0px) + 14px)!important}";
  /* 3. توحيد أيقونات/بطاقة الإعدادات على تدرّج الهوية #2AABEE → #4F46E5 */
  s+=".x48-hicon{background:linear-gradient(135deg,#2AABEE,#4F46E5)!important;color:#fff!important}";
  s+=".x48-hicon svg{overflow:visible!important;display:block!important}";
  /* 4. أزرار «المساعدة والدعم»: قائمة صفوف كاملة العرض بطريقة تيليجرام */
  s+=".x48-btnrow{display:flex!important;flex-direction:column!important;gap:10px!important;width:100%!important}";
  s+=".x48-btnrow .btn{width:100%!important;justify-content:space-between!important;text-align:start!important;padding:14px 16px!important;border-radius:14px!important;margin:0!important}";
  /* 5. إخفاء الكبسولات العائمة القافزة فوق الشريط السفلي (التسميات الثابتة موجودة أسفل الأيقونات) */
  s+="#x105-tip{display:none!important}";
  /* 6. عزل الأرقام LTR في الإحصاءات: 0 / 23 لا تنقلب أبدًا إلى 23 / 0 */
  s+=".ltr-num,.stat-fraction{direction:ltr!important;unicode-bidi:isolate!important;display:inline-block!important}";
  /* 7. صفحة «ملفي»: صفوف عمودية كاملة العرض (استمرار 149.2) */
  s+=".pv-actions{display:flex!important;flex-direction:column!important;gap:8px!important}";
  s+=".pv-actions .btn{width:100%!important;justify-content:flex-start!important;text-align:start!important;margin:0!important}";
  /* 8. نافذة منبثقة: زر الإغلاق «إلغاء» ثانوي لا أساسي متوهّج */
  s+=".xmodal-card>.btn-ghost.btn-block{color:#A2AEC0!important;background:transparent!important;border:1px solid #26384D!important}";
  var el=document.getElementById('x155-style');
  if(!el){el=document.createElement('style');el.id='x155-style';(document.head||document.documentElement).appendChild(el)}
  el.textContent=s;
}catch(e0){}
/* 9. شريط عدم الاتصال الوحيد الرفيع — بدل 3 إشعارات متراكمة تغطي نصف الشاشة */
function x150OfflineBar(isOffline){
  var bar=null;
  try{bar=document.getElementById('x-offline-bar')}catch(eB0){}
  if(!isOffline){
    try{if(bar&&bar.parentNode){bar.parentNode.removeChild(bar)}}catch(eB1){}
    return;
  }
  try{
    if(bar){return}
    bar=document.createElement('div');bar.id='x-offline-bar';
    bar.textContent='لا يوجد اتصال بالإنترنت — الدروس المحفوظة تعمل بشكل طبيعي';
    bar.style.cssText='position:fixed;top:calc(var(--x141barh,58px) + env(safe-area-inset-top,0px));left:0;right:0;z-index:290;padding:6px 12px;text-align:center;font-size:12px;font-weight:700;background:rgba(245,158,11,.18);color:#FCD34D;border-bottom:1px solid rgba(245,158,11,.35)';
    document.body.appendChild(bar);
  }catch(eB2){}
}
window.x150OfflineBar=x150OfflineBar;
try{window.addEventListener('offline',function(){try{x150OfflineBar(true)}catch(eB3){}})}catch(eB4){}
try{window.addEventListener('online',function(){try{x150OfflineBar(false)}catch(eB5){}})}catch(eB6){}
try{if(typeof navigator!=='undefined'&&navigator.onLine===false){x150OfflineBar(true)}}catch(eB7){}
/* 10. التنقل: كل ضغطة تبويب تعيد القسم إلى جذره وتصفّر التمرير فورًا (نافذة + حاويات داخلية) */
try{
  var __x155Nav=navigate;
  navigate=function(a,b,c){
    try{if(typeof X51!=='undefined'&&X51){X51.page=null}}catch(eN0){}
    var r=__x155Nav(a,b,c);
    try{window.scrollTo(0,0)}catch(eN1){}
    try{var app=document.getElementById('app');if(app){app.scrollTop=0}}catch(eN2){}
    try{var pg=document.querySelector('.x48-page');if(pg){pg.scrollTop=0}}catch(eN3){}
    try{var wr=document.querySelector('.dashboard');if(wr){wr.scrollTop=0}}catch(eN4){}
    return r;
  };
}catch(eN5){}
try{
  APP_META.ver='150.0';APP_META.date='2026-12-21';APP_META.lastUpdate='2026-12-21';
  try{
    APP_META.notes='الإصدار 150.0 «الأداء والتنقل»: إقلاع أسرع (شاشة البداية الداخلية تختفي خلال أجزاء من الثانية بخلفية الهوية الموحدة وأيقونة maskable سليمة)، شريط واحد رفيع هادئ عند انقطاع الإنترنت بدل الإشعارات المتراكمة، تصفير التمرير الفوري عند كل تبديل تبويب، زر التبويب يعيد الإعدادات إلى جذورها دائمًا، نافذة البلاغ بزر «إلغاء» ثانوي و× علوية فلا يضيع ما كتبته بالخطأ، إصلاح الكسر المقلوب 23/0 إلى 0/23، تصحيح تذييل المؤسسة، نصوص إشعارات صادقة، أزرار المساعدة صفوف كاملة العرض، وإزالة الكبسولات العائمة فوق الشريط السفلي.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'150.0',date:'2026-12-21',notes:'الأداء والتنقل: إقلاع أسرع + شريط عدم اتصال واحد + تصفير التمرير + جذر الإعدادات + نافذة بلاغ آمنة + 0/23 مصحح + تذييل نظيف + نصوص صادقة + صفوف المساعدة + بلا كبسولات عائمة.'});
    }
  }catch(eN6){}
}catch(eV1){}
window.x155t={ver:'150.0',polish:true};
})();
