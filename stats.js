// קו האש: התראות על כניסות ומשחקים (ntfy.sh)
(()=>{const TOPIC='fireline-4abe34b550';
const ua=navigator.userAgent,dev=/iPhone|iPad/.test(ua)?'iPhone':/Android/.test(ua)?'Android':'מחשב';
const MODES={tdm:'קבוצה מול קבוצה',duel:'דו־קרב',ctf:'לכידת דגל',br:'האחרון באי',zom:'זומבים'},MAPS=['האי הירוק','אי המדבר','אי השלג','העיר הגדולה'];
const from=()=>{const r=document.referrer;if(!r)return'';if(/whatsapp/i.test(r))return' · מוואטסאפ';try{const h=new URL(r).host;return h==location.host?'':' · מ־'+h}catch{return''}};
const send=(title,msg,pr)=>{try{fetch('https://ntfy.sh/'+TOPIC+'?'+new URLSearchParams({title,priority:pr,tags:pr>2?'video_game':'eyes'}),{method:'POST',body:msg,keepalive:true}).catch(()=>{})}catch{}};
window.FLstat=(type,d={})=>{if(type=='visit'){if(!location.pathname.endsWith('play.html')&&!sessionStorage.getItem('flv')){sessionStorage.setItem('flv',1);send('מישהו נכנס לדף',dev+from(),1)}return}
 const n=String(d.n||'').trim().slice(0,20)||'שחקן בלי שם';send(n+' התחיל משחק',[MODES[d.m]||d.m,MAPS[d.mp]||'',dev,d.on?'עם חברים':'לבד'].filter(Boolean).join(' · '),3)};
FLstat('visit')})();
