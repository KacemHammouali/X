/* ===== X1-SRC: js/137-bar-v135.0.js ===== */
/* 135.0 — الشريط الاحترافي النهائي: رأس صفحة بمستوى التطبيقات العالمية (زجاج نقي بلا خط ملون، سهم SVG رجوع حقيقي، مسار أنظف)
   + إعادة رسم أيقونة تبويب «المواد» كاملة بلا قص + تهذيب زر الصعود + تصحيح همزات شائعة في نصوص الواجهة */
(function(){
function x137Css(){
  var s=document.getElementById('x137-style');
  if(s)return;
  s=document.createElement('style');s.id='x137-style';
  s.textContent=
   /* — الشريط العلوي: زجاج داكن نقي، بلا خط تدرج، حد شعري واحد — */
   '#x136bar{background:linear-gradient(180deg,rgba(12,16,24,.94),rgba(12,16,24,.82))!important;backdrop-filter:blur(22px) saturate(165%);-webkit-backdrop-filter:blur(22px) saturate(165%);border-bottom:1px solid rgba(255,255,255,.07)!important;box-shadow:0 6px 24px rgba(0,0,0,.35);gap:10px!important;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px!important}'+
   '#x136bar:after{display:none!important}'+
   /* — زر الرجوع: دائرة زجاجية هادئة بسهم SVG حقيقي (لا نص) — */
   '#x136bar .x136back,.lesson-header .x136back{width:34px!important;height:34px!important;border-radius:50%!important;background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.13)!important;box-shadow:none!important;font-size:0!important;color:transparent!important;transition:transform .16s ease,background .16s ease,border-color .16s ease}'+
   '#x136bar .x136back svg,.lesson-header .x136back svg{width:18px;height:18px;display:block;stroke:#fff;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'+
   '#x136bar .x136back:hover,.lesson-header .x136back:hover{background:rgba(255,255,255,.16)!important;border-color:rgba(255,255,255,.22)!important}'+
   '#x136bar .x136back:active,.lesson-header .x136back:active{transform:scale(.86)}'+
   /* — العنوان والمسار — */
   '#x136bar .x136t b{font-size:16px!important;font-weight:800!important;letter-spacing:.1px}'+
   '#x136bar .x136t span{font-size:11.5px!important;color:rgba(255,255,255,.5)!important}'+
   'html[data-theme="light"] #x136bar{background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(255,255,255,.9))!important;border-bottom:1px solid rgba(0,0,0,.08)!important;box-shadow:0 6px 20px rgba(15,20,25,.08)}'+
   'html[data-theme="light"] #x136bar .x136back,html[data-theme="light"] .lesson-header .x136back{background:rgba(15,20,25,.06)!important;border-color:rgba(15,20,25,.12)!important}'+
   'html[data-theme="light"] #x136bar .x136back svg,html[data-theme="light"] .lesson-header .x136back svg{stroke:#0F1419}'+
   'html[data-theme="light"] #x136bar .x136t b{color:#0F1419!important}'+
   'html[data-theme="light"] #x136bar .x136t span{color:rgba(15,20,25,.5)!important}'+
   /* — سطح المكتب: شريط متمركز بعرض ثابت — */
   '@media(min-width:900px){#x136bar{left:calc(50% - 320px)!important;right:calc(50% - 320px)!important;border-radius:0 0 20px 20px;border:1px solid rgba(255,255,255,.08)!important;border-top:0!important}}'+
   /* — محاذاة المحتوى تحت الشريط الجديد الأنحف — */
   'body.x136pad{padding-top:calc(env(safe-area-inset-top,0px) + 54px)!important}'+
   /* — أيقونة «المواد»: شبكة 2×2 متمركزة تمامًا داخل الصندوق، لا تلمس الحافة أبدًا — */
   '.bnav .bnav-btn svg{overflow:visible!important}'+
   /* — زر الصعود: هادئ زجاجي بدل التدرج الصارخ — */
   '#x75top{width:40px!important;height:40px!important;bottom:calc(96px + env(safe-area-inset-bottom,0px))!important;background:rgba(18,24,34,.85)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 6px 18px rgba(0,0,0,.4)!important;color:#fff!important}'+
   '#x75top span{font-size:17px!important;font-weight:800!important}'+
   'html[data-theme="light"] #x75top{background:rgba(255,255,255,.92)!important;border-color:rgba(0,0,0,.1)!important;color:#0F1419!important;box-shadow:0 6px 18px rgba(15,20,25,.15)}';
  (document.head||document.documentElement).appendChild(s);
}
/* سهم الرجوع SVG — يشير يمينًا (اتجاه الرجوع في الواجهة العربية) */
function x137Chev(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>';}
function x137Icons(){
  try{
    if(typeof X17I==='undefined'||!X17I)return;
    /* شبكة 2×2 متساوية: الحواف 3.4 و20.6 — هامش أمان 2.2 وحدة عن حافة الصندوق 24 حتى مع سماكة خط 2 */
    X17I.grid='<rect x="3.4" y="3.4" width="7.4" height="7.4" rx="2.1"/><rect x="13.2" y="3.4" width="7.4" height="7.4" rx="2.1"/><rect x="3.4" y="13.2" width="7.4" height="7.4" rx="2.1"/><rect x="13.2" y="13.2" width="7.4" height="7.4" rx="2.1"/>';
  }catch(eI1){}
}
/* تصحيح همزات شائعة في نصوص الواجهة المعروضة (خريطة كلمات محددة فقط — لا مس عام) */
var X137TXT=[[/الابلاغ/g,'الإبلاغ'],[/ابلاغ/g,'إبلاغ'],[/الاعلان/g,'الإعلان'],[/اعلانات/g,'إعلانات'],[/الاعلانات/g,'الإعلانات'],[/اعلان/g,'إعلان'],[/احدث/g,'أحدث'],[/اهتم/g,'اهتم']];
function x137Words(){
  try{
    if(!document.body||!document.createTreeWalker)return;
    var w=document.createTreeWalker(document.body,4,null,false);
    var n=w.nextNode();
    while(n){
      var v=n.nodeValue;
      if(v&&v.length<400&&/ابلاغ|اعلان|احدث|اهتم/.test(v)){
        var out=v;
        for(var i=0;i<X137TXT.length;i++){out=out.replace(X137TXT[i][0],X137TXT[i][1])}
        if(out!==v){n.nodeValue=out}
      }
      n=w.nextNode();
    }
  }catch(eW1){}
}
function x137Sync(){
  try{
    x137Css();
    x137Icons();
    /* استبدال نص السهم في كل أزرار الرجوع برسم SVG */
    var bs=document.querySelectorAll('.x136back');
    for(var i=0;i<bs.length;i++){
      var b=bs[i];
      if(b.getAttribute('data-x137svg')==='1')continue;
      if((b.textContent||'').indexOf('→')>=0||!b.querySelector('svg')){
        b.innerHTML=x137Chev();
      }
      b.setAttribute('data-x137svg','1');
    }
    x137Words();
  }catch(eS1){}
}
var __x137R=render;
render=function(){var o=__x137R();try{x137Sync()}catch(eX1){}return o};
try{x137Sync()}catch(eX2){}
try{setTimeout(function(){try{x137Sync()}catch(eT1){}},300)}catch(eT2){}
})();

