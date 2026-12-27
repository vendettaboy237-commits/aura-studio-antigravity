# Contributing to Aura Studio (by Vendetta 237)

Merci de votre intérêt pour **Aura Studio** ! Les contributions (nouveaux thèmes, accessoires 3D, améliorations d’accessibilité, traductions et correctifs Rust/JS) sont les bienvenues.

## 1. Prérequis / Prerequisites
- **Rust** (stable toolchain, edition 2021)
- **Node.js** (utilisé pour `node --check` dans les tests d’intégration)
- **Git**

## 2. Règles d’ingénierie à respecter / Engineering Standards

Pour préserver les performances **120 FPS** et la sécurité du projet, toute Pull Request doit respecter :

1. **Contraste WCAG AA obligatoire :**
   - Texte principal / boutons actifs : ratio **≥ 4.5:1** (`contrastInk(hex)` utilisé sur tous les boutons d’accent)
   - Accents et commentaires de code : ratio **≥ 3.0:1**
   - Vérifiez la lisibilité des modes **Sombre** et **Clair** dans `.surface-composer-card`, `.bg-sidebar`, `[data-testid="agent-response"]` et les blocs `pre`.
2. **Zéro régression de rendu :**
   - **0** sélecteur CSS `:has(...)` dans `engine/` et `dist/theme_payload.js`
   - **0** règle live `backdrop-filter: blur(...)` (utilisez le canvas de flou pré-calculé)
3. **Sécurité locale stricte :**
   - Bind uniquement sur `127.0.0.1`
   - Aucun `Access-Control-Allow-Origin: *` sur les endpoints mutables ou authentifiés
   - Tous les endpoints `/api/*`, `/studio`, `/upload`, `/delete_media`, `/user_media_list` exigent `X-Aura-Token` ou `?token=`.
4. **Support bilingue FR / EN :**
   - Toute nouvelle chaîne UI dans `engine/studio.js`, `engine/control.html`, `engine/boot.js` ou `engine/pet.js` doit être traduite en **français** et en **anglais**.
5. **Parité Plugin Officiel :**
   - Si vous ajoutez un thème dans `themes/themes.json`, pensez à ajouter sa variante native dans `official-plugin/aura-studio-themes/themes/<id>.json`.

## 3. Vérification avant ouverture d’une PR

```bash
cargo test
cargo build --release
./target/release/aura-theme build
node --check engine/core.js
node --check engine/studio.js
node --check engine/boot.js
node --check engine/reveal.js
node --check engine/pet.js
```

## 4. Workflow Git
1. Forkez le dépôt et créez une branche descriptive (`feat/mon-theme`, `fix/contraste-clair`).
2. Faites des commits clairs et atomiques.
3. Ouvrez une Pull Request en décrivant le changement (et en joignant une capture d’écran si le changement est visuel).

---
*Aura Studio — Crafted by Vendetta 237 • MIT License*
