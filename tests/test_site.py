"""Vérifie le site dans un vrai navigateur, avec une fausse connexion Google. Lancer : python tests/test_site.py"""
import base64, http.server, io, json, math, os, struct, sys, threading, traceback, zipfile
from functools import partial
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class Silent(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(Silent, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://localhost:{srv.server_port}/'
SEEN = 'if(!localStorage["amd3-aide"])localStorage["amd3-aide"]=\'{"vu":1,"pas":1}\''
SQUARE = "snap();F().walls.push(...[[0,0,8,0],[8,0,8,6],[8,6,0,6],[0,6,0,0]].map(a=>newWall(...a,.2)));setTool('sel');changed();fit()"

class Page:
    def __init__(self, browser, seen=True, **opt):
        self.ctx = browser.new_context(**{'viewport': {'width': 1360, 'height': 900}, **opt})
        if seen: self.ctx.add_init_script(SEEN)
        self.ctx.route('**/firebase-app-compat.js', lambda r: r.fulfill(path=ROOT + '/tests/faux-firebase.js', content_type='text/javascript'))
        for n in ('auth', 'firestore'):
            self.ctx.route(f'**/firebase-{n}-compat.js', lambda r: r.fulfill(body='', content_type='text/javascript'))
        self.reports = []
        self.ctx.route('https://firestore.googleapis.com/**', lambda r: (self.reports.append((r.request.url, r.request.post_data_json)), r.fulfill(status=200, body='{}')))
        self.errors, self.outside = [], []
        self.p = self.tab()
    def tab(self):
        p = self.ctx.new_page(); p.set_default_timeout(15000)
        p.on('pageerror', lambda e: self.errors.append(str(e)))
        p.on('request', lambda r: self.outside.append(r.url) if r.url.startswith('http') and 'localhost' not in r.url else None)
        p.goto(URL); p.evaluate('V3.N=0'); p.wait_for_timeout(600); return p
    def js(self, s): return self.p.evaluate(s)
    def wait(self, ms=300): self.p.wait_for_timeout(ms)
    def button(self, name, exact=True): return self.p.get_by_role('button', name=name, exact=exact)
    def example(self): self.p.locator('.ex').first.click(); self.wait(900)
    def zero(self, code=SQUARE): self.p.click('#gozero'); self.button('Vide, je dessine').click(); self.p.locator('.kc').first.click(); self.wait(300); self.js(f'()=>{{{code}}}'); self.wait(200)
    def home(self): self.p.click('#tohome'); self.wait(300)
    def delete(self): self.button('Supprimer').click(); self.button('Oui, supprimer').click()
    def cards(self): return self.p.locator('.pc strong').all_inner_texts()
    def login(self): self.p.click('#achome'); self.button('Continuer avec Google').click(); self.wait(1200)
    def logout(self): self.p.click('#achome'); self.button('Me déconnecter').click(); self.wait(900)
    def online(self): return self.js("Object.entries(JSON.parse(localStorage.FB||'{}')).filter(([k])=>k.includes('/projets/')).map(([k,d])=>({name:d.name,del:d.del||0}))")

def catalogue(b):
    g = Page(b)
    assert g.js('Object.keys(CAT).length') >= 226
    assert g.js("Object.keys(CAT).filter(k=>parts(newItem(k,0,0)).some(p=>p.slice(0,6).some(v=>!isFinite(v))||p[3]<=0||p[4]<=0||p[5]<=0))") == []
    for i in range(4):
        g.p.locator('.ex').nth(i).click(); g.wait(700); assert g.js('A2.rooms.length') > 1; g.home()
    assert g.outside == [], 'sans compte, rien ne doit sortir du navigateur'
    return g

def corbeille_sans_compte(b):
    g = Page(b); g.example(); g.home(); assert len(g.cards()) == 1
    g.button('Supprimer').click(); g.p.locator('#ask button', has_text='Annuler').click(); assert len(g.cards()) == 1; g.delete(); g.wait(); assert g.cards() == []
    g.button('Corbeille (1)').click(); g.button('Récupérer').click(); g.wait(); assert len(g.cards()) == 1
    g.p.reload(); g.wait(700); g.p.locator('.pc').first.click(); g.wait(700); assert g.js('F().walls.length') > 4, 'projet récupéré vide'
    g.home(); g.delete(); g.wait(); g.p.reload(); g.wait(700); assert g.cards() == []
    g.js("()=>{const i=index();for(const k in i)i[k].del-=31*864e5;LS.set('amd3-i',i);return purgeOld()}"); g.wait()
    assert g.js("Object.keys(localStorage).filter(k=>k.startsWith('amd3-p-')).length") == 0, 'plus de 30 jours : doit être effacé'
    return g

def corbeille_avec_compte(b):
    g = Page(b); g.example(); g.home(); g.login(); assert g.online()[0]['del'] == 0
    name = g.cards()[0]; g.delete(); g.wait(500); assert g.cards() == [] and g.online()[0]['del'] > 0
    g.logout(); assert not g.p.locator('.pc').count(); g.login()
    assert g.cards() == [], 'un projet supprimé ne doit pas revenir tout seul'
    g.button('Corbeille (1)').click(); g.button('Récupérer').click(); g.wait(600)
    assert g.cards() == [name] and g.online() == [{'name': name, 'del': 0}]
    # supprimé sans réseau, puis connexion revenue
    g.js("FAIL='unavailable'"); g.delete(); g.wait(500); assert g.cards() == [] and g.online()[0]['del'] == 0
    g.js("FAIL=0;syncTrash()"); g.wait(500); assert g.online()[0]['del'] > 0
    g.button('Corbeille (1)').click(); g.button('Effacer').click(); g.button('Oui, effacer').click(); g.wait(500); assert g.online() == []
    return g

def compte(b):
    g = Page(b); g.example(); g.home(); g.p.reload(); g.wait(600); g.login()
    assert len(g.cards()) == 1 and len(g.online()) == 1, 'la maison déjà faite doit suivre à la connexion'
    second = g.tab(); second.wait_for_timeout(500); assert second.locator('.pc').count() == 1; second.close()
    g.logout(); assert g.cards() == []
    g.js("WHO='u2'"); g.login(); assert g.cards() == [], 'une autre personne ne doit rien voir'; g.logout()
    g.js("WHO='u1'"); g.login(); assert len(g.cards()) == 1
    g.p.locator('.pc').first.click(); g.wait(500); g.js("FAIL='resource-exhausted';snap();P.ext='#aabbcc';changed();ST.push()"); g.wait(500)
    assert 'gardé ici' in g.p.inner_text('#stat'); g.js('FAIL=0;ST.retry()'); g.wait(500); assert g.p.inner_text('#stat') == 'Enregistré'
    g.home(); g.p.click('#achome'); g.button('Supprimer mon compte').click(); g.button('Oui, tout supprimer').click(); g.wait(1200)
    assert g.js("Object.keys(JSON.parse(localStorage.FB)).length") == 0
    return g

def meubles(b):
    g = Page(b); g.zero()
    g.js("()=>{const I=(k,x,y,o)=>{const i=newItem(k,0,0,0,o);placeItem(i,x,y);F().items.push(i);return i};snap();I('tvb',3,.4);I('box',2.6,.35);I('tvw',3,.3);changed()}")
    box, tv = g.js("[F().items[1].z,!!contact(F().items[2])]"); assert box == .48 and tv
    g.js("select({k:'item',id:F().items[0].id})"); g.p.get_by_label('Hauteur (cm)').fill('60'); g.p.keyboard.press('Enter'); g.wait(200); assert g.js('F().items[1].z') == .6
    g.js("select({k:'item',id:F().items[2].id})"); g.p.get_by_label('Taille de la TV').select_option('65 pouces'); g.p.get_by_label('Mur à gauche (cm)').fill('100'); g.p.keyboard.press('Enter'); g.wait(200)
    assert abs(g.js('sides(F().items[2]).g') - 1) < .01 and g.p.locator('.elev').count() == 1
    return g

def arrondis(b):
    g = Page(b); g.zero(); area = "A2.rooms.map(r=>r.area)[0]"; flat = g.js(area)
    g.js("select({k:'wall',id:F().walls[1].id})"); g.button('Arrondir ce mur').click(); assert g.js(area) > flat
    g.button('Demi-rond').click(); assert abs(g.js('arcGeo(F().arcs[0]).R') - 3) < .01
    g.js("()=>{snap();const w=F().walls.find(w=>w.arc),o=newOp(w,'win',.05);F().ops.push(o);clampOp(o,w);changed()}"); assert g.js('F().ops.length') == 1
    g.button('Remettre droit').click(); assert abs(g.js(area) - flat) < .01 and g.js('F().ops.length') == 1
    g.js("()=>{newProject(blank());roundRoom({x:0,y:0},{x:5,y:5});changed()}"); assert abs(g.js(area) - 3.1416 * 2.4 ** 2) < .05
    g.js("addFloor()"); assert abs(g.js(area) - 3.1416 * 2.4 ** 2) < .05
    g.js("P.roof.type='hip';changed()"); assert g.js("pdfBlob().then(b=>b.size)") > 50000
    return g

def murs_a_la_souris(b):
    g = Page(b); g.zero()
    x, y = g.js("(()=>{const b=c2.getBoundingClientRect();return[(2-view.x)*view.z+b.left+b.width/2,(0-view.y)*view.z+b.top+b.height/2]})()")
    g.p.mouse.move(x, y); g.p.mouse.down(); g.p.mouse.move(x, y + 40, steps=5); g.p.mouse.up(); g.wait(); assert g.js('F().walls[0].y1') > 0
    g.p.click('#undo'); g.wait(); assert g.js('F().walls[0].y1') == 0
    return g

def aide_et_visite(b):
    for opt in ({}, {'viewport': {'width': 390, 'height': 780}, 'has_touch': True, 'is_mobile': True}):
        g = Page(b, seen=False, **opt); g.p.click('#gozero'); g.button('Vide, je dessine').click(); g.p.locator('.kc').first.click(); g.p.wait_for_selector('#bul')
        for _ in range(7): g.button('Suivant').click(); g.wait(100)
        g.button('Commencer').click(); assert g.p.is_hidden('#tour')
        bad = g.js("AID().flatMap(c=>c[1]).map(([t,,go])=>{try{go();document.querySelectorAll('dialog[open]').forEach(d=>d.close())}catch(e){return t+' '+e}}).filter(Boolean)"); assert bad == [], bad
        assert g.js('document.documentElement.scrollWidth<=innerWidth')
        assert g.errors == [], g.errors
    return g

def plantages(b):
    g = Page(b); g.js("SVTEST=1;setTimeout(()=>{const e=new Error('test');e.stack='Error\\n at '+location.origin+'/app.js:1:1';SV.send('Lecture de \"12 rue des Lilas chez Paul\" impossible https://x.fr/a?b=c',trace(e.stack))})"); g.wait(400)
    assert len(g.reports) == 1; url, body = g.reports[0]; txt = json.dumps(body)
    assert 'Lilas' not in txt and 'b=c' not in txt and set(body['fields']) == {'m', 'w', 'v', 'ecran', 't'}
    g.js("LS.set('amd3-suivi',false);SV.send('autre')"); g.wait(200); assert len(g.reports) == 1, 'refus non respecté'
    return g

def confidentialite(b):
    g = Page(b); g.p.goto(URL + 'confidentialite.html'); t = g.p.inner_text('main')
    assert 'corbeille' in t and 'plantages' in t; assert g.p.request.get(URL + 'vendor/LICENCES.txt').ok
    return g

def compte_par_mail(b):
    g = Page(b); g.example(); g.home(); g.p.click('#achome'); g.wait(300)
    g.p.fill('#amail', 'lea@orange.fr'); g.p.fill('#apass', 'motdepasse1'); g.button('Me connecter').click(); g.wait(); assert 'incorrect' in g.p.inner_text('#amsg')
    assert g.p.input_value('#amail') == 'lea@orange.fr'
    g.button('Créer un compte').click(); g.p.fill('#apass', 'court'); g.button('Créer mon compte').click(); g.wait(); assert '8 caractères' in g.p.inner_text('#amsg')
    g.p.fill('#apass', 'motdepasse1'); g.button('Créer mon compte').click(); g.wait(1200)
    assert 'lea@orange.fr' in g.p.inner_text('#abox') and g.js('localStorage.MAILS') == '1' and len(g.online()) == 1
    g.button('Renvoyer le mail').click(); g.wait(); assert g.js('localStorage.MAILS') == '2'
    g.button('Me déconnecter').click(); g.wait(900); assert g.cards() == []
    g.p.click('#achome'); g.button('Mot de passe oublié').click(); g.wait(); assert 'mail vient de partir' in g.p.inner_text('#amsg')
    g.p.fill('#apass', 'motdepasse1'); g.p.keyboard.press('Enter'); g.wait(1200); assert len(g.cards()) == 1
    g.p.click('#achome'); g.button('Supprimer mon compte').click(); g.p.fill('#dpass', 'faux mot'); g.button('Oui, tout supprimer').click(); g.wait(500)
    assert 'Rien' in g.p.inner_text('#amsg') and len(g.online()) == 1
    g.button('Supprimer mon compte').click(); g.p.fill('#dpass', 'motdepasse1'); g.button('Oui, tout supprimer').click(); g.wait(1200); assert g.online() == []
    return g

DESSIN = """([style])=>{const c=document.createElement('canvas');c.width=1100;c.height=800;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1100,800);
 const M=[[100,100,1000,100],[1000,100,1000,700],[1000,700,100,700],[100,700,100,100],[550,100,550,700],[550,400,1000,400]],T=22;
 const box=([a,b,x,y],t)=>[Math.min(a,x)-t/2,Math.min(b,y)-t/2,Math.abs(x-a)+t,Math.abs(y-b)+t];
 if(style==='creux'){g.fillStyle='#111';M.forEach(m=>g.fillRect(...box(m,T)));g.fillStyle='#fff';M.forEach(m=>g.fillRect(...box(m,T-5)))}else{g.fillStyle=style;M.forEach(m=>g.fillRect(...box(m,T)))}
 const trou=(x,y,w,h)=>{g.fillStyle='#fff';g.fillRect(x,y,w,h)};trou(536,480,28,90);trou(536,200,28,90);
 g.strokeStyle='#777';g.lineWidth=2;g.beginPath();g.arc(550,480,90,0,Math.PI/2);g.stroke();g.fillStyle='#333';g.font='24px sans-serif';g.fillText('Salon 23 m²',250,400);g.fillText('Chambre',720,250);return c.toDataURL('image/png').split(',')[1]}"""

def plan_construit_tout_seul(b):
    for style in ('#111111', 'creux', '#b0566a', '#9a9a9a'):
        g = Page(b); img = base64.b64decode(g.p.evaluate(DESSIN, [style]))
        with g.p.expect_file_chooser() as fc: g.p.click('#goplan')
        fc.value.set_files({'name': 'plan.png', 'mimeType': 'image/png', 'buffer': img})
        g.p.wait_for_function('F().walls.length>0', timeout=20000); g.wait(600)
        assert g.js('A2.rooms.length') == 3, (style, 'pièces', g.js('A2.rooms.length')); assert g.js('!!F().bg')
        g.p.get_by_label('Largeur totale (m)').fill('9.22'); g.p.keyboard.press('Enter'); g.wait(400)
        assert not g.p.locator('#blk').count(), 'pas de blocage sur un plan sain'
        z = g.js('sizeOf(F())'); assert abs(z['w'] - 9.22) < .06 and abs(z['h'] - 6.22) < .15, (style, z); assert g.js('F().walls.length') == 6 and g.js('F().walls.every(w=>w.t>.15&&w.t<.3)'), (style, 'épaisseurs')
        g.button('Revoir la lecture').click(); g.wait(300); assert g.js('tool') == 'scan'; assert g.errors == [], (style, g.errors)
    # photo sans mur : l'image reste, avec une explication
    g.home(); vide = base64.b64decode(g.js("()=>{const c=document.createElement('canvas');c.width=c.height=500;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,500,500);return c.toDataURL().split(',')[1]}"))
    with g.p.expect_file_chooser() as fc: g.p.click('#goplan')
    fc.value.set_files({'name': 'vide.png', 'mimeType': 'image/png', 'buffer': vide}); g.wait(2500)
    assert g.js('F().walls.length') == 0; g.button('Tracer les murs à la main').click(); g.wait(300); assert g.js('!!F().bg')
    return g

CUBE_V = [(x, y, z) for x in (0, 80) for y in (0, 45) for z in (0, 40)]
CUBE_F = [(1, 2, 4, 3), (5, 7, 8, 6), (1, 5, 6, 2), (3, 4, 8, 7), (1, 3, 7, 5), (2, 6, 8, 4)]
OBJ = 'mtllib t.mtl\n' + ''.join('v %g %g %g\n' % v for v in CUBE_V) + 'usemtl bois\n' + ''.join('f ' + ' '.join(map(str, f)) + '\n' for f in CUBE_F)

def glb():
    pos = b''.join(struct.pack('<3f', *(c / 100 for c in CUBE_V[i - 1])) for f in CUBE_F for i in (f[0], f[1], f[2], f[0], f[2], f[3]))
    j = json.dumps({'asset': {'version': '2.0'}, 'scenes': [{'nodes': [0]}], 'nodes': [{'mesh': 0, 'scale': [2, 2, 2]}], 'meshes': [{'primitives': [{'attributes': {'POSITION': 0}, 'material': 0}]}],
        'materials': [{'pbrMetallicRoughness': {'baseColorFactor': [1, 0, 0, 1]}}], 'accessors': [{'bufferView': 0, 'componentType': 5126, 'count': 36, 'type': 'VEC3'}], 'bufferViews': [{'buffer': 0, 'byteLength': len(pos)}], 'buffers': [{'byteLength': len(pos)}]}).encode()
    j += b' ' * (-len(j) % 4)
    return struct.pack('<4sII', b'glTF', 2, 28 + len(j) + len(pos)) + struct.pack('<I4s', len(j), b'JSON') + j + struct.pack('<I4s', len(pos), b'BIN\0') + pos

def stl():
    t = b''.join(struct.pack('<12fH', 0, 0, 0, *CUBE_V[f[0] - 1], *CUBE_V[f[a] - 1], *CUBE_V[f[a + 1] - 1], 0) for f in CUBE_F for a in (1, 2))
    return b'\0' * 80 + struct.pack('<I', 12) + t

def zipper(files):
    o = io.BytesIO()
    with zipfile.ZipFile(o, 'w', zipfile.ZIP_DEFLATED) as z:
        for n, d in files.items(): z.writestr(n, d)
    return o.getvalue()

def import_meuble(b):
    g = Page(b); g.zero(); g.js("setTool('item')")
    def pose(name, data, size, place):
        g.p.set_input_files('#fmdl', {'name': name, 'mimeType': 'application/octet-stream', 'buffer': data}); g.p.wait_for_selector('#imp[open]'); g.wait(300)
        got = [float(g.p.locator('#imp').get_by_label(l).input_value()) for l in ('Largeur', 'Profondeur', 'Hauteur')]
        assert all(abs(a - c) < 1 for a, c in zip(got, size)), (name, got)
        g.p.get_by_label('Comment il se place').select_option(label=place); g.button('Ajouter à mes meubles').click(); g.wait(400); assert not g.p.locator('#imp[open]').count()
    pose('caisse.glb', glb(), (160, 80, 90), 'Au sol, librement')
    pose('caisse.zip', zipper({'t.obj': OBJ, 't.mtl': 'newmtl bois\nKd 0.6 0.4 0.2\n'}), (80, 40, 45), 'Au sol, on peut poser dessus')
    pose('caisse.stl', stl(), (80, 45, 40), 'Accroché au mur')
    g.js("()=>{snap();const m=P.mine[0],{type,...o}=m,i=newItem(type,0,0,0,o);placeItem(i,4,3);F().items.push(i);changed()}"); g.wait(900)
    assert g.js('F().items[0].mdl') and g.js('!!mdlGet(F().items[0].mdl)')
    g.home(); g.button('Dupliquer').click(); g.wait(900); assert g.js('!!mdlGet(F().items[0].mdl)'), 'la copie doit garder le meuble'; g.home(); g.js("removeProject(ST.projects()[0].id)"); g.wait(); g.p.reload(); g.wait(700); g.p.locator('.pc').first.click(); g.wait(1200)
    assert g.js('!!mdlGet(F().items[0].mdl)'), 'le meuble importé doit revenir après rechargement'
    # le meuble suit sur le compte, même dans un navigateur vide
    g.home(); g.login(); g.wait(900); assert g.js("Object.keys(JSON.parse(localStorage.FB)).filter(k=>k.includes('/images/')).length") >= 1
    g.js("()=>{for(const k of Object.keys(localStorage))if(/^amd3-[pmi]/.test(k))localStorage.removeItem(k)}"); g.p.reload(); g.wait(1500); g.p.locator('.pc').first.click(); g.p.wait_for_function('!!mdlGet(F().items[0].mdl)', timeout=8000)
    g.p.set_input_files('#fmdl', {'name': 'x.txt', 'mimeType': 'text/plain', 'buffer': b'bonjour'}); g.wait(400); assert 'Aucun modèle' in g.p.inner_text('#toast')
    return g

def bibliotheque(b):
    g = Page(b); g.zero(); n = g.js('LIB.length'); assert n >= 30
    assert g.p.evaluate("Promise.all(LIB.map(async l=>{const r=await fetch('modeles/'+l[0]+'.json'),i=await fetch('modeles/'+l[0]+'.webp');hydrate(await r.text());return i.ok&&!!CAT[l[5]]})).then(a=>a.every(Boolean))")
    g.js("setTool('item')"); g.p.fill('#q', 'canapé deux'); g.wait(400); g.p.locator('#insp button', has_text='Canapé deux places').first.click(); g.wait(300)
    x, y = g.js("(()=>{const b=c2.getBoundingClientRect();return[(4-view.x)*view.z+b.left+b.width/2,(3-view.y)*view.z+b.top+b.height/2]})()"); g.p.mouse.click(x, y); g.wait(1500)
    assert g.js("F().items[0].mdl") == 'lib:canape2' and g.js("!!mdlGet('lib:canape2')")
    assert g.js("pdfBlob().then(b=>b.size)") > 20000
    return g

SH3D = """<?xml version='1.0'?><home version='7000' name='Chez Zoé.sh3d' wallHeight='250'><level id='a' name='Rez' elevation='0' floorThickness='12' height='250'/><level id='b' name='Étage' elevation='262' floorThickness='12' height='250'/>
<pieceOfFurniture level='a' name='Canapé' catalogId='eTeks#sofa' x='200' y='100' width='190' depth='90' height='80' angle='1.5707964'/><pieceOfFurniture level='a' name='Machin' model='7/t.obj' x='300' y='250' width='80' depth='40' height='45' color='FF00AA00'/>
<doorOrWindow level='a' name='Porte' x='300' y='0' width='90' depth='10' height='205'/><doorOrWindow level='a' name='Fenêtre double' x='600' y='200' elevation='95' width='120' depth='10' height='115'/>
<wall id='1' level='a' xStart='0' yStart='0' xEnd='600' yEnd='0' height='250' thickness='15'/><wall id='2' level='a' xStart='600' yStart='0' xEnd='600' yEnd='400' height='250' thickness='15'/><wall id='3' level='a' xStart='600' yStart='400' xEnd='0' yEnd='400' height='250' thickness='15'/><wall id='4' level='a' xStart='0' yStart='400' xEnd='0' yEnd='0' height='250' thickness='15'/>
<wall id='5' level='b' xStart='0' yStart='0' xEnd='600' yEnd='0' height='250' thickness='15' arcExtent='1.5'/><room level='a' name='Salon'><point x='8' y='8'/><point x='592' y='8'/><point x='592' y='392'/><point x='8' y='392'/></room></home>"""
DXF = '0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n' + ''.join('0\nLINE\n8\n0\n10\n%d\n20\n%d\n11\n%d\n21\n%d\n' % l for l in ((0, 0, 8000, 0), (8000, 0, 8000, 6000), (8000, 6000, 0, 6000), (0, 6000, 0, 0))) + '0\nENDSEC\n0\nEOF\n'

def types_de_lieux(b):
    g = Page(b); kinds = g.js('Object.keys(KIND)'); assert len(kinds) >= 10
    for i, k in enumerate(kinds):
        g.p.click('#gozero'); g.p.locator('.kc').nth(i).click(); g.wait(500); r = g.js("({k:P.kind,n:A2.rooms.length,l:P.floors[0].labels.length,i:F().items.length,h:F().h,d:F().ops.every(o=>F().walls.some(w=>w.id===o.wall))})")
        assert r['k'] == k and r['d'] and (k == 'autre' or r['i'] > 5), r
        if k not in ('autre', 'maison'): assert r['n'] == r['l'], (k, r)
        g.home()
    g.p.click('#gozero'); g.button('Vide, je dessine').click(); g.p.locator('.kc').nth(kinds.index('entre')).click(); g.wait(300); assert g.js('F().h') == 7 and g.js('F().walls.length') == 0
    g.js("setKind('appart')"); assert g.js('F().h') == 2.5 and g.js('P.roof.type') == 'flat'
    return g

def reseaux(b):
    g = Page(b)
    for k in ('appart', 'studio', 'bpro', 'resto'):
        g.js(f"kindOpen('{k}',true);step='net';inspector()"); n0 = g.js('F().items.length')
        g.button('Proposer l’installation').click(); g.wait(400)
        assert g.js('rzCheck().filter(x=>x.bad.length).length') == 0, (k, g.js('JSON.stringify(rzCheck().map(x=>[x.name,x.bad]))')); assert g.js("!!findIt('tab')")
        # rien d'électrique près de la douche, ni dans une porte
        assert g.js("F().items.filter(i=>i.au&&rzDom(i.type)==='el'&&CAT[i.type][6]).every(i=>wetFar(F(),i)&&F().ops.every(o=>{const w=F().walls.find(w=>w.id===o.wall),q=proj(i,w);return !(o.s<.1&&q.dist<w.t/2+.1&&Math.abs(q.t-o.pos)<o.w/2)}))"), k
        assert g.js("rzNeeds().C.filter(c=>c.k==='lum').every(c=>c.pts.length<=8)&&rzNeeds().C.filter(c=>c.k==='pri').every(c=>c.pts.length<=12)&&rzNeeds().id>=2")
        a = g.js('F().items.length'); g.button('Refaire la proposition').click(); g.wait(300); assert g.js('F().items.length') == a, 'refaire ne doit rien empiler'
        g.button('Eau').click(); g.button('Proposer l’installation').click(); g.wait(400)
        assert g.js("fixtures().every(x=>['ef','eu','ev'].every((k,j)=>!(k==='ef'?x.w[0]:k==='ev'?x.w[2]===100:x.w[2]&&x.w[2]!==100)||nets(x.f).some(n=>n.k===k&&n.pts.some(p=>hyp(p[0]-x.x,p[1]-x.y)<1.2))))"), k
        for t in ('Effacer la proposition',): g.button(t).click(); g.button('Oui, effacer').click(); g.wait(300)
        g.button('Électricité').click(); g.button('Effacer la proposition').click(); g.button('Oui, effacer').click(); g.wait(300); assert g.js('F().items.length') == n0 and g.js('nets(F()).length') == 0
        g.home()
    # tracé à la main, sélection, suppression, enregistrement, PDF
    g.js("kindOpen('appart',true);step='net';RZ.on='eau';inspector()"); g.button('Commencer le tracé').click()
    at = lambda x, y: g.js(f"(()=>{{const b=c2.getBoundingClientRect();return[({x}-view.x)*view.z+b.left+b.width/2,({y}-view.y)*view.z+b.top+b.height/2]}})()")
    for q in ((1, 2.5), (4, 2.5), (4, 2.5)): g.p.mouse.click(*at(*q)); g.wait(120)
    assert g.js('nets(F()).length') == 1 and abs(g.js('nlen(F().nets[0])') - 3) < .06
    g.button('Terminer').click(); g.p.mouse.click(*at(2.6, 2.5)); g.wait(150); assert g.js("sel&&sel.k") == 'net'
    g.button('Proposer', False).count(); g.home(); g.p.reload(); g.wait(700); g.p.locator('.pc').first.click(); g.wait(500); assert g.js('nets(F()).length') == 1
    g.js("autoElec();autoEau();changed()"); g.wait(300); assert g.js('okP(JSON.parse(JSON.stringify(P)))'); n = g.js("pdfBlob().then(b=>b.text()).then(t=>(t.match(/\\/Type\\/Page\\//g)||[]).length)"); assert n >= 6, n
    g.js("dupFloor()"); g.wait(300); assert g.js('okP(P)') and g.js("(step='net',RZ.on='el',autoElec(),changed(),rzCheck().filter(x=>x.bad.length).length)") == 0
    return g

def grand_salon(b):
    g = Page(b); g.zero("setTool('sel');snap();F().walls.push(...[[0,0,11,0],[11,0,11,9],[11,9,0,9],[0,9,0,0]].map(a=>newWall(...a,.2)));changed()")
    g.wait(300); assert not g.p.locator('#blk').count(), 'sous un toit à fermettes, 8,8 m passe sans poutre'
    g.button('+ Étage').click(); g.p.wait_for_selector('#blk'); t = g.p.inner_text('#blk'); assert '8,8 m' in t and 'Pas possible ici' in t and 'maçon' in t
    assert len(g.online()) == 0; g.p.locator('#blk button', has_text='Revenir en arrière').click(); g.wait(300); assert g.js('P.floors.length') == 1
    n = 0
    for i in range(12):
        g.js('goFloor(P.floors.length-1);CK.was=new Set;0'); g.js("P.floors.length<2&&addFloor()"); g.wait(400)
        if not g.p.locator('#blk').count(): g.js("blockBox(CK.L.find(x=>x.span))")
        c = g.p.locator('#blk button.fx:not([disabled])')
        if i >= c.count(): g.p.keyboard.press('Escape'); break
        g.js("document.querySelectorAll('#blk button.fx')[%d].click()" % i); g.wait(150); assert g.js("checks().filter(x=>x.lv==='bad').length") == 0, i; n += 1
        g.js("CK.mute=1;hist(undo,redo)"); g.wait(100)
    assert n >= 3
    # une poutre posée sur une cloison est refusée, un poteau la sauve
    g.js("P.floors[0].beams=[{id:'b',x1:1,y1:4,x2:5,y2:4,k:'ret',m:'ba',n:0}];CK.mute=1;changed()"); assert 'ne repose sur rien' in g.js("checks().map(x=>x.n).join('|')")
    g.js("Object.assign(P.floors[0].beams[0],{p1:1,p2:1});CK.mute=1;changed()"); assert 'ne repose sur rien' not in g.js("checks().map(x=>x.n).join('|')")
    # mur porteur d'un appartement
    g.home(); g.js("kindOpen('appart',true)"); g.wait(300); g.js("select({k:'wall',id:F().walls[0].id});del()"); g.wait(100); assert 'porteur' in g.p.inner_text('#blk') and g.js('F().walls.length') == 10
    g.p.locator('#blk button', has_text='avec une poutre').click(); g.wait(200); assert g.js('F().walls.length') == 9 and g.js('F().beams.length') == 1
    # ouvertures
    g.home(); g.js("newProject(HOUSES.ext[1]())"); g.wait(300); g.js("snap();F().ops.push({...F().ops[0],id:'x'});changed()"); g.p.wait_for_selector('#blk'); assert 'chevauchent' in g.p.inner_text('#blk')
    g.p.locator('#blk button.fx').first.click(); g.wait(200); assert g.js("checks().filter(x=>x.lv==='bad').length") == 0
    return g

def modeles_solides(b):
    g = Page(b)
    for k in g.js("[...Object.keys(HOUSES),...Object.keys(KIND).filter(k=>KIND[k].tpl)]"):
        r = g.js(f"(()=>{{HOUSES['{k}']?newProject(HOUSES['{k}'][1]()):kindOpen('{k}',true);return checks().filter(x=>['bad','todo'].includes(x.lv)).map(x=>x.n)}})()"); assert r == [], (k, r)
    return g

def dossier_plans(b):
    g = Page(b); g.js("V3.hd=async()=>{const c=document.createElement('canvas');c.width=c.height=10;return c};0")
    for k, mn in (('trad', 11), ('appart', 5), ('entre', 8)):
        g.js(f"HOUSES['{k}']?newProject(HOUSES['{k}'][1]()):kindOpen('{k}',true)"); g.wait(200); g.js("DO.fmt='A4'")
        n = g.js("pdfBlob().then(b=>b.text()).then(t=>(t.match(/\\/Type\\/Page\\//g)||[]).length)"); assert n >= mn, (k, n)
    # cotes intérieures: la surface recalculée au nu des murs doit être celle de la pièce
    assert g.js("(()=>{newProject(HOUSES.plain[1]());return A2.rooms.every(r=>{const N=netPoly(r,F());let a=0;N.forEach((p,i)=>{const q=N[(i+1)%N.length];a+=p.x*q.y-q.x*p.y});return Math.abs(Math.abs(a)/2-r.area)<.12})})()")
    # dossier bloqué quand un point est impossible
    g.js("newProject(HOUSES.trad[1]());P.floors[0].walls.forEach(w=>delete w.p);CK.mute=1;changed();step='out';inspector()"); g.button('Créer le dossier de plans (PDF)').click(); g.p.wait_for_selector('#ask'); assert 'bloqué' in g.p.inner_text('#ask') and 'brouillon' in g.p.inner_text('#ask')
    return g

CLOISONS = """()=>{const c=document.createElement('canvas');c.width=1000;c.height=900;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1000,900);
 const plein=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},fin=(x,y,w,h)=>{plein(x,y,w,h,'#111');plein(x+2,y+2,w-4,h-4,'#bbb')};
 plein(60,60,860,28,'#555');plein(60,772,860,28,'#555');plein(60,60,28,740,'#555');plein(892,60,28,740,'#555');
 fin(440,88,10,302);fin(88,390,804,10);fin(600,400,10,372);
 for(const[x,y,w,h]of[[200,60,120,28],[600,60,120,28],[200,772,120,28]]){plein(x,y,w,h,'#fff');plein(x,y,w,2,'#111');plein(x,y+13,w,2,'#111');plein(x,y+26,w,2,'#111')}
 for(const[x,y,w,h]of[[340,388,82,14],[500,388,82,14],[598,500,14,82]])plein(x,y,w,h,'#fff');
 g.fillStyle='#222';g.textAlign='center';for(const[a,b,x,y]of[['Chambre 1','10,63 m²',250,220],['Chambre 2','13,35 m²',670,220],['Salon','19,05 m²',300,560],['Cuisine','10,49 m²',750,560]]){g.font='26px Arial,sans-serif';g.fillText(a,x,y);g.font='22px Arial,sans-serif';g.fillText(b,x,y+36)}
 return c.toDataURL('image/png').split(',')[1]}"""

def plan_cloisons_fines(b):
    # murs extérieurs épais, cloisons fines, surfaces écrites: un pixel vaut 1 cm
    g = Page(b); img = base64.b64decode(g.p.evaluate(CLOISONS))
    with g.p.expect_file_chooser() as fc: g.p.click('#goplan')
    fc.value.set_files({'name': 'plan.png', 'mimeType': 'image/png', 'buffer': img}); g.p.wait_for_function('F().walls.length>0', timeout=60000); g.wait(500)
    z = g.js('sizeOf(F())'); assert abs(z['w'] - 8.6) < .15 and abs(z['h'] - 7.4) < .15, z
    assert g.js('F().walls.length') == 7, g.js('F().walls.length'); assert sorted(g.js('A2.rooms.map(r=>r.label&&r.label.name)'), key=str) == ['Chambre 1', 'Chambre 2', 'Cuisine', 'Salon'], g.js('A2.rooms.map(r=>r.label&&r.label.name)')
    assert g.js("F().ops.filter(o=>o.type==='win').length") == 3 and g.js("F().ops.filter(o=>o.type==='door').length") == 3, g.js('F().ops.map(o=>o.type)')
    # relire l'image gardée sous le plan, puis noms devinés sans texte
    g.js('F().labels=[];changed();inspector()'); g.button('Relire l’image de ce plan').click(); g.p.wait_for_function('F().labels.length===4', timeout=60000)
    assert g.js("(()=>{const f={walls:[[0,0,6,0],[6,0,6,5],[6,5,0,5],[0,5,0,0],[0,3.6,6,3.6],[4.6,3.6,4.6,5]].map(a=>newWall(...a,.1)),ops:[],labels:[],items:[],h:2.5},W=f.walls;f.ops.push(newOp(W[0],'garage',3),...[.8,2,3.5].map(x=>newOp(W[4],'door',x)),newOp(W[5],'door',.7));TXT.infer(f);return f.labels.map(l=>l.name).sort().join()})()") == 'Couloir,Garage,WC'
    # avis de nouvelle version
    g.p.route('**/suivi.js', lambda r: r.fulfill(body="VER='9'", content_type='text/javascript')); g.js('NV.t=0;NV.see()'); g.p.wait_for_selector('#nv')
    assert 'surfaces écrites' in g.p.inner_text('body') and not g.p.locator('#blk').count() and g.outside == [], g.outside
    return g

SIM = """(bruit)=>{ // un faux téléphone, tenu à 1,5 m, fait le tour de trois pièces avec la main qui tremble
 let g=7;const rnd=()=>{g=(g*16807)%2147483647;return g/2147483647-.5},A=.3,C=Math.cos(A),S=Math.sin(A),Y=-1.4,H=2.52,w=(x,y)=>({x:x*C-y*S,z:x*S+y*C});
 AR.build();AR.s={st:'sol',hs:[],pts:[],rooms:[],Y:null,H:2.5,Hm:0,g:new THREE.Group,l:{},ss:null};const log=[];
 const vise=(o,t)=>{for(let i=0;i<14;i++){let d={x:t.x-o.x,y:t.y-o.y,z:t.z-o.z},l=Math.hypot(d.x,d.y,d.z);d={x:d.x/l+rnd()*bruit,y:d.y/l+rnd()*bruit,z:d.z/l+rnd()*bruit};AR.tick(o,d)}},bout=t=>[...document.querySelectorAll('#ar button')].find(b=>b.textContent.startsWith(t)).click();
 for(let i=0;i<60;i++)AR.floorHit(Y+rnd()*.02,{x:0,y:0,z:0});log.push(AR.s.st);
 const salle=(x,y,X,Y2,nom,cache,ops)=>{const m=w((x+X)/2,(y+Y2)/2),o={x:m.x,y:Y+1.5,z:m.z},P=[[x,y],[X,y],[X,Y2],[x,Y2]];P.forEach(([a,b],i)=>{const p=w(a,b);if(i===cache&&!AR.s.Hm){const q=w(...P[i-1]);bout('Coin caché');bout('Voilà');vise(o,{x:q.x,y:Y+H,z:q.z})}bout('Placer');vise(o,{x:p.x,y:i===cache&&AR.s.Hm?Y+H:Y,z:p.z});});const p=w(x,y);vise(o,{x:p.x,y:Y,z:p.z});bout('Fermer ici');vise(o,{x:p.x,y:Y,z:p.z});log.push(AR.s.st);bout(nom);
  for(const[t,a,b,c,d,y0,y1]of ops){bout(t==='win'?'+ Fen':'+ Porte');bout('Premier');let q=w(a,b);vise(o,{x:q.x,y:Y+y0,z:q.z});bout('Deux');q=w(c,d);vise(o,{x:q.x,y:Y+y1,z:q.z});log.push(AR.s.st)}};
 salle(0,0,4.2,3.6,'Salon',2,[['win',1,0,2.4,0,.9,2.1],['door',4.2,1,4.2,1.83,0,0]]);bout('Pièce suivante');
 salle(4.3,0,7.3,3.6,'Chambre',1,[['win',5,0,6.2,0,.95,2.15]]);bout('Pièce suivante');
 salle(0,3.7,4.2,5.9,'Salle de bain',9,[['door',3,3.7,3.73,3.7,0,0]]);log.push(document.querySelector('#ar strong').textContent);bout('Terminer');return log}"""

def scan_camera(b):
    for bruit in (0, .006):
        g = Page(b); assert g.p.locator('#goscan').count() == 1; log = g.p.evaluate(SIM, bruit); assert log[0] == 'coins' and log.count('nom') == 3 and log.count('menu') == 4, log; g.wait(500); m = .02 if not bruit else .09
        S = dict(g.js('A2.rooms.map(r=>[r.label&&r.label.name,TXT.net(r,F())])')); assert set(S) == {'Salon', 'Chambre', 'Salle de bain'}, S
        for n, a in (('Salon', 15.12), ('Chambre', 10.8), ('Salle de bain', 9.24)): assert abs(S[n] / a - 1) < m, (bruit, n, S[n], a)
        assert abs(g.js('F().h') - 2.52) < .08, g.js('F().h'); assert g.js('F().walls.every(w=>Math.abs(w.x1-w.x2)<.002||Math.abs(w.y1-w.y2)<.002)'), 'murs droits'
        o = g.js("F().ops.map(o=>[o.type,o.w,o.s,o.h])"); assert sorted(x[0] for x in o) == ['door', 'door', 'win', 'win'], o; assert all(abs(x[1] - e) < .1 for x, e in zip(sorted(o, key=lambda z: z[1]), (.73, .83, 1.2, 1.4))), o
        assert not bruit or g.js('F().walls.filter(w=>w.t<.15).length') >= 2; assert g.js("checks().filter(x=>x.lv==='bad').length") == 0
    # sol mal placé de 25 cm: le même coin visé de deux endroits remet tout à sa place
    r = g.js("""()=>{AR.build();AR.s={st:'coins',hs:[],pts:[],rooms:[],Hm:0,H:2.5,Y:-1.75,g:new THREE.Group,l:{}};AR.set('coins');const V=(o,t)=>{const d={x:t.x-o.x,y:-1.5-o.y,z:t.z-o.z},l=Math.hypot(d.x,d.y,d.z);for(let i=0;i<12;i++)AR.tick(o,{x:d.x/l,y:d.y/l,z:d.z/l})},C=t=>[...document.querySelectorAll('#ar button')].find(b=>b.textContent.startsWith(t)).click(),K={x:2,z:-1};C('Placer');V({x:0,y:0,z:0},K);const av=Math.hypot(AR.s.pts[0].x-2,AR.s.pts[0].z+1);C('Le point glisse');C('Même');V({x:.9,y:.05,z:.8},K);const p=AR.s.pts[0],o=[av,Math.hypot(p.x-2,p.z+1),AR.s.Y,AR.mode([...Array(30).fill(-1.5),...Array(8).fill(-1.9),...Array(20).fill(-.75)]).y];AR.s=null;AR.ui.root.remove();return o}""")
    assert r[0] > .2 and r[1] < .01 and abs(r[2] + 1.5) < .01 and r[3] == -1.5, r
    # coupure de la caméra au milieu d'une pièce, puis ordinateur sans caméra
    g.js("()=>{AR.build();AR.s={st:'coins',pts:[{x:0,z:0},{x:3,z:0},{x:3,z:3},{x:0,z:3}],rooms:[],Hm:2.4,H:2.4,Y:-1.4,g:new THREE.Group,l:{}};AR.over()}"); g.wait(300); assert g.js('A2.rooms.length') == 1 and not g.p.locator('#ar').count()
    g.home(); g.p.click('#goscan'); g.p.wait_for_selector('#arh'); assert 'sur un téléphone' in g.p.inner_text('#arh'); return g

def scan_sur_place(b):
    # sans réalité augmentée: l'angle du téléphone, l'échelle prise sur une porte, une main qui tremble
    g = Page(b, viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
    g.js("navigator.mediaDevices.getUserMedia=async()=>{const c=document.createElement('canvas');c.width=640;c.height=360;c.getContext('2d').fillRect(0,0,9,9);return c.captureStream(5)};0")
    g.p.click('#goscan'); g.button('Commencer').click(); g.p.wait_for_selector('#ar .arb.p')
    def vise(x, y, z):
        a = math.atan2(-x, -z); h = math.degrees(math.atan2(y - 1.47, math.hypot(x, z) - .3))
        g.p.evaluate("([a,b])=>{clearInterval(window.TI);const f=()=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:(a+(Math.random()-.5)*.6+360)%360,beta:b+(Math.random()-.5)*.6,gamma:0}));f();window.TI=setInterval(f,16)}", [math.degrees(a), 90 + h]); g.wait(250); g.p.locator('#ar .arb.p').click(); g.wait(1900)
    vise(.6, 0, -1.2); assert g.js('AR.s.st') == 'linteau'; vise(.6, 2.04, -1.2); assert abs(g.js('AR.s.Y') + 1.47) < .04, g.js('AR.s.Y')
    for x, z in ((-.7, -1.2), (.9, -1.2), (.9, 1.1), (-.7, 1.1)): vise(x, 0, z)
    assert g.js('AR.s.pts.length') == 4; g.button('Fermer la pièce').click(); g.button('WC').click(); g.button('Terminer et voir le plan').click(); g.wait(800)
    m = sorted(g.js('F().walls.map(w=>wl(w)-w.t)')); assert abs(m[0] - 1.6) < .08 and abs(m[3] - 2.3) < .08, m; assert g.js('A2.rooms[0].label.name') == 'WC' and not g.p.locator('#ar').count()
    return g

def boite_a_idees(b):
    g = Page(b); g.button('Proposer une amélioration').click(); g.button('Envoyer').click(); g.wait(100); assert 'quelques mots' in g.p.inner_text('#idee') and g.reports == []
    g.p.fill('#itxt', 'Ajouter des rideaux & stores ?'); g.button('Envoyer').click(); g.wait(400); assert not g.p.locator('#idee').count()
    url, body = g.reports[0]; assert '/suggestions?' in url and set(body['fields']) == {'type', 'texte', 'v', 't'}
    g.ctx.route('https://firestore.googleapis.com/**', lambda r: r.fulfill(status=403, body='{}'))
    g.button('Proposer une amélioration').click(); g.p.fill('#itxt', 'Encore une idée'); g.button('Envoyer').click(); g.wait(400); assert g.p.input_value('#itxt') == 'Encore une idée'
    return g

def import_projet(b):
    g = Page(b); send = lambda n, d: (g.p.set_input_files('#fproj', {'name': n, 'mimeType': 'application/octet-stream', 'buffer': d}), g.wait(1500))
    send('zoe.sh3d', zipper({'Home': b'x', 'Home.xml': SH3D.encode(), '7/t.obj': OBJ}))
    assert g.js('P.name') == 'Chez Zoé' and g.js('P.floors.length') == 2 and g.js('P.floors[0].walls.length') == 4 and g.js('A2.rooms.length') == 1
    assert g.js("P.floors[0].ops.map(o=>o.type).sort().join()") == 'door,win', g.js("P.floors[0].ops.map(o=>o.type).join()")
    assert g.js("P.floors[0].items.map(i=>i.type).join()") == 'sofa,perso'; g.js("mdlGet(P.floors[0].items[1].mdl)"); g.wait(500); assert g.js("!!mdlGet(P.floors[0].items[1].mdl)"), g.js('JSON.stringify(P.floors[0].items)')
    assert g.js('P.floors[1].arcs.length') == 1 and g.js("A2.rooms[0].name==='Salon'||P.floors[0].labels[0].name==='Salon'")
    g.home(); assert g.cards() == ['Chez Zoé']
    send('plan.dxf', DXF.encode()); assert g.js('F().bg&&tool') == 'wall' and abs(g.js('F().bg.w') - 8) < .25
    g.home(); send('truc.docx', b'zzz'); assert 'pas pris en charge' in g.p.inner_text('#toast')
    send('abime.sh3d', b'pas un zip'); assert 'abîmée' in g.p.inner_text('#toast')
    return g

TESTS = [scan_camera, scan_sur_place, plan_cloisons_fines, grand_salon, modeles_solides, dossier_plans, reseaux, types_de_lieux, boite_a_idees, compte_par_mail, plan_construit_tout_seul, import_meuble, bibliotheque, import_projet, catalogue, corbeille_sans_compte, corbeille_avec_compte, compte, meubles, arrondis, murs_a_la_souris, aide_et_visite, plantages, confidentialite]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); failed = 0
    part, n = map(int, os.environ.get('PART', '0/1').split('/'))
    for t in TESTS[part::n]:
        if len(sys.argv) > 1 and t.__name__ not in sys.argv[1:]: continue
        try:
            g = t(b); assert g.errors == [], g.errors; print('OK   ', t.__name__, flush=True)
        except Exception:
            failed += 1; print('ÉCHEC', t.__name__); traceback.print_exc()
        for c in b.contexts: c.close()
    b.close()
sys.exit(1 if failed else 0)
