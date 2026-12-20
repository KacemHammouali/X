/* ===== X1-SRC: js/77-ver74.js ===== */
/* ===================== طبقة 74.0 - منصة X — أفضل إصدار على الإطلاق: الحركة تعود + نزع «برابط الرسالة» + سهم متمركز حقيقيًا + شريط إنستغرام + مؤسسة بمستوى ميتا + أيقونات التواصل + بيانات ربط الإشعارات ===================== */
try{

/* ---------- 74.أ إصلاح الحركة (التمرير) جذريًا — قاعدة 73 القاتلة للتمرير تُلغى ---------- */
try{
  var st74a=document.createElement('style');
  st74a.id='x74-style-a';
  st74a.textContent=
   'html{overflow:visible!important;overflow-x:visible!important;overflow-y:visible!important!important}'+
   'html{overflow-x:visible!important;overflow-y:visible!important}'+
   'body{overflow-x:hidden;overflow-y:visible!important;-webkit-overflow-scrolling:touch}'+
   'html,body{height:auto!important;max-height:none!important;position:static!important}'+
   'body.x71-lock{overflow:hidden!important}'+
   '#x71lp .x71-body,#x72sec-bd{overflow-y:auto!important;-webkit-overflow-scrolling:touch}';
  var hdA=document.head||document.documentElement;
  if(hdA&&hdA.appendChild){hdA.appendChild(st74a)}
}catch(eStA){}

/* ---------- 74.ب السهم في وسط الدائرة بالضبط — إصلاح حقيقي هذه المرة (flex + span إجباري inline) ---------- */
try{
  var st74b=document.createElement('style');
  st74b.id='x74-style-b';
  st74b.textContent=
   '.x69-backbtn,#x69-back,.x71-backbtn,.x72sec-b,.x41-back{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;padding:0!important;text-align:center!important;vertical-align:middle!important}'+
   '.x69-backbtn>span,#x69-back>span,.x71-backbtn>span,.x72sec-b>span{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:100%!important;height:100%!important;line-height:1!important;font-weight:900}'+
   '#x71lp .x71-backbtn,#x71lp .x71-backbtn span,.x72sec-b,.x72sec-b span{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important}';
  var hdB=document.head||document.documentElement;
  if(hdB&&hdB.appendChild){hdB.appendChild(st74b)}
}catch(eStB){}

/* ---------- 74.ج الشريط السفلي بأسلوب إنستغرام: أيقونات فقط بلا كتابة — ثابت ونظيف ---------- */
try{
  var st74c=document.createElement('style');
  st74c.id='x74-style-c';
  st74c.textContent=
   '.bnav{display:flex!important;flex-direction:row!important;justify-content:space-around;align-items:center;height:54px!important;padding:0 6px calc(0px + env(safe-area-inset-bottom,0px))!important;background:rgba(9,14,24,.90)!important;backdrop-filter:blur(26px)!important;-webkit-backdrop-filter:blur(26px)!important;border:0!important;border-top:1px solid rgba(255,255,255,.075)!important;border-bottom:0!important;box-shadow:0 -10px 34px rgba(0,0,0,.38)!important}'+
   '.bnav-btn{flex:1 1 0!important;flex-direction:row!important;align-items:center;justify-content:center;gap:0!important;min-width:0;padding:10px 0 8px!important;border-radius:0!important;background:transparent!important;color:rgba(148,163,184,.95)!important;font-size:24px!important;line-height:1!important;transition:transform .16s ease,color .16s ease}'+
   '.bnav-btn span{display:none!important}'+
   '.bnav-btn svg{width:25px;height:25px;stroke-width:1.8;transition:stroke-width .18s ease,filter .18s ease}'+
   '.bnav-btn:active{transform:scale(.86)}'+
   '.bnav-btn.bnav-on{background:transparent!important;color:#4FC3F7!important}'+
   '.bnav-btn.bnav-on svg{stroke-width:2.55;filter:drop-shadow(0 0 10px rgba(79,195,247,.45))}'+
   '.bnav-btn .avatar{width:26px;height:26px;border:2px solid rgba(79,195,247,0);border-radius:50%}'+
   '.bnav-btn.bnav-on .avatar{border:2px solid #4FC3F7;box-shadow:0 0 10px rgba(79,195,247,.4)}'+
   'html[data-theme="light"] .bnav{background:rgba(255,255,255,.96)!important;border-top:1px solid rgba(15,23,42,.09)!important;box-shadow:0 -8px 30px rgba(15,23,42,.10)!important}'+
   'html[data-theme="light"] .bnav-btn{color:#64748B!important}'+
   'html[data-theme="light"] .bnav-btn.bnav-on{color:#0284C7!important}'+
   '@media(min-width:900px){.bnav{left:calc(50% - 270px)!important;right:calc(50% - 270px)!important;border-radius:20px 20px 0 0!important;border:1px solid rgba(255,255,255,.08)!important;border-bottom:0!important}}';
  var hdC=document.head||document.documentElement;
  if(hdC&&hdC.appendChild){hdC.appendChild(st74c)}
}catch(eStC){}

/* ---------- 74.د أيقونات التواصل + تذييل المؤسسة الاحترافي (أسفل الصفحة الرئيسية) ---------- */
try{
  var X74_SOC={
    yt:'https://youtube.com/@x.hak2010',
    ig:'https://www.instagram.com/x.hak2010',
    fb:'https://www.facebook.com/X.HAK2010'
  };
  var st74d=document.createElement('style');
  st74d.id='x74-style-d';
  st74d.textContent=
   '.x74-soc{display:flex;justify-content:center;align-items:center;gap:26px;padding:22px 12px 10px}'+
   '.x74-si{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.10);color:#CBD5E1;cursor:pointer;text-decoration:none;transition:transform .18s ease,box-shadow .18s ease}'+
   '.x74-si:active{transform:scale(.88)}'+
   '.x74-si svg{width:23px;height:23px}'+
   '.x74-yt{color:#FF0033}.x74-yt:hover{box-shadow:0 0 24px rgba(255,0,51,.38);transform:translateY(-2px)}'+
   '.x74-ig{color:#E1306C}.x74-ig:hover{box-shadow:0 0 24px rgba(225,48,108,.38);transform:translateY(-2px)}'+
   '.x74-fb{color:#1877F2}.x74-fb:hover{box-shadow:0 0 24px rgba(24,119,242,.38);transform:translateY(-2px)}'+
   '.x74-corp{text-align:center;font-size:12.5px;opacity:.82;margin:4px 14px 0;letter-spacing:.2px}'+
   '.x74-corp b{color:#4FC3F7;font-weight:800}'+
   '.x74-corp2{text-align:center;font-size:11px;opacity:.55;margin:5px 14px 0;padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}'+
   'html[data-theme="light"] .x74-si{background:rgba(15,23,42,.04);border-color:rgba(15,23,42,.10)}'+
   'html[data-theme="light"] .x74-corp b{color:#0284C7}';
  var hdD=document.head||document.documentElement;
  if(hdD&&hdD.appendChild){hdD.appendChild(st74d)}
}catch(eStD){}
function x74SocHtml(){
  var yt='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z"/></svg>';
  var ig='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.8" cy="6.2" r="1.15" fill="currentColor" stroke="none"/></svg>';
  var fb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.9c0-.75.5-.92.85-.92H17V3.2h-2.65C11.6 3.2 11 5.35 11 6.7v1.8H8.9v2.9H11V21h3v-9.6h2.3l.35-2.9H14z"/></svg>';
  return ''+
   '<div class="x74-soc">'+
   '<a class="x74-si x74-yt" href="'+X74_SOC.yt+'" target="_blank" rel="noopener" aria-label="قناة اليوتيوب">'+yt+'</a>'+
   '<a class="x74-si x74-ig" href="'+X74_SOC.ig+'" target="_blank" rel="noopener" aria-label="صفحة الإنستغرام">'+ig+'</a>'+
   '<a class="x74-si x74-fb" href="'+X74_SOC.fb+'" target="_blank" rel="noopener" aria-label="صفحة الفيسبوك">'+fb+'</a>'+
   '</div>'+
   '<div class="x74-corp">منصة X التعليمية — من <b>مؤسسة X.HAK التقنية</b> (X.HAK Technologies)</div>'+
   '<div class="x74-corp2">تديرها مؤسسة X.HAK التقنية · جميع الحقوق محفوظة © 2026</div>';
}

/* ---------- 74.هـ بيانات ربط الإشعارات — نسخ مباشر للمنصة (SendPulse) ---------- */
var X74_CP=[
  'https://kacemhammouali.github.io/X/',
  'https://kacemhammouali.github.io/X/sp-push-worker-fb.js',
  '<script src="https://web.webpushs.com/js/push/272eeb2577f3407a2bef12f4ec1c7769_1.js" async></'+'script>'
];
function x74Copy(txt,ok){
  var done=false;
  try{
    if(navigator&&navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt);done=true}
  }catch(e1){}
  if(!done){
    try{
      var t=document.createElement('textarea');
      t.value=txt;t.setAttribute('readonly','');
      t.style.position='fixed';t.style.left='-9999px';
      if(document.body&&document.body.appendChild){document.body.appendChild(t)}
      if(t.select){try{t.select()}catch(eS1){}}
      if(document.execCommand&&document.execCommand('copy')){done=true}
      try{if(t.parentNode){t.parentNode.removeChild(t)}}catch(eS2){}
    }catch(e2){}
  }
  try{toast(done?('✅ نُسخ — الصقه مباشرة: '+(''+ok)):'⚠️ انسخ يدويًا',done?'success':'error')}catch(e3){}
}
function x74CopyData(i){
  var v=(X74_CP&&X74_CP[i])?X74_CP[i]:'';
  x74Copy(v,'تم');
}
function x74PushDataHtml(){
  return '<h4>🔔 بيانات ربط الإشعارات</h4>'+
   '<p class="set-note">إن طلبت منك منصة الإشعارات (SendPulse) أي بيانات لتفعيل الإشعار، انسخها من هنا والصقها هناك مباشرة — ملفات المنصة مهيأة مسبقًا.</p>'+
   '<div class="x71-chrow"><span class="x71-dot ok"></span><b>عنوان الموقع</b><span style="flex:1"></span><button class="btn btn-sm" onclick="try{x74CopyData(0)}catch(e){}">📋 نسخ</button></div>'+
   '<div class="x71-chrow"><span class="x71-dot ok"></span><b>رابط عامل الإشعارات</b><span style="flex:1"></span><button class="btn btn-sm" onclick="try{x74CopyData(1)}catch(e){}">📋 نسخ</button></div>'+
   '<div class="x71-chrow"><span class="x71-dot ok"></span><b>سكربت الاشتراك (مدمج أصلًا)</b><span style="flex:1"></span><button class="btn btn-sm" onclick="try{x74CopyData(2)}catch(e){}">📋 نسخ</button></div>';
}

