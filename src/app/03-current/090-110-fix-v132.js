/* ===== X1-SRC: js/110-fix-v132.js ===== */
/* منصة X التعليمية — js/110-fix-v132.js
   الإصدار 137.1 — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   طبقة الإصلاح الموحّدة: دمج طبقات الإصلاح المتراكمة 108 إلى 109s (21 ملفًا) في ملف واحد
   بنفس الترتيب الأصلي وبنفس السلوك حرفيًا — صفر تغيير في المنطق، ملف واحد بدل 21 طلب
   تُحمَّل بـdefer مع بقية الطبقات — © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة.
   ================================================================ */
/* 135.0 — حارس رقم الإصدار: أي كتابة قديمة للإصدار لا تنزل بالرقم أبدًا */
try { window.x1vn = window.x1vn || function (s) { var p = String(s || '0').split('.'); var n = 0, i; for (i = 0; i < p.length && i < 4; i++) { n = n * 1000 + (parseInt(p[i], 10) || 0); } return n; }; window.X1FLOOR = window.X1FLOOR || '137.1'; } catch (eV0) {}

/* ===== 1/21 — المصدر: js/108-ver103.js (كما هو حرفيًا) ===== */
try{
(function(){
/* ============ الطبقة 103 — الإصدار 103.0: الدروس تظهر دائمًا (ضمانة رؤية ثلاثية) + تأثير حذف واضح احترافي + نص معاينة القص في الأعلى ============ */

/* ---- 103.أ CSS ---- */
try{
  var st103=document.createElement('style');
  st103.id='x103-style';
  st103.textContent=
   /* نص معاينة القص مثبت أعلى الشاشة */
   '#x102crop{justify-content:flex-start!important;align-items:center!important;padding-top:calc(env(safe-area-inset-top,0px) + 26px)!important}'+
   '#x102crop .x102cr-t{margin-top:0!important}'+
   /* ضمانة رؤية الدروس: لا يبقى أي محتوى عالقًا بحالة بداية حركة (opacity:0) داخل صفحات الدرس */
   '#x71lpb,#x72sec-bd{opacity:1!important;visibility:visible!important;display:block!important}'+
   '#x71lpb *,#x72sec-bd *{animation:none!important}'+
   '#x71lpb .fade-in,#x72sec-bd .fade-in,.x72-toc.fade-in,.lesson-view.fade-in{opacity:1!important;transform:none!important}'+
   /* تأثير الحذف: ستارة كاملة أنيقة بحلقة الهوية */
   '#x103veil{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483600;background:rgba(4,9,17,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .22s ease;direction:rtl;font-family:inherit}'+
   '#x103veil.x103-on{opacity:1}'+
   '#x103veil .x103v-ring{width:62px;height:62px;border-radius:50%;border:4px solid rgba(53,189,242,.22);border-top-color:#35BDF2;animation:x103spin .8s linear infinite}'+
   '@keyframes x103spin{to{transform:rotate(360deg)}}'+
   '#x103veil .x103v-t{color:#fff;margin-top:16px;font-size:15px;font-weight:800;letter-spacing:.2px}'+
   '#x103veil .x103v-s{color:rgba(255,255,255,.62);margin-top:6px;font-size:12px}'+
   '@media(prefers-reduced-motion:reduce){#x103veil .x103v-ring{animation:none}}';
  var hd103=document.head||document.documentElement||(document.body&&document.body.parentNode);
  if(hd103&&hd103.appendChild){hd103.appendChild(st103)}
  else if(document.body){document.body.appendChild(st103)}
}catch(eC103){}

/* ---- 103.ب إصلاح حالة التخزين: يمنع انهيار رسم الدرس إن كانت البيانات المحلية تالفة ---- */
function x103StateFix(){
  try{
    if(typeof STATE!=='undefined'&&STATE){
      if(!STATE.done||typeof STATE.done!=='object'||STATE.done instanceof Array){STATE.done={}}
      if(!STATE.saved||typeof STATE.saved.push!=='function'){STATE.saved=[]}
      if(!STATE.quiz||typeof STATE.quiz!=='object'||STATE.quiz instanceof Array){STATE.quiz={}}
    }
  }catch(eS103){}
  try{
    if(typeof X72L!=='undefined'&&X72L){if(!X72L.secs||typeof X72L.secs.push!=='function'){X72L.secs=[]}if(!X72L.titles||typeof X72L.titles.push!=='function'){X72L.titles=[]}}
  }catch(eS2x){}
  try{
    if(typeof X71!=='undefined'&&X71){if(!X71.sid)X71.sid=null;if(!X71.cid)X71.cid=null}
  }catch(eS3x){}
}

/* ---- 103.ج حلّ الدرس: يجد الفصل الصحيح مهما كانت المادة الممرَّرة (يمنع عنوان درس آخر) ---- */
function x103Resolve(sid,cid){
  var s=(''+(sid==null?'':sid)).replace(/^\s+|\s+$/g,'');
  var c=(''+(cid==null?'':cid)).replace(/^\s+|\s+$/g,'');
  var ch=null;
  try{ch=(typeof findChapter==='function')?findChapter(s,c):null}catch(eR1){ch=null}
  if(ch){return {sid:s,cid:c,ch:ch}}
  try{
    var lists=[['math',CH_MATH],['phys',CH_PHYS]];
    for(var i=0;i<lists.length;i++){
      var arr=lists[i][1];
      if(arr&&arr.length){
        for(var j=0;j<arr.length;j++){
          if(arr[j]&&arr[j].id===c){return {sid:lists[i][0],cid:c,ch:arr[j]}}
        }
      }
    }
  }catch(eR2){}
  return {sid:s,cid:c,ch:null};
}

/* ---- 103.د ضمانة المحتوى: جسم الدرس لا يبقى فارغًا أبدًا — محرك أصلي ثم خام ثم بطاقة سقوط ---- */
function x103FallbackCard(ch){
  try{
    if(!ch){
      return '<div class="x17-card" style="text-align:center;padding:34px 18px">'+
        '<div style="font-size:42px;margin-bottom:10px">🧭</div>'+
        '<b style="font-size:16px">تعذر فتح هذا الدرس</b>'+
        '<p class="x17-mute" style="margin-top:8px;line-height:1.9">اضغط السهم أعلى الشاشة للعودة ثم أعد فتح الدرس من قائمة المادة.</p>'+
        '<button class="btn btn-primary" style="margin-top:14px" onclick="try{x69Back()}catch(e){navigate(\'home\')}">رجوع</button></div>';
    }
    var h='<div class="lesson-view"><div class="lesson-header glass-strong">'+
      '<h1>'+(ch.icon||'📘')+' '+(ch.title||'الدرس')+'</h1>'+
      (ch.obj?'<div class="objectives"><strong>🎯 أهداف المحور:</strong> '+ch.obj+'</div>':'')+
      (ch.desc?'<p style="margin-top:10px;line-height:1.9">'+ch.desc+'</p>':'')+
      '</div><div class="lesson-content glass">';
    if(ch.take&&ch.take.length){
      h+='<div class="summary-box"><span class="dt">🧠 أهم النقاط من '+(ch.title||'')+'</span><ul>';
      for(var i=0;i<ch.take.length;i++){h+='<li>'+ch.take[i]+'</li>'}
      h+='</ul></div>';
    }
    h+='<p class="x17-mute" style="line-height:1.9">عرض مبسّط لمحتوى الدرس — أعد فتح الدرس لتحميل المحتوى الكامل.</p></div></div>';
    return h;
  }catch(eF103){return '<div class="lesson-view"><div class="lesson-content glass">تعذر عرض المحتوى — أعد فتح الدرس.</div></div>'}
}
function x103BuildBody(sid,cid){
  var h='';
  try{h=(typeof x72LessonHtml==='function')?(x72LessonHtml(sid,cid)||''):''}catch(eB1){h=''}
  var t=(''+h).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  if(t.length<40){
    try{h=(typeof renderLesson==='function')?(renderLesson(sid,cid)||''):''}catch(eB2){h=''}
    t=(''+h).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  }
  if(t.length<40){
    var r=x103Resolve(sid,cid);
    h=x103FallbackCard(r.ch);
  }
  return h;
}
function x103BodyBare(bb){
  try{
    var txt=(''+(bb.innerText||bb.textContent||'')).replace(/\s+/g,'');
    return txt.length<10;
  }catch(eB3){return false}
}
function x103EnsureBody(sid,cid){
  try{
    var bb=document.getElementById('x71lpb');
    if(!bb){return}
    var hasCard=false;
    try{var tx=(''+(bb.innerText||bb.textContent||''));hasCard=(tx.indexOf('قادم قريبًا')>=0)||(tx.indexOf('فارغ حاليًا')>=0)||(tx.indexOf('تعذر فتح هذا الدرس')>=0)}catch(eT1){}
    if(hasCard||x103BodyBare(bb)){
      bb.innerHTML=x103BuildBody(sid,cid)+'<div class="x71-footpad"></div>';
      try{bb.scrollTop=0}catch(eS4x){}
    }
    /* إصلاح رؤية فوري: لا يبقى الجسم شفافًا مهما كان سبب تعثر الحركة */
    try{bb.style.opacity='1';bb.style.visibility='visible'}catch(eV1){}
  }catch(eE103){}
}

/* ---- 103.هـ غلاف x71Show: عنوان صحيح دائمًا + محتوى مضمون + محاولة مؤجلة ---- */
var __x103S71=(typeof x71Show==='function')?x71Show:null;
if(__x103S71){
  x71Show=function(sid,cid){
    x103StateFix();
    var r=x103Resolve(sid,cid);
    try{__x103S71(r.sid,r.cid)}catch(eS71){}
    try{
      var lp=document.getElementById('x71lp');
      if(lp){
        /* تصحيح العنوان: إن أظهر الترويسة درسًا آخر يُعاد بناؤها من الفصل الصحيح */
        var hb=document.getElementById('x71lph');
        if(hb&&r.ch){
          var ht='';try{ht=(''+(hb.innerText||hb.textContent||''))}catch(eH1){}
          if(ht.indexOf(r.ch.title)<0){
            try{hb.innerHTML=x71HeadHtml(r.sid,r.cid)}catch(eH2){}
          }
        }
        x103EnsureBody(r.sid,r.cid);
        setTimeout(function(){
          try{
            var lp2=document.getElementById('x71lp');
            if(!lp2){return}
            var bb2=document.getElementById('x71lpb');
            if(!bb2){return}
            if(x103BodyBare(bb2)){
              try{bb2.innerHTML=x103BuildBody(r.sid,r.cid)+'<div class="x71-footpad"></div>'}catch(eD1){}
            }
            try{bb2.style.opacity='1';bb2.style.visibility='visible'}catch(eD2){}
          }catch(eD3){}
        },600);
      }
    }catch(eO103){}
  };
}

/* ---- 103.و غلاف x72OpenSec: لا أجزاء من درس سابق (ذاكرة X72L القديمة تُصلح فورًا) ---- */
var __x103OSec=(typeof x72OpenSec==='function')?x72OpenSec:null;
if(__x103OSec){
  x72OpenSec=function(i){
    x103StateFix();
    try{
      var cur=(typeof X71!=='undefined'&&X71)?X71:null;
      if(cur&&cur.sid&&cur.cid&&(typeof X72L==='undefined'||!X72L||X72L.sid!==cur.sid||X72L.cid!==cur.cid||!X72L.secs||!X72L.secs.length)){
        if(typeof x72LessonHtml==='function'){try{x72LessonHtml(cur.sid,cur.cid)}catch(eW1x){}}
      }
    }catch(eW2x){}
    try{__x103OSec(i)}catch(eW3x){}
    try{
      var bd=document.getElementById('x72sec-bd');
      if(bd&&x103BodyBare(bd)){
        bd.innerHTML='<div class="x17-card" style="text-align:center;padding:30px 18px">'+
          '<div style="font-size:42px;margin-bottom:10px">📭</div>'+
          '<b style="font-size:16px">هذا الجزء فارغ حاليًا</b>'+
          '<p class="x17-mute" style="margin-top:8px;line-height:1.9">المحتوى لم يُنشر بعد لهذا الجزء — اضغط «عودة إلى فهرس الدرس» لتتابع قراءة بقية الأجزاء.</p></div>';
      }
    }catch(eW5x){}
  };
}

/* ---- 103.ز تأثير الحذف الواضح: ستارة كاملة بحلقة دوّارة ونص — تُرى فعلًا قبل التنفيذ ---- */
function x103Vanish(label,done){
  var off=false;
  try{off=document.documentElement.classList.contains('x99-off')}catch(eVx1){}
  var rm=false;
  try{rm=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(eVx2){}
  if(!document||!document.body||typeof document.createElement!=='function'){try{done()}catch(eVx3){}return}
  var v=null;
  try{
    v=document.createElement('div');
    v.id='x103veil';
    v.innerHTML='<div class="x103v-ring"></div><div class="x103v-t">'+(label||'جارٍ التنفيذ…')+'</div><div class="x103v-s">لحظة واحدة</div>';
    document.body.appendChild(v);
  }catch(eVx4){try{done()}catch(eVx5){}return}
  if(off||rm){
    /* بلا حركات: تظهر الستارة فورًا وتختفي بعد التنفيذ */
    try{v.style.opacity='1'}catch(eVx6){}
    setTimeout(function(){
      try{done()}catch(eVx7){}
      setTimeout(function(){try{if(v&&v.parentNode){v.parentNode.removeChild(v)}}catch(eVx8){}},60);
    },420);
    return;
  }
  setTimeout(function(){try{v.classList.add('x103-on')}catch(eVx9){}},16);
  setTimeout(function(){
    try{done()}catch(eVx10){}
    setTimeout(function(){
      try{v.classList.remove('x103-on')}catch(eVx11){}
      setTimeout(function(){try{if(v&&v.parentNode){v.parentNode.removeChild(v)}}catch(eVx12){}},280);
    },200);
  },360);
}

/* غلاف x54Confirm الخارجي: كل عناوين الحذف (حذف الحساب/حذف الملف/…) تُظهر الستارة قبل التنفيذ */
var __x103Conf=(typeof x54Confirm==='function')?x54Confirm:null;
if(__x103Conf){
  x54Confirm=function(t,m,cb){
    try{
      var tt=''+(t||'');
      if(tt.indexOf('حذف')>=0&&tt.indexOf('الخروج')<0&&typeof cb==='function'){
        return __x103Conf(t,m,function(){x103Vanish('جارٍ الحذف…',cb)});
      }
    }catch(eCx103){}
    return __x103Conf(t,m,cb);
  };
}
/* غلاف مسح الذاكرة المؤقتة: نفس الستارة */
var __x103Clr=(typeof x48Clear==='function')?x48Clear:null;
if(__x103Clr){
  x48Clear=function(){x103Vanish('جارٍ المسح…',__x103Clr)};
}

/* ---- 103.ط بيانات الإصدار 103 ---- */
APP_META.ver='103.0';
APP_META.date='2026-11-14';
APP_META.lastUpdate='2026-11-14';
APP_META.notes='الإصدار 103.0 — إصدار «كل شيء يعمل»: صفحات الدروس مضمونة الرؤية ثلاثيًا (لا يبقى المحتوى شفافًا عالقًا بحالة حركة لم تبدأ على بعض الأجهزة، مع تصحيح فوري لأي عنوان درس قديم يظهر خطأً، وبطاقة محتوى مبسطة من بيانات الدرس نفسه إن تعذر الرسم الكامل — فلا صفحة بيضاء أبدًا)، وتأثير حذف واضح وراقٍ: ستارة كاملة بحلقة دوّارة بألوان الهوية ونص «جارٍ الحذف…» تظهر فعلًا عند حذف الحساب وحذف الملفات ومسح الذاكرة المؤقتة قبل التنفيذ، ونص تعليمات معاينة قصّ صورة الملف الشخصي مثبت أعلى الشاشة مباشرة ليُقرأ أولًا. مع كل مزايا 102: الصوت الفوري المستقر، ثبات التبويبات، الخطوة الأولى بعد الخروج، ومعاينة القص بالسحب والتكبير.';
try{
  APP_META.changelog.unshift({ver:'103.0',date:'2026-11-14',notes:'ضمانة رؤية الدروس: لا صفحات فارغة أبدًا (إصلاح المحتوى الشفاف العالق + تصحيح العنوان القديم + بطاقة مبسطة عند التعذر) + تأثير حذف واضح احترافي (ستارة بحلقة دوّارة) عند حذف الحساب والملفات ومسح الذاكرة المؤقتة + نص معاينة قصّ الصورة مثبت أعلى الشاشة.'});
}catch(eM103){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 103.0 — كل شيء يعمل',
    body:'الدروس مضمونة الظهور دائمًا مع إصلاح ذاتي فوري، تأثير حذف واضح وراقٍ عند كل عملية حذف، ونص إرشادات معاينة القص في أعلى الشاشة — مع كل مزايا 102:',
    date:APP_META.date}];
};
window.x103t={ver:APP_META.ver,vanish:x103Vanish,ensure:x103EnsureBody,resolve:x103Resolve,stateFix:x103StateFix};

})();
}catch(eW103){}

/* ===== 2/21 — المصدر: js/108b-ver105.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 108b — الإصدار 105.0: الاستقرار الجذري + اللمسة العالمية ============ */
/* (أ) حارس ظهور الدروس: مسح دوري يرفع عن الشفافية أي عنصر درس عالق مهما كان سببها.
   (ب) فحص قاعدة البيانات الذكي: ثلاث محاولات تلقائية ورسالة صادقة تشرح استيقاظ السحابة من السبات (HTTP 504)
       وتظهر خطوة الأصلاح الواضحة (Restore من لوحة Supabase) بدل رسالة غامضة.
   (ج) الضغط المطوّل على التبويب السفلي يُظهر اسم التبويب فقاعة أنيقة فوقه — مثل واتساب وتيليجرام —
       دون إلغاء الضغطة العادية: ضغطة قصيرة = انتقال، ضغط مطوّل = اسم التبويب. */
(function(){
'use strict';

/* ---------- 105.أ حارس ظهور الدروس ---------- */
function x105Unstick(root){
  try{
    var list=root.querySelectorAll('.fade-in,.lesson-view,.x72-toc,#x71lpb,#x72sec-bd,#x72sec-bd *,#x71lpb *');
    for(var i=0;i<list.length&&i<600;i++){
      var el=list[i];var cs=null;
      try{cs=getComputedStyle(el)}catch(e1){cs=null}
      if(!cs)continue;
      var fix=false;
      if(cs.opacity==='0'){fix=true}
      if(cs.visibility==='hidden'){fix=true}
      if(cs.display==='none'&&(el.id==='x71lpb'||el.id==='x72sec-bd')){fix=true}
      if(fix){
        try{el.style.opacity='1'}catch(eA){}
        try{el.style.visibility='visible'}catch(eB){}
        try{el.style.animation='none'}catch(eC){}
        try{el.style.transform='none'}catch(eD){}
      }
    }
  }catch(e2){}
}
function x105Burst(){
  var n=0;
  var iv=setInterval(function(){
    n++;
    try{x105Unstick(document.getElementById('app')||document.body)}catch(e3){}
    if(n>15){clearInterval(iv)}
  },400);
}
try{
  var __x105Nav=navigate;
  window.navigate=function(){
    try{x105Burst()}catch(eN1){}
    setTimeout(function(){try{x105Unstick(document.getElementById('app')||document.body)}catch(eN2){}},80);
    setTimeout(function(){try{x105Unstick(document.getElementById('app')||document.body)}catch(eN3){}},450);
    return __x105Nav.apply(this,arguments);
  };
}catch(eNav){}
setTimeout(x105Burst,50);
setTimeout(x105Burst,1300);
setTimeout(x105Burst,3200);

/* ---------- 105.ب فحص قاعدة البيانات الذكي (3 محاولات + رسالة صادقة) ---------- */
try{
  var __x105PR=x72ProbeRest;
  window.x72ProbeRest=function(){
    var tries=0,k=null;
    try{k=(typeof x66Keys==='function')?x66Keys():null}catch(eK){k=null}
    if(!k||!k.url||!k.anon){
      try{x72PaintRest('bad','لا مفتاح اتصال محفوظًا على هذا الجهاز — جهّز اتصال قاعدة البيانات من الإعدادات')}catch(e1){}
      return;
    }
    function once(){
      tries++;
      try{x72PaintRest('wait',tries>1?('إعادة محاولة تلقائية ('+tries+' من 3)…'):'يجري الآن اتصال حقيقي بجدول الإعلانات…')}catch(e2){}
      try{
        fetch(k.url+'/rest/v1/announcements?select=id&limit=1',{headers:{'apikey':k.anon,'Authorization':'Bearer '+k.anon}})
        .then(function(r){
          try{
            if(r&&r.ok){
              x72PaintRest('ok','متصل ويعمل — جدول الإعلانات يقرأ بنجاح (بعد '+tries+(tries===1?' محاولة':' محاولات')+')');
              try{X72.restState='ok'}catch(eX){}
            }else{
              var stt=(r&&r.status)?r.status:0;
              if(stt===504||stt===503||stt===502){
                if(tries<3){setTimeout(once,900)}
                else{
                  x72PaintRest('wait','السحابة تستيقظ من السبات (HTTP '+stt+') — المشاريع المجانية في Supabase تتوقف عند الخمول: افتح لوحة Supabase في المتصفح واضغط Restore على المشروع، وبعد دقيقة إعادة الفحص هنا');
                  try{X72.restState='off'}catch(eX2){}
                }
              }else{
                x72PaintRest('bad','فشل الاتصال الحقيقي (HTTP '+stt+') — نفّذ سكربت SQL المرفق في هذه البطاقة من لوحة Supabase ثم اضغط إعادة الفحص');
                try{X72.restState='bad'}catch(eX3){}
              }
            }
          }catch(eP4){}
        })
        .catch(function(){
          try{
            if(tries<3){setTimeout(once,900)}
            else{x72PaintRest('wait','تعذر الوصول لقاعدة البيانات — تحقق من اتصال الإنترنت ثم أعد الفحص');try{X72.restState='off'}catch(eX4){}}
          }catch(eP5){}
        });
      }catch(eK2){try{x72PaintRest('wait','تعذر بدء الفحص — أعد المحاولة')}catch(eK3){}}
    }
    once();
  };
}catch(eDB){}

/* ---------- 105.ج الضغط المطوّل على تبويب الشريط السفلي = فقاعة الاسم (مثل واتساب) ---------- */
try{
  var css=''+
    '#x105-tip{position:fixed;z-index:2147483600;background:rgba(13,22,37,.97);color:#F5F7FC;'+
      'font-family:Tajawal,-apple-system,sans-serif;font-size:13.5px;font-weight:700;padding:8px 16px;'+
      'border-radius:14px;border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(2,8,18,.5);'+
      'opacity:0;transform:translate(-50%,8px) scale(.85);transition:opacity .18s ease,transform .18s ease;'+
      'pointer-events:none;white-space:nowrap;text-align:center}'+
    '#x105-tip.x105-on{opacity:1;transform:translate(-50%,0) scale(1)}'+
    '@media (prefers-reduced-motion: reduce){#x105-tip{transition:none}}';
  var stl=document.createElement('style');stl.id='x105-style';
    try{if(!stl.styleSheet){stl.textContent=css}}catch(eS){}
  (document.head||document.documentElement).appendChild(stl);
}catch(eC0){}

function x105Closest(el,cls){
  try{
    while(el&&el!==document){
      var c=el.className||'';
      c=(''+(c.baseVal!==undefined?c.baseVal:c));
      if((' '+c+' ').indexOf(' '+cls+' ')>=0){return el}
      el=el.parentElement;
    }
  }catch(e){return null}
  return null;
}
function x105BtnName(btn){
  var n='';
  try{
    var sp=btn.querySelector('span');
    if(sp&&sp.textContent)n=sp.textContent.replace(/^\s+|\s+$/g,'');
    if(!n)n=btn.getAttribute('aria-label')||'';
  }catch(e){}
  return n||'تبويب';
}
function x105ShowTip(btn){
  try{
    var tip=document.getElementById('x105-tip');
    if(!tip){tip=document.createElement('div');tip.id='x105-tip';document.body.appendChild(tip)}
    tip.textContent=x105BtnName(btn);
    tip.className='';
    tip.style.display='block';
    var r=btn.getBoundingClientRect();
    var x=r.left+r.width/2,y=window.innerHeight-120;
    var th=tip.offsetHeight||36;
    y=r.top-th-10;
    if(!r.width){x=window.innerWidth/2;y=window.innerHeight-120}
    if(x<80)x=80;
    if(x>(window.innerWidth-80))x=window.innerWidth-80;
    if(y<10)y=10;
    tip.style.left=x+'px';
    tip.style.top=y+'px';
    setTimeout(function(){try{tip.className='x105-on'}catch(eT1){}},10);
  }catch(eT2){}
}
function x105HideTip(){
  try{
    var tip=document.getElementById('x105-tip');
    if(tip){tip.className='';setTimeout(function(){try{tip.style.display='none'}catch(eH1){}},200)}
  }catch(eH2){}
}
(function(){
  /* 150.0: أُوقفت الكبسولات العائمة فوق الشريط السفلي وفق تقرير الفحص — التسميات الثابتة أسفل الأيقونات موجودة أصلًا */
  return;
  var btn=null,timer=null,fired=false,blocking=false;
  function x105Block(ev){
    try{ev.preventDefault();ev.stopPropagation()}catch(eB1){}
    if(ev&&ev.stopImmediatePropagation){ev.stopImmediatePropagation()}
  }
  document.addEventListener('touchstart',function(ev){
    try{
      if(!ev||!ev.touches||!ev.touches.length)return;
      var t=ev.target;
      var b=(t&&t.parentElement)?x105Closest(t,'bnav-btn'):null;
      if(!b){return}
      btn=b;fired=false;
      if(timer){clearTimeout(timer)}
      timer=setTimeout(function(){
        fired=true;
        try{x105ShowTip(btn)}catch(eL1){}
        try{if(navigator.vibrate)navigator.vibrate(12)}catch(eL2){}
      },430);
    }catch(eL3){}
  },{passive:true});
  function endPress(){try{if(timer){clearTimeout(timer);timer=null}}catch(eE1){}}
  document.addEventListener('touchend',function(ev){
    try{
      var b=btn;var wasFired=fired;
      endPress();
      try{x105HideTip()}catch(eE2){}
      if(wasFired&&b&&!blocking){
        blocking=true;
        document.addEventListener('click',x105Block,{capture:true});
        setTimeout(function(){
          try{document.removeEventListener('click',x105Block,{capture:true})}catch(eE3){}
          blocking=false;
          fired=false;
        },250);
      }
      btn=null;
    }catch(eE4){}
  },{passive:true});
  document.addEventListener('touchcancel',function(){try{endPress();x105HideTip();btn=null;fired=false}catch(eC1){}},{passive:true});
})();

/* ---------- 105.د الميتاداتا: الإصدار 105.0 ---------- */
APP_META.ver='105.0';APP_META.date='2026-11-21';APP_META.lastUpdate='2026-11-21';
APP_META.notes='الإصدار 105.0 — الاستقرار الجذري: حارس ظهور يحرّس الدروس فيمسح أي شفافية عالقة فور التنقل وكل ثوان الإقلاع فلا دروس فارغة أبدًا على أي جهاز. فحص قاعدة البيانات صار ذكيًا: ثلاث محاولات تلقائية ثم رسالة صادقة تشرح استيقاظ السحابة من السبات (HTTP 504) وخطتين واضحتين للإصلاح. ميزة عالمية جديدة كواتساب وتيليجرام: الضغط المطوّل على أي تبويب في الشريط السفلي يُظهر فقاعة أنيقة باسم التبويب مع اهتزاز خفيف، والضغطة العادية تبقى انتقالًا فوريًا كما هي.';
try{APP_META.changelog.unshift({ver:'105.0',date:'2026-11-21',notes:'حارس ظهور الدروس (مسح تلقائي ضد الشفافية العالقة في كل التنقل)، فحص قاعدة البيانات بثلاث محاولات تلقائية ورسائل صادقة تشرح استيقاظ Supabase من السبات (HTTP 504)، وميزة الضغط المطوّل على تبويبات الشريط السفلي تُظهر اسم التبويب فقاعة أنيقة مثل واتساب وتيليجرام — والضغطة العادية تبقى انتقالًا فوريًا.'});}catch(eM105){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 105.0 — الاستقرار الجذري + اللمسة العالمية',
    body:'حارس ظهور يمنع الدروس الفارغة نهائيًا، فحص سحابي ذكي بثلاث محاولات، وضغط مطوّل على التبويبات يُظهر أسماءها مثل واتساب وتيليجرام.',
    date:APP_META.date}];
};
window.x105t={ver:APP_META.ver,guard:true,longpress:true,dbretry:true};
})();

/* ===== 3/21 — المصدر: js/108c-ver106.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 108c — الإصدار 106.0: التحديث الاحترافي بنسبة مئوية حقيقية ============ */
/* (أ) شاشة تحديث كاملة: حلقة دائرية + نسبة مئوية حقيقية محسوبة من بايتات التنزيل الفعلية
       + مرحلة واضحة (تحضير ← تنزيل الملفات ← استبدال ← إعادة التشغيل) بدل توست عابر.
   (ب) إصلاح جذر لدورة «اضغط تحديث ولا يتحدث»: الخادم يعيد sw.js القديم من ذاكرته حتى نحو 10 دقائق،
       وعامل الخدمة القديم يظل يخدم نسخته المخزنة. الحل: نجلب كل ملفات الإصدار الجديد برابط
       فريد يتجاوز ذاكرة الخادم، ونكتبها بأنفسنا في ذاكرة عامل الخدمة الحالي (وفي ذاكرة
       الإصدار القادم)، ثم نفتح النسخة الجديدة — التحديث ينجح من أول ضغطة بغض النظر عن ذاكرة الخادم.
   (ج) كل شيء ES5 داخل try/catch مع سقوط آمن إلى آلية التحديث السابقة عند أي عائق. */
