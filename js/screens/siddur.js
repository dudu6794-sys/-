/* סידור: כל התפילות במקום אחד, והקריאה עצמה. */
(function(){
'use strict';
var ui=OR.ui,A=OR.art,E=OR.esc,visit={};
var en=function(){return OR.engine};
OR.ctx=function(iso,x){var m=OR.me();return Object.assign({iso:iso,rite:m.want&&!/^(edot|ash|sf)$/.test(m.want)&&visit.strict?m.want:m.rite,gender:m.g,mode:visit.mode||m.mode,minyan:visit.minyan==null?m.minyan&&m.g!=='f':visit.minyan,city:m.city,walled:m.walled,fasting:!!visit.fasting,meal:visit.meal||[],opts:visit.opts||{},packs:OR.packNow},x||{})};
var ICON={morning:'dawnbook',prep:'tefillin',shacharit:'morning',mincha:'mincha',arvit:'arvit',musaf:'shul',birkat:'bread',mein:'cake',nefashot:'water',asher:'wash',bed:'bed',way:'road',shema:'siddur',candles:'candles',challah:'challah',kiddush:'cup',havdala:'havdala',hallel:'crownharp',omer:'sheaf',lulav:'myrtle',food:'fig',gomel:'rainbow',kelim:'washcup',maaser:'grape',mezuza:'gate',maakeh:'city',sheva:'redribbon',brit:'chair',pidyon:'gift',eliyahu:'lampscroll',zechirot:'parchment',ikkarim:'greenbook',manna:'tablebread',chatzot:'night',levana:'moon',kiddushDay:'grape',megilla:'scroll',chanuka:'candle2',ilanot:'almond',eruv:'tablebread',chametz:'candle2',tikun:'harp',vidui:'heart',kaparot:'heart',zemirot:'lyre',zemirotDay:'harp',shlishit:'tablebread',melave:'havdala',yizkor:'candle2',tal:'water',geshem:'storm'};
OR.screen('siddur',function(){return Promise.all([OR.need('communities'),OR.need('guides').catch(function(){})]).then(function(){
 var me=OR.me(),n=OR.clock(),iso=n.svcIso,c=en().catalog?en().catalog(OR.ctx(n.focusIso)):{},G=OR.sets.guides;
 function r(x){return ui.row({to:'pray/'+x.key,icon:ui.pi(ICON[x.key]||'siddur',46),t:x.title,s:x.sub||'',end:OR.did.has(x.key)?OR.i('check',18):null})}
 var svc=['shacharit','mincha','arvit'].map(function(k){var on=k===n.svc;return ui.a('pray/'+k,ui.pi(ICON[k],64)+'<small>'+(on?(n.svcOpen?'עכשיו':'בקרוב'):OR.did.has(k)?'נאמרה':'')+'</small><b>'+OR.SVC[k]+'</b><small>'+(k==='shacharit'?'עד '+en().clock(n.z.tefila,'tefila'):k==='mincha'?en().clock(n.z.minchaGedola,'minchaGedola')+' עד '+en().clock(n.z.shkia,'shkia'):'מ־'+en().clock(n.z.tzet,'tzet'))+'</small>',on?'on':'')}).join('');
 var night=(c.night||[]).concat((c.today||[]).filter(function(x){return !/^(shacharit|mincha|arvit)$/.test(x.key)})),order=['morning','prep','shema','musaf','hallel','omer','bed','way'];night.sort(function(a,b){return order.indexOf(a.key)-order.indexOf(b.key)});
 return {t:'סידור',tab:'siddur',html:ui.head('סידור','נוסח '+OR.rites[me.rite]+' · '+(me.mode==='brief'?'סדר קצר':'סדר מלא')+(me.want&&me.want!==me.rite?' · נוסח '+OR.rites[me.want]+' עוד לא כאן':''))+
 '<div class="svc">'+svc+'</div>'+
 (night.length?ui.sec('בוקר, דרך ולילה',ui.rows(night.map(r))):'')+
 ui.sec('ברכות',ui.rows((c.bless||[]).filter(function(x){return x.key!=='food'}).map(r).concat([ui.row({to:'bless',icon:ui.pi('fig',46),t:'מה מברכים?',s:'כל מאכל, לפני ואחרי'}),ui.row({to:'moments',icon:ui.pi('rainbow',46),t:'ברכות של רגע',s:'קשת, ברק, ים, בגד חדש, בשורה טובה'})])))+
 ((c.shabbat||[]).length||(c.special||[]).length?ui.sec('שבת ומועד',ui.rows((c.shabbat||[]).concat(c.special||[]).map(r))):'')+
 ui.sec('שירה ומוסר',ui.rows([ui.row({to:'shira',icon:ui.pi('lyre',46),t:'פרק שירה',s:'מה אומרת כל ברייה'}),ui.row({to:'book/letter',icon:ui.pi('letter',46),t:'איגרת הרמב״ן',s:'מכתב של אב לבנו, לקרוא פעם בשבוע'}),ui.row({to:'psalms/tikun',icon:ui.pi('crownharp',46),t:'התיקון הכללי',s:'עשרת המזמורים'}),ui.row({to:'mitzvot',icon:ui.pi('scroll',46),t:'תרי״ג מצוות',s:'לפי נושא, עם הטעם והדינים'})]))+
 ui.sec('מהלב',ui.rows([ui.row({to:'petitions',icon:ui.pi('heart',46),t:'תפילות אישיות',s:me.life==='single'?'על הזיווג, הפרנסה, הרפואה וההורים':me.life==='married'?(me.kids?'על הילדים, הבית, הפרנסה והרפואה':'על הבית, הפרנסה והרפואה'):'על הבית, הפרנסה, הרפואה והזיווג'})]))+
 (G?ui.sec('איך עושים?',ui.rows(G.top(me.g).map(function(g){return ui.row({to:'guide/'+g.id,icon:ui.pi(/תפילין/.test(g.t)?'tefillin':/חלה/.test(g.t)?'challah':/נר/.test(g.t)?'candles':/ידיים/.test(g.t)?'washcup':/ציצית|טלית/.test(g.t)?'redribbon':/הבדלה/.test(g.t)?'havdala':/קידוש/.test(g.t)?'cup':'letter',46),t:g.t,s:g.s||''})})),{more:['guides','כל המדריכים']}):'')}})});
/* ---------- קריאה ---------- */
function lines(b,special){
 var o='',i=0;if(b.lines&&b.lines.length)return b.lines.map(function(x){return x.label?'<p class="say">'+E(x.label)+'</p>'+one(x):one(x)}).join('');
 function one(x){return x.role==='הנחיה'?'<p class="say">'+E(x.text)+'</p>':'<p class="l" data-l="'+b.id+'.'+(i++)+'"><span class="who">'+E(x.role)+'</span>'+OR.txt(x.text)+'</p>'}
 return String(b.text||'').split('\n').filter(function(x){return x.trim()}).map(function(x,j){return '<p class="l'+(special?' add':'')+'" data-l="'+b.id+'.'+j+'">'+OR.txt(x)+'</p>'}).join('')
}
OR.blocks=function(bs){return bs.map(function(b){
 if(b.k==='guide')return '<div class="gd" id="b-'+b.id+'">'+(b.t?'<h2>'+E(b.t)+'</h2>':'')+'<p class="say">'+E(b.text||'')+'</p></div>';
 return '<section class="bl" id="b-'+b.id+'">'+(b.t?'<h2><button type="button" data-do="onpart:'+b.id+'">'+E(b.t)+'</button></h2>':'')+(b.tag?'<p class="say">'+E(b.tag)+'</p>':'')+lines(b,b.special)+'</section>'}).join('')};
var last=null;
OR.screen('pray',function(a){
 var key=a[0],part=a[1]&&!/^\d{4}-/.test(a[1])?a[1]:'',n=OR.clock(),iso=/^\d{4}-/.test(a[1]||'')?a[1]:/^(shacharit|mincha|arvit)$/.test(key)?(key===n.svc?n.svcIso:key==='arvit'&&!n.night?en().add(n.iso,1):n.focusIso):n.focusIso;
 if(!en().build)return {t:'סידור',tab:'siddur',trail:false,html:ui.top('סידור')+ui.empty('הנוסח נבדק עכשיו מילה במילה','המסך הזה נפתח בתצוגה בעדכון הבא.')};
 if(visit.key!==key||visit.iso!==iso)visit={key:key,iso:iso};
 var ctx=OR.ctx(iso),need=en().needs(key,ctx);
 return Promise.all(need.map(OR.pack).concat([OR.need('communities')])).then(function(){
  var p=en().build(key,OR.ctx(iso)),d=en().day(iso,{walled:ctx.walled}),svc=/^(shacharit|mincha|arvit|musaf)$/.test(key),me=OR.me();last=p;
  var bar=svc&&!p.unsupported?'<div class="chips line pb">'+(me.g==='f'&&!me.minyan?'':ui.chip({act:'pm:alone',t:'ביחיד',on:!ctx.minyan})+ui.chip({act:'pm:minyan',t:'במניין',on:ctx.minyan}))+ui.chip({act:'pl:brief',t:'קצר',on:ctx.mode==='brief'})+ui.chip({act:'pl:full',t:'מלא',on:ctx.mode==='full'})+(d.fast&&!d.yomtov?ui.chip({act:'pf',t:'אני בצום',on:!!ctx.fasting}):'')+'</div>':'';
  var opt=options(key,p,d),body=p.unsupported?ui.empty(p.title,(p.notice||'')+(TMP[ctx.rite]?' '+TMP[ctx.rite][2]:''),(TMP[ctx.rite]?ui.b('tmprite:'+ctx.rite,'להתפלל בינתיים ב'+TMP[ctx.rite][1],'btn')+' ':'')+ui.b('setrites','לבחור נוסח אחר','btn ghost')):'<div class="txt pray">'+OR.blocks(p.blocks)+'</div>';
  return {t:p.title,tab:'siddur',html:ui.top(p.title,{sub:(iso!==n.focusIso&&key!=='arvit'||iso!==n.svcIso&&key==='arvit'?'':'')+[d.hebrew.d+' ב'+d.month,'נוסח '+OR.rites[ctx.rite]].join(' · '),tools:ui.b('jump',OR.i('list',21),'ib','דילוג לקטע')+OR.read.tools()})+OR.read.bar+bar+opt+(p.notice&&!p.unsupported?'<p class="adds" style="margin:12px var(--gut);width:auto"><b>שימו לב</b><span>'+E(p.notice)+'</span></p>':'')+body+
   (p.unsupported?'':'<div class="fin">'+ui.b('amen:'+key,OR.did.has(key)?'נאמרה. ישר כוח':OR.say({plain:'סיימתי',short:'סיימתי',warm:'סיימתי, תודה לה׳',hasid:'סיימתי בשמחה'}),'btn')+'</div>'),
   after:function(r,o){var go=part&&document.getElementById('b-'+part);if(!p.unsupported)OR.read.attach(r,{key:'pray/'+key+'/'+iso,title:p.title,hours:3,fresh:!!go});if(go&&!o.back)setTimeout(function(){OR.act.jt(part);go.classList.add('here');setTimeout(function(){go.classList.remove('here')},2400)},60)},leave:OR.read.detach}})});
function options(key,p,d){
 if(key==='mein')return '<div class="chips pb">'+[['grain','מזונות'],['wine','יין'],['fruit','פרי משבעת המינים']].map(function(x){return ui.chip({act:'pml:'+x[0],t:x[1],on:(visit.meal||[]).some(function(m){return m.indexOf(x[0])===0})})}).join('')+((visit.meal||[]).length?ui.chip({act:'pil',t:'גדל בארץ ישראל',on:visit.il}):'')+'</div>';
 return (p.options||[]).length?'<div class="chips pb">'+p.options.map(function(o){return ui.chip({act:'po:'+o.k,t:o.t,on:!!(visit.opts||{})[o.k]})}).join('')+'</div>':''
}
function again(){OR.read.detach();OR.render(true)}
OR.act.pm=function(v){visit.minyan=v==='minyan';again()};OR.act.pl=function(v){visit.mode=v;again()};OR.act.pf=function(){visit.fasting=!visit.fasting;again()};
OR.act.po=function(k){visit.opts=Object.assign({},visit.opts);visit.opts[k]=!visit.opts[k];again()};
OR.act.pml=function(k){var m=(visit.meal||[]).map(function(x){return x.replace('IL','')}),i=m.indexOf(k);if(i<0)m.push(k);else m.splice(i,1);visit.meal=m.map(function(x){return visit.il?x+'IL':x});again()};OR.act.pil=function(){visit.il=!visit.il;visit.meal=(visit.meal||[]).map(function(x){return x.replace('IL','')+(visit.il?'IL':'')});again()};
var TMP={chabad:['sf','נוסח ספרד','הסידור בנוסח חב״ד עוד בדרך. עד שיגיע אפשר להתפלל מנוסח ספרד, שהוא הקרוב אליו, ולדעת שיש בו הבדלים.'],yemen:['edot','עדות המזרח','התכלאל עוד בדרך. מי שנוהג שאמי קרוב לסידור עדות המזרח, ויש הבדלים. מי שנוהג בלדי, עדיף שיתפלל מהתכלאל שבביתו.']};
OR.act.tmprite=function(r){var t=TMP[r];if(!t)return;OR.setMe({rite:t[0],riteWant:r});OR.toast('עברנו ל'+t[1]+'. כשהסידור שלך יגיע נחזיר אותך אליו.');OR.render()};
OR.act.setrites=function(){OR.go('settings')};
OR.act.amen=function(k){OR.did.set(k);if(k==='shacharit')OR.did.set('wake');var m=OR.me(),t=OR.say({plain:'ישר כוח. שהתפילה תתקבל ברחמים.',short:'ישר כוח.',warm:'תזכו למצוות. שה׳ יקבל את תפילתנו ברחמים וברצון.',hasid:'א ישר כח. שתעלה התפילה לרצון.'});OR.toast(t);OR.go('home')};
OR.act.jump=function(){if(!last)return;OR.sheet('לאן לעבור?','<div class="rows">'+last.blocks.filter(function(b){return b.t}).map(function(b){return ui.row({act:'jt:'+b.id,t:b.t,s:b.k==='public'?'עם הציבור':b.special?'תוספת של היום':'',cls:'jr'})}).join('')+'</div>')};
OR.act.jt=function(id){OR.closeSheet();var e=document.getElementById('b-'+id);if(e){var y=e.getBoundingClientRect().top+scrollY-66;scrollTo(0,y)}};
/* על הקטע הזה: מאיפה הוא, ומה לומדים ממנו */
OR.act.onpart=function(id){var b=last&&last.blocks.find(function(x){return x.id===id});if(!b)return;
 OR.sheet(b.t,ui.wait());Promise.all([OR.need('qa').catch(function(){}),OR.related('prayer/'+b.id,6)]).then(function(r){var Q=r[0],l=Q?Q.about(b.t,6):[],x=r[1]||[];
  OR.$('#sheet .sb').innerHTML=(b.ref?'<p class="sub" style="margin-bottom:8px">'+OR.refLink(['לקרוא בסידור המקור',b.ref],'more')+'</p>':'')+(x.length?'<div class="rows">'+x.map(function(y){return ui.row({to:y.to,over:OR.ROLE[y.role]||'',t:y.t,s:y.s})}).join('')+'</div>':'')+(l.length?'<div class="rows">'+l.map(function(q){return ui.row({to:'q/'+q.id,over:'שאלה',t:q.q})}).join('')+'</div>':'')+(!l.length&&!x.length?'<p class="sub">עוד אין הסבר לקטע הזה.</p>':'')})};
})();
