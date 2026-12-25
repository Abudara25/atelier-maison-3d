// Réseaux: électricité, eau, évacuations. Points à poser, tracés, installation proposée, circuits et matériel.
// Repères du logement: NF C 15-100-10 pour l'électricité, NF DTU 60.1 et 60.11 pour la plomberie. Ce n'est pas un plan d'exécution.
const W_='Électricité',X_='Plomberie et chauffage',CUIV='#b0623a';
const plaq=(w,h,c,...r)=>[[0,0,0,w,h,.012,c,'r'],...r];
Object.assign(CAT,{
dcl:['Point lumineux au plafond',W_,.12,.12,.06,W,0,(w,d,h,c)=>[[0,.02,0,w,h-.02,d,c,'c'],[0,0,0,.05,.03,.05,'#ffe9b8','c']],2.44],
p20:['Prise spécialisée 20 A',W_,.08,.015,.08,'#e6dcf5',1,(w,d,h,c)=>plaq(w,h,c,[0,.018,.006,.045,.045,.008,'#7a4fb0','c']),.3],
s32:['Sortie de câble 32 A, plaque',W_,.1,.02,.1,'#f5d9d5',1,(w,d,h,c)=>plaq(w,h,c,[0,.03,.008,.04,.04,.012,'#b8322b','c']),.3],
pet:['Prise étanche',W_,.09,.06,.1,'#c9ced3',1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,.01,d/2,w-.02,h-.03,.01,'#8d9399','r']],.6],
vv:['Va-et-vient',W_,.08,.015,.08,W,1,(w,d,h,c)=>plaq(w,h,c,[-.014,.018,.007,.024,.045,.008,'#e3e3df'],[.014,.018,.007,.024,.045,.008,'#d2d2cd']),1.1],
vari:['Variateur',W_,.08,.015,.08,W,1,(w,d,h,c)=>plaq(w,h,c,[0,.018,.008,.045,.045,.012,'#d2d2cd','c']),1.1],
volc:['Commande de volet roulant',W_,.08,.015,.08,W,1,(w,d,h,c)=>plaq(w,h,c,[0,.042,.007,.04,.022,.008,DARK],[0,.016,.007,.04,.022,.008,DARK]),1.1],
detm:['Détecteur de mouvement',W_,.1,.08,.1,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,.02,d/2,w*.6,h*.4,.01,DARK]],2.2],
sonn:['Sonnette',W_,.08,.02,.12,W,1,(w,d,h,c)=>plaq(w,h,c,[0,.04,.008,.035,.035,.01,'#5ad1ff','c']),1.2],
deriv:['Boîte de dérivation',W_,.12,.03,.12,'#dfe3e6',1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r']],2.25],
linky:['Compteur électrique',W_,.13,.08,.2,'#d5e04d',1,(w,d,h,c)=>[[0,0,0,w,h,d,'#eceee6'],[0,h*.55,d/2,w*.7,h*.25,.006,'#22302a'],[0,.02,d/2,w*.7,.04,.006,c]],1.3],
coffc:['Coffret internet',W_,.35,.1,.45,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,.03,d/2,w-.05,h-.06,.008,'#e3e6e9']],1.4],
nour:['Nourrice d’eau',X_,.55,.12,.4,CUIV,1,(w,d,h,c)=>[[0,h*.72,0,w,.035,.035,'#2f7fb8'],[0,h*.3,.04,w*.8,.035,.035,'#c0392b'],...many(6,i=>[-w*.4+i*w*.16,h*.4,0,.018,h*.32,.018,'#2f7fb8','c']),...many(5,i=>[-w*.32+i*w*.16,0,.04,.018,h*.32,.018,'#c0392b','c'])],.4],
cptw:['Compteur d’eau',X_,.25,.12,.14,'#2f7fb8',1,(w,d,h,c)=>[[0,.04,0,w,.03,.03,MET],cyl(0,.02,0,.1,.09,c),cyl(0,.11,0,.09,.012,W)],.3],
vann:['Vanne d’arrêt',X_,.12,.08,.1,'#c0392b',1,(w,d,h,c)=>[[0,.02,0,w,.03,.03,MET],[0,.06,0,.08,.02,.02,c]],.5],
gsec:['Groupe de sécurité',X_,.14,.1,.2,MET,1,(w,d,h,c)=>[cyl(0,.05,0,.04,h-.05,c),[.05,.1,0,.05,.03,.03,'#c0392b'],cyl(0,0,.02,.06,.05,W)],.5],
chute:['Chute d’évacuation Ø 100',X_,.12,.12,2.5,'#8d9399',1,(w,d,h,c)=>[cyl(0,0,0,.1,h,c),...many(3,i=>cyl(0,.1+i*(h-.3)/2,0,.115,.06,'#767c82'))]],
atte:['Attente d’eau et évacuation',X_,.25,.08,.2,MET,1,(w,d,h,c)=>[[-.08,.1,0,.03,.03,d,'#2f7fb8'],[0,.1,0,.03,.03,d,'#c0392b'],[.08,.04,0,.04,.12,.04,'#8d9399','c']],.45],
siph:['Siphon de sol',X_,.15,.15,.012,MET,0,(w,d,h,c)=>[[0,0,0,w,h,d,c],...many(4,i=>[-w*.3+i*w*.2,h,0,.012,.002,d*.7,DARK])]],
robx:['Robinet extérieur',X_,.08,.14,.12,CUIV,1,(w,d,h,c)=>[[0,.06,0,.025,.025,d,c],[0,.09,-.02,.07,.015,.02,'#c0392b'],[0,0,d/2-.02,.025,.07,.025,c,'c']],.6],
adou:['Adoucisseur',X_,.3,.5,1.1,W,1,(w,d,h,c)=>[[0,0,0,w,h*.8,d,c,'r'],[0,h*.8,-d*.15,w*.7,h*.2,d*.5,DARK,'r']]],
colch:['Collecteur de plancher chauffant',X_,.7,.12,.6,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,.04,d/2,w-.06,h-.08,.008,'#e3e6e9']],.4],
vmcg:['Caisson de VMC',X_,.45,.45,.3,'#c9ced3',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],...[-1,1].map(s=>[s*w*.55,.1,0,.1,.12,.12,'#8d9399'])],2.7],
regar:['Regard',X_,.4,.4,.03,'#8d9399',0,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,h,0,w-.08,.004,d-.08,'#767c82']]],
});
for(const k of['plug','plug2','swi','tab','rj','fum','rad'])if(CAT[k])CAT[k][1]=k==='rad'?X_:W_;
for(const k of['ecs','chaud','pac','therm','vmc','clim'])if(CAT[k])CAT[k][1]=X_;
for(const k of['dcl','vmcg'])CEIL.add(k);for(const k of Object.keys(CAT))if([W_,X_].includes(CAT[k][1])&&CAT[k][6]&&CAT[k][8]>0)HANG.add(k);
Object.assign(SYN,{dcl:'lumiere plafonnier ampoule electricite',p20:'four lave linge electricite',s32:'plaque cuisson electricite',pet:'exterieur jardin electricite',vv:'interrupteur double lumiere',vari:'interrupteur lumiere',volc:'store interrupteur',deriv:'boitier',linky:'enedis',coffc:'box fibre',nour:'collecteur clarinette per arrivee',cptw:'veolia',vann:'robinet',gsec:'chauffe eau ballon',chute:'pvc eaux usees wc',atte:'lave linge vaisselle machine',siph:'douche evacuation',robx:'jardin arrosage',regar:'egout'});
// k: nom, couleur, domaine, pointillé, hauteur du tracé (au sol si petit)
const RK={lum:['Éclairage','#d99a00','el'],pri:['Prises','#c0392b','el'],spe:['Circuit spécialisé','#7a4fb0','el'],cmd:['Commande de lumière','#d99a00','el',1],com:['Réseau et TV','#1f8a4c','el'],
ef:['Eau froide','#1f77c9','eau'],ec:['Eau chaude','#d6402b','eau'],eu:['Évacuation','#6d7378','eau'],ev:['Évacuation WC','#4a3b2f','eau'],chf:['Chauffage','#d9691f','eau'],gaz:['Gaz','#b59a00','eau'],air:['Gaine de VMC','#3f8f8a','eau',1]};
const RZ={on:'el',keep:false,force:null,kind:'pri',pts:null,conf:false};
const rzVis=()=>RZ.force||(typeof step!=='undefined'&&(step==='net'||RZ.keep||tool==='net')?RZ.on:null);
const rzOk=n=>n&&RK[n.k]&&Array.isArray(n.pts)&&n.pts.length>1&&n.pts.every(p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1]));
const nets=f=>f.nets||[],nlen=n=>n.pts.reduce((s,p,i)=>i?s+hyp(p[0]-n.pts[i-1][0],p[1]-n.pts[i-1][1]):0,0);
const HOME=()=>!P.kind||['maison','appart','studio','bperso'].includes(P.kind);
// familles de points
const PRI={plug:1,plug2:2,pet:1},INT=new Set(['swi','vv','vari']),LUM=new Set(['dcl','pend','spot','lustre','vpla','appl']),WET=['shower','ital','bath','tub'];
// appareils: circuit dédié [nom, ampères, mm², point à poser]
const SPEC={hob:[['Plaque de cuisson',32,6,'s32'],['Four',20,2.5,'p20']],pianc:[['Piano de cuisson',32,6,'s32']],col:[['Four en colonne',20,2.5,'p20']],dish:[['Lave-vaisselle',20,2.5,'p20']],wash:[['Lave-linge',20,2.5,'p20']],dry:[['Sèche-linge',20,2.5,'p20']],ecs:[['Chauffe-eau',20,2.5]],vmcg:[['VMC',2,1.5]],pac:[['Pompe à chaleur, à voir avec la notice',20,2.5]],clim:[['Climatisation, à voir avec la notice',20,2.5]],chaud:[['Chaudière',16,1.5]],borev:[['Recharge de voiture, à voir avec la notice',20,2.5]],spa:[['Spa, à voir avec la notice',20,2.5]]};
// appareils: eau froide Ø PER, eau chaude Ø PER, évacuation Ø PVC
const WAT_={sink:[16,16,40],plonp:[16,16,50],basin:[12,12,32],bas2:[12,12,40],shower:[16,16,40],ital:[16,16,50],bath:[16,16,40],tub:[16,16,40],bidet:[12,12,32],wc:[12,0,100],wcs:[12,0,100],wash:[12,0,40],dish:[12,0,40],atte:[12,12,40],ecs:[16,0,32],chaud:[16,0,32],fontn:[12,0,32],cafep:[12,0,40],robx:[16,0,0],siph:[0,0,50]};
const rkind=r=>{const n=r.label?.name;return n&&n!=='Pièce'?guess(n):''};
const isCui=k=>k==='cui'||k==='cpr';
// nombre de prises à prévoir dans une pièce
function need(k,A){if(!HOME())return k==='wc'?0:isCui(k)?6:Math.max(1,Math.min(12,Math.ceil(A/(k==='sto'?60:10))));const m=k==='salon'||k==='stu'?(A>28?7:Math.max(5,Math.ceil(A/4))):k==='ch'||k==='enf'?3:k==='cui'?(A>4?6:3):k==='sdb'?1:k==='wc'?0:A>4?1:0;return m+(RZ.conf&&m?(['salon','stu','ch','enf','bur','cui'].includes(k)?2:1):0)}
const inRoom=(f,r)=>f.items.filter(i=>{const n=[-Math.sin(i.r),Math.cos(i.r)];return inPoly(i.x+n[0]*.06,i.y+n[1]*.06,r.pts)});
// distance d'un point à un meuble posé au sol
const toItem=(p,i)=>{const c=Math.cos(i.r),n=Math.sin(i.r),X=p.x-i.x,Y=p.y-i.y,a=Math.abs(X*c+Y*n)-i.w/2,b=Math.abs(-X*n+Y*c)-i.d/2;return hyp(Math.max(0,a),Math.max(0,b))};
// un mur plein entre les deux arrête la zone d'eau
const cross=(a,b,w)=>{const o=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x),c={x:w.x1,y:w.y1},d={x:w.x2,y:w.y2};return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
const wetFar=(f,p)=>f.items.every(i=>!WET.includes(i.type)||toItem(p,i)>.62||f.walls.some(w=>cross(p,i,w)));
// emplacements libres le long des murs d'une pièce
function spots(f,r,o){const L=[],{w,d,h:hh,z=0,solid}=o;const ops=f.ops.map(q=>{const a=f.walls.find(x=>x.id===q.wall),l=a&&wl(a);return l?{q,x:a.x1+(a.x2-a.x1)*q.pos/l,y:a.y1+(a.y2-a.y1)*q.pos/l}:null}).filter(Boolean);
 r.pts.forEach((p,i)=>{const e=r.pts[(i+1)%r.pts.length],l=hyp(e.x-p.x,e.y-p.y);if(l<w+.2)return;const ux=(e.x-p.x)/l,uy=(e.y-p.y)/l;let nx=-uy,ny=ux;if(!inPoly((p.x+e.x)/2+nx*.12,(p.y+e.y)/2+ny*.12,r.pts)){nx=-nx;ny=-ny}
  const m={x:(p.x+e.x)/2,y:(p.y+e.y)/2},t=(f.walls.map(q=>({q,k:proj(m,q).dist})).sort((a,b)=>a.k-b.k)[0]?.q.t||.1)/2;const n=Math.max(1,Math.floor((l-w-.36)/.12));
  for(let j=0;j<=n;j++){const s=.18+w/2+(l-w-.36)*j/n;if(s<w/2+.1||s>l-w/2-.1)continue;const bx=p.x+ux*s,by=p.y+uy*s;
   if(ops.some(({q,x,y})=>Math.abs((x-p.x)*-uy+(y-p.y)*ux)<.2&&Math.abs((x-bx)*ux+(y-by)*uy)<q.w/2+w/2+.09&&z<q.s+q.h+.02&&z+hh>q.s-.02))continue;
   const k=t+d/2+.01,c={x:r2_(bx+nx*k),y:r2_(by+ny*k),r:Math.atan2(-nx,ny),nx,ny};if(!inPoly(c.x+nx*.05,c.y+ny*.05,r.pts))continue;
   if(solid&&f.items.some(i=>i.h>.03&&(i.z||0)<z+hh&&(i.z||0)+i.h>z&&[[-w/2,0],[0,0],[w/2,0]].some(([a])=>toItem({x:c.x+ux*a+nx*d*.3,y:c.y+uy*a+ny*d*.3},i)<.02)))continue;
   L.push(c)}});return L}