(function(){
'use strict';

/* ---------- 106.أ أنماط شاشة التحديث ---------- */
var X106_CSS=''+
  '#x106-ovl{position:fixed;inset:0;z-index:2147483600;background:rgba(4,8,16,.93);'+
    'display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s ease}'+
  '#x106-ovl.x106-on{opacity:1}'+
  '#x106-card{background:rgba(13,22,37,.97);border:1px solid rgba(255,255,255,.12);border-radius:24px;'+
    'box-shadow:0 24px 80px rgba(0,0,0,.6);padding:30px 34px;text-align:center;min-width:270px;max-width:86vw;'+
    'transform:translateY(14px) scale(.95);transition:transform .3s cubic-bezier(.22,.8,.26,.99)}'+
  '#x106-ovl.x106-on #x106-card{transform:translateY(0) scale(1)}'+
  '#x106-ring{display:block;margin:0 auto}'+
  '#x106-ring .x106-bg{stroke:rgba(255,255,255,.10)}'+
  '#x106-ring .x106-fg{stroke:url(#x106grad);stroke-linecap:round;transition:stroke-dashoffset .25s ease}'+
  '#x106-pct{font-family:Tajawal,-apple-system,sans-serif;font-size:30px;font-weight:900;color:#F5F7FC}'+
  '#x106-stage{margin-top:14px;font-family:Tajawal,sans-serif;font-size:14.5px;font-weight:700;color:#A2AEC0}'+
  '#x106-ver{margin-top:4px;font-family:Tajawal,sans-serif;font-size:12px;font-weight:700;color:#35BDF2}'+
  '#x106-warn{margin-top:14px;font-family:Tajawal,sans-serif;font-size:11.5px;color:#748399}'+
  '@keyframes x106Pulse{0%,100%{opacity:.55}50%{opacity:1}}'+
  '#x106-warn{animation:x106Pulse 1.6s infinite}'+
  'html[data-theme="light"] #x106-card{background:rgba(255,255,255,.98);border-color:rgba(20,40,70,.10)}'+
  'html[data-theme="light"] #x106-pct{color:#172437}'+
  '@media (prefers-reduced-motion: reduce){#x106-ovl,#x106-card{transition:none}#x106-warn{animation:none}}';

function x106Style(){
  try{
    if(document.getElementById('x106-style')){return}
    var stl=document.createElement('style');stl.id='x106-style';
    try{stl.textContent=X106_CSS}catch(eS){}
    (document.head||document.documentElement).appendChild(stl);
  }catch(e0){}
}

/* ---------- 106.ب رسم شاشة التحديث ---------- */
var X106_ELS=null;
function x106Open(){
  try{
    x106Style();
    if(document.getElementById('x106-ovl')){return}
    var ovl=document.createElement('div');ovl.id='x106-ovl';
    ovl.setAttribute('role','status');
    ovl.innerHTML=''+
      '<div id="x106-card">'+
        '<svg id="x106-ring" width="132" height="132" viewBox="0 0 132 132">'+
          '<defs><linearGradient id="x106grad" x1="0" y1="0" x2="1" y2="1">'+
            '<stop offset="0" stop-color="#35BDF2"/><stop offset="1" stop-color="#8B6CFF"/>'+
          '</linearGradient></defs>'+
          '<circle class="x106-bg" cx="66" cy="66" r="54" fill="none" stroke-width="11"/>'+
          '<circle class="x106-fg" id="x106-arc" cx="66" cy="66" r="54" fill="none" stroke-width="11" '+
            'stroke-dasharray="339.292" stroke-dashoffset="339.292" transform="rotate(-90 66 66)"/>'+
          '<text id="x106-pct" x="66" y="66" text-anchor="middle" dominant-baseline="central">0%</text>'+
        '</svg>'+
        '<div id="x106-stage">تحضير التحديث…</div>'+
        '<div id="x106-ver">منصة X — إصدار جديد</div>'+
        '<div id="x106-warn">⏳ جارٍ تنزيل الإصدار الجديد — لا تغلق التطبيق</div>'+
      '</div>';
    document.body.appendChild(ovl);
    X106_ELS={ovl:ovl,arc:document.getElementById('x106-arc'),pct:ovl.querySelector('#x106-pct'),
      stage:ovl.querySelector('#x106-stage')};
    setTimeout(function(){try{ovl.className='x106-on'}catch(eO){}},15);
  }catch(e1){}
}
function x106Paint(p,stage){
  try{
    if(!X106_ELS){return}
    var q=Math.max(0,Math.min(100,Math.round(p)));
    if(X106_ELS.pct){try{X106_ELS.pct.textContent=q+'%'}catch(eP0){}}
    try{if(X106_ELS.arc){X106_ELS.arc.setAttribute('stroke-dashoffset',(339.292*(1-q/100)).toFixed(1))}}catch(eP1){}
    try{if(X106_ELS.stage&&stage){X106_ELS.stage.textContent=stage}}catch(eP2){}
  }catch(eP3){}
}
function x106Stage(txt){try{if(X106_ELS&&X106_ELS.stage){X106_ELS.stage.textContent=txt}}catch(eS1){}}
function x106Close(){
  try{
    if(!X106_ELS){return}
    var node=X106_ELS.ovl;
    try{node.className=''}catch(eC1){}
    X106_ELS=null;
    setTimeout(function(){try{if(node&&node.parentElement){node.parentElement.removeChild(node)}}catch(eC2){}},320);
  }catch(eC3){}
}

/* ---------- 106.ج جلب طازج يتجاوز ذاكرة الخادم + قراءة بايتات حقيقية ---------- */
var X106_TS=Date.now();
function x106Fresh(url){
  var sep=(url.indexOf('?')>=0)?'&':'?';
  try{return fetch(url+sep+'x106='+X106_TS,{cache:'no-store',credentials:'same-origin'})}catch(e0){return fetch(url)}
}
function x106Read(resp,onbytes){
  try{
    var cl=0,totalGot=0;
    try{cl=parseInt(resp.headers.get('Content-Length')||'0',10)||0}catch(eH){cl=0}
    if(!resp.body||!resp.body.getReader){
      return resp.arrayBuffer().then(function(b){try{onbytes(b.byteLength,cl)}catch(eC){}return new Blob([b])});
    }
    var rd=resp.body.getReader(),chunks=[];
    function pump(){
      return rd.read().then(function(res){
        if(res.done){return chunks}
        chunks.push(res.value);totalGot+=res.value.byteLength;
        try{onbytes(totalGot,cl,chunks.length,chunks)}catch(eB){}
        return pump();
      });
    }
    return pump().then(function(cks){return new Blob(cks)});
  }catch(eR){
    try{return resp.arrayBuffer().then(function(b){return new Blob([b])})}catch(eR2){return Promise.resolve(new Blob())}
  }
}

/* ---------- 106.د مسار التحديث الكامل ---------- */
var __x106Old=null;
window.x106Update=function(){
  X106_TS=Date.now();
  x106Open();
  x106Paint(3,'تحضير التحديث…');
  var cacheNames=[];
  /* 139: متغيرات التقدم والحراسة في نطاق المحدّث كله — كانت محصورة في معالج sw.js،
     فكان مسار النجاح يرمي «failN is not defined» ويسقط بصمت إلى المحدّث القديم الذي لا مهلة له = شاشة عالقة للأبد */
  var X106_FT=(window.x106T&&window.x106T.file)||25000;
  var X106_WT=(window.x106T&&window.x106T.watch)||180000;
  var totalN=0,doneN=0,failN=0,gotBytes=0,estTotal=2600000;
  var X106_DONE=false;
  var x106Watch=null;
  /* 1) ذواكر عناصر الخدمة الحالية + ذاكرة الإصدار الجديد (متزامنة قبل التنزيل) */
  try{
    var keysPromise=(typeof caches!=='undefined'&&typeof caches.keys==='function')?caches.keys():Promise.resolve([]);
    keysPromise.then(function(ks){
      for(var i=0;i<(ks||[]).length;i++){if(/^x-v/.test(''+ks[i])&&cacheNames.indexOf(ks[i])<0){cacheNames.push(ks[i])}}
      return x106Fresh('./sw.js');
    }).catch(function(){return x106Fresh('./sw.js')}).then(function(r){
      if(!r||!r.ok){throw new Error('sw')}
      return r.text();
    }).then(function(txt){
      var m=/var VERSION='([^']+)'/.exec(txt||'');var nv=m?m[1]:null;
      if(nv&&cacheNames.indexOf(nv)<0){cacheNames.push(nv)}
      var core=['./','./index.html','./css/site.css','./versions.json','./icon-512.png','./manifest.json','./pdfs.json','./videos.json'];
      var re=/'(\.\/[^']+)'/g,mm;
      while((mm=re.exec(txt||''))){if(core.indexOf(mm[1])<0){core.push(mm[1])}}
      var list=core.slice(1);
      /* 139: إصلاح جذري لعلّة «عالق عند نسبة» و«تعذر تنزيل 1 ملفًا»:
         (1) استبعاد __mode (مدخل داخلي لعامل الخدمة غير موجود على الخادم — يفشل 404 فيُحصى فشلًا فيكل تحديث)
             وsite.css الذي لا يشير إليه index.html إطلاقًا (117 كيلوبايت هدر في كل تحديث).
         (2) دمج المتكررات بنفس المسار مع ?v= — x-app.js كان يُنزَّل مرتين (3.6 ميغا): مرة واحدة وتُكتب المفتاحان. */
      var raw139=list;list=[];
      var seen139={},byBase139={};
      for(var li=0;li<raw139.length;li++){
        var u139=raw139[li];
        if(u139.indexOf('__mode')>=0){continue}
        if(u139==='./css/site.css'){continue}
        var base139=u139.split('?')[0];
        if(seen139[base139]){byBase139[base139].push(u139);continue}
        seen139[base139]=1;byBase139[base139]=[u139];list.push(u139);
      }
      if(cacheNames.length===0){cacheNames.push('x-v106.0-manual')}
      var realPut=function(urls,blob){
        try{
          var jobs=[];
          for(var vi=0;vi<urls.length;vi++){
            (function(u2){
              try{
                var abs=new URL(u2,location.href).href;
                for(var j=0;j<cacheNames.length;j++){
                  (function(cname){
                    try{jobs.push(caches.open(cname).then(function(c){return c.put(abs,new Response(blob))}))}catch(eP7){jobs.push(Promise.resolve())}
                  })(cacheNames[j]);
                }
              }catch(eP8){}
            })(urls[vi]);
          }
          return Promise.all(jobs);
        }catch(eP6){return Promise.resolve()}
      };
      x106Stage('جلب الإصدار الجديد…');
      /* 139: المهلات والمتغيرات صارت في نطاق x106Update (أعلاه) — هنا فقط الحساب والحراسة */
      totalN=list.length+1;
      x106Watch=setTimeout(function(){
        if(X106_DONE){return}
        X106_DONE=true;
        try{x106Paint(100,'بطء شديد في الاتصال — أغلق الشاشة وأعد المحاولة من زر التحديث')}catch(eW0){}
        setTimeout(function(){try{x106Close()}catch(eW1){}},3000);
      },X106_WT);
      x106Paint(4,'تنزيل الملفات 0 / '+totalN+'…');
      function repaint(){
        try{
          var pct=4+90*Math.min(1,gotBytes/estTotal);
          x106Paint(pct,'تنزيل الملفات '+doneN+' / '+totalN+'…');
        }catch(eR1){}
      }
      /* 130: كل ملف يُعاد تجريبه مرة عند فشل تنزيله، والفشل النهائي يُحصى — لم يعد يُكتب «تم التحديث» والملفات ناقصة
         139: كل محاولة ملفوفة بمهلة X106_FT تشمل الجلب والقراءة والكتابة معًا — لا انتظار بلا نهاية */
      function oneTry(u,urls,g0ref){
        return new Promise(function(res){
          var settled139=false;
          var to139=setTimeout(function(){if(!settled139){settled139=true;res(0)}},X106_FT);
          function done139(v){if(!settled139){settled139=true;clearTimeout(to139);res(v||0)}}
          try{
            var g0=g0ref.g;
            var up=x106Fresh(u).then(function(r){
              if(!r||!r.ok){throw new Error('http')}
              return x106Read(r,function(bytes,cl){
                var add=bytes-g0;g0=bytes;g0ref.g=g0;
                gotBytes+=add;
                repaint();
              }).then(function(b){return realPut(urls,b).then(function(){return 1})});
            }).catch(function(){return 0});
            Promise.resolve(up).then(function(ok){done139(ok)});
          }catch(eO){done139(0)}
        });
      }
      function oneFile(u){
        var urls=byBase139[u]||[u];
        var g0ref={g:0};
        return oneTry(u,urls,g0ref).then(function(ok){
          if(ok){return ok}
          return new Promise(function(res){
            setTimeout(function(){
              g0ref.g=0;
              oneTry(u,urls,g0ref).then(function(ok2){res(ok2||0)});
            },500);
          });
        }).then(function(ok){
          doneN++;
          if(!ok){failN++}
          repaint();
          return ok||0;
        });
      }
/* index.html أولًا */
      return oneFile('./index.html').then(function(){
        function batch(start){
          if(start>=list.length){return Promise.resolve()}
          var slice=list.slice(start,start+6);
          return Promise.all(slice.map(oneFile)).then(function(){return batch(start+6)});
        }
        return batch(0);
      });
    }).then(function(){
      /* 130: لا تُعاد التشغيل إن فشل تنزيل أي ملف — رسالة صادقة ويبقى التطبيق الحالي يعمل */
      if(failN>0){
        X106_DONE=true;clearTimeout(x106Watch);
        x106Paint(100,'تعذر تنزيل '+failN+' ملفًا — تحقق من اتصالك ثم أعد المحاولة');
        setTimeout(function(){try{x106Close()}catch(eCF1){}},3200);
        return;
      }
      X106_DONE=true;clearTimeout(x106Watch);
      x106Paint(100,'إعادة التشغيل بالنسخة الجديدة…');
      try{
        if(navigator&&navigator.serviceWorker&&navigator.serviceWorker.getRegistrations){
          navigator.serviceWorker.getRegistrations().then(function(rs){
            for(var i=0;i<(rs||[]).length;i++){try{if(rs[i].waiting){rs[i].waiting.postMessage('skipWaiting')}}catch(eX1){}}
          });
        }
      }catch(eX){}
      try{localStorage.removeItem('x32_upd_seen')}catch(eL1){}
      setTimeout(function(){
        try{location.replace((''+location.pathname).split('?')[0]+'?xv='+Date.now()+(location.hash||''))}
        catch(eL){try{location.reload()}catch(eL2){}}
      },900);
    }).catch(function(e106){
      /* 139: سقوط صادق — السبب يُعرض ويُسجَّل بدل صمت أعمى، والسقوط للمحدّث القديم يبقى كشبكة أمان */
      X106_DONE=true;clearTimeout(x106Watch);
      try{x106Paint(100,'تعذر إكمال التحديث — أعد المحاولة')}catch(eC){}
      try{x106Close()}catch(eCC){}
      try{if(window.__x106Toast){window.__x106Toast('تعذر إكمال التحديث: '+((e106&&e106.message)||'خطأ غير معروف'),'error')}else if(typeof toast==='function'){toast('تعذر إكمال التحديث: '+((e106&&e106.message)||'خطأ غير معروف'),'error')}}catch(eC0){}
      try{
        if(typeof __x106Old==='function'){return __x106Old()}
        if(typeof x50HardReload==='function'){return x50HardReload()}
      }catch(eF){}
      try{location.reload()}catch(eF2){}
    });
  }catch(eB){
    try{x106Close()}catch(eC2){}
    try{if(typeof __x106Old==='function'){__x106Old()}}catch(eB2){}
  }
};

/* ---------- 106.هـ استبدال زر التحديث (آخر إسناد يفوز) ---------- */
try{__x106Old=applyUpdate}catch(e0){__x106Old=null}
try{
  window.applyUpdate=function(){
    try{return x106Update()}catch(e1){
      try{if(typeof __x106Old==='function'){return __x106Old()}}catch(e2){}
      try{if(typeof x50HardReload==='function'){x50HardReload()}}catch(e3){}
    }
  };
}catch(e4){}

/* ---------- 106.و صمت التوست القديم «جارٍ جلب التحديث» (حل محله شاشة النسبة) ---------- */
try{
  if(toast&&!window.__x106Toast){window.__x106Toast=toast}
  if(window.__x106Toast){
    window.toast=function(msg,kind){
      try{if((''+msg).indexOf('جارٍ جلب التحديث')>=0){return}}catch(eT0){}
      try{return window.__x106Toast(msg,kind)}catch(eT1){}
    };
  }
}catch(e5){}

/* ---------- 106.ز الميتاداتا: الإصدار 106.0 ---------- */
APP_META.ver='106.0';APP_META.date='2026-11-21';APP_META.lastUpdate='2026-11-21';
APP_META.notes='الإصدار 106.0 — التحديث الاحترافي: زر «تحديث الآن» صار شاشة كاملة بحلقة تقدم ونسبة مئوية حقيقية أثناء تنزيل ملفات الإصدار مع مراحل واضحة (تحضير ← تنزيل الملفات ← استبدال ← إعادة التشغيل) — ونهاية نهائية لدورة «اضغط تحديث ولا يتحدث»: المنصة تجلب ملفات الإصدار الجديد بنفسها من مصدر طازج وتقبلها في ذاكرة التطبيق قبل إعادة التشغيل، فلا تأثير الآن لذاكرة الخادم ولا لعامل الخدمة القديم، والتحديث ينجح من أول ضغطة. مع فحص شامل لكل أزرار المنصة (كلها صحيحة ومتصلة) وقواعد الإملاء آلية، وإصلاح موضع فقاعة اسم التبويب لتظهر فوق الزر بوضوح مثل واتساب.';
try{APP_META.changelog.unshift({ver:'106.0',date:'2026-11-21',notes:'شاشة تحديث احترافية بنسبة مئوية حقيقية أثناء التنزيل + نهاية نهائية لدورة «لا يتحدث» (تنزيل طازج واستبدال قبل إعادة التشغيل) + فقاعة اسم التبويب تظهر فوق الزر بوضوح'});}catch(eM106){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 106.0 — التحديث الاحترافي بنسبة مئوية',
    body:'زر «تحديث الآن» يعرض حلقة تقدم ونسبة حقيقية أثناء تنزيل ملفات الإصدار ومراحل واضحة، والتحديث ينجح من أول ضغطة بغض النظر عن ذاكرة الخادم.',
    date:APP_META.date}];
};
window.x106t={ver:APP_META.ver,progress:true,cachePrime:true};
})();

/* ===== 4/21 — المصدر: js/108d-ver107.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 108d — الإصدار 107.0: إصلاح الإعدادات والثبات الاستثنائي ============ */
/* (أ) ملف إعدادات مشترك واحد للزائر والمسجل: سابقًا saveXCFG كان يكتب في مفتاح الزائر أو مفتاح
       المسجل حسب الحالة، فتبدو الإعدادات ممحومة عند تسجيل الدخول أو الخروج. الآن القراءة تجمع
       الملفين (تفضيل ملف المسجل إن وُجد) والحفظ يكتب في الملفين معًا — لا إعدادات تُفقد أبدًا.
   (ب) بقاء موضع التمرير عند تغيير أي إعداد: setX كان يعيد الرسم فيقفز التمرير لأعلى فيبدو
       الإعداد معطلًا. الغلاف هنا يحفظ scrollY ويعيده بعد إعادة الرسم (النطاق: تغييرات
       الإعدادات فقط ولا يمس التنقل العادي الذي يجب أن يعيدك لأعلى الصفحة).
   (ج) معاينة صوتية عند إفلات منزلق مستوى الصوت (كان يحفظ بصمت) عبر حقن onchange.
   (د) حرس مفاتيح مضاعف: تعبئة أي مفاتيح ناقصة من الافتراضيات + loadXCFG + applyXCFG
       مرة عند تحميل الطبقة ومرة ثالثة بعد اكتمال boot — فلا مفتاح يضيع مهما أضافت الطبقات.
   (هـ) كل شيء ES5 داخل try/catch مع سقوط آمن إلى السلوك الأصلي عند أي عائق. */
(function(){
/* ---------- 107.أ ملف إعدادات مشترك واحد (للزائر والمسجل) ---------- */
try{
  loadXCFG=function(){
    var vL=null,vU=null;
    try{vL=stGet('x15_cfg_local',null)}catch(eK0){}
    try{
      var uid=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?('x15_cfg_'+USER.session.user.id):'';
      if(uid){vU=stGet(uid,null)}
    }catch(eK1){}
    var pick=vU||vL;
    if(pick){try{for(var k in pick){if(XCFG.hasOwnProperty(k)){XCFG[k]=pick[k]}}}catch(eK3){}}
    try{saveXCFG()}catch(eK4){}
  };
  saveXCFG=function(){
    try{stSet('x15_cfg_local',XCFG)}catch(eS1){}
    /* توافقية: نسخة مرآة في ملف المسجل القديم وُجد */
    try{var uid=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?('x15_cfg_'+USER.session.user.id):'';if(uid){stSet(uid,XCFG)}}catch(eS2){}
  };
}catch(e0){}

/* ---------- 107.ب بقاء التمرير عند تغيير الإعدادات فقط ---------- */
try{
  var __x107SetX=setX;
  setX=function(k,v){
    var y=0;
    try{y=window.pageYOffset||(document.documentElement&&document.documentElement.scrollTop)||0}catch(eR0){}
    try{return __x107SetX(k,v)}catch(eS1){try{XCFG[k]=v;saveXCFG();applyXCFG();render()}catch(eS2){}}
    try{
      setTimeout(function(){
        try{window.scrollTo(0,y)}catch(eR1){try{window.scrollTo(y,0)}catch(eR2){}}
      },0);
    }catch(eR3){}
  };
}catch(e2){}

/* ---------- 107.ج معاينة صوتية عند إفلات منزلق مستوى الصوت ---------- */
try{
  var __x107BodySnd=x48BodySnd;
  x48BodySnd=function(){
    try{
      var h=(''+__x107BodySnd());
      /* المنزلق كان oninput فقط (حفظ بصمت) — أضف onchange لتشغيل نغمة معاينة عند الإفلات */
      h=h.replace(/oninput="try\{XCFG\.vol=/,'onchange="try{xSound(\'tap\')}catch(e){}" oninput="try{XCFG.vol=');
      return h;
    }catch(eB0){try{return __x107BodySnd()}catch(eB1){return ''}}
  };
}catch(e3){}

/* ---------- 107.د حرس مفاتيح الإعدادات ---------- */
var X107_DEFAULTS={theme:'dark',accent:'blue',font:'m',motion:true,fxLevel:'full',sound:true,vol:6,beep:true,
  notifNews:true,notifStudy:false,lang:'ar',
  density:'cozy',contrast:false,borders:false,hideMail:false,quiet:false,sndNtf:true,ntfUpd:true,
  bgD:'def',bgL:'def',dimD:.45,dimL:.15,imgD:'',imgL:'',posD:'center',posL:'center',inkD:'',inkL:''};
var x107GuardKeys=function(){
  try{
    var fixed=false;
    for(var k in X107_DEFAULTS){
      if(XCFG[k]===undefined){XCFG[k]=X107_DEFAULTS[k];fixed=true}
    }
    if(fixed){try{saveXCFG()}catch(eG1){}}
    try{loadXCFG()}catch(eG2){}
    try{applyXCFG()}catch(eG3){}
  }catch(eG4){}
};
try{x107GuardKeys()}catch(e4){}
try{
  var __x107Boot=boot;
  boot=function(){
    try{__x107Boot()}catch(eB0){}
    try{x107GuardKeys()}catch(eB1){}
  };
}catch(e5){}

/* ---------- 107.هـ الميتاداتا: الإصدار 107.0 ---------- */
APP_META.ver='107.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 107.0 — إعدادات تعمل 100% وتثبت استثنائي: (1) الإعدادات صارت ملفًا واحدًا مشتركًا — ما تختاره يبقى حتى لو سجّلت الدخول أو خرجت (سابقًا كان ملف الزائر وملف المسجل منفصلين فتبدو الإعدادات ممحومة). (2) أي تغيير في الإعدادات لم يعد يقفز بك إلى أعلى الصفحة — موضعك محفوظ في كل تغيير. (3) منزلق الصوت يصدر نغمة معاينة عند إفلاته. (4) حرس مفاتيح مضاعف يطابق كل الإعدادات مع الافتراضيات عند الإقلاع — لا إعداد يضيع أبدًا. (6) فحص شامل لكل أزرار المنصة (114 معالجًا: كلها متصلة) وإملاء نظيف، مع كل تحديث 106: شاشة تحديث بنسبة مئوية حقيقية تنجح من أول ضغطة.';
try{APP_META.changelog.unshift({ver:'107.0',date:'2026-11-22',notes:'إعدادات تلائم: ملف مشترك للزائر والمسجل (لا إعدادات ممحومة عند الدخول/الخروج)، بقاء موضع التمرير بعد كل تغيير، معاينة صوتية عند إفلات منزلق الصوت، وحرس مفاتيح مضاعف لثبات الإعدادات 100%'});}catch(eM107){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 107.0 — الإعدادات تعمل 100%',
    body:'إعداداتك تبقى الآن مهما دخلت أو خرجت، وأي تغيير لا يقفز بك لأعلى الصفحة، ومنزلق الصوت يعطيك معاينة عند إفلاته — مع شاشة تحديث 106 بالنسبة المئوية.',
    date:APP_META.date}];
};
window.x107t={ver:APP_META.ver,cfgSync:true,scrollKeep:true};
})();

/* ===== 5/21 — المصدر: js/108e-ver108.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 108e — الإصدار 108.0: نهاية لوحة «هناك تحديث» + ثبات الخلفية والإعدادات ============ */
/* (أ) العلة الجذرية الأولى (لوحة التحديث الأبدية): الملف الأخير 109-ver104-meta يعيد ضبط رقم
       الإصدار إلى 104.0 بعد كل الطبقات، فيظن التطبيق نفسه قديمًا بينما ملفاته جديدة — فتظهر
       لوحة «هناك تحديث» دائمًا حتى بعد التحديث. الغلاف هنا يعيد تثبيت الرقم الحقيقي بعد اكتمال
       الإقلاع — نفس العلة تُعالج أينما وُجدت.
   (ب) العلة الجذرية الثانية (خلفية تختفي بعد إعادة الفتح): عند تسجيل الدخول قد تكون سحابة
       الحسابات نائمة (HTTP 504) فيفشل جلب ملف إعدادات المسجل ولا يُعاد تحميله أبدًا فترجع
       الافتراضية. هنا: مزامنة مؤجلة تنتظر ظهور الجلسة وتعيد تحميل الإعدادات وتطبقها حتى لو
       كانت السحابة نائمة (الملف المشترك على الجهاز يكفي)، ومن يملك ملفًا أقدم لا يطغى على
       الأحدث (كل حفظ يحمل طورًا زمنيًا يقرأ منه الأحدث فحسب).
   (ج) إصلاح غلاف قفزة التمرير الذي كان ميتًا في 107 (return قبل سطر الإعادة): يعمل الآن فعليًا.
   (د) ضمانة التحديث النهائية: كل ضغطة «تحديث الآن» تسجل الإصدار الهدف؛ إن لم يصل التطبيق
       إليه بعد ثلاثة إقلاعات يُمسح عامل الخدمة وكل الذواكر ويُعاد التحميل — فالتحديث يصل حتمًا.
   (هـ) ملء الخلفية للوضعين معًا: من يختار خلفية والوضع الآخر افتراضي يجدها في الوضعين فلا «مفاجأة
       تغيير خامالة» عند تبديل الوضع.
   (و) كل شيء ES5 داخل try/catch مع سقوط آمن — لا حذف ولا كسر لأي وظيفة قائمة. */
