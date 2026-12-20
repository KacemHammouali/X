/* ===== X1-SRC: js/136-header-v135.0.js ===== */
/* 135.0 — الشريط العالمي: نزع كل أزرار الرجوع العائمة + شريط علوي بعنوان المكان وسهم بهوية إنستقرام × تيليجرام + إصلاح قص أيقونات الشريط السفلي */
(function(){
function x136Css(){
  var s=document.getElementById('x136-style');
  if(s)return;
  s=document.createElement('style');s.id='x136-style';
  s.textContent=
   '#x128-backbtn,.x69-backbtn,#x41-back,.x41-back{display:none!important}'+
   '.bnav .bnav-btn,.bnav .bnav-btn svg{overflow:visible!important}'+
   '#x136bar{position:fixed;top:0;left:0;right:0;z-index:900;display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;background:rgba(0,0,0,.82);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom:1px solid #262626;direction:rtl}'+
   '#x136bar:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#8b6cff,#2aabee,#8b6cff);opacity:.5;pointer-events:none}'+
   '#x136bar .x136back{flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:0;padding:0;display:none;align-items:center;justify-content:center;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#2aabee,#8b6cff);box-shadow:0 4px 14px rgba(42,171,238,.35);cursor:pointer;transition:transform .15s ease}'+
   '#x136bar .x136back:active{transform:scale(.9)}'+
   '#x136bar .x136t{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}'+
   '#x136bar .x136t b{font-size:16px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '#x136bar .x136t span{font-size:11.5px;color:rgba(255,255,255,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   'html[data-theme="light"] #x136bar{background:rgba(255,255,255,.92);border-bottom:1px solid #DBDBDB}'+
   'html[data-theme="light"] #x136bar .x136t b{color:#0F1419}'+
   'html[data-theme="light"] #x136bar .x136t span{color:rgba(15,20,25,.55)}'+
   'body.x136pad{padding-top:calc(env(safe-area-inset-top,0px) + 58px)}'+
   '.lesson-header{position:relative}'+
   '.lesson-header .x136back{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#2aabee,#8b6cff);box-shadow:0 4px 14px rgba(42,171,238,.35);cursor:pointer;z-index:5}'+
   '@media(min-width:900px){#x136bar{left:calc(50% - 270px);right:calc(50% - 270px);border-radius:0 0 18px 18px;border:1px solid rgba(255,255,255,.08);border-top:0}}';
  (document.head||document.documentElement).appendChild(s);
}
function x136Info(){
  var p=(typeof ROUTE!=='undefined'&&ROUTE)?ROUTE.page:'home';
  var t='منصة X',c='';
  try{
    if(p==='home'){t='الرئيسية'}
    else if(p==='subjects'){t='المواد';c='الرئيسية'}
    else if(p==='subject'){var S=CURR[ROUTE.subject];t=(S&&S.name)?S.name:'المادة';c='الرئيسية / المواد'}
    else if(p==='lesson'){var S2=CURR[ROUTE.subject];var ch=findChapter(ROUTE.subject,ROUTE.chapter||'');t=ch?ch.title:((S2&&S2.name)?S2.name:'الدرس');c='الرئيسية / '+((S2&&S2.name)?S2.name:'')+(ch?' / '+ch.title:'')}
    else if(p==='quiz'){var S3=CURR[ROUTE.subject];var ch3=findChapter(ROUTE.subject,ROUTE.chapter||'');t='اختبار: '+(ch3?ch3.title:'');c='الرئيسية / '+((S3&&S3.name)?S3.name:'')+(ch3?' / '+ch3.title:'')}
    else if(p==='dash'){t='تقدّمي';c='الرئيسية'}
    else if(p==='profile'){t='ملفي';c='الرئيسية'}
    else if(p==='settings'){t='الإعدادات';c='الرئيسية'}
    else if(p==='admin'){t='لوحة الإدارة';c='الإعدادات'}
  }catch(eI1){}
  return {t:t,c:c,p:p};
}
window.x136GoBack=function(){try{if(window.history&&window.history.length>1){window.history.back()}else{window.location.hash='#/home'}}catch(eG1){try{window.location.hash='#/home'}catch(eG2){}}};
function x136Pad(on){
  try{
    if(!document.body)return;
    var cl=(' '+document.body.className+' ').replace(' x136pad ',' ').trim();
    document.body.className=on?(cl+' x136pad'):cl;
  }catch(eP1){}
}
function x136Sync(){
  try{
    x136Css();
    var i=x136Info();
    var bar=document.getElementById('x136bar');
    if(!bar){
      bar=document.createElement('div');bar.id='x136bar';
      bar.innerHTML='<button type="button" class="x136back" onclick="x136GoBack()" aria-label="رجوع">→</button><div class="x136t"><b></b><span></span></div>';
      document.body.appendChild(bar);
    }
    var show=(i.p!=='auth'&&i.p!=='lesson');
    bar.style.display=show?'flex':'none';
    x136Pad(show);
    if(show){
      var tb=bar.querySelector('.x136t b');if(tb)tb.textContent=i.t;
      var ts=bar.querySelector('.x136t span');if(ts)ts.textContent=i.c;
      var bk=bar.querySelector('.x136back');if(bk)bk.style.display=(i.p==='home')?'none':'flex';
    }
    if(i.p==='lesson'){
      var lh=document.querySelector('.lesson-header');
      if(lh&&!lh.querySelector('.x136back')){
        var b=document.createElement('button');b.type='button';b.className='x136back';b.setAttribute('onclick','x136GoBack()');b.setAttribute('aria-label','رجوع');b.textContent='→';
        lh.insertBefore(b,lh.firstChild);
      }
    }
  }catch(eS1){}
}
var __x136R=render;
render=function(){var o=__x136R();try{x136Sync()}catch(eX1){}return o};
try{x136Sync()}catch(eX2){}
})();