/* ---------- 74.و «عن المؤسسة» بأسلوب ميتا — نص مؤسسة حقيقية ---------- */
try{
  var st74e=document.createElement('style');
  st74e.id='x74-style-e';
  st74e.textContent=
   '.x74-about{text-align:right}'+
   '.x74-ablogo{display:flex;justify-content:center;margin:2px 0 8px}'+
   '.x74-ablogo .logo-mark{width:64px;height:64px;border-radius:18px;background:linear-gradient(45deg,#833AB4,#E1306C 45%,#F77737)!important;box-shadow:0 14px 34px rgba(225,48,108,.35);padding:6px}'+
   '.x74-facts{display:flex;justify-content:space-between;gap:8px;margin:14px 0;padding:13px 10px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}'+
   '.x74-facts>div{flex:1;text-align:center}'+
   '.x74-facts b{display:block;font-size:10.5px;opacity:.55;letter-spacing:.4px;margin-bottom:3px}'+
   '.x74-facts span{display:block;font-size:12.5px;font-weight:800;color:#4FC3F7}'+
   'html[data-theme="light"] .x74-facts{background:rgba(15,23,42,.04);border-color:rgba(15,23,42,.08)}'+
   'html[data-theme="light"] .x74-facts span{color:#0284C7}'+
   '.x74-h4c{text-align:center;margin:12px 0 2px;letter-spacing:.4px;font-size:17px}'+
   '.x74-tag{text-align:center;font-size:12px;opacity:.65;margin:0 0 14px;letter-spacing:.2px}';
  var hdE=document.head||document.documentElement;
  if(hdE&&hdE.appendChild){hdE.appendChild(st74e)}
}catch(eStE){}
function x74AboutHtml(){
  var lv='',lu='';
  try{lv=''+APP_META.ver}catch(eV1){lv='74.0'}
  try{lu=''+APP_META.lastUpdate}catch(eV2){lu='2026-11-05'}
  var lg='';
  try{lg=''+LOGO}catch(eV3){lg='X'}
  return '<div class="x74-about">'+
   '<div class="x74-ablogo"><div class="logo-mark">'+lg+'</div></div>'+
   '<h3 class="x74-h4c">X.HAK Technologies</h3>'+
   '<p class="x74-tag">مؤسسة جزائرية مستقلة للتقنية والتعليم الرقمي</p>'+
   '<p>تُطوّر مؤسسة <b>X.HAK التقنية</b> حلولًا برمجية وتطبيقات تعليمية رقمية، وتقود مشروع «منصة X التعليمية» — منصة جزائرية مجانية بالكامل لتلاميذ الطورين المتوسط والثانوي: دروس وملخصات وقوانين وتمارين واختبارات تفاعلية ومكتبات PDF وفيديو، تعمل بلا إنترنت بإشعارات فورية.</p>'+
   '<div class="x74-facts">'+
   '<div><b>التأسيس</b><span>2026 · الجزائر</span></div>'+
   '<div><b>المؤسِّس والرئيس</b><span dir="ltr">HAMMOUALI Kacem</span></div>'+
   '<div><b>الخدمة</b><span>منصة X التعليمية</span></div>'+
   '</div>'+
   '<p class="set-note">الإصدار '+lv+' · آخر تحديث '+lu+' · جميع الحقوق محفوظة © 2026 X.HAK</p>'+
   '</div>';
}
try{
  var __x74SD=xShowDoc;
  xShowDoc=function(w){
    var opened=false;
    try{
      if(w==='about'){try{xModal('🏛️ عن مؤسسة X.HAK',x74AboutHtml());opened=true}catch(eM1){}}
    }catch(eA1){}
    if(!opened){try{__x74SD(w)}catch(eA2){}}
  };
}catch(eSdWrap){}