(function(){
/* ---------- 108.أ الإعدادات ملفان بتطور زمني: ملف الأحدث يفوز دائمًا ---------- */
try{
  saveXCFG=function(){
    try{XCFG.ts=Date.now()}catch(eS0){}
    try{stSet('x15_cfg_local',XCFG)}catch(eS1){}
    try{
      var uid=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?('x15_cfg_'+USER.session.user.id):'';
      if(uid){try{stSet(uid,XCFG)}catch(eS3){}}
    }catch(eS2){}
    try{window.__x108Dirty=true}catch(eS4){}
  };
  loadXCFG=function(){
    var vL=null,vU=null,tL=0,tU=0;
    try{vL=stGet('x15_cfg_local',null)}catch(eK0){vL=null}
    try{
      var uid=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?('x15_cfg_'+USER.session.user.id):'';
      if(uid){vU=stGet(uid,null)}
    }catch(eK1){}
    try{tL=(vL&&vL.ts)?(+vL.ts||0):0}catch(eK2){tL=0}
    try{tU=(vU&&vU.ts)?(+vU.ts||0):0}catch(eK3){tU=0}
    /* ملف الجهاز المحلي مصدر موثوق من الإصدار 107 (حفظ مزدوج) — والمسجل إذا كان أحدث */
    var pick=vU;
    if(!(vU&&(tU>=tL))){pick=vL}
    if(pick){try{for(var k in pick){if(XCFG.hasOwnProperty(k)){XCFG[k]=pick[k]}}}catch(eK5){}}
    try{XCFG.ts=(tU>tL)?tU:tL}catch(eK6){}
  };
}catch(e0){}
/* حرس المفاتيح (نفس قواعد 107): تعبئة الناقص ثم التحميل ثم التطبيق */
var X108_DEFAULTS={theme:'dark',accent:'blue',font:'m',motion:true,fxLevel:'full',sound:true,vol:6,beep:true,
  notifNews:true,notifStudy:false,lang:'ar',
  density:'cozy',contrast:false,borders:false,hideMail:false,quiet:false,sndNtf:true,ntfUpd:true,
  bgD:'def',bgL:'def',dimD:.45,dimL:.15,imgD:'',imgL:'',posD:'center',posL:'center',inkD:'',inkL:''};
function x108Guard(){
  try{
    var fixed=false;
    for(var k in X108_DEFAULTS){if(X108_DEFAULTS.hasOwnProperty(k)&&XCFG[k]===undefined){XCFG[k]=X108_DEFAULTS[k];fixed=true}}
    if(fixed){try{var wD=window.__x108Dirty;saveXCFG();window.__x108Dirty=wD}catch(eG1){}}
    try{loadXCFG()}catch(eG2){}
    try{applyXCFG()}catch(eG3){}
  }catch(eG4){}
}
try{x108Guard()}catch(e1){}

/* ---------- 108.ب إصلاح غلاف قفزة التمرير (كان ميتًا: return قبل الإعادة) ---------- */
try{
  var __x108SetX=setX;
  setX=function(k,v){
    var y=0;
    try{y=window.pageYOffset||(document.documentElement&&document.documentElement.scrollTop)||0}catch(eR0){y=0}
    try{__x108SetX(k,v)}catch(eS1){
      try{XCFG[k]=v;saveXCFG();applyXCFG();render()}catch(eS2){}
    }
    /* إعادة موضع التمرير بعد رسم الصفحة — تعمل الآن في كل الحالات */
    try{
      setTimeout(function(){
        try{window.scrollTo(0,y)}catch(eR1){try{window.scrollTo(y,0)}catch(eR2){}}
      },0);
    }catch(eR3){}
  };
}catch(e2){}

/* ---------- 108.ج الخلفية للوضعين معًا عند فراغ أحدهما ---------- */
try{
  var __x108BASel=x48BgApplySel;
  x48BgApplySel=function(){
    try{__x108BASel()}catch(eB0){
      try{
        var eff=x48EffTheme();
        if(eff==='light'){XCFG.bgL=(X48.pimg?'def':(X48.pid||'def'));XCFG.imgL=X48.pimg||'';XCFG.dimL=(+X48.pdim||0)/100;XCFG.posL=X48.ppos||'center'}
        else{XCFG.bgD=(X48.pimg?'def':(X48.pid||'def'));XCFG.imgD=X48.pimg||'';XCFG.dimD=(+X48.pdim||0)/100;XCFG.posD=X48.ppos||'center'}
        saveXCFG();x48BgApply();xCloseModal();
      }catch(eB1){}
      return;
    }
    try{
      var filledD=(XCFG.bgD&&XCFG.bgD!=='def')||(XCFG.imgD&&XCFG.imgD!=='');
      var filledL=(XCFG.bgL&&XCFG.bgL!=='def')||(XCFG.imgL&&XCFG.imgL!=='');
      if(filledD&&!filledL){XCFG.bgL=XCFG.bgD;XCFG.imgL=XCFG.imgD;XCFG.dimL=XCFG.dimD;XCFG.posL=XCFG.posD;saveXCFG();try{x48BgApply()}catch(eB2){}}
      else if(filledL&&!filledD){XCFG.bgD=XCFG.bgL;XCFG.imgD=XCFG.imgL;XCFG.dimD=XCFG.dimL;XCFG.posD=XCFG.posL;saveXCFG();try{x48BgApply()}catch(eB3){}}
    }catch(eB4){}
  };
}catch(e3){}

/* ---------- 108.د ضمانة التحديث: سجل الهدف + إنقاذ نووي بعد ثلاثة إقلاعات ---------- */
try{
  var __x108AU=window.applyUpdate;
  window.applyUpdate=function(){
    try{
      var t=(typeof XUPD!=='undefined'&&XUPD.newer&&XUPD.newer.ver)?(''+XUPD.newer.ver):'108.0';
      try{stSet('x108_target',t)}catch(eT1){}
      try{stSet('x108_att',0)}catch(eT2){}
    }catch(eT0){}
    try{return __x108AU()}catch(eU1){
      try{if(typeof x50HardReload==='function'){return x50HardReload()}}catch(eU2){}
      try{location.reload()}catch(eU3){}
    }
  };
}catch(e4){}
function x108Nuke(){
  try{localStorage.removeItem('x32_upd_seen')}catch(eN0){}
  try{localStorage.removeItem('x108_target')}catch(eN1){}
  try{localStorage.removeItem('x108_att')}catch(eN2){}
  try{
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations){
      navigator.serviceWorker.getRegistrations().then(function(rs){
        for(var i=0;i<(rs||[]).length;i++){try{rs[i].unregister()}catch(eN3){}}
        try{
          caches.keys().then(function(ks){
            return Promise.all(ks.map(function(k){return caches.delete(k)}));
          }).catch(function(){}).then(function(){
            try{location.replace((''+location.pathname).split('?')[0]+'?x108='+Date.now()+(location.hash||''))}catch(eN4){try{location.reload()}catch(eN5){}}
          });
        }catch(eN6){try{location.reload()}catch(eN7){}}
      }).catch(function(){try{location.reload()}catch(eN8){}});
      return;
    }
  }catch(eN9){}
  try{location.reload()}catch(eN10){}
}
try{
  var t108=null;
  try{t108=stGet('x108_target',null)}catch(eK7){t108=null}
  if(t108){
    var ahead=false;
    try{ahead=(typeof x41VerNum==='function')&&(x41VerNum(APP_META.ver)>=x41VerNum(''+t108))}catch(eK8){ahead=('+'+APP_META.ver>='+'+t108)}
    if(ahead){
      try{localStorage.removeItem('x108_target')}catch(eK9){}
      try{localStorage.removeItem('x108_att')}catch(eKA){}
    }else{
      var att=0;
      try{att=parseInt(stGet('x108_att',0),10)||0}catch(eKB){att=0}
      att=att+1;
      try{stSet('x108_att',att)}catch(eKC){}
      if(att>=3){x108Nuke()}
    }
  }
}catch(e5){}

/* ---------- 108.هـ ميث الإقلاع: تثبيت رقم الإصدار + مزامنة مؤجلة للإعدادات ---------- */
var X108_META_DONE=false;
try{
  var __x108Boot=boot;
  boot=function(){
    try{__x108Boot()}catch(eB0){}
    try{x108Guard()}catch(eB1){}
    try{
      if(!X108_META_DONE){
        X108_META_DONE=true;
        APP_META.ver='108.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
      }
    }catch(eB2){}
    /* مزامنة مؤجلة: عند ظهور الجلسة (حتى مع سحابة نائمة) تُعاد قراءة الإعدادات وتطبَّق */
    try{
      var ticks=0,x108Synced=false;
      var iv=setInterval(function(){
        ticks=ticks+1;
        try{
          var hasSess=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?true:false;
          if(hasSess&&!x108Synced){
            var before=window.__x108Dirty;
            loadXCFG();
            if(!before){try{applyXCFG()}catch(eY1){}}
            x108Synced=true;clearInterval(iv);
          }
        }catch(eY0){}
        if(ticks>25){try{clearInterval(iv)}catch(eY2){}}
      },400);
    }catch(eB3){}
  };
}catch(e6){}

/* ---------- 108.و الميتاداتا: الإصدار 108.0 ---------- */
APP_META.ver='108.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 108.0 — نهاية لوحة «هناك تحديث» نهائيًا: سببها الجذري أن آخر ملف في التطبيق كان يعيد رقم الإصدار إلى الأثر فيظن التطبيق قديمًا دائمًا؛ الآن رقم الإصدار مثبت من طبقة الإقلاع نفسها، وكل ضغطة «تحديث الآن» تسجل هدفها وإن لم يصل بعد ثلاثة محاولات يُمسح عامل الخدمة وكل الذواكر ويُعاد التحميل فالتحديث يصل حتمًا. وفي الإعدادات: الخلفية التي تختارها تبقى بعد خروجك من التطبيق حتى مع أطفاء سحابة الحسابات (مزامنة مؤجلة تقرأ الجهاز نفسه)، والملف الأحدث هو المتغلب دائمًا بطور زمني، وملء الخلفية للوضعين الداكن والفاتح معًا إذا كان أحدهما افتراضيًا، وإصلاح حقيقي لبقاء موضع التمرير عند كل تغيير إعداد.';
try{
  if(!APP_META.changelog||!APP_META.changelog.length||(''+(APP_META.changelog[0]&&APP_META.changelog[0].ver||''))!=='108.0'){
    APP_META.changelog.unshift({ver:'108.0',date:'2026-11-22',notes:'نهاية لوحة «هناك تحديث» (تثبيت رقم الإصدار + ضمانة وصول التحديث بعد ثلاث محاولات) + ثبات الخلفية بعد إعادة الفتح حتى مع سحابة نائمة + الخلفية للوضعين معًا + بقاء موضع التمرير فعليًا عند كل تغيير'});
  }
}catch(eM108){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 108.0 — لوحة «هناك تحديث» انتهت نهائيًا',
    body:'رقم الإصدار يثبت من طبقة الإقلاع، والتحديث يصل حتمًا بضمانة ثلاث محاولات، والخلفية وإعداداتك تبقى بعد خروجك من التطبيق حتى مع أطفاء سحابة الحسابات.',
    date:APP_META.date}];
};
window.x108t={ver:'108.0',verHeal:true,updateNuke:true,cfgTS:true,scrollKeepFixed:true,bgBothModes:true};
})();

/* ===== 6/21 — المصدر: js/108f-ver109.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 108f — الإصدار 109.0: الفحص الحي الصبور — النقطة تتحول أخضر بنفسها ============ */
/* (أ) العلة الجذرية التي رآها المالك صباح 2026-11-22: نقطة قاعدة البيانات حمراء (HTTP 504) رغم أن
       السحابة استيقظت والسكربت يعمل في لوحة Supabase. السبب: الفحص القديم يجرب ثلاث محاولات
       خلال ثانيتين فقط؛ إن كانت السحابة خلال الاستيقاظ (دقيقة إلى دقيقتين) فشلت المحاولات الثلاث
       وبقيت النتيجة الحمراء معروضة كأنها حالها الآن، ولا تتحول أخضر إلا بضغطة إعادة فحص في التوقيت الصحيح.
   (ب) الحل هنا: فحص صبور ينتظر حتى 96 ثانية ويعيد المحاولة كل 4 ثوان، وبمجرد أن تستيقظ السحابة
       تتحول النقطة أخضر تلقائيًا بلا أي ضغطة، مع توست واحد يبشر بالنجاح وعدّاد الانتظار في النص.
   (ج) تثبيت رقم الإصدار 109.0 بعد اكتمال الإقلاع (أسلوب 108e نفسه) — لأن 109-ver104-meta يعيد 104.0.
   (و) كل شيء ES5 داخل try/catch مع سقوط آمن — لا حذف ولا كسر لأي وظيفة قائمة. */
(function(){

/* ---------- 109.أ الفحص الحي الصبور: انتظار حتى 96 ثانية ونقطة خضراء تلقائية ---------- */
var X109F_MAX=24;      /* 24 محاولة × 4 ثوان = 96 ثانية انتظار صبور */
var X109F_GAP=4000;
function x109fSec(t0){
  try{return Math.round((Date.now()-t0)/1000)}catch(e0b){return 0}
}
try{
  var __x109fPaint=x72PaintRest;
  window.__x108fPollActive=false;
  window.x72ProbeRest=function(){
    var k=null;
    try{k=(typeof x66Keys==='function')?x66Keys():null}catch(eK){k=null}
    if(!k||!k.url||!k.anon){
      try{__x109fPaint('bad','لا مفتاح اتصال محفوظًا على هذا الجهاز — جهّز اتصال قاعدة البيانات من الإعدادات')}catch(e1){}
      try{if(window.X72){X72.restState='bad'}}catch(e1b){}
      return;
    }
    if(window.__x108fPollActive){return}         /* فحص جارٍ بالفعل — لا تكرار ولا تشابك */
    window.__x108fPollActive=true;
    var n=0,t0=Date.now();
    function once(){
      n++;
      try{
        __x109fPaint('wait', n===1
          ? 'يجري الآن اتصال حقيقي بجدول الإعلانات…'
          : ('السحابة تستيقظ من السبات — ننتظرها بذاتنا دون أن تضغط شيئًا (انتظار '+x109fSec(t0)+' ثانية، المحاولة '+n+' من '+X109F_MAX+')…'));
      }catch(e2){}
      try{
        fetch(k.url+'/rest/v1/announcements?select=id&limit=1',{headers:{'apikey':k.anon,'Authorization':'Bearer '+k.anon}})
        .then(function(r){
          try{
            if(r&&r.ok){
              window.__x108fPollActive=false;
              var s=x109fSec(t0);
              try{__x109fPaint('ok', n>1
                ? ('✅ استيقظت السحابة — الجدول يقرأ بنجاح (استغرق الاستيقاظ نحو '+s+' ثانية)')
                : 'متصل ويعمل — جدول الإعلانات يقرأ بنجاح')}catch(eOK){}
              try{if(!X72){}}catch(eX0){}
              try{X72.restState='ok'}catch(eX){}
              if(n>1){try{toast('✅ السحابة استيقظت — قاعدة البيانات تعمل الآن','success')}catch(eT0){}}
              return;
            }
            var stt=(r&&r.status)?r.status:0;
            if(n<X109F_MAX){setTimeout(once,X109F_GAP);return}
            window.__x108fPollActive=false;
            if(stt===504||stt===503||stt===502){
              try{__x109fPaint('wait','السحابة تستيقظ (HTTP '+stt+') — انتظرنا '+x109fSec(t0)+' ثانية كاملة: اترك المشروع مفتوحًا في لوحة Supabase واضغط Restore، وتفتح البطاقة فحصًا صبورًا جديدًا كل مرة تدخلها')}catch(eW){}
              try{if(!X72){}}catch(eX1){}
              try{X72.restState='off'}catch(eX2){}
            }else{
              try{__x109fPaint('bad','فشل الاتصال الحقيقي (HTTP '+stt+') — نفّذ سكربت SQL من زر النسخ في هذه البطاقة ثم اضغط إعادة الفحص')}catch(eB){}
              try{if(!X72){}}catch(eX4){}
              try{X72.restState='bad'}catch(eX3){}
            }
          }catch(eP4){window.__x108fPollActive=false}
        })
        .catch(function(){
          try{
            if(n<X109F_MAX){setTimeout(once,X109F_GAP);return}
            window.__x108fPollActive=false;
            try{__x109fPaint('wait','تعذر الوصول لقاعدة البيانات الآن — تحقق من اتصال الإنترنت ثم أعد الفحص')}catch(eP5){}
            try{X72.restState='off'}catch(eX5){}
          }catch(eP7){window.__x108fPollActive=false}
        });
      }catch(eK2){window.__x108fPollActive=false}
    }
    once();
  };
}catch(eDB){}

/* ---------- 109.ج ميث الإقلاع: تثبيت رقم الإصدار 109.0 فوق غلاف 108e ---------- */
var X109_META_DONE=false;
try{
  var __x109Boot=boot;
  boot=function(){
    try{__x109Boot()}catch(eB0){}
    try{
      if(!X109_META_DONE){
        X109_META_DONE=true;
        APP_META.ver='109.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
      }
    }catch(eB2){}
  };
}catch(e6){}

/* ---------- 109.د الميتاداتا: الإصدار 109.0 ---------- */
APP_META.ver='109.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 109.0 — نهاية «النقطة الحمراء الكاذبة»: الفحص الحي للقنوات صار صبورًا — ينتظر استيقاظ سحابة الحسابات حتى دقيقة ونصف ويعيد المحاولة كل أربع ثوان من نفسيه، وبمجرد أن تستيقظ تتحول النقطة أخضر تلقائيًا بلا أي ضغطة إضافية وبإشعار نجاح، ويذكر النص عدد ثواني الاستيقاظ على الحقيقة. هذا هو الفحص الذي رأيته أحمر (HTTP 504) رغم أن قاعدة بياناتك كانت تعمل: السبب أن القياس القديم كان يحكم في ثانيتين فقط خلال زمن استيقاظ يبلغ دقيقة كاملة.';
try{
  if(!APP_META.changelog||!APP_META.changelog.length||(''+(APP_META.changelog[0]&&APP_META.changelog[0].ver||''))!=='109.0'){
    APP_META.changelog.unshift({ver:'109.0',date:'2026-11-22',notes:'فحص القنوات الصبور: انتظار استيقاظ السحابة حتى 96 ثانية بمحاولات كل 4 ثوان، النقطة تتحول أخضر بنفسها مع إشعار، بلا ضغطة إضافية، ومن دون حكم في ثانيتين'});
  }
}catch(eM109){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 109.0 — نهاية النقطة الحمراء الكاذبة',
    body:'الفحص الحي للقنوات ينتظر استيقاظ السحابة حتى دقيقة ونصف من نفسه ويحول النقطة أخضر تلقائيًا عند نجاح الاتصال بلا أي ضغطة إضافية.',
    date:APP_META.date}];
};
window.x109t={ver:'109.0',patientProbe:true,autoGreen:true,metaPin:true};

})();

/* ===== 7/21 — المصدر: js/109f-ver110.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 109f — الإصدار 110.0: احترافية الظهور والتمركز وشفافية الخلفية ============ */
/* (أ) الصدق عن المتصفح: ما رآه المالك (شريط العنوان في الأعلى) ليس من التطبيق ولا من المستودع —
       المانيفست سليم (fullscreen) وملف assetlinks.json حي وبالبصمة الصحيحة وفي المستودع الجذري.
       الشريط يظهر عندما تُفتح المنصة داخل كروم نفسه، أو إذا لم يكتمل التحقق الأمني عند أول تثبيت بلا إنترنت.
       هنا: لافتة صادقة تظهر فقط عند الفتح من المتصفح تشرح الطريق الصحيح (أيقونة تطبيق منصة X = X.HAK)
       — ولا تظهر أبدًا داخل التطبيق المثبت. مع إضافة display_override إلى المانيفست (ملف منفصل).
   (ب) فقاعة اسم التبويب بالضغط المطول: إعادة تمركز دقيقة بعد استقرار الخط والانتقال — تنتهي
       الحالة «الاسم يخرج مزاحًا قليلًا». طبقة 108b الفقاعة داخل IIFE جمعية — لا يمكن لفّها بصمت:
       نستمع لللمسة بأسرنا الخاص ونعيد ضبط left من مركز الزر بعد 435ms وبعد ثوان ومجيء الخط.
   (ج) شفافية الخلفية والتفريغ: بطاقة تشخيص صادقة داخل قسم «معلومات التطبيق» تعرض أي ملف إعدادات
       فاز (محلي أو حساب) بطوره الزمني، وقيمة الخلفية الداكنة/الفاتحة وحجم صورها، وآخر حفظ منذ كم
       — لوحة حسم نهائي: إن ظهرت الخلفية محفوظة في البطاقة وعادت الافتراضية بعد تشغيل، الصورة لقطة
       واحدة تحسم مصدرها فورًا.
   (د) ضغط أعمق لصور الخلفية الكبيرة عند الحفظ: إن تجاوزت dataURL ~600 كيلوبايت تعاد الكبس بعرض
       720 وجودة 0.7 لضمان مخزون كافٍ للملفين (محلي+حساب) — نهاية «حُفظت ثم عادت الافتراضية»
       بسبب امتلاء مساحة التخزين.
   (و) كل شيء ES5 داخل try/catch مع سقوط آمن — لا حذف ولا كسر لأي وظيفة قائمة. */
(function(){

/* ---------- 110.أ لافتة المتصفح الصادقة (تظهر داخل المتصفح فقط) ---------- */
try{
  var x110InApp=false;
  try{
    var mm=window.matchMedia;
    x110InApp=(mm&&mm('(display-mode: fullscreen)').matches)||(mm&&mm('(display-mode: standalone)').matches)||(mm&&mm('(display-mode: minimal-ui)').matches)||(mm&&mm('(display-mode: window-controls-overlay)').matches);
  }catch(eA1){}
  if(!x110InApp){
    try{
      var seen=false;
      try{seen=(window.sessionStorage&&window.sessionStorage.getItem('x110_brw')==='1')?true:false}catch(eA2){}
      if(!seen){
        var bn=document.createElement('div');
        bn.id='x110-brw';
        bn.setAttribute('dir','rtl');
        /* 139.1: شريط سفلي مدمج بدل الشريط العلوي الذي كان يغطي الشعار ونافذة الإشعارات (z-index أسفل النوافذ كلها) */
        bn.setAttribute('style','position:fixed;bottom:0;left:0;right:0;z-index:600;background:rgba(13,22,37,.97);color:#F5F7FC;font-family:Tajawal,-apple-system,sans-serif;font-size:12.5px;line-height:1.65;padding:11px 16px;padding-bottom:calc(11px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.14);box-shadow:0 -6px 22px rgba(2,8,18,.45);display:none');
        bn.innerHTML='<b>أنت داخل المتصفح الآن؟</b> افتح المنصة من <b>أيقونة تطبيق «منصة X» (X.HAK)</b> على شاشتك الرئيسية وستفتح بملء الشاشة وبتخزين ثابت يحفظ خلفيتك وإعداداتك دائمًا.'
          +' <button type="button" id="x110-try" style="display:inline-block;margin-top:6px;padding:5px 13px;border-radius:10px;background:#229ED9;color:#fff;font-weight:700;cursor:pointer;border:0;font-family:inherit;font-size:12.5px">فهمت — لن أفتحها من المتصفح مرة أخرى</button>';
        document.body.appendChild(bn);
        bn.style.display='block';
        var close110=function(){
          try{bn.style.display='none'}catch(eA4){}
          try{window.sessionStorage&&window.sessionStorage.setItem('x110_brw','1')}catch(eA5){}
        };
        var tk=document.getElementById('x110-try');
        if(tk&&tk.addEventListener){tk.addEventListener('click',close110,false)}
        try{if(tk){tk.onclick=close110}}catch(eA6){}
      }
    }catch(eA3){}
  }
}catch(eA0){}

/* ---------- 110.ب فقاعة التبويب متمركزة دائمًا ---------- */
try{
  var x110Btn=null;
  function x110Of(btn){
    try{
      var tip=document.getElementById('x105-tip');
      if(!tip||!btn){return}
      var r=btn.getBoundingClientRect();
      if(!r||!r.width){return}
      var x=r.left+r.width/2;
      var m=(tip.offsetWidth||120)/2+10;
      if(x<m)x=m;
      if(x>window.innerWidth-m)x=window.innerWidth-m;
      tip.style.left=x+'px';
      tip.style.transform='translateX(-50%) translateY(0)';
    }catch(eB0){}
  }
  document.addEventListener('touchstart',function(ev){
    try{
      if(!ev||!ev.touches||!ev.touches.length){return}
      var t=ev.target,b=null;
      while(t&&t!==document){var c=(''+(t.className||''));if((' '+c+' ').indexOf(' bnav-btn ')>=0){b=t;break}t=t.parentElement}
      x110Btn=b;
      if(b){setTimeout(function(){try{x110Of(x110Btn)}catch(eB1){}},435)}
    }catch(eB2){}
  },{passive:true,capture:true});
  try{
    if(document.fonts&&document.fonts.ready&&document.fonts.ready.then){document.fonts.ready.then(function(){try{x110Of(x110Btn)}catch(eB3){}}).catch(function(){})}
  }catch(eB4){}
  /* إعادة تمركز ثانية بعد انتهاء انتقال الفقاعة (يحسم انحراف مقياس البادئ) */
  try{
    var iv=setInterval(function(){
      try{
        var tip=document.getElementById('x105-tip');
        if(tip&&(''+tip.className).indexOf('x105-on')>=0){x110Of(x110Btn)}
      }catch(eB5){}
    },60);
    setTimeout(function(){try{clearInterval(iv)}catch(eB6){}},4000);
  }catch(eB7){}
}catch(eB){}

/* ---------- 110.ج ضغط أعمق لصورة الخلفية عند ضخامة dataURL ---------- */
try{
  var __x110Pv=x48PvModal;
  x48PvModal=function(){
    try{
      var pimg=X48&&X48.pimg;
      if(pimg&&(''+pimg).length>620000){
        var im=new Image();
        im.onload=function(){
          try{
            var mx=720,sc=Math.min(1,mx/Math.max(im.width,im.height));
            var cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
            var cx=cv.getContext('2d');cx.drawImage(im,0,0,cv.width,cv.height);
            var d2=cv.toDataURL('image/jpeg',.7);
            if(d2.length<(''+X48.pimg).length){X48.pimg=d2;X48.pendingImg=d2}
          }catch(eC1){}
        };
        im.src=''+pimg;
      }
    }catch(eC0){}
    return __x110Pv.apply(this,arguments);
  };
}catch(eC){}

/* ---------- 110.د بطاقة تشخيص الخلفية في معلومات التطبيق ---------- */
try{
  var __x110App=x48BodyApp;
  x48BodyApp=function(){
    var h='';
    try{h=__x110App.apply(this,arguments)}catch(eD1){}
    try{
      var loc=null,uid='';
      try{loc=JSON.parse(localStorage.getItem('x15_cfg_local')||'null')}catch(eD2){}
      try{uid=(USER&&USER.session&&USER.session.user&&USER.session.user.id)?('x15_cfg_'+USER.session.user.id):''}catch(eD3){}
      var usr=null;
      try{usr=uid?JSON.parse(localStorage.getItem(uid)||'null'):null}catch(eD4){}
      var wl=(loc&&loc.ts)?loc.ts:0,wu=(usr&&usr.ts)?usr.ts:0,win=(wu>wl)?usr:loc,winKey=(wu>wl)?('حسابك'+(uid?' (ملف الحساب)':'')):'الجهاز (ملف الجهاز)';
      function fms(ts){try{if(!ts)return 'غير معروف';var d=Math.round((Date.now()-ts)/1000);return (d>=60?(Math.round(d/60)+' دقيقة'):d+' ثانية')+' مضت'}catch(e){return '?'}}
      function bgv(o,which){
        try{
          var k=(which==='D')?o.bgD:o.bgL;
          var s=(which==='D')?o.imgD:o.imgL;
          if(s&&s.length){return 'صورة من الجهاز ('+Math.round(s.length/1024)+' كيلوبايت)'}
          if(k&&k!=='def'){return 'خلفية المعرض: '+k}
          return 'الافتراضية';
        }catch(e){return '?'}
      }
      h+='<div style="margin-top:12px;border:1px solid rgba(106,179,243,.35);border-radius:14px;padding:10px 12px;background:rgba(47,122,229,.06)">'
        +'<b>🔍 تشخيص الخلفية (صادق لحظي)</b><br>'
        +'الملف الفائز: <b>'+winKey+'</b> — آخر ملف محفوظ منذ '+fms(win&&(win.ts))+'<br>'
        +'المحفوظ للوضع الداكن: <b>'+bgv(win||{},'D')+'</b> — للفاتح: <b>'+bgv(win||{},'L')+'</b><br>'
        +'إذا ظهر هنا «صورة من الجهاز» أو «خلفية المعرض» وعادت الافتراضية بعد التشغيل، فالمشكلة في مساحة التخزين وقت الحفظ — أرسل لقطة هذه البطاقة.';
      try{if(win&&win.ts===undefined){h+='<br>الملفات القديمة بلا طور زمني — أول حفظ جديد بعد هذا الإصدار سيكتب الطابع'}}catch(eD5){}
      h+='</div>';
    }catch(eD6){}
    return h;
  };
}catch(eD){}

/* ---------- 110.هـ ميث الإقلاع: تثبيت رقم الإصدار 110.0 فوق غلاف 108f ---------- */
var X110_META_DONE=false;
try{
  var __x110Boot=boot;
  boot=function(){
    try{__x110Boot()}catch(eH0){}
    try{
      if(!X110_META_DONE){
        X110_META_DONE=true;
        APP_META.ver='110.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
      }
    }catch(eH1){}
  };
}catch(eH){}

/* ---------- 110.و الميتاداتا: الإصدار 110.0 ---------- */
APP_META.ver='110.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
try{
  if(!APP_META.changelog||!APP_META.changelog.length||(''+(APP_META.changelog[0]&&APP_META.changelog[0].ver||''))!=='110.0'){
    APP_META.changelog.unshift({ver:'110.0',date:'2026-11-22',notes:'لافتة صادقة عند الفتح من المتصفح (الشريط من كروم — الحل أيقونة التطبيق) + تمركز فقاعة اسم التبويب بالضغط المطول بعد استقرار الخط + ضغط أعمق لصور الخلفية الكبيرة + بطاقة تشخيص خلفية صادقة في معلومات التطبيق'});
  }
}catch(eM110){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 110.0 — احترافية الظهور والتمركز',
    body:'لافتة صادقة إذا فتحت من المتصفح (الشريط من كروم — الحل أيقونة التطبيق)، فقاعة اسم التبويب متمركزة دائمًا، صور خلفية أعمق ضغطًا لتبقى بعد التشغيل، وبطاقة تشخيص خلفية صادقة في معلومات التطبيق.',
    date:APP_META.date}];
};
window.x110t={ver:'110.0',browserNote:true,tipCenter:true,deepCompress:true,bgDiag:true};

})();

