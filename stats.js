// קו האש: סטטיסטיקה. אחרי שיש קוד GoatCounter וכתובת של Google Sheets, ממלאים אותם כאן.
(()=>{const GC='',SHEET='';
const ua=navigator.userAgent,dev=/iPhone|iPad/.test(ua)?'iPhone':/Android/.test(ua)?'Android':'מחשב';
const gc=(p,t,ev)=>{if(!GC)return;const i=new Image();i.src=`https://${GC}.goatcounter.com/count?p=${encodeURIComponent(p)}&t=${encodeURIComponent(t)}${ev?'&e=true':''}&r=${encodeURIComponent(document.referrer)}&s=${screen.width},${screen.height}&rnd=${Math.random()}`};
window.FLstat=(type,d={})=>{try{if(type=='visit'){gc(location.pathname.endsWith('play.html')?'/play':'/','כניסה',0);return}
 gc('משחק-'+(d.m||''),'התחיל משחק',1);
 if(SHEET)fetch(SHEET+'?'+new URLSearchParams({n:String(d.n||'').slice(0,20),m:d.m||'',mp:d.mp??'',dev,on:d.on?1:0}),{mode:'no-cors'}).catch(()=>{})}catch{}};
FLstat('visit')})();
