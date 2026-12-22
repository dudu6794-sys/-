/* תזכורת תפילין: שעון יורד עד שמותר להניח, ואחר כך עד השקיעה. נשארת עד שמסמנים, או נעלמת וחוזרת לפני השקיעה */
(function(){
'use strict';
var ui=OR.ui,St=OR.store,T=OR.tefillin={};
function mins(s){var a=s.split(':');return +a[0]*60+ +a[1]}
/* מה המצב עכשיו. null: אין תזכורת (אישה, שבת, חג, חול המועד, אחרי השקיעה, או שכבר הניח) */
T.state=function(){
 var me=OR.me();if(!me.done||me.g==='f'||St.get('tef.off',false))return null;
 var n=OR.clock(),d=OR.engine.day(n.iso),z=n.z,c=function(k){return OR.engine.clock(z[k],k)};
 if(d.shabbat||d.yomtov||d.chol||n.resting||OR.did.has('tefillin'))return null;
 var sec=(OR.testNow?new Date(OR.testNow):new Date()).getSeconds(),now=Math.floor(n.min)*60+sec,from=c(d.tisha?'minchaGedola':'misheyakir'),to=c('shkia'),a=mins(from)*60,b=mins(to)*60,lead=St.get('tef.lead',60);
 if(now>=b)return null;
 var hid=St.get('tef.wait','')===n.iso;
 if(now<a)return {k:'soon',left:a-now,at:from,hid:hid&&now<a,to:to,iso:n.iso};
 return {k:b-now<=lead*60?'last':'open',left:b-now,at:to,hid:hid&&b-now>lead*60,back:OR.hm(mins(to)-lead),lead:lead,iso:n.iso}
};
T.fmt=function(s){var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=function(v){return ('0'+v).slice(-2)};return (h?h+':':'')+p(m)+':'+p(x)};
function words(s){return s.k==='soon'?['עוד קצת ומותר להניח תפילין','מותר מ־'+s.at]:s.k==='open'?['מותר להניח תפילין','נשאר עד השקיעה, '+s.at]:['לפני השקיעה: תפילין','נשאר עד השקיעה, '+s.at]}
T.card=function(){
 var s=T.state();if(!s||s.hid)return '<div id="tefc"></div>';var w=words(s);
 return '<div id="tefc"><section class="tef '+s.k+'" aria-label="תזכורת תפילין">'+ui.pi('tefillin',62)+'<div class="tx"><b>'+w[0]+'</b><span class="cd2" data-tef role="timer" aria-live="off">'+T.fmt(s.left)+'</span><small>'+w[1]+'</small></div><div class="tb">'+
 (s.k==='soon'?'':ui.b('tefdone','הנחתי','btn sm')+ui.a('guide/tefillin','איך מניחים','btn lite sm'))+
 (s.k==='last'?'':ui.b('tefwait','תזכירו לי לפני השקיעה','btn lite sm'))+'</div></section></div>'
};
/* פס דק מעל התפריט בשאר המסכים. במסכי קריאה הוא לא מופיע */
function strip(){
 var nav=OR.$('#nav'),e=OR.$('#tefs'),s=T.state(),p=OR.cur().path||'',show=s&&!s.hid&&s.k==='last'&&!/^(home|pray|book|story|q|guide|psalms\/|group|welcome)/.test(p)&&!document.body.classList.contains('bare');
 if(!show){if(e)e.remove();return}
 if(!e){e=document.createElement('a');e.id='tefs';e.href='#home';nav.insertBefore(e,nav.firstChild)}
 e.innerHTML=ui.pi('tefillin',24)+'<span>תפילין, עד השקיעה</span><b data-tef>'+T.fmt(s.left)+'</b>'
}
var last='';
T.tick=function(){
 var s=T.state(),k=s?s.k+(s.hid?'h':''):'',c=OR.$('#tefc');
 if(k!==last){last=k;if(c)c.outerHTML=T.card();if(s&&s.k==='last'&&!s.hid&&navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)try{navigator.vibrate(200)}catch(e){}}
 if(s)[].forEach.call(document.querySelectorAll('[data-tef]'),function(x){x.textContent=T.fmt(s.left)});strip()
};
function redraw(){last='';T.tick();T.arm()}
OR.act.tefdone=function(){OR.did.set('tefillin');redraw();OR.toast(OR.withName(OR.say({plain:'יישר כוח',short:'יישר כוח',warm:'תזכה למצוות',hasid:'א ישר כח'})),['ביטול','tefundo']);if(OR.cur().path==='home'&&OR.tick)OR.tick()};
OR.act.tefundo=function(){OR.did.set('tefillin',false);OR.$('#toast').className='';redraw();if(OR.tick)OR.tick()};
OR.act.tefwait=function(){var s=T.state();if(!s)return;St.set('tef.wait',s.iso);redraw();var l=St.get('tef.lead',60),t=OR.hm(mins(s.to||s.at)-l);OR.toast('התזכורת תחזור כאן ב־'+t,['לשנות','teflead'])};
OR.act.teflead=function(v){
 if(v){St.set('tef.lead',+v);redraw();OR.closeSheet();OR.toast('נזכיר '+LD[v]+' לפני השקיעה');return}
 OR.$('#toast').className='';OR.sheet('כמה זמן לפני השקיעה?','<div class="chips">'+[120,60,30,15].map(function(x){return ui.chip({act:'teflead:'+x,t:LD[x],on:St.get('tef.lead',60)===x})}).join('')+'</div><p class="sub" style="margin-top:14px;color:var(--ink2)">'+(OR.native&&OR.native.kind?'הטלפון ישלח התראה גם כשהסידור סגור.':'כאן התזכורת מופיעה כשהסידור פתוח. התראה כשהסידור סגור תגיע באפליקציה לטלפון.')+'</p>')};
var LD={120:'שעתיים',60:'שעה',30:'חצי שעה',15:'רבע שעה'};
/* רשימת ההתראות לאפליקציה בטלפון: השבועיים הקרובים, בלי שבת וחג, ובלי היום אם כבר הניח */
T.items=function(){
 var me=OR.me(),o=[],n=OR.clock(),i,l=St.get('tef.lead',60),real=Date.now();if(me.g==='f'||!me.done||St.get('tef.off',false))return o;
 for(i=0;i<14;i++){var iso=OR.engine.add(n.iso,i),d=OR.engine.day(iso),z=OR.engine.times(iso,me);if(d.shabbat||d.yomtov||d.chol||i===0&&OR.did.has('tefillin'))continue;
  var sh=OR.engine.clock(z.shkia,'shkia'),nx=OR.engine.day(OR.engine.add(iso,1)),eve=nx.shabbat||nx.yomtov,ios=OR.native&&OR.native.kind==='ios';
  if(St.get('tef.morn',true)){var m=St.get('tef.at',480),am=real+((i*1440+m)-n.min)*60000;if(am>real)o.push({id:'tefillin-am-'+iso,at:Math.round(am),title:'הנחת תפילין',body:'אפשר עד השקיעה, ב־'+sh+'.',path:'home',until:Math.round(real+((i*1440+mins(sh))-n.min)*60000)})}
  if(eve&&ios)continue;
  var t=mins(sh)-l,at=real+((i*1440+t)-n.min)*60000;if(at>real)o.push({id:'tefillin-'+iso,at:Math.round(at),title:'תפילין לפני השקיעה',body:'השקיעה ב־'+OR.engine.clock(z.shkia,'shkia')+'. עוד לא סימנת שהנחת.',path:'home'})}
 return o};
/* כל התזכורות של הסידור נשלחות יחד. כל מודול מוסיף את שלו ל־OR.reminders */
OR.reminders=(OR.reminders||[]).concat([T.items]);
T.arm=function(){var N=OR.native;if(!N||!N.kind||!N.notify)return;N.notify.state().then(function(s){if(s==='ask')return N.notify.ask();return s}).then(function(s){if(s!=='on')return;var a=[];OR.reminders.forEach(function(f){a=a.concat(f())});a.sort(function(x,y){return x.at-y.at});return N.notify.set(a.slice(0,60))}).catch(function(){})};
setInterval(function(){if(!document.hidden&&OR.cur&&OR.engine)try{T.tick()}catch(e){}},1000);
})();