const far=(L,T)=>{let b=null,v=-1;for(const c of L){const m=T.length?Math.min(...T.map(t=>hyp(t.x-c.x,t.y-c.y))):1;if(m>v){v=m;b=c}}return v>.12||!T.length?b:null};
const nearest=(L,p)=>L.reduce((a,c)=>!a||hyp(c.x-p.x,c.y-p.y)<hyp(a.x-p.x,a.y-p.y)?c:a,null);
const putAt=(f,type,c,o={})=>{const i=newItem(type,c.x,c.y,c.r||0,{...o,au:1});f.items.push(i);return i};
// portes d'une pièce, avec le côté de la poignée
function doors(f,r){const D=[];for(const q of f.ops){if(!(q.s<.1)||q.type==='garage'||q.type==='bay')continue;const w=f.walls.find(z=>z.id===q.wall),l=w&&wl(w);if(!l)continue;const ux=(w.x2-w.x1)/l,uy=(w.y2-w.y1)/l,x=w.x1+ux*q.pos,y=w.y1+uy*q.pos;for(const s of[-1,1]){const nx=-uy*s,ny=ux*s;if(inPoly(x+nx*(w.t/2+.1),y+ny*(w.t/2+.1),r.pts))D.push({q,w,l,ux,uy,x,y,nx,ny,g:q.fx?-1:1})}}return D.sort((a,b)=>(b.q.type==='front')-(a.q.type==='front'))}
// tracé à angle droit, coin du côté de l'intérieur
const elbow=(A,a,b,o=0)=>{const x1=a.x+o,y1=a.y+o,x2=b.x+o,y2=b.y+o;if(Math.abs(a.x-b.x)<.06||Math.abs(a.y-b.y)<.06)return[[a.x,a.y],[b.x,b.y]];const c=[[x2,y1],[x1,y2]],k=roomAt(A,...c[0])?0:roomAt(A,...c[1])?1:0;return[[a.x,a.y],c[k],[b.x,b.y]].map(p=>p.map(r2_))};
const chainOf=(from,L)=>{const o=[],R=[...L];let p=from;while(R.length){let b=0;R.forEach((q,i)=>{if(hyp(q.x-p.x,q.y-p.y)<hyp(R[b].x-p.x,R[b].y-p.y))b=i});p=R.splice(b,1)[0];o.push(p)}return o};
const findIt=t=>{for(let i=0;i<P.floors.length;i++){const it=P.floors[i].items.find(x=>x.type===t);if(it)return{f:P.floors[i],i,it}}return null};
function rzClear(dom){for(const f of P.floors){f.items=f.items.filter(i=>!(i.au&&rzDom(i.type)===dom));f.nets=nets(f).filter(n=>!(n.a&&RK[n.k][2]===dom))}}
const rzDom=t=>CAT[t][1]===W_||['dcl','fum'].includes(t)?'el':'eau';
// --- électricité ---
// range tous les points de la maison par circuit
function circuits(){const C=[],add=(n,k,A,s,pts)=>pts.length&&C.push({n,k,A,s,pts});const cut=(L,n)=>{const o=[];for(let i=0;i<L.length;i+=n)o.push(L.slice(i,i+n));return o};const lum=[],pri=[],cui=[],com=[],rad=[];
 P.floors.forEach((f,i)=>{const A=analyse(f),seen=new Set;for(const r of A.rooms){const k=rkind(r);for(const it of inRoom(f,r)){if(seen.has(it))continue;seen.add(it);const p={f,i,it,x:it.x,y:it.y};if(LUM.has(it.type))lum.push(p);else if(PRI[it.type])(isCui(k)?cui:pri).push(p);else if(it.type==='rj')com.push(p);else if(['rad','tow'].includes(it.type)&&heat()==='elec')rad.push({...p,w:it.type==='tow'?750:Math.max(500,Math.round(it.w*1250/250)*250)});for(const[n,a,s,pt]of SPEC[it.type]||[]){const q=pt&&near1(f,it,pt);add(n,'spe',a,s,[q?{f,i,it:q,x:q.x,y:q.y}:p])}}}
  for(const it of f.items)if(!seen.has(it)){const p={f,i,it,x:it.x,y:it.y};if(it.type==='pet'||PRI[it.type])pri.push(p);else if(['borne','detm'].includes(it.type))lum.push(p);for(const[n,a,s]of SPEC[it.type]||[])add(n,'spe',a,s,[p])}});
 const byF=(L,n)=>P.floors.flatMap((f,i)=>{const Q=L.filter(p=>p.i===i);return Q.length?cut(chainOf(Q[0],Q),n):[]});const z=[];byF(lum,8).forEach((L,i)=>z.push([`Éclairage ${i+1}`,'lum',10,1.5,L]));
 // deux circuits d'éclairage au moins, sauf studio
 if(z.length===1&&z[0][4].length>1&&HOME()&&P.kind!=='studio'){const L=z[0][4],m=Math.ceil(L.length/2);z[0][4]=L.slice(0,m);z.push(['Éclairage 2','lum',10,1.5,L.slice(m)])}
 byF(pri,RZ.conf?8:12).forEach((L,i)=>z.push([`Prises ${i+1}`,'pri',20,2.5,L]));byF(cui,6).forEach((L,i)=>z.push([`Prises cuisine${i?' '+(i+1):''}`,'pri',20,2.5,L]));C.unshift(...z.map(([n,k,A,s,pts])=>({n,k,A,s,pts})));
 let g=[],w=0,j=1;const end=()=>{if(g.length)add(`Chauffage ${j++}`,'spe',w>3500?20:16,w>3500?2.5:1.5,g);g=[];w=0};for(const p of rad){if(w+p.w>4500)end();g.push(p);w+=p.w}end();
 if(com.length)C.push({n:'Réseau et TV',k:'com',A:0,s:0,pts:com});return C}
