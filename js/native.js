/* אור יומי · הגשר לטלפון. נטען אחרי core.js.
   OR.native.kind = 'android' | 'ios' | '' . באתר רגיל הכול יורד בשקט ליכולות של הדפדפן.
   מהעמוד לטלפון: הודעה אחת {op,id?,...}. תשובה חוזרת דרך OR.native.reply(id,value).
     share {text} · save {name,text} > true|false · awake {on} · look {top,bottom,topLight,bottomLight}
     state > 'on'|'off'|'ask' · ask > אותו דבר · set {items,quiet,until} > כמה תזכורות נקבעו
   מהטלפון לעמוד: OR.native.back() לחצן החזרה, OR.native.open(path) קישור, תזכורת או קיצור. */
(function(){
'use strict';
var W=window,D=document,A=W.OrAndroid,I=W.webkit&&W.webkit.messageHandlers&&W.webkit.messageHandlers.orYomi;
var kind=A&&A.post?'android':I?'ios':'',DAY=864e5,MAX=60;
var PATH=/^[a-z]{1,20}(\/[A-Za-z0-9_.:-]{1,64}){0,4}$/;
var waiting={},last=0;
function send(op,o){var m=Object.assign({op:op},o);if(A)A.post(JSON.stringify(m));else I.postMessage(m)}
function ask(op,o){return new Promise(function(ok){waiting[++last]=ok;send(op,Object.assign({id:last},o))})}
var N=OR.native={kind:kind};
N.reply=function(id,v){var ok=waiting[id];delete waiting[id];if(ok)ok(v)};
N.ok=function(p){return typeof p==='string'&&PATH.test(p)&&p.indexOf('..')<0};

/* ---------- שיתוף, שמירת קובץ ומסך דלוק ---------- */
N.share=function(t){
 t=String(t==null?'':t);if(kind)return send('share',{text:t});
 if(navigator.share)navigator.share({text:t}).catch(function(e){if(e.name!=='AbortError')OR.copy(t)});else OR.copy(t)
};
/* הבטחה: true כשהקובץ נשמר, false כשהתחרטו או כשזה לא הצליח */
N.save=function(name,t){
 if(kind)return ask('save',{name:String(name),text:String(t)});
 try{
  var a=D.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=name;
  D.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4);return Promise.resolve(true)
 }catch(e){return Promise.resolve(false)}
};
var webAwake=OR.awake;
N.awake=function(on){if(kind)send('awake',{on:!!on});else if(webAwake)webAwake(on)};

/* ---------- תזכורות ----------
   items: [{id,at,until?,title,body,path}] הרשימה המלאה, מחליפה את הקודמת. at ו־until באלפיות שנייה.
   quiet: [[מ,עד],...] שבתות וימים טובים. מי שלא מוסר, הרשימה מחושבת כאן מהלוח.
   until: עד מתי רשימת השבתות שלמה. תזכורת שאחרי הזמן הזה לא נקבעת, כי אי אפשר לדעת שהיא ביום חול. */
function clean(p,now){
 p=Array.isArray(p)?{items:p}:p||{};
 var quiet=(p.quiet||N.notify.quiet()).map(function(q){return [Math.floor(+q[0]),Math.ceil(+q[1])]}),good=quiet.length&&quiet.every(function(q){return q[0]<q[1]}),seen={};
 if(!good)quiet=[];
 quiet.sort(function(a,b){return a[0]-b[0]});
 var end=quiet.reduce(function(m,q){return Math.max(m,q[1])},0),until=Math.min(p.until?+p.until:end,now+40*DAY);
 var line=function(s,n){return String(s==null?'':s).replace(/\s+/g,' ').trim().slice(0,n)};
 var items=(p.items||[]).map(function(x){
  var at=Math.round(+x.at),stop=Math.round(+x.until)||at+90*6e4,next=quiet.filter(function(q){return q[0]>at})[0];
  return {id:line(x.id,64),at:at,until:next?Math.min(stop,next[0]):stop,title:line(x.title,80),body:line(x.body,240),path:x.path||'home'}
 }).filter(function(x){
  if(!(x.at>now&&x.at<=until&&x.until>x.at)||!x.id||seen[x.id]||!x.title||!N.ok(x.path))return false;
  if(quiet.some(function(q){return x.at>=q[0]&&x.at<q[1]}))return false;
  return seen[x.id]=true
 }).sort(function(a,b){return a.at-b.at}).slice(0,MAX);
 return {items:items,quiet:quiet,until:until}
}
N.notify={
 state:function(){return kind?ask('state'):Promise.resolve('off')},
 /* מבקש רשות. כשהתזכורות חסומות בטלפון נפתח המסך המתאים בהגדרות, והתשובה מגיעה כשחוזרים לסידור */
 ask:function(){return kind?ask('ask'):Promise.resolve('off')},
 set:function(p){
  var c=clean(p,Date.now());
  if(!c.quiet.length&&W.console)console.warn('OR.native.notify.set: אין רשימת שבתות, ולכן לא נקבעו תזכורות');
  return kind?ask('set',c):Promise.resolve(0)
 },
 /* כל השבתות והימים הטובים מהיום והלאה, מהדלקת נרות ועד צאת, לפי העיר שנבחרה */
 quiet:function(days){
  var E=OR.engine,out=[],me,iso,end,r;if(!E||!E.rest||!OR.me)return out;
  me=OR.me();iso=OR.clock().iso;end=E.add(iso,days||45);
  while(iso<=end){r=E.rest(me,iso);out.push([r.from.at,r.to.at]);iso=E.add(r.to.iso,1)}
  return out
 },
 clean:clean
};

/* ---------- מבחוץ פנימה ---------- */
N.open=function(p){if(!N.ok(p))return false;if(OR.closeSheet)OR.closeSheet();if(OR.go)OR.go(p);else location.hash=p;return true};
/* לחצן החזרה של אנדרואיד. true כשהעמוד טיפל, false כשאפשר לצאת: רק ממסך הבית, בהיכרות הראשונה ובמנוחת שבת */
N.back=function(){
 var s=D.getElementById('sheet'),p=OR.path();
 if(s&&s.open){OR.closeSheet();return true}
 if(OR.setupBack&&OR.setupBack())return true;if(OR.isResting()||!OR.me().done&&!/^(group|privacy)\b/.test(p))return false;
 if(p==='home')return false;
 return OR.back();



};

if(!kind)return;

/* ---------- רק בתוך האפליקציה ---------- */
OR.awake=N.awake;
/* כתובת השרת חייבת להיות מלאה, כי כאן אין אתר שאפשר להשלים ממנו */
var c=OR.config=OR.config||{api:'',site:''};
if(c.api)try{c.api=new URL(c.api,c.site||undefined).href;if(c.api.indexOf('https://')!==0)c.api=''}catch(e){c.api=''}
/* הצבעים שמאחורי השעון ומאחורי כפתורי הטלפון הולכים אחרי הבית שנבחר ואחרי יום ולילה */
var sent='',timer=0,shown=false,meta=D.querySelector('meta[name=theme-color]');
function hex(s){
 s=String(s||'').trim();var m=/^#([0-9a-f]{6})$/i.exec(s);if(m)return '#'+m[1].toLowerCase();
 m=/^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,\/]+([\d.]+))?/.exec(s);if(!m||m[4]==='0')return '';
 return '#'+[1,2,3].map(function(i){return ('0'+(+m[i]).toString(16)).slice(-2)}).join('')
}
function light(h){var n=parseInt(h.slice(1),16);return (299*(n>>16)+587*(n>>8&255)+114*(n&255))/1000>150}
function look(){
 var nav=D.getElementById('nav'),page=hex(getComputedStyle(D.body).backgroundColor)||'#104240';
 var top=hex(meta&&meta.content)||page,bottom=nav&&getComputedStyle(nav).display!=='none'&&hex(getComputedStyle(nav).backgroundColor)||page;
 if(sent===top+bottom)return;sent=top+bottom;
 send('look',{top:top,bottom:bottom,topLight:light(top),bottomLight:light(bottom)})
}
function soon(){if(shown){clearTimeout(timer);timer=setTimeout(look,16)}}
/* ההודעה הראשונה אומרת לטלפון שהעמוד מוכן, והוא מסיר את מסך הפתיחה. לכן היא מחכה לתוכן הראשון */
function first(){if(!shown){shown=true;look()}}
var app=D.getElementById('app');
if(app)new MutationObserver(function(x,me){if(app.querySelector('.wait'))return;me.disconnect();setTimeout(first,30)}).observe(app,{childList:true});
setTimeout(first,1500);
var eye=new MutationObserver(soon);
eye.observe(D.documentElement,{attributes:true,attributeFilter:['data-theme','style']});
eye.observe(D.body,{attributes:true,attributeFilter:['class']});
if(meta)eye.observe(meta,{attributes:true});
})();
