// Données, catalogue et géométrie du plan. Unités en mètres, x vers la droite, y vers le bas (sud).
const uid=()=>Math.random().toString(36).slice(2,9);
const SLAB=.2, BASE=.12;
const W='#f4f2ee',WOOD='#b98a5a',DARK='#33373d',MET='#b9bec4',WAT='#8cc5e0',GRN='#4d7f3f';
// Une pièce de meuble: [x,y,z,largeur,hauteur,profondeur,couleur,forme] centrée en x/z, y = dessous. Dos du meuble vers z négatif.
const legs=(w,d,h,c,s=.05)=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[a*(w/2-s),0,b*(d/2-s),s,h,s,c]);
const door=(n,w,d,y,h,c)=>Array.from({length:n},(_,i)=>[-w/2+w/n*(i+.5),y,d/2+.005,w/n-.02,h,.02,c]);
const bed=(w,d,h,c)=>[[0,0,0,w,.28,d,WOOD],[0,.28,.03,w-.06,.2,d-.1,W,'r'],[0,.29,d*.16,w+.03,.23,d*.68,c,'r'],[0,.5,-d*.12,w+.02,.05,.3,'#f6f4ef','r'],[0,0,-d/2+.03,w,h,.06,WOOD],...(w>1.2?[-w/4,w/4]:[0]).map(x=>[x,.48,-d/2+.33,Math.min(.62,w*.7),.14,.4,'#ffffff','r'])];
const kit=(w,d,h,c)=>[[0,0,-.02,w,.1,d-.08,DARK],[0,.1,0,w,h-.14,d-.02,c],...door(Math.max(1,Math.round(w/.6)),w,d-.02,.13,h-.2,c),[0,h-.04,0,w,.04,d,'#d9d4cb']];
const CAT={
sofa:['Canapé','Salon',2.1,.95,.8,'#6f8798',1,(w,d,h,c)=>[[0,.1,0,w-.06,.2,d-.06,c,'r'],[0,.26,-d/2+.1,w-.3,h-.26,.2,c,'r'],[-w/2+.1,.1,0,.2,.52,d,c,'r'],[w/2-.1,.1,0,.2,.52,d,c,'r'],...[-1,1].flatMap(s=>[[s*(w-.4)/4,.28,.08,(w-.42)/2,.17,d-.22,c,'r'],[s*(w-.4)/4,.43,-d/2+.26,(w-.44)/2,h-.42,.17,c,'r']]),[-w/2+.38,.45,-.02,.38,.36,.14,'#e2cfa6','r'],...legs(w-.1,d-.1,.1,DARK)]],
arm:['Fauteuil','Salon',.85,.85,.8,'#c98a4b',1,(w,d,h,c)=>[[0,.12,0,w-.06,.18,d-.06,c,'r'],[0,.28,-d/2+.12,w-.2,h-.28,.2,c,'r'],[-w/2+.08,.12,0,.16,.48,d,c,'r'],[w/2-.08,.12,0,.16,.48,d,c,'r'],[0,.28,.06,w-.32,.17,d-.2,c,'r'],...legs(w-.1,d-.1,.12,WOOD)]],
low:['Table basse','Salon',1.1,.6,.4,WOOD,0,(w,d,h,c)=>[[0,h-.05,0,w,.05,d,c],...legs(w,d,h-.05,DARK)]],
tv:['Meuble TV','Salon',1.8,.4,1.25,WOOD,1,(w,d,h,c)=>[[0,.06,0,w,.42,d,c],...door(3,w,d,.09,.36,c),[0,.55,-.05,w*.72,h-.55,.05,'#15181c']]],
rug:['Tapis','Salon',2.4,1.6,.02,'#c9b28e',0,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,.001,0,w-.3,h,d-.3,'#e6d8bd']]],
lamp:['Lampadaire','Salon',.4,.4,1.6,'#ffe9b8',0,(w,d,h,c)=>[[0,0,0,.28,.03,.28,DARK,'c'],[0,0,0,.03,h-.3,.03,DARK,'c'],[0,h-.3,0,w,.3,d,c,'k']]],
shelf:['Bibliothèque','Salon',1,.32,2,WOOD,1,(w,d,h,c)=>[[-w/2+.015,0,0,.03,h,d,c],[w/2-.015,0,0,.03,h,d,c],[0,0,-d/2+.01,w,h,.02,c],...[0,1,2,3,4,5].map(i=>[0,i*(h-.03)/5,0,w,.03,d,c]),...[1,2,3,4].flatMap(i=>[[-w*.2,i*(h-.03)/5+.03,0,w*.45,.24,d*.6,['#8c3b32','#2f5d7c','#d0a243','#466b4f'][i-1]],[w*.27,i*(h-.03)/5+.03,0,w*.25,.2,d*.6,['#d8d2c4','#a65f3a','#304560','#c9c2b4'][i-1]]])]],
plant:['Plante','Salon',.5,.5,1.2,GRN,0,(w,d,h,c)=>[[0,0,0,w*.6,.32,d*.6,'#c46a45','c'],[0,.3,0,.04,h*.4,.04,'#6b4e31','c'],[0,h*.38,0,w,h*.62,d,c,'t']]],
table:['Table à manger','Repas',1.8,.9,.75,WOOD,0,(w,d,h,c)=>[[0,h-.05,0,w,.05,d,c],...legs(w,d,h-.05,c,.08)]],
round:['Table ronde','Repas',1.1,1.1,.75,WOOD,0,(w,d,h,c)=>[[0,h-.04,0,w,.04,d,c,'c'],[0,0,0,.09,h-.04,.09,DARK,'c'],[0,0,0,w*.45,.03,d*.45,DARK,'c']]],
chair:['Chaise','Repas',.45,.48,.88,'#e2ded6',0,(w,d,h,c)=>[[0,.43,0,w,.04,d,c],[0,.47,-d/2+.02,w,h-.47,.04,c],...legs(w,d,.43,WOOD,.04)]],
base:['Meuble bas','Cuisine',1.2,.62,.9,'#e8e6e1',1,kit],
sink:['Évier','Cuisine',1.2,.62,.9,'#e8e6e1',1,(w,d,h,c)=>[...kit(w,d,h,c),[-w*.15,h-.005,.02,.5,.012,.4,'#7d848b'],[-w*.15,h,-d/2+.1,.03,.28,.03,MET,'c'],[-w*.15,h+.26,-d/2+.18,.03,.03,.18,MET]]],
hob:['Four et plaque','Cuisine',.6,.62,.9,'#e8e6e1',1,(w,d,h,c)=>[...kit(w,d,h,c),[0,h,0,w-.04,.01,d-.12,'#17191c'],[0,.2,d/2,w-.06,.5,.02,'#22252a'],[0,.74,d/2+.02,w-.14,.02,.03,MET]]],
up:['Meubles hauts','Cuisine',1.2,.35,2.2,'#e8e6e1',1,(w,d,h,c)=>[[0,1.45,0,w,h-1.45,d,c],...door(Math.max(1,Math.round(w/.6)),w,d,1.47,h-1.49,c)]],
fridge:['Réfrigérateur','Cuisine',.6,.65,1.85,'#d5d9dd',1,(w,d,h,c)=>[[0,0,0,w,h,d-.03,c],[0,.03,d/2,w-.01,h*.33,.03,c],[0,h*.33+.05,d/2,w-.01,h*.64,.03,c],[w/2-.06,h*.45,d/2+.025,.02,.4,.03,DARK]]],
isl:['Îlot','Cuisine',1.8,.9,.92,'#3f566d',0,(w,d,h,c)=>[[0,.08,0,w-.1,h-.12,d-.25,c],[0,h-.04,0,w,.04,d,'#e6e1d8']]],
stool:['Tabouret','Cuisine',.38,.38,.66,WOOD,0,(w,d,h,c)=>[[0,h-.04,0,w,.04,d,c,'c'],[0,0,0,.05,h,.05,DARK,'c'],[0,0,0,w*.9,.02,d*.9,DARK,'c']]],
bed2:['Lit double','Chambre',1.6,2.05,1,'#7d93a8',1,bed],bed1:['Lit simple','Chambre',.9,2,.9,'#c98a4b',1,bed],
night:['Chevet','Chambre',.45,.4,.5,WOOD,1,(w,d,h,c)=>[[0,.06,0,w,h-.06,d,c],...door(1,w,d,.12,.16,c)]],
ward:['Armoire','Chambre',1.8,.6,2.2,'#ece8e0',1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],...door(Math.max(2,Math.round(w/.6)),w,d-.02,.06,h-.1,c)]],
chest:['Commode','Chambre',1,.48,.85,WOOD,1,(w,d,h,c)=>[[0,.05,0,w,h-.05,d-.02,c],...[0,1,2].map(i=>[0,.08+i*(h-.1)/3,d/2,w-.04,(h-.1)/3-.03,.02,c])]],
desk:['Bureau','Chambre',1.4,.7,.75,WOOD,1,(w,d,h,c)=>[[0,h-.04,0,w,.04,d,c],...legs(w,d,h-.04,DARK),[0,h+.08,-d/2+.15,.6,.36,.03,'#15181c'],[0,h,-d/2+.15,.06,.1,.06,DARK]]],
wc:['WC','Salle de bain',.38,.68,.8,W,1,(w,d,h,c)=>[[0,0,-d/2+.09,w,h,.18,c],[0,0,.08,w*.6,.36,d*.5,c],[0,.36,.1,w,.06,d*.66,c,'c']]],
basin:['Vasque','Salle de bain',.8,.48,.86,'#d9c3a3',1,(w,d,h,c)=>[[0,.2,0,w,h-.32,d,c],[0,h-.12,0,w,.12,d,W],[0,h,.02,w*.6,.004,d*.55,'#c6d3da'],[0,h,-d/2+.06,.03,.16,.03,MET],[0,1.1,-d/2+.01,w,.8,.02,'#bcd3df']]],
shower:['Douche','Salle de bain',1.2,.9,2,W,1,(w,d,h,c)=>[[0,0,0,w,.05,d,c],[0,.05,d/2-.01,w*.62,h-.05,.012,'glass'],[-w/2+.08,.9,-d/2+.05,.03,1.15,.03,MET],[-w/2+.2,2.02,-d/2+.2,.22,.02,.22,MET,'c']]],
bath:['Baignoire','Salle de bain',1.7,.75,.56,W,1,(w,d,h,c)=>[[0,0,-d/2+.04,w,h,.08,c],[0,0,d/2-.04,w,h,.08,c],[-w/2+.04,0,0,.08,h,d,c],[w/2-.04,0,0,.08,h,d,c],[0,0,0,w-.1,h-.12,d-.1,WAT]]],
wash:['Lave-linge','Salle de bain',.6,.6,.85,W,1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],[0,h-.12,d/2-.01,w-.04,.09,.02,'#d5d9dd'],[0,.2,d/2-.02,.36,.36,.04,'#3c4650']]],
stair:['Escalier','Structure',.95,3.3,2.7,WOOD,1,(w,d,h,c)=>{const n=15,o=[];for(let i=0;i<n;i++){const z=d/2-d/n*(i+.5),y=h/n*(i+1);o.push([0,y-.05,z,w,.05,d/n+.03,c],[0,Math.max(0,y-.3),z-.01,w-.06,.25,d/n,W])}
 for(const x of[-w/2+.02,w/2-.02]){o.push([x,h+.9,0,.04,.05,d,DARK]);for(let i=0;i<=6;i++)o.push([x,h,-d/2+.02+i*(d-.04)/6,.025,.92,.025,DARK])}
 o.push([0,h+.9,d/2-.02,w,.05,.04,DARK],[0,h,d/2-.02,.025,.92,.025,DARK]);return o}],
