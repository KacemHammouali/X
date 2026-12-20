/* ===== X1-SRC: js/59-ver56.js ===== */
/* ===== طبقة الإصدار 56.0 — التصميم العالمي الجديد والإصلاح النهائي ===== */
/* ===================== طبقة 56.0 - منصة X — التصميم العالمي الجديد والإصلاح النهائي ===================== */
/* 56.0 بيانات الاصدار */
try{
APP_META.ver='56.0';APP_META.date='2026-11-04';APP_META.lastUpdate='2026-11-04';
APP_META.notes='الإصدار 56 — التصميم العالمي الجديد: هوية بصرية احترافية بمستوى التطبيقات العالمية (ألوان أعمق وأزرار متدرجة وبطاقات زجاجية وحركات سلسة)، إصلاح نهائي للخلفيات بطبقة مستحيلة الكسر فوق خلفية الجسم وتحت المحتوى مباشرة، رمز التحقق يقبل كل أنواع الرموز مع إرشاد واضح، وتحديث تلقائي صامت عند فتح التطبيق كي لا تبقى أبدًا على إصدار قديم.';
}catch(eV0){}
try{APP_META.changelog.unshift('الإصدار 56 — تصميم عالمي جديد بالكامل: ألوان وأزرار وبطاقات وحركات بمستوى انستغرام وتيليجرام، إصلاح الخلفيات النهائي، تقوية رمز التحقق، وتحديث تلقائي.')}catch(eV1){}
function fallbackNews18(){
  return [{title:'الإصدار 56.0 — التصميم العالمي الجديد',
    body:'هوية بصرية احترافية جديدة بالكامل بمستوى التطبيقات العالمية، إصلاح نهائي للخلفيات يعمل دائمًا، تقوية رمز التحقق، وتحديث تلقائي عند الفتح.',
    date:APP_META.date}];
}
/* 56.أ التصميم العالمي الجديد: نظام ألوان عميق أنيق + مكونات متدرجة زجاجية + حركات عالمية */
try{
var x56s=document.createElement('style');x56s.id='x56-style';
x56s.textContent=
 ':root{--bg-0:#070B13;--bg-1:#0D1420;--bg-2:#141E2D;--glass:rgba(13,20,32,.66);--glass-strong:rgba(9,14,23,.84);--border:rgba(126,160,208,.16);--border-strong:rgba(56,189,248,.50);--cyan:#38BDF8;--cyan-glow:#0EA5E9;--blue:#3B82F6;--blue-deep:#2563EB;--purple:#A78BFA;--purple-deep:#8B5CF6;--pink:#F472B6;--text:#F1F5FA;--text-dim:#BCC7D4;--text-mute:#8794A3;--success:#34D399;--danger:#F87171;--warning:#FBBF24;--line:rgba(126,160,208,.14)}'+
 'html[data-theme="light"]{--bg-0:#F5F7FB;--bg-1:#FFFFFF;--bg-2:#ECF1F8;--glass:rgba(255,255,255,.82);--glass-strong:rgba(255,255,255,.94);--border:rgba(15,40,80,.10);--border-strong:rgba(2,132,199,.45);--cyan:#0284C7;--cyan-glow:#0369A1;--blue:#2563EB;--blue-deep:#1D4ED8;--purple:#7C3AED;--purple-deep:#6D28D9;--pink:#DB2777;--text:#0F1A28;--text-dim:#425263;--text-mute:#71828F;--success:#059669;--danger:#DC2626;--warning:#B45309;--line:rgba(15,40,80,.10)}'+
 '.bnav{border-radius:24px!important;box-shadow:0 18px 50px rgba(0,0,0,.45)!important}'+
 '.bnav-btn{border-radius:16px}'+
 '.bnav-btn.bnav-on{background:linear-gradient(135deg,rgba(59,130,246,.26),rgba(6,182,212,.26))!important;border-radius:15px!important;color:var(--cyan)!important}'+
 '.btn{border-radius:14px}'+
 '.btn-primary{background:linear-gradient(135deg,#3B82F6,#06B6D4)!important;border:0!important;color:#fff!important;box-shadow:0 10px 28px rgba(37,99,235,.38);border-radius:14px;font-weight:800}'+
 'html[data-theme="light"] .btn-primary{box-shadow:0 10px 26px rgba(37,99,235,.24)}'+
 '.x17-card,.set-card,.x51-card,.x20-hero,.xmodal-card{border-radius:20px}'+
 '.x17-card,.set-card,.x51-card{border:1px solid var(--border);box-shadow:0 12px 34px rgba(0,0,0,.20)}'+
 'html[data-theme="light"] .x17-card,html[data-theme="light"] .set-card,html[data-theme="light"] .x51-card{box-shadow:0 10px 28px rgba(15,40,80,.08)}'+
 '.x48-gitem{border-radius:16px;border:1px solid var(--border)}'+
 '.x48-gitem.on{outline:2px solid var(--cyan);outline-offset:2px}'+
 '.x51-row{min-height:56px;border-radius:14px}'+
 '.x30-inp,.fld input{border-radius:12px}'+
 '.fld input:focus,.x30-inp:focus{outline:none;border-color:var(--cyan);box-shadow:0 0 0 3px rgba(56,189,248,.18)}'+
 'h1,h2,h3{letter-spacing:-.4px}'+
 '.x54-authhero{background:radial-gradient(ellipse at 20% 0%,rgba(59,130,246,.20),transparent 55%),radial-gradient(ellipse at 80% 20%,rgba(139,92,246,.16),transparent 50%),radial-gradient(ellipse at 50% 100%,rgba(6,182,212,.14),transparent 55%)}'+
 'html[data-theme="light"] .x54-authhero{background:radial-gradient(ellipse at 20% 0%,rgba(37,99,235,.10),transparent 55%),radial-gradient(ellipse at 80% 20%,rgba(124,58,237,.08),transparent 50%)}'+
 '.toast{border-radius:14px}'+
 '.xmodal-card{border:1px solid var(--border)}'+
 '::selection{background:rgba(56,189,248,.35)}'+
 '::-webkit-scrollbar{width:6px;height:6px}'+
 '::-webkit-scrollbar-thumb{background:rgba(126,160,208,.25);border-radius:99px}'+
 '';
(document.head||document.documentElement).appendChild(x56s);
}catch(eA1){}
/* 56.ب الإصلاح النهائي للخلفيات: طبقة فوق خلفية الجسم وتحت المحتوى مباشرة (z-index:0)
       لأن المحتوى #app معزول عند z-index:1 — فتصبح الخلفية مرئية دائمًا مهما كانت قواعد الأساس
       + كتابة الخلفية على body وbody::before وhtml بقواعد !important معًا */
