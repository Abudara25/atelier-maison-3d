"""Vérifie le site dans un vrai navigateur, avec une fausse connexion Google. Lancer : python tests/test_site.py"""
import http.server, json, os, sys, threading, traceback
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
    def zero(self, code=SQUARE): self.p.click('#gozero'); self.wait(300); self.js(f'()=>{{{code}}}'); self.wait(200)
    def home(self): self.p.click('#tohome'); self.wait(300)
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
    g.button('Supprimer').click(); g.wait(); assert g.cards() == []
    g.button('Corbeille (1)').click(); g.button('Récupérer').click(); g.wait(); assert len(g.cards()) == 1
    g.p.reload(); g.wait(700); g.p.locator('.pc').first.click(); g.wait(700); assert g.js('F().walls.length') > 4, 'projet récupéré vide'
    g.home(); g.button('Supprimer').click(); g.wait(); g.p.reload(); g.wait(700); assert g.cards() == []
    g.js("()=>{const i=index();for(const k in i)i[k].del-=31*864e5;LS.set('amd3-i',i);return purgeOld()}"); g.wait()
    assert g.js("Object.keys(localStorage).filter(k=>k.startsWith('amd3-p-')).length") == 0, 'plus de 30 jours : doit être effacé'
    return g

def corbeille_avec_compte(b):
    g = Page(b); g.example(); g.home(); g.login(); assert g.online()[0]['del'] == 0
    name = g.cards()[0]; g.button('Supprimer').click(); g.wait(500); assert g.cards() == [] and g.online()[0]['del'] > 0
    g.logout(); assert not g.p.locator('.pc').count(); g.login()
    assert g.cards() == [], 'un projet supprimé ne doit pas revenir tout seul'
    g.button('Corbeille (1)').click(); g.button('Récupérer').click(); g.wait(600)
    assert g.cards() == [name] and g.online() == [{'name': name, 'del': 0}]
    # supprimé sans réseau, puis connexion revenue
    g.js("FAIL='unavailable'"); g.button('Supprimer').click(); g.wait(500); assert g.cards() == [] and g.online()[0]['del'] == 0
    g.js("FAIL=0;syncTrash()"); g.wait(500); assert g.online()[0]['del'] > 0
    g.button('Corbeille (1)').click(); g.button('Effacer').click(); g.button('Confirmer, effacer pour toujours').click(); g.wait(500); assert g.online() == []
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
    g.home(); g.p.click('#achome'); g.button('Supprimer mon compte').click(); g.button('Confirmer', False).click(); g.wait(1200)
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
        g = Page(b, seen=False, **opt); g.p.click('#gozero'); g.p.wait_for_selector('#bul')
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

TESTS = [catalogue, corbeille_sans_compte, corbeille_avec_compte, compte, meubles, arrondis, murs_a_la_souris, aide_et_visite, plantages, confidentialite]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); failed = 0
    for t in TESTS:
        if len(sys.argv) > 1 and t.__name__ not in sys.argv[1:]: continue
        try:
            g = t(b); assert g.errors == [], g.errors; print('OK   ', t.__name__, flush=True)
        except Exception:
            failed += 1; print('ÉCHEC', t.__name__); traceback.print_exc()
        for c in b.contexts: c.close()
    b.close()
sys.exit(1 if failed else 0)