const near1=(f,it,t)=>f.items.filter(i=>i.type===t&&toItem(i,it)<.5).sort((a,b)=>toItem(a,it)-toItem(b,it))[0];
const heat=()=>P.heat||(findIt('chaud')||findIt('pac')||findIt('colch')?'eau':'elec');
function autoElec(){const miss=[];rzClear('el');const all=P.floors.map(analyse);
 // tableau: entrée, buanderie, garage, jamais dans une salle d'eau
 if(!findIt('tab')){let c=null,f0=null;for(const ks of[['ent','acc'],['bua','gar','sto','ate'],['cui','cpr','salon','stu','ven','res','open',''],['ch','enf','bur','dir']]){for(let i=0;i<P.floors.length&&!c;i++)for(const r of all[i].rooms)if(!c&&ks.includes(rkind(r))){const d=doors(P.floors[i],r)[0],L=spots(P.floors[i],r,{w:CAT.tab[2],d:CAT.tab[3],h:CAT.tab[4],z:CAT.tab[8]||1.1,solid:1});c=d?nearest(L,d):L[0];f0=P.floors[i]}if(c)break}if(c)putAt(f0,'tab',c);else miss.push('Aucune place trouvée pour le tableau électrique. Pose-le à la main.')}
 P.floors.forEach((f,i)=>{let fum=f.items.some(x=>x.type==='fum');
  for(const r of all[i].rooms){const k=rkind(r),D=doors(f,r),has=()=>inRoom(f,r),name=r.label?.name||'Pièce';
   // lumière au centre
   if(!has().some(x=>LUM.has(x.type)&&x.type!=='appl'))putAt(f,'dcl',{x:r2_(r.cx),y:r2_(r.cy)},{z:r2_(f.h-CAT.dcl[4])});
   // interrupteur côté poignée; va-et-vient si deux portes dans un passage ou un séjour
   if(D.length&&!has().some(x=>INT.has(x.type))){const T=['ent','salon'].includes(k)&&D.length>1&&r.area>6?D.slice(0,2):D.slice(0,1);T.forEach(d=>{const t=T.length>1?'vv':'swi',c=CAT[t],try_=s=>{const q=d.q.pos+s*(d.q.w/2+.16);if(q<.12||q>d.l-.12)return null;const e=d.w.t/2+c[3]/2+.01,x=d.w.x1+d.ux*q+d.nx*e,y=d.w.y1+d.uy*q+d.ny*e;return inPoly(x+d.nx*.05,y+d.ny*.05,r.pts)&&wetFar(f,{x,y})&&!f.walls.some(w=>w!==d.w&&proj({x,y},w).dist<w.t/2+.03)?{x:r2_(x),y:r2_(y),r:Math.atan2(-d.nx,d.ny)}:null};const p=try_(d.g)||try_(-d.g)||nearest(spots(f,r,{w:.08,d:.015,h:.08,z:1.1}).filter(q=>wetFar(f,q)),d);if(p)putAt(f,t,p);else miss.push(name+' : pas de place pour l’interrupteur.')})}
   // appareils avec leur prise dédiée
   for(const it of has())for(const[,,,pt]of SPEC[it.type]||[]){if(!pt||near1(f,it,pt))continue;const L=spots(f,r,{w:.1,d:.02,h:.1,z:.3}).filter(q=>wetFar(f,q)&&!f.items.some(x=>x.au&&hyp(x.x-q.x,x.y-q.y)<.13)),q=nearest(L,{x:it.x+(pt==='p20'?.15:-.1)*Math.cos(it.r),y:it.y+(pt==='p20'?.15:-.1)*Math.sin(it.r)});if(q&&toItem(q,it)<.5)putAt(f,pt,q);else miss.push(name+' : pas de mur derrière « '+CAT[it.type][0]+' » pour sa prise.')}
   // prises courantes
   let n=need(k,r.area)-has().reduce((s,x)=>s+(PRI[x.type]||0),0);const T=()=>has().filter(x=>PRI[x.type]);const dry=L=>L.filter(q=>wetFar(f,q)&&!f.items.some(x=>['p20','s32','swi','vv','vari','rj'].includes(x.type)&&Math.abs((x.z||0)-.25)<.2&&hyp(x.x-q.x,x.y-q.y)<.13));
   if(isCui(k)&&n>0){const z=1.1,W4=f.items.filter(x=>['base','dish','corn','isl','inox','wash'].includes(x.type)),no=f.items.filter(x=>['sink','plonp','hob','pianc'].includes(x.type)),L=dry(spots(f,r,{w:.08,d:.015,h:.08,z})).filter(q=>W4.some(x=>toItem(q,x)<.09)&&!no.some(x=>toItem(q,x)<.09)),G=[];for(let j=0;j<Math.min(4,n);j++){const q=far(L.filter(a=>!G.some(b=>hyp(a.x-b.x,a.y-b.y)<.11)),G);if(!q)break;G.push(putAt(f,'plug',q,{z}))}n-=G.length;if(G.length<4&&W4.length)miss.push(name+' : '+G.length+' prise(s) au-dessus du plan de travail, il en faut 4.');else if(!W4.length)miss.push(name+' : pose tes meubles bas, les prises du plan de travail se placeront au-dessus.')}
   const zz=k==='sdb'?1.1:.25,L=dry(spots(f,r,{w:.08,d:.015,h:.08,z:zz}));let guard=0;while(n-->0&&guard++<20){const S=T(),q=far(L,S.length?S:D.slice(0,1));if(!q){miss.push(name+' : pas assez de place pour toutes les prises'+(k==='sdb'?', il faut plus de 60 cm entre une prise et la douche ou la baignoire.':'.'));break}putAt(f,'plug',q,{z:zz})}
   // réseau
   const c=HOME()?(['salon','stu'].includes(k)?2:['ch','enf','bur'].includes(k)?1:0):(['open','reu','dir','acc'].includes(k)?2:0);let m=c-has().filter(x=>x.type==='rj').length;while(m-->0){const tv=has().find(x=>/^tv/.test(x.type)),R=L.filter(q=>!f.items.some(x=>PRI[x.type]&&hyp(x.x-q.x,x.y-q.y)<.14)&&!has().some(x=>x.type==='rj'&&hyp(x.x-q.x,x.y-q.y)<.3)),q=nearest(R,tv||T()[0]||{x:r.cx,y:r.cy});if(q)putAt(f,'rj',q)}
   if(!fum&&HOME()&&['ent','stu'].includes(k)){fum=true;putAt(f,'fum',{x:r2_(r.cx+Math.min(.5,Math.sqrt(r.area)/5)),y:r2_(r.cy)},{z:r2_(f.h-CAT.fum[4])})}}
  if(!fum&&HOME()&&all[i].rooms.length){const r=[...all[i].rooms].sort((a,b)=>b.area-a.area)[0];putAt(f,'fum',{x:r2_(r.cx+.6),y:r2_(r.cy)},{z:r2_(f.h-CAT.fum[4])})}});
 wireElec();return miss}
