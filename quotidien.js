// Objets du quotidien, tailles courantes, objets accrochés ou posés, vue de face du mur.
const M_='Télé et multimédia',N_='Entrée',H_='Ménage et rangement',A_='Animaux',Y_='Enfants',SCR='#15181c',TOWEL='#7fa394';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)),frame=(x,y,w,h,z,c)=>[[x,y,z,w,h,.02,DARK],[x,y+.03,z+.011,w-.06,h-.06,.004,'#f3efe6'],[x,y+.07,z+.014,w-.14,h-.14,.004,c]];
Object.assign(CAT,{
tvw:['TV accrochée au mur',M_,1.23,.06,.71,SCR,1,(w,d,h,c)=>[[0,h*.25,-d/2+.015,w*.4,h*.45,.03,DARK],[0,0,.012,w,h,d-.03,'#2a2e33'],[0,.012,d/2,w-.02,h-.026,.006,c]],.75],
tvs:['TV sur pied',M_,1.23,.26,.78,SCR,0,(w,d,h,c)=>[[0,.07,0,w,h-.07,.04,'#2a2e33'],[0,.082,.021,w-.02,h-.095,.006,c],...[-1,1].map(s=>[s*w*.36,0,0,.03,.08,d,DARK])]],
tvb:['Meuble TV bas',M_,1.6,.4,.48,WOOD,1,(w,d,h,c)=>[...legs(w,d,.1,DARK),[0,.1,0,w,h-.1,d-.02,c],...door(3,w,d-.02,.13,h-.17,c)]],
tvh:['Meuble TV suspendu',M_,1.6,.38,.32,WOOD,1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],...door(3,w,d-.02,.03,h-.06,c)],.3],
sbar:['Barre de son',M_,.95,.1,.07,'#22252a',1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r']],.52],
spk:['Enceinte colonne',M_,.22,.3,1,'#22252a',0,(w,d,h,c)=>[[0,0,0,w,h,d,c],...[.55,.72,.87].map(y=>[0,h*y,d/2,w*.6,w*.6,.012,'#4d555c'])]],
spk2:['Enceinte connectée',M_,.12,.12,.17,'#4d555c',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'c'],[0,h,0,w*.8,.004,d*.8,'#5ad1ff','c']]],
box:['Box internet',M_,.24,.16,.05,W,0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,h*.4,d/2,.03,.006,.004,'#3f9b57']]],
gconsole:['Console de jeux',M_,.32,.26,.07,'#22252a',0,(w,d,h,c)=>[[0,0,0,w,h,d,c],[w*.1,h,.03,.15,.03,.09,W,'r']]],
mon:["Écran d'ordinateur",M_,.61,.2,.48,SCR,0,(w,d,h,c)=>[[0,0,0,.24,.012,d,DARK],[0,0,-.03,.05,h*.5,.03,DARK],[0,h*.25,0,w,h*.75,.03,c]]],
laptop:['Ordinateur portable',M_,.34,.25,.23,MET,0,(w,d,h,c)=>[[0,0,0,w,.016,d,c],[0,.017,-.02,w-.05,.002,d*.45,DARK],[0,.016,-d/2+.01,w,h-.016,.01,c],[0,.026,-d/2+.017,w-.02,h-.036,.003,SCR]]],
print:['Imprimante',M_,.43,.36,.19,'#e4e4e0',0,(w,d,h,c)=>[[0,0,-.03,w,h,d-.06,c,'r'],[0,.05,d/2-.05,w*.7,.02,.12,W],[-w*.3,h,.05,.1,.004,.06,SCR]]],
vp:['Vidéoprojecteur au plafond',M_,.32,.28,.22,W,0,(w,d,h,c)=>[[0,.1,0,.04,h-.1,.04,DARK],[0,0,0,w,.1,d,c,'r'],[w*.25,.02,d/2,.06,.06,.012,SCR]]],
ecr:['Écran de projection',M_,2.2,.1,1.5,W,1,(w,d,h,c)=>[[0,h-.09,0,w+.08,.09,d,W],[0,.02,.01,w-.04,h-.1,.008,'#fbfbf9'],[0,0,.01,w,.025,.02,DARK]],.75],
pat:['Patères',N_,.8,.08,.14,WOOD,1,(w,d,h,c)=>[[0,.03,-d/2+.012,w,.09,.024,c],...many(5,i=>[-w/2+w/5*(i+.5),.02,.01,.02,.03,d-.03,DARK])],1.65],
pat2:['Patères avec manteaux',N_,.9,.24,1.15,WOOD,1,(w,d,h,c)=>[[0,h-.12,-d/2+.012,w,.1,.024,c],...['#41566b','#8c3b32','#c9b28e'].map((k,i)=>[(i-1)*w*.31,i*.13,0,w*.27,h-.16-i*.13,d-.06,k,'r'])],.62],
pman:['Porte-manteau sur pied',N_,.45,.45,1.75,WOOD,0,(w,d,h,c)=>[cyl(0,0,0,.05,h,c),cyl(0,0,0,w*.85,.03,c),...[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>[x*w*.25,h-.12,z*d*.25,x?w*.4:.025,.025,z?d*.4:.025,c]),[w*.24,.75,0,.16,h-.88,.32,'#41566b','r']]],
chau:['Meuble à chaussures',N_,.8,.25,1.1,'#ece8e0',1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],...many(3,i=>[0,.04+i*(h-.06)/3,d/2,w-.03,(h-.06)/3-.02,.02,c])]],
para:['Porte-parapluies',N_,.24,.24,.55,DARK,0,(w,d,h,c)=>[[0,0,0,w,h*.8,d,c,'c'],cyl(.04,.1,0,.05,h*1.4,'#2f5d7c'),cyl(-.05,.1,.03,.05,h*1.3,'#8c3b32')]],
pail:['Paillasson',N_,.75,.45,.015,'#8d7550',0,(w,d,h,c)=>[[0,0,0,w,h,d,'#5e4c33'],[0,.001,0,w-.08,h,d-.08,c]]],
cles:['Boîte à clés',N_,.22,.07,.28,WOOD,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,.02,d/2,w-.04,h-.04,.006,'#f3efe6']],1.35],
visio:['Interphone vidéo',N_,.2,.03,.14,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[-.02,.03,d/2,w*.6,h-.05,.004,SCR]],1.4],
vali:['Valise',N_,.45,.27,.7,'#2d7fb8',0,(w,d,h,c)=>[[0,.04,0,w,h-.16,d,c,'r'],[-.1,h-.12,-d*.3,.02,.12,.02,MET],[.1,h-.12,-d*.3,.02,.12,.02,MET],[0,h-.02,-d*.3,.22,.02,.02,DARK],...[-1,1].map(s=>[s*w*.38,0,0,.04,.05,d*.8,DARK])]],
amer:['Réfrigérateur américain',K_,.91,.73,1.78,'#b9bec4',1,(w,d,h,c)=>[[0,0,0,w,h,d-.04,c],...[-1,1].flatMap(s=>[[s*w/4,.03,d/2-.01,w/2-.01,h-.05,.03,c],[s*.04,h*.35,d/2+.02,.02,h*.4,.03,DARK]]),[-w/4,h*.55,d/2+.008,.2,.3,.006,SCR]]],
cave:['Cave à vin',K_,.6,.58,.85,'#22252a',1,(w,d,h,c)=>[[0,0,0,w,h,d-.03,c],[0,.06,d/2-.012,w-.06,h-.1,.01,'#3a2a2e'],...many(5,i=>[0,.12+i*(h-.2)/5,d/2-.004,w-.1,.015,.008,WOOD]),[w/2-.04,h*.3,d/2+.015,.02,h*.4,.02,MET]]],
cred:['Crédence',K_,1.8,.015,.55,'#dfe8e4',1,(w,d,h,c)=>[[0,0,0,w,h,d,c]],.9],
barm:['Barre à ustensiles',K_,.7,.07,.32,MET,1,(w,d,h,c)=>[[0,h-.03,0,w,.018,.018,c],...many(6,i=>[-w/2+w/6*(i+.5),.03+i%3*.04,0,.03,h-.07-i%3*.04,.012,[MET,WOOD,DARK][i%3]])],1.3],
kett:['Bouilloire',K_,.21,.16,.24,MET,0,(w,d,h,c)=>[[-.02,0,0,.15,h-.02,.15,c,'c'],[-.02,h-.02,0,.1,.02,.1,DARK,'c'],[w/2-.025,.05,0,.02,h-.08,.03,DARK]]],
toast:['Grille-pain',K_,.29,.18,.19,'#b8322b',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],...[-1,1].map(s=>[0,h-.004,s*.035,w*.7,.008,.028,'#17191c'])]],
robot:['Robot de cuisine',K_,.22,.34,.36,'#e8dfcc',0,(w,d,h,c)=>[[0,0,0,w,.05,d,c,'r'],[0,.05,-d*.35,w*.6,h-.15,.1,c,'r'],[0,h-.13,0,w*.7,.13,d,c,'r'],[0,.05,d*.18,.19,.14,.19,MET,'c']]],
airf:['Friteuse sans huile',K_,.28,.34,.32,'#22252a',0,(w,d,h,c)=>[[0,0,0,w,h,d-.04,c,'r'],[0,.04,d/2-.02,w*.7,h*.45,.02,'#3a4047'],[0,.12,d/2+.015,.12,.03,.05,MET],[0,h*.68,d/2-.02,w*.5,.05,.008,'#5ad1ff']]],
vais:['Vaisselle',K_,.35,.28,.14,W,0,(w,d,h,c)=>[...many(5,i=>[-.06,i*.014,0,.23,.01,.23,c,'c']),...[[.12,.06],[.12,-.05]].map(([x,z])=>cyl(x,0,z,.08,.1,'#5a8a87'))]],
cut:['Planche et couteaux',K_,.42,.28,.24,WOOD,0,(w,d,h,c)=>[[-.05,0,.02,w*.75,.02,d-.04,c],[w/2-.06,0,-.05,.1,.17,.14,DARK],...many(3,i=>[w/2-.09+i*.03,.17,-.05,.015,h-.17,.02,'#17191c'])]],
poub:['Poubelle',K_,.3,.3,.65,MET,0,(w,d,h,c)=>[[0,0,0,w,h-.05,d,c,'c'],[0,h-.05,0,w+.01,.05,d+.01,DARK,'c'],[0,.01,d/2,.09,.02,.05,DARK]]],
tri:['Bacs de tri',K_,.75,.32,.55,'#4d555c',0,(w,d,h,c)=>['#e0b13e','#3f9b57','#7d848b'].flatMap((k,i)=>[[(i-1)*w/3,0,0,w/3-.015,h-.06,d,c],[(i-1)*w/3,h-.06,0,w/3-.01,.06,d+.01,k]])],
fontn:['Fontaine à eau',K_,.32,.34,1.15,W,0,(w,d,h,c)=>[[0,0,0,w,h*.7,d,c],[0,h*.5,d/2,w*.7,.18,.01,DARK],[0,h*.7,0,.26,h*.3,.26,WAT,'c']]],
port:['Portant à vêtements',C_,1.1,.45,1.6,DARK,0,(w,d,h,c)=>[...[-1,1].flatMap(s=>[[s*w/2,0,0,.03,h,.03,c],[s*w/2,0,0,.03,.03,d,c]]),[0,h-.03,0,w,.03,.03,c],...many(9,i=>[-w*.4+i*w*.1,h-.95-(i%3)*.08,0,.045,.9+(i%3)*.08,d*.85,['#41566b','#c9b28e','#8c3b32','#e8e4da','#5f7d6a'][i%5]])]],
coffr:['Bout de lit coffre',C_,1.3,.45,.45,'#c9b28e',0,(w,d,h,c)=>[[0,0,0,w,h-.1,d,c,'r'],[0,h-.12,0,w+.02,.12,d+.02,c,'r']]],
tetel:['Tête de lit',C_,1.7,.09,1.15,'#7d93a8',1,(w,d,h,c)=>many(4,i=>[-w/2+w/4*(i+.5),0,0,w/4-.01,h,d,c,'r'])],
psych:['Miroir sur pied',C_,.5,.4,1.65,WOOD,0,(w,d,h,c)=>[[0,.05,0,w,h-.05,.03,c],[0,.08,.016,w-.06,h-.11,.004,'mirror'],...[-1,1].map(s=>[s*w*.42,0,0,.03,.05,d,c])]],
reve:['Réveil',C_,.14,.06,.09,'#22252a',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,.02,d/2,w*.75,h*.5,.004,'#5ad1ff']]],
pser:['Porte-serviettes',B_,.6,.08,.6,MET,1,(w,d,h,c)=>[[0,h-.03,0,w,.02,.02,c],...[-1,1].map(s=>[s*w/2,h-.03,-.02,.02,.02,d-.03,c]),[-w*.12,0,.01,w*.6,h-.01,.035,TOWEL,'r']],.75],
pap:['Papier toilette',B_,.15,.12,.12,W,1,(w,d,h,c)=>[[0,h-.02,-.01,w,.015,d-.02,MET],[0,0,.01,w-.03,.1,.1,c,'w']],.65],
armp:['Armoire de toilette',B_,.8,.15,.7,W,1,(w,d,h,c)=>[[0,0,0,w,h,d-.01,c],...[-1,1].map(s=>[s*w/4,.01,d/2,w/2-.01,h-.02,.008,'mirror'])],1.2],
appui:["Barre d'appui",B_,.6,.08,.04,MET,1,(w,d,h,c)=>[[0,0,.02,w,.035,.035,c],...[-1,1].map(s=>[s*(w/2-.02),0,-.01,.05,.04,d-.02,c])],.8],
shair:['Sèche-cheveux mural',B_,.12,.14,.3,W,1,(w,d,h,c)=>[[0,.12,-.03,w,h-.12,d-.06,c,'r'],[0,0,.03,.05,h*.8,.05,DARK]],1.4],
bros:['Brosse WC',B_,.11,.11,.4,MET,0,(w,d,h,c)=>[[0,0,0,w,.14,d,c,'c'],cyl(0,.14,0,.015,h-.14,DARK)]],
pese:['Pèse-personne',B_,.3,.3,.03,'#22252a',0,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,h,-d*.3,.09,.002,.04,'#5ad1ff']]],
tapb:['Tapis de bain',B_,.8,.5,.02,'#dfeae6',0,(w,d,h,c)=>[[0,0,0,w,h,d,c]]],
bidet:['Bidet',B_,.37,.55,.4,W,1,(w,d,h,c)=>[[0,0,0,w*.6,h*.7,d*.8,c,'r'],[0,h*.6,0,w,h*.4,d,c,'r'],[0,h-.004,.03,w*.65,.006,d*.55,WAT,'c'],[0,h,-d/2+.08,.03,.1,.05,MET]]],
savon:['Savon et brosses à dents',B_,.22,.1,.2,'#5a8a87',0,(w,d,h,c)=>[cyl(-.06,0,0,.07,.13,c),cyl(-.06,.13,0,.015,.04,MET),cyl(.06,0,0,.07,.1,W),[.05,.08,0,.01,h-.08,.01,'#c0392b'],[.075,.08,0,.01,h-.09,.01,'#2d7fb8']]],
aspi:['Aspirateur balai mural',H_,.25,.2,1.15,'#8a5aa8',1,(w,d,h,c)=>[[0,.02,0,w,.07,.14,DARK],cyl(0,.08,0,.035,h-.35,MET),[0,h-.3,.02,.11,.2,d*.75,c,'r'],[0,h-.12,0,.04,.12,.12,DARK]],.12],
raspi:['Robot aspirateur',H_,.35,.35,.09,'#22252a',0,(w,d,h,c)=>[[0,.01,0,w,h-.02,d,c,'c'],[0,h-.01,-.03,.09,.02,.09,MET,'c']]],
repas:['Table à repasser',H_,1.25,.4,.9,'#8fb0c9',0,(w,d,h,c)=>[[0,h-.04,0,w,.04,d,c,'r'],...[-1,1].map(s=>[s*w*.28,0,0,.03,h-.04,.03,MET]),...[-1,1].map(s=>[s*w*.28,0,0,.03,.03,d,MET]),[w*.34,h,0,.24,.13,.11,'#2d7fb8','r']]],
etend:['Étendoir à linge',H_,1.7,.55,1,W,0,(w,d,h,c)=>[...many(7,i=>[0,h-.02,-d/2+i*d/6,w,.012,.012,c]),...[-1,1].flatMap(s=>[[s*w*.3,0,-d*.4,.02,h,.02,c],[s*w*.3,0,d*.4,.02,h,.02,c]]),...['#e8dfcc','#2f5d7c','#c96f4a'].map((k,i)=>[(i-1)*w*.28,h-.55,(i-1)*d/3,w*.22,.54,.015,k])]],
balai:['Placard à balais',H_,.6,.4,1.95,'#ece8e0',1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],...door(1,w,d-.02,.05,h-.08,c),[w/2-.06,h*.45,d/2+.02,.015,.16,.02,DARK]]],
seau:['Seau et serpillière',H_,.32,.32,1.3,'#2d7fb8',0,(w,d,h,c)=>[[0,0,0,w,.28,d,c,'c'],cyl(.05,.1,0,.025,h-.1,WOOD)]],
escab:['Escabeau',H_,.45,.7,1.2,MET,0,(w,d,h,c)=>[...[-1,1].flatMap(s=>[[s*w/2,0,d*.38,.03,h*.5,.05,c],[s*w/2,h*.4,d*.1,.03,h*.6,.05,c],[s*w/2,0,-d*.4,.03,h*.95,.03,c]]),...many(4,i=>[0,.25+i*.27,d*.36-i*.13,w,.03,.12,DARK])]],
cais:['Boîte de rangement',H_,.6,.4,.33,'#c9dbe6',0,(w,d,h,c)=>[[0,0,0,w,h-.03,d,c,'r'],[0,h-.04,0,w+.01,.04,d+.01,'#2d7fb8']]],
cart:['Cartons',H_,.7,.5,.8,'#c2a878',0,(w,d,h,c)=>[[0,0,0,w,h*.5,d,c],[.04,h*.5,0,w*.7,h*.5,d*.8,'#b3986a'],[0,h*.25,d/2,.08,h*.25,.004,'#e2d3b2']]],
venti:['Ventilateur sur pied',H_,.42,.4,1.25,W,0,(w,d,h,c)=>[[0,0,0,w*.8,.03,d*.8,c,'c'],cyl(0,0,0,.03,h-.25,c),[0,h-w,.06,w,w,.012,MET],[0,h-w*.62,.02,.1,.1,.14,c,'r']]],
cust:['Placard sur mesure',H_,1,.6,2.4,'#ece8e0',1,(w,d,h,c)=>[[0,0,0,w,h,d-.02,c],...door(Math.max(1,Math.round(w/.6)),w,d-.02,.05,h-.08,c)]],
custs:['Étagères sur mesure',H_,1,.35,2.2,WOOD,1,(w,d,h,c)=>{const n=Math.max(1,Math.round(h/.38)),m=Math.max(1,Math.round(w/.9));return[...many(m+1,i=>[-w/2+.012+i*(w-.024)/m,0,0,.024,h,d,c]),...many(n+1,i=>[0,i*(h-.024)/n,0,w,.024,d,c]),[0,0,-d/2+.005,w,h,.01,c]]}],
custb:['Bloc sur mesure',H_,1,.6,.9,'#d8d2c4',0,(w,d,h,c)=>[[0,0,0,w,h,d,c]]],
mirr:['Miroir rond',D_,.7,.04,.7,MET,1,(w,d,h)=>many(24,i=>{const y=(i+.5)/24*2-1,k=Math.sqrt(1-y*y);return[0,i*h/24,0,w*k,h/24+.001,d*.6,'mirror']}),1.1],
cad3:['Trio de cadres',D_,1.3,.03,.5,'#c96f4a',1,(w,d,h,c)=>[c,'#2f5d7c','#466b4f'].flatMap((k,i)=>frame((i-1)*w/3,0,w/3-.06,h,-d/2+.012,k)),1.35],
cadr:['Cadre photo',D_,.15,.08,.2,WOOD,0,(w,d,h,c)=>[[0,0,0,w,h,.015,c],[0,.02,.008,w-.04,h-.04,.004,'#c9d8dd'],[0,0,-.03,.02,h*.6,.02,DARK]]],
wbd:['Tableau blanc',O_,1.2,.04,.8,W,1,(w,d,h,c)=>[[0,0,0,w,h,d*.5,MET],[0,.02,d*.26,w-.04,h-.04,.004,c],[0,0,.02,w*.5,.015,.06,MET]],.95],
boug:['Bougies',D_,.25,.12,.16,'#f1e6cf',0,(w,d,h,c)=>[[0,0,0,w,.012,d,DARK],cyl(-.07,.012,0,.06,h-.03,c),cyl(0,.012,.01,.06,h*.6,c),cyl(.07,.012,0,.06,h*.4,c),cyl(-.07,h-.02,0,.012,.02,'#ff9a45')]],
aqua:['Aquarium',D_,.8,.35,.45,WAT,0,(w,d,h,c)=>[[0,0,0,w,.03,d,DARK],[0,.03,0,w-.01,h-.09,d-.01,c],[0,h-.06,0,w,.06,d,DARK],...[-.25,.05,.28].map((x,i)=>[x*w,.03,d/2-.02,.07,h*(.3+i*.12),.05,'#4d7f3f','t'])]],
guit:['Guitare',O_,.38,.3,1.05,'#b9703a',0,(w,d,h,c)=>[[0,.05,0,w,.28,.1,c,'r'],[0,.3,0,w*.75,.2,.1,c,'r'],[0,.45,.03,.05,h-.5,.03,'#4a3222'],[0,h-.12,.03,.08,.12,.02,'#4a3222'],[0,.24,.052,.1,.1,.004,'#17191c'],[0,0,-.05,.22,.05,d-.05,DARK]]],
sapin:['Sapin de Noël',D_,1.1,1.1,2,'#2f6b43',0,(w,d,h,c)=>[cyl(0,0,0,.09,.25,'#6b4e31'),...many(4,i=>[0,.18+i*h*.19,0,w*(1-i*.23),h*.34,d*(1-i*.23),c,'p']),[0,h-.09,0,.1,.1,.1,'#e6b93f','s'],...many(18,i=>{const y=.3+i/18*(h-.6),q=w/2*(1-(y-.1)/h)*.88,a=i*2.4;return[Math.cos(a)*q,y,Math.sin(a)*q,.07,.07,.07,['#c0392b','#e6b93f','#e8ecef'][i%3],'s']})]],
parav:['Paravent',D_,1.5,.3,1.7,WOOD,0,(w,d,h,c)=>many(3,i=>[(i-1)*w/3,0,i%2?.06:-.06,w/3-.01,h,.03,c])],
plsus:['Plante suspendue',D_,.4,.4,.9,GRN,0,(w,d,h,c)=>[cyl(0,.4,0,.01,h-.4,DARK),[0,.25,0,.22,.18,.22,'#e9e4d9','c'],[0,0,0,w,.5,d,c,'t']]],
cale:['Calendrier',D_,.3,.012,.42,W,1,(w,d,h,c)=>[[0,0,0,w,h,d*.5,c],[0,h*.5,d*.3,w-.02,h*.48,.003,'#2f5d7c'],...many(4,i=>[0,.03+i*.045,d*.3,w-.05,.02,.002,'#c9ccd0'])],1.4],
fum:['Détecteur de fumée',Q_,.12,.12,.04,W,0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'c'],[.03,-.002,0,.008,.004,.008,'#c0392b','c']]],
vmc:['Bouche VMC',Q_,.16,.16,.04,W,0,(w,d,h,c)=>[[0,.02,0,w,.02,d,c,'c'],[0,0,0,w*.6,.02,d*.6,c,'c']]],
vpla:['Ventilateur de plafond',Q_,1.2,1.2,.35,WOOD,0,(w,d,h,c)=>[cyl(0,.1,0,.03,h-.1,DARK),[0,.02,0,.2,.1,.2,DARK,'c'],[0,.07,0,w,.012,.13,c],[0,.07,0,.13,.012,d,c],[0,-.02,0,.16,.05,.16,'#fff3d6','c']]],
therm:['Thermostat',Q_,.09,.025,.09,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,.02,d/2,w*.6,h*.5,.003,SCR]],1.35],
rj:['Prise réseau et TV',Q_,.15,.015,.08,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],...[-1,1].map(s=>[s*.035,.025,d/2,.025,.025,.004,DARK])],.25],
plug2:['Double prise',Q_,.15,.015,.08,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],...[-1,1].map(s=>[s*.036,.018,.005,.045,.045,.012,'#d9d9d6','c'])],.25],
cam:['Caméra',Q_,.08,.12,.08,W,1,(w,d,h,c)=>[[0,.01,-.03,.03,.03,d-.06,c],[0,0,.03,w,h*.8,.06,c,'r'],[0,.02,d/2,.03,.03,.004,SCR]],2.2],
chaud:['Chaudière murale',Q_,.45,.35,.75,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c],[0,.05,d/2,w*.5,.08,.006,'#4d555c'],...[-.12,-.04,.04,.12].map(x=>cyl(x,-.18,0,.018,.18,'#b0623a')),cyl(0,h,-.02,.1,.2,W)],1.2],
borev:['Borne voiture électrique',G_,.25,.12,.4,W,1,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,h*.6,d/2,.1,.02,.004,'#3f9b57'],[0,-.2,.02,.03,.3,.03,DARK]],1.1],
echel:['Échelle au mur',G_,2.4,.1,.4,MET,1,(w,d,h,c)=>[[0,0,0,w,.05,.04,c],[0,h-.05,0,w,.05,.04,c],...many(8,i=>[-w/2+w/8*(i+.5),.04,0,.03,h-.08,.03,c])],1.4],
velom:['Vélo accroché au mur',G_,1.75,.3,1,'#b8322b',1,(w,d,h,c)=>[...[-1,1].flatMap(s=>many(12,i=>{const a=i*Math.PI/6;return[s*.55+Math.cos(a)*.31,.31+Math.sin(a)*.31,0,.17,.05,.04,'#1b1d20']})),[0,.62,0,.75,.05,.04,c],[-.05,.35,0,.7,.05,.04,c],[-.2,.35,0,.04,.5,.04,c],[.42,.35,0,.04,.55,.04,c],[-.2,.85,0,.26,.05,.12,DARK,'r'],[.42,.9,0,.04,.04,d,DARK],[0,.68,-d/4,.08,.05,d/2,DARK]],.95],
bidon:['Poubelle à roulettes',G_,.58,.74,1.07,'#3a4047',0,(w,d,h,c)=>[[0,.08,0,w*.92,h-.16,d*.88,c],[0,h-.08,0,w,.08,d,'#e0b13e'],...[-1,1].map(s=>[s*w*.42,0,-d*.35,.06,.2,.2,DARK,'w'])]],
hchai:['Chaise haute',Y_,.55,.6,1,WOOD,0,(w,d,h,c)=>[...legs(w,d,.55,c,.03),[0,.55,0,w*.7,.05,d*.6,W,'r'],[0,.6,-d*.28,w*.7,h-.6,.05,W,'r'],[0,.72,d*.22,w*.85,.03,.25,W,'r']]],
lang:['Table à langer',Y_,.8,.7,.95,W,1,(w,d,h,c)=>[[0,0,0,w,h-.12,d,c],...many(3,i=>[0,.04+i*.26,d/2,w-.04,.24,.02,c]),[0,h-.12,0,w-.04,.08,d-.04,'#c9dbe6','r'],...[-1,1].map(s=>[s*(w/2-.01),h-.12,0,.02,.12,d,c])]],
pous:['Poussette',Y_,.6,.95,1.05,'#41566b',0,(w,d,h,c)=>[...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[a*w*.42,0,b*d*.34,.05,.24,.24,DARK,'w']),[0,.38,.05,w*.7,.2,d*.6,c,'r'],[0,.55,-.12,w*.72,.32,d*.35,c,'r'],[0,h-.04,-d*.45,w*.8,.03,.03,DARK],...[-1,1].map(s=>[s*w*.38,.35,-d*.3,.025,h-.38,.025,MET])]],
parcb:['Parc bébé',Y_,1,1,.75,WOOD,0,(w,d,h,c)=>[[0,.08,0,w-.04,.06,d-.04,'#dfe9ec','r'],...[-1,1].flatMap(s=>[[0,h-.04,s*d/2,w,.04,.03,c],[s*w/2,h-.04,0,.03,.04,d,c],...many(9,i=>[-w/2+i*w/8,0,s*d/2,.018,h-.03,.018,c]),...many(9,i=>[s*w/2,0,-d/2+i*d/8,.018,h-.03,.018,c])])]],
tipi:['Tipi',Y_,1.2,1.2,1.6,'#efe6d6',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'p'],[0,.02,0,w*.8,.06,d*.8,'#c98a9b','c']]],
deske:['Bureau enfant',Y_,.8,.5,.55,WOOD,1,(w,d,h,c)=>[[0,h-.03,0,w,.03,d,c],...legs(w,d,h-.03,W)]],
trot:['Trottinette',Y_,.4,.9,.95,'#2d7fb8',0,(w,d,h,c)=>[[0,.09,-.05,.13,.03,d*.6,c],[0,.08,d*.36,.03,h-.08,.03,MET],[0,h-.03,d*.36,w,.03,.03,DARK],...[-1,1].map(s=>[0,0,s*d*.38,.03,.16,.16,DARK,'w'])]],
pdog:['Panier du chien',A_,.8,.6,.2,'#9a8d7a',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,h-.09,.03,w-.2,.1,d-.18,'#e8dfcc','r']]],
gam:['Gamelles',A_,.42,.22,.08,MET,0,(w,d,h,c)=>[[0,0,0,w,.01,d,'#4d555c'],...[-1,1].flatMap(s=>[cyl(s*.1,.01,0,.17,h-.01,c),cyl(s*.1,h-.012,0,.14,.014,s<0?WAT:'#7b5233')])]],
liti:['Litière',A_,.4,.55,.42,'#7d93a8',0,(w,d,h,c)=>[[0,0,0,w,h,d,c,'r'],[0,.12,d/2,w*.55,.2,.01,'#22252a']]],
cat:['Arbre à chat',A_,.6,.5,1.5,'#cfc0a5',0,(w,d,h,c)=>[[0,0,0,w,.05,d,c],[0,.05,0,w*.7,.3,d*.75,c,'r'],[0,.12,d*.38,.17,.17,.01,'#22252a'],...[-1,1].map(s=>cyl(s*w*.28,.05,-d*.2,.08,h-(s<0?.12:.6),'#b69a68')),[-w*.15,h-.07,-d*.1,w*.65,.07,d*.7,c,'r'],[w*.2,h-.57,-d*.05,w*.55,.05,d*.6,c,'r']]],
nich:['Niche',A_,.9,1,.9,WOOD,0,(w,d,h,c)=>[[0,0,0,w,h*.75,d,c],[0,h*.75,0,w+.12,.06,d+.12,'#454d57'],[0,.04,d/2,w*.4,h*.5,.012,'#22252a']]],
cage:['Cage à oiseaux',A_,.45,.35,.6,MET,0,(w,d,h,c)=>[[0,0,0,w,.08,d,'#5a8a87'],[0,h-.02,0,w,.02,d,c],...many(9,i=>[-w/2+.01+i*(w-.02)/8,.08,d/2-.01,.006,h-.1,.006,c]),...many(9,i=>[-w/2+.01+i*(w-.02)/8,.08,-d/2+.01,.006,h-.1,.006,c]),[0,.25,0,.07,.09,.12,'#e0b13e','r']]],
frou:['Fauteuil roulant',Q_,.65,1.05,.95,'#22252a',0,(w,d,h,c)=>[...[-1,1].flatMap(s=>[[s*w*.46,0,-.12,.04,.6,.6,DARK,'w'],[s*w*.35,0,d*.35,.04,.18,.18,DARK,'w'],[s*w*.38,.66,-.05,.05,.04,.35,c]]),[0,.45,0,w*.68,.06,.45,c,'r'],[0,.5,-.24,w*.68,h-.5,.05,c,'r'],[0,.1,d*.42,w*.5,.02,.16,MET]]],
parso:['Parasol',E_,2.7,2.7,2.5,'#e9dcc0',0,(w,d,h,c)=>[cyl(0,0,0,.05,h-.05,'#8a6a45'),cyl(0,0,0,.5,.08,'#6d7378'),[0,h-.45,0,w,.45,d,c,'p']]],
hamac:['Hamac',E_,3,1,1.2,'#c96f4a',0,(w,d,h,c)=>[...[-1,1].flatMap(s=>[[s*w*.46,0,0,.07,h,.07,WOOD],[s*w*.4,0,0,.07,.07,d,WOOD]]),[0,0,0,w*.85,.07,.07,WOOD],...many(9,i=>[(i-4)*w*.09,.42+((i-4)/4)**2*(h-.5),0,w*.1,.04,d*.75,c,'r'])]],
jardi:['Jardinière de fenêtre',E_,1,.22,.4,'#a65f3a',1,(w,d,h,c)=>[[0,0,0,w,.18,d,c],...many(Math.max(3,Math.min(12,Math.round(w*6))),i=>{const n=Math.max(3,Math.min(12,Math.round(w*6)));return[-w/2+w/n*(i+.5),.14,0,.2,h-.14,.2,i%2?'#4d7f3f':'#c0392b','t']})],.7],
tobog:['Toboggan',E_,.6,2.2,1.5,'#e0b13e',0,(w,d,h,c)=>[...many(10,i=>[0,.15+(h-.45)*(1-i/9),-d*.25+i*d*.075,w*.8,.05,d*.085,c]),...[-1,1].map(s=>[s*w*.4,0,-d*.36,.05,h,.05,'#2d7fb8']),...many(4,i=>[0,.2+i*.25,-d*.42,w*.8,.04,.05,'#2d7fb8'])]],
baske:['Panier de basket',E_,1.1,.9,3.05,DARK,0,(w,d,h,c)=>[[0,0,-d*.3,.6,.15,.5,c],cyl(0,0,-d*.3,.09,h-.3,c),[0,h-.75,-d*.1,w,.75,.03,W],[0,h-.62,d*.2,.45,.02,.45,'#d9822b','c']]],
robt:['Robot tondeuse',E_,.45,.6,.25,'#3a4047',0,(w,d,h,c)=>[[0,.04,0,w,h-.04,d,c,'r'],...[-1,1].map(s=>[s*w*.45,0,-d*.25,.06,.2,.2,DARK,'w'])]],
});
for(const k of['vp','fum','vmc','vpla','plsus'])CEIL.add(k);LAMPS.add('vpla');
const HANG=new Set(Object.keys(CAT).filter(k=>CAT[k][6]&&CAT[k][8]>0)),
TOP=new Set(['coff','micro','fruit','books','vase','desk2','tvs','spk2','box','gconsole','mon','laptop','print','kett','toast','robot','airf','vais','cut','reve','savon','cadr','boug','aqua','cage','cais']),
SURF={low:1,lowr:1,cons:1,tv:.48,tvb:1,tvh:1,table:1,round:1,buff:1,bench:1,bar:1,set:.75,base:1,sink:1,hob:1,isl:1,corn:1,dish:1,wash:1,dry:1,cave:1,night:1,chest:1,desk:1,deske:1,game:1,vanity:.76,basin:1,bas2:1,etab:.9,stool:1,pouf:1,fire:1,wshelf:.035,chau:1,custb:1,cust:1,custs:1,coffr:1,fridge:1,amer:1,lang:1,bcol:1,shelf:1},
SYN={tvw:'tele television ecran murale',tvs:'tele television',tv:'tele television',tvb:'tele',tvh:'tele',mon:'pc',gconsole:'playstation xbox switch jeu video',box:'wifi routeur',amer:'frigo',fridge:'frigo congelateur',wash:'machine a laver',up:'placard',cust:'placard dressing',vali:'bagage',lin:'linge',plug:'electricite courant',plug2:'electricite courant',rj:'internet ethernet antenne',raspi:'menage',cat:'griffoir',poub:'dechets',tri:'dechets',chaud:'gaz chauffage',rad:'chauffage',clim:'climatiseur',sapin:'fete',borev:'recharge'};
// --- tailles courantes ---
const inch=i=>({w:Math.round(i*22.14)/1000,h:Math.round(i*12.45+20)/1000}),Z=(...a)=>Object.fromEntries(a.map(([n,w,d,h])=>[n,{...(w&&{w}),...(d&&{d}),...(h&&{h})}])),wid=(...a)=>Object.fromEntries(a.map(x=>[Math.round(x*100)+' cm',{w:x}])),
TVI=[24,32,40,43,50,55,65,75,85,98],TVK=new Set(['tvw','tvs']);
const SIZES={
bed2:Z(['Matelas 140 × 190',1.4,1.95],['Matelas 140 × 200',1.4,2.05],['Matelas 160 × 200',1.6,2.05],['Matelas 180 × 200',1.8,2.05],['Matelas 200 × 200',2,2.05]),bed1:Z(['Enfant 70 × 140',.7,1.45,.7],['Matelas 80 × 200',.8,2.05],['Matelas 90 × 190',.9,1.95],['Matelas 90 × 200',.9,2.05],['Matelas 120 × 190',1.2,1.95]),
sofa:Z(['2 places',1.6,.9],['3 places',2.1,.95],['4 places',2.5,1]),ang:Z(['Petit angle',2.2,1.6],['Angle moyen',2.7,2.1],['Grand angle',3.2,2.4]),
table:Z(['4 personnes',1.2,.8],['6 personnes',1.6,.9],['8 personnes',2,1],['10 personnes',2.4,1]),round:Z(['2 personnes',.8,.8],['4 personnes',1.1,1.1],['6 personnes',1.4,1.4]),
low:Z(['90 × 50 cm',.9,.5],['110 × 60 cm',1.1,.6],['130 × 70 cm',1.3,.7]),desk:Z(['100 × 60 cm',1,.6],['120 × 60 cm',1.2,.6],['140 × 70 cm',1.4,.7],['160 × 80 cm',1.6,.8]),
rug:Z(['120 × 170 cm',1.7,1.2],['160 × 230 cm',2.3,1.6],['200 × 290 cm',2.9,2],['240 × 340 cm',3.4,2.4]),rugr:Z(['Ø 120 cm',1.2,1.2],['Ø 160 cm',1.6,1.6],['Ø 200 cm',2,2]),
fridge:Z(['Sous plan',.55,.58,.85],['Combiné 60 cm',.6,.65,1.85],['Combiné 60 cm haut',.6,.67,2.03],['Combiné 70 cm',.7,.7,1.85]),base:wid(.3,.4,.6,.8,1,1.2),up:wid(.3,.4,.6,.8,1,1.2),sink:wid(.6,.8,1,1.2),hob:wid(.6,.7,.9),hood:wid(.6,.7,.9),dish:wid(.45,.6),
bath:Z(['150 × 70 cm',1.5,.7],['160 × 70 cm',1.6,.7],['170 × 75 cm',1.7,.75],['180 × 80 cm',1.8,.8]),shower:Z(['80 × 80 cm',.8,.8],['90 × 90 cm',.9,.9],['120 × 80 cm',1.2,.8],['120 × 90 cm',1.2,.9],['140 × 90 cm',1.4,.9]),ital:Z(['120 × 90 cm',1.2,.9],['140 × 90 cm',1.4,.9],['160 × 100 cm',1.6,1]),basin:wid(.4,.6,.8,1),bas2:wid(1.2,1.4,1.6),
ward:wid(1,1.5,1.8,2,2.5,3),cust:wid(.6,.8,1,1.2,1.8,2.4),shelf:wid(.4,.8,1,1.2),wshelf:wid(.4,.6,.8,1,1.2),chest:wid(.8,1,1.2,1.6),tvb:wid(1.2,1.4,1.6,1.8,2,2.4),tvh:wid(1.2,1.4,1.6,1.8,2,2.4),tv:wid(1.2,1.4,1.6,1.8,2),
art:Z(['A4, 21 × 30 cm',.21,0,.3],['30 × 40 cm',.3,0,.4],['50 × 70 cm',.5,0,.7],['70 × 100 cm',.7,0,1],['Paysage 100 × 70 cm',1,0,.7],['Paysage 140 × 100 cm',1.4,0,1]),mir:Z(['40 × 60 cm',.4,0,.6],['60 × 80 cm',.6,0,.8],['70 × 140 cm',.7,0,1.4],['80 × 180 cm',.8,0,1.8]),
rad:Z(['60 × 60 cm',.6,0,.6],['90 × 60 cm',.9,0,.6],['120 × 60 cm',1.2,0,.6],['Vertical 45 × 180 cm',.45,0,1.8]),mon:Z(['24 pouces',.54,0,.44],['27 pouces',.61,0,.48],['32 pouces',.71,0,.54],['34 pouces large',.82,0,.46]),
car:Z(['Citadine',1.75,3.9,1.45],['Compacte',1.8,4.3,1.45],['Familiale',1.85,4.7,1.5],['SUV',1.9,4.6,1.68]),pool:Z(['4 × 2 m',4,2],['6 × 3 m',6,3],['8 × 4 m',8,4],['10 × 5 m',10,5])};
for(const k of TVK)SIZES[k]=Object.fromEntries(TVI.map(i=>[i+' pouces',(z=>({w:z.w,h:r2_(z.h+(k==='tvs'?.07:0))}))(inch(i))]));
function r2_(v){return Math.round(v*1000)/1000}
const cm=v=>(Math.round(v*1000)/10).toLocaleString('fr-FR'),same=(it,s)=>Object.entries(s).every(([k,v])=>Math.abs(it[k]-v)<.006);
// --- poser sur, accrocher à, emporter avec ---
const loc=(it,p)=>{const c=Math.cos(it.r),n=Math.sin(it.r),X=p.x-it.x,Y=p.y-it.y;return{x:X*c+Y*n,y:-X*n+Y*c}},surf=it=>(it.z||0)+(SURF[it.type]===1?it.h:SURF[it.type]),on=(it,p,e=.02)=>{const l=loc(it,p);return Math.abs(l.x)<it.w/2+e&&Math.abs(l.y)<it.d/2+e};
const topAt=it=>F().items.reduce((m,o)=>o.id!==it.id&&SURF[o.type]&&on(o,it)?Math.max(m,surf(o)):m,0);
let RID=null;addEventListener('pointerdown',()=>RID=null,true);
const riders=it=>SURF[it.type]?F().items.filter(o=>o!==it&&TOP.has(o.type)&&Math.abs((o.z||0)-surf(it))<.035&&on(it,o)):[];
function ride(it,f,keep){const L=keep&&RID?.id===it.id?RID.L:riders(it);if(keep)RID={id:it.id,L};const q=L.map(o=>({o,l:loc(it,o)})),r=it.r,s=SURF[it.type]?surf(it):0;f();const c=Math.cos(it.r),n=Math.sin(it.r),dz=SURF[it.type]?surf(it)-s:0;for(const{o,l}of q){o.x=r2(it.x+l.x*c-l.y*n);o.y=r2(it.y+l.x*n+l.y*c);o.r+=it.r-r;o.z=r2_((o.z||0)+dz);if(V3.ok)V3.moveItem(o)}}
function placeItem(it,x,y,free){ride(it,()=>{placeRaw(it,x,y,free);if(TOP.has(it.type)&&!free)it.z=r2_(topAt(it))},1)}
function contact(it){for(const w of F().walls){const c=proj(it,w),L=wl(w);if(!L||c.t<=0||c.t>=L||Math.abs(c.dist-w.t/2-it.d/2-.01)>.06)continue;const dx=(it.x-c.x)/c.dist,dy=(it.y-c.y)/c.dist;if(dx*-Math.sin(it.r)+dy*Math.cos(it.r)>.95)return{w,c}}return null}
const attached=w=>F().items.filter(i=>CAT[i.type][6]&&contact(i)?.w===w).flatMap(i=>[i,...riders(i)]).map(o=>({o,x:o.x,y:o.y}));
// distance jusqu'au mur suivant dans une direction, à partir du bord de l'objet
function gapTo(it,dx,dy,half){let b=null;for(const w of F().walls){const ex=w.x2-w.x1,ey=w.y2-w.y1,D=dx*ey-dy*ex,L=wl(w);if(!L||Math.abs(D/L)<1e-4)continue;const t=((w.x1-it.x)*ey-(w.y1-it.y)*ex)/D,u=((w.x1-it.x)*dy-(w.y1-it.y)*dx)/D;if(t<=0||u<-1e-6||u>1+1e-6)continue;const q=t-w.t/2/Math.max(.2,Math.abs(D/L))-half;if(b===null||q<b)b=q}return b}
function sides(it){const c=Math.cos(it.r),n=Math.sin(it.r);return{g:gapTo(it,-c,-n,it.w/2),d:gapTo(it,c,n,it.w/2),a:gapTo(it,-n,c,it.d/2),b:gapTo(it,n,-c,it.d/2)}}
function setDims(it,s){ride(it,()=>{const d=it.d,h=it.h;Object.assign(it,s);if(CAT[it.type][6]&&s.d){it.x=r2_(it.x-Math.sin(it.r)*(s.d-d)/2);it.y=r2_(it.y+Math.cos(it.r)*(s.d-d)/2)}if(it.type==='tvw'&&s.h)it.z=Math.max(0,r2_((it.z||0)+(h-s.h)/2));if(CEIL.has(it.type)&&s.h)it.z=r2_((it.z||0)+h-s.h)})}
// --- réglages ---
let ratio=false;
const ncm=(l,v,set,mi=0,ma=3000)=>num(l+' (cm)',Math.round(v*1000)/10,x=>set(r2_(x/100)),mi,ma,.5);
function sizeFields(it,set){const B=[],S=SIZES[it.type];if(S){const k=el('select'),cur=Object.keys(S).find(n=>same(it,S[n]));k.append(el('option',{value:'',textContent:cur?'':'Sur mesure',selected:!cur,hidden:!!cur}));for(const n in S)k.append(el('option',{value:n,textContent:n,selected:n===cur}));k.onchange=()=>k.value&&set(S[k.value]);B.push(fld(TVK.has(it.type)?'Taille de la TV':'Taille courante',k))}
 const one=k=>v=>set(ratio&&it.type!=='stair'?Object.fromEntries(['w','d','h'].map(q=>[q,q===k?v:r2_(it[q]*v/it[k])])):{[k]:v});
 B.push(ncm('Largeur',it.w,one('w'),1),ncm('Profondeur',it.d,one('d'),1));if(it.type!=='stair')B.push(ncm('Hauteur',it.h,one('h'),1,1500),chk('Garder les proportions',ratio,v=>{ratio=v}));return B}