pend:['Suspension','Déco',.45,.45,.7,'#e8c98a',0,(w,d,h,c)=>[[0,h-.03,0,.1,.03,.1,DARK,'c'],[0,.2,0,.012,h-.2,.012,DARK,'c'],[0,0,0,w,.24,d,c,'k']],1.8],
art:['Tableau','Déco',.9,.04,.65,'#c96f4a',1,(w,d,h,c)=>[[0,0,0,w,h,d,'#2b2e33'],[0,.04,d/2,w-.08,h-.08,.008,'#f3efe6'],[-w*.12,.1,d/2+.004,w*.3,h*.5,.006,c],[w*.16,h*.32,d/2+.005,w*.28,h*.45,.006,'#2f5d7c']],1.3],
mir:['Miroir','Déco',.7,.04,1.4,MET,1,(w,d,h,c)=>[[0,0,0,w,h,d,WOOD],[0,.03,d/2,w-.06,h-.06,.01,'mirror']],.5],
cur:['Rideaux','Déco',2,.14,2.35,'#dfd3bf',1,(w,d,h,c)=>[[0,h-.04,0,w+.1,.03,.03,DARK],...[-1,1].flatMap(s=>Array.from({length:5},(_,i)=>[s*(w/2-.04-i*.075),0,(i%2-.5)*.04,.085,h-.05,.07,c,'c']))],0],
rad:['Radiateur','Déco',.9,.12,.6,'#f4f3f0',1,(w,d,h,c)=>[[0,0,-.02,w,h,.03,c],...Array.from({length:Math.max(3,Math.round(w/.08))},(_,i,n=Math.max(3,Math.round(w/.08)))=>[-w/2+w/n*(i+.5),0,.02,w/n-.02,h,.05,c,'r'])],.12],
stove:['Poêle','Déco',.55,.5,1.05,'#2c2f33',0,(w,d,h,c)=>[[0,.06,0,w,h-.06,d,c],[0,.4,d/2,w-.14,.4,.02,'#ff9a45'],[0,0,0,w-.1,.06,d-.1,DARK],[0,h,-.05,.15,1.45,.15,c,'c']]],
hood:['Hotte','Cuisine',.6,.45,.8,MET,1,(w,d,h,c)=>[[0,0,0,w,.08,d,c],[0,.08,-d/2+.15,.28,h-.08,.28,c]],1.6],
tree:['Arbre','Extérieur',3,3,5,GRN,0,(w,d,h,c)=>[[0,0,0,.28,h*.5,.28,'#6b4e31','c'],[0,h*.4,0,.12,h*.35,.12,'#6b4e31','c'],[0,h*.3,0,w,h*.6,d,c,'t'],[w*.12,h*.55,w*.08,w*.7,h*.45,d*.7,'#5d9149','t']]],
hedge:['Haie','Extérieur',3,.6,1.4,'#47763b',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'h']]],
car:['Voiture','Extérieur',1.8,4.3,1.45,'#b0322b',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'car'],[0,0,0,w-.2,h,d,'#1a222b','cab'],[0,h-.045,d*.08,w-.32,.05,d*.2,c],...[-1,1].flatMap(s=>[[s*(w/2-.25),.6,-d/2+.03,.3,.12,.08,'#f4f6f8'],[s*(w/2-.22),.68,d/2-.02,.26,.12,.06,'#a3201b']]),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[a*(w/2-.09),0,b*d*.31,.22,.64,.64,'#1b1d20','w'],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[a*(w/2-.02),.14,b*d*.31,.1,.36,.36,MET,'w']))]],
deck:['Terrasse','Extérieur',5,3,.1,'#a97c50',0,(w,d,h,c)=>[[0,0,0,w,h-.02,d,DARK],...Array.from({length:Math.min(60,Math.round(d/.15))},(_,i,n=Math.min(60,Math.round(d/.15)))=>[0,h-.02,-d/2+d/n*(i+.5),w,.02,d/n-.012,c])]],
pool:['Piscine','Extérieur',6,3,.16,'#39a7d1',0,(w,d,h,c)=>[[0,0,-d/2+.15,w,h,.3,'#e5dfd2'],[0,0,d/2-.15,w,h,.3,'#e5dfd2'],[-w/2+.15,0,0,.3,h,d,'#e5dfd2'],[w/2-.15,0,0,.3,h,d,'#e5dfd2'],[0,0,0,w-.5,h-.05,d-.5,c]]],
sun:['Transat','Extérieur',.65,1.9,.8,'#f1ede4',0,(w,d,h,c)=>[[0,.28,.25,w,.08,d-.5,c],[0,.3,-d/2+.3,w,h-.35,.1,c],...legs(w,d-.3,.28,WOOD)]],
};
const parts=(it,H)=>CAT[it.type][7](it.w,it.d,it.type==='stair'&&H?H:it.h,it.c);
const OPS={door:{n:'Porte',w:.83,h:2.04,s:0},front:{n:"Porte d'entrée",w:.95,h:2.15,s:0},pass:{n:'Ouverture libre',w:1.2,h:2.2,s:0},win:{n:'Fenêtre',w:1.2,h:1.25,s:.9},bay:{n:'Baie vitrée',w:2.4,h:2.15,s:0},small:{n:'Petite fenêtre',w:.6,h:.75,s:1.4},garage:{n:'Porte de garage',w:2.4,h:2.05,s:0}};
const MATS={oak:'Parquet clair',dark:'Parquet foncé',white:'Carrelage clair',grey:'Carrelage gris',conc:'Béton',terra:'Terre cuite',carp:'Moquette'};
const newWall=(x1,y1,x2,y2,t=.1)=>({id:uid(),x1,y1,x2,y2,t});
const newItem=(type,x,y,r=0,o={})=>{const c=CAT[type];return{id:uid(),type,x,y,r,w:c[2],d:c[3],h:c[4],c:c[5],z:c[8]||0,...o}};
const newOp=(wall,type,pos,o={})=>({id:uid(),wall:wall.id||wall,type,pos,w:OPS[type].w,h:OPS[type].h,s:OPS[type].s,fx:0,fy:0,...o});
// ouvert ou fermé: les portes intérieures sont ouvertes par défaut, le reste est fermé
const isOpen=o=>o.o??(o.type==='door'?1:0),canOpen=o=>o.type!=='pass';
const newFloor=n=>({id:uid(),name:n,h:2.5,walls:[],ops:[],items:[],labels:[],bg:null});
const blank=()=>({v:1,name:'Ma maison',ext:'#efe6d6',tex:'plain',int:'#f7f5f1',roof:{type:'gable',pitch:35,c:'#a5492f',o:.4},north:0,hour:15.5,floors:[newFloor('Rez-de-chaussée')]});
function sample(){const p=blank(),a=p.floors[0],b=newFloor('Étage');p.floors.push(b);p.name='Maison exemple';
 const box=f=>f.walls.push(newWall(0,0,10,0,.2),newWall(10,0,10,9,.2),newWall(10,9,0,9,.2),newWall(0,9,0,0,.2));
 const lab=(f,x,y,name,mat,wall)=>f.labels.push({id:uid(),x,y,name,mat,wall});box(a);box(b);
 a.walls.push(newWall(0,4.6,10,4.6),newWall(4,4.6,4,9),newWall(7.2,4.6,7.2,9),newWall(7.2,6.3,10,6.3));
 let w=a.walls,O=(f,i,t,pos,o)=>f.ops.push(newOp(f.walls[i],t,pos,o));
 O(a,0,'bay',2.6);O(a,0,'bay',7.2);O(a,1,'win',2.3);O(a,3,'win',6.7);O(a,1,'small',5.4);O(a,1,'win',7.6);O(a,2,'front',4,{fy:1});O(a,2,'win',8);O(a,3,'win',2.4);
 O(a,4,'pass',2,{w:1.8});O(a,4,'door',6.3);O(a,6,'door',.95);O(a,6,'door',3.6);
 lab(a,5,2,'Séjour','oak');lab(a,2,7,'Cuisine','white','#dfe8e4');lab(a,5.6,7,'Entrée','grey');lab(a,8.5,5.4,'WC','white');lab(a,8.5,7.5,'Buanderie','grey');
 const I=(f,...z)=>f.items.push(newItem(...z)),P=Math.PI;
 I(a,'stair',4.53,6.4,0);I(a,'rug',7.4,2.1,0,{w:2.6,d:1.9});I(a,'sofa',7.4,3.55+.5,P);I(a,'low',7.4,2.5,0);I(a,'tv',9.7,2.5,P/2,{w:1.4,h:1.15});a.items.pop();I(a,'arm',5.5,2.2,-P/2);I(a,'tv',9.68,3.55,P/2,{w:1.5});I(a,'lamp',5.7,4.2);I(a,'plant',9.5,.5);
 I(a,'table',2.3,2.2);for(const x of[1.8,2.8]){I(a,'chair',x,1.55);I(a,'chair',x,2.85,P)}
 I(a,'fridge',.45,8.55,P);I(a,'base',.42,7.4,-P/2,{w:1.4});I(a,'sink',.42,6.1,-P/2);I(a,'hob',1.1,8.58,P);I(a,'base',2.2,8.58,P,{w:1.6});I(a,'isl',2.4,6.4,P/2,{w:1.6,d:.8});
 I(a,'art',7.4,4.52,P,{w:1.1});I(a,'pend',2.3,2.2);I(a,'pend',2.4,6.4);I(a,'hood',1.1,8.66,P);I(a,'cur',2.6,.18,0,{w:2.8});I(a,'cur',7.2,.18,0,{w:2.8});I(a,'wc',8.9,5,0);I(a,'wash',9.58,8.5,P/2);I(a,'shelf',7.75,6.52,0,{w:.9});a.items.pop();
 I(a,'car',12.4,5.5,0);I(a,'tree',-3,-2);I(a,'tree',13.5,-3,0,{h:6,w:3.6,d:3.6});I(a,'deck',5,-1.75,0,{w:9,d:3.2});I(a,'sun',2.6,-1.8,P*.9);I(a,'sun',3.9,-1.8,P*.9);I(a,'hedge',-3.6,4.5,P/2,{w:8});I(a,'pool',5.4,-6,0);
 Object.assign(a.labels[0],{mat:'hong'});Object.assign(a.labels[1],{mat:'cim',wt:'metro',wh:2,wc:'#ffffff'});Object.assign(a.labels[2],{mat:'damn'});Object.assign(a.labels[3],{mat:'hex',wt:'zel',wh:1.2,wc:'#7fa394'});
 I(a,'palm',.65,.6);I(a,'vase',2.3,2.2);I(a,'fruit',2.4,6.1);I(a,'coff',2.7,8.62,P);I(a,'cons',6.9,7.6,P/2);a.items.pop();I(a,'grav',12.7,6.2,0,{w:4.4,d:5.6});I(a,'path',5.2,11,0,{d:3.6});I(a,'flow',1.6,9.65,0,{w:3});I(a,'gsal',7.6,-1.9,0);I(a,'bbq',9.9,-4.2,0);
 b.walls.push(newWall(0,3.6,10,3.6),newWall(5,0,5,3.6),newWall(4,3.6,4,9),newWall(7.2,3.6,7.2,9));
 O(b,0,'win',2.4);O(b,0,'win',7.6);O(b,1,'win',1.8);O(b,1,'small',6);O(b,2,'win',8);O(b,2,'win',4.2);O(b,3,'win',3);
 O(b,4,'door',4.46);O(b,4,'door',6.2);O(b,6,'door',.55);O(b,7,'door',1.3);
 lab(b,2,1.8,'Chambre 1','oak','#dce6ee');lab(b,7,1.8,'Chambre 2','oak','#efe0cf');lab(b,2,6,'Chambre parentale','dark');lab(b,5.6,4.2,'Palier','oak');lab(b,8.6,6,'Salle de bain','terr');Object.assign(b.labels.at(-1),{wt:'zel',wh:2,wc:'#a9cfd0'});
 I(b,'bed1',.6,1.15,0);I(b,'desk',3.9,.48+.05,0,{w:1.3});I(b,'ward',1.9,3.2,P,{w:1.6});I(b,'bed2',8.7,1.4,P/2);I(b,'ward',5.4,1.9,-P/2,{w:1.6});
 I(b,'bed2',1.15,6.2,-P/2);I(b,'night',.33,5.1,-P/2);I(b,'night',.33,7.3,-P/2);I(b,'ward',2.6,4,0,{w:1.4});a.items;I(b,'chest',3.68,7,P/2);
 I(b,'bath',9.02,8.5,P);I(b,'basin',9.63,7.35,P/2);I(b,'wc',7.6,7,-P/2);I(b,'shower',9.2,4.15,0);I(b,'plant',6.8,8.4);return p}
