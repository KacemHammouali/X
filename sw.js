/* منصة X التعليمية — Service Worker — الإصدار 151.7 «تدقيق الخبير»
   146.0: إلغاء حصر التطبيق المثبت في الذاكرة — الصفحة الحية من الشبكة أولًا للجميع
   (المتصفح والتطبيق المثبت معًا) بمهلة 4 ثوانٍ وسقوط للذاكرة عند الانقطاع فقط،
   والشافي العالمي يفحص الإصدار في كل إقلاع بلا استثناء. إطلاق نهائي لفخ 135.0.
   145.0-ب: الصاعقة — تفعيل عامل خدمة جديد يعيد النوافذ المفتوحة قسريًا للشبكة (x135up)
   — إنقاذ العالقين على النسخ القديمة بأول ضغطة تحديث دون أي خطوة إضافية.
   145.0: سطر النجدة (x106-rescue) — محدّث الأجهزة القديمة (137.1/138.x) يستخرج مساراته
   بترديد '(./...)' من نص sw.js الحي؛ القائمة الحقيقية بلا './' فلا يراها. السطر المعلَّم
   يحمل المسارات الفعلية مقتبسةً مفردةً فينزّل الإصدار الجديد كاملًا (index.html أولًا يُكتب
   في الذاكرة — فالفتح التالي للتطبيق المثبّت يخدم النسخة الجديدة حتى لو تعطل ما بعده).
   وcss/site.css عاد إلى الجذر (كان 404 يفشل به كل تنزيل قديم منذ 140.0).
   139.1: صفر ازدواجية (كان css/x.css مرتين في CORE وjs/x-app.js مرتين في EXTRA)،
   واستلام العميل فوري (clients.claim قبل تحميل الملفات الكبيرة في الخلفية) —
   والملفات الحرجة الصغيرة فقط قبل التفعيل + icon-192.png (يطلبه manifest).
   قواعد كسر حلقة الأجهزة القديمة باقية حرفيًا: لا './' في أي مدخل عدا الجذر.
   6 ملفات فقط في الكاش بدل 111. شبكة أولًا للصفحة. حارس CDN. تثبيت فوري واستلام فوري:
   أي عامل خدمة قديم على أي جهاز يُستبدل تلقائيًا من أول فتح (الشافي العالمي).
   135.0: نافذة التطبيق المثبت (standalone) تُخدَم من الذاكرة — لا تحديث صامت؛
   تبويب المتصفح يبقى شبكة أولًا (تحديث تلقائي). التحديث في التطبيق بزر المستخدم.
   139.0-س: الجذر './' أزيل من مدخلات CORE/EXTRA (عدا الجذر نفسه) و'__mode' صار بلا './':
   المسارات النسبية تعمل حرفيًا في عامل الخدمة، لكن محدّث الإصدارات القديمة (137.1/138.x)
   كان يستخرجها بترديد '(./...)' فيحمّل x-app.js مرتين (3.9 ميغا) ويجرب __mode الوحيد بـ404
   فيفشل كل تحديث ويبقى الجهاز عالقًا على إصداره — الآن قائمة المحدّث القديم 7 ملفات صغيرة (~350 كيلوبايت)
   تكتمل دائمًا ثم يقفز الجهاز للإصدار الجديد من الشبكة، والتثبيت الكامل بلا إنترنت يبقى مكفولًا
   بتثبيت عامل الخدمة نفسه (fetch+put بنفس المسارات النسبية).
   © 2026 مؤسسة X.HAK */
var VERSION='x-v151.14';
/* x106-rescue: لا يُحذف — مستخرج المحدّث القديم (137.1/138.x) يقرأ هذه المسارات المفردة المقتبسة وينزّل الإصدار الحقيقي: './index.html' './versions.json' './manifest.json' './css/site.css' './css/x.css' './js/00-keys.js' './js/02-katex.min.js' './js/03-katex-auto.min.js' './assets/x.178c7986.css' './assets/x-app.19e3c294.js' */
var CORE=['./','index.html','versions.json','manifest.json','icon-512.png','icon-192.png','icon-maskable-512.png','vendor/supabase.min.js','assets/x.178c7986.css','assets/00-keys.e9079e1c.js'];
/* 135.0: الملفات الكبيرة تُحفظ بعد التفعيل في الخلفية بمحاولات متكررة — فشل شبكة أثناءها لا يعطل شيئًا
   139.1: بلا تكرار — js/x-app.js مرة واحدة (المفتاح ذو ?v= تكتبه ذاكرة وقت التشغيل تلقائيًا) */
