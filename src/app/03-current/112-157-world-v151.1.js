/* ===== X1-SRC: js/157-world-v151.1.js ===== */
/* ============ الطبقة 157 — الإصدار 151.1 «التجربة العالمية» (المرحلة 2 من خارطة العالمية) ============ */
/* 151.1: بحث فوري شامل بلا شبكة (دروس + قوانين + ملاحظات + تمارين) مع إبراز المطابقات،
   شريط «مراجعة سريعة» أفقي أعلى الرئيسية على طريقة Stories، نوافذ منبثقة تنزلق من أسفل
   الشاشة (Bottom Sheets)، استجابة ضغط فورية على الأزرار، ومؤشر مزامنة صادق
   (تمت المزامنة / محفوظ على جهازك) مرتبط بحدوث المزامنة فعليًا.
   لا مساس بـ css/x.css المحمي ولا بملف المفاتيح js/00-keys.js. */
(function(){
try{
  var s='';
  /* 1. Bottom Sheets: النوافذ المنبثقة تنزلق من أسفل الشاشة (Instagram/iOS) */
  s+=".xmodal{align-items:flex-end!important;padding:0!important}";
  s+=".xmodal-card{width:100%!important;max-width:560px!important;margin:0 auto!important;border-radius:20px 20px 0 0!important;max-height:88vh!important;overflow:auto!important;animation:x157sheet .28s cubic-bezier(.32,.72,.32,1)!important;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))!important}";
  s+=".xmodal-card:before{content:'';display:block;width:40px;height:4px;border-radius:2px;background:rgba(255,255,255,.22);margin:2px auto 10px}";
  s+="html[data-theme=\"light\"] .xmodal-card:before{background:rgba(23,36,55,.18)}";
  s+="@keyframes x157sheet{from{transform:translateY(100%)}to{transform:translateY(0)}}";
  s+="@media (prefers-reduced-motion:reduce){.xmodal-card{animation:none!important}}";
  /* 2. استجابة ضغط فورية على كل الأزرار (60fps) */
  s+=".btn:active,.x51-row:active,.x48-btnrow .btn:active{transform:scale(.97)!important;transition:transform .08s ease}";
  /* 3. البحث الفوري الشامل: طبقة كاملة بأسلوب Bottom Sheet */
  s+="#x157-search{position:fixed;inset:0;z-index:2147483000;background:rgba(4,8,16,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:flex-end;opacity:0;pointer-events:none;transition:opacity .2s ease}";
  s+="#x157-search.x157-on{opacity:1;pointer-events:auto}";
  s+=".x157-sheet{width:100%;max-width:560px;margin:0 auto;background:#0D1625;border:1px solid #26384D;border-bottom:none;border-radius:20px 20px 0 0;max-height:88vh;display:flex;flex-direction:column;transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,.32,1);padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}";
  s+="#x157-search.x157-on .x157-sheet{transform:translateY(0)}";
  s+="html[data-theme=\"light\"] .x157-sheet{background:#FFFFFF;border-color:#DFE6EF}";
  s+=".x157-grip{width:40px;height:4px;border-radius:2px;background:rgba(255,255,255,.22);margin:10px auto 4px;flex:0 0 auto}";
  s+="html[data-theme=\"light\"] .x157-grip{background:rgba(23,36,55,.18)}";
  s+=".x157-bar{margin:6px 14px 10px;flex:0 0 auto}";
  s+="#x157-q{width:100%;padding:12px 14px;border-radius:14px;border:1px solid #26384D;background:#111D2D;color:#F5F7FC;font-family:inherit;font-size:15px;font-weight:700;outline:0}";
  s+="#x157-q:focus{border-color:rgba(42,171,238,.6);box-shadow:0 0 0 3px rgba(42,171,238,.18)}";
  s+="html[data-theme=\"light\"] #x157-q{background:#F4F7FC;border-color:#DFE6EF;color:#172437}";
  s+=".x157-res{overflow:auto;padding:0 14px 8px;display:flex;flex-direction:column;gap:8px}";
  s+=".x157-hit{display:flex;align-items:center;gap:11px;padding:11px 13px;border-radius:14px;border:1px solid #26384D;background:#111D2D;cursor:pointer;text-align:start;width:100%;font-family:inherit;color:#F5F7FC;transition:border-color .15s,background .15s}";
  s+=".x157-hit:hover{border-color:rgba(42,171,238,.55);background:#17263A}";
  s+="html[data-theme=\"light\"] .x157-hit{background:#F4F7FC;border-color:#DFE6EF;color:#172437}";
  s+="html[data-theme=\"light\"] .x157-hit:hover{background:#E8F0FA}";
  s+=".x157-ic{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#2AABEE,#4F46E5);display:flex;align-items:center;justify-content:center;font-size:17px;flex:0 0 auto}";
  s+=".x157-rt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}";
  s+=".x157-rt b{font-size:14px;line-height:1.5;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}";
  s+=".x157-rt span{font-size:11.5px;color:#A2AEC0;font-weight:600}";
  s+=".x157-mark{background:rgba(42,171,238,.30);color:inherit;border-radius:4px;padding:0 2px}";
  s+=".x157-empty{text-align:center;color:#748399;font-size:13px;padding:26px 10px;font-weight:700}";
  /* 4. شريط المراجعة السريعة (Stories) أعلى الرئيسية */
  s+=".x157-strow{display:flex;gap:14px;overflow-x:auto;padding:6px 16px 12px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none}";
  s+=".x157-strow::-webkit-scrollbar{display:none}";
  s+=".x157-st{flex:0 0 auto;width:86px;display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font-family:inherit;color:inherit;padding:0;scroll-snap-align:start}";
  s+=".x157-ring{width:64px;height:64px;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,#2AABEE,#4F46E5,#2AABEE);display:flex;align-items:center;justify-content:center;transition:transform .15s ease}";
  s+=".x157-st:active .x157-ring{transform:scale(.94)}";
  s+=".x157-ring>span{width:100%;height:100%;border-radius:50%;background:#0D1625;display:flex;align-items:center;justify-content:center;font-size:24px}";
  s+="html[data-theme=\"light\"] .x157-ring>span{background:#F4F7FC}";
  s+=".x157-st b{font-size:10.5px;line-height:1.35;text-align:center;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:inherit}";
  s+=".x157-sthead{display:flex;align-items:center;justify-content:space-between;margin:4px 18px 0}";
  s+=".x157-sthead h3{margin:0;font-size:15px}";
  s+=".x157-sthead span{font-size:11px;color:#748399;font-weight:700}";
  /* 5. مؤشر المزامنة الصادق (حبة صغيرة تظهر عند حدث المزامنة فعليًا) */
  s+="#x157-sync{position:fixed;bottom:calc(86px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%) translateY(8px);z-index:2147482000;background:rgba(13,22,37,.96);color:#F5F7FC;font-size:11.5px;font-weight:800;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.14);box-shadow:0 8px 24px rgba(2,8,18,.45);opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease;white-space:nowrap}";
  s+="#x157-sync.x157-syncon{opacity:1;transform:translateX(-50%) translateY(0)}";
  s+="html[data-theme=\"light\"] #x157-sync{background:rgba(255,255,255,.97);color:#172437;border-color:rgba(23,36,55,.15)}";
  var st=document.getElementById('x157-style');
  if(!st){st=document.createElement('style');st.id='x157-style';(document.head||document.documentElement).appendChild(st)}
  st.textContent=s;
}catch(e0){}
})();
/* ---------- البحث الفوري الشامل ---------- */
var x157Idx=null;
function x157Plain(t){
  t=String(t||'');
  try{
    t=t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)');
    t=t.replace(/\\\\(sqrt|overrightarrow|vec|mathbb|mathcal|left|right|displaystyle|text|lim|sum|int)/g,' ');
    t=t.replace(/[{}\\\\^_]/g,' ').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
  }catch(eP0){}
  return t;
}
function x157Build(){
  if(x157Idx)return x157Idx;
  var out=[];
  try{
    var sids=[];
    try{for(var sk in CURR){if(CURR.hasOwnProperty(sk)&&CURR[sk]&&CURR[sk].chapters&&CURR[sk].chapters.length)sids.push(sk)}}catch(eS0){}
    if(!sids.length)sids=['math','phys'];
    for(var si=0;si<sids.length;si++){
      var sid=sids[si],S=CURR[sid];
      for(var ci=0;ci<S.chapters.length;ci++){
        var c=S.chapters[ci];
        out.push({k:'lesson',sid:sid,cid:c.id,ic:c.icon||'📘',t:String(c.title||''),sn:S.name});
        var kp=KP[c.id];
        if(kp){
          var laws=kp.laws||[];
          for(var li=0;li<laws.length;li++){
            out.push({k:'law',sid:sid,cid:c.id,ic:'📜',t:String(laws[li].t||''),sn:'قانون — '+c.title});
          }
          var pts=kp.pts||[];
          for(var pi=0;pi<pts.length;pi++){
            out.push({k:'note',sid:sid,cid:c.id,ic:'🧠',t:x157Plain(pts[pi]).slice(0,90),sn:'ملاحظة — '+c.title});
          }
        }
        var q=QUIZZES[c.id];
        if(q&&q.qs){
          for(var qi=0;qi<q.qs.length;qi++){
            var qt=x157Plain(q.qs[qi].q||'');
            if(qt)out.push({k:'quiz',sid:sid,cid:c.id,ic:'✍️',t:qt.slice(0,90),sn:'تمرين — '+c.title});
          }
        }
      }
    }
  }catch(eB1){}
  x157Idx=out;
  return out;
}
function x157Esc(t){
  return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function x157Hi(t,q){
  if(!q)return x157Esc(t);
  try{
    var raw=String(t),qq=String(q),low=raw.toLowerCase(),ql=qq.toLowerCase();
    var i=low.indexOf(ql);
    if(i<0)return x157Esc(raw);
    return x157Esc(raw.slice(0,i))+'<mark class="x157-mark">'+x157Esc(raw.slice(i,i+qq.length))+'</mark>'+x157Esc(raw.slice(i+qq.length));
  }catch(eH0){return x157Esc(t)}
}
function x157SearchOpen(){
  try{
    var ov=document.getElementById('x157-search');
    if(!ov){
      ov=document.createElement('div');ov.id='x157-search';
      ov.innerHTML='<div class="x157-sheet"><div class="x157-grip"></div>'+
        '<div class="search-bar x157-bar"><span>🔍</span><input id="x157-q" placeholder="ابحث: دروس، قوانين، تمارين..." oninput="x157SearchRun(this.value)"></div>'+
        '<div id="x157-res" class="x157-res"><div class="x157-empty">اكتب كلمة — البحث فوري في كل المنهج بلا إنترنت</div></div></div>';
      ov.addEventListener('click',function(ev){try{if(ev.target===ov)x157SearchClose()}catch(eC0){}});
      (document.body||document.documentElement).appendChild(ov);
    }
    ov.className='x157-on';
    try{if(navigator.vibrate)navigator.vibrate(8)}catch(eV0){}
    setTimeout(function(){try{var q=document.getElementById('x157-q');if(q)q.focus()}catch(eF0){}},80);
    x157SearchRun('');
  }catch(eO0){}
}
function x157SearchClose(){
  try{
    var ov=document.getElementById('x157-search');
    if(ov)ov.className='';
  }catch(eC1){}
}
function x157SearchRun(q){
  try{
    var box=document.getElementById('x157-res');
    if(!box)return;
    q=String(q||'').replace(/^\s+|\s+$/g,'');
    if(q.length<2){
      box.innerHTML='<div class="x157-empty">اكتب كلمة — البحث فوري في كل المنهج بلا إنترنت</div>';
      return;
    }
    var idx=x157Build(),hits=[],total=0,ql=q.toLowerCase();
    for(var i=0;i<idx.length;i++){
      if(idx[i].t.toLowerCase().indexOf(ql)>=0){total++;if(hits.length<28)hits.push(idx[i])}
    }
    if(!hits.length){
      box.innerHTML='<div class="x157-empty">لا نتائج لـ «'+x157Esc(q)+'» — جرّب كلمة أقصر</div>';
      return;
    }
    var h='';
    for(var j=0;j<hits.length;j++){
      var it=hits[j];
      /* إصلاح 151.3: كل أنواع النتائج تفتح الدرس نفسه (الدرس يعرض قوانينه وملاحظاته واختباره) */
      var act='navigate(\'lesson\',\''+it.sid+'\',\''+it.cid+'\')';
      if(it.k==='quiz'){act='navigate(\'quiz\',\''+it.sid+'\',\''+it.cid+'\')'}
      h+='<button class="x157-hit" onclick="'+act+';x157SearchClose()">'+
        '<span class="x157-ic">'+x157Esc(it.ic)+'</span>'+
        '<span class="x157-rt"><b>'+x157Hi(it.t,q)+'</b><span>'+x157Esc(it.sn)+'</span></span></button>';
    }
    if(total>hits.length){
      h+='<div class="x157-empty">عرض أول '+hits.length+' نتيجة من '+total+' — ضيّق البحث لمزيد من الدقة</div>';
    }
    box.innerHTML=h;
  }catch(eR0){}
}
window.x157SearchOpen=x157SearchOpen;
window.x157SearchClose=x157SearchClose;
window.x157SearchRun=x157SearchRun;
/* ---------- مؤشر المزامنة الصادق ---------- */
var x157SyncT=null;
function x151SyncPill(ok){
  try{
    var p=document.getElementById('x157-sync');
    if(!p){
      p=document.createElement('div');p.id='x157-sync';
      (document.body||document.documentElement).appendChild(p);
    }
    p.textContent=ok?'☁️ تمت المزامنة عبر أجهزتك':'📱 محفوظ على جهازك — ستتزامن عند عودة الاتصال';
    p.className='x157-syncon';
    if(x157SyncT)clearTimeout(x157SyncT);
    x157SyncT=setTimeout(function(){try{p.className=''}catch(eT0){}},2200);
  }catch(eS0){}
}
window.x151SyncPill=x151SyncPill;
/* ---------- شريط المراجعة السريعة + زر البحث (تغليف العرض الحالي) ---------- */
try{
  var __x157Home=renderHome;
  renderHome=function(){
    var html=__x157Home.apply(this,arguments);
    try{
      var cards='',n=0;
      var sids=['math','phys'];
      for(var si=0;si<sids.length&&n<14;si++){
        var S=CURR[sids[si]];
        for(var ci=0;ci<S.chapters.length&&n<14;ci++){
          var c=S.chapters[ci],kp=KP[c.id];
          if(!kp||!kp.laws||!kp.laws.length)continue;
          var law=kp.laws[0];
          cards+='<button class="x157-st" onclick="navigate(\'lesson\',\''+sids[si]+'\',\''+c.id+'\')">'+
            '<span class="x157-ring"><span>'+(c.icon||'📘')+'</span></span>'+
            '<b>'+x157Esc(law.t||c.title||'')+'</b></button>';
          n++;
        }
      }
      if(cards){
        var strip='<div class="x157-sthead"><h3>⚡ مراجعة في 60 ثانية</h3><span>أول قانون من كل درس</span></div>'+
          '<div class="x157-strow">'+cards+'</div>';
        var at=html.indexOf('<div class="subjects-grid">');
        if(at>=0)html=html.slice(0,at)+strip+html.slice(at);
        else html=strip+html;
      }
    }catch(eH1){}
    return html;
  };
}catch(eW1){}
try{
  var __x157Nav=renderNavbar;
  renderNavbar=function(){
    var html=__x157Nav.apply(this,arguments);
    try{
      html=html.replace('<div class="nav-side">','<div class="nav-side">'+
        '<button class="btn btn-sm btn-ghost" onclick="x157SearchOpen()" title="بحث شامل" aria-label="بحث شامل">'+xi('search',15)+'</button>');
    }catch(eH2){}
    return html;
  };
}catch(eW2){}
/* ---------- بيانات الإصدار ---------- */
try{
  APP_META.ver='151.4';APP_META.date='2026-12-25';APP_META.lastUpdate='2026-12-25';
  try{
    APP_META.notes='الإصدار 151.1 «التجربة العالمية» (المرحلة 2 من خارطة العالمية): بحث فوري شامل بلا إنترنت يغطي الدروس والقوانين والملاحظات والتمارين مع إبراز المطابقات، شريط «مراجعة في 60 ثانية» أعلى الرئيسية على طريقة Stories، النوافذ المنبثقة تنزلق من أسفل الشاشة قابلة للإغلاق بالسحب بصريًا كما في إنستغرام وiOS، استجابة ضغط فورية على كل الأزرار، ومؤشر مزامنة صادق يظهر عند حدث المزامنة فعليًا (تمت المزامنة / محفوظ على جهازك).';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'151.1',date:'2026-12-25',notes:'التجربة العالمية: بحث فوري شامل + مراجعة 60 ثانية + نوافذ سفلية + ضغط 60fps + مؤشر مزامنة صادق.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x157t={ver:'151.4',world:true};
