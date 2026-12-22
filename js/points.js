/* נקודות ליום הזה: מה מיוחד בו, מה משתנה בתפילה, ומה מתקרב. הכול מהלוח, שום דבר קבוע מראש */
(function(){
'use strict';
var ui=OR.ui,E=OR.esc,MON=[0,9,17,22,28,34,38,43,48,54,59,65,68,71,76,78,82,87,89,96,103,105,107,112,118,119,119,134,139,144,150];
OR.points=function(n,d,me){
 var en=OR.engine,f=me.g==='f',o=[],z=en.times(d.iso,me),c=function(k){return z[k]!=null?en.clock(z[k],k):''},night=n.after||n.min<n.z.alot,add=function(i,t,s,to){o.push({i:i,t:t,s:s,to:to})},H=OR.sets.hilulot,P=OR.sets.people,fam=OR.family(me.father),x,i;
 if(d.fast&&!d.yomtov)add('sundial',d.fast,d.tisha?'הצום מתחיל בשקיעה של הערב ויוצא ב־'+(c('exit')||c('tzet'))+'.':'מתחיל בעלות השחר, '+c('alot')+', ויוצא ב־'+(c('exit')||c('tzet'))+'.','day/'+d.iso);
 if(d.rosh&&!d.shabbat)add('moon','ראש חודש '+d.roshMonth,'יעלה ויבוא בעמידה ובברכת המזון, חצי הלל, מוסף וברכי נפשי.'.replace('חצי הלל',d.hallel==='full'?'הלל שלם':'חצי הלל'),'day/'+d.iso);
 if(d.chanukah)add('candle2','חנוכה, נר '+OR.gem(d.chanukah),'על הניסים בעמידה ובברכת המזון, והלל שלם בשחרית.','day/'+d.iso);
 if(d.purim)add('parchment','פורים','מגילה בלילה וביום, מתנות לאביונים, משלוח מנות וסעודה. על הניסים בעמידה ובברכת המזון.','day/'+d.iso);
 if(d.omer)add('sheaf','ספירת העומר',night?OR.bare(d.omerText):'מי ששכח לספור בלילה סופר ביום בלי ברכה.','pray/omer');
 if(d.tenDays&&!d.fast)add('crownharp','עשרת ימי תשובה','זכרנו לחיים, המלך הקדוש והמלך המשפט.','day/'+d.iso);
 if(d.erev&&z.candles!=null)add('candles',d.weekday===5?'ערב שבת':'ערב חג','הדלקת נרות ב־'+c('candles')+'.'+(d.weekday===5&&d.parasha?' פרשת '+d.parasha+'.':''),f?'pray/candles':'day/'+d.iso);
 if(H&&!OR.store.get('hil.off',false)&&(x=H.on(d).filter(function(r){return (r.c||[]).some(function(k){return fam[k]})})[0])){var p=P&&P.byId[x.p];add('lampscroll','הילולת '+(p?p.s||p.n:x.n),p&&p.lead||'','person/'+x.p)}
 if(!d.shabbat&&!d.yomtov&&!d.chol&&!f&&(d.weekday===1||d.weekday===4))add('torah',(d.weekday===1?'יום שני':'יום חמישי')+': קריאת התורה',(d.parasha&&!d.rosh&&!d.chanukah&&!d.fast&&!d.purim?'קוראים את תחילת פרשת '+d.parasha+'.':'קוראים את הקריאה של היום.'),'day/'+d.iso);
 try{if(d.erev&&OR.store.get('rest.keep',false))add('candle2','מסך שבת פועל','להשאיר את הסידור פתוח לפני כניסת השבת, ולחבר לחשמל.','settings')}catch(e){}
 try{var A=en.adds(d.iso,me)||[],W={shacharit:' בשחרית',mincha:' במנחה',arvit:' בערבית'},uq=function(l){var k={};return l.filter(function(y){return k[y]?0:(k[y]=1)})},
  sp=uq(A.filter(function(y){return !/^(season|year|candles|megilla)$/.test(y.k)&&!/-meal$/.test(y.k)}).map(function(y){return y.t+(W[y.where]||'')})),
  base=uq(A.filter(function(y){return /^(season|year)$/.test(y.k)}).map(function(y){return y.t})),
  meal=uq(A.filter(function(y){return y.where==='meal'}).map(function(y){return y.t})),
  eve=uq((A.evening||[]).filter(function(y){return y.k!=='shabbat'&&y.k!=='candles'}).map(function(y){return y.t}));
  if(sp.length||base.length)o.unshift({i:'siddur',t:'בתפילה היום: '+(sp.length?sp.slice(0,4).join(', ')+(sp.length>4?' ועוד':''):'כרגיל'),s:[base.length?base.join(', ')+'.':'',meal.length?'בברכת המזון: '+meal.join(', ')+'.':'',eve.length?'הערב: '+eve.join(', ')+'.':''].filter(Boolean).join(' '),to:'pray/'+n.svc})}catch(e){}
 /* ימי שנה מהעץ שלי: היום ושלושה ימים לפני */
 if(OR.treeDays)OR.treeDays(d).reverse().forEach(function(y){o.splice(1,0,y)});
 if(!f&&d.parasha&&d.weekday<6)add('scroll','שניים מקרא ואחד תרגום','פרשת '+d.parasha+(d.weekday<5?'. נשארו '+(6-d.weekday)+' ימים עד שבת.':'. משלימים היום.'),'day/parsha-'+(OR.PARSHA.indexOf(d.parasha.split('־')[0])+1));
 var a=MON[d.day-1]+1,b=MON[d.day];if(d.day===29&&d.monthLength===29)b=150;add('harp','תהילים ליום '+OR.gem(d.day),d.day===25?'פרק קי״ט, החצי הראשון':d.day===26?'פרק קי״ט, החצי השני':'פרקים '+OR.gem(a)+' עד '+OR.gem(b),'psalms/today');
 var up=0;for(i=1;i<=30&&up<2;i++){var q=en.day(en.add(d.iso,i),{walled:me.walled}),v=q.events.filter(function(y){return !/^(ערב|שבת מברכים|חול המועד)/.test(y)})[0];if(v){add('almond',v,i===1?'מחר':i===2?'בעוד יומיים':'בעוד '+i+' ימים, '+q.weekdayName,'day/'+q.iso);up++}}
 return o
};
OR.pointsBox=function(n,d){
 var a=OR.points(n,d,OR.me()),all=OR.store.get('ptsopen',false),s=all?a:a.slice(0,5);
 return ui.sec('מה יש היום',ui.rows(s.map(function(x){return ui.row({to:x.to,icon:ui.pi(x.i,44),t:x.t,s:x.s})})),{end:a.length>5?ui.b('ptsopen',all?'פחות':'עוד '+(a.length-5),'more'):''})
};
OR.act.ptsopen=function(){OR.store.set('ptsopen',!OR.store.get('ptsopen',false));OR.tick()};
})();
