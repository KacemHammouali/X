/* ===== X1-SRC: js/152-design-v147.0.js ===== */
/* ============ الطبقة 152 — الإصدار 147.0 «التصميم العالمي»: معايير تيليغرام × إنستغرام ============ */
/* تنفيذ تقرير الترقية التصميمية الشامل (X Design Upgrade Worldclass) — القواعد الثلاث عشرة كما هي
   حرفيًا من التقرير المعتمد + قاعدة شارة الإصدار. يُحقن بعد تحميل css/x.css فيفوز بالترتيب الطبيعي
   مع !important، دون المساس بالملف المحمي. البنود: هوية موحدة زرقاء، زجاج ضبابي حقيقي، زر أساسي
   صريح يقود الشاشة، خلفية بلا حواف مستطيلة، تباعد أحرف عربي سليم، ارتفاعات موحدة وحلقة تركيز،
   شريط المتصفح بطاقة عائمة مدمجة، احترام تقليل الحركة، وتوافق الهاتف. */
(function(){
try{
  var s='';
  s+=":root{--x-bg:#080D18;--x-surface:rgba(23,33,43,.78);--x-input:rgba(14,22,33,.88);--x-border:rgba(255,255,255,.10);--x-border-focus:#2AABEE;--x-text:#F2F6FB;--x-muted:#8B9BB4;--x-accent:#2AABEE;--x-accent-2:#4F46E5;--x-accent-grad:linear-gradient(135deg,#2AABEE 0%,#4F46E5 100%);--x-accent-soft:rgba(42,171,238,.22);--x-font:'Tajawal',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}";
  s+="html,body,h1,h2,h3,h4,p,span,button,input,select,textarea,a,label{font-family:var(--x-font)!important;letter-spacing:0!important}";
  s+="html{background-color:var(--x-bg)}";
  s+="body{background:radial-gradient(ellipse 65% 45% at 50% -10%,rgba(42,171,238,.16),transparent 70%),radial-gradient(ellipse 50% 40% at 85% 95%,rgba(79,70,229,.10),transparent 70%),var(--x-bg)!important;color:var(--x-text);min-height:100dvh;-webkit-font-smoothing:antialiased}";
  s+=".x54-authhero{background:transparent!important;box-shadow:none!important}";
  s+=".x54-authlogo{width:76px!important;height:76px!important;border-radius:22px!important;background:linear-gradient(145deg,rgba(42,171,238,.18),rgba(79,70,229,.12))!important;border:1px solid rgba(42,171,238,.30)!important;box-shadow:0 12px 32px rgba(42,171,238,.22)!important}";
  s+=".x54-authlogo::before{display:none!important;content:none!important}";
  s+=".x30-logo{width:52px!important;height:52px!important;border-radius:14px!important;display:block}";
  s+=".auth-card.glass-strong{background:var(--x-surface)!important;backdrop-filter:blur(22px) saturate(150%)!important;-webkit-backdrop-filter:blur(22px) saturate(150%)!important;border:1px solid var(--x-border)!important;border-radius:22px!important;padding:26px 24px!important;box-shadow:0 20px 50px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)!important}";
  s+="#a-email{height:50px!important;background:var(--x-input)!important;color:var(--x-text)!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:14px!important;padding:0 16px!important;font-size:15px!important;transition:border-color .18s ease,box-shadow .18s ease!important}";
  s+="#a-email:focus{outline:none!important;border-color:var(--x-border-focus)!important;box-shadow:0 0 0 3px var(--x-accent-soft)!important}";
  s+="#app .btn.btn-primary.btn-block,#app button.btn-primary,.auth-card .btn-primary{height:50px!important;background:var(--x-accent-grad)!important;color:#FFFFFF!important;border:none!important;border-radius:14px!important;font-size:15.5px!important;font-weight:800!important;box-shadow:0 8px 24px rgba(42,171,238,.34)!important;animation:none!important;cursor:pointer;transition:transform .14s ease,filter .18s ease,box-shadow .18s ease!important}";
  s+="#app .btn.btn-primary.btn-block:hover,.auth-card .btn-primary:hover{filter:brightness(1.06);box-shadow:0 10px 28px rgba(42,171,238,.42)!important}";
  s+="#app .btn.btn-primary.btn-block:active,.auth-card .btn-primary:active{transform:scale(.98)!important}";
  s+="#x110-brw{left:50%!important;right:auto!important;bottom:16px!important;transform:translateX(-50%)!important;width:min(92vw,560px)!important;height:auto!important;background:rgba(17,26,40,.88)!important;backdrop-filter:blur(18px) saturate(140%)!important;-webkit-backdrop-filter:blur(18px) saturate(140%)!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:16px!important;padding:12px 16px!important;box-shadow:0 14px 36px rgba(0,0,0,.45)!important;z-index:600!important}";
  s+="#x110-try{background:rgba(255,255,255,.08)!important;color:var(--x-text)!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:10px!important;padding:6px 14px!important;font-weight:700!important;cursor:pointer;transition:background-color .16s ease!important}";
  s+="#x110-try:hover{background:rgba(255,255,255,.14)!important}";
  s+="@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}";
  s+="@media (max-width:480px){.auth-card.glass-strong{padding:22px 18px!important;border-radius:20px!important}#x110-brw{bottom:calc(env(safe-area-inset-bottom,0px) + 10px)!important;width:calc(100vw - 24px)!important}}";
  s+=".x147-ver{font-size:12px;color:var(--x-muted);text-align:center;margin-top:12px;opacity:.85;letter-spacing:0}";
  var el=document.getElementById('x152-style');
  if(!el){el=document.createElement('style');el.id='x152-style';(document.head||document.documentElement).appendChild(el)}
  el.textContent=s;
}catch(e0){}
try{
  APP_META.ver='147.0';APP_META.date='2026-12-20';APP_META.lastUpdate='2026-12-20';
  try{
    APP_META.notes='الإصدار 147.0 «التصميم العالمي»: ترقية بصرية شاملة بمعايير تيليغرام × إنستغرام — هوية موحدة زرقاء للشعار والأزرار، زجاج ضبابي حقيقي على البطاقات، زر «متابعة» هو الأبرز في الشاشة، خلفية بلا حواف مستطيلة، تباعد أحرف عربي سليم، حقول وأزرار بارتفاع موحد بحلقة تركيز زرقاء، شريط المتصفح بطاقة عائمة مدمجة، زر إغلاق حقيقي يعمل بلوحة المفاتيح، شارة إصدار صغيرة في شاشة الدخول، واحترام تقليل الحركة.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'147.0',date:'2026-12-20',notes:'التصميم العالمي: هوية زرقاء موحدة + زجاج ضبابي + زر أساسي صريح + خلفية بلا حواف + تباعد عربي سليم + ارتفاعات موحدة وحلقة تركيز + شريط المتصفح بطاقة مدمجة + زر إغلاق وصولي + شارة إصدار + تقليل الحركة.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x152t={ver:'147.0',designUpgrade:true};
})();

