/* הלימוד של היום: הדף, המשנה, הלכה אחת, ושניים מקרא ואחד תרגום. כל שורה נפתחת במקום הנכון בספר. */
(function(){
'use strict';
var ui=OR.ui,E=OR.esc,St=OR.store;
function ck(k){var on=OR.did.has(k);return ui.b('ldone:'+k,OR.i('check',18),'ck'+(on?' on':''),on?'נלמד. לבטל את הסימון':'לסמן שנלמד',' aria-pressed="'+on+'"')}
function row(k,o){o.end=ck(k);o.arrow=false;return '<div class="row">'+ui.a(o.to,(o.icon?'<span class="ri">'+o.icon+'</span>':'')+'<span class="rt">'+(o.over?'<small class="ov">'+E(o.over)+'</small>':'')+'<b>'+E(o.t)+'</b>'+(o.s?'<small>'+E(o.s)+'</small>':'')+'</span>','lr')+'<span class="re">'+o.end+'</span></div>'}
OR.act.ldone=function(k,el){var on=!OR.did.has(k);OR.did.set(k,on?1:false);el.classList.toggle('on',on);el.setAttribute('aria-pressed',on);
 if(on){OR.did.set('learn');OR.toast(OR.say({plain:'יישר כוח',short:'יישר כוח',warm:'יישר כוח, תזכו למצוות',hasid:'יישר כוח, בשמחה'}))}};
function aliyot(m){ /* הפרשה לפי העולים. list: ['t1',פרק,פסוק,פרק,פסוק] או מקום מוכן */
 return (m.list||[]).map(function(r,i){var p=typeof r==='string'?r:r&&r.path?r.path:Array.isArray(r)?'book/'+r[0]+'/'+r[1]+'/'+r[2]:'',l=Array.isArray(r)&&r.length>=5?OR.gem(r[1])+', '+OR.gem(r[2])+' עד '+(r[3]!==r[1]?OR.gem(r[3])+', ':'')+OR.gem(r[4]):r&&r.label||'';
  return p?{to:p,t:['ראשון','שני','שלישי','רביעי','חמישי','שישי','שביעי','מפטיר'][i]||'',s:l,on:m.aliya===i+1}:null}).filter(Boolean)}
OR.screen('learn',function(a){return Promise.all([OR.need('shelf'),OR.need('halacha').catch(function(){}),OR.need('communities').catch(function(){})]).then(function(r){
 var n=OR.clock(),iso=n.focusIso,d=OR.engine.day(iso),st=OR.engine.studyDays(iso),H=r[1],h=null,what=a[0]||'',m=st.mikra,rows=[],at=St.get('bookat',{});
 try{h=H&&H.today&&H.today(iso)}catch(e){}
 if(what==='daf'&&st.daf)return OR.goTo(st.daf.path);
 if(what==='mishna'&&st.mishna&&st.mishna.pair)return OR.goTo(st.mishna.pair.path);
 var al=m?aliyot(m):[],mk=m?ui.sec('שניים מקרא ואחד תרגום',(m.aliya?'':'<p class="sub">'+E(m.part||'')+'</p>')+'<div class="rows lrn-al">'+al.map(function(x){return ui.row({to:x.to,over:x.on?'של היום':'',t:x.t,s:x.s})}).join('')+'</div>',{sub:m.t+'. בכל פסוק נפתחים התרגום ורש״י בנגיעה.'}):'';
 if(what==='mikra'||what==='chitas'){
  var ch=what==='chitas'?ui.sec('תהילים ותניא',ui.rows([st.psalms&&ui.row({to:'psalms/today',icon:ui.pi('harp',44),over:'תהילים של היום',t:st.psalms.t}),S(r[0],'tanya')&&ui.row({to:at.tanya?'book/tanya/'+at.tanya.c:'book/tanya',icon:ui.pi('greenbook',44),over:'תניא',t:at.tanya?'להמשיך מאיפה שעצרתי':'לפתוח את הספר'})])):'';
  return {t:what==='chitas'?'חומש, תהילים ותניא':'שניים מקרא',tab:'pardes',html:ui.top(what==='chitas'?'חומש, תהילים ותניא':'שניים מקרא ואחד תרגום',{sub:m?m.t:''})+OR.trail.html()+'<div class="lrn">'+mk+ch+'</div>'}}
 if(st.daf)rows.push(row('learn.daf',{to:st.daf.path,icon:ui.pi('books',46),over:'הדף היומי',t:st.daf.t,s:'עם רש״י ומילה במילה'}));
 if(st.mishna&&st.mishna.pair)rows.push(row('learn.mishna',{to:st.mishna.pair.path,icon:ui.pi('scroll',46),over:'משנה יומית',t:st.mishna.pair.t,s:'שתי משניות, עם ברטנורא'}));
 if(h)rows.push(row('learn.halacha',{to:'halacha/'+h.id,icon:ui.pi('greenbook',46),over:'הלכה ליום הזה',t:h.t,s:OR.halHint(h)}));
 if(m)rows.push(row('learn.mikra',{to:m.aliya?m.path:'learn/mikra',icon:ui.pi('torah',46),over:m.aliya?'שניים מקרא · '+m.part:'שניים מקרא',t:m.t,s:m.label||m.part||''}));
 if(st.psalms)rows.push(row('tehillim',{to:'psalms/today',icon:ui.pi('harp',46),over:'תהילים של היום',t:st.psalms.t}));
 if(st.avot)rows.push(row('learn.avot',{to:st.avot.path,icon:ui.pi('lampbook',46),over:'שבת בין פסח לשבועות',t:st.avot.t}));
 var keep=Object.keys(at).filter(function(id){return r[0].byId[id]}).sort(function(x,y){return at[y].at-at[x].at}).slice(0,3);
 return Promise.all(keep.map(function(id){return OR.pardes.label('book/'+id+'/'+at[id].c)})).then(function(L){
  return {t:'הלימוד של היום',tab:'pardes',html:ui.top('הלימוד של היום',{sub:d.hebrew?d.hebrew.d+' ב'+d.month:''})+OR.trail.html()+
   '<div class="lrn"><div class="sec" style="padding-top:10px"><p class="sub">מה שנלמד מסמנים בעיגול, והיום נרשם.</p>'+ui.rows(rows)+'</div>'+(OR.shiurRow?'<div class="sec" style="padding-top:10px">'+OR.shiurRow()+'</div>':'')+
   (m&&al.length?ui.sec('הפרשה לפי העולים','<div class="rows lrn-al">'+al.map(function(x){return ui.row({to:x.to,over:x.on?'של היום':'',t:x.t,s:x.s})}).join('')+'</div>',{sub:m.t}):'')+
   (keep.length?ui.sec('הסדר שלי',ui.rows(keep.map(function(id,i){return ui.row({to:'book/'+id+'/'+at[id].c+(at[id].u>1?'/'+at[id].u:''),icon:ui.pi('redribbon',44),over:'להמשיך',t:OR.gloss?OR.gloss.expand(L[i],'label'):L[i]})}))):'')+
   '<div class="sec">'+ui.a('pardes','לכל הספרים','btn lite')+'</div></div>'}})})});
function S(sh,id){return sh&&sh.byId[id]}
})();
