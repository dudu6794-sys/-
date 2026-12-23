/* חיפוש אחד לכל הסידור. */
(function(){
'use strict';
var ui=OR.ui,E=OR.esc,q0='';
var FIXED=[['pray/shacharit','שחרית','תפילת הבוקר בוקר עמידה שמונה עשרה'],['pray/mincha','מנחה','תפילת צהריים'],['pray/arvit','ערבית','מעריב תפילת ערב'],['pray/morning','ברכות השחר','מודה אני בוקר נטילת ידיים ברכות התורה'],['pray/prep','טלית ותפילין','תפילין הנחת ציצית'],['pray/birkat','ברכת המזון','בנטשן ברכהמזון אחרי לחם'],['pray/mein','מעין שלוש','על המחיה על הגפן על העץ אחרי עוגה'],['pray/nefashot','בורא נפשות','אחרי שתייה'],['pray/asher','אשר יצר','שירותים'],['pray/bed','קריאת שמע שעל המיטה','על המיטה לפני השינה המפיל לילה טוב'],['pray/way','תפילת הדרך','תפלת נסיעה טיסה'],['pray/shema','קריאת שמע','שמע ישראל'],['pray/hallel','הלל','ראש חודש חנוכה'],['pray/musaf','מוסף','שבת ראש חודש'],['pray/kiddush','קידוש','ליל שבת יין'],['pray/havdala','הבדלה','מוצאי שבת'],['pray/candles','הדלקת נרות','נרות שבת'],['pray/challah','הפרשת חלה','חלה'],['pray/omer','ספירת העומר','ספירה'],['pray/lulav','נטילת לולב','ארבעת המינים סוכות'],
 ['psalms','תהילים','תהלים פרק נבל'],['psalms/today','תהילים של היום','תהילים יומי'],
 ['pardes/mishna','משנה','משניות שישה סדרים ברטנורא'],['shira','פרק שירה','שירת הבריאה'],['book/letter','איגרת הרמב״ן','אגרת הרמבן מכתב מוסר'],['mitzvot','תרי״ג מצוות','613 מצוות עשה לא תעשה'],
 ['maaser','מחשבון מעשר','מעשר כספים מעשרות צדקה חומש חישוב'],['moment','רגע של אמונה','אמונה הפסקה להירגע נחת חיזוק'],['hard','כשקשה לי','קשה עצוב שבור חיזוק ייאוש עידוד'],
 ['pray/gomel','ברכת הגומל','הגומל הודאה'],['pray/kelim','טבילת כלים','מקווה כלים'],['pray/maaser','תרומות ומעשרות','הפרשת תרומות ומעשרות פירות'],['pray/mezuza','קביעת מזוזה','מזוזה'],['pray/sheva','שבע ברכות','חתונה חתן כלה'],['pray/brit','ברית מילה','סדר המילה ברכות המילה'],['pray/pidyon','פדיון הבן','בכור'],['pray/eliyahu','פתיחת אליהו','פתח אליהו'],['pray/zechirot','שש זכירות','זכירות'],['pray/ikkarim','שלושה עשר עיקרים','אני מאמין יג עיקרי האמונה'],['pray/manna','פרשת המן','פרנסה'],['pray/chatzot','תיקון חצות','חצות לילה'],['pray/levana','ברכת הלבנה','קידוש לבנה ירח'],['calendar','לוח השנה','לוח עברי תאריך חגים'],['learn','הלימוד של היום','דף יומי הדף היומי הלכה יומית משנה יומית המשנה היומית שניים מקרא לימוד יומי מסלולים'],['pardes','הפרדס, כל הספרים','ספרייה גמרא תנך'],['people','דור דור','תולדות ביוגרפיה רבנים צדיקים חכמים'],['stories/emuna','סיפורי אמונה וביטחון','סיפורים סיפורי אמונה ביטחון בטחון חיזוק השגחה'],['stories','סיפורי צדיקים','סיפורים סיפור צדיקים מעשיות מעשה'],['bless','מה מברכים?','ברכה מאכל'],['moments','ברכות של רגע','קשת ברק רעם שהחיינו ים'],['petitions','תפילות אישיות','תפילה תפילות זיווג פרנסה רפואה ילדים פרי בטן'],['guides','איך עושים?','מדריך הדרכה'],['shiurim','מסלולי לימוד','שיעורים שיעור קורס לימוד צעד'],['tree','העץ שלי','אילן יוחסין משפחה סבא סבתא יארצייט יום השנה פטירה שורשים'],['book/haggadah','ההגדה של פסח','הגדה ליל הסדר'],['book/m39','פרקי אבות','אבות'],
 ['settings','הנוסח והבית שלי','החלפת נוסח שינוי נוסח עדה מנהג הגדרות'],['settings/city','העיר שלי','מיקום עיר זמנים'],['houses','כל הבתים והעדות','קהילות מנהגים'],['settings','גודל אותיות ותצוגה','גופן ניקוד מצב לילה כהה הגדלה'],['times','זמני היום','זמנים שקיעה זריחה צאת הכוכבים סוף זמן קריאת שמע חצות פלג המנחה עלות השחר כניסת שבת יציאת שבת']];
/* ---------- סולחים על ניסוח ----------
   same: אותה מילה, גם עם אות שימוש בתחילתה, גם באמצע ההקלדה, וגם עם טעות של אות אחת */
var STOP=/^(את|של|על|עמ|אני|רוצה|איכ|מה|זה|יש|לי|לנו|כל|אפשר|לעשות|למצוא|איפה|עוד|נא|קישור|לינק)$/;
function off1(a,b){var d=a.length-b.length,i=0;if(d>1||d<-1)return false;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+(d>=0?1:0))===b.slice(i+(d<=0?1:0))||d===0&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)}
function same(q,w){var x=q.replace(/^[הבלמשוכ]/,''),y=w.replace(/^ה/,'');return q===w||x.length>3&&(x===y||x===w)||q===y||q.length>3&&w.indexOf(q)===0||q.length>4&&w.length>4&&!/רמב/.test(q)&&(off1(q,w)||x.length>4&&y.length>4&&off1(x,y))}
function toks(k){var w=k.split(' ').filter(function(x){return x.length>1}),c=w.filter(function(x){return !STOP.test(x)});return c.length?c:w}
function near(k,t,a){t=OR.norm(t);if(k.length>4&&k.replace(/ /g,'')===t.replace(/ /g,''))return 90;var w=toks(k),b=(t+' '+OR.norm(a||'')).split(' ');return k.length>3&&w.every(function(q){return b.some(function(x){return same(q,x)})})?w.length>1&&w.every(function(q){return t.split(' ').some(function(x){return same(q,x)})})?56:45:0}
/* ---------- לחלק ולשתף ----------
   ברית יצחק, משניות, התיקון הכללי, תהילים יחד ועוד: השורה הראשונה פותחת ישר את המסך שממנו מחלקים ושולחים */
