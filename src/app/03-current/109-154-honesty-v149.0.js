/* ===== X1-SRC: js/154-honesty-v149.0.js ===== */
/* ============ الطبقة 154 — الإصدار 149.2 «اللمسة الأخيرة» ============ */
/* 149.2: تصحيح خطأ 149.0 — بطاقات الأطوار في الرئيسية تعود عمودية (الصف الأفقي كان يقصّ
   الزر ويضغط 4 عناصر في شاشة الهاتف) وفق CSS تقرير الفحص حرفيًا + شاشات عريضة.
   كذلك: حارس overflow لأيقونة الدروس، توحيد لون أيقونات الإعدادات على تدرّج الهوية،
   صفوف عمودية بطريقة تيليجرام لصفحة «ملفي»، توحيد الفراغ أعلى صفحات الإعدادات،
   تقوية إصلاح محرف X، وتعتيم الشريط العلوي قليلًا.
   لا مساس بـ css/x.css المحمي ولا بملف المفاتيح js/00-keys.js. */
(function(){
try{
  var s='';
  /* 1. إلغاء ازدواج padding-top الذي يسبب الفراغ الأسود (~90-120px): مصدر مسافة واحد فقط body.x136pad */
  s+="#app{padding-top:12px!important;padding-bottom:calc(var(--bnav-h,72px) + env(safe-area-inset-bottom,0px) + 32px)!important}";
  s+="body.x136pad{padding-top:calc(var(--x141barh,58px) + env(safe-area-inset-top,0px))!important}";
  /* 2. استهداف الشريط العلوي الفعلي #x136bar لمنع تسرّب العناصر خلفه */
  s+="#x136bar{background:rgba(8,13,24,.95)!important;-webkit-backdrop-filter:blur(20px) saturate(150%)!important;backdrop-filter:blur(20px) saturate(150%)!important;border-bottom:1px solid rgba(255,255,255,.08)!important;z-index:300!important}";
  s+="html[data-theme=\"light\"] #x136bar{background:rgba(255,255,255,.94)!important}";
  /* 3. إصلاح المسافة/المحرف الشاذ حول حرف X في شعار النص (تقوية ضد قاعدة css/x.css المقفلة) */
  s+="html body .x-gem{margin:0 .12em!important;padding:0!important;border:none!important;background:none!important;box-shadow:none!important;outline:none!important;text-decoration:none!important;color:inherit!important;font:inherit!important;vertical-align:baseline!important;display:inline!important}";
  /* 4. زر حذف الحساب بلون الخطر الأحمر الهادئ */
  s+="button[onclick*=\"xDeleteAccount\"],.btn-danger-soft{color:#F87171!important;background:rgba(248,113,113,.08)!important;border:1px solid rgba(248,113,113,.30)!important}";
  /* 5. بطاقات الأطوار في الرئيسية: تخطيط عمودي مركزي (تصحيح خطأ 149.0 الأفقي الذي كان يقصّ الزر) */
  s+=".x30-cycle{display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;gap:10px!important;padding:20px 18px!important}";
  s+=".x30-cycle .x30-cico{margin:0 auto 4px!important;flex:0 0 auto!important}";
  s+=".x30-cycle h3{margin:0!important;font-size:17px!important;line-height:1.4!important}";
  s+=".x30-cycle .set-note{margin:0!important;font-size:13px!important;line-height:1.6!important;max-width:32ch!important}";
  s+=".x30-cycle .btn{margin:6px 0 0!important;width:100%!important;max-width:260px!important;justify-content:center!important}";
  /* 5.ب على الشاشات العريضة يُسمح بالصف الأفقي المريح */
  s+="@media (min-width:640px){.x30-cycle{flex-direction:row!important;text-align:start!important;gap:16px!important}.x30-cycle .set-note{max-width:none!important}.x30-cycle .btn{width:auto!important;margin:0 0 0 auto!important}}";
  /* 6. حارس أيقونة الدروس: منع قصّ مسارات SVG داخل دائرة الأيقونة */
  s+=".x30-cico svg,.x30-cycle svg,.x48-hicon svg{overflow:visible!important;display:block!important}";
  /* 7. صفحة «ملفي»: صفوف عمودية بطريقة تيليجرام (أزرار بعرض كامل ومحاذاة البداية) */
  s+=".pv-actions{display:flex!important;flex-direction:column!important;gap:8px!important}";
  s+=".pv-actions .btn{width:100%!important;justify-content:flex-start!important;text-align:start!important;margin:0!important}";
  /* 8. توحيد لون أيقونات الإعدادات على تدرّج الهوية (بدل التدرجات القديمة الوردية) */
  s+=".x48-hicon{background:linear-gradient(135deg,#2AABEE,#6366F1)!important;color:#fff!important}";
  /* 9. توحيد الفراغ أعلى صفحات الإعدادات (كان ~90px بسبب padding 20px + padding الشريط) */
  s+=".x48-page{padding-top:10px!important}";
  /* 10. نافذة سياسة الخصوصية: زر التأكيد بلون الهوية */
  s+=".xmodal .btn-primary,.xmodal-card .btn-primary{background:linear-gradient(135deg,#2AABEE 0%,#4F46E5 100%)!important;color:#fff!important;border:none!important}";
  /* 11. بطاقة الإشعارات: صف واحد هادئ في الصفحة الرئيسية للإعدادات فقط */
  s+=".x69-pushcard{background:rgba(42,171,238,.08)!important;border:1px solid rgba(42,171,238,.28)!important}";
  var el=document.getElementById('x154-style');
  if(!el){el=document.createElement('style');el.id='x154-style';(document.head||document.documentElement).appendChild(el)}
  el.textContent=s;
}catch(e0){}
try{
  APP_META.ver='150.0';APP_META.date='2026-12-21';APP_META.lastUpdate='2026-12-21';
  try{
    APP_META.notes='الإصدار 149.2 «اللمسة الأخيرة»: تصحيح خطأ 149.0 — بطاقات الأطوار في الرئيسية صارت عمودية مركزية (الصف الأفقي كان يقصّ الزر في الهاتف)، حارس overflow لأيقونة الدروس، توحيد أيقونات الإعدادات على تدرّج الهوية، صفوف عمودية لصفحة «ملفي»، توحيد الفراغ أعلى الصفحات، وتعديل محرفَي 📥 و🎬.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'149.2',date:'2026-12-21',notes:'اللمسة الأخيرة: بطاقات الأطوار عمودية (تصحيح خطأ 149.0)، حارس الأيقونة، توحيد أيقونات الإعدادات، صفوف «ملفي» بالعرض الكامل، وتوحيد الفراغ أعلى الصفحات.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x154t={ver:'150.0',honesty:true};
})();
