# Changelog — Aura Studio (by Vendetta 237)

Toutes les évolutions majeures du projet sont documentées ici.

## [2.1.0] — 2026-12-27
### Ajouté / Added
- **Signature officielle & sortie Open Source (MIT) :** signé **Vendetta 237** dans `Cargo.toml`, `LICENSE`, CLI, Control Center, Studio intégré et le plugin officiel, avec documentation complète (`README.md` FR/EN, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`).
- **Catalogue étendu à 10 thèmes WCAG AA :** ajout de 6 nouveaux thèmes (*Sakura Kyoto*, *Emerald Forest*, *Solaris Gold*, *Synthwave Horizon*, *Arctic Frost*, *Matcha Zen*) avec décors SVG animés (respectant `prefers-reduced-motion`) et ornements dédiés.
- **Filtres de catalogue (`Tous` / `Sombre` / `Clair`)** dans le Control Center et le Studio intégré.
- **Compagnon 3D WebGL v2.0 (`engine/pet.js`) :**
  - Nouvelle espèce 3D : **🦊 Renard Cosmique** + pelage *Renard Roux* (5 pelages au total).
  - **Accessoires 3D portables :** 👑 Couronne dorée, 🕶️ Cyber Visière lumineuse et ✨ Halo Aura.
  - **Menu rapide au clic droit :** 🍖 Friandise, ✨ Pirouette 360°, 😴 Sieste / Réveil, ⚙️ Personnaliser.
  - **Réactivité clavier** (tapotement des pattes) et **mode sieste automatique (`zZz`)** après 45 s d’inactivité.
- **Bundle du Plugin Officiel inclus** dans `official-plugin/aura-studio-themes/` (10 thèmes natifs validés WCAG AA).

### Corrigé / Fixed
- **Audit complet de cohérence texte/couleurs (WCAG AA) :** ajout de `contrastInk(hex)` dans `core.js`, `studio.js`, `boot.js` et `control.html` ; contraste renforcé pour les réponses IA, la barre latérale, la zone de saisie, les vignettes claires et les blocs de code `pre`.
- Correction du chemin racine `REPO_ROOT` dans `scripts/aura-cli-menu.bat`.
- Conservation des fonds d’écran `.svg` animés en chargement Lazy HTTP dans `src/builder.rs` pour garder un payload ultra-léger (< 130 Ko).

## [2.0.0] — 2026-12-27
### Ajouté / Added
- Lancement en **1 clic** sans menu terminal via `Aura-Studio.bat`.
- **Control Center visuel bilingue (FR / EN)** servi sur `/studio?token=...` avec synchronisation temps réel vers Antigravity.
- **Compagnon 3D WebGL v1.0** (Chat 3D & Chien Shiba 3D, suivi du curseur, caresses, glisser-déposer).
- **Studio intégré par onglets** bilingue FR / EN (`Thèmes & Médias`, `Style & Chat`, `Expérience`, `Système`).

## [1.0.0] — 2026-12-27
### Ajouté / Added
- Architecture Rust complète (`aura-theme` + `aura-theme-daemon`) avec serveur HTTP local durci (`X-Aura-Token`, CORS local strict, liste blanche d’extensions, déduplication MD5, Range 206).
- 4 thèmes initiaux (*Aura Nebula*, *Cyber Tokyo*, *Atelier Soleil*, *Obsidian Pure*) et suite de 17 tests Rust unitaires + intégration.