// --- géométrie ---
const hyp=Math.hypot,wl=w=>hyp(w.x2-w.x1,w.y2-w.y1);
function proj(p,w){const L=wl(w)||1e-9,ux=(w.x2-w.x1)/L,uy=(w.y2-w.y1)/L,t=(p.x-w.x1)*ux+(p.y-w.y1)*uy,c=Math.max(0,Math.min(L,t)),x=w.x1+ux*c,y=w.y1+uy*c;return{t:c,x,y,dist:hyp(p.x-x,p.y-y),side:(p.x-w.x1)*-uy+(p.y-w.y1)*ux}}
const inPoly=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)r=!r}return r};
function splits(f){return f.walls.map(w=>{const L=wl(w),s=[0,L];for(const o of f.walls){if(o===w)continue;for(const p of[{x:o.x1,y:o.y1},{x:o.x2,y:o.y2}]){const q=proj(p,w);if(q.dist<.03)s.push(q.t)}
 const d=(w.x2-w.x1)*(o.y2-o.y1)-(w.y2-w.y1)*(o.x2-o.x1);if(Math.abs(d)>1e-9){const t=((o.x1-w.x1)*(o.y2-o.y1)-(o.y1-w.y1)*(o.x2-o.x1))/d,u=((o.x1-w.x1)*(w.y2-w.y1)-(o.y1-w.y1)*(w.x2-w.x1))/d;if(t>0&&t<1&&u>0&&u<1)s.push(t*L)}}
 s.sort((a,b)=>a-b);return s.filter((v,i)=>!i||v-s[i-1]>.02)})}
