/* ===== X1-SRC: js/146-assets-v143.0.js ===== */
/* 143.0 — «الأصول المهشّمة: بنية التحقق» — 2026-12-17 — مؤسسة X.HAK (HAMMOUALI Kacem)
   المرحلة 4 من الترحيل المعماري — الجزء الآمن أولاً:
   (1) بيان أصول مهشّمة في versions.json (حقل assets: مسار مُسمّى بالمحتوى + md5 + ck + حجم)
       لكل من js/00-keys.js وjs/02-katex.min.js وjs/03-katex-auto.min.js وjs/x-app.js وcss/x.css.
   (2) مدقق x146: يجلب البيان ويحسب بصمة ck لكل ملف حي ويقارن — كشف أي انحراف بين
       المخزون المحلي/ذاكرة عامل الخدمة والنسخة الرسمية (قراءة فقط: لا مسح ولا إعادة
       تحميل ولا تغيير مسارات — الأجهزة القديمة لا تتأثر إطلاقًا).
   (3) التحقق التلقائي مقيّد بمرة كل 20 ساعة (localStorage) + نداء يدوي window.x146.verify().
   (4) ختم الإصدار 143.0 — الكلمة الأخيرة بعد كل الطبقات.
   كل شيء ES5 خالص داخل try/catch — لا شيء يرمي خارجها.
   © 2026 مؤسسة X.HAK — جميع الحقوق محفوظة. */
(function(){
try{
  var X146_FILES=['js/00-keys.js','js/02-katex.min.js','js/03-katex-auto.min.js','js/x-app.js','css/x.css'];
  var X146_THROTTLE=20*60*60*1000;
  function x146ck(s){
    var h=0>>>0;
    for(var i=0;i<s.length;i++){h=(((h*31)+s.charCodeAt(i))>>>0)>>>0;}
    return h;
  }
  function x146ls(k){
    try{return window.localStorage?window.localStorage.getItem(k):null}catch(eL1){return null}
  }
  function x146lsSet(k,v){
    try{if(window.localStorage)window.localStorage.setItem(k,v)}catch(eL2){}
  }
  window.x146={ver:'143.0',ck:x146ck,files:X146_FILES,state:'idle',detail:[],checkedAt:null,
    verify:function(){try{x146go()}catch(eV0){}}};

  function x146settle(results,okAll){
    window.x146.detail=results;
    window.x146.state=okAll?'ok':'mismatch';
    try{window.x146.checkedAt=new Date().toISOString()}catch(eD1){}
    x146lsSet('x146.last',String(Date.now()));
    try{if(window.console&&console.info)console.info('[x146] assets '+(okAll?'verified '+results.length+'/'+results.length:'MISMATCH — راجع window.x146.detail'))}catch(eC1){}
  }

  function x146check(manifest){
    var assets=(manifest&&manifest.assets)||[];
    var map={};
    for(var i=0;i<assets.length;i++){map[assets[i].src||assets[i].path]=assets[i]}
    var results=[];
    var okAll=true;
    var pending=X146_FILES.length;
    function done(){if(pending===0){x146settle(results,okAll)}}
    for(var k=0;k<X146_FILES.length;k++){
      (function(p){
        var ent=map[p]||map['./'+p];
        if(!ent||!ent.ck){
          results.push({path:p,ok:false,why:'no-manifest'});
          okAll=false;pending--;done();return;
        }
        var done0=false;
        function fail(why){if(done0)return;done0=true;results.push({path:p,ok:false,why:why});okAll=false;pending--;done()}
        function pass(t){
          if(done0)return;done0=true;
          var ck=x146ck(t);
          var ok=(ck===ent.ck);
          results.push({path:p,ok:ok,ck:ck,expect:ent.ck,md5:ent.md5});
          if(!ok)okAll=false;
          pending--;done();
        }
        try{
          fetch(p+'?cb='+Date.now()).then(function(r){
            if(!r||!r.ok){fail('http');return null}
            return r.text();
          }).then(function(t){if(t===null){fail('http');return}pass(t)}).catch(function(){fail('fetch')});
        }catch(eF1){fail('fetch')}
      })(X146_FILES[k]);
    }
  }

  function x146go(){
    if(!window.fetch){window.x146.state='unsupported';return}
    window.x146.state='checking';
    try{
      fetch('versions.json?cb='+Date.now()).then(function(r){return r.json()}).then(function(j){
        x146check(j);
      }).catch(function(){window.x146.state='error'});
    }catch(eG1){window.x146.state='error'}
  }

  function x146auto(){
    try{
      if(!navigator.onLine)return;
      var last=parseInt(x146ls('x146.last')||'0',10)||0;
      if(Date.now()-last<X146_THROTTLE){window.x146.state='throttled';return}
      x146go();
    }catch(eA1){}
  }

  function x146boot(){try{setTimeout(x146auto,6000)}catch(eB1){}}
  try{
    if(document.readyState==='complete'){x146boot()}
    else if(window.addEventListener){window.addEventListener('load',x146boot,false)}
    else{window.attachEvent('onload',x146boot)}
  }catch(eB0){x146boot()}
}catch(e146){}
/* ---------- ختم الإصدار 143.0 — الكلمة الأخيرة بعد كل الطبقات ---------- */
try{APP_META.ver='143.0';APP_META.date='2026-12-17';APP_META.lastUpdate='2026-12-17';}catch(eVF1430){}
try{
  APP_META.notes='الإصدار 143.0 «الأصول المهشّمة: بنية التحقق»: بيان أصول مهشّمة (مسار مُسمّى بالمحتوى + بصمات md5 وck) لملفات التطبيق الخمسة في versions.json، ومدقق x146 يكشف أي انحراف بين ذاكرتك والنسخة الرسمية بلا أي مسح ولا إعادة تحميل ولا تغيير مسارات — الأجهزة القديمة لم تتأثر إطلاقًا. كل إصلاحات 139.1 باقية كاملة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift({ver:'143.0',date:'2026-12-17',notes:'الأصول المهشّمة: بيان بصمات تحقق للملفات الخمسة + مدقق x146 يكشف أي انحراف بلا مسح ولا إعادة تحميل، والتحقق التلقائي مرة كل 20 ساعة.'});
  }
}catch(eN1430){}
try{if(window.x139ut){window.x139ut.ver=APP_META.ver}}catch(eXU2){}
try{if(window.x138bt){window.x138bt.ver=APP_META.ver}}catch(eXB2){}
try{if(window.x1391){window.x1391.ver=APP_META.ver}}catch(eX91){}
window.x146.ver=APP_META.ver;
})();
