/* ============ الطبقة 169 — الإصدار 151.15 «إصلاح التدقيق الشامل» ============ */
/* 1) نافذة «التواصل مع المؤسسة» المضمونة الاستجابة: المحتوى كامل + أزرار فعلية
   (عن المنصة/الخصوصية/الشروط) + إشعار تأكيد — وإن فشل xModal تُفتح بطاقة about.
   2) إصلاحات CSS احتياطية للفجوات: صفوف إحصاءات المواد/الوحدات والدروس بـflex وgap،
   ونافذة معاينة الصورة الشخصية متمركزة، وزر «حذف الحساب» بدلالة خطر حمراء. */
try{
(function(){
  window.x169Contact=function(){
    try{
      var html=''
       +'<p style="margin:0 0 10px">مؤسسة <b>X.HAK التقنية</b> — مطوّرة «منصة X التعليمية»، منصة جزائرية مجانية لتلاميذ الطورين المتوسط والثانوي.</p>'
       +'<p style="margin:0 0 14px;color:var(--x-sub,#9fb0c3);font-size:12.5px">تواصل معنا عبر صفحات المنصة الرسمية أدناه — نقرأ كل بلاغ يدويًا.</p>'
       +'<div style="display:flex;flex-direction:column;gap:8px">'
       +'<button type="button" class="btn" style="width:100%" onclick="try{xShowDoc(\'about\')}catch(e){}">ℹ️ عن المنصة والمؤسسة</button>'
       +'<button type="button" class="btn" style="width:100%" onclick="try{xShowDoc(\'privacy\')}catch(e){}">🔒 سياسة الخصوصية</button>'
       +'<button type="button" class="btn" style="width:100%" onclick="try{xShowDoc(\'terms\')}catch(e){}">📜 شروط الاستخدام</button>'
       +'</div>';
      xModal('📩 التواصل مع المؤسسة',html);
      toast('ℹ️ فُتحت بطاقة التواصل مع المؤسسة','info');
    }catch(eX169a){
      try{xShowDoc('about')}catch(eX169b){}
    }
  };
})();
}catch(eC169a){}
try{
  var st=document.createElement('style');
  st.id='x169-style';
  st.textContent=''
   /* P2-1: فجوات صفوف الإحصاءات (11 محاور 0 مكتمل 0% دخول) والشارات — لا التصاق */
   +'.subj-stats,.x-stats-row,[class*="stat"][class*="row"],.lesson-meta,.ch-row-meta{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px 10px!important}'
   +'.subj-stats>*,.x-stats-row>*,.lesson-meta>*,.ch-row-meta>*{min-width:0}'
   /* P2-4: نافذة معاينة الصورة الشخصية متمركزة دائمًا */
   +'#x-avatar-ovl,.avatar-ovl,[class*="avatar"][class*="ovl"],[class*="crop"]{position:fixed!important;inset:0!important;display:grid!important;place-items:center!important;padding:20px!important;box-sizing:border-box!important}'
   +'.avatar-ovl>*,[class*="crop"]>*{max-width:min(92vw,420px)!important}'
   /* P2-5: زر «حذف الحساب» بدلالة خطر */
   +'button[class*="danger"],.btn-danger,[onclick*="deleteAccount"],[onclick*="del-account"]{background:rgba(239,68,68,.12)!important;border:1px solid rgba(239,68,68,.4)!important;color:#f87171!important}'
   /* P2-8: روابط التذييل وسطية بفجوة */
   +'.x-foot-links,footer .links{display:flex!important;justify-content:center!important;gap:16px!important;flex-wrap:wrap!important}';
  (document.head||document.documentElement).appendChild(st);
}catch(eC169b){}
try{
  APP_META.ver='151.15';APP_META.date='2026-12-30';APP_META.lastUpdate='2026-12-30';
  APP_META.notes='الإصدار 151.15 «إصلاح التدقيق الشامل»: الجذر الكارثي المكتشف — قاعدة .katex .mathtt كانت فارغة من تعريفها بقوس مفتوح في css/x.css ففسّرها كروم كتداخل CSS Nesting وابتلع 612 قاعدة من أصل 881 (منها تثبيت الخلفية وعرض نموذج الدخول) فأعاد كروم بناء الصفحة كلها بلا أنماطها: خلفية تدفع المحتوى وتجاوز أفقي وحقول مدموجة — استُعيد التعريف فعادت القواعد كلها؛ ومعه: زر «التواصل مع المؤسسة» بنافذة مخصصة مضمونة الاستجابة، حزمة عدم الاتصال بعدّاد صادق بمحاولتين لكل ملف بما فيها ملفات خط Tajawal، قسما «التجربة العالمية» و«نغمات الإشعارات» قبل بطاقة الحقوق لا بعدها، وإزالة منع التكبير نهائيًا من الكتابة الديناميكية للـviewport التي كانت تعيده سرًا.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift('إصلاح قاعدة KaTeX المكسورة التي كانت تبتلع 612 قاعدة CSS + نافذة تواصل مضمونة + حزمة عدم اتصال صادقة + أقسام الإعدادات قبل الحقوق + نهاية عودة user-scalable=no.');
  }
}catch(e){}
window.x169t={ver:'151.15',cssRootFix:true};
