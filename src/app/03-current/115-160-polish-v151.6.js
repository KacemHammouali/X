/* ============ الطبقة 160 — الإصدار 151.6 «تلميع تدقيق الصور» ============ */
/* الإصلاحات: رفع زر العودة للأعلى فوق شريط التنقل العائم، ترتيب موحد لعناصر صفوف
   «التجربة العالمية» (الأيقونة يمينًا والنص يتمدد والزر أقصى اليسار)، منع قصّ نصوص
   البطاقات (الترحيب وملفي والإعدادات) بكسر الكلمات الطويلة، مع إصلاحات طبقة 132:
   المسافات حول «X»، التذييل المفروض القديم، أيقونة الكتاب المفتوحة، وإعادة محاولة
   التحديث الذاتي في كل جلسة. */
try{
(function(){
'use strict';

/* ---------- 1. أنماط الطبقة ---------- */
function x160Style(){
  var css=''
   +'#x75top{bottom:calc(112px + env(safe-area-inset-bottom,0px))!important}'
   +'.x158-wrow>.ic{order:1!important;flex:0 0 auto!important}'
   +'.x158-wrow>.tx{order:2!important;flex:1 1 auto!important;min-width:0!important}'
   +'.x158-wrow>*:last-child{order:3!important;flex:0 0 auto!important}'
   +'.pv-id{min-width:0!important;overflow-wrap:anywhere!important}'
   +'.pv-id h2{overflow-wrap:anywhere!important}'
   +'.x20-hero,.set-card,.h15-card,.pv-head,.x30-cycle,.x17-card{overflow-wrap:break-word!important;max-width:100%!important}'
   +'.x20-hero h2,.x20-hero p{overflow-wrap:anywhere!important}';
  try{
    var st=document.createElement('style');
    st.id='x160-style';
    st.textContent=css;
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
}

try{x160Style()}catch(e){}
})();

/* ---------- 2. ختم الإصدار ---------- */
try{
  APP_META.ver='151.6';APP_META.date='2026-12-25';APP_META.lastUpdate='2026-12-25';
  APP_META.notes='الإصدار 151.6 «تلميع تدقيق الصور»: رفع زر العودة للأعلى فوق شريط التنقل العائم، ترتيب موحد لصفوف بطاقة «التجربة العالمية» (الأيقونة يمينًا والنص يتمدد والإجراء أقصى اليسار)، منع قصّ نصوص بطاقات الترحيب و«ملفي» والإعدادات بكسر الكلمات الطويلة، إصلاح المسافات المبتلعة حول «X» في نصوص المنصة (كانت تظهر «منصة Xالتعليمية»)، توحيد تذييل المؤسسة في سطر واحد حتى مع طبقة فرض النصوص، إكمال أيقونة الكتاب المكسورة في بطاقة الطور المتوسط، وتحويل التحديث الذاتي إلى إعادة محاولة في كل جلسة حتى يصل الجهاز العالق لأحدث إصدار.';
  APP_META.changelog.unshift('تلميع تدقيق الصور: زر أعلى بلا تصادم مع شريط التنقل، صفوف العالمية مرتبة موحدًا، بلا قصّ نصوص في البطاقات، مسافات «منصة X التعليمية» سليمة، تذييل بسطر واحد، أيقونة الكتاب كاملة، وتحديث ذاتي يُعاد كل جلسة.');
}catch(e){}
window.x160t={ver:'151.6',polish:true};
}catch(e){}