const nameOf=it=>it.n||CAT[it.type][0];
function itemPanel(B,o){const T=CAT[o.type],glue=T[6],ct=glue&&contact(o),g=sides(o),mv=(dx,dy)=>{snap();ride(o,()=>{o.x=r2_(o.x+dx);o.y=r2_(o.y+dy)});changed()},c=Math.cos(o.r),n=Math.sin(o.r);
 B.push(h(nameOf(o),'h2'),h('Dimensions'),...sizeFields(o,s=>{snap();setDims(o,s);changed()}));
 const G=[];if(ct&&!ct.w.arc)G.push(elevation(o,ct));else if(ct)G.push(note('Accroché à un mur arrondi. Règle sa hauteur ci-dessous et glisse-le sur le plan.'));else if(HANG.has(o.type))G.push(note('Cet objet s’accroche à un mur. Glisse-le près d’un mur pour le fixer.'));
 if(o.type!=='stair'){const sz=v=>{snap();ride(o,()=>{o.z=v});changed()};G.push(ncm(HANG.has(o.type)?'Bas de l’objet au sol':'Distance du sol',o.z||0,sz,0,1000));if(HANG.has(o.type))G.push(ncm('Haut de l’objet au sol',(o.z||0)+o.h,v=>sz(Math.max(0,r2_(v-o.h))),0,1000))}
 const D=(l,v,dx,dy)=>v!==null&&v>-.02&&v<40&&G.push(ncm(l,Math.max(0,v),x=>mv(dx*(v-x),dy*(v-x)),0,4000));D('Mur à gauche',g.g,-c,-n);D('Mur à droite',g.d,c,n);if(!ct){D('Mur devant',g.a,-n,c);D('Mur derrière',g.b,n,-c)}
 B.push(h('Position'),...G);if(TOP.has(o.type)){const u=F().items.find(i=>i!==o&&SURF[i.type]&&on(i,o)&&Math.abs(surf(i)-(o.z||0))<.035);B.push(note(u?'Posé sur : '+nameOf(u)+'. Il le suit quand tu le déplaces.':'Glisse-le sur une table ou un meuble, il se pose dessus tout seul.'))}
 B.push(num('Angle (°)',((o.r*180/Math.PI)%360+360)%360,v=>{snap();ride(o,()=>{o.r=v*Math.PI/180});changed()},0,360,1),o.mdl?null:col('Couleur',o.c.length===7?o.c:'#ffffff',setv(o,'c')),txt('Nom',nameOf(o),v=>setv(o,'n')(v===T[0]?undefined:v)),
 row(btn('Tourner de 90°',()=>{snap();ride(o,()=>{o.r+=Math.PI/2});changed()}),btn('Dupliquer',dup),btn('Supprimer',del,'d')),row(btn('Garder dans mes meubles',()=>{snap();const m=P.mine??=[];m.push({type:o.type,n:nameOf(o),w:o.w,d:o.d,h:o.h,c:o.c,mdl:o.mdl,z:HANG.has(o.type)?o.z:undefined});if(m.length>40)m.shift();changed();toast('« '+nameOf(o)+' » est dans Meubles, rayon Mes meubles.')})));
 if(glue)B.push(note('Il se colle au mur le plus proche quand tu le glisses. Maintiens Alt pour le placer librement.'))}
