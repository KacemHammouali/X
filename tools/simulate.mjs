/* محاكي منصة X — v2 (حمولة كاملة داخل DOM وهمي + فحوص آلية) */
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(root, 'js', 'x-app.js'), 'utf8');

class El {
  constructor(t){ this.tagName=String(t||'div').toUpperCase(); this.children=[]; this._attrs={}; this._cls=new Set();
    this.style={setProperty(){},removeProperty(){},cssText:''};
    this.dataset={}; this.innerHTML=''; this.textContent=''; this.value=''; this.checked=false; this.disabled=false;
    this.parentNode=null; this.parentElement=null; this.firstChild=null; this.nextSibling=null; this.offsetWidth=100; this.offsetHeight=40;
    const s=this;
    this.classList={add:(...a)=>a.forEach(x=>x&&s._cls.add(x)),remove:(...a)=>a.forEach(x=>s._cls.delete(x)),toggle:(x,f)=>{(f===undefined?!s._cls.has(x):f)?s._cls.add(x):s._cls.delete(x)},contains:x=>s._cls.has(x)};
  }
  get className(){return [...this._cls].join(' ')} set className(v){this._cls=new Set(String(v).split(/\s+/).filter(Boolean))}
  get id(){return this._attrs.id||''} set id(v){this._attrs.id=v}
  get baseVal(){return this.className}
  setAttribute(k,v){this._attrs[k]=String(v)} getAttribute(k){return k in this._attrs?this._attrs[k]:null}
  removeAttribute(k){delete this._attrs[k]} hasAttribute(k){return k in this._attrs}
  appendChild(c){c.parentNode=this;c.parentElement=this;this.children.push(c);return c}
  removeChild(c){this.children=this.children.filter(x=>x!==c);c.parentNode=null;return c}
  remove(){if(this.parentNode)this.parentNode.removeChild(this)}
  insertBefore(n){n.parentNode=this;n.parentElement=this;this.children.push(n);return n}
  contains(){return false} closest(){return null}
  addEventListener(){} removeEventListener(){} dispatchEvent(){return true}
  querySelector(){return null} querySelectorAll(){return []}
  getBoundingClientRect(){return {top:0,left:0,right:390,bottom:40,width:390,height:40}}
  focus(){} blur(){} click(){} cloneNode(){return new El(this.tagName)} get files(){return null}
  scrollIntoView(){} select(){}
}
function makeStorage(){ const m={}; return { getItem:k=>(k in m?m[k]:null), setItem:(k,v)=>{m[k]=String(v)}, removeItem:k=>{delete m[k]}, key:i=>Object.keys(m)[i]||null, get length(){return Object.keys(m).length}, clear(){for(const k in m)delete m[k]} }; }

const appEl=new El('div'); appEl.id='app';
const doc={
  head:new El('head'), body:new El('body'), documentElement:new El('html'),
  getElementById(id){ return id==='app'?appEl:null; },
  createElement(t){return new El(t)},
  createTextNode(t){const e=new El('#text');e.textContent=t;return e},
  createDocumentFragment(){return new El('#frag')},
  createTreeWalker(){return {nextNode:()=>null}},
  createEvent(){return {initEvent(){}}},
  querySelector(){return null}, querySelectorAll(){return []},
  addEventListener(){}, removeEventListener(){}, dispatchEvent(){return true},
  readyState:'complete', title:'', activeElement:null, hidden:false,
};
doc.body.parentElement=doc.documentElement;