// tire les gaines depuis le tableau
function wireElec(){for(const f of P.floors)f.nets=nets(f).filter(n=>!(n.a&&RK[n.k][2]==='el'));const t=findIt('tab');if(!t)return;const A=P.floors.map(analyse);
 circuits().forEach((C,j)=>{const o=((j%7)-3)*.035;for(const i of new Set(C.pts.map(p=>p.i))){const f=P.floors[i];let p={x:t.it.x,y:t.it.y,z:i===t.i?1.4:0};const star=C.k==='com';for(const q of chainOf(p,C.pts.filter(x=>x.i===i))){const s=star?{x:t.it.x,y:t.it.y,z:i===t.i?1.4:0}:p;(f.nets??=[]).push({id:uid(),k:C.k,c:j,a:1,pts:elbow(A[i],s,q,o),z0:r2_(s.z),z1:r2_(q.it.z||0)});p={x:q.x,y:q.y,z:q.it.z||0}}}});
 P.floors.forEach((f,i)=>{for(const r of A[i].rooms){const I=inRoom(f,r),s=I.filter(x=>INT.has(x.type)),l=I.filter(x=>LUM.has(x.type));if(s.length&&l.length){const c=nearest(l,s[0]);for(const x of s)(f.nets??=[]).push({id:uid(),k:'cmd',a:1,pts:[[x.x,x.y],[c.x,c.y]],z0:x.z,z1:c.z})}}})}
