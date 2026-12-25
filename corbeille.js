// Corbeille: un projet supprimé reste récupérable 30 jours, sur l'appareil et sur le compte.
const TJ=30,TMS=TJ*864e5;
// td = suppression faite ici, pas encore connue du compte
const trashed=(e,d)=>e?.td?e.del:e?.dirty&&!e.del?0:d?d.del||0:e?.del||0;
const mineIx=()=>Object.entries(index()).filter(([,e])=>!(e.u&&ST.uid&&e.u!==ST.uid));
function trashList(){
 const m=new Map,ix=Object.fromEntries(mineIx());
 for(const id of new Set([...Object.keys(ix),...ST.cloud.keys()])){
  const e=ix[id],d=ST.cloud.get(id),del=trashed(e,d);
  if(del)m.set(id,{id,del,name:(e?.td||!d?e:d).name});
 }
 return[...m.values()].sort((a,b)=>b.del-a.del);
}
// la version la plus récente entre l'appareil et le compte
function latest(id){
 const e=index()[id],d=ST.cloud.get(id),l=LS.get('amd3-p-'+id);
 if(okP(l)&&(!d||e?.dirty||!(d.t>e?.t)))return{p:l,t:e?.t||Date.now(),area:e?.area||0,th:e?.th||'',loc:1};
 try{const p=JSON.parse(d.p);if(okP(p))return{p,t:d.t,area:d.area,th:d.th}}catch{}
 return null;
}
async function removeProject(id){
 if(ST.c?.id===id){ST.flush();ST.c=null;clearTimeout(ST.t1);clearTimeout(ST.t2)}
 const L=latest(id),d=ST.cloud.get(id),e=index()[id];ST.jobs.delete(id);
 const name=(e||d)?.name||'Projet';
 if(!L){toast('Ce projet est illisible, il ne peut pas aller dans la corbeille.');return}
 if(!L.loc)LS.set('amd3-p-'+id,L.p);
 if(!okP(LS.get('amd3-p-'+id))||!putIx(id,{name,t:L.t,area:L.area,th:L.th,base:e?.base??d?.t??0,dirty:!!e?.dirty,del:Date.now(),td:1,u:ST.uid||e?.u})){
  toast('Pas assez de place pour la corbeille. Le projet n’a pas été supprimé.');renderHome();return}
 renderHome();toast('« '+name+' » est dans la corbeille. Tu as '+TJ+' jours pour le récupérer.');
 await syncTrash();
}
// envoie au compte les suppressions faites ici
async function syncTrash(){
 if(!ST.db||!ST.ready)return;
 for(const[id,e]of mineIx()){
  if(!e.td)continue;
  const L=latest(id),p=L&&JSON.stringify(L.p);
  if(!L||p.length>235000)continue;
  const doc={name:e.name,t:L.t,area:L.area||0,th:L.th||'',p,by:SID,del:e.del};
  try{
   await ST.col('projets').doc(id).set(doc);
   const n=index()[id];
   if(n?.td&&n.del===e.del){ST.cloud.set(id,doc);putIx(id,null);for(const k of['p','v'])LS.del('amd3-'+k+'-'+id)}
  }catch{}
 }
 renderHome();
}
function restoreProject(id){
 const L=latest(id),e=index()[id],d=ST.cloud.get(id);
 if(!L){toast('Ce projet est illisible, il ne peut pas être récupéré.');return}
 const t=Date.now(),name=L.p.name||(e||d).name;
 if(!LS.set('amd3-p-'+id,L.p)&&!L.loc){toast('Pas assez de place dans ce navigateur pour le récupérer.');return}
 putIx(id,{name,t,area:L.area,th:L.th,base:d?.t||0,dirty:true,del:undefined,td:undefined,u:ST.uid||undefined});
 if(ST.db&&ST.ready){ST.jobs.set(id,{c:{id,t,base:d?.t||0,dirty:true},t,name,area:L.area||0,th:L.th,P:L.p});ST.work()}
 renderHome();toast('« '+name+' » est de retour dans tes projets.');
}
// effacement définitif, avec les versions et les images
async function purgeProject(id){
 const d=ST.cloud.get(id);ST.jobs.delete(id);putIx(id,null);
 for(const k of['p','m','v'])LS.del('amd3-'+k+'-'+id);
 ST.cloud.delete(id);renderHome();
 if(ST.db&&d)try{
  await ST.col('projets').doc(id).delete();
  for(const s of(await ST.col('versions').where('pid','==',id).get()).docs)await ST.col('versions').doc(s.id).delete();
  for(const a of Object.values(JSON.parse(d.p).assets||{}))if(ST.assets&&![...ST.cloud.values()].some(o=>o.p.includes(a)))await ST.assets.delete(a);
 }catch{toast('Effacement à refaire : la connexion a coupé.')}
}
async function purgeOld(){for(const p of trashList())if(Date.now()-p.del>TMS)await purgeProject(p.id)}
let tOpen=false;
function renderTrash(){
 const L=trashList(),b=$('trash');b.hidden=!L.length;
 if(!L.length){tOpen=false;return}
 const ask=(k,t,f)=>el('button',{className:'lk',textContent:t,onclick:()=>confirmBox(k==='*'?'Vider la corbeille ?':'Effacer ce projet ?',(k==='*'?'Les '+L.length+' projets seront effacés':'« '+(L.find(p=>p.id===k).name||'Sans nom')+' » sera effacé')+' pour toujours. Personne ne pourra le'+(k==='*'?'s':'')+' récupérer.','Oui, effacer',f)});
 const t=el('button',{className:'lk tr',textContent:'Corbeille ('+L.length+')',onclick:()=>{tOpen=!tOpen;renderTrash()}});
 t.setAttribute('aria-expanded',tOpen);b.replaceChildren(t);if(!tOpen)return;
 b.append(el('p',{textContent:'Les projets supprimés restent ici '+TJ+' jours.'}));
 for(const p of L){
  const j=Math.max(0,Math.ceil((TMS-(Date.now()-p.del))/864e5));
  b.append(el('div',{className:'tp'},el('span',{},el('strong',{textContent:p.name||'Sans nom'}),el('small',{textContent:'supprimé '+when(p.del)+', encore '+j+(j>1?' jours':' jour')})),el('button',{className:'lk',textContent:'Récupérer',onclick:()=>restoreProject(p.id)}),ask(p.id,'Effacer',()=>purgeProject(p.id))));
 }
 if(L.length>1)b.append(ask('*','Vider la corbeille',async()=>{for(const p of L)await purgeProject(p.id)}));
}
