# DESIGN.md — PC sur mesure · Jacques Tirot

## 1. Aesthetic Point of View
- **Reference World**: Un établi d'atelier d'assemblage et un catalogue technique imprimé sur papier mat non couché (alliage noir mat, bois noyer type Fractal North, laiton/cuivre des caloducs, fiches numérotées).
- **Surface Polarity**: Tinted Light (`#f5f2eb` alabaster mat — opposé volontaire des templates gaming néon `#050511`).
- **Density**: Balanced Product / Editorial Craft — respirant sur la page vitrine, structuré et dense sur la checklist technique du guide Windows.

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#f5f2eb` — Fond papier principal de toutes les pages
- `--bg-surface`: `#fbf9f4` — Feuilles, fiches d'atelier, formulaire et cartes surélevées
- `--bg-subtle`: `#eae4d8` — Zones en retrait, lignes au survol, rails d'index, `<kbd>`
- `--bg-ink`: `#1a1816` — Surface sombre ponctuelle (en-tête inverse/modale image)
- `--fg-primary`: `#1a1816` — Encre principale (contraste >= 15:1 sur canvas)
- `--fg-secondary`: `#47423c` — Texte courant secondaire (contraste >= 8.5:1 sur canvas)
- `--fg-muted`: `#5c564e` — Métadonnées, légendes, étiquettes (contraste >= 6.4:1 sur canvas)
- `--border-hairline`: `#d6cfc2` — Séparateurs 1px solides pour grilles à filet partagé
- `--border-strong`: `#8a8175` — Bordures de champs et contrôles (>= 3.4:1 sur canvas/surface)
- `--accent`: `#a83e1f` — Cuivre / terre cuite brûlée (seule couleur d'action et de signal)
- `--accent-hover`: `#8c3218` — État survol du cuivre
- `--accent-soft`: `rgba(168, 62, 31, 0.08)` — Fond d'état actif léger (<= 10% du viewport)
- `--accent-fg`: `#fbf9f4` — Texte sur `--accent` (contraste >= 5.7:1)
- `--status-ok`: `#1e5c3a` — État validé / succès formulaire / étape cochée
- `--status-err`: `#992626` — État d'erreur formulaire

## 3. Typography & Optical Rules
- **Display Font**: `Fraunces` (400, 500, 600, variable opsz), `tracking: -0.025em`, `line-height: 1.06`, `text-wrap: balance`
- **Body / UI Font**: `IBM Plex Sans` (400, 500, 600, 700), `max-width: 64ch`, `line-height: 1.6`
- **Monospace Font**: `IBM Plex Mono` (400, 500) pour références fiches (`N° 01`), composants, commandes Windows et chiffres en `tabular-nums`
- **Rendered sizes (6 max par vue)**: `clamp(2.15rem, 1.4rem + 2.6vw, 3.6rem)` (H1), `clamp(1.6rem, 1.25rem + 1.1vw, 2.25rem)` (H2), `1.2rem` (H3), `1rem` (body), `0.9rem` (UI/table), `0.78rem` (metadata/mono)
- **Weights**: 4 maximum (`400`, `500`, `600`, `700`)

## 4. Spatial Grid & Geometry
- **Max Container**: `74rem` (`1184px`) avec gouttière `clamp(1.1rem, 3.5vw, 2.5rem)`
- **Primary Layout Motif**: Hero asymétrique `7fr / 5fr` (énoncé + vraie photo 4:5), matrices à filets partagés 1px (`gap: 1px; background: var(--border-hairline)`), fiches d'atelier numérotées (`01` à `04`), et checklist interactive sur le guide.
- **Corner Radius Scale**: `2px` (`<kbd>` / tags), `4px` (boutons & champs), `6px` (conteneurs photos / panneaux / dialogues) — `R_outer = R_inner + padding`
- **Blur Budget**: `0` (surfaces mates opaques, aucune couche `backdrop-filter`).

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — `140ms` micro-états (couleur, bordure), `220ms` panneaux/modales.
- **Interactive States**: décalage de teinte franc au survol, compression tactile `translateY(1px)` sur `:active`, anneau `:focus-visible` cuivre `2px solid var(--accent)` avec `outline-offset: 3px`.
- **Single Primary Motion**: apparition discrète de la modale photo et transitions de filtre/état sur les contrôles. Aucun preloader, aucune particule souris, aucun halo flottant.

## 6. Asset & Performance Budget
- **Images**: WebP + fallback JPEG (`< 100 KB` par photo principale en WebP, dimensions `width`/`height` explicites, `CLS = 0`).
- **Fonts**: Chargement non bloquant Google Fonts avec `display=swap` et polices système de repli déclarées.
- **JS Budget**: Vanilla JS `< 20 KB` non compressé (`< 7 KB` gzippé), sans framework ni bibliothèque d'icônes lourde : SVG minimalistes inline `stroke-width="1.75"` uniquement quand fonctionnel.

## 7. Anti-Patterns Specific to This Brand
- Aucun fond noir spatial néon cyan/magenta/violet ni texte en dégradé.
- Aucun badge de télémétrie factice, aucun avis client non vérifié, aucune métrique inventée.
- Aucun mot-valise marketing gaming/IA (« setup de rêve », « Gaming Beast », « ultime », « booster », « révolutionner »).
- Aucune icône dans une tuile teintée sur chaque carte de service ou d'astuce.
