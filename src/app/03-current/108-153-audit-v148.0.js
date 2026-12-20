/* ===== X1-SRC: js/153-audit-v148.0.js ===== */
/* ============ الطبقة 153 — الإصدار 148.0 «الفحص الشامل»: تنفيذ تقرير تدقيق المالك حرفيًا ============ */
/* بنود التقرير (رابعاً: كود CSS جاهز) كما هي + إخفاء أزرار الرجوع العائمة المتبقية (x95back وغيرها)
   + توحيد الهوية على الأزرق #2AABEE والنيلي #6366F1 بإعادة تعريف متغيرات التدرج التي ما زالت تحمل
   الوردي #E1306C + بطاقة الترحيب المدمجة + شبكة تقدّمي 2×2 + شريط فلاتر أفقي + كسور أرقام LTR.
   لا مساس بـ css/x.css المحمي، ولا بمجلد الأصول، ولا بأي بنية معمارية مؤجلة بقرار المالك. */
(function(){
try{
  var s='';
  /* 1. منع قص العناوين أسفل الشريط العلوي وتوحيد المسافة العلوية */
  s+="#app{padding-top:calc(var(--nav-h,58px) + env(safe-area-inset-top,0px) + 12px)!important;padding-bottom:calc(var(--bnav-h,68px) + env(safe-area-inset-bottom,0px) + 20px)!important}";
  /* 2. منع تسرّب العناصر خلف الشريط العلوي الثابت */
  s+=".navbar{background:rgba(8,13,24,.92)!important;-webkit-backdrop-filter:blur(18px) saturate(150%)!important;backdrop-filter:blur(18px) saturate(150%)!important;border-bottom:1px solid rgba(255,255,255,.08)!important;z-index:200!important}";
  /* 3. شريط الفصول في مكتبة الفيديو: سطر أفقي واحد قابل للتمرير */
  s+=".vid-filters,.term-filters{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:8px!important;padding-bottom:4px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}";
  s+=".vid-filters::-webkit-scrollbar,.term-filters::-webkit-scrollbar{display:none!important}";
  s+=".vid-filters>*,.term-filters>*{flex:0 0 auto!important;white-space:nowrap!important}";
  s+=".x35-crumb-sep{color:rgba(255,255,255,.45);font-weight:700}";
  /* 4. شبكة 2×2 مدمجة لصفحة تقدّمي */
  s+=".stats-grid,.dash-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}";
  /* 5. ضبط الأرقام الكسرية لمنع انقلاب 0/23 إلى 23/0 */
  s+=".stat-fraction,.ltr-num{direction:ltr!important;unicode-bidi:isolate!important;display:inline-block}";
  /* 6. تصغير وإبعاد زر الصعود العائم كي لا يغطي عناوين الدروس */
  s+="#x75top{width:38px!important;height:38px!important;bottom:calc(var(--bnav-h,68px) + env(safe-area-inset-bottom,0px) + 12px)!important;inset-inline-end:10px!important;right:auto!important;left:auto!important;opacity:.85!important}";
  /* 7. زوايا الشعار الداخلية + زجاج Safari */
  s+=".x30-logo{border-radius:14px!important}";
  s+=".auth-card{background-color:rgba(23,33,43,.78)!important;-webkit-backdrop-filter:blur(22px) saturate(1.5)!important;backdrop-filter:blur(22px) saturate(1.5)!important}";
  /* 8. نزع نهائي لكل أزرار الرجوع العائمة القديمة المتبقية — الشريط العلوي طريق الرجوع الوحيد */
  s+="html body #x95back,html body #x71-backbtn,html body .x71-backbtn,html body .x72sec-b,html body #x51-back,html body .x51-back{display:none!important;visibility:hidden!important;pointer-events:none!important}";
  /* 9. توحيد الهوية على الأزرق + النيلي: إعادة تعريف متغيرات التدرج التي ما زالت تحمل الوردي */
  s+=":root{--x141grad:linear-gradient(135deg,#2AABEE 0%,#6366F1 100%)!important;--x138grad:linear-gradient(135deg,#2AABEE 0%,#6366F1 100%)!important}";
  s+="#x119-pill{background:linear-gradient(90deg,#2AABEE,#6366F1)!important;box-shadow:0 0 14px rgba(42,171,238,.4)!important}";
  s+=".bnav .bnav-btn .x97line{background:linear-gradient(90deg,#2AABEE,#6366F1)!important;box-shadow:0 0 6px 1px rgba(42,171,238,.5)!important}";
  s+="html[data-theme=\"light\"] .btn-primary{background:linear-gradient(135deg,#168EBF 0%,#4F46E5 100%)!important}";
  s+=".pv98 .btn:not(.pv98-out):not(.pv98-del):not(.btn-danger-ghost){border-color:rgba(99,102,241,.28)!important;background:linear-gradient(125deg,rgba(42,171,238,.13),rgba(99,102,241,.09))!important}";
  /* 10. بطاقة الترحيب المدمجة للمستخدم العائد */
  s+=".x30-home .x20-hero{padding:18px 16px!important;gap:10px!important}";
  s+=".x30-home .x20-hero .x30-logo{width:46px!important;height:46px!important}";
  s+=".x30-home .x20-hero h2{font-size:20px!important;margin:6px 0 4px!important}";
  s+=".x30-home .x20-hero p{font-size:13.5px!important;line-height:1.7!important;margin:0 0 10px!important}";
  var el=document.getElementById('x153-style');
  if(!el){el=document.createElement('style');el.id='x153-style';(document.head||document.documentElement).appendChild(el)}
  el.textContent=s;
}catch(e0){}
try{
  APP_META.ver='148.0';APP_META.date='2026-12-20';APP_META.lastUpdate='2026-12-20';
  try{
    APP_META.notes='الإصدار 148.0 «الفحص الشامل»: تنفيذ تقرير التدقيق الكامل — حذف زر الرجوع الأزرق المكرر في مكتبة الفيديو وكل الأزرار العائمة القديمة، منع قص عنوان تقدّمي تحت الشريط العلوي، تصحيح انقلاب الكسور (23/0 صارت 0/23)، حذف الإيموجي المكرر بجانب الأيقونات، توحيد الهوية على الأزرق والنيلي وإلغاء الوردي/الفوشيا، فلاتر مكتبة الفيديو في سطر أفقي واحد، شبكة تقدّمي 2×2، زر الصعود أصغر ولا يغطي الدروس، بطاقة ترحيب مدمجة، وتنظيف المستودع من الملفات الميتة ونقل APK إلى Releases.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'148.0',date:'2026-12-20',notes:'الفحص الشامل من الألف إلى الياء: إخفاء الأزرار العائمة المكررة + إصلاح قص العناوين + كسور أرقام LTR + حذف الإيموجي المكرر + هوية أزرق/نيلي موحدة + فلاتر أفقية + شبكة تقدّمي 2×2 + ضبط زر الصعود + بطاقة ترحيب مدمجة + تنظيف المستودع.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x153t={ver:'148.0',audit:true};
})();

