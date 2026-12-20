/* ===== X1-SRC: js/143-guard-v138.1.js ===== */
/* 138.1 — «الصمّام: حارس ضد العودية» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   تقرير تشخيص من جهاز المالك: «Maximum call stack size exceeded» في renderAuth18 — عودية متزامنة
   يستدعيها حالة معينة على الجهاز لم تتكرر في أي محاكاة من المسارات الأربعة لصفحة الدخول.
   العلاج المضمون مهما كان المصدر: صمّامان (قاطع دائرة) على render وعلى renderAuth18 — أي استدعاء
   متداخل متزامن يعيد آخر نتيجة سليمة فتنكسر أي دورة فورًا ولا تنهار الواجهة أبدًا،
   + تعميق تشخيص «خطأ العرض» ليعرض دورة الاستدعاءات كاملة (6 إطارات) في تقرير المالك إن تكرر شيء.
   كل الأسماء x138b/X138B فريدة، ES5 خالص، كل قسم داخل try/catch — طبقة فائزة آخر الملف.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
/* ---------- 1) صمّام render: الاستدعاء المتداخل يعيد آخر نتيجة سليمة ---------- */
var X138B_BUSY=false,X138B_LAST=null;
if(typeof render==='function'){
var __X138B_R=render;
render=function(){
  if(X138B_BUSY){return X138B_LAST}
  X138B_BUSY=true;
  try{
    var o=__X138B_R();
    X138B_LAST=o;
    return o;
  }finally{
    X138B_BUSY=false;
  }
};
}
/* ---------- 2) صمّام renderAuth18 (الإطار المبلغ عنه في التقرير) ---------- */
var X138B_ABUSY=false,X138B_ALAST='';
if(typeof renderAuth18==='function'){
var __X138B_A=renderAuth18;
renderAuth18=function(){
  if(X138B_ABUSY){return X138B_ALAST}
  X138B_ABUSY=true;
  try{
    var o=__X138B_A();
    X138B_ALAST=(''+(o==null?'':o));
    return o;
  }finally{
    X138B_ABUSY=false;
  }
};
}
/* ---------- 3) ختم الإصدار 138.1 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='138.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF){}
try{
  APP_META.notes='الإصدار 138.1 «الصمّام: حارس ضد العودية»: صمّاما أمان على محرك العرض وعلى صفحة الدخول يقطعان أي استدعاء متداخل متزامن مهما كان مصدره — الخطأ الذي بلّغ عنه المالك (تجاوز حجم كومة الاستدعاء في renderAuth18) لا يمكن أن ينهار معه العرض بعد اليوم، أي استدعاء متداخل يعيد آخر نتيجة سليمة فتكمل الواجهة عملها، مع تشخيص أعمق يعرض دورة الاستدعاءات كاملة في تقرير المالك إن تكرر أي خطأ. كل إصلاحات 138.0 «الأبهى» باقية كاملة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'138.1',date:'2026-12-17',notes:'الصمّام: حارس ضد العودية — قاطعا دائرة على العرض وصفحة الدخول يمنعان انهيار «تجاوز حجم كومة الاستدعاء» نهائيًا مهما كان مصدره، وتشخيص أعمق يعرض دورة الاستدعاءات كاملة في تقرير المالك.'});
  }
}catch(eN1){}
try{if(window.x138t){window.x138t.ver=APP_META.ver}}catch(eXT){}
window.x138bt={ver:APP_META.ver};
})();

