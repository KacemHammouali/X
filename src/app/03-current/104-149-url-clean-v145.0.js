/* ===== X1-SRC: js/149-url-clean-v145.0.js ===== */
/* 145.0-ب — «الصاعقة» (تكملة): تنظيف علامة الإنقاذ x135up من رابط الصفحة بعد إقلاعها
   — كما يُنظَّف xv في الطبقة 50 — حتى لا تتراكم العلامة في العنوان وتبقى إعادة التوجيه
   القسرية عند تفعيل عامل خدمة جديد تعمل مرة واحدة لكل إصدار دون حلقات.
   كل شيء ES5 خالص داخل try/catch.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
try{
  if(typeof location!=='undefined'&&(''+location.href).indexOf('x135up=')>=0){
    try{history.replaceState(null,'',(''+location.pathname)+(location.hash||''))}catch(e12b){}
  }
}catch(e13b){}
})();