/* ---------- 74.ز لمسات إنستغرام العالمية: البطاقات والألوان والتحدي ---------- */
try{
  var st74f=document.createElement('style');
  st74f.id='x74-style-f';
  st74f.textContent=
   '.logo-mark{background:linear-gradient(45deg,#833AB4,#E1306C 45%,#F77737)!important;box-shadow:0 10px 26px rgba(225,48,108,.35)!important;border-radius:15px}'+
   '.x48-hicon,.logo-big .logo-mark{background:linear-gradient(45deg,#833AB4,#E1306C 45%,#F77737)!important}'+
   '.set-card,.x17-card,.glass-strong{border-radius:20px!important}'+
   '.set-card{border:1px solid rgba(255,255,255,.075)!important;box-shadow:0 12px 34px rgba(2,8,20,.30)!important}'+
   'html[data-theme="light"] .set-card{border-color:rgba(15,23,42,.08)!important;box-shadow:0 10px 26px rgba(15,23,42,.08)!important}'+
   '.bac-card{background:linear-gradient(135deg,rgba(131,58,180,.18),rgba(225,48,108,.10) 55%,rgba(247,119,55,.16))!important;border:1px solid rgba(225,48,108,.28)!important;border-radius:20px!important;box-shadow:0 14px 34px rgba(131,58,180,.22)!important}'+
   '.bac-card .bac-head{font-size:16.5px!important;letter-spacing:.3px}'+
   '.inp,.fld input,.fld select{border-radius:13px!important;transition:border-color .18s ease,box-shadow .18s ease}'+
   '.inp:focus,.fld input:focus,.fld select:focus{border-color:rgba(225,48,108,.55)!important;box-shadow:0 0 0 3px rgba(225,48,108,.16)!important;outline:none!important}'+
   'img,svg{max-width:100%}'+
   '@media(max-width:360px){.x48-page{padding:14px 12px!important}.set-card{padding:13px 12px!important}.x74-soc{gap:20px}}'+
   '@media(min-width:900px){#app{max-width:1080px;margin:0 auto}.lesson-content,.lesson-header{max-width:920px;margin-left:auto;margin-right:auto}}';
  var hdF=document.head||document.documentElement;
  if(hdF&&hdF.appendChild){hdF.appendChild(st74f)}
}catch(eStF){}

