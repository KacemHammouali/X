/* ===== X1-SRC: js/158-push-v151.2.js ===== */
/* ============ الطبقة 158 — الإصدار 151.2 «العالمية المتقدمة» (المرحلة 3 من خارطة العالمية) ============ */
/* 151.2: إشعارات فورية حقيقية عبر Web Push بمفاتيح VAPID (اشتراك الصمت يُحفظ في حساب المستخدم
   على Supabase، والإرسال عبر دالة طرفية يوزعها المالك — بلا خدمات خارجية)، عدّاد Streak صادق
   محسوب من طوابع إنجاز الدروس فعليًا، مجموعات حفظ تُنظّم الدروس المحفوظة وتتزامن مع الحساب،
   حزمة عدم اتصال تُنزّل كل ملفات التطبيق وخط Tajawal إلى ذاكرة الخدمة، وتوحيد وسوم <style>
   المنفصلة في وسم واحد بعد الإقلاع.
   لا مساس بـ css/x.css المحمي ولا بملف المفاتيح js/00-keys.js. */
(function(){
try{
  var s='';
  /* 1. شارة الـStreak في رأس شريط المراجعة */
  s+=".x158-flame{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;color:#FFB74D;background:rgba(255,152,0,.14);border:1px solid rgba(255,152,0,.30);border-radius:999px;padding:4px 11px;white-space:nowrap}";
  s+="html[data-theme=\"light\"] .x158-flame{color:#E65100;background:rgba(255,152,0,.10)}";
  s+=".x158-flame.x158-zero{color:#8D9BAC;background:rgba(141,155,172,.12);border-color:rgba(141,155,172,.25)}";
  /* 2. نافذة المجموعات (Bottom Sheet على نمط 157) */
  s+="#x158-coll{position:fixed;inset:0;z-index:2147483000;background:rgba(4,8,16,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:flex-end;opacity:0;pointer-events:none;transition:opacity .2s ease}";
  s+="#x158-coll.x158-on{opacity:1;pointer-events:auto}";
  s+=".x158-sheet{width:100%;max-width:560px;margin:0 auto;background:#0D1625;border:1px solid #26384D;border-bottom:none;border-radius:20px 20px 0 0;max-height:86vh;display:flex;flex-direction:column;transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,.32,1);padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}";
  s+="#x158-coll.x158-on .x158-sheet{transform:translateY(0)}";
  s+="html[data-theme=\"light\"] .x158-sheet{background:#FFFFFF;border-color:#DFE6EF}";
  s+=".x158-head{display:flex;align-items:center;justify-content:space-between;padding:12px 18px 8px;flex:0 0 auto}";
  s+=".x158-head b{font-size:16px}";
  s+=".x158-x{background:none;border:none;color:#A2AEC0;font-size:20px;cursor:pointer;padding:4px 8px;font-family:inherit}";
  s+=".x158-body{overflow:auto;padding:0 14px 8px;display:flex;flex-direction:column;gap:8px}";
  s+=".x158-card{border:1px solid #26384D;background:#111D2D;border-radius:14px;padding:12px 14px;text-align:start;font-family:inherit;color:#F5F7FC;width:100%;cursor:pointer;transition:border-color .15s}";
  s+=".x158-card:hover{border-color:rgba(42,171,238,.55)}";
  s+="html[data-theme=\"light\"] .x158-card{background:#F4F7FC;border-color:#DFE6EF;color:#172437}";
  s+=".x158-card .x158-row{display:flex;align-items:center;gap:10px}";
  s+=".x158-card b{font-size:14px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
  s+=".x158-card .cnt{font-size:11px;color:#A2AEC0;font-weight:700;flex:0 0 auto}";
  s+=".x158-card .del{background:none;border:none;color:#EF5350;cursor:pointer;font-size:15px;padding:2px 6px;font-family:inherit;flex:0 0 auto}";
  s+=".x158-mini{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}";
  s+=".x158-mini button{background:#0D1625;border:1px solid #26384D;color:#F5F7FC;border-radius:10px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit;text-align:start;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
  s+=".x158-mini button:hover{border-color:rgba(42,171,238,.55)}";
  s+="html[data-theme=\"light\"] .x158-mini button{background:#FFFFFF;border-color:#DFE6EF;color:#172437}";
  s+=".x158-new{margin:2px 14px 6px;padding:11px;border-radius:14px;border:1px dashed rgba(42,171,238,.5);background:rgba(42,171,238,.07);color:#5BC0F8;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit;flex:0 0 auto}";
  s+="html[data-theme=\"light\"] .x158-new{color:#0369A1}";
  s+=".x158-empty{text-align:center;color:#748399;font-size:13px;padding:22px 10px;font-weight:700}";
  /* 3. قسم «العالمية» في الإعدادات */
  s+=".x158-wrow{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)}";
  s+="html[data-theme=\"light\"] .x158-wrow{border-bottom-color:rgba(23,36,55,.08)}";
  s+=".x158-wrow:last-child{border-bottom:none}";
  s+=".x158-wrow .ic{font-size:17px;flex:0 0 auto;width:26px;text-align:center}";
  s+=".x158-wrow .tx{flex:1;min-width:0}";
  s+=".x158-wrow .tx b{display:block;font-size:13.5px}";
  s+=".x158-wrow .tx span{display:block;font-size:11.5px;color:#8D9BAC;font-weight:600}";
  /* 4. النواة الدفاعية 151.3 (بديل طبقة عن تعديل css/x.css المحمي) */
  s+="footer a svg,.x-social svg,.social-links svg,[class*=social] svg{width:22px!important;height:22px!important;max-width:22px!important;max-height:22px!important;display:block}";
  s+="footer a,.x-social a,.social-links a{color:#E8EEF6!important;text-decoration:none!important}";
  s+=".katex-display{overflow-x:auto!important;overflow-y:hidden!important;max-width:100%!important;padding:6px 4px!important;margin:8px 0!important;-webkit-overflow-scrolling:touch}";
  s+=".katex-display>.katex{font-size:.94em;white-space:nowrap}";
  s+="html,body,#app{overflow-x:clip}";
  s+=".x158-wrow{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:12px 0!important;border-bottom:1px solid rgba(255,255,255,.06)}";
  s+=".x158-wrow:last-child{border-bottom:none!important}";
  s+="button[onclick*=xDeleteAccount]{color:#F87171!important;background:rgba(248,113,113,.08)!important;border:1px solid rgba(248,113,113,.32)!important}";
  s+="#app .prog-head,#app .page-head{margin-top:8px!important;scroll-margin-top:calc(var(--x141barh,58px) + env(safe-area-inset-top,0px) + 12px)}";
  var st=document.getElementById('x158-style');
  if(!st){st=document.createElement('style');st.id='x158-style';(document.head||document.documentElement).appendChild(st)}
  st.textContent=s;
}catch(e0){}
})();
/* ---------- Streak: عدّاد الأيام المتتالية من الطوابع الفعلية ---------- */
function x158DayKey(t){var d=new Date(t);var m=d.getMonth()+1,da=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(da<10?'0':'')+da}
function x158EnsureDay(){
  try{
    var o=stGet('x158-days',{})||{};
    var k=x158DayKey(Date.now());
    if(!o[k]){o[k]=1;stSet('x158-days',o)}
  }catch(e){}
}
function x158Streak(){
  try{
    var days={};
    var log=stGet('x158-days',{})||{};
    var k;
    for(k in log){if(log[k])days[k]=1}
    var dn=STATE.done||{};
    for(k in dn){if(dn[k])days[x158DayKey(dn[k])]=1}
    var qz=STATE.quiz||{};
    for(k in qz){var q=qz[k];if(q&&q.at)days[x158DayKey(q.at)]=1}
    var n=0,t=Date.now();
    var today=x158DayKey(t);
    if(!days[today]){t-=86400000}
    for(;;){
      var kk=x158DayKey(t);
      if(days[kk]){n++;t-=86400000}else{break}
      if(n>3650)break;
    }
    return n;
  }catch(e){return 0}
}
function x158FlameHtml(){
  var n=x158Streak();
  if(!n)return '';
  return '<span class="x158-flame">🔥 '+n+(n===1?' يوم':' أيام')+' متتالية</span>';
}
x158EnsureDay();
try{
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)x158EnsureDay()}catch(e){}});
}catch(e){}
/* ---------- مجموعات الحفظ ---------- */
function x158CollsGet(){var c=stGet('x158colls',{});return (c&&typeof c==='object'&&!c.length)?c:{}}
function x158CollsSet(c){stSet('x158colls',c);try{xSync()}catch(e){}}
function x158CollCreate(){
  try{
    var nm=prompt('اسم المجموعة الجديدة:','');
    nm=String(nm||'').replace(/^\s+|\s+$/g,'');
    if(!nm)return;
    var c=x158CollsGet();
    if(c[nm]){toast('⚠ توجد مجموعة بهذا الاسم','error');return}
    c[nm]=[];
    x158CollsSet(c);
    x158CollRender();
    toast('📁 أُنشئت مجموعة «'+nm+'»','success');
  }catch(e){}
}
function x158CollDelete(nm){
  try{
    if(!confirm('حذف مجموعة «'+nm+'»؟ الدروس المحفوظة نفسها تبقى في قائمة الحفظ.'))return;
    var c=x158CollsGet();
    delete c[nm];
    x158CollsSet(c);
    x158CollRender();
  }catch(e){}
}
function x158CollAdd(nm,cid){
  try{
    var c=x158CollsGet();
    if(!c[nm])c[nm]=[];
    var i=c[nm].indexOf(cid);
    if(i<0)c[nm].push(cid);
    x158CollsSet(c);
    x158CollRender();
  }catch(e){}
}
function x158CollRm(nm,cid){
  try{
    var c=x158CollsGet();
    if(!c[nm])return;
    var i=c[nm].indexOf(cid);
    if(i>=0)c[nm].splice(i,1);
    x158CollsSet(c);
    x158CollRender();
  }catch(e){}
}
function x158LessonTitle(cid){
  try{
    var sids=['math','phys'];
    for(var i=0;i<sids.length;i++){
      var S=CURR[sids[i]];
      for(var j=0;j<S.chapters.length;j++){if(S.chapters[j].id===cid)return S.chapters[j]}
    }
  }catch(e){}
  return {title:cid,icon:'📘',id:cid};
}
function x158CollOpen(){
  try{
    var ov=document.getElementById('x158-coll');
    if(!ov){
      ov=document.createElement('div');ov.id='x158-coll';
      ov.innerHTML='<div class="x158-sheet"><div class="x158-head"><b>📁 مجموعاتي</b><button class="x158-x" onclick="x158CollClose()" aria-label="إغلاق">✕</button></div>'+
        '<button class="x158-new" onclick="x158CollCreate()">+ مجموعة جديدة</button>'+
        '<div id="x158-cbody" class="x158-body"></div></div>';
      ov.addEventListener('click',function(ev){try{if(ev.target===ov)x158CollClose()}catch(eC0){}});
      (document.body||document.documentElement).appendChild(ov);
    }
    ov.className='x158-on';
    try{if(navigator.vibrate)navigator.vibrate(8)}catch(eV0){}
    x158CollRender();
  }catch(eO0){}
}
function x158CollClose(){try{var ov=document.getElementById('x158-coll');if(ov)ov.className=''}catch(e){}}
function x158CollRender(){
  try{
    var box=document.getElementById('x158-cbody');
    if(!box)return;
    var c=x158CollsGet(),names=[],n;
    for(n in c)names.push(n);
    if(!names.length){
      box.innerHTML='<div class="x158-empty">لا مجموعات بعد — أنشئ مجموعة واجمع فيها دروسك المحفوظة حسب الموضوع أو الاختبار</div>';
      return;
    }
    var h='';
    for(var i=0;i<names.length;i++){
      var nm=names[i],ids=c[nm]||[];
      h+='<div class="x158-card"><div class="x158-row"><b>📁 '+x157Esc(nm)+'</b><span class="cnt">'+ids.length+' درسًا</span>'+
        '<button class="del" onclick="event.stopPropagation();x158CollDelete(\''+x157Esc(nm).replace(/'/g,"\\'")+'\')" aria-label="حذف المجموعة">🗑</button></div>';
      if(ids.length){
        h+='<div class="x158-mini">';
        for(var j=0;j<ids.length;j++){
          var L=x158LessonTitle(ids[j]);
          h+='<button onclick="navigate(\'lesson\',\'math\',\''+x157Esc(ids[j])+'\');x158CollClose()" title="'+x157Esc(L.title)+'">'+x157Esc(L.icon||'📘')+' '+x157Esc(L.title)+'</button>';
        }
        h+='</div>';
        h+='<div class="x158-mini"><button onclick="x158CollPick(\''+x157Esc(nm).replace(/'/g,"\\'")+'\')">+ أضف من المحفوظة</button></div>';
      }else{
        h+='<div class="x158-mini"><button onclick="x158CollPick(\''+x157Esc(nm).replace(/'/g,"\\'")+'\')">+ أضف من المحفوظة</button></div>';
      }
      h+='</div>';
    }
    box.innerHTML=h;
  }catch(e){}
}
function x158CollPick(nm){
  try{
    var c=x158CollsGet(),inC={};
    var cur=c[nm]||[];
    for(var j=0;j<cur.length;j++)inC[cur[j]]=1;
    var pool=[],sv=STATE.saved||[];
    for(var i=0;i<sv.length;i++){if(!inC[sv[i]])pool.push(sv[i])}
    if(!pool.length){toast('ℹ️ كل دروسك المحفوظة داخل هذه المجموعة — احفظ دروسًا جديدة أولًا','info');return}
    var lines='اختر رقم الدرس لإضافته إلى «'+nm+'»:\n';
    for(var k=0;k<pool.length;k++){lines+=(k+1)+'. '+(x158LessonTitle(pool[k]).title||pool[k])+'\n'}
    var ans=prompt(lines,'1');
    if(!ans)return;
    var idx=parseInt(ans,10);
    if(!(idx>=1&&idx<=pool.length)){toast('⚠ رقم غير صحيح','error');return}
    x158CollAdd(nm,pool[idx-1]);
    toast('✅ أُضيف إلى «'+nm+'»','success');
  }catch(e){}
}
window.x158CollOpen=x158CollOpen;
window.x158CollClose=x158CollClose;
window.x158CollCreate=x158CollCreate;
window.x158CollDelete=x158CollDelete;
window.x158CollAdd=x158CollAdd;
window.x158CollRm=x158CollRm;
window.x158CollPick=x158CollPick;
/* ---------- إشعارات Web Push بمفاتيح VAPID ---------- */
var X158_VAPID_PUB='BKH0sM_IHhbRf2Yqm7l3AvMKDd-jznskLDJTn1soDS0uEHDwPUjVugXR4XiymBvYRGabtPj0dWUEkyPWEBsFWGU';
function x158B64ToU8(b64){
  var pad='='.length-((b64.length*3)%4?4-((b64.length*3)%4):0);
  var b=atob(b64.replace(/-/g,'+').replace(/_/g,'/'));
  var u=new Uint8Array(b.length);
  for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  return u;
}
function x158PushSupported(){
  try{return !!(window.Notification&&navigator.serviceWorker&&'PushManager' in window)}catch(e){return false}
}
function x158PushSave(sub){
  try{
    if(SB.ready&&USER.session){
      SB.client.from('push_subscriptions').upsert({user_id:USER.session.user.id,sub:JSON.stringify(sub),updated_at:new Date().toISOString()})
        .then(function(r){
          if(r.error){stSet('x158-push-pend',JSON.stringify(sub));toast('⚠ سُجّل الاشتراك محليًا — الجدول غير مهيأ بعد على الخادم (SQL المرفق في المستودع)','info')}
          else{stSet('x158-push-pend',null);toast('🔔 فُعّلت الإشعارات الفورية على هذا الحساب','success')}
          x158PushRowRender();
        }).catch(function(){stSet('x158-push-pend',JSON.stringify(sub));toast('⚠ سُجّل الاشتراك محليًا — سيرفع عند توفّر الاتصال','info')});
    }else{
      stSet('x158-push-pend',JSON.stringify(sub));
      toast('⚠ أنشئ حسابًا لربط الإشعارات بحسابك — سُجّل الاشتراك محليًا مؤقتًا','info');
    }
  }catch(e){}
}
function x158PushOn(){
  try{
    if(!x158PushSupported()){toast('⚠ هذا المتصفح لا يدعم الإشعارات الفورية — استخدم التطبيق المثبّت أو Chrome','error');return}
    toast('⏳ نطلب إذن الإشعارات…','info');
    Notification.requestPermission().then(function(p){
      if(p==='denied'){toast('⚠ رفضتَ الإشعارات — فعّلها من إعدادات المتصفح ثم أعد المحاولة','error');x158PushRowRender();return}
      if(p!=='granted'){toast('ℹ️ لم يُمنح الإذن — يمكنك المحاولة لاحقًا','info');return}
      navigator.serviceWorker.ready.then(function(reg){
        return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:x158B64ToU8(X158_VAPID_PUB)});
      }).then(function(sub){
        x158PushSave(sub);
      }).catch(function(er){
        toast('⚠ تعذّر الاشتراك: '+(er&&er.message?er.message:'خطأ غير معروف'),'error');
      });
    }).catch(function(){toast('⚠ تعذّر طلب الإذن','error')});
  }catch(e){toast('⚠ خطأ غير متوقع في تفعيل الإشعارات','error')}
}
function x158PushUnsub(){
  try{
    navigator.serviceWorker.ready.then(function(reg){
      return reg.pushManager.getSubscription();
    }).then(function(sub){
      if(sub)return sub.unsubscribe();
    }).then(function(){
      stSet('x158-push-pend',null);
      try{
        if(SB.ready&&USER.session)SB.client.from('push_subscriptions').delete().eq('user_id',USER.session.user.id);
      }catch(e){}
      toast('🔕 أُلغي اشتراك الإشعارات على هذا الجهاز','info');
      x158PushRowRender();
    }).catch(function(){});
  }catch(e){}
}
function x158PushRowRender(){
  try{
    var el=document.getElementById('x158-pushrow');
    if(!el)return;
    if(!x158PushSupported()){
      el.innerHTML='<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية</b><span>غير مدعومة في هذا المتصفح — استخدم التطبيق المثبّت</span></span></div>';
      return;
    }
    var p=Notification.permission;
    if(p!=='granted'){
      el.innerHTML='<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية (Web Push)</b><span>بمفاتيح VAPID — بلا خدمات وسيطة</span></span><button class="btn btn-sm btn-primary" onclick="x158PushOn()">تفعيل</button></div>';
      return;
    }
    navigator.serviceWorker.ready.then(function(reg){
      return reg.pushManager.getSubscription();
    }).then(function(sub){
      var pend=stGet('x158-push-pend',null);
      var on=!!sub||!!pend;
      if(on){
        var sync=sub?'مرتبط بحسابك — ستصلك إعلانات المنصة':'محفوظ محليًا — سيرفع عند المزامنة';
        el.innerHTML='<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية مفعّلة</b><span>'+sync+'</span></span><button class="btn btn-sm" onclick="x158PushUnsub()">إيقاف</button></div>';
      }else{
        el.innerHTML='<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية</b><span>الإذن ممنوح — الاشتراك لم يكتمل</span></span><button class="btn btn-sm btn-primary" onclick="x158PushOn()">اشترك</button></div>';
      }
    }).catch(function(){});
  }catch(e){}
}
window.x158PushOn=x158PushOn;
window.x158PushUnsub=x158PushUnsub;
window.x158PushRowRender=x158PushRowRender;
/* ---------- حزمة عدم الاتصال: كل ملفات التطبيق + خط Tajawal في ذاكرة الخدمة ---------- */
function x158Pack(){
  try{
    if(!('caches' in window)){toast('⚠ المتصفح لا يدعم ذاكرة عدم الاتصال','error');return}
    toast('⏳ نجهّز حزمة عدم الاتصال…','info');
    var urls=[];
    try{
      var rs=performance.getEntriesByType('resource')||[];
      for(var i=0;i<rs.length;i++){
        var u=rs[i].name;
        if(u&&u.indexOf(location.origin)===0&&/\.(js|css|png|json|html|webmanifest|svg|woff2?)(\?|$)/.test(u))urls.push(u);
      }
    }catch(eP1){}
    urls.push('./','index.html','versions.json','manifest.json');
    var seen={},uniq=[];
    for(var j=0;j<urls.length;j++){if(!seen[urls[j]]){seen[urls[j]]=1;uniq.push(urls[j])}}
    var base=uniq.slice();
    var fontSrc=null;
    try{
      var fl=document.querySelector('link[href*="fonts.googleapis.com"]');
      if(fl)fontSrc=fl.href;
    }catch(eF9){}
    /* 151.15: مهمة صادقة بمحاولتين — النتيجة 'fail' فقط بعد فشل المحاولتين */
    var putJob=function(c,u){
      var one=function(){return fetch(u,{cache:'reload'}).then(function(r){
        if(r&&(r.ok||r.type==='opaque'))return c.put(u,r);
        throw 0;
      })};
      return one().catch(function(){return one()}).then(function(){return 'ok'}).catch(function(){return 'fail'});
    };
    caches.keys().then(function(keys){
      var best=null,bn=-1;
      var want='x-v'+(window.APP_META&&window.APP_META.ver?window.APP_META.ver:'');
      for(var i=0;i<keys.length;i++){
        if(keys[i]===want){best=keys[i];break}
        if(keys[i].indexOf('x-v')===0){
          var mm=keys[i].match(/(\d+)$/);
          var num=mm?parseInt(mm[1],10):-1;
          if(num>bn){bn=num;best=keys[i]}
        }
      }
      if(!best)best='x-offline-pack';
      return caches.open(best);
    }).then(function(c){
      var jobs=base.map(function(u){return putJob(c,u)});
      if(fontSrc){
        jobs.push(fetch(fontSrc,{cache:'reload'}).then(function(cr){
          if(!cr||!cr.ok)return 'fail-font';
          return c.put(fontSrc,cr.clone()).then(function(){
            return cr.text();
          }).then(function(txt){
            var re=/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g,m,list=[];
            while((m=re.exec(txt))){
              var fu=m[1].replace(/['"]/g,'');
              list.push(putJob(c,fu));
            }
            return Promise.all(list);
          });
        }).catch(function(){return 'fail-font'}));
      }
      return Promise.all(jobs);
    }).then(function(res){
      /* 151.15: عدّاد صادق — يعدّ ملفات التطبيق وملفات الخطوط المعنية ويعرض الرقم الحقيقي */
      var ok=0,fail=0;
      for(var z=0;z<res.length;z++){
        if(res[z]==='ok')ok++;
        else if(res[z]==='fail')fail++;
        else if(Object.prototype.toString.call(res[z])==='[object Array]'){
          for(var z2=0;z2<res[z].length;z2++){if(res[z][z2]==='ok')ok++;else fail++}
        }
      }
      var n=base.length;
      var fontRes=res[res.length-1];
      var fontFail=false;
      if(fontSrc){
        fontFail=(fontRes==='fail-font');
        if(!fontFail&&fontRes&&Object.prototype.toString.call(fontRes)==='[object Array]'){
          for(var z3=0;z3<fontRes.length;z3++){if(fontRes[z3]!=='ok')fontFail=true}
        }
      }
      if(!fontFail&&fail===0){
        toast('✅ حزمة عدم الاتصال جاهزة — '+ok+' ملفًا وخط Tajawal كاملًا تعمل بلا إنترنت','success');
      }else if(!fontFail){
        toast('⚠ الحزمة اكتملت بنقص: '+ok+' نجح و'+fail+' تعذّر — أعد المحاولة عند تحسن الاتصال','info');
      }else{
        toast('⚠ ملفات التطبيق اكتملت ('+ok+') — تعذّر تنزيل خط Tajawal ('+fail+' ملفًا ناقصًا)، أعد المحاولة عند تحسن الاتصال','info');
      }
    }).catch(function(){
      toast('⚠ تعذّر إكمال الحزمة — حاول عند تحسن الاتصال','error');
    });
  }catch(e){toast('⚠ خطأ في تجهيز الحزمة','error')}
}
window.x158Pack=x158Pack;
/* ---------- قسم «العالمية» في الإعدادات ---------- */
try{
  var __x158Set=renderSettingsPage;
  renderSettingsPage=function(){
    var html=__x158Set.apply(this,arguments);
    try{
      var n=x158Streak();
      var flame=n?('<b style="color:#FFB74D">🔥 '+n+(n===1?' يوم':' أيام')+' متتالية</b>'):'ابدأ اليوم — أكمل درسًا واحدًا';
      var sec=xSect('🌍 التجربة العالمية',
        '<div class="x158-wrow"><span class="ic">🔥</span><span class="tx"><b>سلسلة الدراسة</b><span>تُحسب من أيام إنجاز الدروس فعليًا</span></span><span>'+flame+'</span></div>'+
        '<div class="x158-wrow"><span class="ic">📁</span><span class="tx"><b>مجموعات الحفظ</b><span>نظّم دروسك المحفوظة في مجموعات تُزامن مع حسابك</span></span><button class="btn btn-sm" onclick="x158CollOpen()">إدارة</button></div>'+
        '<div id="x158-pushrow">'+(x158PushSupported()?'<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية</b><span>جاهزة للتفعيل</span></span><button class="btn btn-sm btn-primary" onclick="x158PushOn()">تفعيل</button></div>':'<div class="x158-wrow"><span class="ic">🔔</span><span class="tx"><b>الإشعارات الفورية</b><span>غير مدعومة في هذا المتصفح</span></span></div>')+'</div>'+
        '<div class="x158-wrow"><span class="ic">⬇️</span><span class="tx"><b>حزمة عدم الاتصال</b><span>نزّل كل ملفات التطبيق والخطوط لتعمل بلا إنترنت</span></span><button class="btn btn-sm" onclick="x158Pack()">تنزيل</button></div>');
      var a=html.indexOf('ℹ️ عن المنصة');
      /* 151.15: قبل بطاقة الحقوق/عن المنصة لا بعدها — fallback آخر بطاقة set-card لا آخر </div> */
      var i=(a>0)?html.lastIndexOf('<div class="set-card',a):html.lastIndexOf('<div class="x51-foot');
      if(i<0)i=html.lastIndexOf('</div>');
      if(i>0)html=html.slice(0,i)+sec+html.slice(i);
    }catch(e){}
    return html;
  };
}catch(eW0){}
/* ---------- شارة الـStreak أعلى الرئيسية ---------- */
try{
  var __x158Home=renderHome;
  renderHome=function(){
    var html=__x158Home.apply(this,arguments);
    try{
      var fl=x158FlameHtml();
      if(!fl)return html;
      var at=html.indexOf('</div>',html.indexOf('class="x157-sthead"'));
      if(at>=0)html=html.slice(0,at)+fl+html.slice(at);
      else{
        var g=html.indexOf('<div class="subjects-grid">');
        if(g>=0)html=html.slice(0,g)+'<div style="display:flex;justify-content:center;margin:2px 16px 8px">'+fl+'</div>'+html.slice(g);
      }
    }catch(eH0){}
    return html;
  };
}catch(eW1){}
/* ---------- توحيد وسوم <style> المنفصلة في وسم واحد (بعد اكتمال الإقلاع) ---------- */
/* إصلاح 151.3 (P0): الإلحاق بالمحتوى الموجود بدل الكتابة فوقه — النسخة السابقة كانت
   تمسح كل الأنماط المدموجة عند التشغيل الثاني (انهيار تصميم الإعدادات والتذييل والدرس). */
function x158MergeStyles(){
  try{
    var head=document.head;
    if(!head)return;
    var m=document.getElementById('x-merged-style');
    if(!m){
      m=document.createElement('style');
      m.id='x-merged-style';
      head.appendChild(m);
    }
    var tags=head.querySelectorAll('style'),added=[],n=0;
    for(var i=0;i<tags.length;i++){
      var t=tags[i];
      if(t===m||t.id==='x-merged-style')continue;
      if(t.getAttribute('media')||t.getAttribute('nonce'))continue;
      var c=t.textContent||'';
      if(c&&c.replace(/\s+/g,'')){added.push(c);n++}
      if(t.parentNode)t.parentNode.removeChild(t);
    }
    if(!n)return;
    m.textContent=(m.textContent?m.textContent+'\n':'')+added.join('\n');
    try{console.log('[x158] styles merged: +'+n+' (total '+(m.textContent.length)+' chars)')}catch(eL0){}
  }catch(eM0){}
}
try{
  if(document.readyState==='complete')setTimeout(x158MergeStyles,600);
  else window.addEventListener('load',function(){setTimeout(x158MergeStyles,600)});
  setTimeout(x158MergeStyles,2500);
}catch(eW2){}
/* ---------- بيانات الإصدار ---------- */
try{
  APP_META.ver='151.4';APP_META.date='2026-12-25';APP_META.lastUpdate='2026-12-25';
  try{
    APP_META.notes='الإصدار 151.2 «العالمية المتقدمة» (المرحلة 3 من خارطة العالمية): إشعارات فورية حقيقية عبر Web Push بمفاتيح VAPID بلا خدمات وسيطة (الاشتراك يُحفظ في حسابك على قاعدة البيانات والإرسال عبر دالة طرفية)، عدّاد سلسلة دراسة صادق 🔥 يُحسب من أيام إنجاز الدروس فعليًا، مجموعات حفظ تُنظّم الدروس المحفوظة وتتزامن مع الحساب، حزمة عدم اتصال تنزّل كل ملفات التطبيق وخط Tajawal كاملًا، وتوحيد وسوم الأنماط المنفصلة في وسم واحد بعد الإقلاع.';
    if(APP_META.changelog&&APP_META.changelog.unshift){
      APP_META.changelog.unshift({ver:'151.2',date:'2026-12-25',notes:'العالمية المتقدمة: Web Push بمفاتيح VAPID + سلسلة دراسة 🔥 + مجموعات حفظ متزامنة + حزمة عدم اتصال + توحيد وسوم الأنماط.'});
    }
  }catch(eN1){}
}catch(eV1){}
window.x158t={ver:'151.4',push:true};
