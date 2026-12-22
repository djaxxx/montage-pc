# PC sur mesure — Jacques Tirot

Site vitrine statique (HTML, CSS, JavaScript vanilla) présentant mes prestations de montage PC sur mesure, conseil composants sans commission et entretien de PC portables à Bordeaux (avec envoi sécurisé possible en France).

Site publié : https://djaxxx.github.io/montage-pc/

## Structure

- `index.html` : vitrine, prestations, 4 fiches d'atelier (lightbox `<dialog>`), méthode, FAQ et formulaire EmailJS guidé (avec repli `mailto:`).
- `guide-optimisation.html` : checklist interactive de 9 vérifications Windows 10/11 (sauvegarde locale dans `localStorage`, commandes copiables).
- `404.html` : page d'erreur.
- `DESIGN.md` & `tokens.css` : direction artistique (« atelier / papier mat »), tokens de couleur et échelle typographique.
- `style.css` : styles communs (responsive 320 px à 1920 px, zéro framework CSS).
- `script.js` : tiroir mobile, fiches photo, préremplissage du formulaire, EmailJS, copie presse-papiers et checklist.
- `reviews.js` : avis clients. Seules les entrées avec `verified: true` s'affichent publiquement.
- `images/` : photos réelles optimisées en WebP + JPEG, `og-cover.jpg` (1200×630), `favicon.svg` et icônes PNG.

## Prévisualisation locale

```bash
python -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000`.

## Ajouter une réalisation

1. Exporter la photo en WebP et JPEG dans `images/`.
2. Ajouter une entrée dans le tableau `BUILDS` de `script.js`.
3. Dupliquer un bloc `<article class="build-sheet">` dans `index.html` avec le bon `data-open-build` et les attributs `width` / `height` exacts.

## Activer des avis clients vérifiés

Dans `reviews.js`, passer `verified: true` uniquement pour des avis réels obtenus avec l'accord du client (ou ajouter vos vrais avis). La section `#avis` s'affiche automatiquement dès qu'une entrée est vérifiée.
