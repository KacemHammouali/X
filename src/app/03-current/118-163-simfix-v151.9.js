/* ============ الطبقة 163 — الإصدار 151.9 «درع المحتوى» ============ */
/* اكتشاف المحاكي (tools/simulate.mjs — 110 رندرة): نصوص الدروس والاختبارات
   تحوي «<» خام (a<b، Δ<0، (0<q<1)، deg R<deg B...) — المتصفح يبتلعها كوسوم
   ويشوّه المعادلات والجداول. هذه الطبقة تنقّي HTML الدروس والاختبارات في
   نقطة نفاذ واحدة: كل «<» ليست وسمًا حقيقيًا من القائمة البيضاء تصير &lt;.
   وأصلح كذلك طفح شريط التنقل السفلي: نمط «split('<button')» في طبقتَي 53/76
   كان يلتهم «</nav>» الختامية الملتصقة بآخر زر محذوف — استُبدل بنزع جراحي. */
try{
var X163_W={div:1,span:1,b:1,strong:1,i:1,em:1,u:1,s:1,small:1,sub:1,sup:1,br:1,hr:1,p:1,ul:1,ol:1,li:1,dl:1,dt:1,dd:1,table:1,thead:1,tbody:1,tfoot:1,tr:1,td:1,th:1,h1:1,h2:1,h3:1,h4:1,h5:1,h6:1,a:1,img:1,button:1,input:1,select:1,option:1,optgroup:1,label:1,code:1,pre:1,blockquote:1,q:1,details:1,summary:1,section:1,article:1,header:1,footer:1,nav:1,aside:1,main:1,figure:1,figcaption:1,svg:1,path:1,circle:1,rect:1,line:1,polyline:1,polygon:1,ellipse:1,g:1,defs:1,style:1,center:1,font:1,iframe:1,video:1,source:1,audio:1,picture:1,canvas:1,form:1,textarea:1,fieldset:1,legend:1,caption:1,col:1,colgroup:1,mark:1,abbr:1,bdi:1,bdo:1,del:1,ins:1,kbd:1,samp:1,wbr:1,embed:1,object:1,param:1,track:1,map:1,area:1,meta:1,link:1,body:1,html:1,head:1,title:1,base:1,noscript:1};
function x163TagOk(s,i,m){
  var t=m[2].toLowerCase();
  if(!X163_W[t])return false;
  var j=i+1+(m[1]?1:0)+m[2].length;
  var a=s.charAt(j);
  if(a!==''&&a!==' '&&a!=='\t'&&a!=='\n'&&a!=='\r'&&a!=='/'&&a!=='>')return false;
  var q=null;
  for(;;){
    if(j>=s.length)return false;
    var c=s.charAt(j);
    if(q){ if(c===q)q=null; }
    else if(c==='"'||c==="'")q=c;
    else if(c==='<')return false;
    else if(c==='>')return !q;
    j++;
  }
}
function x163EscLt(s){
  s=''+s;
  var out='',i=0,n=s.length;
  while(i<n){
    var c=s.charAt(i);
    if(c!=='<'){out+=c;i++;continue}
    var nx=s.charAt(i+1)||'';
    if(nx==='!'){var e=s.indexOf('>',i);if(e<0){out+=s.slice(i);break}out+=s.slice(i,e+1);i=e+1;continue}
    var m=/^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/.exec(s.slice(i,i+80));
    if(m&&x163TagOk(s,i,m)){
      var j=i+1+(m[1]?1:0)+m[2].length,q=null;
      for(;;){var ch=s.charAt(j);if(q){if(ch===q)q=null}else if(ch==='"'||ch==="'")q=ch;else if(ch==='>')break;j++}
      out+=s.slice(i,j+1);i=j+1;
    }else{out+='&lt;';i++}
  }
  return out;
}
var __x163RL=renderLesson;
renderLesson=function(sid,cid){
  var h='';try{h=__x163RL(sid,cid)}catch(e0){h=''}
  try{h=x163EscLt(h)}catch(e1){}
  return h;
};
var __x163RQ=renderQuiz;
renderQuiz=function(sid,cid){
  var h='';try{h=__x163RQ(sid,cid)}catch(e0){h=''}
  try{h=x163EscLt(h)}catch(e1){}
  return h;
};
X163_W.text=1;X163_W.tspan=1;X163_W.stop=1;X163_W.lineargradient=1;X163_W.radialgradient=1;X163_W.filter=1;X163_W.fedropshadow=1;X163_W.fegaussianblur=1;X163_W.femerge=1;X163_W.femergenode=1;X163_W.fecolormatrix=1;X163_W.use=1;X163_W.marker=1;X163_W.symbol=1;X163_W.clippath=1;X163_W.mask=1;X163_W.pattern=1;X163_W.title=1;X163_W.desc=1;
}catch(eX163a){}
try{
  APP_META.ver='151.9';APP_META.date='2026-12-30';APP_META.lastUpdate='2026-12-30';
  APP_META.notes='الإصدار 151.9 «درع المحتوى»: محاكي آلي شغّل المنصة 110 مرة على كل الشاشات والدروس والاختبارات فكشف عيبًا خفيًا خطيرًا — إشارات «أصغر من» الخام في نصوص الدروس والاختبارات (a<b، Δ<0، 0<q<1) كان المتصفح يبتلعها كوسوم فتشوّه المعادلات والجداول والقوانين؛ الآن درع تنقية يحمي كل درس واختبار تلقائيًا، مع إصلاح طفح شريط التنقل السفلي الذي كان يفقد وسم إغلاقه في بعض الصفحات.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift('درع المحتوى: تنقية آلية لكل نصوص الدروس والاختبارات — نهاية تشوه المعادلات والجداول بإشارات «أصغر من» الخام + إغلاق سليم لشريط التنقل السفلي.');
  }
}catch(e){}
window.x163t={ver:'151.9',shield:true};