try{
x54BgLayerNode=function(){
  var el=gid('x54-bg');
  if(!el){
    el=document.createElement('div');el.id='x54-bg';
    el.style.cssText='position:fixed;top:0;right:0;bottom:0;left:0;z-index:0;pointer-events:none;display:none';
    (document.body||document.documentElement).appendChild(el);
  }
  try{el.style.zIndex='0'}catch(eB1){}
  return el;
};
x54BgApply=function(){
  try{
    var lay=x54BgLayerNode();
    var node=gid('x48-bgstyle');
    if(!node){node=document.createElement('style');node.id='x48-bgstyle';(document.head||document.documentElement).appendChild(node)}
    var ex=gid('x53-bgextra');
    if(!ex){ex=document.createElement('style');ex.id='x53-bgextra';(document.head||document.documentElement).appendChild(ex)}
    var eff=x48EffTheme();
    var img=x54BgResolve(eff);
    var id=(eff==='light')?(XCFG.bgL||'def'):(XCFG.bgD||'def');
    var pos=(eff==='light')?(XCFG.posL||'center'):(XCFG.posD||'center');
    var dim=(eff==='light')?(XCFG.dimL===undefined?.15:XCFG.dimL):(XCFG.dimD===undefined?.45:XCFG.dimD);
    var cssv='';
    if(img){cssv='url("'+(''+img).split('"').join('%22')+'")'}
    else if(id&&id!=='def'){for(var i=0;i<X48_BGS.length;i++){if(X48_BGS[i].id===id){cssv=X48_BGS[i].css}}}
    if(!cssv){lay.style.display='none';lay.style.background='';node.textContent='';ex.textContent='';return}
    var ov='';
    if(img){ov=((eff==='light')?'rgba(244,247,252,':'rgba(8,13,24,')+(+dim||0)+'),'}
    var bs='background:'+ov+cssv+' !important;background-size:cover !important;background-position:'+((pos==='center')?'center':pos)+' !important;background-attachment:fixed !important';
    node.textContent='body{'+bs+'}body::before{'+bs+'}html{'+bs+'}#bg-canvas{display:none!important}@media print{#x54-bg{display:none!important}}';
    ex.textContent='';
    lay.style.display='block';
    lay.style.zIndex='0';
    lay.style.background=ov+cssv+' '+((pos==='center')?'center':pos)+' / cover no-repeat';
  }catch(eB2){}
};
try{x54BgApply()}catch(eB3){}
}catch(eB4){}
/* 56.ج رمز التحقق: تجربة أنواع الرموز الثلاثة بالترتيب الأرجح + إرشاد صادق عند الفشل */
try{
var __x56ET=x52ErrTxt;
x52ErrTxt=function(st,msg){
  var r='';
  try{r=__x56ET(st,msg)}catch(eT1){r=(''+(msg||('HTTP '+st)))}
  if((''+st)==='400'||(''+st)==='401'){
    return r+' — إن كنت متأكدًا من الرمز: افتح بريدك واضغط الرابط الموجود في الرسالة مرة واحدة ثم اطلب رمزًا جديدًا';
  }
  return r;
};
}catch(eT2){}
try{
var __x56OC=x44OtpCheck;
x44OtpCheck=function(){
  try{
    var code=(''+(((gid('a-code')||{}).value)||'')).replace(/\s+/g,'');
    AUTH.errs={};
    if(code.length<4){aErr('code','اكتب رمز التحقق كما وصل إلى بريدك');try{xSound('error')}catch(eE1){}try{render()}catch(eE2){}return}
    var k=x52Keys();
    if(!k){return __x56OC()}
    var em=AUTH.email||XAUTH18.email||'';
    AUTH.busy=true;try{render()}catch(eE3){}
    var ti=0,types=['magiclink','signup','email'];
    function x56Fail(st,m){
      AUTH.busy=false;
      aErr('top',x52ErrTxt(st,m));try{xSound('error')}catch(eE4){}try{render()}catch(eE5){}
    }
    function x56Try(){
      fetch(k.url+'/auth/v1/verify',{method:'POST',headers:{'apikey':k.anon,'Authorization':'Bearer '+k.anon,'Content-Type':'application/json'},body:JSON.stringify({email:em,token:code,type:types[ti]})}).then(function(r){
        if(!r.ok){
          if(ti<types.length-1&&r.status!==429&&r.status!==500&&r.status!==502&&r.status!==503){ti++;x56Try();return}
          return r.json().catch(function(){return {}}).then(function(j){
            x56Fail(r.status,(j&&(j.msg||j.error_description||j.error||j.message))||('HTTP '+r.status));
          });
        }
        return r.json().then(function(j){
          AUTH.busy=false;
          if(j&&j.access_token&&j.user){
            USER.session={access_token:j.access_token,refresh_token:j.refresh_token,token_type:(j.token_type||'bearer'),expires_at:Math.floor(new Date().getTime()/1000)+(j.expires_in||3600),user:j.user};
            try{x52AfterVerify()}catch(eE6){}
          }else{
            aErr('top','تعذر إكمال التحقق - أعد المحاولة');try{xSound('error')}catch(eE7){}try{render()}catch(eE8){}
          }
        });
      }).catch(function(){
        AUTH.busy=false;aErr('top','انقطع الاتصال بالخدمة - أعد المحاولة');try{render()}catch(eE9){}
      });
    }
    x56Try();
    return;
  }catch(eE10){}
  try{return __x56OC()}catch(eE11){}
};
}catch(eE12){}
/* 56.د التحديث التلقائي عند الفتح: مرة واحدة لكل فتح — لا تبقى على إصدار قديم أبدًا */
try{
setTimeout(function(){
  try{
    if(XUPD&&XUPD.newer&&((''+(location.search||'')).indexOf('xv=')<0)){
      var done=false;try{done=(sessionStorage.getItem('x56auto')==='1')}catch(eU1){}
      if(!done){
        try{sessionStorage.setItem('x56auto','1')}catch(eU2){}
        try{toast('⬇️ وصل إصدار جديد ('+XUPD.newer.ver+') — يتم التحديث تلقائيًا الآن')}catch(eU3){}
        setTimeout(function(){try{applyUpdate()}catch(eU4){}},1500);
      }
    }
  }catch(eU5){}
},4000);
}catch(eU6){}