var EXTRA=['assets/x-app.19e3c294.js','assets/02-katex.min.0f7f00b2.js','assets/03-katex-auto.min.564cbe9f.js'];
/* 134.0: تثبيت لا يمكن أن يفشل — الملفات الحرجة الصغيرة فقط قبل التفعيل (3 محاولات لكل ملف)،
   فلا يبقى عامل خدمة قديم عالقًا لأن فشل تنزيل ملف كبير أبدًا. والملفات الكبيرة تُكمل في الخلفية بعد التفعيل. */
function x132PutOne(c,u,tries){
  return fetch(u,{cache:'reload',credentials:'same-origin'}).then(function(r){
    if(r&&r.ok){return c.put(u,r).then(function(){return true})}
    return false;
  }).catch(function(){
    if(tries>0){return new Promise(function(res){setTimeout(function(){res(0)},900)}).then(function(){return x132PutOne(c,u,tries-1)})}
    return false;
  });
}
function x132PutAll(c,list,tries){
  var i=0;
  function step(){if(i>=list.length){return Promise.resolve(true)}var u=list[i++];return x132PutOne(c,u,tries).then(function(){return step()})}
  return step();
}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return x132PutAll(c,CORE,3)}).then(function(){return self.skipWaiting()}));
});
/* 134.0: نفس التفعيل الآمن (كاش الإصدار الأقدم يبقى حتى يكتمل الجديد)
   139.1: استلام العميل فوري (clients.claim) قبل إكمال الملفات الكبيرة في الخلفية —
   فلا تنتظر شبكات بطيئة التحديث الفوري للتبويبات المفتوحة */
/* 145.0-ب: «الصاعقة» — عند تفعيل عامل خدمة جديد تُعاد النوافذ المفتوحة قسريًا إلى الشبكة
   (x135up ضمن قائمة forceNet) — هكذا يُنقَذ أي جهاز عالق على نسخة قديمة بأول ضغطة تحديث:
   المحدّث القديم يستدعي update() فيثبّت هذا العامل، وتفعيله يوجّه الصفحة المفتوحة نفسها
   إلى نسخة الشبكة الحية دون أي خطوة إضافية من المستخدم، ويكتب صفحة الشبكة في الذاكرة. */
function x135ClaimNav(){
  return self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(function(cs){
    for(var i=0;i<cs.length;i++){
      try{
        var u=''+(cs[i].url||'');
        if(u.indexOf('x135up=')>=0||u.indexOf('xv=')>=0||u.indexOf('x106=')>=0){continue}
        if(u.indexOf(location.origin)!==0){continue}
        var clean=u.split('#')[0].split('?')[0];
        var p=cs[i].navigate(clean+'?x135up='+Date.now());
        if(p&&p.catch){p.catch(function(){})}
      }catch(eN1){}
    }
    return true;
  }).catch(function(){return false});
}
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    var keep={};keep[VERSION]=1;
    var prev=null,pv=-1;
    for(var i=0;i<ks.length;i++){
      var m=/^x-v(\d+)\.(\d+)$/.exec(ks[i]);
      if(m&&ks[i]!==VERSION){var v=(parseInt(m[1],10)*1000)+parseInt(m[2],10);if(v>pv){pv=v;prev=ks[i]}}
    }
    if(prev){keep[prev]=1}
    return Promise.all(ks.map(function(k){if(!keep[k]){return caches.delete(k)}}));
  }).then(function(){return self.clients.claim()}).then(function(){return x135ClaimNav()}).then(function(){return caches.open(VERSION)}).then(function(c){return x132PutAll(c,EXTRA,3)}));
});

/* 135.0: حالة النافذة — «sa» تطبيق مثبت (يُخدَم من الذاكرة، لا تحديث صامت) أو «web» متصفح (شبكة أولًا).
   يكتبها التطبيق نفسه برسالة عند إقلاعه، وتُحفظ في ذاكرة خاصة تبقى عبر إعادة تشغيل عامل الخدمة. */
