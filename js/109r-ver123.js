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
      return '\u200E'+seg+'\u200E';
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
    var arrows=/^[\u2190-\u21FF\u2303\u2304\u25B2\u25BC\u2713\u2714\u2715\u2716\u00D7\u2039\u203A\u2026\u27F3\u00AB\u00BB><\^]$/;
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
    x123FixBidi(document.getElementById('app')||document.body);
    x123ChevSweep();
    x123UpFix();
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
function x123PinVer(){try{APP_META.ver=V123;APP_META.date='2026-12-03'}catch(eP1){}}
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
