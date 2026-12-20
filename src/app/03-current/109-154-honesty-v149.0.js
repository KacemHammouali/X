/* ===== X1-SRC: js/154-honesty-v149.0.js ===== */
/* ============ الطبقة 154 — الإصدار 149.0 «الاستقرار الوظيفي والتصميم العالمي» ============ */
/* تنفيذ خطة 149.0: إلغاء الازدواج في مساحة أعلى الصفحة (الفراغ الأسود)، استهداف #x136bar بالزجاج،
   إصلاح .x-gem، زر حذف الحساب الأحمر، صفوف أفقية بطريقة تيليجرام، وإتمام تعطيل مزوّدات الدفع الخارجية.
   لا مساس بـ css/x.css المحمي ولا بملف المفاتيح js/00-keys.js (قاعدته الذهبية: التحديثات لا تمسه) —
   تعطيل SendPulse تم من الشيفرة نفسها (X44_PUSH_SRC='' وحذف إعادة الحقن من المفاتيح). */
(function(){
try{
  var s='';
  /* 1. إلغاء ازدواج padding-top الذي يسبب الفراغ الأسود (~90-120px): مصدر مسافة واحد فقط body.x136pad */
  s+="#app{padding-top:12px!important;padding-bottom:calc(var(--bnav-h,72px) + env(safe-area-inset-bottom,0px) + 32px)!important}";
  s+="body.x136pad{padding-top:calc(var(--x141barh,58px) + env(safe-area-inset-top,0px))!important}";
  /* 2. استهداف الشريط العلوي الفعلي #x136bar لمنع تسرّب العناصر خلفه */
  s+="#x136bar{background:rgba(8,13,24,.92)!important;-webkit-backdrop-filter:blur(20px) saturate(150%)!important;backdrop-filter:blur(20px) saturate(150%)!important;border-bottom:1px solid rgba(255,255,255,.08)!important;z-index:300!important}";
  s+="html[data-theme=\"light\"] #x136bar{background:rgba(255,255,255,.94)!important}";
  /* 3. إصلاح المسافة/المحرف الشاذ حول حرف X في شعار النص (بدل قاعدة css/x.css المقفلة) */
  s+="html body .x-gem{margin:0 .12em!important;padding:0!important;border:none!important;background:none!important;display:inline!important}";
  /* 4. زر حذف الحساب بلون الخطر الأحمر الهادئ */
  s+="button[onclick*=\"xDeleteAccount\"],.btn-danger-soft{color:#F87171!important;background:rgba(248,113,113,.08)!important;border:1px solid rgba(248,113,113,.30)!important}";
  /* 5. صفوف أفقية أنيقة بطريقة تيليجرام: بطاقات الطور في الرئيسية */
  s+=".x30-cycle{display:flex!important;flex-direction:row!important;align-items:center!important;gap:14px!important}";
  s+=".x30-cycle .x30-cico{flex:0 0 auto!important;margin:0!important}";
  s+=".x30-cycle h3{margin:0!important;font-size:16.5px!important}";
  s+=".x30-cycle .set-note{margin:2px 0 0!important;font-size:12.5px!important}";
  s+=".x30-cycle .btn{margin-inline-start:auto!important;flex:0 0 auto!important}";
  /* 6. نافذة سياسة الخصوصية: زر التأكيد بلون الهوية */
  s+=".xmodal .btn-primary,.xmodal-card .btn-primary{background:linear-gradient(135deg,#2AABEE 0%,#4F46E5 100%)!important;color:#fff!important;border:none!important}";
  /* 7. بطاقة الإشعارات: صف واحد هادئ في الصفحة الرئيسية للإعدادات فقط */
  s+=".x69-pushcard{background:rgba(42,171,238,.08)!important;border:1px solid rgba(42,171,238,.28)!important}";
  var el=document.getElementById('x154-style');
  if(!el){el=document.createElement('style');el.id='x154-style';(document.head||document.documentElement).appendChild(el)}
  el.textContent=s;
}catch(e0){}
try{
  APP_META.ver='149.1';APP_META.date='2026-12-20';APP_META.lastUpdate='2026-12-20';
  try{
    APP_META.notes='الإصدار 149.0 «الاستقرار الوظيفي»: إلغاء كل رسالة نجاح كاذبة — تغيير البريد يتصل بالخادم (Supabase Auth) ولا يقول «تم» إلا بعد نجاحه، حذف الحساب صار «طلب حذف» حقيقيًا يُسجَّل للإدارة بتأكيد مزدوج، إزالة SendPulse وكل مزوّدات الدفع الخارجية وعدم عرض «مفعّلة» إلا بحقيقة، حذف كل قنوات formsubmit الستة وإرسال الرسائل عبر قنوات المنصة المباشرة، ملف videos.json حقيقي مع تمييز 404 عن انقطاع الشبكة، فحص https في مشغل الفيديو مع youtube-nocookie، رسائل واضحة ومؤشر تحميل على زرّي «تحديث المكتبة»، إصلاح الفراغ الأسود أعلى الصفحات، أيقونة الدروس المكسورة، محرف X الشاذ، قصّ تسميات الثيمات، وكسر السطر في سياسة الخصوصية.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'149.1',date:'2026-12-20',notes:'الاستقرار الوظيفي: لا كذب وظيفي — بريد وحذف حساب يتصلان بالخادم + إزالة SendPulse وformsubmit + videos.json حقيقي + فحص https + رسائل تحديث صادقة + إصلاح الفراغ الأسود والأيقونة المكسورة ومحرف X وقصّ الثيمات وسياسة الخصوصية.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x154t={ver:'149.1',honesty:true};
})();