const sb={
  console:{log(){},warn(){},error(){},info(){},debug(){},group(){},groupEnd(){},table(){}},
  document:doc,
  localStorage:makeStorage(), sessionStorage:makeStorage(),
  location:{ href:'https://kacemhammouali.github.io/X/', origin:'https://kacemhammouali.github.io', pathname:'/X/', search:'', hash:'#/', host:'kacemhammouali.github.io', hostname:'kacemhammouali.github.io', protocol:'https:', port:'', reload(){}, replace(){}, assign(){}, toString(){return this.href} },
  navigator:{ userAgent:'Mozilla/5.0 (Linux; Android 13; Pixel 7) Chrome/120 Mobile Safari/537.36', onLine:true, language:'ar', languages:['ar','en'], platform:'Linux armv8l', vendor:'Google Inc.', maxTouchPoints:5, serviceWorker:{ register(){return Promise.reject(new Error('no-sw'))}, getRegistrations(){return Promise.resolve([])}, getController(){return null}, addEventListener(){} }, storage:{ estimate(){return Promise.resolve({usage:5242880,quota:1073741824,usageDetails:{}})} }, clipboard:{ writeText(){return Promise.resolve()} }, sendBeacon(){return true}, vibrate(){return true}, getBattery(){return Promise.resolve({level:.8,charging:false,addEventListener(){}})}, connection:{effectiveType:'4g',addEventListener(){}} },
  performance:{ now:()=>Date.now()%1000000, getEntriesByType:()=>[], getEntriesByName:()=>[], mark(){}, measure(){}, clearMarks(){}, clearMeasures(){} },
  fetch(){ return Promise.reject(new Error('offline-sim')); },
  setTimeout(){ return 1; }, clearTimeout(){}, setInterval(){ return 1; }, clearInterval(){},
  requestAnimationFrame(){ return 1; }, cancelAnimationFrame(){},
  matchMedia(){ return { matches:false, media:'', addEventListener(){}, removeEventListener(){}, addListener(){}, removeListener(){}, onchange:null }; },
  MutationObserver: class { constructor(){} observe(){} disconnect(){} takeRecords(){return[]} },
  ResizeObserver: class { observe(){} disconnect(){} unobserve(){} },
  IntersectionObserver: class { observe(){} disconnect(){} unobserve(){} },
  CustomEvent: class { constructor(t,o){this.type=t;this.detail=o&&o.detail} },
  Event: class { constructor(t){this.type=t;this.target=null} preventDefault(){} stopPropagation(){} },
  Image: class { constructor(){this.style={}} set src(v){ if(this.onload){try{this.onload.call(this)}catch(e){}} } addEventListener(){} },
  FileReader: class { readAsDataURL(){ if(this.onload){try{this.onload.call(this)}catch(e){}} } readAsText(){} },
  FormData: class { append(){} get(){return null} },
  Notification:{ permission:'default', requestPermission(){return Promise.resolve('denied')} },
  history:{ pushState(){}, replaceState(){}, back(){}, forward(){}, go(){}, length:1, state:null },
  screen:{ width:390, height:844, availWidth:390, availHeight:844, orientation:{type:'portrait-primary',angle:0,addEventListener(){}} },
  innerWidth:390, innerHeight:700, outerWidth:390, outerHeight:844, devicePixelRatio:2, scrollX:0, scrollY:0, pageXOffset:0, pageYOffset:0,
  scrollTo(){}, scrollBy(){}, scroll(){}, open(){return null}, close(){}, stop(){}, print(){},
  alert(){}, confirm(){return true}, prompt(){return ''},
  getComputedStyle(){ return { getPropertyValue(){return ''}, opacity:'1', visibility:'visible', display:'block', position:'static', width:'390px', height:'40px' }; },
  URL, URLSearchParams,
  btoa:(s)=>Buffer.from(s,'binary').toString('base64'), atob:(s)=>Buffer.from(s,'base64').toString('binary'),
  crypto:{ getRandomValues(a){ for(let i=0;i<a.length;i++)a[i]=(i*7)%256; return a; }, randomUUID(){ return 'u-'+Math.random().toString(16).slice(2); } },
  addEventListener(){}, removeEventListener(){}, dispatchEvent(){return true},
  getSelection(){return {toString(){return ''},removeAllRanges(){}}},
  App:undefined,
};
sb.window=sb; sb.self=sb; sb.globalThis=sb; sb.top=sb; sb.parent=sb; sb.frames=sb; sb.document._app=appEl;
vm.createContext(sb);

/* ---------- تحميل وحدة وحدة ---------- */
const parts=code.split(/(?=\/\* ===== X1-SRC)/);
const skip=[];
for(let i=0;i<parts.length;i++){
  const nm=(parts[i].match(/X1-SRC: ([^\s*]+)/)||['','chunk'+i])[1];
  try{ vm.runInContext(parts[i],sb,{filename:nm,timeout:25000}); }
  catch(e){ skip.push(nm+' :: '+String(e&&e.message||e).slice(0,80)); }
}