function analyse(f){const N=[],node=(x,y)=>{let i=N.findIndex(n=>hyp(n.x-x,n.y-y)<.035);if(i<0){i=N.length;N.push({x,y,e:[]})}return i},E=new Map;
 const sp=splits(f);f.walls.forEach((w,k)=>{const L=wl(w);if(L<.02)return;for(let i=1;i<sp[k].length;i++){const P=t=>node(w.x1+(w.x2-w.x1)*t/L,w.y1+(w.y2-w.y1)*t/L),a=P(sp[k][i-1]),b=P(sp[k][i]);if(a!==b)E.set(Math.min(a,b)+'_'+Math.max(a,b),[a,b,w.t])}});
 let go=true;while(go){go=false;const g={};for(const[a,b]of E.values()){g[a]=(g[a]||0)+1;g[b]=(g[b]||0)+1}for(const[k,[a,b]]of E)if(g[a]<2||g[b]<2){E.delete(k);go=true}}
 const H=[];for(const[a,b,t]of E.values()){H.push({a,b,t},{a:b,b:a,t})}
 for(const h of H){h.g=Math.atan2(N[h.b].y-N[h.a].y,N[h.b].x-N[h.a].x);N[h.a].e.push(h)}N.forEach(n=>n.e.sort((p,q)=>p.g-q.g));
 const rooms=[],outs=[];for(const h0 of H){if(h0.u)continue;const pts=[],es=[];let h=h0;while(!h.u){h.u=1;pts.push({x:N[h.a].x,y:N[h.a].y});es.push(h);const r=N[h.b].e,i=r.findIndex(q=>q.b===h.a);h=r[(i-1+r.length)%r.length]}
  let A=0,per=0,cor=0,ip=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];A+=p.x*q.y-q.x*p.y;per+=hyp(q.x-p.x,q.y-p.y)*es[i].t/2;const e=es[i],g=es[(i-1+es.length)%es.length];const sn=Math.sin(e.g-g.g);cor+=e.t*g.t/4*sn;ip+=hyp(q.x-p.x,q.y-p.y)-(e.t+g.t)/2*sn});A/=2;
  if(A>.05)rooms.push({pts,area:Math.max(0,A-per+cor),per:Math.max(0,ip)});else if(A<-.05)outs.push(pts.reverse())}
 for(const r of rooms){r.label=f.labels.find(l=>inPoly(l.x,l.y,r.pts));let bx=0,by=0,best=-1;const xs=r.pts.map(p=>p.x),ys=r.pts.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  for(let i=1;i<10;i++)for(let j=1;j<10;j++){const x=x0+(x1-x0)*i/10,y=y0+(y1-y0)*j/10;if(!inPoly(x,y,r.pts))continue;let d=9e9;r.pts.forEach((p,k)=>{const q=r.pts[(k+1)%r.pts.length];d=Math.min(d,proj({x,y},{x1:p.x,y1:p.y,x2:q.x,y2:q.y}).dist)});d-=hyp(x-(x0+x1)/2,y-(y0+y1)/2)*.02;if(d>best){best=d;bx=x;by=y}}r.cx=bx;r.cy=by}
 return{rooms,outs,sp}}
