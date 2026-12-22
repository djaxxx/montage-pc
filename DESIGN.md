# DESIGN.md — PC sur mesure · Jacques Tirot

## 1. Aesthetic Point of View
- **Reference World**: Banc d'essai matériel & atelier industriel de précision (alliage carbone anodisé mat, sérigraphie mono, touches synthé orange signal à la manière de Teenage Engineering / Fractal Design North).
- **Surface Polarity**: Architectural Dark (`#111110` carbone chaud — jamais de `#050511` néon violet/cyan).
- **Density**: Balanced Technical / Tactile Instrument — direct, vivant, centré sur la manipulation de la tour 3D et des vraies photos.

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#111110` — Carbone anodisé mat (fond principal)
- `--bg-surface`: `#181816` — Plateau d'établi / panneaux / fiches
- `--bg-subtle`: `#23221f` — Alvéoles, lignes actives, touches clavier `<kbd>`
- `--bg-stage`: `#141412` — Scène 3D avec trame de repère ESD très discrète
- `--fg-primary`: `#f2f0ea` — Titane chaud / os (contraste >= 15:1 sur canvas)
- `--fg-secondary`: `#bdb8ad` — Texte secondaire brossé (contraste >= 8.5:1 sur canvas)
- `--fg-muted`: `#969187` — Sérigraphie technique / métadonnées (contraste >= 5.5:1 sur canvas)
- `--border-hairline`: `#2d2b27` — Joints fraisés 1px
- `--border-strong`: `#706c63` — Bordures de champs et contrôles (>= 3.3:1 sur surface)
- `--accent`: `#f25c24` — Orange signal / cuivre thermique (seule couleur d'action et de signal)
- `--accent-hover`: `#ff7440` — Survol de l'accent
- `--accent-fg`: `#111110` — Texte sombre sur `--accent` (contraste >= 6.4:1)
- `--status-ok`: `#56bd7e` — État validé / étape cochée
- `--status-ok-soft`: `#17291f` — Fond état validé
- `--status-err`: `#f27466` — État d'erreur formulaire
- `--status-err-soft`: `#2e1917` — Fond erreur formulaire

## 3. Typography & Optical Rules
- **Display Font**: `Bricolage Grotesque` (500, 600, 700), `tracking: -0.032em`, `line-height: 1.02`, `text-wrap: balance`
- **Body / UI Font**: `IBM Plex Sans` (400, 500, 600, 700), `max-width: 64ch`, `line-height: 1.58`
- **Monospace Font**: `IBM Plex Mono` (400, 500) pour index (`MOD-01`, `FICHE 01`), commandes, composants et chiffres `tabular-nums`
- **Rendered sizes (6 max par vue)**: `--text-display`, `--text-h2`, `--text-h3`, `--text-body`, `--text-ui`, `--text-meta`
- **Weights**: 4 maximum (`400`, `500`, `600`, `700`)

## 4. Spatial Grid & Geometry
- **Max Container**: `78rem` (`1248px`) avec gouttière `clamp(1.1rem, 3vw, 2.5rem)`
- **Primary Layout Motif**: Hero asymétrique `5fr / 7fr` (promesse directe à gauche + établi 3D interactif Three.js à droite), modules matériels 2×2 à joints fraisés `1px`, galerie de 4 vraies photos sur fond carbone, bande signal orange à fort contraste pour le guide Windows.
- **Corner Radius Scale**: `2px` (`<kbd>` / micro-repères), `4px` (boutons / champs / interrupteurs), `6px` (panneaux / scène 3D / dialogues).
- **Blur Budget**: `0` (surfaces mates opaques, aucune couche `backdrop-filter`).

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — `140ms` micro-états, `220ms` panneaux.
- **Single Primary Motion**: Scène 3D interactive (orbite libre, transition amortie de vue éclatée, rotation lente des ventilateurs et lignes de flux d'air — mise en pause hors écran via `IntersectionObserver` et figée sous `prefers-reduced-motion`).
- **Interactive States**: bordure/lueur franche 1px (jamais de halo flou), enfoncement `translateY(1px)` sur `:active`, anneau `:focus-visible` orange signal `2px` avec `outline-offset: 3px`.

## 6. Ownable Element & Asset Budget
- **3D Interactive PC Workbench (`pc3d.js`)**: Tour PC procédurale Three.js (`Noyer` / `Blanc` / `Mesh`), vue éclatée sur rails, lignes de flux d'air et inspection de 6 composants cliquables. Chargement asynchrone non bloquant (`importmap` jsDelivr `three@0.170.0`) avec repli photo WebP immédiat si WebGL ou CDN indisponible.
- **Photos**: WebP + JPEG fallback (< 90 Ko par image WebP, `width`/`height` explicites, `CLS = 0`).
- **App JS (hors Three.js CDN)**: Vanilla JS `< 22 KB` non compressé.

## 7. Anti-Patterns Specific to This Brand
- Aucun dégradé cyan/magenta/violet ni texte en dégradé.
- Aucun halo `filter: blur(...)` flottant, aucune particule souris, aucun preloader bloquant.
- Aucun avis client inventé ni chiffre marketing non prouvé.
- Aucun scroll-jacking sur le canvas 3D (`enableZoom: false`).