/* ===== 8/21 — المصدر: js/109g-ver111.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 109g — الإصدار 111.0: تجربة تطبيقات العالَم ============ */
/* (أ) رنين الضغط العالمي: دائرة ضوء ناعمة من نقطة اللمس داخل أي زر وصف إعدادات (لمسة واتساب وتيليجرام).
   (ب) الصوت الموحد الصادق: غلاف xSound — عند فشل المحرك الأصلي في أي جهاز تُصدر نغمة بديلة مضبوطة بمستوى الصوت من إعداداتك، وتراعي الإسكات وتقليل الحركات.
   (ج) ثبات الإعدادات عند الاستئناف: عند العودة إلى التطبيق من الخلفية (أندرويد/آيفون) يعاد تطبيق إعداداتك وخلفيتك فورًا — نهاية «تضبط ثم تجدها افتراضية بعد الرجوع».
   (د) صقل الحركات: انتقالات ناعمة وضغطة مرتدة على الشريط السفلي بروح إنستغرام وفيسبوك، تحترم تقليل الحركات.
   (هـ) تثبيت رقم الإصدار 111.0 بعد اكتمال الإقلاع — كل شيء ES5 داخل try/catch بسقوط آمن، لا حذف ولا كسر لأي وظيفة قائمة. */
(function(){
try{
/* ---------- 111.أ قسيمة الاحترافية ---------- */
var CSS111=''
  +'.x111-ripple-host{position:relative !important;overflow:hidden !important}'
  +'.x111-ripple{position:absolute;border-radius:999px;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.34) 0%,rgba(255,255,255,.14) 45%,rgba(255,255,255,0) 72%);transform:scale(0);opacity:.9;animation:x111Rip .5s ease-out forwards;z-index:5}'
  +'@keyframes x111Rip{to{transform:scale(2.4);opacity:0}}'
  +'.bnav-btn{transition:transform .16s ease,opacity .16s ease}'
  +'.bnav-btn:active{transform:scale(.9)}'
  +'.bnav{transition:box-shadow .25s ease}'
;
try{ if(!document.getElementById('x111-style')){
  var stl111=document.createElement('style');stl111.id='x111-style';stl111.type='text/css';
  stl111.appendChild(document.createTextNode(CSS111));
  document.head.appendChild(stl111);
} }catch(eA111){}
/* ---------- 111.ب رنين الضغط العالمي ---------- */
if(!window.x111RippleBound){
  window.x111RippleBound=true;
  try{
    var x111Cn=function(el){try{return ''+el.className}catch(eR0){return ''+el}};
    var x111Hit=function(el){
      while(el&&el!==document.body&&el!==document.documentElement){
        var cn=x111Cn(el);
        if(cn.indexOf('btn')>=0||cn.indexOf('x51-row')>=0)return el;
        el=el.parentNode;
      }
      return null;
    };
    var x111Motion=function(){
      try{
        if(window.XCFG&&XCFG.motion===false)return false;
        if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
      }catch(eM0){}
      return true;
    };
    var x111Spawn=function(b,x,y){
      try{
      if(b.getAttribute('data-x111host')!=='1'){
          b.setAttribute('data-x111host','1');
          if(b.classList&&b.classList.add)b.classList.add('x111-ripple-host');
        }
      var r=b.getBoundingClientRect();if(!r||!r.width)return;
      var size=Math.max(r.width,r.height)*2;
        var sp=document.createElement('span');
        sp.className='x111-ripple';
        sp.style.width=size+'px';sp.style.height=size+'px';
        sp.style.left=(x-r.left-size/2)+'px';sp.style.top=(y-r.top-size/2)+'px';
        b.appendChild(sp);
      setTimeout(function(){try{if(sp&&sp.parentNode)sp.parentNode.removeChild(sp)}catch(eR1){}},540);
      }catch(eR2){}
    };
    document.addEventListener('touchstart',function(eS){
      try{
      if(!x111Motion())return;
        var t=eS.touches&&eS.touches[0];if(!t)return;
        var b=x111Hit(eS.target);if(!b)return;
        x111Spawn(b,t.clientX,t.clientY);
      }catch(eR3){}
    },{passive:true});
    document.addEventListener('mousedown',function(eM){
      try{
      if(!x111Motion())return;
        var b1=x111Hit(eM.target);if(!b1)return;
        x111Spawn(b1,eM.clientX,eM.clientY);
      }catch(eR4){}
    },true);
  }catch(eR5){}
}
/* ---------- 111.ج الصوت الموحد الصادق ---------- */
var __x111SX=null;
try{ if(typeof xSound==='function'){ __x111SX=xSound; } }catch(eC0){}
function x111Beep(k){
  try{
      var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      if(!window.x111AC){window.x111AC=new AC()}
      var ac=window.x111AC;
      if(ac.state==='suspended'&&ac.resume){try{ac.resume()}catch(eC9){}}
      var vol=(window.XCFG&&typeof XCFG.vol==='number')?XCFG.vol:6;
      var g=Math.max(0,Math.min(1,(vol+2)/14))*0.09;
      var f=(k==='success')?880:((k==='error')?220:560);
      var o=ac.createOscillator(),G2=ac.createGain();
      o.type='sine';o.frequency.value=f;
      G2.gain.setValueAtTime(g,ac.currentTime);
      G2.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+0.18);
      o.connect(G2);G2.connect(ac.destination);
      o.start();o.stop(ac.currentTime+0.2);
    }catch(eC1){}
}
if(__x111SX){
  xSound=function(t){
      try{
      if(window.XCFG&&XCFG.sound===false){return}
        return __x111SX(t);
    }catch(eC2){
        try{x111Beep(t)}catch(eC3){}
      }
    };
}
/* ---------- 111.د ثبات الإعدادات عند الاستئناف ---------- */
try{
  window.addEventListener('pageshow',function(eP){
      try{
      if(eP&&eP.persisted){
          setTimeout(function(){try{applyXCFG()}catch(eP0){}},60);
      }
    }catch(eP1){}
    });
}catch(eD0){}
/* ---------- 111.هـ تثبيت رقم الإصدار بعد الإقلاع ---------- */
var __x111Boot=boot;
  boot=function(){
    try{__x111Boot()}catch(eb0){}
    try{
      APP_META.ver='111.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
    }catch(eb1){}
  };
}catch(eE0){}
APP_META.ver='111.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 111.0 — تجربة تطبيقات العالَم: رنين ضغط عالمي على كل الأزرار بلمسة واتساب وتيليجرام، نغمة صوت مضمونة في كل الحالات بمستوى من إعداداتك (وعند فشل محرك الصوت في أي جهاز يصدر بديل مضبوط)، عودة إعداداتك وخلفيتك بذاتها فورًا عند العودة إلى التطبيق من الخلفية (نهاية تضبط ثم تجدها افتراضية)، وصقل ناعم لحركات الشريط السفلي وأزرار التنقل بروح إنستغرام وفيسبوك — كل ذلك يحترم إعداد تقليل الحركات والإسكات.';
try{
  if(!APP_META.changelog||!APP_META.changelog.length||(''+(APP_META.changelog[0]&&APP_META.changelog[0].ver||''))!=='111.0'){
    APP_META.changelog.unshift({ver:'111.0',date:'2026-11-22',notes:'رنين ضغط عالمي على كل الأزرار بلمسة واتساب + نغمة صوت مضمونة في كل الحالات بمستوى إعداداتك + عودة الإعدادات والخلفية بذاتها عند استئناف التطبيق من الخلفية + صقل ناعم لحركات الشريط السفلي — بروح إنستغرام وتيليجرام وفيسبوك'});
  }
}catch(eM111){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 111.0 — تجربة تطبيقات العالَم',
    body:'رنين ضغط عالمي على كل الأزرار، نغمة صوت مضمونة في كل الحالات بمستوى إعداداتك، وإعداداتك وخلفيتك تعود بذاتها فورًا عند الاستئناف من الخلفية — مع حركات أنعم بروح إنستغرام وتيليجرام.',
    date:APP_META.date}];
};
window.x111t={ver:'111.0',ripple:true,soundFallback:true,resumeFix:true,polish:true};

})();

/* ===== 9/21 — المصدر: js/109h-ver112.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 109h — الإصدار 112.0: ملف المفاتيح الخارجية + صبر رمز التحقق + صقل زجاجي عميق ============ */
/* (أ) جسر ملف المفاتيح js/00-keys.js: يُقرأ window.X_KEYS تلقائيًا ويُوصل المفاتيح بالمنصة
       (Supabase url/anon، وسكربت الإشعارات) — من اليوم ملف واحد للمفاتيح لا يمسه أي تحديث.
   (ب) صبر إرسال رمز التحقق: عند فشل الإرسال لسبب نوم سحابة الحسابات (HTTP 504) يعاد المحاولة
       تلقائيًا 3 مرات كل 5 ثوان مع إشعار صادق — نهاية «انقطع الاتصال بخدمة التحقق» عند أول مردود.
   (ج) صقل زجاجي عميق: شريط سفلي زجاجي أوضح وانتقالات أنعم بروح إنستغرام وتيليجرام.
   (د) تثبيت رقم الإصدار 112.0 بعد الإقلاع — كل شيء ES5 داخل try/catch بسقوط آمن. */
(function(){
try{
/* ---------- 112.أ جسر ملف المفاتيح الخارجية ---------- */
try{
  var K=window.X_KEYS;
  if(K){
    if(K.supabase&&K.supabase.url){
      var u=(''+K.supabase.url).replace(/\/rest\/v1\/?$/,'').replace(/\/+$/,'');
      try{ if(window.SB_CFG){ if(!SB_CFG.url){SB_CFG.url=u} if(!SB_CFG.anon&&K.supabase.anon){SB_CFG.anon=''+K.supabase.anon} } }catch(eK0){}
      try{ if(window.X49_SB_DEF){ if(!X49_SB_DEF.url){X49_SB_DEF.url=u} if(!X49_SB_DEF.anon&&K.supabase.anon){X49_SB_DEF.anon=''+K.supabase.anon} } }catch(eK1){}
    }
    try{
      /* 149.0: مزوّدات الدفع الخارجية (SendPulse وغيرها) أُوقفت نهائيًا — لا يُعاد حقن أي سكربت دفع من المفاتيح */
    }catch(eK2){}
    window.XKEYS_READY=true;
  }
}catch(eA112){}
/* ---------- 112.ب صبر إرسال رمز التحقق ---------- */
try{
  if(typeof x44OtpSend==='function'){
    var __x112Otp=x44OtpSend;
    x44OtpSend=function(){
      var args=arguments,self=this,n=0;
      function notify(){try{if(typeof toast==='function')toast('السحابة تستيقظ من السبات — نعيد إرسال الرمز تلقائيًا ('+n+' من 3)')}catch(eT0){}}
      return new Promise(function(res,rej){
        function go(){
          n=n+1;var r;
          try{r=__x112Otp.apply(self,args)}catch(e0){r=Promise.reject(e0)}
          if(!r||typeof r.then!=='function'){r=Promise.resolve(r)}
          r.then(function(v){
            if(v&&v.error&&n<3){notify();setTimeout(go,5000)}
            else{res(v)}
          },function(err){
            if(n<3){notify();setTimeout(go,5000)}
            else{rej(err)}
          });
        }
        go();
      });
    };
  }
}catch(eB112){}
/* ---------- 112.ج صقل زجاجي عميق ---------- */
var CSS112 = ''
  +'.bnav{background:rgba(8,13,24,.8) !important;-webkit-backdrop-filter:blur(20px) !important;backdrop-filter:blur(20px) !important;box-shadow:0 -6px 30px rgba(0,0,0,.35) !important}'
  +'html[data-theme="light"] .bnav{background:rgba(244,247,252,.88) !important;box-shadow:0 -6px 30px rgba(23,36,55,.10) !important}'
  +'.x51-row,.bnav-btn{transition:transform .16s ease,box-shadow .25s ease,background-color .2s ease}'
  +'.x51-row:active{transform:scale(.985)}'
;
try{ if(!document.getElementById('x112-style')){
  var stl112=document.createElement('style');stl112.id='x112-style';stl112.type='text/css';
  stl112.appendChild(document.createTextNode(CSS112));
  document.head.appendChild(stl112);
} }catch(eC112){}
/* ---------- 112.د تثبيت رقم الإصدار بعد الإقلاع ---------- */
var __x112Boot=boot;
  boot=function(){
    try{__x112Boot()}catch(eb0){}
    try{
      APP_META.ver='112.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
    }catch(eb1){}
  };
}catch(eD112){}
APP_META.ver='112.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 112.0 — ملف المفاتيح الخارجية js/00-keys.js: من اليوم كل مفاتيح الخدمات الخارجية في ملف واحد مستقل لا يمسه أي تحديث (Supabase وسكربت الإشعارات ومن يُضاف لاحقًا)، ويُقرأ تلقائيًا عند الإقلاع. + صبر إرسال رمز التحقق: عند نوم سحابة الحسابات يعاد الإرسال تلقائيًا ثلاث مرات كل خمس ثوان مع إشعار صادق بدل «انقطع الاتصال بخدمة التحقق» من أول مردود. + صقل زجاجي عميق للشريط السفلي — بروح إنستغرام وتيليجرام ويحترم تقليل الحركات.';
try{
  if(!APP_META.changelog||!APP_META.changelog.length||(''+(APP_META.changelog[0]&&APP_META.changelog[0].ver||''))!=='112.0'){
    APP_META.changelog.unshift({ver:'112.0',date:'2026-11-22',notes:'ملف المفاتيح الخارجية js/00-keys.js (لا يمسه أي تحديث) + صبر إرسال رمز التحقق (3 محاولات تلقائية عند نوم السحابة) + صقل زجاجي عميق للشريط السفلي'});
  }
}catch(eM112){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 112.0 — ملف المفاتيح + صبر رمز التحقق',
    body:'كل مفاتيح الخدمات الآن في ملف واحد مستقل لا يمسه أي تحديث، وإرسال رمز التحقق صار صبورًا: عند نوم السحابة يعيد المحاولة تلقائيًا ثلاث مرات بدل رسالة انقطاع فورية.',
    date:APP_META.date}];
};
window.x112t={ver:'112.0',keysBridge:true,otpPatient:true,glassPolish:true};

})();

/* ===== 10/21 — المصدر: js/109i-ver113.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — الطبقة 109i — الإصدار 113.0
   التحديث الذاتي العالمي: المنصة تمسح النسخ القديمة وتثبت الجديد وحدها
   بلا زر وبلا خطوات — مرة واحدة لكل إصدار، مثل تيليجرام.
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem) — جميع الحقوق محفوظة.
   قواعد البناء: ES5 فقط — لا يمس js/00-keys.js ولا الهوية الرسمية.
   عامل الخدمة أصلا يثبت النسخة الجديدة وحدها منذ الإصدار 98 (install →
   skipWaiting وactivate → clients.claim). هذه الطبقة تكمل السلسلة:
   إعادة تحميل واحدة بعد تسلّم النسخة الجديدة + مسح مخازن القديم +
   شفاء ذاتي بسؤال versions.json من الشبكة مباشرة عند كل إقلاع،
   وكل 4 دقائق، وعند كل استيقاظ للشاشة.
   ================================================================ */
(function () {
  'use strict';
  if (window.__x113Active) { return; }
  window.__x113Active = true;

  var V = '113.0';
  var HEAL_KEY = 'x113_heal';
  var TOAST_KEY = 'x113_toast';

  function vNum(s) {
    try {
      var p = String(s || '').replace(/[^0-9.]/g, '').split('.');
      return (parseInt(p[0], 10) || 0) * 10000 + (parseInt(p[1], 10) || 0) * 100 + (parseInt(p[2], 10) || 0);
    } catch (e) { return 0; }
  }

  function wipeCaches(done) {
    try {
      var C = window.caches;
      if (!C || !C.keys) { try { done(); } catch (e0) {} return; }
      C.keys().then(function (ks) {
        var left = ks.length;
        function step() { left = left - 1; if (left <= 0) { try { done(); } catch (e2) {} } }
        if (!left) { try { done(); } catch (e1) {} return; }
        ks.forEach(function (k) { C.delete(k).then(step).catch(step); });
      }).catch(function () { try { done(); } catch (e3) {} });
    } catch (e) { try { done(); } catch (e4) {} }
  }

  function kickSW() {
    try {
      var sw = navigator.serviceWorker;
      if (!sw || !sw.getRegistration) { return; }
      sw.getRegistration().then(function (reg) {
        if (!reg) { return; }
        try { if (reg.waiting) { reg.waiting.postMessage('skipWaiting'); } } catch (e1) {}
        try { if (reg.installing) { reg.installing.postMessage('skipWaiting'); } } catch (e2) {}
        try { reg.update(); } catch (e3) {}
      }).catch(function () {});
    } catch (e) {}
  }

  try {
    var locked = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (locked) { return; }
      locked = true;
      try {
        var seen = sessionStorage.getItem('x113_reloaded');
        if (seen === V) { return; }
        sessionStorage.setItem('x113_reloaded', V);
      } catch (e0) {}
      wipeCaches(function () { location.reload(); });
    });
  } catch (e) {}

  function selfHeal() {
    try {
      if (!navigator.onLine) { return; }
      fetch('versions.json', { cache: 'no-store' }).then(function (r) {
        try { return r.json(); } catch (e0) { return null; }
      }).then(function (j) {
        try {
          if (!j || !j.ver) { return; }
          var cur = vNum(window.APP_META && window.APP_META.ver);
          var tgt = vNum(j.ver);
          var seen = '';
          try { seen = window.sessionStorage.getItem(HEAL_KEY) || ''; } catch (e1) {}
          try { if (!seen) { seen = window.localStorage.getItem(HEAL_KEY) || ''; } } catch (e1b) {}
          if (tgt > cur && seen !== j.ver) {
            try { window.sessionStorage.setItem(HEAL_KEY, String(j.ver)); } catch (e2) {}
            try { window.localStorage.setItem(HEAL_KEY, String(j.ver)); } catch (e2b) {}
            try { window.localStorage.setItem(TOAST_KEY, String(j.ver)); } catch (e3) {}
            wipeCaches(function () {
              var unreg = null;
              try {
                unreg = navigator.serviceWorker.getRegistrations().then(function (rs) {
                  return Promise.all(rs.map(function (rx) { return rx.unregister(); }));
                });
              } catch (e4) { unreg = null; }
              var go = function () { location.replace(location.pathname + '?xv=' + Date.now() + location.hash); };
              if (unreg && unreg.then) { unreg.then(go, go); } else { go(); }
            });
          }
        } catch (e5) {}
      }).catch(function () {});
    } catch (e) {}
  }

  function doneToast() {
    try {
      var t = window.localStorage.getItem(TOAST_KEY) || '';
      if (t !== V) { return; }
      setTimeout(function () {
        try {
          if (document.getElementById('x113-toast')) { return; }
          var d = document.createElement('div');
          d.id = 'x113-toast';
          d.textContent = 'تم تحديث منصة X إلى 113.0 ✨';
          d.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483600;background:#0d1625;color:#f5f7fc;border:1px solid #26384d;border-radius:14px;padding:10px 16px;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.45);direction:rtl;font-family:inherit;';
          document.body.appendChild(d);
          setTimeout(function () { if (d && d.parentNode) { d.parentNode.removeChild(d); } }, 4200);
          window.localStorage.removeItem(TOAST_KEY);
        } catch (e1) {}
      }, 1200);
    } catch (e) {}
  }

  var prevBoot = (typeof window.boot === 'function') ? window.boot : null;
  window.boot = function () {
    try { if (prevBoot) { prevBoot(); } } catch (e) {}
    try {
      try { if (window.x1vn(V) > window.x1vn(window.X1FLOOR || window.APP_META.ver)) { window.APP_META.ver = V; } } catch (_eV1) {}
      window.APP_META.date = '2026-11-22';
      window.APP_META.notes = 'تحديث ذاتي كامل: المنصة تمسح النسخ القديمة من الذاكرة وتثبت الجديد وحدها بلا زر مهما كان الإصدار عندك.';
      if (window.APP_META.changelog && window.APP_META.changelog.unshift) {
        var hasV = false;
        var cl = window.APP_META.changelog;
        for (var ci = 0; ci < cl.length; ci++) { if (String(cl[ci].ver) === V) { hasV = true; break; } }
        if (!hasV) { cl.unshift({ ver: V, date: '2026-11-22', notes: window.APP_META.notes }); }
      }
    } catch (e2) {}
    doneToast();
    setTimeout(function () { kickSW(); selfHeal(); }, 1500);
    setTimeout(function () { kickSW(); }, 9000);
  };

  (function loop() {
    try {
      setTimeout(function () { kickSW(); selfHeal(); loop(); }, 240000);
    } catch (e) {}
  })();
  try {
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { setTimeout(function () { kickSW(); selfHeal(); }, 800); }
    });
  } catch (e) {}

  window.x113t = { ver: V, autoUpdate: true, selfHeal: true };

})();

/* ===== 11/21 — المصدر: js/109j-ver114.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — الطبقة 109j — الإصدار 114.0
   (أ) حراس الملفات: أي ملف تعثر تحميله على الشبكة يعاد جلبه
       تلقائيًا حتى 4 مرات بفواصل ذكية، ثم شبكة أمان للأخطاء
       تعيد الإصلاح تلقائيًا عند تكرار دالة ناقصة.
   (ب) الواجهة الخارقة: عشبة زجاجية عميقة بأسلوب إنستغرام × تيليجرام ×
       iOS: بطاقات متعددة الظلال، أزرار تدرج رسمي متوهجة، شريط سفلي
       عائم زجاجي، حقول بتوهج تركيز، توست زجاجي طائر.
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem). ES5 فقط. لا يمس js/00-keys.js.
   ================================================================ */
(function () {
  'use strict';
  if (window.__x114Active) { return; }
  window.__x114Active = true;
  var V = '114.0';

  var RETRIED = {};
  function retryScript(p) {
    try {
      if (!p) { return; }
      /* 139.1: مفتاح العدّاد هو المسار الأساسي بلا ?xr= — كان الطابع الزمني المتغير يجعل كل محاولة «ملفًا جديدًا» فيدور الحقن إلى ما لا نهاية */
      var baseKey = String(p).split('?')[0];
      if ((RETRIED[baseKey] || 0) >= 2) { return; }
      var s = document.createElement('script');
      s.src = baseKey + ((baseKey.indexOf('?') >= 0) ? '&' : '?') + 'xr=' + Date.now();
      s.onload = function () {
        try { toast('✅ تم إصلاح ملف ناقص تلقائيًا — أعد المحاولة بثقة', 'success'); } catch (e) {}
      };
      document.body.appendChild(s);
    } catch (e) {}
  }
  window.addEventListener('error', function (ev) {
    try {
      var el = ev && ev.target;
      if (!el || el.tagName !== 'SCRIPT') { return; }
      var p = el.getAttribute && el.getAttribute('src');
      if (!p) { return; }
      var baseKey = String(p).split('?')[0];
      if ((RETRIED[baseKey] || 0) >= 2) { return; }
      RETRIED[baseKey] = (RETRIED[baseKey] || 0) + 1;
      setTimeout(function () { retryScript(baseKey); }, 900 * RETRIED[baseKey]);
    } catch (e) {}
  }, true);

  var ERRC = 0;
  window.addEventListener('error', function (ev) {
    try {
      var m = String((ev && ev.message) || '');
      if (m.indexOf('is not defined') < 0) { return; }
      ERRC = ERRC + 1;
      if (ERRC < 3) { return; }
      var last = parseInt((window.localStorage.getItem('x114_heal') || '0'), 10) || 0;
      if (Date.now() - last < 3600000) { return; }
      try { window.localStorage.setItem('x114_heal', String(Date.now())); } catch (e2) {}
      try {
        var C = window.caches;
        if (C && C.keys) { C.keys().then(function (ks) { ks.forEach(function (k) { C.delete(k); }); }); }
      } catch (e3) {}
      location.replace(location.pathname + '?xv=' + Date.now());
    } catch (e) {}
  });

  function skin() {
    try {
      if (document.getElementById('x114-style')) { return; }
      var st = document.createElement('style');
      st.id = 'x114-style';
      st.textContent = [
        'body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
        '.glass,.glass-strong,.x17-card,.auth-card,.stat-card,.subject-card,.qcard,.x30-cycle,.x30-hubcard,.set-card,.info-card,.bac-card,.results-card{border-radius:20px!important;border:1px solid var(--border)!important;box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 12px 34px rgba(0,0,0,.38),0 2px 8px rgba(0,0,0,.22)!important;background:linear-gradient(165deg,rgba(255,255,255,.055),rgba(255,255,255,.018))!important;transition:transform .18s ease,box-shadow .25s ease,border-color .25s ease}',
        '.x30-cycle:active,.x30-hubcard:active,.stat-card:active,.subject-card:active,.qcard:active{transform:translateY(-2px) scale(.99);border-color:rgba(53,189,242,.4)!important}',
        '.btn{border-radius:14px!important;font-weight:800!important;letter-spacing:.2px;transition:transform .16s ease,box-shadow .22s ease,filter .2s ease!important;box-shadow:0 6px 16px rgba(0,0,0,.28)}',
        '.btn:active{transform:scale(.96);filter:brightness(1.12)}',
        '.btn-primary{background:linear-gradient(135deg,#35BDF2 0%,#5C8AE6 50%,#8B6CFF 100%)!important;border:0!important;color:#fff!important;box-shadow:0 10px 26px rgba(53,189,242,.32),0 3px 8px rgba(0,0,0,.3),0 1px 0 rgba(255,255,255,.25) inset!important}',
        '.bnav{border-radius:24px!important;border:1px solid var(--border)!important;background:rgba(13,22,37,.72)!important;-webkit-backdrop-filter:blur(26px) saturate(1.25);backdrop-filter:blur(26px) saturate(1.25);box-shadow:0 -10px 40px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.06) inset!important}',
        '.bnav-btn{transition:transform .18s ease,color .18s ease!important;border-radius:16px}',
        '.bnav-btn:active{transform:translateY(-3px) scale(.92)}',
        '.bnav-on{color:#35BDF2!important;text-shadow:0 0 16px rgba(53,189,242,.6)}',
        '.inp,.x30-inp,input[type="email"],input[type="text"]{border-radius:12px!important;border:1px solid var(--border)!important;background:rgba(255,255,255,.045)!important;transition:border-color .2s ease,box-shadow .2s ease!important}',
        '.inp:focus,.x30-inp:focus,input:focus{border-color:#35BDF2!important;box-shadow:0 0 0 3px rgba(53,189,242,.18)!important;outline:0!important;background:rgba(255,255,255,.06)!important}',
        '#toasts>*{border-radius:16px!important;border:1px solid var(--border)!important;background:rgba(13,22,37,.86)!important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 14px 40px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.06) inset!important;animation:x114up .3s cubic-bezier(.2,.9,.3,1.1) both}',
        '@keyframes x114up{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}',
        '.success{border-color:rgba(57,185,138,.55)!important}',
        '.error{border-color:rgba(225,111,124,.55)!important}',
        '.x20-hero h2{background:linear-gradient(90deg,var(--text) 20%,#35BDF2 65%,#8B6CFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important}',
        '.x30-chip,.pill,.xpill,.x22-badge{border-radius:999px!important;transition:transform .15s ease}',
        '.x30-chip:active,.pill:active{transform:scale(.94)}',
        'body.fx-off #toasts>*,body.fx-off .fade-in,body.fx-off .bnav-btn,body.fx-off .btn{animation:none!important;transition:none!important}',
        '@media (prefers-reduced-motion:reduce){#toasts>*{animation:none}}',
        '::-webkit-scrollbar{width:3px}',
        '::-webkit-scrollbar-thumb{background:rgba(53,189,242,.35);border-radius:99px}',
        '::selection{background:rgba(53,189,242,.35)}'
      ].join('\n');
      document.head.appendChild(st);
    } catch (e) {}
  }
  skin();
  setTimeout(skin, 60);

  var prevBoot = (typeof window.boot === 'function') ? window.boot : null;
  window.boot = function () {
    try { if (prevBoot) { prevBoot(); } } catch (e) {}
    skin();
    try {
      try { if (window.x1vn(V) > window.x1vn(window.X1FLOOR || window.APP_META.ver)) { window.APP_META.ver = V; } } catch (_eV1) {}
      window.APP_META.date = '2026-11-22';
      window.APP_META.notes = 'واجهة خارقة بأسلوب تطبيقات العالم: زجاج عميق متعدد الظلال وأزرار متوهجة وشريط عائم + حراس ملفات يعيدون جلب أي ملف تعثر تحميله تلقائيًا فلا تفنى دالة بعد اليوم.';
      var cl = window.APP_META.changelog;
      if (cl && cl.unshift) {
        var hasV = false;
        for (var ci = 0; ci < cl.length; ci++) { if (String(cl[ci].ver) === V) { hasV = true; break; } }
        if (!hasV) { cl.unshift({ ver: V, date: '2026-11-22', notes: window.APP_META.notes }); }
      }
    } catch (e2) {}
  };

  window.x114t = { ver: V, scriptGuard: true, skin: true };
})();

/* ===== 12/21 — المصدر: js/109k-ver116.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — طبقة الإصدار 116.0 (js/109k-ver116.js)
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem)
   116.أ — محرك التسجيل المباشر: إرسال الرمز بلا اعتماد على أي مكتبة
           خارجية، مع جرعة إعادة محاولة ذكية وتشخيص صادق للسبب الحقيقي.
   116.ب — جلوس الجلسة: الجلسة تُحفظ وتُستعاد تلقائيًا بعد كل إعادة فتح.
   116.ج — إعادة رسم أيقونات المنصة بمستوى التطبيقات العالمية.
   116.د — سلّم طباعي كامل + هوية علوية موحدة + تلميع شاشة الدخول.
   ES5 فقط — آخر تعريف للدالة يفوز — لا مساس بالوظائف أو المفاتيح.
   ================================================================ */