/* ---------- 74.ي غلاف render الموحد: نزع «برابط الرسالة» + زر نسخ رابط البريد + حقن التذييل + حارس الحركة ---------- */
function x74MailLink(){
  var url='https://mail.google.com/';
  x74Copy(url,'رابط بريدك — افتح رسالة منصة X وانسخ الرمز الكبير');
}
try{
  var __x74R=render;
  render=function(){
    try{__x74R()}catch(eR1){}
    try{
      /* 1) حارس الحركة: لا قفل تمرير عالق بلا سبب */
      try{
        var bd=document.body;
        if(bd&&bd.classList&&bd.classList.contains('x71-lock')){
          var lp=null,sp=null;
          try{lp=gid('x71lp')}catch(eG1){}
          try{sp=gid('x72sec')}catch(eG2){}
          if(!lp&&!sp){try{bd.classList.remove('x71-lock')}catch(eG3){}try{bd.style.overflow=''}catch(eG4){}}
        }
      }catch(eW1){}
      /* 2) نزع سطر «🔗 ادخل برابط الرسالة» نهائيًا */
      try{
        var lr=gid('x61-linkrow');
        if(lr){try{lr.remove()}catch(eRm1){try{if(lr.parentNode){lr.parentNode.removeChild(lr)}}catch(eRm2){}}}
        var lt=gid('x61-link');
        if(lt){try{lt.remove()}catch(eRm3){}}
        var hd=gid('x58otphint');
        if(hd){hd.innerHTML='📌 الرمز هو <b>الرقم الكبير</b> في <b>آخر رسالة</b> فقط — كل رسالة جديدة تُلغي رموز الرسائل الأقدم.'}
      }catch(eW2){}
      /* 3) زر نسخ رابط البريد تحت حقل الرمز (موثوق: حقن DOM بعد كل render) */
      try{
        var oc=gid('a-code');
        if(oc&&!gid('x74mailbtn')){
          var card=(oc.parentNode&&oc.parentNode.parentNode)?oc.parentNode.parentNode:null;
          if(card){
            var mb=document.createElement('div');
            mb.id='x74mailrow';mb.className='btn-row';mb.style.marginTop='10px';
            var mbtn=document.createElement('button');
            mbtn.type='button';mbtn.id='x74mailbtn';mbtn.className='btn btn-sm';
            mbtn.innerHTML='🔗 نسخ رابط البريد';
            try{mbtn.onclick=function(){try{x74MailLink()}catch(eM1){}}}catch(eM2){}
            mb.appendChild(mbtn);
            try{card.appendChild(mb)}catch(eMb1){}
          }
        }
      }catch(eW3){}
      /* 4) السهم في وسط الدائرة: إغلاق span إجباري لزر 69 العائم */
      try{
        var b69=gid('x69-back');
        if(b69){
          var ok69=false;
          try{ok69=(b69.firstChild&&b69.firstChild.nodeName==='SPAN')}catch(eB0){}
          if(!ok69){b69.innerHTML='<span style="display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%;line-height:1;font-size:22px;font-weight:900">\u2192</span>'}
        }
      }catch(eW4){}
      /* 5) تذييل المؤسسة + أيقونات التواصل في الرئيسية */
      try{
        var rp='';
        try{rp=''+ROUTE.page}catch(eP1){rp=''}
        var app=document.getElementById('app');
        if(app&&rp==='home'&&!gid('x74socfoot')){
          var sf=document.createElement('div');
          sf.id='x74socfoot';
          sf.innerHTML=x74SocHtml();
          var node=sf;
          if(node){
            var bnavEl=null;
            try{
              var kids=(app.childNodes)?app.childNodes:[];
              for(var i=0;i<kids.length;i++){
                var cn='';
                try{cn=''+(kids[i].className||'')}catch(eK1){}
                if(cn.indexOf('bnav')>=0){bnavEl=kids[i];break}
              }
            }catch(eK2){}
            if(bnavEl){try{app.insertBefore(node,bnavEl)}catch(eI1){try{app.appendChild(node)}catch(eI2){}}}
            else{try{app.appendChild(node)}catch(eI3){}}
          }
        }
        if(app&&rp==='settings'&&!gid('x74pushdata')){
          var pd=document.createElement('div');
          pd.id='x74pushdata';
          pd.className='set-card glass';
          pd.innerHTML=x74PushDataHtml();
          var pnode=pd;
          if(pnode){
            var pbnav=null;
            try{
              var pk=(app.childNodes)?app.childNodes:[];
              for(var j=0;j<pk.length;j++){
                var pcn='';
                try{pcn=''+(pk[j].className||'')}catch(eK3){}
                if(pcn.indexOf('bnav')>=0){pbnav=pk[j];break}
              }
            }catch(eK4){}
            if(pbnav){try{app.insertBefore(pnode,pbnav)}catch(eI4){try{app.appendChild(pnode)}catch(eI5){}}}
            else{try{app.appendChild(pnode)}catch(eI6){}}
          }
        }
      }catch(eW5){}
    }catch(eR2){}
  };
}catch(eRwrap){}