/* ---------- الرندر ---------- */
const VOID=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const fails=[]; let renders=0;
function setHash(h){ sb.location.hash=h; }
function mkUser(mode){
  if(mode==='guest'){ sb.USER={session:null,profile:null}; }
  else{ sb.USER={session:{user:{email:'kasem@example.com',id:'u1'},access_token:'tok'},profile:{first_name:'Kacem',last_name:'Hammouali',email:'kasem@example.com',study_year:'2AS',branch:'علمي',wilaya:'الجزائر',created_at:'2026-12-20T00:00:00Z',role:'student',avatar_url:''}}; }
}
const routes=['#/','#/subjects','#/lesson','#/quiz','#/dash','#/profile','#/settings','#/auth','#/admin'];
let chs=[];
try{ for(const s of ['math','phys']){ const C=sb.CURR&&sb.CURR[s]; if(C&&C.chapters) for(const c of C.chapters) chs.push([s,c.id]); } }catch(e){}

function check(html,route,mode){
  /* محلل رمزي دقيق: يتتبع الاقتباسات والتعليقات، ويحصي التوازن، ويرصد < خامًا في النص */
  const tags={}; let m;
  const stack=[]; let i=0, n=html.length;
  while(i<n){
    const lt=html.indexOf('<',i);
    if(lt<0)break;
    if(html.startsWith('<!--',lt)){ const e=html.indexOf('-->',lt+4); i=e<0?n:e+3; continue; }
    const nx=html[lt+1]||'';
    if(nx==='/'||/[a-zA-Z]/.test(nx)){
      const te=html.indexOf('>',lt);
      if(te<0)break;
      const inner=html.slice(lt+1,te);
      const close=nx==='/';
      const nm=(close?inner.slice(1):inner).match(/^[a-zA-Z][a-zA-Z0-9-]*/);
      const tag=nm?nm[0].toLowerCase():'';
      if(!close&&tag){
        const afterName=html[lt+1+nm[0].length]||'';
        if(!/[\s/>"'=]/.test(afterName)){
          fails.push(['raw-lt',route,mode,'…'+html.slice(Math.max(0,lt-40),lt+15).replace(/\n/g,' ')+'…']);
          i=lt+1; continue;
        }
      }
      /* اقتباسات داخل الوسم قد تحتوي '>' — أعد البحث عن '>' الحقيقي */
      let end=te, q=null, ok=true;
      for(let j=lt+1;j<html.length;j++){
        const c=html[j];
        if(q){ if(c===q)q=null; }
        else if(c==='"'||c==="'"){ q=c; }
        else if(c==='>'){ end=j; break; }
      }
      if(q){ fails.push(['tag-quote',route,mode,html.slice(lt,lt+80)]); i=lt+1; continue; }
      const selfClose=html[end-1]==='/';
      if(VOID.has(tag)||selfClose){ i=end+1; continue; }
      if(close){
        const top=stack.pop();
        if(top!==tag){
          fails.push(['tag-mismatch',route,mode,'أُغلق </'+tag+'> والمتوقع </'+(top||'?')+'>']);
          if(top&&stack[stack.length-1]===undefined){}
          /* محاولة استرجاع: أعد فتح ما أُغلق خطأً */
        }
      } else stack.push(tag);
      i=end+1;
    } else if(nx==='!'||nx==='?'){ const e=html.indexOf('>',lt); i=e<0?n:e+1; continue; }
    else{
      /* '<' خام في نص (ليس وسمًا) — المتصفح قد يبتلعه أو يشوّه المحتوى */
      const after=html.slice(lt+1,lt+12);
      fails.push(['raw-lt',route,mode,'…'+html.slice(Math.max(0,lt-40),lt+15).replace(/\n/g,' ')+'…']);
      i=lt+1;
    }
  }
  while(stack.length){ const t=stack.pop(); fails.push(['tag-imbalance',route,mode,t+' بلا إغلاق']); }
  const ids={}; const idre=/\sid="([^"]+)"/g;
  while((m=idre.exec(html))) ids[m[1]]=(ids[m[1]]||0)+1;
  for(const id in ids){ if(ids[id]>1) fails.push(['dup-id',route,mode,id+' ×'+ids[id]]); }
  const KW=new Set(['if','for','while','switch','catch','return','function','try','new','typeof','this','void','delete','in','of','do','else','var','let','const','s','g']);
  const missing=new Set();
  const once=/onclick="([^"]+)"/g;
  while((m=once.exec(html))){
    const body=m[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
    const cre=/([A-Za-z_$][\w$]*)\s*\(/g; let cm;
    while((cm=cre.exec(body))){
      const fn=cm[1]; if(KW.has(fn))continue;
      let ok=false; try{ ok=(typeof sb[fn]==='function'); }catch(e){}
      if(!ok) missing.add(fn);
    }
  }
  missing.forEach(fn=>fails.push(['onclick-missing',route,mode,fn]));
  const nre=/navigate\(\s*'([a-z]+)'/g;
  const known=new Set(['home','subjects','subject','lesson','quiz','dash','profile','settings','admin','auth','cycle','year','subjecthub','branch']);
  while((m=nre.exec(html))){ if(!known.has(m[1])) fails.push(['nav-unknown',route,mode,m[1]]); }
  const xre=/xi\(\s*'([a-z_]+)'/g;
  while((m=xre.exec(html))){
    let has=false; try{ has=!!(sb.X17I&&sb.X17I[m[1]]); }catch(e){}
    if(!has) fails.push(['icon-missing',route,mode,m[1]]);
  }
  const are=/<a\b([^>]*)>/g;
  while((m=are.exec(html))){
    const a=m[1];
    if(!/href=/.test(a)&&!/onclick=/.test(a)) fails.push(['dead-link',route,mode,a.trim().slice(0,50)]);
  }
  const bre=/onclick="([^"]*)"/g;
  while((m=bre.exec(html))){
    const s=m[1].replace(/\\'/g,'').replace(/'/g,'"');
    let q=0; for(const ch of s){ if(ch==='"')q++; }
    if(q%2) fails.push(['onclick-quote',route,mode,m[1].slice(0,60)]);
  }
}
for(const mode of ['guest','user']){
  mkUser(mode);
  const list=routes.slice();
  for(const [s,c] of chs){ list.push('#/lesson/'+s+'/'+c); list.push('#/quiz/'+s+'/'+c); }
  for(const h of list){
    setHash(h);
    try{
      sb.render(); renders++;
      const html=String(doc._app.innerHTML||'');
      if(process.env.SIM_DUMP){
        const{mkdirSync,writeFileSync}=await import('fs');
        mkdirSync('/tmp/sim',{recursive:true});
        writeFileSync('/tmp/sim/'+(h.replace(/[^a-z0-9]+/gi,'_'))+'_'+mode+'.html',html);
      }
      check(html,h,mode);
    }catch(e){ fails.push(['render-crash',h,mode,String(e&&e.message||e).slice(0,150)]); }
  }
}

/* ---------- التقرير ---------- */
const dedup=new Map();
for(const [kind,route,mode,detail] of fails){
  const k=kind+'|'+detail;
  if(!dedup.has(k))dedup.set(k,{kind,route,mode,detail,count:0});
  dedup.get(k).count++;
}
const groups=[...dedup.values()].sort((a,b)=>b.count-a.count);
console.log('=== محاكي منصة X v2 ===');
console.log('وحدات محمّلة:',parts.length-skip.length,'/',parts.length,'— متخطاة:',skip.length);
skip.forEach(s=>console.log('  SKIP:',s));
console.log('عدد الرندرات:',renders,'(شاشات × '+chs.length+' درسًا/اختبارًا × وضعين)');
console.log('إخفاقات خام:',fails.length,'— أنماط:',groups.length);
for(const g of groups.slice(0,80)) console.log('['+g.kind+'] ×'+g.count+' — '+g.route+' ('+g.mode+') → '+g.detail);