var SHARE={psalms:['together','קוראים תהילים יחד','מחלקים את הספר בין כולם ושולחים','harp'],brit:['together/brit','ברית יצחק','מחלקים את הלימוד בין כולם ושולחים','chair'],mishna:['together/mishna','משניות יחד','לעילוי נשמה או ללימוד. מחלקים ושולחים','books'],tikun:['together/tikun','התיקון הכללי יחד','מחלקים את עשרת המזמורים ושולחים','lyre'],letter:['together/letter','איגרת הרמב״ן יחד','מחלקים את האיגרת ושולחים','letter'],house:['together/house','חנוכת הבית יחד','מחלקים את הלימוד ושולחים','gate']};
function shares(k){
 var w=toks(k),j=k.replace(/ /g,''),o=[],has=function(){var l=[].slice.call(arguments);return w.some(function(q){return l.some(function(x){return same(q,x)})})};
 var g=has('יחד','ביחד','לחלק','חלוקה','חלוקת','מחלקימ','לשתפ','שיתופ','משותפ','משותפת','משתפימ','קבוצה','קבוצתי','קבוצתית','חברימ','וואטסאפ')||w.length>1&&has('כולמ'),soul=has('עילוי')||has('נשמה','אזכרה','יארצייט')&&w.length<3||has('נשמת')&&g;
 if(w[0]==='ברית'&&w.length===1||has('ברית')&&(g||has('יצחק','ליל','לימוד'))||j.indexOf('בריתיצ')===0)o.push('brit');
 if(has('משניות')||has('משנה','משנת')&&(g||soul))o.push('mishna');
 if(has('תיקונ')&&(has('כללי')||w.length===1)||j.indexOf('תיקונכללי')>=0||j.indexOf('תיקונהכללי')>=0)o.push('tikun');
 if(has('איגרת','אגרת')&&(g||w.length===1||has('רמבנ')))o.push('letter');
 if(has('חנוכת')&&(has('בית')||w.length===1))o.push('house');
 var th=has('תהילימ','תהלימ','תילימ');
 if(th&&(g||soul||has('ספר')&&has('שלמ')))o.push('psalms');
 if(!o.length&&g&&w.every(function(q){return ['יחד','ביחד','לחלק','חלוקה','חלוקת','לשתפ','שיתופ','משותפ','משותפת','קבוצה','קריאה','קוראימ','לקרוא','לימוד','לומדימ'].some(function(x){return same(q,x)})}))o=['psalms','brit','mishna','tikun'];
 else if(soul&&!th&&o.indexOf('mishna')<0)o=['mishna','psalms'].concat(o);
 return o
}
function shareRow(x){x=SHARE[x];return ui.row({to:x[0],icon:ui.pi(x[3],44),t:x[1],s:x[2]})}
/* תהילים לפי הצורך: ״תהילים לרפואה״ פותח את הרשימה עצמה */
var NEED=[['refua','לרפואה','חולה רפואה'],['parnasa','לפרנסה','פרנסה'],['zivug','לזיווג','שידוך זיווג'],['hatzala','להצלה בעת צרה','צרה הצלה'],['hodaya','להודיה','תודה הודאה'],['leida','ללידה ולפרי בטן','יולדת לידה היריון'],['yeladim','על הילדים','ילדים חינוך'],['shalom','לשלום','שלום בית'],['teshuva','לתשובה','תשובה'],['tikun','התיקון הכללי','תיקון כללי עשרת המזמורים'],['neshama','לעילוי נשמת','עילוי נשמה פטירה אזכרה אותיות השם'],['derech','לדרך','נסיעה דרך'],['layla','לפני השינה','שינה לילה'],['pachad','כשפוחדים','פחד חרדה'],['yerushalayim','על ירושלים','ירושלים']];
NEED.forEach(function(x){FIXED.push(['psalms/for/'+x[0],x[0]==='tikun'?x[1]:'תהילים '+x[1],'תהילים תהלים '+x[2]])});
function score(k,t,a){t=OR.norm(t);a=OR.norm(a||'');if(t===k)return 100;if(t.indexOf(k)===0)return 80;if((' '+t).indexOf(' '+k)>=0)return 64;if((' '+a).indexOf(' '+k)>=0)return 58;if(t.indexOf(k)>=0)return 40;var w=k.split(' ').filter(function(x){return x.length>1}),h=0;w.forEach(function(x){if((' '+t+' '+a).indexOf(' '+x)>=0||x.length>3&&(t+' '+a).indexOf(x.replace(/^[הבלמשוכ]/,''))>=0)h++});return w.length>1&&h===w.length?50:w.length>2&&h>=w.length-1?34:0}
function results(v){
 var k=OR.norm(v),out=[],S=OR.sets;if(k.length<2)return '';
 var bare=k.replace(/^(מי היה|מי זה|מי היתה|מה מברכימ על|מה הברכה על|ברכה על|מתי|איפה|סיפור על|סיפורימ על|איכ|איך|מה זה|למה|תולדות|הרב|פרק) /,''),food=/מברכ|ברכה על/.test(k);
 function sec(t,rows,max){if(rows.length)out.push([t,rows.slice(0,max||5)])}
 var fx=FIXED.map(function(f){return [Math.max(score(k,f[1],f[2]),near(k,f[1],f[2])),f]}).filter(function(x){return x[0]>30}).sort(function(a,b){return b[0]-a[0]}),seen={};
 /* כשיש התאמה טובה, לא מוסיפים ניחושים חלשים */
 if(fx.length&&fx[0][0]>=80)fx=fx.filter(function(x){return x[0]>=58});
 sec('בסידור',fx.filter(function(x){return seen[x[1][0]]?false:(seen[x[1][0]]=1)}).map(function(x){return x[1][0]==='times'?ui.row({act:'times',icon:OR.i('sunmode',22),t:x[1][1]}):ui.row({to:x[1][0],icon:OR.i(/^pray/.test(x[1][0])?'siddur':/^(psalms|shira)/.test(x[1][0])?'psalms':/^(moment|hard|stories|stories\/emuna)$/.test(x[1][0])?'heart':/calendar/.test(x[1][0])?'calendar':/people|houses/.test(x[1][0])?'toldot':/pardes|learn/.test(x[1][0])?'torah':/settings/.test(x[1][0])?'settings':'book',22),t:x[1][1]})}),4);
 if(S.foods){var f=S.foods.find(bare,5);if(f.length&&(food||OR.norm(f[0].n).indexOf(bare)===0||(f[0].aka||[]).some(function(x){return OR.norm(x)===bare})))sec('מה מברכים',f.map(OR.foodRow),food?6:3)}
 sec('דור דור',OR.findPeople(bare,6).map(function(p){return ui.person(p)}),5);
 if(OR.findBooks)sec('ספרים',OR.findBooks(v,8).map(function(b){return ui.row({to:b.path,icon:OR.i('book',22),t:b.t,s:b.s||''})}),6);
 var C=S.communities,cq=bare.replace(/^(יהודי|יוצאי|יהדות|עדת|קהילת|עולי|בני|חסידי|חסידות|חצר)\s+/,'')||bare;if(C)sec('בתים וקהילות',C.list.filter(function(c){return score(cq,c.n,(c.aka||[]).join(' '))>55}).map(function(c){return ui.row({to:'community/'+c.id,icon:OR.art.houseSeal(c.id,42),t:OR.houseName(c)})}),3);
 if(S.stories)sec('סיפורים',S.stories.list.map(function(s){return [score(bare,s.t,(s.tags||[]).join(' ')+' '+(s.who1||'')),s]}).filter(function(x){return x[0]>38}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return OR.tale(x[1],{cls:'sm'})}),4);
 if(S.guides)sec('איך עושים',S.guides.list.map(function(g){return [score(bare,g.t,g.group),g]}).filter(function(x){return x[0]>38}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return ui.row({to:'guide/'+x[1].id,icon:OR.i('info',22),t:x[1].t})}),4);
 if(S.shiurim)sec('מסלולי לימוד',S.shiurim.items.map(function(x){return [score(bare,x.t,(x.topic||'')+' '+(S.shiurim.group[x.id]||{t:''}).t),x]}).filter(function(x){return x[0]>38}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return ui.row({to:'shiur/'+x[1].id,icon:OR.i('list',22),t:x[1].t,s:x[1].topic||''})}),4);
 if(S.qa)sec('שאלות ותשובות',S.qa.about(v,6).map(function(q){return ui.row({to:'q/'+q.id,t:q.q,s:q.topic})}),5);
 /* ״תהילים כג״, ״פרק קכא״, ״קכא״ או מספר: הפרק עצמו, במסך תהילים */
 var pm=/^(?:ספר )?(?:(תהילים|תהלים|מזמור|פרק|פרק תהילים|תהילים פרק|תהלים פרק|פרק תהלים) )?([א-ת״׳"']{1,5}|\d{1,3})$/.exec(v.trim()),pn=0;if(pm){var pr=pm[2].replace(/[״׳"']/g,'');if(/^\d+$/.test(pr))pn=+pr;else for(var pi=1;pi<=150;pi++)if(OR.gem(pi,true)===pr){pn=pi;break}
  if(pn>=1&&pn<=150&&(pm[1]||pr.length>1&&/[״׳"'\d]/.test(pm[2])||pr.length>2))out[pm[1]||/[״׳"'\d]/.test(pm[2])?'unshift':'push'](['תהילים',[ui.row({to:'psalms/ch/'+pn,icon:OR.i('psalms',22),t:'תהילים '+OR.gem(pn),s:'הפרק, מה הוא אומר ומתי אומרים אותו'})]])}
 var hol=HOL.filter(function(h){return OR.norm(h[0]).split('/').some(function(x){return k.indexOf(x)>=0||x.indexOf(bare)===0&&bare.length>2})})[0];if(hol)out.unshift(['בלוח',[holiday(hol)]]);
 var sh=shares(k);if(sh.length)out.splice(sh[0]==='letter'?1:0,0,['לחלק ולשלוח',sh.map(shareRow)]);
 /* כמה מילים ואין תוצאה: מחפשים לפי המילים, אחת אחת */
 if(!out.length&&k.indexOf(' ')>0){var ws=k.split(' ').filter(function(x){return x.length>2}),guess=FIXED.map(function(f){return [Math.max.apply(null,[0].concat(ws.map(function(x){return score(x,f[1],f[2])}))),f]}).filter(function(x){return x[0]>=58}).sort(function(a,b){return b[0]-a[0]}),sn={};guess=guess.filter(function(x){return sn[x[1][0]]?false:(sn[x[1][0]]=1)}).slice(0,5);if(guess.length)out.push(['אולי התכוונתם',guess.map(function(x){return x[1][0]==='times'?ui.row({act:'times',icon:OR.i('sunmode',22),t:x[1][1]}):ui.row({to:x[1][0],icon:OR.i(/^pray/.test(x[1][0])?'siddur':'book',22),t:x[1][1]})})])}
 return (out.length?out.map(function(x){return ui.sec(x[0],'<div class="rows">'+x[1].join('')+'</div>')}).join(''):ui.empty('לא מצאנו',OR.findInBooks?'אפשר לנסות מילה אחת, או לחפש בתוך הספרים.':'אפשר לנסות מילה אחת, או שם אחר לאותו דבר.'))+(OR.findInBooks?'<div class="sec">'+ui.b('inbooks','לחפש ״'+E(v.slice(0,30))+'״ בתוך הספרים','btn lite')+'</div><div id="ib"></div>':'')
}
var HOL=[['ראש השנה',7,1],['יום כיפור/יום הכיפורים',7,10],['סוכות',7,15],['שמחת תורה',7,22],['חנוכה',9,25],['עשרה בטבת',10,10],['טו בשבט',11,15],['פורים',12,14],['פסח/ליל הסדר',1,15],['לג בעומר/ל״ג בעומר',2,18],['שבועות',3,6],['יז בתמוז/שבעה עשר בתמוז',4,17],['תשעה באב/ט באב',5,9],['ראש חודש',0,1]];
function holiday(h){var n=OR.clock().focusIso,i,d;for(i=0;i<400;i++){d=OR.engine.day(OR.engine.add(n,i));if(h[1]===0?d.rosh:d.day===h[2]&&d.monthNum===(h[1]===12&&d.leap?13:h[1]))break}return ui.row({to:'day/'+d.iso,icon:OR.i('calendar',22),t:h[0].split('/')[0],s:(i?'בעוד '+(i===1?'יום':i+' ימים')+' · ':'היום · ')+d.weekdayName+' '+OR.greg(d.iso)})}
OR.screen('search',function(a,o){return Promise.all(['communities','people','names','foods','stories','guides','qa','shelf','shiurim'].map(function(x){return OR.need(x).catch(function(){})})).then(function(){
 if(!o.back)q0='';
 return {t:'חיפוש',trail:false,html:'<header class="bar">'+ui.b('back',OR.i('back',22),'ib','חזרה')+'<div style="flex:1"><input type="search" id="q" placeholder="תפילה, מאכל, צדיק, ספר, חג או שאלה" aria-label="חיפוש בכל הסידור" autocomplete="off" enterkeyhint="search" value="'+E(q0)+'"></div></header><div id="r">'+(q0?results(q0):start())+'</div>',
 after:function(){var q=OR.$('#q'),t;q.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){if(!q.isConnected)return;q0=q.value;OR.$('#r').innerHTML=q0.trim().length>1?results(q0):start()},110)});if(!q0)q.focus();
  OR.act.try=function(v){q.value=q0=v;OR.$('#r').innerHTML=results(v)};OR.act.inbooks=function(){var b=OR.$('#ib');b.innerHTML=ui.wait('מחפשים בספרים');OR.findInBooks(q0,{on:function(h){b.innerHTML=h}}).then(function(l){b.innerHTML=l.length?ui.sec('בתוך הספרים',ui.rows(l.map(function(x){return ui.row({to:x.path,t:x.t,html:null,s:x.s})}))):ui.empty('לא נמצא בספרים','')}).catch(function(e){b.innerHTML=ui.empty('החיפוש לא הושלם',e.message)})}}}})});
function start(){return '<div class="sec"><p class="sub">אפשר לכתוב כמו שמדברים:</p><div class="chips" style="margin-top:8px">'+['מה מברכים על במבה','הרמב״ם','מתי פורים','זמני היום','שינוי נוסח','תפילת הדרך','הבבא סאלי','ברית יצחק'].map(function(x){return ui.b('try:'+x,E(x),'chip')}).join('')+'</div></div>'}
})();