/* ---------- 74.ك بيانات الإصدار ---------- */
APP_META.ver='74.0';
APP_META.notes='الإصدار 74 — أفضل إصدار على الإطلاق: الحركة (التمرير) تعود للعمل في التطبيق والموقع (أُصلح السبب الجذري في قاعدة CSS كانت توقف التمرير)، نُزع سطر «ادخل برابط الرسالة» نهائيًا من شاشة الرمز، السهم في وسط دائرته بالضبط ب إصلاح حقيقي، الشريط السفلي بأسلوب إنستغرام أيقونات فقط بلا كتابة، تذييل المؤسسة الاحترافي بأيقونات يوتيوب وإنستغرام وفيسبوك تفتح صفحاتك، صفحة «عن المؤسسة» بمستوى الشركات العالمية، بطاقة بيانات ربط الإشعارات بنسخ مباشر إلى SendPulse، بطاقة تحدي البكالوريا بتصميم متدرج جديد، ولمسات إنستغرام على كل الواجهات.';
try{APP_META.lastUpdate='2026-11-05';APP_META.date='2026-11-05'}catch(eV1){}
try{if(APP_META.changelog&&APP_META.changelog.unshift){APP_META.changelog.unshift({ver:'74.0',date:'2026-11-05',notes:'إصلاح التمرير الجذري + نزع «برابط الرسالة» + سهم متمركز + شريط إنستغرام + أيقونات التواصل + مؤسسة بمستوى ميتا + بيانات ربط الإشعارات + تصميم عالمي'})}}catch(eV2){}

}catch(eW74){}