;(function(){
'use strict';

/* ---------- بيانات الإصدار ---------- */
try{
APP_META.ver='116.0';APP_META.date='2026-11-22';APP_META.lastUpdate='2026-11-22';
APP_META.notes='الإصدار 116 — محرك تسجيل مباشر بلا أي مكتبة خارجية: زر المتابعة يرسل الرمز من التطبيق مباشرة إلى خدمة التحقق مع إعادات محاولة ذكية ورسالة صادقة عن السبب الحقيقي عند أي فشل، ودخول فوري بدون رمز إن كان وضع التأكيد التلقائي مفعّلًا عندك، وجلسة تُستعاد وحدها بعد كل إغلاق وفتح. معه: أيقونات مرسومة يدويًا بمستوى إنستغرام وتيليجرام، سلّم طباعي كامل، وهوية علوية موحدة.';
}catch(eM0){try{APP_META.ver='116.0'}catch(eM0b){}}
try{
if(APP_META.changelog&&APP_META.changelog.unshift){
  var has116=false;for(var ci=0;ci<APP_META.changelog.length;ci++){try{if((''+(APP_META.changelog[ci].ver||''))==='116.0'){has116=true;break}}catch(ec0){}}
  if(!has116){APP_META.changelog.unshift({ver:'116.0',date:'2026-11-22',notes:'محرك تسجيل مباشر بلا مكتبات + أيقونات مرسومة + سلّم طباعي وهوية علوية'});}
}
}catch(eM1){}

function fallbackNews18(){
  return [{title:'الإصدار 116 — محرك التسجيل المباشر + الأيقونات العالمية',
    body:'زر المتابعة يرسل الرمز مباشرة بلا وسطاء مع رسائل تقول السبب الحقيقي عند أي فشل، ودخول فوري إن كان التأكيد التلقائي مفعّلًا، وجلسة تستعاد وحدها. أيقونات مرسومة يدويًا وسلّم طباعي كامل وهوية علوية موحدة.',
    date:APP_META.date}];
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ================================================================
   116.أ محرك الإرسال المباشر — يعيد تعريف x52SendOtp (القناة الفعالة)
   ================================================================ */
var X116={retry:0,last:null};
try{window.X116=X116}catch(eA0){}

function x116ErrTxt(st,msg){
  msg=(''+(msg||''));
  try{
    if(st===429){return '⏳ طلبت رموزًا كثيرة — انتظر دقيقة واحدة ثم أعد المحاولة. استعمل رمز آخر رسالة فقط.'}
    if(st===422){
      if(/rate|limit/i.test(msg)){return '⏳ محاولات كثيرة — انتظر دقيقة ثم أعد.'}
      return '✉️ تحقق من كتابة البريد بشكل صحيح ثم أعد المحاولة';
    }
    if(st===400||st===401){
      if(/invalid/i.test(msg)&&/mail/i.test(msg)){return '✉️ البريد غير صالح — اكتبه كاملًا بشكل صحيح'}
      return '🔑 الخدمة رفضت الطلب ('+st+') — إن تكرر راسل الإدارة';
    }
    if(st===403){
      if(/signups|not allowed/i.test(msg)){return '⛔ التسجيل الجديد معطّل في لوحة السحابة — فعّل «Allow new users» من لوحة Supabase'}
      if(/captcha/i.test(msg)){return '🤖 الحماية (captcha) مفعّلة في لوحة السحابة — عطّلها من Authentication لإرسال الرمز'}
      return '⛔ الخدمة منعت الطلب (403) — إن تكرر راسل الإدارة';
    }
    if(st===500||st===501){
      if(/mail|smtp|send/i.test(msg)){return '📮 المستخدم أُنشئ لكن رسالة الرمز فشل إرسالها من قناة البريد — اطلب رمزًا بعد دقيقة أو استعمل «ادخل برابط الرسالة»'}
      return '☁️ خطأ داخلي في السحابة (500) — أعد المحاولة بعد لحظات';
    }
    if(st===502||st===503||st===504){return '☁️ السحابة تستيقظ من السبات — نعيد المحاولة تلقائيًا'}
  }catch(eA1){}
  if(/mail|smtp|send/i.test(msg)){return '📮 تعذر إرسال رسالة الرمز من قناة البريد — أعد المحاولة بعد دقيقة'}
  return (''+(msg||('HTTP '+st)));
}

function x116Post(path,body,bearer){
  var k=x52Keys();
  if(!k){return Promise.reject({code:'nokeys'})}
  var url=k.url+path;
  var tok=bearer||k.anon;
  return fetch(url,{
    method:'POST',
    headers:{'apikey':k.anon,'Authorization':'Bearer '+tok,'Content-Type':'application/json','Cache-Control':'no-store'},
    body:JSON.stringify(body||{}),
    cache:'no-store'
  }).then(function(r){
    return r.json().catch(function(){return {}}).then(function(j){
      return {ok:r.ok,status:r.status,json:j};
    });
  },function(e){
    throw {code:'network',message:(e&&e.message)||'',name:(e&&e.name)||''};
  });
}

function x116Health(){
  var k=x52Keys();
  if(!k){return Promise.resolve(false)}
  try{
    return fetch(k.url+'/auth/v1/health?apikey='+encodeURIComponent(k.anon),{method:'GET',cache:'no-store'})
      .then(function(r){return !!r.ok})
      .catch(function(){return false});
  }catch(eA2){return Promise.resolve(false)}
}

/* القناة الجديدة: إرسال رمز التحقق مع إعادات محاولة وتشخيص صادق */
function x116SendOtpGo(em,att){
  att=att||0;
  var k=x52Keys();
  if(!k){return false}
  try{AUTH.busy=true}catch(eA3){}
  try{if(att===0){X116.retry=0;X116.last=em}}catch(eA4){}
  try{if(att>0){toast('☁️ السحابة تستيقظ من السبات — نعيد المحاولة ('+(att+1)+'/3)')}}catch(eA5){}
  function fail(err,finalMsg){
    try{AUTH.busy=false}catch(eA6){}
    XAUTH18.errs={top:finalMsg};AUTH.errs={top:finalMsg};
    try{aErr('top',finalMsg)}catch(eA7){}
    try{xSound('error')}catch(eA8){}
    try{render()}catch(eA9){}
    try{console.warn('[x116] otp send failed',err)}catch(eA10){}
  }
  function retryable(st){return st===502||st===503||st===504||st===0}
  x116Post('/auth/v1/otp',{email:em,create_user:true}).then(function(res){
    if(res.ok){
      var j=res.json||{};
      var s=j.session||((j.access_token&&j.user)?j:null);
      if(s&&s.access_token&&s.user){
        try{
          USER.session={access_token:s.access_token,refresh_token:(s.refresh_token||''),token_type:'bearer',expires_at:Math.floor(new Date().getTime()/1000)+(s.expires_in||3600),user:s.user};
          x116SessSave();
        }catch(eA11){}
        try{AUTH.busy=false}catch(eA12){}
        toast('✅ تم الدخول مباشرة بلا رمز — وضع التأكيد التلقائي مفعّل لديك في لوحة السحابة');
        try{x52AfterVerify()}catch(eA13){}
        try{render()}catch(eA14){}
        return;
      }
      try{AUTH.busy=false;AUTH.tab='x44code';AUTH.sent=true;XAUTH18.step=1;XAUTH18.errs={};AUTH.errs={}}catch(eA15){}
      try{x116ShowCode(em)}catch(eA16){}
      try{toast('📩 أُرسل رمز التحقق إلى بريدك — الرمز رقم في آخر رسالة')}catch(eA17){}
      try{render()}catch(eA18){}
      return;
    }
    if(retryable(res.status)&&att<2){
      setTimeout(function(){x116SendOtpGo(em,att+1)},4000);
      return;
    }
    fail(res,x116ErrTxt(res.status,(res.json&&(res.json.msg||res.json.error_description||res.json.error||res.json.message))||('HTTP '+res.status)));
  },function(err){
    if(att<2){
      setTimeout(function(){x116SendOtpGo(em,att+1)},4000);
      return;
    }
    if(err&&err.code==='network'){
      if(typeof navigator!=='undefined'&&!navigator.onLine){fail(err,'📡 الجهاز يقول إن الإنترنت مقطوع فعليًا الآن — شغّل البيانات أو WiFi وأعد المحاولة');return}
      x116Health().then(function(alive){
        if(alive){fail(err,'🔎 خدمة التحقق حيّة لكن طلب الرمز لم يجتز الشبكة — أعد المحاولة، وإن تكرر جرّب 4G بدل WiFi أو العكس')}
        else{fail(err,'☁️ خدمة التحقق لا ترد من شبكتك حاليًا — انتظر دقيقة أو غيّر الشبكة (4G بدل WiFi أو العكس) ثم أعد المحاولة')}
      });
      return;
    }
    fail(err,'تعذر إرسال الرمز — أعد المحاولة');
  });
  return true;
}

/* شاشة الرمز تظهر حتى بدون مكتبة (نفس روح 52) */
function x116ShowCode(em){
  try{AUTH.email=em}catch(eA19){}
  try{XAUTH18.email=em}catch(eA20){}
  try{localStorage.setItem('x63_mail',em)}catch(eA21){}
}

/* القناة الفعالة فعليًا عند الضغط: غلاف 63 يحفظ البريد ثم يستدعينا */
try{
x52SendOtp=function(em){
  var k=x52Keys();
  if(!k){return false}
  x116SendOtpGo(em,0);
  return true;
};
}catch(eA22){}

/* زر إعادة الإرسال في شاشة الرمز */
try{
x44OtpSend=function(){
  try{
    var em=((''+(((gid('a-email')||{}).value)||'')).trim())||AUTH.email||XAUTH18.email||'';
    if(validEmail(em)){x116SendOtpGo(em,0);return}
  }catch(eA23){}
  try{return x116SendOtpGo((AUTH.email||XAUTH18.email||''),0)}catch(eA24){}
};
}catch(eA25){}

/* ================================================================
   116.ب جلوس الجلسة — حفظ واستعادة تلقائية + تجديد صامت
   ================================================================ */
function x116SessSave(){
  try{
    var s=USER.session;
    if(s&&s.access_token){
      localStorage.setItem('x116_sess',JSON.stringify({
        at:s.access_token,rt:s.refresh_token||'',exp:s.expires_at||0,
        uid:(s.user&&s.user.id)||'',mail:(s.user&&s.user.email)||''
      }));
    }
  }catch(eB0){}
}
function x116JwtExp(at){
  try{
    var p=(''+at).split('.');if(p.length<2){return 0}
    var b=p[1].replace(/-/g,'+').replace(/_/g,'/');
    while(b.length%4){b+='='}
    var j=decodeURIComponent(escape(atob(b)));
    var o=JSON.parse(j);
    return (o&&o.exp)||0;
  }catch(eB1){return 0}
}
function x116Restore(){
  try{
    if(USER.session&&USER.session.access_token){return}
    var raw=localStorage.getItem('x116_sess');
    if(!raw){return}
    var s=JSON.parse(raw);
    if(!s||!s.at){return}
    var now=Math.floor(new Date().getTime()/1000);
    var exp=s.exp||x116JwtExp(s.at);
    if(exp&&exp<now){return}
    USER.session={access_token:s.at,refresh_token:s.rt,token_type:'bearer',expires_at:exp,user:{id:s.uid,email:s.mail}};
    if(!s.uid){return}
    try{toast('أهلًا بعودتك — تمت إعادة الدخول تلقائيًا')}catch(eB2){}
    try{x52AfterVerify()}catch(eB3){}
  }catch(eB4){}
}
function x116Refresh(cb){
  try{
    var raw=localStorage.getItem('x116_sess');
    if(!raw){return}
    var s=JSON.parse(raw);
    if(!s||!s.rt){return}
    x116Post('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.rt}).then(function(res){
      if(res.ok&&res.json&&res.json.access_token){
        var j=res.json;
        try{
          USER.session={access_token:j.access_token,refresh_token:(j.refresh_token||s.rt),token_type:'bearer',expires_at:Math.floor(new Date().getTime()/1000)+(j.expires_in||3600),user:(j.user||{id:s.uid,email:s.mail})};
          x116SessSave();
        }catch(eB5){}
      }
      try{cb&&cb()}catch(eB6){}
    })['catch'](function(){try{cb&&cb()}catch(eB7){}});
  }catch(eB8){}
}
/* حفظ تلقائي عند كل تعيين جلسة ناجحة (بعد التحقق) */
try{
var __x116AV=x52AfterVerify;
x52AfterVerify=function(){x116SessSave();return __x116AV()};
}catch(eB9){}
/* مسح الجلسة عند الخروج */
try{
var __x116LO=logoutUser;
logoutUser=function(){
  try{localStorage.removeItem('x116_sess')}catch(eB10){}
  try{return __x116LO()}catch(eB11){}
};
}catch(eB12){}

/* ================================================================
   116.ج الأيقونات المرسومة — نظام موحد بلمسة ممتلئة للنشط
   ================================================================ */
try{
var I16={
  home:'<path d="M4 10.6 12 4.2l8 6.4"/><path d="M6.2 9.4V19a1.3 1.3 0 0 0 1.3 1.3h9a1.3 1.3 0 0 0 1.3-1.3V9.4"/><path data-f="1" d="M10.4 20.2v-4.6a1.6 1.6 0 0 1 3.2 0v4.6z"/>',
  grid:'<rect x="3.6" y="3.6" width="7.2" height="7.2" rx="2.2"/><rect x="13.2" y="3.6" width="7.2" height="7.2" rx="2.2" data-f="1"/><rect x="3.6" y="13.2" width="7.2" height="7.2" rx="2.2"/><rect x="13.2" y="13.2" width="7.2" height="7.2" rx="2.2"/>',
  chart:'<path d="M5.6 20v-6.6"/><path d="M12 20V5.2"/><path d="M18.4 20V9.6"/><path d="M3.4 20.6h17.2" opacity=".55"/>',
  user:'<circle cx="12" cy="8.2" r="3.7"/><path data-f="1" d="M5.2 20.3c.9-3.5 3.7-5.3 6.8-5.3s5.9 1.8 6.8 5.3z"/>',
  gear:'<circle cx="12" cy="12" r="3.1"/><circle cx="12" cy="12" r="7.1" opacity=".55"/><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.9 1.9M17.3 17.3l1.9 1.9M19.2 4.8l-1.9 1.9M6.7 17.3l-1.9 1.9" opacity=".8"/>',
  book:'<path data-f="1" d="M4.2 5.6c2.5-1.4 5.1-1.4 7.6 0v13.2c-2.5-1.4-5.1-1.4-7.6 0z"/><path d="M11.8 5.6c2.5-1.4 5.5-1.4 8 0v13.2c-2.5-1.4-5.5-1.4-8 0z"/>',
  atom:'<ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(28 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(-28 12 12)"/><circle data-f="1" cx="12" cy="12" r="1.7"/>',
  arrow:'<path d="M9.2 5.4 15.8 12l-6.6 6.6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.4v2.5M12 19.1v2.5M2.4 12h2.5M19.1 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
  moon:'<path d="M20.2 13.4A8.4 8.4 0 1 1 10.6 3.8a6.8 6.8 0 0 0 9.6 9.6z"/><circle data-f="1" cx="17" cy="6" r="1.1"/>',
  wand:'<path d="M4 20 15.4 8.6"/><path d="M14 5.6 18.4 10"/><path d="M19.8 3.4l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" data-f="1"/>',
  zap:'<path data-f="1" d="M13.2 2.4 5.4 13.6h5l-1.4 8 8.6-11.6h-5z"/>',
  search:'<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 21 21"/>'
};
var k16;for(k16 in I16){X17I[k16]=I16[k16]}
/* إعادة رسم الرسوم كاملة: وزن خط موحد 2 + شكل ممتلئ رقيق للنشط */
var __x116xi=xi;
xi=function(n,sz){
  sz=sz||18;
  var p=(X17I&&X17I[n])?X17I[n]:'';
  return '<svg class="x116ic" viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
};
}catch(eC0){}

/* ================================================================
   116.د سلّم طباعي + هوية علوية موحدة + تلميع شاشة الدخول
   ================================================================ */
try{
var __x116s=document.createElement('style');
__x116s.id='x116-style';
__x116s.textContent=
 /* أيقونات: الشكل الممتلئ يظهر بالنشط فقط كما في إنستغرام وتيليجرام */
 '.x116ic [data-f]{fill:currentColor;stroke:none;opacity:0;transition:opacity .25s}'+
 '.bnav-btn.bnav-on .x116ic [data-f]{opacity:.95}'+
 '.bnav-btn .x116ic{transition:transform .25s cubic-bezier(.34,1.56,.64,1)}'+
 '.bnav-btn.bnav-on .x116ic{transform:translateY(-1px) scale(1.06)}'+
 /* سلّم طباعي كامل */
 'html{font-size:16px;-webkit-text-size-adjust:100%}'+
 'body{font-size:15.5px;line-height:1.75;letter-spacing:.1px}'+
 'h1{font-size:clamp(26px,5.2vw,44px);font-weight:900;line-height:1.28;letter-spacing:-.2px}'+
 'h2{font-size:clamp(21px,4.2vw,31px);font-weight:900;line-height:1.35}'+
 'h3{font-size:19px;font-weight:800;line-height:1.45}'+
 'h4{font-size:16.5px;font-weight:800;line-height:1.5}'+
 'iframe,svg{vertical-align:middle}'+
 /* شاشة الدخول: لبنة عنوان وأقوى تدرج رسمي */
 '.auth-title{font-size:27px !important;font-weight:900 !important;letter-spacing:-.2px !important}'+
 '.auth-sub{font-size:14.5px !important;letter-spacing:.3px}'+
 '.auth-card{backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5)}'+
 '.steps-fill{background:linear-gradient(90deg,#35BDF2,#5C8AE6,#8B6CFF) !important}'+
 '.sb-warn{border-radius:14px;border:1px solid rgba(106,179,243,.35);background:rgba(106,179,243,.10);padding:10px 14px;font-size:13.5px}'+
 /* الخط الفاصل العلوي: هوية موحدة (يعوّض أي شريط عشوائي) */
 '#x116-rail{position:fixed;top:0;right:0;left:0;height:2.5px;z-index:900;pointer-events:none;background:linear-gradient(90deg,#8B6CFF,#5C8AE6,#35BDF2);opacity:.92}'+
 /* حقول: حجم 16 وقلم تركيز متوهج يمنع تكبير iOS ويعطي إحساس التطبيقات الكبرى */
 '.fld input,.fld select,.fld textarea,.inp{font-size:16px !important;border-radius:14px !important}'+
 '.fld input:focus,.fld select:focus,.fld textarea:focus,.inp:focus{outline:none;border-color:var(--cyan);box-shadow:0 0 0 3px rgba(53,189,242,.22),0 1px 8px rgba(53,189,242,.25)}'+
 /* أزرار: تدرج رسمي موحد مطابق للأزرار الكبرى */
 '.btn-primary{background:linear-gradient(135deg,#35BDF2,#5C8AE6 55%,#8B6CFF) !important;border:0 !important;font-weight:800 !important;letter-spacing:.2px}'+
 '.btn-primary:active{transform:scale(.97)}'+
 /* خطأ واضح ببطاقة نظيفة */
 '.auth-wrap p[style*="color: #e06c5a"],.a-err{border-radius:14px}'+
 /* نقاط الخطوة بالمنتصف تمامًا */
 '.steps-bar span{justify-content:center !important;align-items:center !important}'+
 /* الشريط السفلي: خط عناوين أنضف */
 '.bnav-btn span{font-size:12px;font-weight:800;letter-spacing:.15px}'+
 /* تمرير سماوي موحد */
 '*::-webkit-scrollbar{width:9px;height:9px}'+
 '*::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#35BDF2,#5C8AE6);border-radius:8px}'+
 '*::selection{background:rgba(53,189,242,.32)}';
(document.head||document.documentElement).appendChild(__x116s);
}catch(eD0){}

/* الخط الفاصل العلوي الرسمي */
try{
var rail=document.createElement('div');rail.id='x116-rail';rail.setAttribute('aria-hidden','true');
(document.body||document.documentElement).appendChild(rail);
}catch(eD1){}

/* مسحة فوقية: إخفاء أي شريط ملوّن عشوائي أعلى الشاشة (غير معروف المصدر) فلا يبقى سوى الخط الرسمي */
function x116Sweep(){
  try{
    var all=document.body?document.body.querySelectorAll('*'):[];
    for(var i=0;i<all.length;i++){
      var el=all[i];
      if(!el||el.id||!el.className||typeof el.className!=='string'){continue}
      if(el.getAttribute('data-x116-swept')){continue}
      if(el.offsetWidth===0&&el.offsetHeight===0){continue}
      var r=null;try{r=el.getBoundingClientRect()}catch(eD2){continue}
      if(!r||r.top>9||r.height>13||r.height<=0){continue}
      var cs=null;try{cs=getComputedStyle(el)}catch(eD3){continue}
      if(!/gradient/i.test(cs.backgroundImage||'')){continue}
      if(/bnav|toast|readbar|readfill|boot|veil/.test(el.className)){continue}
      el.setAttribute('data-x116-swept','1');
      el.setAttribute('data-x116-hidden',el.className);
      el.style.setProperty('display','none','important');
    }
  }catch(eD4){}
}
try{setTimeout(x116Sweep,900)}catch(eD5){}
try{setTimeout(x116Sweep,2600)}catch(eD6){}
try{
var __x116R16=render;
render=function(){try{var out=__x116R16();setTimeout(x116Sweep,80);return out}catch(eD7){return __x116R16()}};
}catch(eD8){}

/* إقلاع الطبقة: استعادة الجلسة بعد تشغيل التطبيق */
try{
window.x116Restore=x116Restore;window.x116SessSave=x116SessSave;window.x116Sweep=x116Sweep;window.x116SendOtpGo=x116SendOtpGo;
}catch(eE9){}

try{
var prevBoot116=null;
try{prevBoot116=(typeof boot==='function')?boot:null}catch(eE0){}
var wrappedBoot116=function(){try{if(prevBoot116){prevBoot116()}}catch(eE1){}try{setTimeout(x116Restore,400)}catch(eE2){}try{setInterval(function(){try{if(USER.session&&USER.session.access_token){x116SessSave()}}catch(eE3){}},60000)}catch(eE4){}};
try{boot=wrappedBoot116}catch(eE5){try{window.boot=wrappedBoot116}catch(eE6){}}
}catch(eE7){}

/* غلاف أخير على إعلان الإصدار داخل الواجهة (آخر تعريف يفوز) */
try{window.x116t=true}catch(eE8){}

})();

/* ===== 13/21 — المصدر: js/109l-ver117.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — طبقة الإصدار 117.0 (js/109l-ver117.js)
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem)
   117.أ — نقاء الرابط: تنضيف وتصحيح رابط السحابة المخزَّن (الجذر
           المؤكد: إعداد قديم مخزّن في جهاز المالك يحمل رابطًا ناقص
           الصيغة فيتعطل كل اتصال رغم أن الخادم يصل من نفس الشبكة).
   117.ب — دورة قنوات: فحص كل الروابط المرشحة عند الإقلاع واختيار
           أول قناة حيّة، وإعادة الفحص كل 5 دقائق وعند استيقاظ الشاشة.
   117.ج — تشخيص صادق دقيق: كل رسالة فشل تقول السبب الحرفي (رابط
           سيئ الصيغة / جهاز بلا إنترنت / خادم لا يرد من الشبكة).
   ES5 فقط — آخر تعريف للدالة يفوز — لا مساس بالوظائف أو المفاتيح.
   ================================================================ */