// --- plomberie ---
const fixtures=()=>P.floors.flatMap((f,i)=>f.items.filter(it=>WAT_[it.type]).map(it=>({f,i,it,x:it.x,y:it.y,w:WAT_[it.type],r:0})));
const chutes=()=>P.floors.flatMap((f,i)=>f.items.filter(it=>it.type==='chute').map(it=>({f,i,it})));
function autoEau(){const miss=[];rzClear('eau');const all=P.floors.map(analyse),X=fixtures();if(!X.length)return['Aucun appareil d’eau sur le plan. Pose un évier, un WC, une douche ou un lave-linge, puis relance.'];
 const place=(type,ks,to,o={})=>{for(const k of ks)for(let i=0;i<P.floors.length;i++)for(const r of all[i].rooms){if(rkind(r)!==k)continue;const c=CAT[type],L=spots(P.floors[i],r,{w:c[2],d:c[3],h:c[4],z:o.z??c[8]??0,solid:1}).filter(q=>type!=='ecs'||wetFar(P.floors[i],q)),q=to?nearest(L,to):L[0];if(q)return putAt(P.floors[i],type,q,o)}return null};
 const hot=X.some(x=>x.w[1]);let src=findIt('chaud')||findIt('ecs');if(!src&&hot){if(place('ecs',['bua','gar','ate','ent','sto','cpr','sdb','cui','wc','stu']))src=findIt('ecs');else miss.push('Pas de place pour un chauffe-eau. Pose un chauffe-eau ou une chaudière à la main.')}
 if(!findIt('nour')){const t=src?.it||X[0].it,i=src?src.i:X[0].i,r=roomAt(all[i],t.x,t.y),c=CAT.nour,q=r&&nearest(spots(P.floors[i],r,{w:c[2],d:c[3],h:c[4],z:c[8],solid:1}),t);if(q)putAt(P.floors[i],'nour',q);else if(!place('nour',['bua','gar','ent','wc','cui','cpr','sdb','ate','sto'],t))miss.push('Pas de place pour la nourrice d’eau. Pose-la à la main.')}
 // chute près des WC, sinon de l'évier; à l'aplomb d'un niveau à l'autre
 if(!findIt('chute')){const w=X.find(x=>x.w[2]===100)||X.find(x=>x.w[2]),r=w&&roomAt(all[w.i],w.it.x,w.it.y),f=w&&P.floors[w.i],q=r&&nearest(spots(f,r,{w:.12,d:.12,h:f.h,z:0}).filter(s=>!f.items.some(i=>(i.z||0)<.5&&i.h>.05&&toItem(s,i)<.05)),w.it);if(q)putAt(f,'chute',q,{h:f.h});else if(w)miss.push('Pas de place pour la chute d’évacuation près de « '+CAT[w.it.type][0]+' ». Pose-la à la main.')}
 // une chute de plus quand un appareil est à plus de 6 m
 for(const x of X){if(!x.w[2]||x.it.type==='ecs')continue;const L=chutes().filter(c=>c.i===x.i);if(L.length&&Math.min(...L.map(c=>Math.abs(c.it.x-x.x)+Math.abs(c.it.y-x.y)))<=6)continue;const f=P.floors[x.i],r=roomAt(all[x.i],x.x,x.y),q=r&&nearest(spots(f,r,{w:.12,d:.12,h:f.h,z:0}).filter(s=>!f.items.some(i=>(i.z||0)<.5&&i.h>.05&&toItem(s,i)<.04)),x);if(q)putAt(f,'chute',q,{h:f.h})}
 // extraction d'air des pièces humides
 P.floors.forEach((f,i)=>{for(const r of all[i].rooms)if(['cui','sdb','wc','bua','cpr'].includes(rkind(r))&&!inRoom(f,r).some(x=>x.type==='vmc')){const c=r.pts.map(p=>({x:p.x+(r.cx-p.x)*.35,y:p.y+(r.cy-p.y)*.35})).find(p=>inPoly(p.x,p.y,r.pts))||{x:r.cx,y:r.cy};putAt(f,'vmc',{x:r2_(c.x),y:r2_(c.y)},{z:r2_(f.h-CAT.vmc[4])})}});
 pipe();return miss}
function pipe(){for(const f of P.floors)f.nets=nets(f).filter(n=>!(n.a&&RK[n.k][2]==='eau'));const N=findIt('nour'),CH=chutes(),S=findIt('chaud')||findIt('ecs'),A=P.floors.map(analyse),push=(f,n)=>(f.nets??=[]).push({id:uid(),a:1,...n});let j=0;
 for(const x of fixtures()){const[ef,ec,eu]=x.w,c=Math.cos(x.it.r),n=Math.sin(x.it.r),b=x.it.d/2-.05,at=s=>({x:r2_(x.x+c*s+n*b),y:r2_(x.y+n*s-c*b)}),o=((j++%5)-2)*.04;
  if(N&&ef)push(x.f,{k:'ef',d:ef,pts:elbow(A[x.i],N.it,at(-.07),o),z0:.05,z1:.4});if(N&&ec&&S)push(x.f,{k:'ec',d:ec,pts:elbow(A[x.i],{x:N.it.x+.08,y:N.it.y+.08},at(.07),o+.06),z0:.05,z1:.4});
  const C=CH.map(c=>({c,d:Math.abs(c.it.x-x.x)+Math.abs(c.it.y-x.y)+(c.i===x.i?0:50)})).sort((a,b)=>a.d-b.d)[0]?.c;if(C&&eu)push(x.f,{k:eu===100?'ev':'eu',d:eu,pts:elbow(A[x.i],at(0),C.it,o/2),z0:.1,z1:.02})}
 if(S&&N&&S.i===N.i)push(S.f,{k:'ec',d:20,pts:elbow(A[S.i],S.it,{x:N.it.x+.08,y:N.it.y+.08}),z0:S.it.z||.5,z1:.5})}
