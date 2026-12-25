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
- `scan.js`, `app2.js` : lecture d'un plan en photo ou en PDF
- `view3d.js` : la vue 3D
- `courbes.js` : murs, angles et pièces arrondis
- `aide.js` : visite guidée et aide
- `app.js` : le plan 2D et les réglages
- `store.js`, `compte.js` : enregistrement et compte facultatif
- `firestore.rules` : règles d'accès de la base (copie, à publier dans la console Firebase)
- `vendor/` : three.js, pdf.js, Firebase et la police Barlow

La configuration Firebase dans `compte.js` est publique par nature : l'accès aux données est protégé par `firestore.rules`.

## Mise en ligne

Chaque envoi sur la branche `main` met le site à jour automatiquement sur Vercel.