;(function(){
'use strict';

/* ---------- ميتاداتا الإصدار ---------- */
try{
APP_META.ver='117.0';APP_META.date='2026-11-23';APP_META.lastUpdate='2026-11-23';
APP_META.notes='الإصدار 117 — نقاء الرابط ودورة القنوات: تنظيف تلقائي لأي رابط خاطئ الصيغة مخزّن في إعداداتك القديمة كان يعطّل التسجيل رغم أن الخادم سليم، ودوران تلقائي على القناة الأولى الحيّة (الرابط الرسمي ثم أي بدائل)، وإعادة فحص كل 5 دقائق وعند استيقاظ الشاشة، مع رسائل فشل تقول السبب الحرفي بدقة (رابط سيئ / جهاز بلا إنترنت / خادم لا يرد من شبكتك).';
}catch(eM0){try{APP_META.ver='117.0'}catch(eM0b){}}
try{
if(APP_META.changelog&&APP_META.changelog.unshift){
  var h117=false;for(var ci=0;ci<APP_META.changelog.length;ci++){try{if((''+(APP_META.changelog[ci].ver||''))==='117.0'){h117=true;break}}catch(ec0){}}
  if(!h117){APP_META.changelog.unshift({ver:'117.0',date:'2026-11-23',notes:'نقاء رابط السحابة تلقائيًا + دورة قنوات بديلة + تشخيص حرفي للفشل'});}
}
}catch(eM1){}

function fallbackNews18(){
  return [{title:'الإصدار 117 — نقاء الرابط ودورة القنوات',
    body:'تنضيف تلقائي لأي رابط خاطئ الصيغة من الإعدادات القديمة كان يعطّل التسجيل، ودوران على أول قناة حيّة مع إعادة فحص دورية، ورسائل فشل بالسبب الحرفي.',
    date:APP_META.date}];
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

var X117={best:null,probed:false};
try{window.X117=X117}catch(eA0){}

/* ---------- 117.أ نقاء الرابط ---------- */
function x117NormUrl(u){
  u=(''+(u||'')).trim().replace(/\s+/g,'');
  if(!u){return ''}
  if(!/^https?:\/\//i.test(u)){
    if(/^\/\//.test(u)){u='https:'+u}else{u='https://'+u}
  }
  u=u.replace(/\/rest\/v1.*$/i,'');
  u=u.replace(/\/+$/,'');
  return u;
}
function x117Valid(u,a){
  if(!u||!a){return false}
  if(u.indexOf('.')<0||u.length<12){return false}
  try{var U=new URL(u);return !!U.hostname&&U.hostname.indexOf('.')>-1}catch(e){return false}
}
function x117Cands(){
  var out=[],i;
  try{
    if(typeof SB_CFG!=='undefined'&&SB_CFG&&SB_CFG.url&&SB_CFG.anon){
      out.push({url:x117NormUrl(SB_CFG.url),anon:(''+SB_CFG.anon).trim(),src:'admin'});
    }
  }catch(eB1){}
  try{
    if(typeof X_KEYS!=='undefined'&&X_KEYS&&X_KEYS.sb&&X_KEYS.sb.url&&X_KEYS.sb.anon){
      out.push({url:x117NormUrl(X_KEYS.sb.url),anon:(''+X_KEYS.sb.anon).trim(),src:'keys'});
    }
  }catch(eB2){}
  try{
    if(typeof X49_SB_DEF!=='undefined'&&X49_SB_DEF&&X49_SB_DEF.url&&X49_SB_DEF.anon){
      out.push({url:x117NormUrl(X49_SB_DEF.url),anon:(''+X49_SB_DEF.anon).trim(),src:'def'});
    }
  }catch(eB3){}
  var seen={},uni=[];
  for(i=0;i<out.length;i++){
    var k=out[i].url+'|'+out[i].anon;
    if(!seen[k]&&x117Valid(out[i].url,out[i].anon)){seen[k]=1;uni.push(out[i])}
  }
  return uni;
}
function x117Pick(){
  var c=x117Cands();
  if(!c.length){X117.best=null;return null}
  if(!X117.best){X117.best=c[0];return X117.best}
  for(var i=0;i<c.length;i++){if(c[i].url===X117.best.url&&c[i].anon===X117.best.anon){return X117.best}}
  /* الرابط الأفضل مخزّن لم يعد في القائمة (أُزيل) — اقفل على الأول الصالح */
  X117.best=c[0];
  return X117.best;
}
/* القناة الفعالة لكل طبقات التحقق (52/61/62/63/109k تقرأها عند كل استعمال) */
try{
  var __x117KeyFn=function(){
    var b=x117Pick();
    if(b&&x117Valid(b.url,b.anon)){return {url:b.url,anon:b.anon}}
    return null;
  };
  try{x52Keys=__x117KeyFn}catch(eC1){}
  window.x52Keys=__x117KeyFn;
}catch(eC2){}

/* ---------- 117.ب دورة القنوات ---------- */
function x117ProbeOne(c){
  return new Promise(function(res){
    var done=false;
    var to=setTimeout(function(){if(!done){done=true;res(false)}},6000);
    try{
      fetch(c.url+'/auth/v1/health?apikey='+encodeURIComponent(c.anon),{method:'GET',cache:'no-store'})
        .then(function(r){if(!done){done=true;clearTimeout(to);res(!!r.ok)}},function(){if(!done){done=true;clearTimeout(to);res(false)}});
    }catch(eD1){if(!done){done=true;clearTimeout(to);res(false)}}
  });
}
function x117Cycle(){
  var c=x117Cands().slice(0,3);
  if(!c.length){X117.probed=true;return}
  var i=0;
  function next(){
    if(i>=c.length){
      if(!X117.probed){X117.probed=true;try{toast('🔎 لم تجد منصة X قناة تسجيل عاملة على شبكتك الآن — التسجيل سيعمل لحظة عودة الاتصال بالخادم')}catch(eD2){}}
      return;
    }
    var cand=c[i];i++;
    x117ProbeOne(cand).then(function(ok){
      if(ok){
        var wasBad=(!X117.best)||(X117.best.url!==cand.url);
        var wasSelfHeal=wasBad&&X117.probed;
        X117.best=cand;
        try{localStorage.setItem('x117_best',JSON.stringify({url:cand.url,anon:cand.anon}))}catch(eD3){}
        if(wasSelfHeal){try{toast('✅ ربطنا التسجيل بقناة مباشرة مؤكدة — جرّب الزر من جديد')}catch(eD4){}}
        X117.probed=true;
        return;
      }
      next();
    },next);
  }
  next();
}
try{
try{var saved=JSON.parse(localStorage.getItem('x117_best')||'null');if(saved&&saved.url&&saved.anon){if(x117Valid(saved.url,saved.anon)){X117.best={url:saved.url,anon:saved.anon,src:'saved'}}}}catch(eD5){}
setTimeout(x117Cycle,700);
setInterval(function(){try{x117Cycle()}catch(eD6){}},300000);
try{document.addEventListener('visibilitychange',function(){try{if(document.visibilityState==='visible'){x117Cycle()}}catch(eD7){}})}catch(eD8){}
}catch(eD9){}

/* مسحة علاجية: إعداد لوحة قديم برابط سيئ لا يُترك يعترض — مسح مرة واحدة إن كان سيئ الصيغة */
try{
setTimeout(function(){
  try{
    var raw=localStorage.getItem('x30_admin_cfg');
    if(!raw){return}
    var cfg=JSON.parse(raw);
    if(cfg&&cfg.url&&!x117Valid(x117NormUrl(cfg.url),(cfg.anon||'').trim())){
      localStorage.removeItem('x30_admin_cfg');
      toast('🧹 مسحنا إعداد سحابة قديمًا خاطئ الصيغة كان يعطّل التسجيل — جرّب الزر الآن');
    }
  }catch(eE1){}
},1500);
}catch(eE2){}

/* ---------- 117.ج ميتاداتا الأخيرة ---------- */
try{window.x117t=true}catch(eF1){}

})();

/* ===== 14/21 — المصدر: js/109m-ver118.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — طبقة الإصدار 118.0 (js/109m-ver118.js)
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem)
   118.أ — تثبيت رقم الإصدار بعد الإقلاع: الجذر المكتشف أن سلسلة
           أغلفة الإقلاع القديمة كانت تعيد كتابة الرقم إلى 114.0
           كآخر كلمة، فتبدو لوحة «إصدار جديد متوفر» أبدية رغم
           أن كل ملفات 117 موجودة فعلاً في المستودع (تحقق حي).
   118.ب — صدق بطاقة التشخيص: فشل تحديث عامل الخدمة بسبب ذاكرة
           جوجل المؤقتة ليست عطلًا في المنصة — تُهذَّب برسالة
           هادئة وإعادة محاولة تلقائية صامتة بلا بطاقة حمراء.
   118.ج — حدة الرسوم: منع أي تقطيع أو تنقّط في الأيقونات
           والحروف والصور على الشاشات المختلفة.
   ES5 فقط — آخر تعريف للدالة يفوز — لا مساس بjs/00-keys.js.
   ================================================================ */
;(function(){
'use strict';

/* ---------- ميتاداتا الإصدار ---------- */
try{
APP_META.ver='118.0';APP_META.date='2026-11-23';APP_META.lastUpdate='2026-11-23';
APP_META.notes='الإصدار 118 — تثبيت رقم الإصدار بعد الإقلاع (نهاية لوحة «إصدار جديد متوفر» الأبدية رغم اكتمال التحديث)، وتهذيب بطاقة التشخيص: فشل تحديث عامل الخدمة بسبب ذاكرة جوجل المؤقتة صار رسالة هادئة وإعادة محاولة تلقائية بدل البطاقة الحمراء، وحدة الرسوم: بلا أي تقطيع في الأيقونات والحروف والصور.';
}catch(eM0){try{APP_META.ver='118.0'}catch(eM0b){}}
try{
if(APP_META.changelog&&APP_META.changelog.unshift){
  var h118=false;for(var ci=0;ci<APP_META.changelog.length;ci++){try{if((''+(APP_META.changelog[ci].ver||''))==='118.0'){h118=true;break}}catch(ec0){}}
  if(!h118){APP_META.changelog.unshift({ver:'118.0',date:'2026-11-23',notes:'تثبيت رقم الإصدار بعد الإقلاع + تهذيب بطاقة التشخيص + وحدة الرسوم'});}
}
}catch(eM1){}

function fallbackNews18(){
  return [{title:'الإصدار 118 — الرقم الصحيح والرسوم الحادة',
    body:'رقم الإصدار يثبت بعد الإقلاع فتختفي لوحة التحديث الأبدية، وفشل تحديث الخلفية المؤقت يصير رسالة هادئة بإعادة محاولة تلقائية، والرسوم بلا أي تقطيع.',
    date:APP_META.date}];
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 118.أ تثبيت رقم الإصدار بعد الإقلاع ---------- */
var V118='118.0';
function x118PinVer(){
  try{if(window.x1vn(V118)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V118;APP_META.date='2026-11-23'}}catch(eP1){}
}
var prevBoot118=null;
try{prevBoot118=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot118=function(){
  try{if(prevBoot118){prevBoot118()}}catch(eB1){}
  x118PinVer();
  /* أعِد التثبيت بعد كل الجمل المؤجلة القديمة — أكبر تأخير معروف 4 ثوان */
  try{setTimeout(x118PinVer,400)}catch(eB2){}
  try{setTimeout(x118PinVer,1500)}catch(eB3){}
  try{setTimeout(x118PinVer,4000)}catch(eB4){}
};
try{window.boot=wrappedBoot118}catch(eB5){try{boot=wrappedBoot118}catch(eB6){}}

/* ---------- 118.ب تهذيب بطاقة التشخيص ---------- */
var X118={swN:0,swT:0};
try{window.X118=X118}catch(eA0){}

function x118SwQuiet(){
  try{
    X118.swN++;
    if(X118.swN===1){
      try{toast('⚙️ تحديث الخلفية وقف مؤقتًا بسبب ذاكرة جوجل المؤقتة. سنجرب تلقائيًا ولا خطوة منك — المنصة نفسها تعمل بلا أي تأثر')}catch(eN1){}
    }
  }catch(eN0){}
  /* إعادة محاولة تحديث صامتة بريد خاطئ مضمونة — حتى 15 محاولة كل دقيقة */
  function tryUpd(){
    try{
      X118.swT++;
      if(X118.swT>15){return}
      navigator.serviceWorker.getRegistrations().then(function(rs){
        for(var i=0;i<rs.length;i++){
          try{
            var p=rs[i].update();
            if(p&&typeof p['catch']==='function'){p['catch'](function(){})}
          }catch(eU1){}
        }
      })['catch'](function(){});
    }catch(eU0){}
    try{setTimeout(tryUpd,60000)}catch(eU2){}
  }
  tryUpd();
}
try{
var __x118Diag=window.__xDiag;
window.__xDiag=function(m){
  m=(''+(m||''));
  if(m.indexOf('ServiceWorker')>=0&&(m.indexOf('Failed to')>=0||m.indexOf('unknown error')>=0||m.indexOf('fetching the script')>=0)){
    x118SwQuiet();
    return;
  }
  if(__x118Diag){try{return __x118Diag(m)}catch(eD1){}}
};
try{window.__xDiagRef=window.__xDiag}catch(eD2){}
}catch(eD3){}

/* ---------- 118.ج حدة الرسوم: لا تقطيع ولا تنقيط ---------- */
try{
var __x118s=document.createElement('style');
__x118s.id='x118-style';
__x118s.textContent=
 /* الرسوم: حواف مدورة وعرض خط ثابت ومحكوم */
 'svg[viewBox="0 0 24 24"]{shape-rendering:geometricPrecision}'+
 'svg *{stroke-linecap:round!important;stroke-linejoin:round!important;stroke-dasharray:0!important}'+
 '.x116ic{stroke-width:2!important;color:inherit}'+
 /* الصور والفيديو: عرض ناعم بلا أي تنقيط بحسب دقة الشاشة */
 'img,video{image-rendering:auto;-ms-interpolation-mode:bicubic}'+
 /* الحروف: امتلاء الخط بلا تقطيع على كل المتصفحات */
 'body{-webkit-font-smoothing:antialiased!important;-moz-osx-font-smoothing:grayscale!important;text-rendering:optimizeLegibility!important}'+
 /* بطاقة التشخيص: بلون المنصة الهادئ بدل الأحمر الصارخ */
 '#xdiag{background:linear-gradient(165deg,#12202F,#0D1625)!important;border-bottom:1px solid rgba(53,189,242,.4)!important;font-family:inherit!important;box-shadow:0 10px 30px rgba(0,0,0,.4)!important}'+
 '#xdiag button{border-radius:10px!important}';
(document.head||document.documentElement).appendChild(__x118s);
}catch(eD0){}

/* ---------- ميتاداتا الأخيرة ---------- */
try{window.x118t=true}catch(eF1){}

})();

/* ===== 15/21 — المصدر: js/109n-ver119.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — طبقة الإصدار 119.0 (js/109n-ver119.js)
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem)
   «الحركة العالمية»: سباق تيليجرام وأنستقرام في التفاصيل الحية
   119.أ — انتقال شاشات: كل صفحة تدخل بحركة صعود ناعمة واحدة
   119.ب — دخول متدرج (stagger): البطاقات والصفوف تظهر تباعًا
   119.ج — مؤشر تبويب منزلق مضيء يطير بين الأزرار (تيليجرام)
   119.د — توهج زر رئيسي متحرك + حلقة شعار تدور ببطء (أنستقرام)
   119.هـ — احترام كامل لوضع الهدوء (x99-off / reduced-motion / XCFG.motion)
   ES5 فقط — آخر تعريف يفوز — لا مساس بjs/00-keys.js.
   ================================================================ */
;(function(){
'use strict';

/* ---------- ميتاداتا الإصدار ---------- */
try{
APP_META.ver='119.0';APP_META.date='2026-11-23';APP_META.lastUpdate='2026-11-23';
APP_META.notes='الإصدار 119 — الحركة العالمية: انتقال شاشات ناعم، ودخول متدرج للبطاقات والصفوف، ومؤشر تبويب منزلق مضيء يطير بين الأزرار، وتوهج زر متحرك وحلقة شعار دوارة، مع احترام وضع الهدوء وتقليل الحركة بالكامل.';
}catch(eM0){try{APP_META.ver='119.0'}catch(eM0b){}}
try{
if(APP_META.changelog&&APP_META.changelog.unshift){
  var h119=false;for(var ci=0;ci<APP_META.changelog.length;ci++){try{if((''+(APP_META.changelog[ci].ver||''))==='119.0'){h119=true;break}}catch(ec0){}}
  if(!h119){APP_META.changelog.unshift({ver:'119.0',date:'2026-11-23',notes:'الحركة العالمية: انتقالات الشاشات + مؤشر التبويب المنزلق + الدخول المتدرج + التوهجات الحية'});}
}
}catch(eM1){}

function fallbackNews18(){
  return [{title:'الإصدار 119 — الحركة العالمية',
    body:'انتقال شاشات ناعم، مؤشر تبويب يطير بين الأزرار، بطاقات تدخل تباعًا، وتوهجات حية — بأسلوب تطبيقات العالم الكبرى، مع احترام وضع الهدوء.',
    date:APP_META.date}];
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 119.أ/ب/د/هـ عقدة الأسلوب ---------- */
try{
var __x119s=document.createElement('style');
__x119s.id='x119-style';
__x119s.textContent=
 'html.x119-calm *{animation:none!important;transition:none!important}'+
 '@keyframes x119scr{from{opacity:0;transform:translateY(14px) scale(.995)}to{opacity:1;transform:none}}'+
 '#app > *{animation:x119scr .34s cubic-bezier(.22,.9,.28,1) both}'+
 '@media (prefers-reduced-motion:reduce){#app > *{animation:none!important}}'+
 '@keyframes x119up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
 '.x51-row,.x66-card,.pv98{animation:x119up .4s cubic-bezier(.2,.9,.3,1) both}'+
 '.x51-row:nth-child(1),.x66-card:nth-child(1){animation-delay:.02s}'+
 '.x51-row:nth-child(2),.x66-card:nth-child(2){animation-delay:.06s}'+
 '.x51-row:nth-child(3),.x66-card:nth-child(3){animation-delay:.10s}'+
 '.x51-row:nth-child(4),.x66-card:nth-child(4){animation-delay:.14s}'+
 '.x51-row:nth-child(5),.x66-card:nth-child(5){animation-delay:.18s}'+
 '.x51-row:nth-child(6),.x66-card:nth-child(6){animation-delay:.22s}'+
 '@media (prefers-reduced-motion:reduce){.x51-row,.x66-card,.pv98{animation:none!important}}'+
 '.bnav{position:relative!important}'+
 '#x119-pill{position:absolute;bottom:5px;left:0;height:3px;width:48px;border-radius:4px;'+
 'background:linear-gradient(90deg,#35BDF2,#8B6CFF);box-shadow:0 0 14px rgba(53,189,242,.85);'+
 'transition:transform .32s cubic-bezier(.34,1.35,.5,1),width .32s ease;pointer-events:none;z-index:5}'+
 'body:not(.x119-pill-ready) #x119-pill{transition:none}'+
 'html.x119-pill-on .bnav .x97line{display:none!important}'+
 '@keyframes x119glow{0%,100%{box-shadow:0 6px 20px rgba(53,189,242,.30)}50%{box-shadow:0 8px 30px rgba(139,108,255,.48)}}'+
 '.btn-primary{animation:x119glow 3.6s ease-in-out infinite}'+
 '@media (prefers-reduced-motion:reduce){.btn-primary{animation:none!important}}'+
 '@keyframes x119spin{to{transform:rotate(360deg)}}'+
 '.x54-authlogo::before,#x97avc::before{content:"";position:absolute;inset:-3px;border-radius:inherit;'+
 'background:conic-gradient(from 0deg,#35BDF2,#8B6CFF,#5C8AE6,#35BDF2);z-index:-1;'+
 'animation:x119spin 7s linear infinite;opacity:.85}'+
 '.x54-authlogo,#x97avc{position:relative!important;overflow:visible!important}'+
 '@media (prefers-reduced-motion:reduce){.x54-authlogo::before,#x97avc::before{animation:none!important}}';
(document.head||document.documentElement).appendChild(__x119s);
}catch(eS0){}

/* ---------- 119.ج محرك المؤشر المنزلق ---------- */
var X119={pillOk:false,init:false};
try{window.X119=X119}catch(eA0){}

function x119Pill(){
  try{
    var nav=document.querySelector('.bnav');
    if(!nav){return}
    var on=nav.querySelector('.bnav-btn.bnav-on')||nav.querySelector('.bnav-on');
    var pill=document.getElementById('x119-pill');
    if(!on){
      if(pill){pill.style.opacity='0'}
      return;
    }
    if(!pill){
      pill=document.createElement('div');
      pill.id='x119-pill';
      nav.appendChild(pill);
      document.body.className=(' '+document.body.className+' ').indexOf(' x119-pill-ready ')<0
        ? document.body.className+=' x119-pill-ready' : 0;
    }
    var r=on.getBoundingClientRect();
    var nr=nav.getBoundingClientRect();
    if(r.width>0&&nr.width>0){
      pill.style.width=r.width+'px';
      pill.style.transform='translateX('+(r.left-nr.left)+'px)';pill.style.left='0';
      pill.style.right='auto';
      pill.style.opacity='1';
      X119.pillOk=true;
      document.documentElement.className+=' x119-pill-on';
    }
  }catch(eB0){}
}

function x119Init(){
  try{
    if(X119.init){return}
    X119.init=true;
    try{x119Pill()}catch(eI0){}
    try{
      if(typeof MutationObserver==='function'){
        var mo=new MutationObserver(function(){try{x119Pill()}catch(eI1){}});
        mo.observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
      }
    }catch(eI2){}
    try{
      document.addEventListener('click',function(e2){
        try{
          var t=e2.target;
          while(t&&t!==document.body){
            if(t.className&&(' '+t.className+' ').indexOf(' bnav-btn ')>=0){setTimeout(x119Pill,30);break}
            t=t.parentNode;
          }
        }catch(eI3){}
      },true);
    }catch(eI4){}
    try{window.addEventListener('resize',function(){try{x119Pill()}catch(eI5){}})}catch(eI6){}
    try{setInterval(function(){try{x119Pill()}catch(eI7){}},1500)}catch(eI8){}
  }catch(eI9){}
}

function x119CalmApply(){
  try{
    var calm=false;
    try{if(typeof XCFG!=='undefined'&&XCFG&&XCFG.motion===false){calm=true}}catch(eC0){}
    try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){calm=true}}catch(eC1){}
    try{if(document.documentElement.className.indexOf('x99-off')>=0){calm=true}}catch(eC2){}
    try{if(calm){document.documentElement.className+=' x119-calm'}}catch(eC3){}
  }catch(eC4){}
}

/* ---------- تثبيت رقم الإصدار بعد الإقلاع (أسلوب 118) + الإقلاع البدئي ---------- */
var V119='119.0';
function x119PinVer(){try{if(window.x1vn(V119)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V119;APP_META.date='2026-11-23'}}catch(eP1){}}
var prevBoot119=null;
try{prevBoot119=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot119=function(){
  try{if(prevBoot119){prevBoot119()}}catch(eB1){}
  x119PinVer();
  try{setTimeout(x119PinVer,400)}catch(eB2){}
  try{setTimeout(x119PinVer,1500)}catch(eB3){}
  try{setTimeout(x119PinVer,4000)}catch(eB4){}
  x119CalmApply();
  try{setTimeout(x119Init,150)}catch(eB5){}
};
try{window.boot=wrappedBoot119}catch(eB5){try{boot=wrappedBoot119}catch(eB6){}}

/* ---------- ميتاداتا الأخيرة ---------- */
try{window.x119t=true}catch(eF1){}

})();

/* ===== 16/21 — المصدر: js/109o-ver120.js (كما هو حرفيًا) ===== */
/* ================================================================
   منصة X التعليمية — طبقة الإصدار 120.0 (js/109o-ver120.js)
   © 2026 مؤسسة X.HAK (HAMMOUALI Kacem)
   «التسوية»: إصلاح العيوب الخمسة بلمسات من لقطات المالك
   120.أ — نصوص عربية + لاتينية مكسورة (bidi): تُلف الدوال
           اللاتينية بترم LRM فتعطف يمينًا/يسارًا كما يجب
   120.ب — الأزرار العائمة: سهم «>» الذي يغطي المحتوى يُنزَع،
           وزر «↑» يستلم المكان المنضبط أسفل يسار
   120.ج — الخط المنزلق: نسخة أثبت تقيس offsetLeft لا إحداثيا
           الشاشة (مضادة للتشويش أثناء حركات الدخول)
   120.د — بطاقات الخدمات: شبكة عمودين منتظمة
   ES5 فقط — آخر تعريف يفوز — لا مساس بjs/00-keys.js.
   ================================================================ */
;(function(){
'use strict';

/* ---------- ميتاداتا الإصدار ---------- */
try{
APP_META.ver='120.0';APP_META.date='2026-11-23';APP_META.lastUpdate='2026-11-23';
APP_META.notes='الإصدار 120 — التسوية: زر «>» العائم الذي يغطي المحتوى نُزع، وزر «↑» بمكانه المنضبط، ونصوص «عن المؤسسة» مختلطة عربي/لاتيني صارت بترتيب سليم، والخط المنزلق في الشريط السفلي أثبت بالمليمتر، وبطاقات الخدمات بشبكة عمودين منتظمة.';
}catch(eM0){try{APP_META.ver='120.0'}catch(eM0b){}}
try{
if(APP_META.changelog&&APP_META.changelog.unshift){
  var h120=false;for(var ci=0;ci<APP_META.changelog.length;ci++){try{if((''+(APP_META.changelog[ci].ver||''))==='120.0'){h120=true;break}}catch(ec0){}}
  if(!h120){APP_META.changelog.unshift({ver:'120.0',date:'2026-11-23',notes:'التسوية: نزع زر العوائق + إصلاح النصوص المختلطة + ثبات الخط المنزلق + شبكة الخدمات'});}
}
}catch(eM1){}

function fallbackNews18(){
  return [{title:'الإصدار 120 — التسوية',
    body:'نزع الزر الذي يغطي المحتوى، ترتيب النصوص العربية الممزوجة باللاتينية، خط تبويب أثبت، وشبكة خدمات منتظمة.',
    date:APP_META.date}];
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 120.هـ عقدة الأسلوب ---------- */
try{
var __x120s=document.createElement('style');
__x120s.id='x120-style';
__x120s.textContent=
 /* 120.ج الخط المنزلق الأثبت: يحل محل 119 */
 '#x119-pill{display:none!important}'+
 '.bnav{position:relative!important}'+
 '#x120-pill{position:absolute;bottom:5px;height:3px;border-radius:4px;'+
 'background:linear-gradient(90deg,#35BDF2,#8B6CFF);box-shadow:0 0 14px rgba(53,189,242,.85);'+
 'transition:left .30s ease,width .30s ease;pointer-events:none;z-index:6;left:0;width:48px}'+
 /* 120.د شبكة الخدمات المنتظمة */
 '.pv98{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;text-align:right}'+
 /* 120.أ النصوص المختلطة: العزل يحمي القوس والسطر */
 '.x120-bidi{unicode-bidi:isolate}';
(document.head||document.documentElement).appendChild(__x120s);
}catch(eS0){}

/* ---------- 120.أ مصلح النصوص المختلطة ---------- */
function x120BidiOne(t){
  try{
    if(!t||t.length<4){return null}
    if(t.indexOf('\u200E')>=0){return null}
    var Q0=/[\u0600-\u06FF]/.test(t),Q1=/[A-Za-z0-9]{2,}/.test(t);
    if(!Q0||!Q1){return null}
    return t.replace(/\(?[A-Za-z][A-Za-z0-9.\-_.&\/ ]*\)?/g, function(seg){
      return '\u200E'+seg+'\u200E';
    });
  }catch(e){return null}
}
var X120={bidiHits:0,fabHidden:0,pillOk:false,init:false};
try{window.X120=X120}catch(eA0){}

function x120FixBidi(root){
  try{
    if(!document.createTreeWalker){return}
    var wr=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
    var n=wr.nextNode(),guard=0;
    while(n&&guard<150){
      guard++;
      var nv=x120BidiOne(n.nodeValue);
      if(nv!==null&&nv!==n.nodeValue){n.nodeValue=nv;X120.bidiHits++}
      n=wr.nextNode();
    }
  }catch(eB0){}
}

/* ---------- 120.ب زراريات عائمة: نزع العائق وترتيب المفيد ---------- */
function x120FabSweep(){
  try{
    var lvl1=document.body.children;
    var el,cs,txt,inner,k;
    for(var i=0;i<lvl1.length;i++){
      el=lvl1[i];
      try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
      txt=(el.textContent||'').trim();
      var isChat=((' '+el.className+' ').indexOf(' bnav ')>=0)||(el.id&&el.id.indexOf('xdiag')===0);
      if(isChat){continue}
      if(cs&&cs.position==='fixed'){
        if(txt==='↑'||txt==='⬆'){
          try{
            el.style.left='14px';el.style.right='auto';
            el.style.bottom='calc(88px + env(safe-area-inset-bottom,0px))';
            el.style.width='50px';el.style.height='50px';
            el.style.zIndex='2147483000';
          }catch(eF1){}
        }else if(txt==='>'||txt==='›'||txt==='▶'||txt==='➤'||txt==='❯'){
          try{el.style.display='none';X120.fabHidden++}catch(eF2){}
        }
      }
      for(k=0;k<el.children.length;k++){
        try{
          inner=el.children[k];
          var cs2=window.getComputedStyle(inner);
          var txt2=(inner.textContent||'').trim();
          if(cs2&&cs2.position==='fixed'&&!isChat){
            if(txt2==='↑'){try{inner.style.left='14px';inner.style.right='auto';inner.style.bottom='calc(88px + env(safe-area-inset-bottom,0px))'}catch(eF3){}}
            else if(txt2==='>'||txt2==='›'||txt2==='▶'||txt2==='➤'||txt2==='❯'){try{inner.style.display='none';X120.fabHidden++}catch(eF4){}}
          }
        }catch(eF5){}
      }
    }
  }catch(eB1){}
}

/* ---------- 120.ج الخط المنزلق الأثبت ---------- */
function x120Pill(){
  try{
    var nav=document.querySelector('.bnav');
    if(!nav){return}
    var on=nav.querySelector('.bnav-btn.bnav-on')||nav.querySelector('.bnav-on');
    var pill=document.getElementById('x120-pill');
    if(!on){
      if(pill){pill.style.opacity='0'}
      return;
    }
    if(!pill){
      pill=document.createElement('div');
      pill.id='x120-pill';
      nav.appendChild(pill);
    }
    var Q2=on.offsetLeft,Q3=on.offsetWidth;
    if(Q2>=0&&Q3>0){
      pill.style.left=Q2+'px';
      pill.style.width=Q3+'px';
      pill.style.opacity='1';
      X120.pillOk=true;
    }
  }catch(eB2){}
}

/* ---------- حلقة الصيانة: بعد كل رسم إعادة كاملة ---------- */
var X120Dirty=false;
try{
  if(typeof MutationObserver==='function'){
    var mo120=new MutationObserver(function(){X120Dirty=true});
    mo120.observe(document.documentElement,{childList:true,subtree:true});
  }
}catch(eO0){}

function x120Tick(){
  try{
    if(!X120Dirty){return}
    X120Dirty=false;
    x120FixBidi(document.getElementById('app')||document.body);
    x120FabSweep();
    x120Pill();
  }catch(eB3){}
}
function x120Init(){
  try{
    if(X120.init){return}
    X120.init=true;
    X120Dirty=true;
    try{setInterval(function(){try{x120Tick()}catch(eT0){}},1200)}catch(eT1){}
    try{x120Tick()}catch(eT2){}
  }catch(eT3){}
}

/* ---------- تثبيت رقم الإصدار + الإقلاع البدئي (أسلوب 118/119) ---------- */
var V120='120.0';
function x120PinVer(){try{if(window.x1vn(V120)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V120;APP_META.date='2026-11-23'}}catch(eP1){}}
var prevBoot120=null;
try{prevBoot120=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot120=function(){
  try{if(prevBoot120){prevBoot120()}}catch(eB1){}
  x120PinVer();
  try{setTimeout(x120PinVer,400)}catch(eB2){}
  try{setTimeout(x120PinVer,1500)}catch(eB3){}
  try{setTimeout(x120PinVer,4000)}catch(eB4){}
  x120CalmApply120();
  try{setTimeout(x120Init,200)}catch(eB5){}
};
function x120CalmApply120(){
  try{
    var calm=false;
    try{if(typeof XCFG!=='undefined'&&XCFG&&XCFG.motion===false){calm=true}}catch(eC0){}
    try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){calm=true}}catch(eC1){}
    try{if(document.documentElement.className.indexOf('x99-off')>=0){calm=true}}catch(eC2){}
  }catch(eB9){}
}
try{window.boot=wrappedBoot120}catch(eB6){try{boot=wrappedBoot120}catch(eB7){}}

/* ---------- ميتاداتا الأخيرة ---------- */
try{window.x120t=true}catch(eF1){}

})();

/* ===== 17/21 — المصدر: js/109p-ver121.js (كما هو حرفيًا) ===== */
/* =====================================================================
   X.HAK | v121.0 layer 109p - "النظافة النهائية"
   ---------------------------------------------------------------------
   ماذا يفعل هذا الملف (بالعربي):
   1) تصحيح اتجاه النص العربي/اللاتيني على مستوى كل عقدة نصية:
      - يضيف الفراغات المفقودة بين الكلمات العربية واللاتينية
        (مثال: "Xالتعليمية" تصبح "X التعليمية").
      - يحيط المقاطع اللاتينية بعلامة LRM حتى لا تتقطع في وسط الجملة
        (مثال: "الممخصاتPDF" تصبح "الممخصات PDF").
      - يثبت الأقواس المحيطة بالنص اللاتيني مثل (X.HAK Technologies)
        حتى لا تنكسر بين سطرين.
      - يعمل على العقد النصية فقط، فلا يدمر أي تنسيق داخلي (خط ملون، خط عريض).
   2) مسح نهائي للأزرار العائمة الشاردة:
      - أي عنصر ثابت/مطلق نصه ">" أو مشابه يخفى نهائيا (بعمق غير محدود).
      - زر السهم للأعلى "↑" يعاد تثبيته يمين أسفل فوق شريط التنقل.
      - عناصر شريط التنقل نفسه محمية ولا تلمس أبدا.
   3) حبة منزلقة (Pill) واحدة أسفل الشريط تحت الزر النشط،
      وإخفاء الخط القديم المكرر والشريط القديم نهائيا.
   4) ضبط الإصدار على 121.0 بعد الإقلاع، مع مراقب خفيف يعيد الفحص عند أي تغيير في الصفحة.
   ===================================================================== */

;(function(){
'use strict';

/* ---------- 0) بيانات الإصدار ---------- */
try{
  APP_META.ver='121.0';APP_META.date='2026-11-24';APP_META.lastUpdate='2026-11-24';
}catch(eM0){try{APP_META.ver='121.0'}catch(eM0b){}}
try{
  if(APP_META.changelog&&APP_META.changelog.unshift){
    var h121=false;
    for(var ci=0;ci<APP_META.changelog.length;ci++){
      try{if((''+(APP_META.changelog[ci].ver||''))==='121.0'){h121=true;break}}catch(ec0){}
    }
    if(!h121){APP_META.changelog.unshift({ver:'121.0',date:'2026-11-24',notes:'نظافة نهائية: تصحيح اتجاه النص، إخفاء الأزرار الشاردة، حبة منزلقة واحدة'});}
  }
}catch(eM1){}

function fallbackNews18(){
  try{
    return [{title:'تحديث 121.0',body:'نظافة نهائية للواجهة: نص عربي سليم، لا أزرار شاردة، شريط تنقل نظيف.',date:'2026-11-24'}];
  }catch(eN0){return []}
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 1) طبقة CSS: إخفاء غير مشروط للخط القديم ---------- */
try{
  var __x121s=document.createElement('style');
  __x121s.id='x121-style';
  __x121s.textContent=
    '#x119-pill{display:none!important}'+
    '.bnav{position:relative!important}'+
    '.bnav .x97line{display:none!important}'+
    '#x120-pill,#x121-pill{position:absolute;bottom:5px;height:3px;border-radius:4px;'+
      'background:linear-gradient(90deg,#35BDF2,#8B6CFF);box-shadow:0 0 14px rgba(53,189,242,.85);'+
      'transition:left .30s ease,width .30s ease;pointer-events:none;z-index:6;left:0;width:48px}';
  (document.head||document.documentElement).appendChild(__x121s);
}catch(eS0){}

var X121={paraHits:0,fabHidden:0,pillOk:false,init:false};
try{window.X121=X121}catch(eA0){}

/* ---------- 2) هنا الإصلاح الحقيقي لأخطاء الكتابة المتلاصقة ---------- */
/* يصحح نص عقدة نصية واحدة فقط (لا يدمر وسوم التنسيق الداخلي) */
function x121ParaT(t){
  try{
    if(!t||t.length<4){return null}
    if(t.indexOf('\u200E')>=0){return null}
    var Q0=/[\u0600-\u06FF]/.test(t),Q1=/[A-Za-z0-9]/.test(t);
    if(!Q0||!Q1){return null}
    var Q2=t;
    Q2=Q2.replace(/([A-Za-z0-9\)\.\!])([\u0600-\u06FF])/g,'$1 $2');
    Q2=Q2.replace(/([\u0600-\u06FF])([A-Za-z0-9\(])/g,'$1 $2');
    Q2=Q2.replace(/\(?[A-Za-z][A-Za-z0-9.\-_.&\/ ]*\)?/g,function(seg){
      var lead=(seg.match(/^\s*/)||[''])[0];
      var trail=(seg.match(/\s*$/)||[''])[0];
      var core=seg.slice(lead.length,seg.length-trail.length);
      if(!core){return seg}
      return lead+'\u200E'+core+'\u200E'+trail;
    });
    return Q2!==t?Q2:null;
  }catch(e){return null}
}

function x121FixNodeText(node){
  try{
    var t=node.nodeValue||'';
    if(!t||t.length<4){return}
    var fixed=x121ParaT(t);
    if(fixed!==null){node.nodeValue=fixed;X121.paraHits++}
  }catch(e){}
}

/* يتجول في العقد النصية فقط، ويتوقف عند الوسوم التفاعلية/الوسائط */
function x121WalkText(el){
  try{
    var cn=el.childNodes;
    for(var i=0;i<cn.length;i++){
      var ch=cn[i];
      if(ch.nodeType===3){x121FixNodeText(ch)}
      else if(ch.nodeType===1){
        var tg=(''+(ch.tagName||'')).toUpperCase();
        if(tg==='IMG'||tg==='SVG'||tg==='VIDEO'||tg==='INPUT'||tg==='TEXTAREA'||tg==='A'||tg==='BUTTON'||tg==='SCRIPT'||tg==='STYLE'){continue}
        x121WalkText(ch);
      }
    }
  }catch(e){}
}

/* يثبت الأقواس: "(" في آخر عقدة عربية ويتبعها لاتيني، أو ")" تبدأ بها عقدة وكان قبلها لاتيني */
function x121ParenTouch(el){
  try{
    var cn=el.childNodes;
    for(var i=0;i<cn.length;i++){
      var ch=cn[i];
      if(ch.nodeType!==3){continue}
      var v=ch.nodeValue||'';
      if(v.indexOf('\u200E')>=0){continue}
      var nx=ch.nextSibling;
      var nxT=nx?((nx.nodeType===3)?(nx.nodeValue||''):(''+(nx.textContent||''))):'';
      var pv=ch.previousSibling;
      var pvT=pv?((pv.nodeType===3)?(pv.nodeValue||''):(''+(pv.textContent||''))):'';
      if(/\(\s*$/.test(v)&&/[A-Za-z]/.test(nxT)){
        ch.nodeValue=v.replace(/\(\s*$/,'(\u200E');
      }else if(/^\s*\)/.test(v)&&/[A-Za-z0-9\u200E]/.test((pvT||'').slice(-1))){
        ch.nodeValue='\u200E'+v;
      }
    }
  }catch(e){}
}

function x121FixBidi(root){
  try{
    var els=root.querySelectorAll('p,h1,h2,h3,h4,h5,h6,div,span,footer,header,li');
    var guard=0;
    for(var i=0;i<els.length&&guard<250;i++){
      var el=els[i];
      x121WalkText(el);
      x121ParenTouch(el);
      guard++;
    }
  }catch(eB0){}
}

/* ---------- 3) المسح النهائي للأزرار العائمة الشاردة ---------- */
function x121FabSweep(){
  try{
    var suspect=document.querySelectorAll('div,button,a,span');
    var limit=(suspect.length>6000)?6000:suspect.length;
    for(var i=0;i<limit;i++){
      try{
        var el=suspect[i];
        if(!el||!el.style){continue}
        var txt=(el.textContent||'').trim();
        if(txt!=='>'&&txt!=='›'&&txt!=='▶'&&txt!=='➤'&&txt!=='❯'&&txt!=='↑'&&txt!=='⬆'){continue}
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
        var pos=cs?cs.position:'';
        if(pos!=='fixed'&&pos!=='absolute'){continue}
        var isChat=((' '+(el.className||'')+' ').indexOf(' bnav ')>=0)||(el.id&&(''+el.id).indexOf('xdiag')===0)||(el.closest&&el.closest('.bnav'));
        if(isChat){continue}
        if(txt==='↑'||txt==='⬆'){
          try{
            el.style.left='14px';el.style.right='auto';el.style.top='auto';
            el.style.bottom='calc(88px + env(safe-area-inset-bottom,0px))';
            el.style.width='50px';el.style.height='50px';
            el.style.zIndex='2147483000';
          }catch(eF1){}
        }else{
          try{el.style.display='none';X121.fabHidden++}catch(eF2){}
        }
      }catch(eF3){}
    }
  }catch(eB1){}
}

/* ---------- 4) الحبة المنزلقة تحت الزر النشط ---------- */
function x121Pill(){
  try{
    var nav=document.querySelector('.bnav');
    if(!nav){return}
    var on=nav.querySelector('.bnav-btn.bnav-on')||nav.querySelector('.bnav-on');
    var pill=document.getElementById('x121-pill')||document.getElementById('x120-pill');
    if(!on){
      if(pill){pill.style.opacity='0'}
      return;
    }
    if(!pill){
      pill=document.createElement('div');
      pill.id='x121-pill';
      nav.appendChild(pill);
    }
    var Q2=on.offsetLeft,Q3=on.offsetWidth;
    if(Q2>=0&&Q3>0){
      pill.style.left=Q2+'px';
      pill.style.width=Q3+'px';
      pill.style.opacity='1';
      X121.pillOk=true;
    }
  }catch(eB2){}
}

/* ---------- 5) مراقبة التغييرات ومحرك الدوران ---------- */
var X121Dirty=true;
try{
  if(typeof MutationObserver==='function'){
    var mo121=new MutationObserver(function(){X121Dirty=true});
    mo121.observe(document.documentElement,{childList:true,subtree:true});
  }
}catch(eO0){}

function x121Tick(){
  try{
    if(!X121Dirty){return}
    X121Dirty=false;
    x121FixBidi(document.getElementById('app')||document.body);
    x121FabSweep();
    x121Pill();
  }catch(eB3){}
}

function x121Init(){
  try{
    if(X121.init){return}
    X121.init=true;
    X121Dirty=true;
    try{setInterval(function(){try{x121Tick()}catch(eT0){}},1000)}catch(eT1){}
    try{setTimeout(function(){try{X121Dirty=true;x121Tick()}catch(eT2){}},300)}catch(eT3){}
    try{x121Tick()}catch(eT4){}
  }catch(eT5){}
}

/* ---------- 6) غلاف الإقلاع: تثبيت الإصدار بعد الإقلاع القديم ---------- */
var V121='121.0';
function x121PinVer(){try{if(window.x1vn(V121)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V121;APP_META.date='2026-11-24'}}catch(eP1){}}
var prevBoot121=null;
try{prevBoot121=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot121=function(){
  try{if(prevBoot121){prevBoot121()}}catch(eB1){}
  x121PinVer();
  try{setTimeout(x121PinVer,400)}catch(eB2){}
  try{setTimeout(x121PinVer,1500)}catch(eB3){}
  try{setTimeout(x121PinVer,4000)}catch(eB4){}
  x121CalmApply121();
  try{setTimeout(x121Init,200)}catch(eB5){}
};
function x121CalmApply121(){
  try{
    var calm=false;
    try{if(typeof XCFG!=='undefined'&&XCFG&&XCFG.motion===false){calm=true}}catch(eC0){}
    try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){calm=true}}catch(eC1){}
    try{if(document.documentElement.className.indexOf('x99-off')>=0){calm=true}}catch(eC2){}
    /* v121: الوضع الهادئ محترم تلقائيا لأن الطبقة لا تضيف أي أنيميشن جديد */
  }catch(eB9){}
}
try{window.boot=wrappedBoot121}catch(eB6){try{boot=wrappedBoot121}catch(eB7){}}

try{window.x121t=true}catch(eF1){}

})();

/* ===== 18/21 — المصدر: js/109q-ver122.js (كما هو حرفيًا) ===== */
/* =====================================================================
   X.HAK | v122.0 layer 109q - "الصفاء الهندسي"
   ---------------------------------------------------------------------
   ماذا يفعل هذا الملف (بالعربي):
   1) تصحيح اتجاه النص من الجذر: تجوال واحد شامل على كل العقد النصية
      تحت #app (دون توقف عند الروابط أو الخط العريض)، يصلح التلاصق
      («Xالتعليمية»، «X.HAKالتقنية») ويثبت الأقواس والجمل المختلطة.
   2) صيد زر الشيفرون الدائري المرسوم SVG (بلا نص): يُقاس مكانه
      بنسبة الشاشة — أي عنصر ثابت/مطلق صغير محتواه رسم SVG فقط
      وملتصق بأسفل الشاشة يُخفى (زر الرجوع العلوي والشريط السفلي
      وعناصر الصفحة العادية لمس حماية).
   3) رفع زر «↑» أعلى بوضوح فوق شريط التنقل كي لا يتراكب معه أبدا.
   4) تهدئة الشريط السفلي: لا أي حركة تحريك أو ارتعاش على الشريط
      وأزراره — الحبة المنزلقة وحدها ناعمة.
   5) ضمان الظهور: أي زر رجوع/عنصر واجهة عالق بشفافية يُنقذ تلقائيا
      بعد كل رسم صفحة (استمرار حارس 105 بذات القواعد).
   ===================================================================== */

;(function(){
'use strict';

/* ---------- 0) بيانات الإصدار ---------- */
try{
  APP_META.ver='122.0';APP_META.date='2026-11-25';APP_META.lastUpdate='2026-11-25';
}catch(eM0){try{APP_META.ver='122.0'}catch(eM0b){}}
try{
  if(APP_META.changelog&&APP_META.changelog.unshift){
    var h122=false;
    for(var ci=0;ci<APP_META.changelog.length;ci++){
      try{if((''+(APP_META.changelog[ci].ver||''))==='122.0'){h122=true;break}}catch(ec0){}
    }
    if(!h122){APP_META.changelog.unshift({ver:'122.0',date:'2026-11-25',notes:'الصفاء الهندسي: تصحيح النص من الجذر حتى داخل الروابط، صيد زر الشيفرون SVG بالمكان لا بالنص، رفع زر الصعود فوق الشريط، تهدئة كاملة للشريط السفلي'});}
  }
}catch(eM1){}

function fallbackNews18(){
  try{
    return [{title:'تحديث 122.0',body:'صفاء هندسي: نصوص سليمة داخل الروابط، لا أزرار شاردة SVG، زر صعود فوق الشريط، شريط سفلي ثابت هادئ.',date:'2026-11-25'}];
  }catch(eN0){return []}
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 1) CSS: تهدئة الشريط السفلي وحماية الحبة ---------- */
try{
  var __x122s=document.createElement('style');
  __x122s.id='x122-style';
  __x122s.textContent=
    '.bnav{position:relative!important;transform:none!important;animation:none!important;transition:none!important}'+
    '.bnav *{animation:none!important;transition:background-color .2s ease,color .2s ease}'+
    '#x119-pill{display:none!important}'+
    '.bnav .x97line{display:none!important}'+
    '#x120-pill,#x121-pill,#x122-pill{transition:left .30s ease,width .30s ease}';
  (document.head||document.documentElement).appendChild(__x122s);
}catch(eS0){}

var X122={paraHits:0,chevHidden:0,pillOk:false,init:false};
try{window.X122=X122}catch(eA0){}

/* ---------- 2) إصلاح النص المختلط على مستوى العقدة، شاملًا الروابط ---------- */
function x122ParaT(t){
  try{
    if(!t||t.length<4){return null}
    if(t.indexOf('\u200E')>=0){return null}
    var Q0=/[\u0600-\u06FF]/.test(t),Q1=/[A-Za-z0-9]/.test(t);
    if(!Q0||!Q1){return null}
    var Q2=t;
    Q2=Q2.replace(/([A-Za-z0-9\)\.\!])([\u0600-\u06FF])/g,'$1 $2');
    Q2=Q2.replace(/([\u0600-\u06FF])([A-Za-z0-9\(])/g,'$1 $2');
    Q2=Q2.replace(/\(?[A-Za-z][A-Za-z0-9.\-_.&\/ ]*\)?/g,function(seg){
      var lead=(seg.match(/^\s*/)||[''])[0];
      var trail=(seg.match(/\s*$/)||[''])[0];
      var core=seg.slice(lead.length,seg.length-trail.length);
      if(!core){return seg}
      return lead+'\u200E'+core+'\u200E'+trail;
    });
    return Q2!==t?Q2:null;
  }catch(e){return null}
}

function x122FixNodeText(node){
  try{
    var t=node.nodeValue||'';
    if(!t||t.length<4){return}
    var fixed=x122ParaT(t);
    if(fixed!==null){node.nodeValue=fixed;X122.paraHits++}
  }catch(e){}
}

/* تجوال شامل: لا يتوقف عند a أو b أو span — يتوقف فقط عند الوسوم الخام */
function x122WalkText(el){
  try{
    var cn=el.childNodes;
    for(var i=0;i<cn.length;i++){
      var ch=cn[i];
      if(ch.nodeType===3){x122FixNodeText(ch)}
      else if(ch.nodeType===1){
        var tg=(''+(ch.tagName||'')).toUpperCase();
        if(tg==='SCRIPT'||tg==='STYLE'||tg==='TEXTAREA'||tg==='INPUT'||tg==='IMG'||tg==='VIDEO'||tg==='IFRAME'||tg==='SVG'){continue}
        x122WalkText(ch);
      }
    }
  }catch(e){}
}

/* تثبيت الأقواس العابرة للعقد */
function x122ParenTouch(el){
  try{
    var cn=el.childNodes;
    for(var i=0;i<cn.length;i++){
      var ch=cn[i];
      if(ch.nodeType!==3){continue}
      var v=ch.nodeValue||'';
      if(v.indexOf('\u200E')>=0){continue}
      var nx=ch.nextSibling;
      var nxT=nx?((nx.nodeType===3)?(nx.nodeValue||''):(''+(nx.textContent||''))):'';
      var pv=ch.previousSibling;
      var pvT=pv?((pv.nodeType===3)?(pv.nodeValue||''):(''+(pv.textContent||''))):'';
      if(/[A-Za-z]/.test(v)&&/[\u0600-\u06FF]/.test(pvT)&&!/[\u0600-\u06FF]/.test(v)){
        ch.nodeValue='\u200E'+v+'\u200E';
      }else if(/\(\s*$/.test(v)&&/[A-Za-z]/.test(nxT)){
        ch.nodeValue=v.replace(/\(\s*$/,'(\u200E');
      }else if(/^\s*\)/.test(v)&&/[A-Za-z0-9\u200E]/.test((pvT||'').slice(-1))){
        ch.nodeValue='\u200E'+v;
      }
    }
  }catch(e){}
}

function x122FixBidi(root){
  try{
    if(!root){return}
    var els=root.querySelectorAll('p,h1,h2,h3,h4,h5,h6,li,footer,header,div,span,a,b,strong,em,label,button');
    var guard=0;
    for(var i=0;i<els.length&&guard<900;i++){
      var el=els[i];
      x122WalkText(el);
      x122ParenTouch(el);
      guard++;
    }
  }catch(eB0){}
}

/* ---------- 3) صيد الشيفرون الدائري SVG بالمكان (لا بالنص) ---------- */
function x122ChevSweep(){
  try{
    var suspect=document.querySelectorAll('div,button,a,span');
    var limit=(suspect.length>6000)?6000:suspect.length;
    for(var i=0;i<limit;i++){
      try{
        var el=suspect[i];
        if(!el||!el.style){continue}
        var html=''+(el.innerHTML||'');
        if(html.indexOf('<svg')<0){continue}
        var txt=(''+(el.textContent||'')).replace(/\s+/g,'');
        if(txt!==''){continue}
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
        var pos=cs?cs.position:'';
        if(pos!=='fixed'&&pos!=='absolute'){continue}
        var btm=(cs&&cs.bottom)?parseFloat(cs.bottom):NaN;
        if(isNaN(btm)||btm>Math.max(160,window.innerHeight*0.28)){continue}
        var isSafe=((' '+(el.className||'')+' ').indexOf(' bnav ')>=0)||
                   (el.id&&(''+el.id).indexOf('xdiag')===0)||
                   (el.closest&&el.closest('.bnav'));
        if(isSafe){continue}
        try{el.style.display='none';X122.chevHidden++}catch(eF2){}
      }catch(eF3){}
    }
  }catch(eB1){}
}

/* ---------- 4) زر الصعود يرتفع فوق الشريط بوضوح ---------- */
function x122UpFix(){
  try{
    var suspect=document.querySelectorAll('div,button,a,span');
    var limit=(suspect.length>6000)?6000:suspect.length;
    for(var i=0;i<limit;i++){
      try{
        var el=suspect[i];
        if(!el||!el.style){continue}
        var txt=(''+(el.textContent||'')).trim();
        if(txt!=='↑'&&txt!=='⬆'){continue}
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
        var pos=cs?cs.position:'';
        if(pos!=='fixed'&&pos!=='absolute'){continue}
        var isSafe=((' '+(el.className||'')+' ').indexOf(' bnav ')>=0)||(el.closest&&el.closest('.bnav'));
        if(isSafe){continue}
        el.style.left='14px';el.style.right='auto';el.style.top='auto';
        el.style.bottom='calc(112px + env(safe-area-inset-bottom,0px))';
        el.style.width='50px';el.style.height='50px';
        el.style.zIndex='2147483000';
        el.style.opacity='1';el.style.visibility='visible';el.style.transform='none';
      }catch(eF1){}
    }
  }catch(eB2){}
}

/* ---------- 5) إنقاذ أي زر/عنصر واجهة عالق بشفافية بعد كل رسم ---------- */
function x122Unstick(){
  try{
    var stuck=document.querySelectorAll('.fade-in,.lesson-view,.x72-toc,#x71lpb,#x72sec-bd,button,a.bnav-btn,.btn-primary');
    var guard=0;
    for(var i=0;i<stuck.length&&guard<200;i++){
      try{
        var el=stuck[i];
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(e0){cs=null}
        if(cs&&cs.opacity==='0'&&cs.animationName==='none'){
          el.style.opacity='1';el.style.visibility='visible';
        }
        guard++;
      }catch(e1){}
    }
  }catch(eB3){}
}

/* ---------- 6) الحبة المنزلقة ---------- */
function x122Pill(){
  try{
    var nav=document.querySelector('.bnav');
    if(!nav){return}
    var on=nav.querySelector('.bnav-btn.bnav-on')||nav.querySelector('.bnav-on');
    var pill=document.getElementById('x122-pill')||document.getElementById('x121-pill')||document.getElementById('x120-pill');
    if(!on){
      if(pill){pill.style.opacity='0'}
      return;
    }
    if(!pill){
      pill=document.createElement('div');
      pill.id='x122-pill';
      nav.appendChild(pill);
    }
    var Q2=on.offsetLeft,Q3=on.offsetWidth;
    if(Q2>=0&&Q3>0){
      pill.style.left=Q2+'px';
      pill.style.width=Q3+'px';
      pill.style.opacity='1';
      X122.pillOk=true;
    }
  }catch(eB2){}
}

/* ---------- 7) المراقب ومحرك الدوران ---------- */
var X122Dirty=true;
try{
  if(typeof MutationObserver==='function'){
    var mo122=new MutationObserver(function(){X122Dirty=true});
    mo122.observe(document.documentElement,{childList:true,subtree:true});
  }
}catch(eO0){}

function x122Tick(){
  try{
    if(!X122Dirty){return}
    X122Dirty=false;
    /* 131: أُوقفت المسحات الثقيلة (إصلاح الاتجاه + رشّة الأسهم + إصلاح الصعود) — كانت تعيد تخطيط آلاف العناصر كل ثانية وتسبّب البطء */
    x122Pill();
    x122Unstick();
  }catch(eB3){}
}

function x122Init(){
  try{
    if(X122.init){return}
    X122.init=true;
    X122Dirty=true;
    try{setInterval(function(){try{x122Tick()}catch(eT0){}},1000)}catch(eT1){}
    try{setTimeout(function(){try{X122Dirty=true;x122Tick()}catch(eT2){}},300)}catch(eT3){}
    try{x122Tick()}catch(eT4){}
  }catch(eT5){}
}

/* ---------- 8) غلاف الإقلاع: تثبيت 122.0 بعد الإقلاع القديم ---------- */
var V122='122.0';
function x122PinVer(){try{if(window.x1vn(V122)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V122;APP_META.date='2026-11-25'}}catch(eP1){}}
var prevBoot122=null;
try{prevBoot122=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot122=function(){
  try{if(prevBoot122){prevBoot122()}}catch(eB1){}
  x122PinVer();
  try{setTimeout(x122PinVer,400)}catch(eB2){}
  try{setTimeout(x122PinVer,1500)}catch(eB3){}
  try{setTimeout(x122PinVer,4000)}catch(eB4){}
  try{setTimeout(x122Init,200)}catch(eB5){}
};
try{window.boot=wrappedBoot122}catch(eB6){try{boot=wrappedBoot122}catch(eB7){}}

try{window.x122t=true}catch(eF1){}

})();

/* ===== 19/21 — المصدر: js/109r-ver123.js (كما هو حرفيًا) ===== */
/* =====================================================================
   X.HAK | v123.0 layer 109r - "عودة التثابت"
   ---------------------------------------------------------------------
   ماذا يفعل هذا الملف (بالعربي):
   1) تصحيح اتجاه النص من الجذر: تجوال شامل على كل العقد النصية،
      عقدة بعقدة بعزل الأخطاء كي لا توقف عقدة واحدة إصلاح البقية،
      مع نزع تكرار العلامة («X.HAKX.HAK» تصبح «X.HAK») وإصلاح الالتصاق.
   2) صيد الأزرار العائمة الشاردة بالمقياس لا بالخاصية: يُقاس كل عنصر
      ثابت/مطلق بمستطيله الفعلي على الشاشة (getBoundingClientRect)
      فلا يفلت الزر المثبت من الأعلى، ويُخفى إن كان رسم SVG أو رمز
      سهم فقط وملتصقًا بأسفل الشاشة. الشريط السفلي وزر ↑ ولوحة
      التشخيص لمس حماية صريح.
   3) الشريط السفلي: لا نلمس موضعه إطلاقًا (يبقى مثبتًا كما صممه
      الموقع الأصلي) — نلغي الحركات والانتقالات فقط، وهذا يعيد
      تثبيته في أسفل الشاشة أثناء الصعود والنزول.
   4) عمود عائم طويل ضيق بلا نص عربي (يقطع المحتوى) يُخفى بالمقياس.
   5) ضمان الظهور: أي زر رجوع/عنصر واجهة عالق بشفافية يُنقذ تلقائيا
      بعد كل رسم صفحة (استمرار حارس 105 بذات القواعد).
   ===================================================================== */

;(function(){
'use strict';

/* ---------- 0) بيانات الإصدار ---------- */
try{
  APP_META.ver='123.0';APP_META.date='2026-12-03';APP_META.lastUpdate='2026-12-03';
}catch(eM0){try{APP_META.ver='123.0'}catch(eM0b){}}
try{
  if(APP_META.changelog&&APP_META.changelog.unshift){
    var h123=false;
    for(var ci=0;ci<APP_META.changelog.length;ci++){
      try{if((''+(APP_META.changelog[ci].ver||''))==='123.0'){h123=true;break}}catch(ec0){}
    }
    if(!h123){APP_META.changelog.unshift({ver:'123.0',date:'2026-12-03',notes:'عودة التثابت: الشريط السفلي يبقى مثبتًا في أسفل الشاشة أثناء الصعود والنزول، وصيد الأزرار العائمة الشاردة بالمقياس الهندسي الفعلي لا بخاصية CSS، ونزع تكرار العلامة من التذييل وإصلاح الالتصاق حتى داخل الروابط، وعزل عقدة النص الخاطئة كي لا يوقف إصلاح بقية الصفحة'});}
  }
}catch(eM1){}

function fallbackNews18(){
  try{
    return [{title:'تحديث 123.0',body:'عودة التثابت: شريط سفلي مثبت تمامًا، ولا أزرار عائمة شاردة عند الشريط، وتذييل نظيف بلا تكرار أو التصاق.',date:'2026-12-03'}];
  }catch(eN0){return []}
}
try{window.fallbackNews18=fallbackNews18}catch(eM2){}

/* ---------- 1) CSS: تهدئة الشريط السفلي وحماية الحبة ---------- */
try{
  var __x123s=document.createElement('style');
  __x123s.id='x123-style';
  __x123s.textContent=
    '.bnav{animation:none!important;transition:none!important}'+
    '.bnav *{animation:none!important;transition:background-color .2s ease,color .2s ease}'+
    '#x119-pill{display:none!important}'+
    '.bnav .x97line{display:none!important}'+
    '#x120-pill,#x121-pill,#x122-pill,#x123-pill{transition:left .30s ease,width .30s ease}';
  (document.head||document.documentElement).appendChild(__x123s);
}catch(eS0){}

var X123={paraHits:0,chevHidden:0,pillOk:false,init:false};
try{window.X123=X123}catch(eA0){}

/* ---------- 2) إصلاح النص المختلط على مستوى العقدة، شاملًا الروابط ---------- */
function x123ParaT(t){
  try{
    if(!t||t.length<4){return null}
    if(t.indexOf('\u200E')>=0){return null}
    var Q0=/[\u0600-\u06FF]/.test(t),Q1=/[A-Za-z0-9]/.test(t);
    if(!Q0||!Q1){return null}
    var Q2=t;
    Q2=Q2.replace(/X\.HAKX\.HAKX\.HAK/g,'X.HAK');
    Q2=Q2.replace(/X\.HAKX\.HAK/g,'X.HAK');
    Q2=Q2.replace(/([A-Za-z0-9\)\.\!])([\u0600-\u06FF])/g,'$1 $2');
    Q2=Q2.replace(/([\u0600-\u06FF])([A-Za-z0-9\(])/g,'$1 $2');
    Q2=Q2.replace(/\(?[A-Za-z][A-Za-z0-9.\-_.&\/ ]*\)?/g,function(seg){
      var lead=(seg.match(/^\s*/)||[''])[0];
      var trail=(seg.match(/\s*$/)||[''])[0];
      var core=seg.slice(lead.length,seg.length-trail.length);
      if(!core){return seg}
      return lead+'\u200E'+core+'\u200E'+trail;
    });
    return Q2!==t?Q2:null;
  }catch(e){return null}
}

function x123FixNodeText(node){
  try{
    var t=node.nodeValue||'';
    if(!t||t.length<4){return}
    var fixed=x123ParaT(t);
    if(fixed!==null){node.nodeValue=fixed;X123.paraHits++}
  }catch(e){}
}

/* تجوال شامل: لا يتوقف عند a أو b أو span — يتوقف فقط عند الوسوم الخام.
   123: عقدة بعقدة بعزل الأخطاء — خطأ في عقدة لا يوقف إصلاح البقية */
function x123WalkText(el){
  var cn=null;
  try{cn=el.childNodes}catch(eW0){return}
  for(var i=0;i<cn.length;i++){
    var ch=null;
    try{ch=cn[i]}catch(eW1){continue}
    try{
      if(ch.nodeType===3){x123FixNodeText(ch)}
      else if(ch.nodeType===1){
        var tg=(''+(ch.tagName||'')).toUpperCase();
        if(tg==='SCRIPT'||tg==='STYLE'||tg==='TEXTAREA'||tg==='INPUT'||tg==='IMG'||tg==='VIDEO'||tg==='IFRAME'||tg==='SVG'){continue}
        try{x123WalkText(ch)}catch(eW9){}
      }
    }catch(eW2){}
  }
}

/* تثبيت الأقواس العابرة للعقد */
function x123ParenTouch(el){
  var cn=null;
  try{cn=el.childNodes}catch(eW3){return}
  for(var i=0;i<cn.length;i++){
    try{
      var ch=cn[i];
      if(ch.nodeType!==3){continue}
      var v=ch.nodeValue||'';
      if(v.indexOf('\u200E')>=0){continue}
      var nx=ch.nextSibling;
      var nxT=nx?((nx.nodeType===3)?(nx.nodeValue||''):(''+(nx.textContent||''))):'';
      var pv=ch.previousSibling;
      var pvT=pv?((pv.nodeType===3)?(pv.nodeValue||''):(''+(pv.textContent||''))):'';
      if(/[A-Za-z]/.test(v)&&/[\u0600-\u06FF]/.test(pvT)&&!/[\u0600-\u06FF]/.test(v)){
        ch.nodeValue='\u200E'+v+'\u200E';
      }else if(/\(\s*$/.test(v)&&/[A-Za-z]/.test(nxT)){
        ch.nodeValue=v.replace(/\(\s*$/,'(\u200E');
      }else if(/^\s*\)/.test(v)&&/[A-Za-z0-9\u200E]/.test((pvT||'').slice(-1))){
        ch.nodeValue='\u200E'+v;
      }
    }catch(eW4){}
  }
}

function x123FixBidi(root){
  try{
    if(!root){return}
    var els=root.querySelectorAll('p,h1,h2,h3,h4,h5,h6,li,footer,header,div,span,a,b,strong,em,label,button');
    var guard=0;
    for(var i=0;i<els.length&&guard<2500;i++){
      var el=null;
      try{el=els[i]}catch(eB4){continue}
      try{x123WalkText(el)}catch(eB5){}
      try{x123ParenTouch(el)}catch(eB6){}
      guard++;
    }
  }catch(eB0){}
}

/* ---------- 3) صيد الأزرار العائمة الشاردة بالمقياس الهندسي ---------- */
function x123ChevSweep(){
  try{
    var suspect=document.querySelectorAll('div,button,a,span,section');
    var limit=(suspect.length>6000)?6000:suspect.length;
    var vh=window.innerHeight||800;
    var arrows=/^[\u2190\u2192\u2191\u2193\u203A\u2039><\^]$/;
    for(var i=0;i<limit;i++){
      try{
        var el=suspect[i];
        if(!el||!el.style){continue}
        var cls=' '+(''+(el.className||''))+' ';
        var idv=''+(el.id||'');
        if(cls.indexOf(' bnav ')>=0){continue}
        if(el.closest&&el.closest('.bnav')){continue}
        if(idv.indexOf('xdiag')===0){continue}
        if(idv==='x123-pill'||idv==='x122-pill'||idv==='x121-pill'||idv==='x120-pill'){continue}
        var html=''+(el.innerHTML||'');
        if(html.indexOf('<video')>=0||html.indexOf('<input')>=0){continue}
        var raw=''+(el.textContent||'');
        var txt=raw.replace(/\s+/g,'');
        var isSvg=(html.indexOf('<svg')>=0&&txt==='');
        var isArrow=(txt.length<=2&&txt!=='↑'&&txt!=='⬆'&&txt!=='⇧'&&txt!=='▲'&&arrows.test(txt));
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
        var pos=cs?cs.position:'';
        if(pos!=='fixed'&&pos!=='absolute'){continue}
        var rc=null;
        try{rc=el.getBoundingClientRect?el.getBoundingClientRect():null}catch(eR0){rc=null}
        if(!rc||rc.width<10||rc.height<10){continue}
        if(rc.top>=vh||rc.bottom<=0){continue}
        var small=(rc.width<=110&&rc.height<=110);
        var nearBottom=(rc.bottom>=vh-190&&small);
        var tallPill=(rc.height>=vh*0.30&&rc.width<=80&&!/[\u0600-\u06FF]/.test(raw));
        if(!isSvg&&!isArrow&&!tallPill){continue}
        if(!nearBottom&&!tallPill){continue}
        try{el.style.display='none';el.style.visibility='hidden';X123.chevHidden++}catch(eF2){}
      }catch(eF3){}
    }
  }catch(eB1){}
}

/* ---------- 4) زر الصعود يرتفع فوق الشريط بوضوح ---------- */
function x123UpFix(){
  try{
    var suspect=document.querySelectorAll('div,button,a,span');
    var limit=(suspect.length>6000)?6000:suspect.length;
    for(var i=0;i<limit;i++){
      try{
        var el=suspect[i];
        if(!el||!el.style){continue}
        var txt=(''+(el.textContent||'')).trim();
        if(txt!=='↑'&&txt!=='⬆'&&txt!=='⇧'&&txt!=='▲'){continue}
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(eF0){cs=null}
        var pos=cs?cs.position:'';
        if(pos!=='fixed'&&pos!=='absolute'){continue}
        var idvU=''+(el.id||'');
        if(idvU.indexOf('xdiag')===0){continue}
        var isSafe=((' '+(el.className||'')+' ').indexOf(' bnav ')>=0)||(el.closest&&el.closest('.bnav'));
        if(isSafe){continue}
        el.style.left='14px';el.style.right='auto';el.style.top='auto';
        el.style.bottom='calc(112px + env(safe-area-inset-bottom,0px))';
        el.style.width='50px';el.style.height='50px';
        el.style.zIndex='2147483000';
        el.style.opacity='1';el.style.visibility='visible';el.style.transform='none';
      }catch(eF1){}
    }
  }catch(eB2){}
}

/* ---------- 5) إنقاذ أي زر/عنصر واجهة عالق بشفافية بعد كل رسم ---------- */
function x123Unstick(){
  try{
    var stuck=document.querySelectorAll('.fade-in,.lesson-view,.x72-toc,#x71lpb,#x72sec-bd,button,a.bnav-btn,.btn-primary');
    var guard=0;
    for(var i=0;i<stuck.length&&guard<200;i++){
      try{
        var el=stuck[i];
        var cs=null;
        try{cs=window.getComputedStyle?window.getComputedStyle(el):null}catch(e0){cs=null}
        if(cs&&cs.opacity==='0'&&cs.animationName==='none'){
          el.style.opacity='1';el.style.visibility='visible';
        }
        guard++;
      }catch(e1){}
    }
  }catch(eB3){}
}

/* ---------- 6) الحبة المنزلقة ---------- */
function x123Pill(){
  try{
    var nav=document.querySelector('.bnav');
    if(!nav){return}
    var on=nav.querySelector('.bnav-btn.bnav-on')||nav.querySelector('.bnav-on');
    var pill=document.getElementById('x123-pill')||document.getElementById('x122-pill')||document.getElementById('x121-pill')||document.getElementById('x120-pill');
    if(!on){
      if(pill){pill.style.opacity='0'}
      return;
    }
    if(!pill){
      pill=document.createElement('div');
      pill.id='x123-pill';
      nav.appendChild(pill);
    }
    var Q2=on.offsetLeft,Q3=on.offsetWidth;
    if(Q2>=0&&Q3>0){
      pill.style.left=Q2+'px';
      pill.style.width=Q3+'px';
      pill.style.opacity='1';
      X123.pillOk=true;
    }
  }catch(eB2){}
}

/* ---------- 7) المراقب ومحرك الدوران ---------- */
var X123Dirty=true;
try{
  if(typeof MutationObserver==='function'){
    var mo123=new MutationObserver(function(){X123Dirty=true});
    mo123.observe(document.documentElement,{childList:true,subtree:true});
  }
}catch(eO0){}

function x123Tick(){
  try{
    if(!X123Dirty){return}
    X123Dirty=false;
    /* 131: أُوقفت المسحات الثقيلة (إصلاح الاتجاه + رشّة الأسهم + إصلاح الصعود) — كانت تعيد تخطيط آلاف العناصر كل ثانية وتسبّب البطء والاختفاء العشوائي للأزرار */
    x123Pill();
    x123Unstick();
  }catch(eB3){}
}

function x123Init(){
  try{
    if(X123.init){return}
    X123.init=true;
    X123Dirty=true;
    try{setInterval(function(){try{x123Tick()}catch(eT0){}},1000)}catch(eT1){}
    try{setTimeout(function(){try{X123Dirty=true;x123Tick()}catch(eT2){}},300)}catch(eT3){}
    try{x123Tick()}catch(eT4){}
  }catch(eT5){}
}

/* ---------- 8) غلاف الإقلاع: تثبيت 123.0 بعد الإقلاع القديم ---------- */
var V123='123.0';
function x123PinVer(){try{if(window.x1vn(V123)>window.x1vn(window.X1FLOOR||APP_META.ver)){APP_META.ver=V123;APP_META.date='2026-12-03'}}catch(eP1){}}
var prevBoot123=null;
try{prevBoot123=(typeof window.boot==='function')?window.boot:null}catch(eB0){}
var wrappedBoot123=function(){
  try{if(prevBoot123){prevBoot123()}}catch(eB1){}
  x123PinVer();
  try{setTimeout(x123PinVer,400)}catch(eB2){}
  try{setTimeout(x123PinVer,1500)}catch(eB3){}
  try{setTimeout(x123PinVer,4000)}catch(eB4){}
  try{setTimeout(x123Init,200)}catch(eB5){}
};
try{window.boot=wrappedBoot123}catch(eB6){try{boot=wrappedBoot123}catch(eB7){}}

try{window.x123t=true}catch(eF1){}

})();

/* ===== 20/21 — المصدر: js/109-ver104-meta.js (كما هو حرفيًا) ===== */
/* ============ الطبقة 104 — الإصدار 104.0: بنية الملفات المقسّمة ============ */
/* بنية احترافية: التشخيص والكتب الرياضيات والفيزياء والخلاصات والتحديات والطبقات 47.2..103
   كل واحدة في ملف مصاحب مستقل (js/*) والأنماط كلها في css/site.css — بنفس الترتيب والأداء حرفيًا.
   + الإصلاح الجذري لشفافية العناصر: نزع fill-mode «both» من حركات دخول الواجهة (x86Fade/x86Enter/x89in/x92inL/x92inR)
   — من يفشل بدء الحركة على أي جهاز يبقى العنصر مرئيًا بعتمته، فلا دروس فارغة أبدًا من هذا السبب. */
APP_META.ver='104.0';APP_META.date='2026-11-21';APP_META.lastUpdate='2026-11-21';
APP_META.notes='الإصدار 104.0 — بنية احترافية مقسّمة: ملف واحد لم يعد يحمل كل شيء؛ الأنماط في css/site.css والكتاب والبنوك والطبقات في ملفات js منفصلة منظمة بالترتيب نفسه، مع إصلاح جذري لشفافية العناصر (نزع fill both من حركات الدخول) فلا يبقى أي درس أو قسم شفافًا مهما تأخرت الحركات على الجهاز. نفس المهارات والوظائف والأداء حرفيًا، والتحديث أصبح أخف (مقارنة ملفات أصغر وأوضح).';
try{APP_META.changelog.unshift({ver:'104.0',date:'2026-11-21',notes:'بنية ملفات مقسّمة احترافيًا (الأنماط والكتاب والبنوك والطبقات في ملفات مستقلة بالترتيب نفسه) + إصلاح جذري لشفافية العناصر عند فتح الدروس (نزع fill both من حركات دخول الواجهة) — لا تغيير في المزايا ولا في الواجهة.'});}catch(eM104){}
window.fallbackNews18=function(){
  return [{title:'الإصدار 104.0 — بنية احترافية مقسّمة',
    body:'الأنماط والكتاب والبنوك وكل طبقات التحديث في ملفات مستقلة منظمة — فتح أخف وصيانة أوضح، مع إصلاح جذري: أي درس يظهر فورًا مهما تأخرت الحركات على الجهاز.',
    date:APP_META.date}];
};
window.x104t={ver:APP_META.ver,split:true};
boot();

/* ===== 21/21 — المصدر: js/109s-ver124.js (كما هو حرفيًا) ===== */
/* 109s-ver124.js - v131.0 "الهوية العالمية المكتملة: نظام رموز موحّد + إيقاف كل المسح الثقيل" */
(function () {
  'use strict';
  if (window.__X128_INSTALLED) { return; }
  window.__X128_INSTALLED = true;

  /* ---------- 130.1 أيقونات نظيفة: الفيزياء بلا تشابك + أيقونة رياضيات جديدة + أيقونة تنزيل ---------- */
  try {
    if (typeof X17I !== 'undefined' && X17I) {
      /* الفيزياء: إهليلجات أصغر (8×3.2 بدل 9.5×4) فلا تتقاطع بشكل مشوه ولا تقترب من حواف الرسم */
      X17I.atom = '<circle cx="12" cy="12" r="1.4"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)"/>' +
        '<ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(120 12 12)"/>';
      /* الرياضيات: رمز الجذر مع سين — أيقونة خطية متسقة مع بقية المنظومة بدل أيقونة الكتاب */
      X17I.math = '<path d="M3.5 13.5h2l2.2 5L11 4.5h9.5"/><path d="M14.8 10.8 19 15"/><path d="M19 10.8 14.8 15"/>';
      /* التنزيل: سهم إلى خط — لزر التطبيق في المتصفح بأسلوب موحد بلا إيموجي */
      X17I.download = '<path d="M12 3.5v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4.5 20h15"/>';
    }
  } catch (eIcons) { /* صامت */ }

  /* ---------- 130.2 الشريط السفلي بأسلوب إنستغرام: أيقونات فقط بلا كتابة ---------- */
  /* المحرك في طبقة 78 يزرع الشريط بعد كل رسم؛ نستبدل دالة محتواه فبقية آليته (المراقب وإعادة الزرع) تعمل لصالح الشكل الجديد */
  window.x78NavHtml = function () {
    try {
      var page = ''; try { page = (ROUTE && ROUTE.page) || ''; } catch (e1) { page = ''; }
      var act = function (pages) { for (var i = 0; i < pages.length; i++) { if (pages[i] === page) { return ' bnav-on'; } } return ''; };
      var isApp = false; try { isApp = (typeof x76IsApp === 'function') ? x76IsApp() : false; } catch (e2) { isApp = false; }
      var av = '👤'; try { av = (typeof avatarHTML === 'function') ? avatarHTML(26, 'av-nav') : '👤'; } catch (e3) { av = '👤'; }
      var h = '';
      h += '<button class="bnav-btn x130-t' + act(['home', 'cycle', 'year', 'branch', 'subjecthub', 'pdflib']) + '" onclick="navigate(\'home\')" aria-label="الرئيسية">' + xi('home', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['subjects', 'subject', 'lesson', 'quiz']) + '" onclick="navigate(\'subjects\')" aria-label="المواد">' + xi('grid', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['dash', 'progress']) + '" onclick="navigate(\'dash\')" aria-label="التقدم">' + xi('chart', 25) + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['profile', 'account']) + '" onclick="navigate(\'profile\')" aria-label="ملفي">' + av + '</button>';
      h += '<button class="bnav-btn x130-t' + act(['settings']) + '" onclick="navigate(\'settings\')" aria-label="الإعدادات">' + xi('gear', 25) + '</button>';
      if (!isApp) {
        h += '<button class="bnav-btn x130-t x130-appbtn" onclick="try{x77AppSheet()}catch(e){}" aria-label="التطبيق">' + xi('download', 25) + '</button>';
      }
      return h;
    } catch (eNav) { return ''; }
  };

  /* ---------- 130.3 مصلح الأيقونات: يستبدل القديم المتشابك وأيقونة الكتاب في بطاقات المواد والإيموجي ---------- */
  function x130IconSwap(el, name, sz) {
    try {
      if (!el || !el.parentNode) { return false; }
      var wrap = document.createElement('span');
      wrap.innerHTML = xi(name, sz);
      var nv = wrap.firstChild;
      if (!nv) { return false; }
      nv.setAttribute('data-x130', name);
      el.parentNode.replaceChild(nv, el);
      return true;
    } catch (eS) { return false; }
  }

  function x130FixIcons() {
    try {
      if (!document.body || typeof xi !== 'function' || typeof X17I === 'undefined') { return; }
      /* أ) أيقونة الفيزياء القديمة (إهليلجات 9.5) في أي مكان بالتطبيق */
      var olds = document.querySelectorAll('ellipse');
      for (var i = 0; i < olds.length; i++) {
        try {
          var el = olds[i];
          if (el.getAttribute('rx') !== '9.5') { continue; }
          var svg = el.closest ? el.closest('svg') : null;
          if (!svg || svg.getAttribute('data-x130') === 'atom') { continue; }
          var sz = parseInt(svg.getAttribute('width') || '24', 10) || 24;
          x130IconSwap(svg, 'atom', sz);
        } catch (e1) { /* صامت */ }
      }
      /* ب) بطاقات المواد: الرياضيات تأخذ أيقونة الجذر بدل الكتاب */
      var cards = document.querySelectorAll('.x17-subj');
      for (var j = 0; j < cards.length; j++) {
        try {
          var c = cards[j];
          var oc = c.getAttribute('onclick') || '';
          var want = (oc.indexOf("'math'") >= 0) ? 'math' : ((oc.indexOf("'phys'") >= 0) ? 'atom' : '');
          if (!want) { continue; }
          var row = c.querySelector('.x17-row');
          if (!row) { continue; }
          var svg2 = row.querySelector('svg');
          if (svg2 && svg2.getAttribute('data-x130') !== want) { x130IconSwap(svg2, want, 26); }
        } catch (e2) { /* صامت */ }
      }
      /* ج) مربعات الأيقونات بالإيموجي في الصفحات القديمة: 📐 و ⚛️ تصبح رسوم SVG نظيفة */
      var subs = document.querySelectorAll('.subject-icon.math,.subject-icon.phys');
      for (var k = 0; k < subs.length; k++) {
        try {
          var s2 = subs[k];
          var w2 = ((' ' + s2.className + ' ').indexOf('phys') >= 0) ? 'atom' : 'math';
          if (s2.getAttribute('data-x130') !== w2) {
            s2.innerHTML = xi(w2, 34);
            s2.setAttribute('data-x130', w2);
          }
        } catch (e3) { /* صامت */ }
      }
    } catch (e0) { /* صامت */ }
  }

  /* ---------- 130.4 حارس الشريط: إن أعادت طبقة قديمة الشكل المكتوب يُزرع شكل إنستغرام فورًا ---------- */
  function x130NavGuard() {
    try {
      var nav = document.querySelector('.bnav');
      if (!nav) { return; }
      var first = nav.querySelector('.bnav-btn');
      if (first && (' ' + first.className + ' ').indexOf(' x130-t ') < 0) {
        if (typeof x78Patch === 'function') { x78Patch(); }
      }
    } catch (eG) { /* صامت */ }
  }

  var ROOT_ROUTES = {
    '': 1, '#/': 1, '#/home': 1, '#/subjects': 1,
    '#/progress': 1, '#/account': 1, '#/settings': 1, '#/auth': 1
  };

  function syncAuthClass() {
    try {
      if (!document.body) { return; }
      var h = window.location.hash || '';
      var isAuth = (h.indexOf('#/auth') === 0);
      if (isAuth) {
        if (document.body.className.indexOf('is-auth') < 0) {
          document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'is-auth';
        }
      } else {
        document.body.className = document.body.className.replace(/\bis-auth\b/g, '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
      }
    } catch (e) { /* صامت */ }
  }

  /* نقل .bnav مباشرة تحت document.body حتى لا يلتصق بنهاية #app */
  function fixNavMount() {
    try {
      if (!document.body) { return; }
      var navs = document.querySelectorAll('.bnav');
      if (!navs.length) { return; }
      var mainNav = navs[navs.length - 1];
      for (var i = 0; i < navs.length - 1; i++) {
        if (navs[i] && navs[i].parentNode) {
          navs[i].parentNode.removeChild(navs[i]);
        }
      }
      if (mainNav.parentNode !== document.body) {
        document.body.appendChild(mainNav);
      }
    } catch (e) { /* صامت */ }
  }

  /* زر رجوع عائم زجاجي يظهر تلقائياً في كل صفحة فرعية إذا لم يكن هناك زر رجوع ظاهر */
  function ensureBackButton() {
    try {
      if (!document.body) { return; }
      var h = (window.location.hash || '').split('?')[0];
      var isRoot = !!ROOT_ROUTES[h];
      var existing = document.getElementById('x128-backbtn');
      var nativeBack = document.querySelector('.x41-back');
      if (isRoot || (nativeBack && nativeBack.offsetParent !== null)) {
        if (existing) { existing.style.display = 'none'; }
        return;
      }
      if (!existing) {
        existing = document.createElement('button');
        existing.id = 'x128-backbtn';
        existing.type = 'button';
        existing.innerHTML = '<span>→</span><span>رجوع</span>';
        existing.onclick = function () {
          if (window.history && window.history.length > 1) {
            window.history.back();
          } else {
            window.location.hash = '#/home';
          }
        };
        document.body.appendChild(existing);
      }
      existing.style.display = 'inline-flex';
    } catch (e) { /* صامت */ }
  }

  /* ضبط زر الصعود ↑ فوق الشريط السفلي */
  function fixTopButton() {
    try {
      if (!document.body) { return; }
      var btns = document.querySelectorAll('button, a');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b || (b.closest && b.closest('.bnav'))) { continue; }
        var txt = (b.textContent || '').replace(/\s+/g, '');
        if (txt === '↑' || txt === '▲') {
          var cs = window.getComputedStyle ? window.getComputedStyle(b) : null;
          if (cs && cs.position === 'fixed') {
            if (b.className.indexOf('x127-topbtn') < 0) {
              b.className = (b.className ? b.className + ' ' : '') + 'x127-topbtn';
            }
          }
        }
      }
    } catch (e) { /* صامت */ }
  }

  function injectCss() {
    try {
      if (document.getElementById('x128-style')) { return; }
      var st = document.createElement('style');
      st.id = 'x128-style';
      st.textContent =
        /* إخفاء السكة القديمة والحبوب المنزلقة كلها — إنستغرام لا يحتاج حبة تحت الأيقونة */
        '#x116-rail{display:none!important}' +
        '#x119-pill,#x120-pill,#x121-pill,#x122-pill,#x123-pill{display:none!important}' +
        '.bnav::before,.bnav::after{display:none!important}' +
        /* الشريط: أسود ممتد مثبت مثل إنستغرام في الوضع الليلي، أبيض في النهاري */
        '.bnav{background:#000000!important;border-top:1px solid #262626!important;box-shadow:none!important}' +
        'html[data-theme="light"] .bnav{background:#ffffff!important;border-top:1px solid #DBDBDB!important}' +
        '.bnav .bnav-btn{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;color:#F5F5F5!important}' +
        'html[data-theme="light"] .bnav .bnav-btn{color:#0F1419!important}' +
        '.bnav .bnav-btn span{display:none!important}' +
        '.bnav .bnav-btn svg{stroke-width:1.9!important}' +
        '.bnav .bnav-btn.bnav-on{color:#FFFFFF!important;background:none!important}' +
        'html[data-theme="light"] .bnav .bnav-btn.bnav-on{color:#0F1419!important}' +
        '.bnav .bnav-btn.bnav-on svg{stroke-width:2.6!important}' +
        '.bnav .bnav-btn:active{transform:scale(.86)}' +
        /* زر الرجوع: دائرة زجاجية بأيقونة سهم فقط مثل تيليجرام */
        '#x128-backbtn{top:calc(env(safe-area-inset-top,0px) + 10px)!important;right:12px!important;left:auto!important;bottom:auto!important;width:42px!important;height:42px!important;padding:0!important;border-radius:50%!important;background:rgba(14,22,33,.72)!important;border:1px solid rgba(255,255,255,.16)!important;color:#FFFFFF!important;align-items:center!important;justify-content:center!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 4px 14px rgba(0,0,0,.35)!important}' +
        '#x128-backbtn span+span{display:none!important}' +
        '#x128-backbtn span{font-size:19px;line-height:1}' +
        'html[data-theme="light"] #x128-backbtn{background:rgba(255,255,255,.88)!important;color:#0F1419!important;border-color:rgba(0,0,0,.10)!important}' +
        /* أيقونات المواد المستبدلة تتمركز داخل مربعها */
        '.subject-icon svg{width:34px!important;height:34px!important}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) { /* صامت */ }
  }

  function syncMeta() {
    try {
      if (typeof APP_META === 'undefined' || !APP_META) { return; }
      APP_META.ver = '137.1';
      APP_META.date = '2026-12-17';
      APP_META.lastUpdate = '2026-12-17';
      if (APP_META.changelog && APP_META.changelog.unshift) {
        var h130 = false;
        for (var ci = 0; ci < APP_META.changelog.length; ci++) {
          try { if (('' + (APP_META.changelog[ci].ver || '')) === '130.0') { h130 = true; break; } } catch (ec) { }
        }
        if (!h130) {
          APP_META.changelog.unshift({
            ver: '130.0', date: '2026-12-06',
            notes: 'الهوية العالمية: الشريط السفلي أصبح بأسلوب إنستغرام بالضبط — أيقونات فقط بلا كتابة على شريط أسود مثبت، والتبويب النشط يثقل وضوحًا. أيقونة الفيزياء أعيد رسمها بلا تشابك، والرياضيات أخذت أيقونة جذر جديدة بدل الكتاب، والإيموجي في مربعات المواد صار رسومًا نظيفة، وزر الرجوع أصبح دائرة زجاجية عائمة بأيقونة فقط، مع إصلاحات ثبات 129 باقية كاملة.'
          });
        }
      }
    } catch (e) { /* صامت */ }
  }

  var CORP_OK = 'منصة <bdi>X</bdi> التعليمية — من <b>مؤسسة <bdi>X.HAK</bdi> للتقنية</b> · جميع الحقوق محفوظة © 2026';
  var CORP2_OK = CORP_OK;
  function fixCorps() {
    try {
      if (!document.body) { return; }
      var els = document.querySelectorAll('.x74-corp,.x74-corp2');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var cn = (el.className && el.className.indexOf) ? el.className : '';
        if (cn.indexOf('x74-corp2') >= 0) { el.style.display = 'none'; continue; }
        var want = CORP_OK;
        if (el.getAttribute('data-x124') === '1') {
          if (el.innerHTML !== want) { el.innerHTML = want; }
          continue;
        }
        el.innerHTML = want;
        el.setAttribute('data-x124', '1');
      }
    } catch (e) { /* صامت */ }
  }

  function fixSpaces() {
    try {
      if (!document.body || !document.createTreeWalker) { return; }
      var w = document.createTreeWalker(document.body, 4, null, false);
      var n = w.nextNode();
      while (n) {
        var v = n.nodeValue;
        if (v) {
          var out = v
            .replace(/([A-Za-z])([\u0600-\u06FF])/g, '$1 $2')
            .replace(/([\u0600-\u06FF])([A-Za-z])/g, '$1 $2');
          if (out !== v) { n.nodeValue = out; }
        }
        n = w.nextNode();
      }
    } catch (e) { /* صامت */ }
  }

  function tick() {
    syncAuthClass();
    fixNavMount();
    ensureBackButton();
    fixTopButton();
    x130NavGuard();
    x130FixIcons();
    syncMeta();
    fixCorps();
  }

  function init() {
    injectCss();
    tick();
    try {
      window.addEventListener('hashchange', function () {
        setTimeout(tick, 40);
      });
      setInterval(tick, 1000);
      /* 129/130: إزالة الشريط المكرر لحظة رسمه + إصلاح الأيقونات عند أي تغيير (بخنق 200ms) */
      if (window.MutationObserver) {
        var x130pend = false;
        var x128mo = new MutationObserver(function () {
          try { fixNavMount(); } catch (eMO) { /* صامت */ }
          try {
            if (!x130pend) {
              x130pend = true;
              setTimeout(function () {
                x130pend = false;
                try { x130FixIcons(); } catch (eF) { /* صامت */ }
              }, 200);
            }
          } catch (eMO2) { /* صامت */ }
        });
        x128mo.observe(document.documentElement, { childList: true, subtree: true });
      }
    } catch (e) { /* صامت */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* ===== خاتمة X-1 (JS) — الهوية المقفلة: ميزان الشعار + تسجيل عامل الخدمة بأحدث إعدادات — لا تُعدَّل ===== */
(function () {
  function x1Ready(fn) { try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fn); } else { setTimeout(fn, 0); } } catch (e0) { setTimeout(fn, 800); } }
  x1Ready(function () {
    /* 1) عامل الخدمة: updateViaCache:none — المتصفح يفحص sw.js حيًا مع كل تحديث فلا يتقادم العامل أبدًا */
    try { if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(function () {}); } } catch (e1) {}
    /* 2) ميزان الشعار: «منصة X التعليمية» — فراغ متساوٍ حول X عبر فئة .x-gem (القاعدة المقفلة) */
    try {
      var RX = /منصة\s+X\s*التعليمية/;
      function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
      function x1Brand() {
        var els = document.querySelectorAll('header,footer,h1,h2,h3,h4,[class*="brand"],[class*="logo"],[class*="footer"],[class*="header"],[id*="footer"],[id*="header"]');
        for (var i = 0; i < els.length; i++) {
          var kids = [els[i]].concat(Array.prototype.slice.call(els[i].querySelectorAll('*')));
          for (var j = 0; j < kids.length; j++) {
            var el = kids[j];
            if (el.children.length > 0 || el.getAttribute('data-x1b')) continue;
            var t = (el.textContent || '').trim();
            if (!t || t.length > 70 || !RX.test(t)) continue;
            try { el.setAttribute('data-x1b', '1'); el.innerHTML = esc(t).replace(RX, 'منصة <span class="x-gem">X</span> التعليمية'); } catch (e2) {}
          }
        }
      }
      x1Brand();
      window.addEventListener('hashchange', function () { setTimeout(x1Brand, 150); });
      setInterval(x1Brand, 5000);
    } catch (e3) {}
  });
})();

/* 135.0 — الكلمة الأخيرة: رقم الإصدار المنشور يُقر 135.0 بعد كل شيء */
try { APP_META.ver = '137.1'; APP_META.date = '2026-12-17'; APP_META.lastUpdate = '2026-12-17'; } catch (eVF) {}