// --- vue de face du mur ---
function front(g,it,k){if(it.mdl){const M=mdlGet(it.mdl);if(M){g.drawImage(M.front,-it.w/2,-it.h,it.w,it.h);return}}for(const[x,y,z,w,h,d,c,s]of parts(it).sort((a,b)=>a[2]+a[5]/2-b[2]-b[5]/2)){g.fillStyle=c==='mirror'?'#bcd3df':c==='glass'?'#bfe0ee66':c;g.beginPath();if('ts'.includes(s||'-'))g.ellipse(x,-(y+h/2),w/2,h/2,0,0,7);else if(s==='p'){g.moveTo(x-w/2,-y);g.lineTo(x,-y-h);g.lineTo(x+w/2,-y)}else g.rect(x-w/2,-y-h,w,h);g.fill();g.lineWidth=.6/k;g.strokeStyle='#10233d55';g.stroke()}}
function elevation(it,ct){const f=F(),w=ct.w,L=wl(w),b={x:it.x,y:it.y,r:it.r},c=Math.cos(b.r),n=Math.sin(b.r),dir=((w.x2-w.x1)*c+(w.y2-w.y1)*n)/L>0?1:-1,s=sides(it),l0=dir>0?ct.c.t:L-ct.c.t,gl=Math.max(0,Math.min(s.g??1e9,l0-it.w/2)),gr=Math.max(0,Math.min(s.d??1e9,L-l0-it.w/2)),tot=gl+it.w+gr,u0=-it.w/2-gl;
 const W=290,k=Math.min((W-8)/tot,200/f.h),Hh=Math.round(f.h*k)+26,ox=(W-tot*k)/2,cv=el('canvas',{className:'elev'}),dp=Math.min(2,devicePixelRatio||1);cv.width=W*dp;cv.height=Hh*dp;cv.style.aspectRatio=W+'/'+Hh;cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','Vue de face du mur. Glisse l’objet, ou utilise les flèches du clavier pour le déplacer de 1 cm.');
 const X=p=>loc(b,p).x-u0,back=-it.d/2,others=f.items.filter(o=>{if(o===it||CEIL.has(o.type))return false;const q=loc(b,o),x=q.x-u0;return Math.cos(o.r-b.r)>.9&&Math.abs(q.y-o.d/2-back)<.2&&x>-.05&&x<tot+.05||TOP.has(o.type)&&q.y>back&&q.y<back+.7&&x>0&&x<tot}).sort((a,z)=>loc(b,z).y-loc(b,a).y>0?-1:1);
 const ops=f.ops.filter(o=>o.wall===w.id).map(o=>{const t=dir>0?o.pos:L-o.pos;return{x:t-l0+it.w/2+gl,o}}),warn=el('p',{className:'note warn',role:'status'});let guide=null;
 const paintE=()=>{const g=cv.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,Hh);g.save();g.translate(ox,f.h*k+4);g.scale(k,k);g.fillStyle='#f3f0ea';g.fillRect(0,-f.h,tot,f.h);g.lineWidth=1.5/k;g.strokeStyle='#10233d';g.strokeRect(0,-f.h,tot,f.h);g.beginPath();g.rect(0,-f.h,tot,f.h);g.clip();
  for(const{x,o}of ops){g.fillStyle=['win','bay','small'].includes(o.type)?'#cfe6f1':'#fff';g.fillRect(x-o.w/2,-o.s-o.h,o.w,o.h);g.strokeRect(x-o.w/2,-o.s-o.h,o.w,o.h)}
  for(const o of[...others,it]){g.save();g.translate(X(o),-(o.z||0));if(o!==it)g.globalAlpha=.55;front(g,o,k);if(o===it){g.lineWidth=2.5/k;g.strokeStyle='#d97800';g.strokeRect(-o.w/2,-o.h,o.w,o.h)}g.restore()}
  const x=X(it),z=it.z||0;g.strokeStyle='#d97800';g.lineWidth=1.2/k;g.setLineDash([4/k,3/k]);g.beginPath();if(z>.05){g.moveTo(x,0);g.lineTo(x,-z)}g.moveTo(0,-z-it.h/2);g.lineTo(x-it.w/2,-z-it.h/2);g.moveTo(x+it.w/2,-z-it.h/2);g.lineTo(tot,-z-it.h/2);if(guide!==null){g.moveTo(guide,0);g.lineTo(guide,-f.h)}g.stroke();g.restore();
  const t=(q,a,y,al='center')=>{g.font='600 12px Barlow,sans-serif';g.textAlign=al;g.textBaseline='middle';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(q,a,y);g.fillStyle='#a85a00';g.fillText(q,a,y)},yy=f.h*k+4-(z+it.h/2)*k;if(z>.12)t(cm(z),ox+x*k,f.h*k+4-z*k/2);if(x-it.w/2>.15)t(cm(x-it.w/2),ox+(x-it.w/2)*k/2,yy);if(tot-x-it.w/2>.15)t(cm(tot-x-it.w/2),ox+(tot+x+it.w/2)*k/2,yy);g.fillStyle='#53657c';g.font='12px Barlow,sans-serif';g.textAlign='center';g.fillText('Mur vu de face, en cm. Glisse l’objet.',W/2,Hh-9);
  const hitO=ops.find(({x:a,o})=>Math.abs(a-x)<(o.w+it.w)/2-.01&&z<o.s+o.h-.01&&z+it.h>o.s+.01&&!['cur','store'].includes(it.type)),hi=z+it.h>f.h+.005;warn.textContent=hitO?'Attention, il passe devant : '+OPS[hitO.o.type].n.toLowerCase()+'.':hi?'Attention, il dépasse le plafond.':'';warn.hidden=!warn.textContent};
 const go=(x,z)=>{x=Math.max(it.w/2,Math.min(tot-it.w/2,x));if(tot<it.w)x=tot/2;const q=x+u0;ride(it,()=>{it.x=r2_(b.x+q*c);it.y=r2_(b.y+q*n);if(HANG.has(it.type))it.z=r2_(Math.max(0,Math.min(Math.max(0,f.h-it.h),z)))},1);if(V3.ok)V3.moveItem(it);draw();paintE()};
 let dr=null;const at=e=>{const r=cv.getBoundingClientRect(),q=W/r.width;return{x:((e.clientX-r.left)*q-ox)/k,z:(f.h*k+4-(e.clientY-r.top)*q)/k}};
 cv.onpointerdown=e=>{const p=at(e),x=X(it),z=it.z||0,m=10/k;if(Math.abs(p.x-x)<it.w/2+m&&p.z>z-m&&p.z<z+it.h+m){cv.setPointerCapture(e.pointerId);dr={dx:x-p.x,dz:z-p.z,s:0};e.preventDefault()}else{const o=[...others].reverse().find(o=>Math.abs(p.x-X(o))<o.w/2&&p.z>(o.z||0)&&p.z<(o.z||0)+o.h);if(o)select({k:'item',id:o.id})}};
 cv.onpointermove=e=>{if(!dr)return;if(!dr.s){snap();dr.s=1}const p=at(e);let x=Math.round((p.x+dr.dx)*100)/100,z=Math.round((p.z+dr.dz)*100)/100;guide=null;if(!e.altKey)for(const q of[...others.map(X),tot/2])if(Math.abs(q-x)<5/k){x=q;guide=q;break}go(x,z)};
 cv.onpointerup=cv.onpointercancel=()=>{const s=dr?.s;dr=null;guide=null;if(s)changed();else paintE()};
 cv.onkeydown=e=>{const v={ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,.01],ArrowDown:[0,-.01]}[e.key];if(!v)return;e.preventDefault();e.stopPropagation();snap();go(X(it)+v[0],(it.z||0)+v[1]);changed();document.querySelector('.elev')?.focus()};
 paintE();return el('div',{className:'elw'},cv,warn)}