// --- dessin sur le plan ---
function sym(g,it,S,v,on){const t=it.type,s=S({x:it.x-Math.sin(it.r)*it.d*.5,y:it.y+Math.cos(it.r)*it.d*.5}),k=Math.max(5,Math.min(9,v.z*.13));g.save();g.translate(s.x,s.y);g.lineWidth=on?3:1.8;g.lineCap='round';const c=on?css.sel:null,col=(a,b)=>{g.strokeStyle=c||a;g.fillStyle=c||b||a},arc=(x,y,r,a=0,b=7)=>{g.beginPath();g.arc(x,y,r,a,b)},ln=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},tx=(m,y=0,z=1.25)=>{g.save();g.translate(0,y);g.rotate(-it.r);g.font=`700 ${Math.round(k*z)}px Barlow,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(m,0,.5);g.restore()};g.rotate(it.r);
 if(PRI[t]||t==='p20'||t==='s32'){const q=t==='p20'?RK.spe[1]:t==='s32'?'#b8322b':RK.pri[1];col(q);ln(0,0,0,k*.7);arc(0,k*1.7,k,Math.PI,0);g.stroke();ln(-k,k*.7,k,k*.7);if(t!=='plug'){tx(t==='plug2'?'2':t==='pet'?'E':t==='p20'?'20':'32',k*1.75,1.05)}}
 else if(INT.has(t)||t==='volc'){col(t==='volc'?'#53657c':'#a87400');arc(0,k*.6,k*.42);g.fill();ln(0,k*.6,k*1.1,k*2);ln(k*1.1,k*2,k*1.6,k*1.6);if(t==='vv')ln(0,k*.6,-k*1.1,k*2)}
 else if(LUM.has(t)){col('#a87400','#fff6d8');arc(0,t==='appl'?k*.8:0,k*.95);if(!on)g.fill();g.stroke();const y=t==='appl'?k*.8:0,q=k*.66;ln(-q,y-q,q,y+q);ln(q,y-q,-q,y+q)}
 else{const L={rj:['RJ','#1f8a4c'],tab:['Tableau','#7a1f1f'],linky:['Compteur','#53657c'],coffc:['Box','#1f8a4c'],fum:['Fumée','#53657c'],sonn:['Son','#53657c'],detm:['Dét','#53657c'],deriv:['D','#53657c'],nour:['Nourrice','#1f77c9'],cptw:['Compteur','#1f77c9'],vann:['Vanne','#1f77c9'],gsec:['Sécurité','#1f77c9'],chute:['Ø 100','#4a3b2f'],atte:['Attente','#1f77c9'],siph:['Siphon','#6d7378'],robx:['Robinet','#1f77c9'],adou:['Adouc.','#1f77c9'],colch:['Collecteur','#d9691f'],vmcg:['VMC','#3f8f8a'],vmc:['Air','#3f8f8a'],regar:['Regard','#6d7378'],ecs:['Eau chaude','#d6402b'],chaud:['Chaudière','#d6402b'],pac:['PAC','#d9691f'],therm:['Th','#d9691f'],rad:['Rad','#d9691f'],tow:['Rad','#d9691f'],clim:['Clim','#3f8f8a']}[t]||[CAT[t][0].slice(0,9),'#53657c'];g.rotate(-it.r);const nx=-Math.sin(it.r),ny=Math.cos(it.r);g.font='700 11px Barlow,sans-serif';const w=g.measureText(L[0]).width+8,wall=CAT[t][6],x=wall?nx*(w/2+2):0;let y=wall?ny*10:0;const Q=RZ.box||(RZ.box=[]);for(let j=0;j<6&&Q.some(b=>Math.abs(b[0]-s.x-x)<(b[2]+w)/2+1&&Math.abs(b[1]-s.y-y)<17);j++)y+=(ny<-.5?-1:1)*17;Q.push([s.x+x,s.y+y,w]);g.fillStyle=c||L[1];g.beginPath();g.roundRect(x-w/2,y-8,w,16,4);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(L[0],x,y+.5)}
 g.restore()}
const rzShow=(it,dom)=>dom==='el'?CAT[it.type][1]===W_||LUM.has(it.type):CAT[it.type][1]===X_&&!(['rad','clim'].includes(it.type)&&heat()==='elec');
function rzPaint(g,S,v,W,H,clean){const dom=clean?RZ.force:rzVis();if(!dom)return;const f=F();g.save();g.globalAlpha=.5;g.fillStyle=css.paper;g.fillRect(0,0,W,H);g.globalAlpha=1;g.lineJoin='round';
 for(const n of nets(f)){const K=RK[n.k];if(!K||K[2]!==dom)continue;const on=sel?.k==='net'&&sel.id===n.id;g.strokeStyle=on?css.sel:K[1];g.lineWidth=(on?2:0)+(n.k==='ev'?6:n.k==='eu'?4:n.k==='cmd'?1.2:2);g.setLineDash(K[3]?[5,4]:[]);g.globalAlpha=n.k==='eu'||n.k==='ev'?.75:1;g.beginPath();n.pts.forEach((p,i)=>{const s=S({x:p[0],y:p[1]});g[i?'lineTo':'moveTo'](s.x,s.y)});g.stroke();if(dom==='eau'&&n.k!=='cmd'){const e=n.pts[n.k==='eu'||n.k==='ev'?0:n.pts.length-1],s=S({x:e[0],y:e[1]});g.beginPath();g.arc(s.x,s.y,4,0,7);g.fillStyle=g.strokeStyle;g.fill()}}
 g.setLineDash([]);g.globalAlpha=1;
 if(!clean&&tool==='net'&&RZ.pts){const L=[...RZ.pts,...(hover?[[hover.x,hover.y]]:[])];g.strokeStyle=css.sel;g.lineWidth=3;g.beginPath();L.forEach((p,i)=>{const s=S({x:p[0],y:p[1]});g[i?'lineTo':'moveTo'](s.x,s.y)});g.stroke()}
 RZ.box=[];for(const it of f.items)if(rzShow(it,dom))sym(g,it,S,v,sel?.id===it.id);g.restore()}
// touche un point ou un tracé quand la vue des réseaux est ouverte
function rzHit(p){const dom=rzVis();if(!dom)return null;let b=null,m=px(TOUCH?20:13);for(const it of F().items)if(rzShow(it,dom)){const k=Math.max(5,Math.min(9,view.z*.13))*.9,d=hyp(it.x-Math.sin(it.r)*px(k)-p.x,it.y+Math.cos(it.r)*px(k)-p.y);if(d<m){m=d;b={k:'item',id:it.id}}}if(b)return b;m=px(6);for(const n of nets(F()))if(RK[n.k][2]===dom)for(let i=1;i<n.pts.length;i++){const a=n.pts[i-1],c=n.pts[i],d=proj(p,{x1:a[0],y1:a[1],x2:c[0],y2:c[1]}).dist;if(d<m){m=d;b={k:'net',id:n.id}}}return b}
function netPoint(p){if(!RZ.pts){RZ.pts=[[p.x,p.y]];return}const l=RZ.pts.at(-1);if(hyp(l[0]-p.x,l[1]-p.y)<.05){netEnd();return}RZ.pts.push([r2_(p.x),r2_(p.y)])}
function netEnd(){const L=RZ.pts;RZ.pts=null;if(L?.length>1){snap();(F().nets??=[]).push({id:uid(),k:RZ.kind,pts:L});changed();toast(RK[RZ.kind][0]+' : '+fr(L.reduce((s,p,i)=>i?s+hyp(p[0]-L[i-1][0],p[1]-L[i-1][1]):0,0),1)+' m tracés.')}else draw()}
// --- 3D: tubes, murs en transparence ---
function rz3D(G,Y,upTo){const dom=rzVis();if(!dom||V3.mode==='ext'||V3.mode==='walk')return;const T=THREE,M={};G.traverse(o=>{if(o.isMesh&&o.userData?.k==='wall'){const f=m=>{const c=m.clone();c.transparent=true;c.opacity=.28;c.depthWrite=false;return c};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);o.castShadow=false}});
 P.floors.forEach((f,i)=>{if(i>upTo)return;for(const n of nets(f)){const K=RK[n.k];if(!K||K[2]!==dom||n.k==='cmd')continue;const m=M[n.k]??=new T.MeshBasicMaterial({color:K[1]}),top=dom==='el'||n.k==='air'?Math.min(f.h-.06,V3.mode==='cut'?1.1:9):n.k==='ef'?.05:n.k==='ec'?.08:n.k==='chf'?.06:.03,R=n.k==='ev'?.06:n.k==='eu'?.035:dom==='el'?.022:.024;const seg=(a,b)=>{const L=a.distanceTo(b);if(L<.02)return;const o=new T.Mesh(new T.CylinderGeometry(R,R,L,6),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());o.userData={k:'net',id:n.id};G.add(o)};
  const V=(p,y)=>new T.Vector3(p[0],Y[i]+y,p[1]);n.pts.forEach((p,j)=>{if(j)seg(V(n.pts[j-1],top),V(p,top))});if(n.z0!=null&&V3.mode!=='cut'){seg(V(n.pts[0],n.z0),V(n.pts[0],top));seg(V(n.pts.at(-1),top),V(n.pts.at(-1),n.z1))}}})}
let rzWas=null;function rzSync(){const d=rzVis();if(d!==rzWas){rzWas=d;if(V3.ok&&!ST.home){if(d&&V3.mode==='ext'){setMode('int');return}V3.build()}draw()}}
// --- quantités ---
function rzNeeds(){const C=circuits(),t=findIt('tab'),cab={},co=[];for(const c of C){let L=0;for(const i of new Set(c.pts.map(p=>p.i))){const f=P.floors[i],q=c.pts.filter(p=>p.i===i);if(!t)continue;if(i!==t.i)for(let j=Math.min(i,t.i);j<Math.max(i,t.i);j++)L+=P.floors[j].h+SLAB;let p={x:t.it.x,y:t.it.y,z:1.4};const up=z=>Math.max(0,f.h-z);for(const x of chainOf(p,q)){const s=c.k==='com'?{x:t.it.x,y:t.it.y,z:1.4}:p;L+=Math.abs(x.x-s.x)+Math.abs(x.y-s.y)+(i===t.i||s!==t?up(s.z||0):0)+up(x.it.z||0);p={x:x.x,y:x.y,z:x.it.z||0}}if(c.k==='lum')for(const r of analyse(f).rooms){const I=inRoom(f,r),l=I.filter(x=>LUM.has(x.type)&&q.some(p=>p.it===x));if(l.length)for(const x of I.filter(x=>INT.has(x.type))){const z=nearest(l,x);L+=Math.abs(z.x-x.x)+Math.abs(z.y-x.y)+up(x.z||0)}}}c.L=Math.ceil(L*1.1);if(c.s)cab[c.s]=(cab[c.s]||0)+c.L;else co.push(c.L)}
 const w=C.filter(c=>c.A);return{C,cab,com:co.reduce((a,b)=>a+b,0),n:w.length,id:Math.max(2,Math.ceil(w.length/8)),t}}
function pipeNeeds(){const o={};for(const f of P.floors)for(const n of nets(f)){if(RK[n.k][2]!=='eau')continue;const d=n.d||{ef:16,ec:16,eu:40,ev:100}[n.k],K=n.k==='ev'||n.k==='eu'?'Tube PVC Ø '+d:n.k==='ef'||n.k==='ec'?'Tube PER Ø '+d+', '+RK[n.k][0].toLowerCase():RK[n.k][0];o[K]=(o[K]||0)+nlen(n)+(n.a&&'ef ec'.includes(n.k)?.8:0)}return Object.entries(o).map(([k,v])=>[k,Math.ceil(v*1.1)])}
// ce qui manque, pièce par pièce
function rzCheck(){const R=[];for(const f of P.floors)for(const r of analyse(f).rooms){const k=rkind(r),I=inRoom(f,r),n=need(k,r.area),p=I.reduce((s,x)=>s+(PRI[x.type]||0),0),l=I.filter(x=>LUM.has(x.type)).length,i=I.some(x=>INT.has(x.type)||x.type==='detm'),bad=[];if(!k)bad.push('dis à quoi sert cette pièce');if(p<n)bad.push((n-p)+(n-p>1?' prises en plus':' prise en plus'));if(!l)bad.push('un point lumineux');if(!i)bad.push('un interrupteur');for(const x of I)if((PRI[x.type]||INT.has(x.type)||['p20','s32','rj'].includes(x.type))&&!wetFar(f,x)){bad.push('un point électrique est à moins de 60 cm de la douche ou de la baignoire');break}R.push({f,r,p,n,bad,name:r.label?.name||'Pièce'})}return R}
// --- panneau ---
function netPanel(B){const f=F(),R=A2.rooms,L=(a,b)=>el('div',{className:'sum'},a,el('b',{textContent:b}));B.push(h('Électricité et plomberie','h2'));
 const tabs=el('div',{className:'ksw'},...[['el','Électricité'],['eau','Eau']].map(([k,n])=>{const b=btn(n,()=>{RZ.on=k;rzWas=0;inspector()},RZ.on===k?'p':'');b.setAttribute('aria-pressed',RZ.on===k);return b}));B.push(tabs);
 if(!R.length){B.push(note('Trace d’abord tes pièces, ou lis ton plan. Ensuite l’installation se propose toute seule.'));return}
 const el_=RZ.on==='el',has=P.floors.some(x=>nets(x).some(n=>RK[n.k][2]===RZ.on)||x.items.some(i=>i.au&&rzDom(i.type)===RZ.on));
 const go=()=>{snap();const m=el_?autoElec():autoEau();RZ.miss={[RZ.on]:m};changed();toast(m.length?'Installation proposée, avec '+m.length+' point(s) à voir.':'Installation proposée. Déplace ce que tu veux.');if(phone())sheet(false)};
 B.push(el_?note('Prises, interrupteurs, lumières et gaines se placent selon le type de chaque pièce.'):note('Arrivées, eau chaude et évacuations rejoignent chaque appareil posé sur le plan.'));
 if(el_)B.push(pickS('Niveau',RZ.conf?'1':'0',{0:'Minimum',1:'Confort, plus de prises'},v=>{RZ.conf=v==='1';inspector()}),pickS('Chauffage',heat(),{elec:'Radiateurs électriques',eau:'Eau chaude ou pompe à chaleur',non:'Autre'},v=>{snap();P.heat=v;if(has)wireElec();changed()}));
 B.push(row(btn(has?'Refaire la proposition':'Proposer l’installation',go,'p')));
 for(const m of RZ.miss?.[RZ.on]||[])B.push(el('p',{className:'note warn',textContent:m}));
 B.push(h('À la main'),row(btn('Poser un point',()=>{q='';rayon=el_?W_:X_;setTool('item');RZ.keep=true})),(()=>{const ks=Object.keys(RK).filter(k=>RK[k][2]===RZ.on&&k!=='cmd');if(!ks.includes(RZ.kind))RZ.kind=ks[0];return pickS('Tracer',RZ.kind,Object.fromEntries(ks.map(k=>[k,RK[k][0]])),v=>{RZ.kind=v})})(),row(btn('Commencer le tracé',()=>{RZ.pts=null;setTool('net');toast((TOUCH?'Touche':'Clique')+' point par point, puis deux fois au même endroit pour finir.')})));
 if(has)B.push(row(btn(el_?'Remettre les gaines à jour':'Remettre les tuyaux à jour',()=>{snap();el_?wireElec():pipe();changed();toast('Tracés mis à jour.')})),row(btn('Effacer la proposition',()=>confirmBox('Effacer l’installation proposée ?','Ce que tu as posé ou déplacé toi-même reste en place.','Oui, effacer',()=>{snap();rzClear(RZ.on);RZ.miss=null;changed()}),'d')));
 B.push(chk('Garder visible dans les autres étapes',RZ.keep,v=>{RZ.keep=v;draw()}));
 if(el_){const K=rzCheck(),ko=K.filter(x=>x.bad.length);B.push(h('Pièce par pièce'));for(const x of K)B.push(el('div',{className:'rz'+(x.bad.length?' ko':'')},el('b',{textContent:x.name}),el('span',{textContent:x.p+(x.p>1?' prises':' prise')+' sur '+x.n}),el('small',{textContent:x.bad.length?'Il manque : '+x.bad.join(', ').replace(/^dis/,'son usage, dis')+'.':'Rien ne manque'})));
  const N=rzNeeds();if(N.C.length){B.push(h('Circuits du tableau'));for(const c of N.C)B.push(el('div',{className:'rz'},el('b',{textContent:c.n}),el('span',{textContent:c.A?c.A+' A, '+String(c.s).replace('.',',')+' mm²':'RJ45'}),el('small',{textContent:c.pts.length+(c.pts.length>1?' points':' point')+(N.t?', environ '+c.L+' m':'')})));
   B.push(h('Matériel à prévoir'),L('Disjoncteurs',String(N.n)),L('Différentiels 30 mA, dont un type A au moins',String(N.id)));if(N.t){for(const[s,m]of Object.entries(N.cab).sort((a,b)=>a[0]-b[0]))B.push(L('Câble 3G'+s.replace('.',',')+' mm²',m+' m'));if(N.com)B.push(L('Câble réseau',N.com+' m'))}else B.push(note('Pose un tableau électrique pour calculer les longueurs.'))}
  if(HOME())B.push(note('Repères tirés de la norme des logements NF C 15-100. Pas de prise ni d’interrupteur à moins de 60 cm de la douche ou de la baignoire.'));else B.push(note('Dans un local professionnel, d’autres règles s’appliquent (code du travail, accueil du public). Les nombres affichés sont un point de départ.'))}
 else{const W4=fixtures();B.push(h('Appareils raccordés'));if(!W4.length)B.push(note('Aucun appareil d’eau pour l’instant.'));for(const x of W4){const[a,b,c]=x.w,n=nets(x.f).find(n=>n.a&&['eu','ev'].includes(n.k)&&hyp(n.pts[0][0]-x.x,n.pts[0][1]-x.y)<Math.max(x.it.w,x.it.d)),l=n?nlen(n):0;B.push(el('div',{className:'rz'},el('b',{textContent:CAT[x.it.type][0]}),el('span',{textContent:[a?'froide':'',b?'chaude':''].filter(Boolean).join(' et ')||'évacuation'}),el('small',{textContent:(a?'Arrivée Ø '+a+' mm. ':'')+(c?'Évacuation Ø '+c+' mm.':'')+(l>.3?' '+fr(l,1)+' m jusqu’à la chute, soit '+Math.max(1,Math.round(l*2))+' cm de pente.':'')})))}
  const N=pipeNeeds();if(N.length){B.push(h('Matériel à prévoir'));for(const[k,m]of N)B.push(L(k,m+' m'))}B.push(note('Pente comptée à 2 cm par mètre. Les diamètres sont des minimums courants.'))}
 B.push(el('p',{className:'note warn',textContent:'C’est une aide pour préparer tes travaux et parler avec un artisan, pas un plan de chantier. Fais valider par un '+(el_?'électricien, et coupe le courant avant toute intervention.':'plombier avant de percer ou de couler une dalle.')}),next('ext','Suivant : l’extérieur'))}
function netSel(B,n){const K=RK[n.k],e=['ef','ec','eu','ev'].includes(n.k);B.push(h(K[0],'h2'),el('div',{className:'sum'},'Longueur au sol',el('b',{textContent:fr(nlen(n),1)+' m'})),pickS('Type',n.k,Object.fromEntries(Object.entries(RK).filter(([,v])=>v[2]===K[2]).map(([k,v])=>[k,v[0]])),v=>{snap();n.k=v;delete n.d;delete n.a;changed()}),e?num('Diamètre (mm)',n.d||{ef:16,ec:16,eu:40,ev:100}[n.k],v=>{snap();n.d=v;changed()},10,200,1):null,row(btn('Supprimer',del,'d')))}
