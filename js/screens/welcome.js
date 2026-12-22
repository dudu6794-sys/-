/* כניסה ראשונה: מי אני, הבית שלי, העיר. הכול משתנה מול העיניים. */
(function(){
'use strict';
var ui=OR.ui,A=OR.art,step=0,pick={},group='';
var GROUPS=OR.GROUPS=[['africa','צפון אפריקה'],['bavel','ארם, בבל ופרס'],['teiman','תימן ואתיופיה'],['sfarad','ספרד, טורקיה ואיטליה'],['ashkenaz','אשכנז וליטא'],['hasidut','חסידות'],['eretz','ארץ ישראל']];
function com(){return OR.sets.communities}
OR.rites={edot:'עדות המזרח',ash:'אשכנז',sf:'ספרד',yemen:'תימן',chabad:'חב״ד'};
function tiles(which){
 var c=com(),me=pick,g=group||(c.byId[me[which]]||{}).group||'africa';
 return '<div class="chips line">'+GROUPS.map(function(x){return ui.chip({act:'wg:'+x[0],t:x[1],on:g===x[0]})}).join('')+'</div>'+
 '<div class="homes" style="margin-top:11px">'+c.list.filter(function(x){return x.group===g&&!x.parent}).map(function(x){return ui.b('wh:'+x.id,A.pic(A.face(x.id),{small:1,eager:1})+'<span>'+OR.esc(x.n)+'</span>',me[which]===x.id?'on':'','',' aria-pressed="'+(me[which]===x.id)+'"')}).join('')+'</div>'+subs(which)
}
/* חצרות וקהילות משנה */
function subs(which){var c=com(),cur=c.byId[pick[which]];if(!cur)return '';var top=cur.parent||cur.id,s=c.list.filter(function(x){return x.parent===top});if(!s.length)return '';
 return '<h2>'+OR.esc(c.byId[top].group==='hasidut'?'איזו חצר?':'קהילה מסוימת?')+'</h2><div class="chips">'+[c.byId[top]].concat(s).map(function(x){return ui.chip({act:'wh:'+x.id,t:x.id===top?'כללי':x.n,on:pick[which]===x.id})}).join('')+'</div>'}
function rites(){var x=com().byId[pick.father]||{},r=x.rites||['edot'];return r}
function page(){
 var L=A.look(pick.father||'eretz'),x=com().byId[pick.father],h=x&&x.hello||{},b='',t='',s='',next='הלאה';
 if(step===0){t='ברוכים הבאים';s='סידור, תהילים, פרדס ודור דור. הכול במקום אחד.';
  b='<h1>למי הסידור?</h1><p class="lead">התפילות, סדר היום והסיפורים מסתדרים לפי זה.</p><div class="two">'+ui.b('wm:m',ui.pi('tefillin',56)+'<span>גבר</span>',pick.g==='m'?'on':'','',' aria-pressed="'+(pick.g==='m')+'"')+ui.b('wm:f',ui.pi('candles',56)+'<span>אישה</span>',pick.g==='f'?'on':'','',' aria-pressed="'+(pick.g==='f')+'"')+'</div>'+
  '<h2>באיזו עיר?</h2><select id="wcity" aria-label="עיר">'+OR.engine.cities.map(function(c){return '<option value="'+c.id+'"'+(pick.city===c.id?' selected':'')+'>'+OR.esc(c.n)+'</option>'}).join('')+'</select><p class="lead" style="margin-top:7px;font-size:14.5px">לפיה מחושבים זמני היום. אפשר לשנות תמיד.</p><div id="lf" class="lf"></div>'}
 if(step===1){t=x?x.n:'הבית שלי';s=x?(h.shabbat||x.intro||''):'';
  b='<h1>מה המנהג של בית אבא?</h1><p class="lead">לפיו נקבעים הנוסח, המנהגים, ההילולות והסיפורים.</p>'+tiles('father');
  if(x&&rites().length>1)b+='<h2>לפי איזה סידור מתפללים?</h2>'+ui.seg('wr',rites().map(function(r){return [r,OR.rites[r]]}),pick.rite);
  if(x&&!/^(edot|ash|sf)$/.test(pick.rite))b+='<p class="adds" style="margin-top:14px"><b>שימו לב</b><span>נוסח '+OR.rites[pick.rite]+' עוד לא בסידור. המנהגים, הסיפורים והלימוד של הבית יופיעו, ולתפילה עצמה בוחרים נוסח אחר עד שיתווסף.</span></p>'+ui.seg('wt',[['edot','עדות המזרח'],['ash','אשכנז'],['sf','ספרד']],pick.temp||'')}
 if(step===2){var y=com().byId[pick.mother];t='בית אמא';s=y?y.n:'';if(y)L=A.look(y.id);next=pick.mother?'לפתוח את הסידור':'לפתוח בלי בית אמא';
  b='<h1>ומה הביאה איתה אמא?</h1><p class="lead">אפשר להוסיף גם את הבית של אמא. הנוסח נשאר של בית אבא, והסיפורים, השירים וההילולות מגיעים משני הבתים.</p>'+tiles('mother')}
 return '<div class="wel"><div class="wh">'+A.pic(step===2&&pick.mother?A.face(pick.mother):pick.father?A.face(pick.father):L.p,{eager:1})+'<div class="wt"><b>'+OR.esc(t)+'</b><span class="hello">'+OR.esc(s)+'</span></div></div><div class="band"></div><div class="wb"><div class="dots">'+[0,1,2].map(function(i){return '<i class="'+(i<=step?'on':'')+'"></i>'}).join('')+'</div>'+b+
 '<div class="wf">'+(step?ui.b('wb','חזרה','btn lite'):'')+ui.b('wn',next,'btn'+(ready()?'':' off'),'',ready()?'':' disabled')+(step===0&&!OR.me().done?ui.b('quickin','להתפלל עכשיו, בלי הרשמה','now0'):'')+'</div></div></div>'
}
function ready(){return step===0?!!pick.g:step===1?!!pick.father&&(/^(edot|ash|sf)$/.test(pick.rite)||!!pick.temp):true}
function draw(keep){var y=scrollY;OR.theme({g:pick.g||'m',father:pick.father||'eretz'});OR.$('#app').innerHTML=page();window.scrollTo(0,keep?y:0);bind();if(!keep){var h=OR.$('#app h1');h.tabIndex=-1;h.focus({preventScroll:true})}}
function bind(){var lf=OR.$('#lf');if(lf)OR.lifeEdit(lf,pick);var s=OR.$('#wcity');if(s)s.onchange=function(){pick.city=s.value};var on=document.querySelector('.chips.line .on');if(on)on.scrollIntoView({block:'nearest',inline:'center'})}
/* כניסה מיידית: לחיצה אחת על הנוסח, וכל השאר אפשר אחר כך */
OR.act.quickin=function(){OR.sheet('איזה נוסח?',[['m','גבר'],['f','אישה']].map(function(g){return '<h3 class="lfh">'+g[1]+'</h3><div class="q3">'+[['edot','עדות המזרח'],['ash','אשכנז'],['sf','ספרד']].map(function(r){return ui.b('quickgo:'+g[0]+'-'+r[0],r[1],'btn lite')}).join('')+'</div>'}).join('')+'<p class="sub" style="margin-top:14px;color:var(--ink2);font-size:14.5px">זה הכול. עיר, בית ושם אפשר להוסיף מתי שרוצים בהגדרות.</p>')};
OR.act.quickgo=function(v){v=v.split('-');OR.setMe({g:v[0],rite:v[1],want:v[1],father:'eretz',mother:'',city:pick.city||'netivot',walled:pick.city==='jerusalem',done:true});step=0;OR.closeSheet();OR.go(OR.engine.build?'pray/'+OR.clock().svc:'home',true)};
OR.act.wm=function(v){pick.g=v;draw(true)};
OR.act.wg=function(v){group=v;draw(true)};
OR.act.wh=function(v){var w=step===2?'mother':'father';if(w==='mother'&&pick.mother===v)pick.mother='';else pick[w]=v;group='';if(w==='father'){pick.rite=rites()[0];pick.temp=''}draw(true)};
OR.act.wr=function(v){pick.rite=v;pick.temp='';draw(true)};OR.act.wt=function(v){pick.temp=v;draw(true)};
OR.act.wb=function(){step--;group='';draw()};
OR.act.wn=function(){if(!ready())return;if(step<2){step++;group='';draw();return}
 var walled=pick.city==='jerusalem';OR.setMe({g:pick.g,father:pick.father,mother:pick.mother||'',rite:pick.temp||pick.rite,want:pick.rite,city:pick.city,walled:walled,name:(pick.name||'').trim(),life:pick.life||'',kids:!!pick.kids,done:true});OR.store.set('asked',1);step=0;OR.go('home',true)};
OR.screen('welcome',function(){return OR.need('communities').then(function(){var me=OR.me();step=0;group='';pick=me.done?{name:me.name,life:me.life,kids:me.kids,g:me.g,father:me.father,mother:me.mother,rite:me.want||me.rite,temp:me.want&&me.want!==me.rite?me.rite:'',city:me.city}:{g:'',father:'',mother:'',rite:'edot',city:me.city};
 return {t:'הבית שלי',bare:true,html:page(),after:bind,trail:false}})});
})();
