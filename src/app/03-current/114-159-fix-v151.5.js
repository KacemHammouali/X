/* ============ الطبقة 159 — الإصدار 151.5 «إصلاحات تدقيق الفيديو» ============ */
/* الإصلاحات: تكرار وسم التخزين وأرقامه المعكوسة RTL، موضع بطاقة «العالمية» فوق تذييل الإصدار،
   دمج سطرَي تذييل X.HAK المكررين، وميض الإقلاع الأبيض (خلفية فورية في index.html)،
   توجيه LTR للمعادلات والمقاطع اللاتينية داخل خلاصة الدرس، تصغير زر العودة للأعلى
   وإخفاؤه داخل النماذج، وحواجز حماية لمعاينة الصورة الشخصية وحلقة التحميل. */
try{
(function(){
'use strict';

/* ---------- 1. أنماط الطبقة ---------- */
function x159Style(){
  var css=''
   +'@media(max-width:640px){.p-grid{grid-template-columns:1fr!important}}'
   +'#x75top{width:36px!important;height:36px!important}'
   +'#x75top span{font-size:17px!important}'
   +'.pv-head{overflow:visible!important}'
   +'.av-pv{flex:none!important;max-width:100%}'
   +'.av-pv img{width:100%!important;height:100%!important;object-fit:cover!important}'
   +'#x106-ovl{display:flex!important;align-items:center!important;justify-content:center!important}'
   +'#x106-card{margin:0!important}'
   +'.kp-pts li .x159l{direction:ltr;unicode-bidi:isolate;display:inline-block}';
  try{
    var st=document.createElement('style');
    st.id='x159-style';
    st.textContent=css;
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
}

/* ---------- 2. توجيه LTR للمقاطع اللاتينية/الرياضية داخل النص العربي ---------- */
function x159Bidi(html){
  try{
    return String(html).replace(/>([^<]+)</g,function(m,txt){
      return '>'+txt.replace(/[A-Za-z0-9][A-Za-z0-9\s\+\-\^\=\(\)\.\/\\%]{2,}/g,function(seg){
        if(/^\s+$/.test(seg))return seg;
        return '<span class="x159l" dir="ltr">'+seg+'</span>';
      })+'<';
    });
  }catch(e){return html}
}
var __x159Kp=(typeof kpHTML==='function')?kpHTML:null;
if(__x159Kp){
  kpHTML=function(cid){
    try{return x159Bidi(__x159Kp(cid))}catch(e){return __x159Kp(cid)}
  };
}

/* ---------- 3. زر العودة للأعلى: يختفي داخل النماذج ---------- */
try{
  window.addEventListener('scroll',function(){
    setTimeout(function(){
      try{
        var b=document.getElementById('x75top');
        if(!b||b.style.display==='none')return;
        var fm=document.querySelector('.auth-card,.xmodal-card,#x106-ovl');
        if(!fm)return;
        var r=fm.getBoundingClientRect();
        if(r.top<window.innerHeight&&r.bottom>0){b.style.display='none'}
      }catch(e){}
    },0);
  },true);
}catch(e){}

try{x159Style()}catch(e){}
})();

/* ---------- 4. ختم الإصدار ---------- */
try{
  APP_META.ver='151.5';APP_META.date='2026-12-25';APP_META.lastUpdate='2026-12-25';
  APP_META.notes='الإصدار 151.5 «إصلاحات تدقيق الفيديو»: إصلاح تكرار وسوم التخزين في الإعدادات وانعكاس أرقام MB/KB في العربية بتوجيه LTR معزول، نقل بطاقة «التجربة العالمية» فوق تذييل الإصدار، دمج سطرَي تذييل المؤسسة المكررين، معالجة وميض الإقلاع الأبيض بخلفية داكنة فورية قبل تحميل الأنماط، توجيه المعادلات والمقاطع اللاتينية داخل خلاصة الدرس، تصغير زر العودة للأعلى وإخفاؤه داخل النماذج، وحواجز حماية لمعاينة الصورة الشخصية وحلقة التحميل.';
  APP_META.changelog.unshift('إصلاحات تدقيق الفيديو: تخزين بلا تكرار وبأرقام سليمة الاتجاه، بطاقة العالمية فوق التذييل، تذييل مؤسسي بلا تكرار، بلا ومضة بيضاء عند الإقلاع، معادلات خلاصة الدرس باتجاه سليم، زر أعلى أصغر ويختفي في النماذج.');
}catch(e){}
window.x159t={ver:'151.5',bidi:true};
}catch(e){}