// --- catalogue ---
let rayon='Salon',pOpen=false;
function cataloguePanel(B){const n=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),s=el('input',{id:'q',type:'search',placeholder:'Chercher parmi '+(Object.keys(CAT).length-6+LIB.length)+' objets',value:q}),box=el('div'),pre=el('details',{className:'prep',open:pOpen,ontoggle:()=>{pOpen=pre.open}}),chips=el('select');s.setAttribute('aria-label','Chercher un meuble');chips.onchange=()=>{rayon=chips.value;q=s.value='';list()};
 const mine=P.mine||[],all=[...(mine.length?['Mes meubles']:[]),RY,...new Set(Object.values(CAT).map(c=>c[1]).filter(c=>c!=='Structure'&&c!==IMP)),'Structure'];if(!all.includes(rayon))rayon='Salon';
 const cur_=()=>newItem(ptype.item,0,0,0,ptype.o),mark=()=>{for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.k===(ptype.m??ptype.item))};
 const prep=()=>{const it=cur_(),set=z=>{ptype.o={...ptype.o,...z};prep()};pre.replaceChildren(el('summary',{textContent:nameOf(it)+', '+[it.w,it.d,it.h].map(cm).join(' × ')+' cm'}),...sizeFields(it,set),...(HANG.has(it.type)?[ncm('Bas de l’objet au sol',it.z||0,v=>set({z:v}),0,1000)]:[]),note(HANG.has(it.type)?'Clique ensuite près d’un mur sur le plan pour l’accrocher.':TOP.has(it.type)?'Clique ensuite sur un meuble pour le poser dessus.':'Clique ensuite sur le plan pour le poser.'))};
 const tile=(k,o,m)=>{const it=newItem(k,0,0,0,o),cv=el('canvas',{width:112,height:92}),x=cv.getContext('2d'),fr_=HANG.has(k)||TOP.has(k),z=Math.min(100/it.w,82/(fr_?it.h:it.d));x.translate(56,fr_?46+it.h*z/2:46);x.scale(z,z);if(o?.mdl?.startsWith('lib:'));else if(fr_)front(x,it,z);else{x.lineWidth=1.5/z;x.strokeStyle='#10233d99';itemShape(x,it)}const li=o?.mdl?.startsWith('lib:');const b=el('button',{onclick:()=>{ptype.item=k;ptype.o=o;ptype.m=m;rot=0;mark();prep();pre.open=true;if(phone()){sheet(false);toast('Touche le plan pour poser : '+nameOf(it)+'. Touche-le ensuite pour changer sa taille.')}else $('insp').scrollTop=0}},li?el('img',{src:libFile(o.mdl)+'.webp',alt:'',width:88,height:72,loading:'lazy'}):cv,nameOf(it),el('small',{textContent:cm(it.w)+' × '+cm(fr_&&HANG.has(k)?it.h:it.d)+' cm'}));b.dataset.k=m??k;return b};
 const list=()=>{const out=[],g=ks=>el('div',{className:'cat'},...ks);chips.replaceChildren(...all.map(c=>el('option',{value:c,textContent:c,selected:rayon===c})));
  if(q){const cs={};for(const[k,c]of Object.entries(CAT))if(c[1]!==IMP&&n(q).split(/\s+/).every(w=>n(c[0]+' '+c[1]+' '+(SYN[k]||'')).includes(w)))(cs[c[1]]??=[]).push(k);const m=mine.map((o,i)=>[o,i]).filter(([o])=>n(o.n).includes(n(q)));if(m.length)out.push(h('Mes meubles'),g(m.map(([o,i])=>mineTile(o,i))));const re=LIB.filter(l=>n(q).split(/\s+/).every(w=>n(l[1]+' '+l[6]+' '+RY).includes(w)));if(re.length)out.push(h(RY),g(re.map(libTile)));for(const[c,ks]of Object.entries(cs))out.push(h(c),g(ks.map(k=>tile(k))));if(!out.length)out.push(note('Rien à ce nom. Tu peux prendre « Bloc sur mesure » et lui donner ses vraies dimensions et son nom.'),g([tile('custb')]))}
  else if(rayon===RY)out.push(h(RY),note('De vrais modèles, avec leurs matières. Libres de droits, Poly Haven.'),g(LIB.map(libTile)));else if(rayon==='Mes meubles')out.push(g(mine.map(mineTile)),row(btn('Vider mes meubles',()=>confirmBox('Vider « Mes meubles » ?','Tes '+mine.length+' meubles enregistrés seront enlevés de la liste. Ceux déjà posés restent.','Oui, vider',()=>{snap();delete P.mine;changed()}),'d')));else out.push(h(rayon),g(Object.keys(CAT).filter(k=>CAT[k][1]===rayon).map(k=>tile(k))));box.replaceChildren(...out);mark()};
 const libTile=l=>tile(l[5],{mdl:'lib:'+l[0],n:l[1],w:l[2],d:l[3],h:l[4],c:'#c9c2b4'},'lib:'+l[0]);
 const mineTile=(o,i)=>{const{type,...r}=o;for(const k in r)if(r[k]===undefined||r[k]===null)delete r[k];return tile(type,r,'m'+i)};
 s.oninput=()=>{q=s.value;list()};list();prep();B.push(h('Meubles et objets','h2'),s,fld('Rayon',chips),row(btn('Importer un meuble 3D',()=>$('fmdl').click())),h('À poser'),pre,box)}
