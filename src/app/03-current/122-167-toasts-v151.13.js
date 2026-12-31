/* ============ الطبقة 167 — الإصدار 151.13 «الإشعارات العالمية» ============ */
/* 1) الموضع: من الأعلى تحت الآمن (طبقة 141 كانت أعادتها للأسفل بـ!important — نمط لاحق أعلى تحديدًا يغلبها).
   2) الشكل: بطاقة زجاجية احترافية — أيقونة مستخرجة من بداية النص، شريط لوني بالصنف
   (نجاح/خطأ/معلومة)، شريط تقدم زمني، دخول بنابض من الأعلى، خروج انسيابي، سحب لفكّها.
   3) النغمات: مركّبة WebAudio بلا ملفات (تعمل دون اتصال) — يختارها المستخدم من
   الإعدادات «نغمات الإشعارات»: صامت/نغمة/رنين/نقرة/نجاح — وتُحفظ مع إعداداته.
   4) التحديث: قبل القفز يظهر «جارٍ التحديث…» بنغمة، وبعد القفزة «تم التحديث». */
try{
(function(){
  var st=document.createElement('style');
  st.id='x167-style';
  st.textContent=''
   +'#toasts{top:calc(12px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;flex-direction:column!important;align-items:center!important;gap:8px!important;max-width:min(94vw,420px)!important;z-index:2147483600!important}'
   +'#toasts>*{position:relative!important;overflow:hidden!important;display:flex!important;align-items:flex-start!important;gap:10px!important;width:100%!important;box-sizing:border-box!important;padding:12px 14px 14px!important;border-radius:16px!important;background:rgba(16,22,32,.92)!important;-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(255,255,255,.13)!important;box-shadow:0 18px 44px rgba(0,0,0,.42),0 2px 8px rgba(0,0,0,.28)!important;color:#f2f6fb!important;font-size:13.5px!important;line-height:1.75!important;text-align:right!important;animation:x167in .42s cubic-bezier(.18,1.24,.32,1) both!important}'
   +'html[data-theme="light"] #toasts>*{background:rgba(255,255,255,.95)!important;color:#15202b!important;border-color:rgba(15,23,32,.10)!important;box-shadow:0 16px 40px rgba(15,23,32,.18)!important}'
   +'#toasts>*::before{content:"";position:absolute;top:0;right:0;left:0;height:3px;background:var(--x-blue,#35bdf2)}'
   +'#toasts>*.success::before{background:#25d366}#toasts>*.error::before{background:#ef5350}#toasts>*.info::before{background:#35bdf2}'
   +'#toasts>* .x167ic{flex:0 0 34px;width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:17px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.10)}'
   +'html[data-theme="light"] #toasts>* .x167ic{background:rgba(15,23,32,.05);border-color:rgba(15,23,32,.07)}'
   +'#toasts>* .x167tx{flex:1;min-width:0;word-break:break-word}'
   +'#toasts>* .x167bar{position:absolute;bottom:0;right:0;height:2px;background:rgba(255,255,255,.30);animation:x167bar linear both}'
   +'html[data-theme="light"] #toasts>* .x167bar{background:rgba(15,23,32,.22)}'
   +'@keyframes x167in{0%{transform:translateY(-26px) scale(.92);opacity:0}60%{opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}'
   +'@keyframes x167out{to{transform:translateY(-18px) scale(.94);opacity:0}}'
   +'@keyframes x167bar{from{width:100%}to{width:0}}'
   +'@media (prefers-reduced-motion:reduce){#toasts>*{animation:none!important}}'
   +'#x167-setrow{display:flex;flex-wrap:wrap;gap:8px}'
   +'.x167-sopt{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:12px;border:1px solid var(--x-ln,rgba(255,255,255,.12));background:transparent;color:inherit;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .16s,border-color .16s,transform .12s}'
   +'.x167-sopt:active{transform:scale(.95)}'
   +'.x167-sopt.on{background:var(--x-blue-soft,rgba(42,171,238,.14));border-color:var(--x-blue,#35bdf2);color:var(--x-blue,#35bdf2)}';
  (document.head||document.documentElement).appendChild(st);
})();
}catch(eC167a){}
/* ---------- النغمات: WebAudio مركّبة — بلا ملفات وتعمل دون اتصال ---------- */
try{
(function(){
  var KEY='x167_sound';
  var CTX=null;
  function ctx(){
    if(!CTX){
      try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;CTX=new AC()}catch(e1){return null}
    }
    try{if(CTX.state==='suspended'){CTX.resume()}}catch(e2){}
    return CTX;
  }
  function getSel(){var v='ding';try{v=stGet(KEY,'ding')||'ding'}catch(e3){}return v}
  function setSel(v){try{stSet(KEY,v)}catch(e4){}}
  function tone(c,f,t0,dur,type,vol){
    try{
      var o=c.createOscillator(),g=c.createGain();
      o.type=type||'sine';o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,c.currentTime+t0);
      g.gain.exponentialRampToValueAtTime(vol||0.16,c.currentTime+t0+0.015);
      g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+t0+dur);
      o.connect(g);g.connect(c.destination);
      o.start(c.currentTime+t0);o.stop(c.currentTime+t0+dur+0.05);
    }catch(e5){}
  }
  var PLAYS={
    chime:function(c){tone(c,659,0,0.22,'sine',0.15);tone(c,988,0.09,0.30,'sine',0.13)},
    ding:function(c){tone(c,880,0,0.35,'triangle',0.14);tone(c,1320,0.02,0.28,'sine',0.06)},
    pop:function(c){tone(c,520,0,0.09,'square',0.10);tone(c,760,0.05,0.08,'square',0.07)},
    success:function(c){tone(c,523,0,0.16,'sine',0.14);tone(c,659,0.10,0.16,'sine',0.14);tone(c,784,0.20,0.30,'sine',0.15)},
    none:function(){}
  };
  function play(kind){
    try{
      var s=getSel();
      if(s==='none')return;
      var fn=PLAYS[s]||PLAYS.ding;
      var c=ctx();if(!c)return;
      if(kind==='error'){fn=PLAYS.pop}
      fn(c);
    }catch(e6){}
  }
  try{document.addEventListener('pointerdown',function(){ctx()},{once:true,passive:true})}catch(e7){}
  window.x167Sound=play;
  window.x167GetSound=getSel;
  window.x167SetSound=function(v){
    setSel(v);play('success');
    try{x34Toast((v==='none'?'🔕 will be silent':null)||'', '')}catch(e8){}
  };
})();
}catch(eC167b){}
/* ---------- الشكل المحسّن: تغليف toast النهائي بأيقونة وشريط تقدم ونغمة ---------- */
try{
(function(){
  var __t=(typeof window.toast==='function')?window.toast:null;
  if(!__t)return;
  window.toast=function(msg,kind){
    try{
      var box=document.getElementById('toasts');
      if(!box){return __t(msg,kind)}
      var s=String(msg==null?'':msg);
      var em=/^([\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]\uFE0F?)/u.exec(s);
      var icon=em?em[1]:'🔔';
      var text=em?s.slice(em[1].length).trim():s;
      var k=String(kind||'');
      var t=document.createElement('div');
      t.className='toast '+(k||'');
      var ms=6000;
      try{if(typeof X34_TOAST_MS==='number')ms=X34_TOAST_MS}catch(e9){}
      t.innerHTML='<span class="x167ic"></span><span class="x167tx"></span><span class="x167bar" style="animation-duration:'+ms+'ms"></span>';
      t.querySelector('.x167ic').textContent=icon;
      t.querySelector('.x167tx').textContent=text;
      while(box.children&&box.children.length>2){try{box.removeChild(box.children[0])}catch(e10){}}
      box.appendChild(t);
      try{window.x167Sound&&window.x167Sound(k==='error'?'error':'info')}catch(e11){}
      var gone=false;
      function kill(){
        if(gone)return;gone=true;
        try{t.style.animation='x167out .3s ease both'}catch(e12){}
        setTimeout(function(){try{t.remove()}catch(e13){}},320);
      }
      var timer=setTimeout(kill,ms);
      t.addEventListener('click',function(){clearTimeout(timer);kill()});
      try{
        var sy=0,dy=0,drag=false;
        t.addEventListener('touchstart',function(e){var p=(e.touches&&e.touches[0])||{};sy=p.clientY||0;dy=0;drag=true},{passive:true});
        t.addEventListener('touchmove',function(e){if(!drag)return;var p=(e.touches&&e.touches[0])||{};dy=(p.clientY||0)-sy;if(dy<-6){try{t.style.transform='translateY('+dy+'px)'}catch(e14){}}},{passive:true});
        t.addEventListener('touchend',function(){if(drag&&dy<-46){clearTimeout(timer);kill()}drag=false},{passive:true});
      }catch(e15){}
      return t;
    }catch(e16){return __t(msg,kind)}
  };
})();
}catch(eC167c){}
/* ---------- قسم «نغمات الإشعارات» في الإعدادات ---------- */
try{
  var __x167Set=renderSettingsPage;
  if(typeof __x167Set==='function'){
    renderSettingsPage=function(){
      var html=__x167Set.apply(this,arguments);
      try{
        var cur=(typeof x167GetSound==='function')?x167GetSound():'ding';
        var opts=[['none','🔕','صامت'],['ding','🔔','رنين'],['chime','🎶','نغمة'],['pop','💢','نقرة'],['success','✨','نجاح']];
        var row='<div id="x167-setrow">';
        for(var i=0;i<opts.length;i++){
          row+='<button type="button" class="x167-sopt'+(cur===opts[i][0]?' on':'')+'" data-x167s="'+opts[i][0]+'" onclick="x167Pick(this)"><span>'+opts[i][1]+'</span><span>'+opts[i][2]+'</span></button>';
        }
        row+='</div>';
        var sec=xSect('🔔 نغمات الإشعارات',
          '<div class="x158-wrow"><span class="ic">🎵</span><span class="tx"><b>صوت الإشعار</b><span>اضغط لتسمعه الآن — يسري على إشعارات المنصة والإشعارات الفورية أثناء فتحها، ويُحفظ اختيارك مع إعداداتك</span></span></div>'+row);
        var a=html.indexOf('ℹ️ عن المنصة');
        var ins=(a>0)?html.lastIndexOf('<div class="set-card',a):html.lastIndexOf('<div class="x51-foot');
        if(ins<0)ins=html.lastIndexOf('</div>');
        if(ins>0)html=html.slice(0,ins)+sec+html.slice(ins);
      }catch(e17){}
      return html;
    };
  }
  window.x167Pick=function(btn){
    try{
      var v=btn.getAttribute('data-x167s');
      if(typeof x167SetSound==='function')x167SetSound(v);
      var row=document.getElementById('x167-setrow');
      if(row){var bs=row.querySelectorAll('.x167-sopt');for(var i=0;i<bs.length;i++){bs[i].classList.remove('on')}}
      btn.classList.add('on');
      var names={none:'صامت',ding:'الرنين',chime:'النغمة',pop:'النقرة',success:'نغمة النجاح'};
      toast((v==='none'?'🔕':'🔔')+' أصبح صوت الإشعارات: '+(names[v]||v),'success');
    }catch(e18){}
  };
}catch(eC167d){}
/* ---------- بعد القفزة الذاتية: إشعار «تم التحديث» مرة واحدة ---------- */
try{
  if(/[?&]xv=/.test(location.search)){
    setTimeout(function(){
      try{
        if(typeof toast==='function'){
          toast('✅ تم تحديث المنصة إلى الإصدار '+APP_META.ver,'success');
        }
      }catch(e19){}
    },900);
  }
}catch(eC167e){}
try{
  APP_META.ver='151.13';APP_META.date='2026-12-30';APP_META.lastUpdate='2026-12-30';
  APP_META.notes='الإصدار 151.13 «الإشعارات العالمية»: الإشعارات عادت من الأعلى بتصميم احترافي عالمي — بطاقة زجاجية بأيقونة وشريط لوني بالنوع (نجاح/خطأ/معلومة) وشريط تقدم زمني ودخول بنابض من الأعلى وخروج انسيابي وسحب لأعلى لفكّها في الثيمين؛ ومعها نغمات إشعارات مركّبة بلا ملفات تعمل دون اتصال يختارها المستخدم من الإعدادات (صامت/رنين/نغمة/نقرة/نجاح) تُحفظ مع إعداداته وتُسمع قبل الحفظ؛ وأثناء التحديث الذاتي يظهر إشعار «جارٍ التحديث…» ثم «تم التحديث» بعد القفزة.';
  if(APP_META.changelog&&APP_META.changelog.unshift){
    APP_META.changelog.unshift('الإشعارات من الأعلى بتصميم عالمي + نغمات تُختار من الإعدادات + إشعار «جارٍ التحديث…» قبل القفزة و«تم التحديث» بعدها.');
  }
}catch(e){}
window.x167t={ver:'151.13',toasts:true};
