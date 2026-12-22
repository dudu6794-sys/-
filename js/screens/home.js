/* היום: מה עכשיו, מה משתנה, הדרך של היום, הבית שלי, וסיפור אחד. כל דבר במקום אחד. */
(function(){
'use strict';
var ui=OR.ui,A=OR.art,E=function(){return OR.engine},S={shacharit:'שחרית',mincha:'מנחה',arvit:'ערבית'};
OR.SVC=S;
function hello(n,d){
 var h=Math.floor(n.min/60),p=n.min<n.z.alot||h>=22?3:h<12?0:n.min<n.z.shkia-60?1:2,c=OR.community(OR.me().father),q=c&&c.hello||{};
 if(d.erev&&n.min>n.z.chatzot&&!n.after)return q.shabbat&&d.weekday===5?q.shabbat:d.weekday===5?'שבת שלום':q.hag||'חג שמח';
 if(d.weekday===6&&n.after)return q.motzash||'שבוע טוב';
 return OR.say({plain:['בוקר טוב','צהריים טובים','ערב טוב','לילה טוב'][p],short:['בוקר טוב','צהריים טובים','ערב טוב','לילה טוב'][p],
  warm:['בוקר אור ומבורך','צהריים טובים ומבורכים','ערב טוב ומבורך','לילה טוב ומבורך'][p],hasid:['א גוטן מארגן','א גוטן טאג','א גוטן אוונט','א גוטע נאכט'][p]})
}
/* קו היום */
function arc(n){
 var z=n.z,day=n.min>=z.netz&&n.min<=z.shkia,p,marks='',nx=n.next[0];
 if(day){p=(n.min-z.netz)/(z.shkia-z.netz);marks=['shmaGRA','tefila','chatzot','minchaKetana'].map(function(k){return '<i style="right:'+(100*(z[k]-z.netz)/(z.shkia-z.netz)).toFixed(1)+'%"></i>'}).join('')}
 else{var len=1440-(z.shkia-z.netz);p=(n.min>z.shkia?n.min-z.shkia:n.min+1440-z.shkia)/len}
 return ui.b('times','<span class="ln'+(day?'':' nt')+'" style="display:block">'+marks+'<b style="right:'+(100*p).toFixed(1)+'%"></b></span><span class="tx"><span>'+(nx?OR.esc(nx.n)+' <b>'+E().clock(nx.t,nx.k)+'</b> · בעוד '+OR.dur(nx.t-n.min):'')+'</span><span style="color:var(--link)">כל הזמנים</span></span>','arc','זמני היום')
}
function now(n){
 var me=OR.me(),k=n.svc,open=n.svcOpen,did=OR.did.has(k),u=open?'עד '+E().clock(n.svcUntil,'tefila')+' · נשארו '+OR.dur(n.svcUntil-n.min):'אפשר מ־'+E().clock(n.svcFrom,'tzet'),others=['shacharit','mincha','arvit'].filter(function(x){return x!==k});
 var adds=[];try{adds=E().adds?E().adds(E().day(n.svcIso,{walled:me.walled}),me).filter(function(x){return !x.where||x.where!=='meal'}).slice(0,3):[]}catch(e){}
 return '<section class="now"><div class="nl">'+ui.pi({shacharit:'morning',mincha:'mincha',arvit:'arvit'}[k],74)+'<div class="nt"><span class="k">'+(did?'כבר '+OR.T('התפללת','התפללת')+', יישר כוח':open?'עכשיו':'בקרוב')+'</span><h2>'+S[k]+'</h2><p class="u">'+u+'</p></div>'+ui.a('pray/'+k,did?'לעיין שוב':OR.say({plain:'להתפלל',short:'לתפילה'}),'btn'+(did?' lite':''))+'</div>'+
 (adds.length?ui.a('day/'+n.svcIso,'<b>היום</b><span>'+adds.map(function(x){return OR.esc(x.t)}).join(' · ')+'</span>','adds'):'')+arc(n)+
 '<div class="others">'+others.map(function(x){return ui.a('pray/'+x,S[x]+(OR.did.has(x)?' ✓':''))}).join('')+ui.a('siddur','כל התפילות')+'</div></section>'
}
function quick(d){
 var q=OR.me().g==='f'?(d.erev?[['pray/candles','candles','הדלקת נרות'],['pray/challah','challah','הפרשת חלה']]:[['pray/asher','wash','אשר יצר'],['petitions','heart','תפילה מהלב']]).concat([['pray/birkat','bread','ברכת המזון'],['bless','fig','מה מברכים']]):
  [['pray/birkat','bread','ברכת המזון'],['pray/asher','wash','אשר יצר'],['bless','fig','מה מברכים'],['pray/way','road','תפילת הדרך']];
 return '<nav class="quick" aria-label="קיצורים">'+q.map(function(x){return ui.a(x[0],ui.pi(x[1],58)+x[2])}).join('')+'</nav>'
}
/* ---------- הדרך של היום ---------- */
OR.dayPath=function(n,d){
 var me=OR.me(),f=me.g==='f',look=A.lookKey(me.father),t=OR.tone(),z=n.z,cl=E().clock,a=[],holy=d.shabbat||d.yomtov,sd=OR.studyLine?OR.studyLine(n,d):null;
 var add=function(k,i,t,s,to,at,till){a.push({k:k,i:i,t:t,s:s,to:to,at:at,till:till})};
 add('wake','dawnbook',f?'מודה אני וברכות השחר':'מודה אני וברכות השחר',f?'לפתוח את היום בתודה':'נטילת ידיים, אשר יצר וברכות התורה','pray/morning',z.alot,z.chatzot);
 if(!f&&!holy&&!d.chol&&!d.tisha)add('tefillin','tefillin',(me.life==='single'&&me.rite!=='edot'&&me.father!=='yekke'?'תפילין':'טלית ותפילין'),'מ־'+cl(z.misheyakir,'misheyakir'),'pray/prep',z.misheyakir,z.shkia);
 add('shacharit','morning',f?'תפילת הבוקר':'שחרית',f?'לפי המנהג שלך, קצרה או מלאה':'שמע עד '+cl(z.shmaGRA,'shmaGRA')+' · תפילה עד '+cl(z.tefila,'tefila'),'pray/shacharit',z.netz,z.chatzot);
 add('learn','books',look==='chabad'?'חומש, תהילים ותניא':look==='lita'?'סדר לימוד':f?'הלכה אחת לבית':'הלימוד של היום',sd?sd.s:look==='chabad'?'השיעור היומי של חב״ד':f?'דקה שמחזיקה יום שלם':'הלכה, משנה ודף',look==='chabad'?'learn/chitas':'learn',z.netz+70);
 if(d.weekday===5&&f)add('challah','challah','הפרשת חלה','עם תפילה על הבית','pray/challah',z.netz+120);
 add('moment','lampbook',t==='short'?'רגע של מוסר':'רגע של אמונה',t==='short'?'סיפור קצר, דקה':'סיפור קצר לפני שממשיכים','moment',z.netz+150);
 if(f||me.life){var hl=OR.heartLine();add('home','heart',hl[0],hl[1],'petitions',z.chatzot-60)}
 add('mincha','mincha','מנחה','עד '+cl(z.shkia,'shkia'),'pray/mincha',z.minchaGedola,z.tzet);
 if(d.erev&&d.weekday===5)add('candles','candles','הדלקת נרות',f?'והתפילה שאחרי הנרות':'לפני כניסת השבת','pray/candles',z.candles,z.shkia);
 if(look==='breslov')add('hitbodedut','olive','התבודדות','לדבר עם בורא עולם במילים שלי','guide/hitbodedut',z.minchaKetana);
 add('tehillim','harp','תהילים של היום',sd&&sd.ps||'לפי ימי החודש','psalms/today',z.minchaKetana+20);
 add('arvit','arvit','ערבית','מ־'+cl(z.tzet,'tzet'),'pray/arvit',z.tzet);
 add('bed','bed','קריאת שמע על המיטה',t==='short'?'וחשבון נפש קצר':'לסגור את היום בשלום','pray/bed',z.tzet+150);
 a.forEach(function(x){x.done=OR.did.has(x.k);x.gone=!x.done&&x.till!=null&&n.min>x.till});
 var i=a.findIndex(function(x){return x.k===n.svc}),cur=-1,j;for(j=0;j<a.length;j++)if(!a[j].done&&a[j].at<=n.min+20)cur=j;if(cur<0)cur=a.findIndex(function(x){return !x.done});if(cur>=0)a[cur].is=true;
 return a
};
function day(n,d){
 /* מה שנעשה יורד מהדרך. "כל היום" מראה הכול, גם מה שכבר סומן, ושם אפשר לבטל סימון. */
 var p=OR.dayPath(n,d),done=p.filter(function(x){return x.done}).length,all=OR.store.get('dayopen',false),left=p.filter(function(x){return !x.done&&!x.gone}),ci=left.findIndex(function(x){return x.is}),show=all?p:left.length<=4||ci<=2?left.slice(0,4):left.slice(0,2).concat(left.slice(ci-1,ci+1));if(!all&&show.length&&!show.some(function(x){return x.is})){p.forEach(function(x){x.is=false});show[0].is=true}
 var row=function(x){return '<div class="st'+(x.done?' done':'')+(x.is?' is':'')+'" data-k="'+x.k+'">'+ui.a(x.to,ui.pi(x.i,46)+'<span class="rt"><b>'+OR.esc(x.t)+'</b><small>'+OR.esc(x.s)+'</small></span><span class="re">'+E().clock(x.at)+'</span>','sa')+ui.b('did:'+x.k,OR.i('check',17),'dt',(x.done?'לבטל סימון: ':'לסמן שנעשה: ')+x.t,' aria-pressed="'+!!x.done+'"')+'</div>'};
 var fin=!left.length&&done?'<p class="dayfin">'+ui.pi('bed',40)+'<span>'+OR.esc(OR.withName?OR.withName('הדרך של היום הושלמה'):'הדרך של היום הושלמה')+'. יישר כוח.</span></p>':'';
 return ui.sec('הדרך של היום','<div class="day">'+show.map(row).join('')+'</div>'+(all?'':fin),
 {end:ui.b('dayopen',all?'רק מה שנשאר':'כל היום','more'),sub:done&&left.length?'נעשו '+done+' מתוך '+p.length+'.':''})
}
OR.act.did=function(k){var was=OR.did.has(k),x=(OR.dayPath(OR.clock(),OR.engine.day(OR.clock().focusIso||OR.clock().iso)).filter(function(y){return y.k===k})[0]||{}).t||'';
 var el=document.querySelector('.day .st[data-k="'+k+'"]');
 var go=function(){OR.did.set(k,was?false:1);redo();if(!was)OR.toast('נעשה'+(x?': '+x:''),['ביטול','undid:'+k])};
 if(!was&&el&&!OR.store.get('dayopen',false)&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.classList.add('going');setTimeout(go,260)}else go()};
OR.act.undid=function(k){OR.did.set(k,false);OR.$('#toast').className='';redo()};
OR.act.dayopen=function(){OR.store.set('dayopen',!OR.store.get('dayopen',false));redo()};

/* ---------- הבית שלי ---------- */
var side='father';
function hilulot(d,ids){var h=OR.sets.hilulot;if(!h)return [];var out=[],i;for(i=0;i<9&&out.length<4;i++){var x=E().day(E().add(d.iso,i));h.on(x).forEach(function(r){if(ids&&!(r.c||[]).some(function(c){return ids[c]}))return;out.push({r:r,in:i,d:x})})}return out}
OR.family=function(id){var c=OR.sets.communities,o={},x=c.byId[id];if(!x)return o;o[id]=1;c.list.forEach(function(y){if(y.parent===id)o[y.id]=1});if(x.parent)o[x.parent]=1;return o};
/* גדולי הבית: רק מי שבאמת מהבית, לפי הרשימה של הקהילה. רבותינו שכל ישראל לומדים מהם אינם נספרים לבית אחד */
OR.greats=function(id){var c=OR.community(id),P=OR.sets.people,s={},o=[];if(!c||!P)return o;function add(p){if(p&&!s[p.id]){s[p.id]=1;o.push(p)}}(c.greats||c.sages||[]).forEach(function(i){add(P.byId[i])});P.list.forEach(function(p){if(p.lvl>1&&/^(acharonim|recent)$/.test(p.era)&&(p.c||[]).indexOf(id)>=0&&(p.c||[]).length<5)add(p)});return o};
function house(n,d){
 var me=OR.me(),id=side==='mother'&&me.mother?me.mother:me.father,c=OR.community(id);if(!c)return '';var L=A.look(id),hs=OR.store.get('hil.off',false)?[]:hilulot(d,OR.family(id)),se=OR.sets.seasons?OR.sets.seasons.now(d,id,me.g):[],P=OR.sets.people;
 var rows=hs.slice(0,3).map(function(x){var p=P&&P.byId[x.r.p]||{id:x.r.p,n:x.r.n,s:x.r.n,era:'acharonim',c:x.r.c};return ui.row({to:'person/'+x.r.p,icon:OR.seal(p,{size:46}),over:'הילולא (יום הפטירה) '+(x.in===0?'היום':x.in===1?'מחר':x.in===2?'בעוד יומיים':'בעוד '+x.in+' ימים')+' · '+OR.gem(x.r.d)+' ב'+x.r.m,t:p.n||x.r.n,s:who(p,x.r,c,id)})});
 se.slice(0,2).forEach(function(x){rows.push(ui.row({to:x.path||'community/'+id,icon:ui.pi('grape',44),over:'לימוד לעונה',t:x.t,s:x.b}))});
 return '<section class="house"><div class="band"></div>'+(me.mother?'<div class="tabs">'+ui.seg('side',[['father','בית אבא'],['mother','בית אמא']],side)+'</div>':'')+
 '<div class="hn">'+A.houseSeal(id,74)+'<div><h2>'+OR.esc(houseName(c))+'</h2><p>'+OR.esc(c.line||c.intro&&c.intro.split('.')[0]+'.'||'')+'</p></div></div>'+
 '<div class="gal">'+[A.face(id)].concat([L.p].concat(L.more).filter(function(k){return k!==A.face(id)})).slice(0,6).map(function(k){return ui.a('community/'+id,A.pic(k,{small:0}),'','לעמוד '+c.n)}).join('')+'</div>'+
 ui.rows(rows)+'<div class="in" style="padding-top:8px">'+ui.a('community/'+id,'אל '+houseName(c)+OR.i('next',14),'more')+'</div></section>'
}
/* מי הצדיק, ומה הקשר שלו לבית */
function who(p,r,c,id){
 var t=r.c||[],a=[];if(p.s&&p.n&&p.n.indexOf(p.s)<0)a.push((p.g==='f'?'נקראת ':'נקרא ')+p.s);
 if(c.group==='hasidut'&&t.indexOf('edot')<0){if(id!=='hasid'&&t.indexOf(id)>=0)a.push('מצדיקי '+c.n);else if(t.indexOf('hasid')>=0)a.push('מצדיקי החסידות')}
 return [a.join(', '),p.lead||''].filter(Boolean).join('. ').replace(/\.\. /g,'. ')
}
function houseName(c){return c.home||(c.group==='hasidut'?'חצר '+c.n:'הבית מ'+c.n)}OR.houseName=houseName;
OR.act.side=function(v){side=v;redo()};
/* ---------- יחד ---------- */
function together(){
 var g=OR.groups&&OR.groups.mine?OR.groups.mine():[];
 return ui.sec('קוראים יחד',ui.rows(g.slice(0,2).map(function(x){return ui.row({to:'group/'+x.code,icon:ui.pi('envelopes',46),t:x.heading||x.title,s:x.line||''})}).concat([ui.row({to:'together',icon:ui.pi('circle',50),t:g.length?'לחלק עוד קריאה':'לחלק תהילים או ברית יצחק בין כולם',s:'שולחים קישור בוואטסאפ, וכל אחד רואה איזה חלק הוא קורא'})])))
}
/* ---------- סיפור ---------- */
OR.tale=function(s,o){o=o||{};return ui.a('story/'+s.id,A.pic(s.pic||A.scene(s.scene,s.id,1),{small:1})+'<span><b>'+OR.esc(s.t)+'</b><small>'+OR.esc(o.sub||[s.who1,s.mins?s.mins+' דק׳':''].filter(Boolean).join(' · '))+'</small></span>','tale '+(o.cls||''))};
function tale(d){
 var s=OR.sets.stories;if(!s)return '';var a=s.pick(OR.me(),d,3);if(!a.length)return '';
 return ui.sec(OR.say({plain:'סיפור לרגע הזה',short:'מעשה קצר',warm:'סיפור שמחמם את הלב',hasid:'א מעשה פון א צדיק'}),OR.tale(a[0],{cls:'big'})+a.slice(1).map(function(x){return OR.tale(x)}).join(''),{more:['stories','עוד סיפורים']})
}
/* חוט ליום: שאלה אחת שפותחת את הפרדס */
function thread(d){var q=OR.dailyThread&&OR.dailyThread(d);return q?ui.sec('למשוך בחוט',ui.row({to:q.to,icon:ui.pi('scroll',46),t:q.t,s:q.s})):''}

var body=null;
function html(){
 var me=OR.me(),n=OR.clock(),d=E().day(n.focusIso,{walled:me.walled}),L=A.look(me.father),lt=A.light(n.min,n.z),ev=d.events.slice(0,2),city=E().cities.find(function(c){return c.id===me.city})||{n:''};
 var sub=[d.weekday===6?'':'יום '+['ראשון','שני','שלישי','רביעי','חמישי','שישי'][d.weekday],ev.length?ev.join(' · '):d.parasha?'פרשת '+d.parasha:'',city.n].filter(Boolean).join(' · ');
 return '<div class="homepage"><div class="hero" style="--lt:'+lt.top+';--ln:'+(lt.n*.62).toFixed(2)+';--lg:'+lt.g+'">'+A.pic(A.face(me.father),{eager:1})+'<i class="lt"></i><i class="lg"></i><i class="sh"></i>'+
 '<div class="ht"><span class="logo">אור יומי</span><span class="hi">'+ui.a('search',OR.i('search',22),'ib','חיפוש')+ui.a('calendar',OR.i('calendar',22),'ib','לוח')+ui.a('settings',OR.i('settings',22),'ib','הבית שלי והגדרות')+'</span></div>'+
 '<div class="hd"><div class="hello">'+OR.esc(OR.withName(hello(n,E().day(n.iso))))+'</div><h1>'+(n.after?'<span style="font-size:.5em;font-weight:700;display:block">ליל</span>':'')+OR.esc(d.hebrew.d+' ב'+d.month)+'</h1><p>'+OR.esc(sub)+'</p></div></div><div class="band"></div>'+
 '<div class="homegrid"><div class="ca">'+(OR.pointsBox?OR.pointsBox(n,d):'')+(OR.tefillin?OR.tefillin.card():'')+now(n)+quick(E().day(n.iso))+day(n,d)+OR.askMe()+'</div><div class="cb">'+(OR.dailyBox?OR.dailyBox(n,d):'')+house(n,d)+together()+tale(d)+thread(d)+'</div></div></div>'
}
function redo(){if(!body)return;var y=scrollY;body.innerHTML=html();window.scrollTo(0,y)}
OR.tick=function(){if(OR.cur().path==='home'&&body&&!OR.$('#sheet').open)redo()};
OR.screen('home',function(){return Promise.all([OR.need('communities')].concat(['hilulot','seasons','people','stories','halacha','qa','bedtime'].map(function(x){return OR.need(x).catch(function(){})}))).then(function(){return {t:'היום',tab:'home',html:html(),trail:false,after:function(r){body=r;if(!OR.sets.housestudy)OR.need('housestudy').then(function(){if(OR.tick)OR.tick()}).catch(function(){})},leave:function(){body=null}}})});
})();
