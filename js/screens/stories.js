/* סיפורים: מעשה אחד, מקור אחד, ומשהו לקחת הביתה. */
(function(){
'use strict';
var ui=OR.ui,A=OR.art,E=OR.esc;
OR.prep.stories=function(a){var o={list:a,byId:{}};a.forEach(function(s){o.byId[s.id]=s});
 /* בחירה יומית: קודם מהבית, ולאישה קודם סיפורי נשים */
 o.pick=function(me,d,n,moment){var f=OR.family(me.father),m=me.mother?OR.family(me.mother):{},seen=OR.store.get('read',{}),seed=d.iso;
  return a.filter(function(s){return (!s.who||s.who==='all'||s.who===me.g)&&(!moment||(s.tags||[]).indexOf(moment)>=0)}).map(function(s){var h=(s.c||[]).some(function(c){return f[c]})?26:(s.c||[]).some(function(c){return m[c]})?18:0,w=(s.who===me.g?12:0)+OR.nearHeart(s);return [h+w-(seen[s.id]?60:0)+OR.shuffle(s.id,seed)%40,s]}).sort(function(x,y){return y[0]-x[0]}).slice(0,n).map(function(x){return x[1]})};return o};
OR.screen('stories',function(a){return Promise.all([OR.need('stories'),OR.need('communities')]).then(function(r){
 var S=r[0],me=OR.me(),d=OR.engine.day(OR.clock().focusIso),mode=a[0]||'',k=a[1]?decodeURIComponent(a[1]):'',l,t='סיפורי צדיקים',seen=OR.store.get('read',{}),tags={};
 S.list.forEach(function(s){(s.tags||[]).forEach(function(x){tags[x]=(tags[x]||0)+1})});
 if(mode==='house'){var f=OR.family(k);l=S.list.filter(function(s){return (s.c||[]).some(function(c){return f[c]})});t='סיפורים מ'+OR.houseName(OR.community(k))}
 else if(mode==='tag'){l=S.list.filter(function(s){return (s.tags||[]).indexOf(k)>=0});t=k}
 else if(mode==='kids'){l=S.list.filter(function(s){return s.kids});t='לספר לילדים'}
 else l=S.pick(me,d,S.list.length);
 var T=Object.keys(tags).filter(function(x){return tags[x]>5&&x!=='moment'}).sort(function(x,y){return tags[y]-tags[x]}).slice(0,16),shown=24;
 return {t:t,tab:'home',html:ui.top(t,{sub:l.length.toLocaleString('he')+' סיפורים, לכל אחד מקור'})+'<div class="sec" style="padding-top:12px"><div class="chips line">'+ui.chip({to:'stories',t:'בשבילי',on:!mode})+ui.chip({to:'stories/kids',t:'לילדים',on:mode==='kids'})+T.map(function(x){return ui.chip({to:'stories/tag/'+encodeURIComponent(x),t:x,on:k===x})}).join('')+'</div><div id="sl" style="margin-top:8px">'+l.slice(0,shown).map(function(s,i){return OR.tale(s,{cls:i?'':'big',sub:(seen[s.id]?'קראת · ':'')+[s.who1,s.mins?s.mins+' דק׳':''].filter(Boolean).join(' · ')})}).join('')+'</div>'+(l.length>shown?ui.b('smore','עוד סיפורים','btn lite'):'')+'</div>',
 after:function(){OR.act.smore=function(v,e){OR.$('#sl').insertAdjacentHTML('beforeend',l.slice(shown,shown+=30).map(function(s){return OR.tale(s)}).join(''));if(shown>=l.length)e.remove()}}}})});
/* סיפור אחד, מכל מקום: מסיפורי הצדיקים, או מהדף של אדם ב״דור דור״ (from, ומזהה כמו levi-2) */
OR.storyOf=function(id){return Promise.all([OR.need('stories'),OR.need('storytext'),OR.need('people').catch(function(){}),OR.need('bedtime').catch(function(){})]).then(function(r){
 var s=r[0].byId[id],P=r[2],m=/^(.+)-(\d+)$/.exec(id),pid=s?s.from:m&&P&&P.byId[m[1]]?m[1]:'',p=pid&&P&&P.byId[pid];
 if(s&&!pid)return r[1][id]?{s:s,x:r[1][id]}:null;if(!p)return null;
 return OR.need('bio-'+p.era).then(function(B){var b=B[pid]||{},n=m?+m[2]:0,l=b.stories||[],y=l.filter(function(q){return q.id===id})[0]||(n===1?b.story:l[n-2]);if(!y||!(y.b||[]).length)return null;
  var o=Object.assign({id:id,t:y.t,people:[pid],c:p.c||[],tags:[],from:pid},s||{},y.scene?{scene:y.scene}:{},y.pic?{pic:y.pic}:{}),src=typeof y.src==='string'?y.src:'',done=function(l){return {s:o,x:{b:y.b,home:y.home||'',src:src?[[l,src]]:[],all:b.src||[],key:src,pardes:y.pardes||(n===1?b.pardes:null)}}};
  if(Array.isArray(y.src))return {s:o,x:{b:y.b,home:y.home||'',src:y.src,all:b.src||[],pardes:y.pardes}};
  var l1=(b.src||[]).filter(function(q){return q[1]===src})[0];if(!src||l1)return done(l1?l1[0]:'');return OR.pardes.label(src).then(function(t){return done(OR.gloss&&OR.gloss.expand?OR.gloss.expand(t,'label'):t)}).catch(function(){return done('המקור')})})})};
OR.screen('story',function(a,cv){return Promise.all([OR.storyOf(a[0]),OR.need('communities')]).then(function(r){
 var z=r[0],bed=a[1]==='bed'&&OR.sets.bedtime&&OR.sets.bedtime.byId[a[0]];if(!z)return {t:'',html:ui.top('')+ui.empty('הסיפור לא נמצא','',ui.a('stories','לכל הסיפורים','btn'))};
 var s=z.s,x=z.x,S=OR.sets.stories,P=OR.sets.people,who=(s.people||[]).map(function(i){return P&&P.byId[i]}).filter(Boolean),me=OR.me(),d=OR.engine.day(OR.clock().focusIso),rd=Object.assign({},OR.store.get('read',{})),
  same=function(y){return y.id!==s.id&&(y.people||[]).some(function(i){return (s.people||[]).indexOf(i)>=0})},nx=S.list.filter(function(y){return same(y)&&!rd[y.id]})[0]||S.list.filter(same)[0]||S.pick(me,d,4).filter(function(y){return y.id!==s.id})[0];
 var src=x.src.length?x.src:x.all||[],paint=s.pic||(s.scene?A.scene(s.scene,s.id):A.tell(s.t+' '+x.b.join(' '),who[0],s.id));
 return OR.moreChips('story/'+s.id,who.map(function(p){return 'person/'+p.id}),[nx&&{t:'הסיפור הבא: '+nx.t,to:'story/'+nx.id}]).then(function(ch){return OR.pardesPart({pardes:x.pardes,src:src,key:x.key,chips:ch,back:cv&&cv.back})}).then(function(pd){
 return {t:s.t,tab:'home',kind:'text',html:ui.top('סיפור',{sub:who.map(function(p){return p.s||p.n}).join(', '),tools:ui.b('sharest:'+s.id,OR.i('share',21),'ib','שיתוף')+ui.b('textsize',OR.i('textsize',21),'ib','גודל ותצוגה')})+OR.trail.html()+A.hero(paint,'psty')+(who[0]?A.strip(who[0]):ui.band())+
  '<article class="prose st" style="font-size:calc(var(--fs)*.79)"><h1>'+E(s.t)+'</h1>'+ui.paras(x.b,{p:x.p||s.people,c:s.c,e:x.p||(s.people||[]).length?[]:OR.erasOf(x.src)})+'</article>'+
  (x.src.length?'<p class="in stsrc">'+x.src.slice(0,3).map(function(y){return OR.refLink(y)}).join('')+'</p>':'')+
  (bed&&bed.ask?'<div class="homeb"><small>'+(me.life==='single'?'לחשוב על זה':'לשאול את הילדים')+'</small><p>'+E(bed.ask)+'</p></div>':'')+(x.home?'<div class="homeb"><small>לוקחים הביתה</small><p>'+E(x.home)+'</p></div>':'')+
  (OR.houseAfter?OR.houseAfter(s)||'':'')+
  (who.length?ui.sec('מי בסיפור','<div class="rows">'+who.map(function(p){return ui.person(p,{size:52})}).join('')+'</div>'):'')+pd.html,
  after:function(root){rd[s.id]=1;OR.store.set('read',rd);if(OR.did.has('moment')===false)OR.did.set('moment');pd.after(root)}}})})});
OR.act.sharest=function(id){OR.storyOf(id).then(function(z){if(!z)return;var s=z.s,x=z.x;OR.share('*'+s.t+'*\n\n'+x.b.join('\n\n')+(x.home?'\n\nלוקחים הביתה: '+x.home:'')+(x.src.length?'\n\nמקור: '+x.src.map(function(y){return y[0]}).slice(0,2).join(', '):'')+'\nסידור אור יומי'+(OR.config.site?' · '+OR.config.site+'/#story/'+id:''))})};
/* רגע של אמונה: סיפור קצרצר שמתאים לשעה */
OR.screen('moment',function(){return Promise.all([OR.need('stories'),OR.need('communities').catch(function(){})]).then(function(r){var S=r[0];var n=OR.clock(),h=n.min/60,d=OR.engine.day(n.focusIso),t=h<8.5?'בוקר':h<13?'לפני עבודה':h<17?'בדרך':h<21?'אחרי תפילה':'לפני שינה',s=S.pick(OR.me(),d,1,t)[0]||S.pick(OR.me(),d,1,'moment')[0]||S.pick(OR.me(),d,1)[0];OR.did.set('moment');return s?OR.goStory(s.id):{t:'',html:ui.empty('אין כרגע סיפור','')}})});
OR.goStory=function(id){setTimeout(function(){OR.go('story/'+id,true)},0);return {t:'',trail:false,html:ui.wait()}};
})();