const roomAt=(A,x,y)=>A.rooms.find(r=>inPoly(x,y,r.pts));
// Découpe un niveau en cases à angles droits: q = case du toit, b = 1 voisin de même niveau, 2 = étage au-dessus.
const ortho=P=>P.every((p,i)=>{const q=P[(i+1)%P.length];return Math.abs(p.x-q.x)<.03||Math.abs(p.y-q.y)<.03});
function cells(all,isIn,isTall,isSame){const u=k=>{const o=[];for(const v of all.flat().map(p=>p[k]).sort((a,b)=>a-b))if(!o.length||v-o.at(-1)>.03)o.push(v);return o},X=u('x'),Y=u('y'),nx=X.length-1,ny=Y.length-1,q=[],b=[];for(let i=0;i<nx;i++){q.push([]);b.push([]);for(let j=0;j<ny;j++){const x=(X[i]+X[i+1])/2,y=(Y[j]+Y[j+1])/2,t=isTall(x,y),n=!t&&isIn(x,y);q[i].push(n);b[i].push(t?2:!n&&isSame(x,y)?1:0)}}
 const at=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny,Q=(i,j)=>at(i,j)&&q[i][j],B=(i,j)=>at(i,j)?b[i][j]:0,E=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(q[i][j])for(const[di,dj,x1,y1,x2,y2]of[[-1,0,X[i],Y[j],X[i],Y[j+1]],[1,0,X[i+1],Y[j],X[i+1],Y[j+1]],[0,-1,X[i],Y[j],X[i+1],Y[j]],[0,1,X[i],Y[j+1],X[i+1],Y[j+1]]])if(!Q(i+di,j+dj))E.push({x1,y1,x2,y2,nx:di,ny:dj,k:B(i+di,j+dj)});
 const full=(a,c,m,n)=>{if(a<0||m<0||c>nx||n>ny)return false;for(let i=a;i<c;i++)for(let j=m;j<n;j++)if(!q[i][j])return false;return true},R=[],C=[];const side=(f,n)=>{let k=0;for(let i=0;i<n;i++)k=Math.max(k,f(i));return k};
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(q[i][j])C.push([X[i],Y[j],X[i+1],Y[j+1]]);
 if(nx<=24&&ny<=24)for(let a=0;a<nx;a++)for(let c=a+1;c<=nx;c++)for(let m=0;m<ny;m++)for(let n=m+1;n<=ny;n++)if(full(a,c,m,n)&&!full(a-1,c,m,n)&&!full(a,c+1,m,n)&&!full(a,c,m-1,n)&&!full(a,c,m,n+1))R.push({x0:X[a],x1:X[c],y0:Y[m],y1:Y[n],w:side(i=>B(a-1,m+i),n-m),e:side(i=>B(c,m+i),n-m),n:side(i=>B(a+i,m-1),c-a),s:side(i=>B(a+i,n),c-a)});
 return{R,E,C}}
// Quantités par pièce: sol, murs déduits des ouvertures, plinthes.
function metre(f){const A=analyse(f);return A.rooms.map(r=>{const l=r.label,wh=l?.wt?Math.min(l.wh||f.h,f.h):0;let op=0,dw=0,hab=r.per*wh;for(const o of f.ops){const w=f.walls.find(z=>z.id===o.wall),L=w&&wl(w);if(!L)continue;const ux=(w.x2-w.x1)/L,uy=(w.y2-w.y1)/L,x=w.x1+ux*o.pos,y=w.y1+uy*o.pos,e=w.t/2+.05;if(inPoly(x-uy*e,y+ux*e,r.pts)||inPoly(x+uy*e,y-ux*e,r.pts)){op+=o.w*Math.min(o.h,f.h-o.s);hab-=o.w*Math.max(0,Math.min(o.s+o.h,wh)-o.s);if(o.s<.1)dw+=o.w}}
 return{name:r.label?.name||'Pièce',mat:MATS[r.label?.mat||'oak'],sol:r.area,murs:Math.max(0,r.per*f.h-op-(hab=Math.max(0,hab))),pl:Math.max(0,r.per-dw),hab,r}})}
