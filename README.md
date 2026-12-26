# Atelier maison 3D

Dessine le plan de ta maison, meuble-la et visite-la en 3D, directement dans le navigateur.

Site : https://atelier-maison-3d-lac.vercel.app

## Lancer en local

Aucune installation ni compilation. Depuis ce dossier :

    python3 -m http.server 8000

puis ouvre http://localhost:8000

## Fichiers

- `index.html` : la page et les styles
- `data.js`, `more.js`, `quotidien.js` : catalogue, matières, tailles, objets au mur
- `locaux.js` : types de lieux (appartement, bureau, entrepôt, commerce, restaurant), leurs meubles et leurs modèles
- `lire.js` : lecture des noms et surfaces écrits sur un plan (tesseract.js, sur l'appareil), pour l'échelle
- `mesure.js` : scan d'une pièce avec la caméra (WebXR, Android), coins visés transformés en plan
- `structure.js` : contrôles (portées, poutres, appuis, ouvertures, hauteurs, escaliers) et solutions proposées
- `dossier.js` : dossier de plans PDF coté (plans, coupes, façades, toiture, structure, tableaux)
- `reseaux.js` : électricité, eau et évacuations (points, tracés, installation proposée, circuits, matériel)
- `import.js` : import de meubles 3D (GLB, OBJ, STL, ZIP), de projets Sweet Home 3D et de plans DXF
- `modeles/` : meubles réalistes Poly Haven (CC0), listés dans `modeles/liste.js`
- `scan.js`, `app2.js` : lecture d'un plan en photo ou en PDF
- `view3d.js` : la vue 3D
- `courbes.js` : murs, angles et pièces arrondis
- `aide.js` : visite guidée et aide
- `corbeille.js` : projets supprimés, gardés 30 jours
- `suivi.js` : signalement des plantages
- `app.js` : le plan 2D et les réglages
- `store.js`, `compte.js` : enregistrement et compte facultatif
- `firestore.rules` : règles d'accès de la base (copie, à publier dans la console Firebase)
- `vendor/` : three.js, pdf.js, Firebase, la police Barlow et les licences

La configuration Firebase dans `compte.js` est publique par nature : l'accès aux données est protégé par `firestore.rules`.

## Mise en ligne

1. Envoyer le changement sur la branche `travail`.
2. GitHub lance les tests (`.github/workflows/publier.yml`).
3. Si tout passe, le changement est copié sur `main` et Vercel met le site à jour. Sinon le site ne bouge pas et GitHub prévient par e-mail.

## Tests

    pip install playwright && playwright install chromium
    python tests/test_site.py

## Suggestions des visiteurs

Elles arrivent dans la console Firebase, base Firestore, collection `suggestions`. À effacer au bout d'un an au plus.

## Plantages signalés

Ils arrivent dans la console Firebase, base Firestore, collection `erreurs`. Une même erreur n'apparaît qu'une fois par version (`VER` dans `suivi.js`).