var X135_MODE=null;
var X135_MCACHE='x135mode';
function x135Mode(){
  if(X135_MODE){return Promise.resolve(X135_MODE)}
  try{
    return caches.open(X135_MCACHE).then(function(c){return c.match('__mode')}).then(function(r){
      return r?r.text():null;
    }).then(function(t){
      X135_MODE=(t==='sa'||t==='web')?t:null;
      return X135_MODE;
    }).catch(function(){return null});
  }catch(eM0){return Promise.resolve(null)}
}
self.addEventListener('message',function(e){
  if(e.data==='skipWaiting'||(e.data&&e.data.action==='skipWaiting')){self.skipWaiting()}
  try{
    if(e.data==='x135sa'||(e.data&&e.data.x135sa)){
      X135_MODE='sa';
      caches.open(X135_MCACHE).then(function(c){return c.put('__mode',new Response('sa'))}).catch(function(eM1){});
    }else if(e.data==='x135web'||(e.data&&e.data.x135web)){
      X135_MODE='web';
      caches.open(X135_MCACHE).then(function(c){return c.put('__mode',new Response('web'))}).catch(function(eM2){});
    }
  }catch(eM3){}
});
/* 98: صفحة عدم اتصال أنيقة بالهوية بدل خطأ المتصفح */
function x98Offline(){
  var h='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>منصة X — بلا اتصال</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0e1621;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;text-align:center;padding:24px;box-sizing:border-box}.lg{width:76px;height:76px;border-radius:20px;background:linear-gradient(45deg,#833AB4,#E1306C 45%,#F77737);display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:900;margin-bottom:20px;box-shadow:0 16px 40px rgba(225,48,108,.30)}h2{margin:0 0 10px;font-size:19px}p{margin:0 0 24px;opacity:.75;font-size:14px;line-height:1.9;max-width:430px}button{border:0;border-radius:14px;padding:13px 32px;font-size:15px;font-weight:800;font-family:inherit;background:linear-gradient(90deg,#35BDF2,#8B6CFF);color:#fff;cursor:pointer}</style></head><body><div class="lg">X</div><h2>📴 لا يوجد اتصال بالإنترنت</h2><p>التطبيق يعمل بدون إنترنت بعد أول فتح له مع اتصال — افتح التطبيق مرة واحدة بوجود الإنترنت لتحميل محتواه الكامل ثم استخدمه في أي وقت بلا شبكة، وأعد المحاولة الآن أو تحقق من اتصالك.</p><button onclick="location.replace(location.href)">🔄 إعادة المحاولة</button></body></html>';
  return new Response(h,{status:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'){return}
  var url=new URL(req.url);
  /* 131: أصول CDN (خطوط الرياضيات + الخط العربي) تُخزَّن أيضًا — المعادلات والخط صحيحان بلا إنترنت */
  if(url.origin!==location.origin&&(url.hostname==='fonts.gstatic.com'||url.hostname==='fonts.googleapis.com'||url.hostname==='cdn.jsdelivr.net')){
    e.respondWith(caches.match(req).then(function(r){
      return r||fetch(req).then(function(nr){
        try{if(nr&&(nr.ok||nr.type==='opaque')){var cl=nr.clone();caches.open(VERSION).then(function(c){c.put(req,cl)})}}catch(eC1){}
        return nr;
      }).catch(function(){return new Response('',{status:504,statusText:'offline'})});
    }));
    return;
  }
  if(url.pathname.indexOf('versions.json')>=0){
    /* 98: نسخة حية عند الاتصال (وتُحفظ للعمل بلا إنترنت) وسقوط للذاكرة عند انقطاعه */
    e.respondWith(fetch(req.url,{cache:'no-store',credentials:'same-origin'}).then(function(r){
      if(r&&r.ok){var cl=r.clone();caches.open(VERSION).then(function(c){c.put('./versions.json',cl)})}
      return r;
    }).catch(function(){return caches.match('./versions.json')}));
    return;
  }
  if(req.mode==='navigate'){
    /* 130: إصلاح حلقة «تم التحديث ثم يعود الإصدار القديم» — كان الفتح يخدم صفحة قديمة محفوظة ويحدّثها خلفيًا للمرة التالية فقط.
       الآن: الصفحة الحية من الشبكة أولًا عند الاتصال (بمهلة 4 ثوان إن بطأت) ثم الذاكرة عند الانقطاع، والذاكرة تُحدَّث بكل فتح ناجح،
       والعمل بلا إنترنت مكفول بالسقوط إلى الذاكرة وصفحة عدم الاتصال الأنيقة */
    /* 135.0: التطبيق المثبت (standalone) يُخدَم من الذاكرة دائمًا — لا تحديث صامت؛
       التحديث فيه بزر المستخدم الذي يعيد التشغيل برابط ?xv= فريد يفرض الشبكة. تبويب المتصفح يبقى شبكة أولًا. */
    e.respondWith((function(){
      var navChain=function(){
        var net=fetch(req.url,{cache:'no-store',credentials:'same-origin'}).then(function(r){
          if(r&&r.ok){var cl=r.clone();caches.open(VERSION).then(function(c){c.put('./index.html',cl)})}
          return r;
        });
        var to=new Promise(function(res,rej){setTimeout(function(){rej(new Error('nav-timeout'))},4000)});
        return Promise.race([net,to]).catch(function(){
          return caches.match('./index.html').then(function(cached){
            if(cached){
              /* 151.8: القفزة الذاتية — إذا رأت النافذة النسخة القديمة (الشبكة أبطأ من المهلة)
                 ثم وصلت النسخة الشبكية المحدثة، تُعاد النوافذ المفتوحة قسريًا للنسخة الجديدة
                 بدل أن يبقى المالك يرى القديمة في كل فتح لأن مهلته أبطأ من شبكته */
              net.then(function(nr){
                if(!nr||!nr.ok){return}
                Promise.all([nr.clone().text(),cached.clone().text()]).then(function(ts){
                  if(ts[0]!==ts[1]){setTimeout(function(){x135ClaimNav()},300)}
                }).catch(function(){});
              }).catch(function(){});
              return cached;
            }
            return caches.match('./').then(function(root){
              if(root){return root}
              return net.catch(function(){return x98Offline()});
            });
          });
        });
      };
      /* 146.0 «التحرير»: شبكة أولًا للجميع — المتصفح والتطبيق المثبت معًا.
         الكاش سقوطٌ عند الانقطاع فقط لا مصدرٌ دائم، وتُحدَّث الذاكرة بكل فتح ناجح. */
      return navChain();
    })());
    return;
  }
  if(url.search.indexOf('x106=')>=0){
    /* 130: طلبات مُحدِّث الإصدار ذات الرابط الفريد تُجلب حيّة دائمًا وتتجاوز كل ذاكرة — حتى لا يكتب المحدِّث ملفات قديمة ثم يقول «تم التحديث» */
    e.respondWith(fetch(req.url,{cache:'no-store',credentials:'same-origin'}));
    return;
  }
  /* 98: الأصول من الذاكرة أولًا ثم الشبكة (وتُحفظ) — ولا خطأ قاسٍ عند انقطاع الاتصال */
  e.respondWith(caches.match(req).then(function(r){
    return r||fetch(req).then(function(nr){
      if(nr&&nr.ok&&url.origin===location.origin){var cl=nr.clone();caches.open(VERSION).then(function(c){c.put(req,cl)})}
      return nr;
    }).catch(function(){return new Response('',{status:504,statusText:'offline'})});
  }));
});

/* ============ x168-push (151.14): معالج الإشعارات الفورية — عرض + صوت حسب اختيار المستخدم ============ */
/* الواقعية العالمية: المتصفح لا يسمح بملف صوت مخصص في إشعار النظام — لذا:
   - والمنصة مفتوحة وظاهرة: الإشعار النظامي صامت + المنصة تشغّل صوت الاختيار من الأعلى بنفسها (مثل واتساب ويب).
   - والمنصة مغلقة: إشعار النظامي بصوت النظام (حد المنصة)، واحترام اختيار «صامت» دائمًا.
   الاختيار يصل عبر Cache API ('x167-snd' → '/snd') تكتبه المنصة عند كل تغيير. */
function x168GetSnd(){
  return caches.open('x167-snd').then(function(c){return c.match('/snd').then(function(r){return r?r.text():'ding'})}).catch(function(){return 'ding'});
}
self.addEventListener('push',function(eP){
  var d={};
  try{d=eP.data?eP.data.json():{}}catch(eP1){try{d={body:eP.data&&eP.data.text()}}catch(eP2){}}
  var title=String(d.title||'منصة X');
  var body=String(d.body||d.message||'لدي إشعار جديد من منصة X');
  var url=String(d.url||'./');
  eP.waitUntil(
    self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
      var vis=null;
      for(var i=0;i<cs.length;i++){if(cs[i].visibilityState==='visible'){vis=cs[i];break}}
      if(vis){try{vis.postMessage({t:'x167push',title:title,body:body})}catch(eP3){}}
      return x168GetSnd().then(function(snd){
        var silent=(snd==='none')||!!vis;
        return self.registration.showNotification(title,{body:body,icon:'./icons/icon-192.png',badge:'./icons/icon-192.png',dir:'rtl',lang:'ar',tag:'x-push',renotify:true,silent:silent,data:{url:url}});
      });
    })
  );
});
self.addEventListener('notificationclick',function(eN){
  eN.notification.close();
  var u=(eN.notification.data&&eN.notification.data.url)||'./';
  eN.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){if('focus' in cs[i]){return cs[i].focus()}}
    return self.clients.openWindow(u);
  }));
});
