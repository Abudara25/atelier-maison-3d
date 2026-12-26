// Signalement des plantages, sans donnée personnelle ni contenu de projet. Lecture dans la console Firebase, collection « erreurs ».
const VER='2026-12-26j';
const SV={n:0,seen:new Set,on:()=>LS.get('amd3-suivi',true),
 // retire adresses, textes entre guillemets et tout ce qui pourrait venir de l'utilisateur
 clean:s=>String(s||'').replace(/https?:\/\/[^\s)]+\//g,'').replace(/\?[^\s:)]*/g,'').replace(/(["'«`]).{12,}?(["'»`])/g,'"…"').replace(/\S+@\S+\.\S+/g,'…'),
 // 4096 numéros possibles: une même erreur n'est écrite qu'une fois, et la base ne peut pas être remplie
 id(s){let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return(h%4096).toString(16).padStart(3,'0')},
 send(m,w=''){try{
  m=SV.clean(m).slice(0,200);w=SV.clean(w).slice(0,300);const k=m+w.split(' ')[0];
  if(!SV.on()||SV.n>=5||SV.seen.has(k)||!navigator.onLine||location.hostname!=='atelier-maison-3d-lac.vercel.app'&&!window.SVTEST)return;
  SV.seen.add(k);SV.n++;
  const s=v=>({stringValue:v}),f={m:s(m),w:s(w),v:s(VER),ecran:s(innerWidth+'x'+innerHeight+(TOUCH?' tactile':'')),t:{integerValue:String(Date.now())}};
  fetch('https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/erreurs?documentId='+SV.id(k+VER)+'&key='+CFG.apiKey,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:f}),keepalive:true}).catch(()=>{});
 }catch{}}};
const trace=s=>String(s||'').split('\n').slice(1,4).join(' ');
addEventListener('error',e=>{if(e.message&&e.filename?.startsWith(location.origin))SV.send(e.message,e.filename.split('/').pop()+':'+e.lineno+':'+e.colno+' '+trace(e.error?.stack))});
addEventListener('unhandledrejection',e=>{const r=e.reason;if(r?.stack?.includes(location.origin))SV.send('promesse '+r.message,trace(r.stack))});
// prévient quand une nouvelle version est en ligne, sans jamais recharger tout seul
const NV={t:0,async see(){if(document.hidden||!navigator.onLine||Date.now()-NV.t<6e5||$('nv'))return;NV.t=Date.now();try{const m=(await(await fetch('suivi.js',{cache:'no-store'})).text()).match(/VER='([^']+)'/);if(m&&m[1]!==VER){const b=document.createElement('div');b.id='nv';b.setAttribute('role','status');const r=document.createElement('button'),x=document.createElement('button');r.textContent='Recharger';r.className='p';r.onclick=()=>location.reload();x.textContent='Plus tard';x.onclick=()=>b.remove();b.append('Une nouvelle version est en ligne. ',r,x);document.body.append(b)}}catch{}}};
document.addEventListener('visibilitychange',()=>NV.see());setInterval(()=>NV.see(),9e5);
