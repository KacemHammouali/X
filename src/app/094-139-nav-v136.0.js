/* ===== X1-SRC: js/139-nav-v136.0.js ===== */
/* 136.0 — التنقل المنتظم: الرجوع داخل التطبيق بمكدس مسارات حقيقي (لا history.back يتشرذم «خلف خلف خلف»)
   + نزع نهائي لكل زر رجوع عائم قديم بأي معرّف + شريط علوي واحد بهوية تيليغرام × إنستقرام
   + منع تكرار التوست المتطابق (توست رفض الإشعارات كان يظهر ثلاثًا مكدسة)
   + سطر الحقوق مرة واحدة في كل صفحة + تصحيح «محفوطة» إلى «محفوظة» أينما وردت
   — طبقة مستقلة ES5 بأسماء x139 فريدة، سقوط آمن عند كل خطوة، لا تمس أي طبقة سابقة */
(function(){
function gid139(id){try{return document.getElementById(id)}catch(e0){return null}}
/* ---------- 1) المكدس الداخلي للمسارات: الرجوع يعيدك لسابق مسارك داخل التطبيق وإلا الرئيسية ---------- */
var X139_PREV=null,X139_QUIET=0,X139_STACK=[];
function x139Norm(h){try{return (''+(h==null?'':h)).split('?')[0]}catch(eN1){return ''}}
function x139IsApp(h){try{return (''+h).indexOf('#/')===0}catch(eI1){return false}}
function x139HashPage(){
  try{
    if(typeof ROUTE!=='undefined'&&ROUTE&&ROUTE.page)return ''+ROUTE.page;
    return '';
  }catch(eP1){return ''}
}
function x139Track(){
  try{
    var cur=x139Norm(window.location.hash||'');
    if(X139_QUIET){X139_QUIET=0;X139_PREV=cur;return}
    if(X139_PREV&&X139_PREV!==cur&&x139IsApp(X139_PREV)){
      if(X139_STACK.length===0||X139_STACK[X139_STACK.length-1]!==X139_PREV){
        X139_STACK.push(X139_PREV);
        if(X139_STACK.length>40){X139_STACK.shift()}
      }
    }
    X139_PREV=cur;
  }catch(eT1){}
}
/* الرجوع المنتظم: أغلق النافذة المفتوحة إن وُجدت، وإلا انزل المكدس، وإلا الرئيسية */
window.x136GoBack=function(){
  try{var m=gid139('xmodal');if(m){try{xCloseModal()}catch(eM1){}return}}catch(eM0){}
  var cur=x139Norm(window.location.hash||''),target=null;
  while(X139_STACK.length){
    var h=X139_STACK.pop();
    if(h&&h!==cur){target=h;break}
  }
  if(!target){target='#/home'}
  try{
    if(window.location.hash===target){try{render()}catch(eR1){}}
    else{X139_QUIET=1;window.location.hash=target;try{setTimeout(function(){X139_QUIET=0},1200)}catch(eS1){}}
    try{window.scrollTo(0,0)}catch(eS2){}
  }catch(eG1){try{window.location.hash='#/home'}catch(eG2){}}
};
window.x139Back=window.x136GoBack;
/* ---------- 2) نزع كل زر رجوع عائم قديم من الجذع بأي معرّف ---------- */
function x139KillFloat(){
  try{
    var ids=['x128-backbtn','x69-back','x41-back'];
    for(var i=0;i<ids.length;i++){var el=gid139(ids[i]);if(el&&el.parentNode){try{el.parentNode.removeChild(el)}catch(eR1){}}}
    var cls=document.querySelectorAll('.x69-backbtn,.x41-back');
    for(var j=0;j<cls.length;j++){var n=cls[j];if(n&&n.parentNode){try{n.parentNode.removeChild(n)}catch(eR2){}}}
  }catch(eK1){}
}
/* ---------- 3) منع تكرار التوست المتطابق + سقف ثلاث رسائل ظاهرة ---------- */
try{
  var __x139Toast=window.toast;
  if(typeof __x139Toast==='function'){
    var X139_LM=null,X139_LT=0;
    window.toast=function(msg,cls){
      try{
        var m=(''+(msg==null?'':msg));
        var now=(new Date()).getTime();
        if(X139_LM===m&&(now-X139_LT)<4000){X139_LT=now;return}
        var box=gid139('toasts');
        if(box&&box.children){
          for(var i=0;i<box.children.length;i++){
            try{if((''+(box.children[i].textContent||''))===m){X139_LM=m;X139_LT=now;return}}catch(eC1){}
          }
          while(box.children.length>=3){try{box.removeChild(box.children[0])}catch(eC2){break}}
        }
        X139_LM=m;X139_LT=now;
      }catch(eD1){}
      return __x139Toast(msg,cls);
    };
  }
}catch(eT1){}
/* ---------- 4) سطر الحقوق مرة واحدة في الصفحة + تصحيح «محفوطة» ---------- */
function x139Rights(){
  try{
    var app=gid139('app');
    if(!app||!app.querySelectorAll)return;
    /* أ) تصحيح الخطأ المطبعي في كل نص ظاهر */
    try{
      if(document.createTreeWalker){
        var w=document.createTreeWalker(document.body||app,4,null,false);
        var n=w.nextNode();
        while(n){
          var v=n.nodeValue;
          if(v&&v.length<400&&v.indexOf('محفوطة')>=0){n.nodeValue=v.split('محفوطة').join('محفوظة')}
          n=w.nextNode();
        }
      }
    }catch(eW1){}
    /* ب) إخفاء كل تكرار لسطر الحقوق داخل الصفحة نفسها — يبقى الأول */
    var els=app.querySelectorAll('div,p,span,small,footer,section');
    var kept=[];
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(!el||el.getAttribute('data-x139r')==='1')continue;
      var t='';
      try{t=(''+(el.textContent||'')).replace(/\s+/g,' ')}catch(eT2){continue}
      if(t.indexOf('جميع الحقوق')<0||t.length>200)continue;
      var dup=false;
      for(var k=0;k<kept.length;k++){
        var kp=kept[k];
        if(!kp.parentNode){continue}
        try{
          if(kp===el||kp.contains(el)||el.contains(kp)){dup=true;break}
        }catch(eC3){}
      }
      if(dup){continue}
      if(kept.length>0){
        el.setAttribute('data-x139r','1');
        try{el.style.display='none'}catch(eH1){}
      }else{
        kept.push(el);
      }
    }
  }catch(eR9){}
}
/* ---------- 5) الشريط العلوي الوحيد: نظافة تيليغرام × إنستقرام ---------- */
function x139Css(){
  try{
    if(gid139('x139-style'))return;
    var st=document.createElement('style');
    st.id='x139-style';
    st.textContent=
     /* نزع نهائي لأزرار الرجوع العائمة القديمة بأي معرّف — الشريط العلوي هو طريق الرجوع الوحيد */
     'html body #x128-backbtn,html body #x69-back,html body .x69-backbtn,html body #x41-back,html body .x41-back{display:none!important;visibility:hidden!important;pointer-events:none!important}'+
     /* الشريط العلوي: شريط واحد بارتفاع ثابت، زجاج هادئ بلا زخرفة */
     '#x136bar{box-sizing:border-box!important;align-items:center!important;gap:10px!important;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px!important;background:#0B0F17!important;border-bottom:1px solid rgba(255,255,255,.06)!important;box-shadow:0 2px 14px rgba(0,0,0,.25)!important;backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%)}'+
     '#x136bar .x136t b{font-size:16.5px!important;font-weight:800!important;letter-spacing:.1px}'+
     '#x136bar .x136t span{font-size:11px!important;color:rgba(255,255,255,.5)!important}'+
     '#x136bar .x136back{width:34px!important;height:34px!important;border-radius:50%!important;background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.13)!important;box-shadow:none!important}'+
     'html[data-theme="light"] #x136bar{background:#FFFFFF!important;border-bottom:1px solid rgba(0,0,0,.08)!important;box-shadow:0 2px 12px rgba(15,20,25,.08)!important}'+
     'html[data-theme="light"] #x136bar .x136t b{color:#0F1419!important}'+
     'html[data-theme="light"] #x136bar .x136t span{color:rgba(15,20,25,.5)!important}'+
     'html[data-theme="light"] #x136bar .x136back{background:rgba(15,20,25,.06)!important;border-color:rgba(15,20,25,.12)!important}'+
     'body.x136pad{padding-top:calc(env(safe-area-inset-top,0px) + 56px)!important}'+
     /* التوست: رسالة واحدة أنيقة بلا تكدس */
     '#toasts{max-width:92vw}'+
     '#toasts .toast{box-shadow:0 8px 24px rgba(0,0,0,.35)!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(eC1){}
}
/* شرطة مسار أنظف: بلا تكرار لعنوان الصفحة نفسه */
function x139Crumbs(){
  try{
    var bar=gid139('x136bar');
    if(!bar)return;
    var ts=bar.querySelector('.x136t span'),tb=bar.querySelector('.x136t b');
    if(!ts||!tb)return;
    var title=(''+(tb.textContent||'')).replace(/\s+/g,' ').trim();
    var raw=(''+(ts.textContent||''));
    if(raw.indexOf('/')<0&&raw.indexOf(' / ')<0)return;
    var segs=raw.split('/');
    var out=[],i;
    for(i=0;i<segs.length;i++){
      var s=(''+segs[i]).replace(/\s+/g,' ').trim();
      if(!s)continue;
      if(title&&s===title)continue;
      if(out.length&&out[out.length-1]===s)continue;
      out.push(s);
    }
    if(out.length>3){out=out.slice(out.length-3)}
    var want=out.join(' · ');
    if(want&&want!==raw.trim()){ts.textContent=want}
  }catch(eC2){}
}
/* سهم الرجوع يظهر فقط إن كان ثمة ما نرجع إليه (مكدس غير فارغ أو لسنا في الرئيسية) */
function x139Arrow(){
  try{
    var bar=gid139('x136bar');
    if(!bar||bar.style.display==='none')return;
    var bk=bar.querySelector('.x136back');
    if(!bk)return;
    var p=x139HashPage();
    var can=(X139_STACK.length>0)||(p&&p!=='home'&&p!=='auth');
    bk.style.display=can?'flex':'none';
  }catch(eA1){}
}
/* شريط واحد فقط: نزع أي نسخة مكررة من #x136bar */
function x139OneBar(){
  try{
    var bars=document.querySelectorAll('#x136bar');
    if(bars.length>1){for(var i=0;i<bars.length-1;i++){try{bars[i].parentNode.removeChild(bars[i])}catch(eB1){}}}
  }catch(eB2){}
}
function x139Tick(){
  try{x139Css()}catch(e1){}
  try{x139KillFloat()}catch(e2){}
  try{x139OneBar()}catch(e3){}
  try{x139Crumbs()}catch(e4){}
  try{x139Arrow()}catch(e5){}
  try{x139Rights()}catch(e6){}
}
var __x139R=render;
render=function(){var o=__x139R();try{x139Tick()}catch(eX1){}return o};
try{
  x139Tick();
  X139_PREV=x139Norm(window.location.hash||'#/home');
  window.addEventListener('hashchange',function(){try{x139Track()}catch(eH1){}try{setTimeout(x139Tick,60)}catch(eH2){}});
  try{setInterval(x139Tick,900)}catch(eI2){}
  if(window.MutationObserver){
    var x139pend=false;
    var x139mo=new MutationObserver(function(){
      try{
        if(!x139pend){
          x139pend=true;
          setTimeout(function(){x139pend=false;try{x139KillFloat()}catch(eM1){}try{x139Rights()}catch(eM2){}},250);
        }
      }catch(eM3){}
    });
    x139mo.observe(document.documentElement,{childList:true,subtree:true});
  }
}catch(eI3){}
/* ---------- 6) ختم الإصدار 136.0 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='137.1';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF){}
try{
  APP_META.notes='الإصدار 136.0 «التنقل المنتظم»: الرجوع صار ذا عقل — مكدس مسارات داخلي يعيدك لسابق صفحة داخل التطبيق دائمًا وإلا الرئيسية، بلا «خلف خلف خلف» في المتصفح، بنمط تيليغرام وإنستقرام. شريط علوي واحد نظيف بارتفاع ثابت وعنوان بمنتصف أنظف وسهم زجاجي يظهر فقط حين ثمة ما يُرجَع إليه، ونزع نهائي لكل زر رجوع عائم قديم بأي معرّف. توست رفض الإشعارات لن يظهر مكررًا ثلاث مرات بعد اليوم: الرسالة المتطابقة تُدمج خلال 4 ثوان والسقف ثلاث رسائل ظاهرة. سطر الحقوق يظهر مرة واحدة في كل صفحة، وصُحح الخطأ المطبعي «محفوطة» إلى «محفوظة» أينما ورد.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'136.0',date:'2026-12-15',notes:'التنقل المنتظم: رجوع بمكدس مسارات داخلي (سابق الصفحة داخل التطبيق وإلا الرئيسية)، شريط علوي واحد بهوية تيليغرام × إنستقرام، نزع كل أزرار الرجوع العائمة، منع تكرار التوست المتطابق، سطر الحقوق مرة واحدة في الصفحة، وتصحيح «محفوطة» إلى «محفوظة».'});
  }
}catch(eN1){}
})();
