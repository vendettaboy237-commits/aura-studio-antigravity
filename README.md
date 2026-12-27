<div align="center">

<img src="themes/assets/aura_logo.jpg" alt="Aura Studio Logo" width="110" style="border-radius: 22px;" />

# Aura Studio — Antigravity Theme Engine & 3D Companion

**Crafted by [Vendetta 237](https://github.com/vendettaboy237-commits)**

[![Version](https://img.shields.io/badge/version-2.1.0-38bdf8?style=for-the-badge)](CHANGELOG.md)
[![Rust](https://img.shields.io/badge/Rust-2021-f97316?style=for-the-badge&logo=rust)](Cargo.toml)
[![Themes](https://img.shields.io/badge/Themes-10%20WCAG%20AA-a855f7?style=for-the-badge)](#catalogue-des-10-thèmes--10-theme-catalog)
[![Bilingual](https://img.shields.io/badge/UI-FR%20%7C%20EN-34d399?style=for-the-badge)](#fonctionnalités--features)
[![License: MIT](https://img.shields.io/badge/License-MIT-fbbf24?style=for-the-badge)](LICENSE)

*Moteur de thèmes open source ultra-léger en Rust, Control Center visuel bilingue (FR / EN), catalogue de 10 thèmes contrastés WCAG AA et compagnon 3D WebGL interactif pour **Antigravity**.*

*Ultra-lightweight Rust theme engine, bilingual visual Control Center (FR / EN), 10 WCAG AA curated themes, and an interactive WebGL 3D companion for **Antigravity**.*

</div>

---

## Sommaire / Table of Contents

1. [Démarrage en 1 clic / 1-Click Quick Start](#démarrage-en-1-clic--1-click-quick-start)
2. [Plugin officiel Antigravity (sans daemon)](#plugin-officiel-antigravity-inclus--included-official-plugin)
3. [Catalogue des 10 thèmes / 10-Theme Catalog](#catalogue-des-10-thèmes--10-theme-catalog)
4. [Compagnon 3D WebGL v2 / Interactive 3D Companion v2](#compagnon-3d-webgl-v2--interactive-3d-companion-v2)
5. [Architecture & Sécurité / Architecture & Security](#architecture--sécurité--architecture--security)
6. [Commandes CLI & Développement / CLI & Development](#commandes-cli--développement--cli--development)
7. [Réparation après mise à jour & Désinstallation](#réparation-après-mise-à-jour--désinstallation)
8. [Crédits & Licence / Credits & License](#crédits--licence--credits--license)

---

## Démarrage en 1 clic / 1-Click Quick Start

### Windows (recommandé / recommended)
1. Clonez le dépôt :
   ```bash
   git clone https://github.com/vendettaboy237-commits/aura-studio-antigravity.git
   cd aura-studio-antigravity
   ```
2. **Double-cliquez sur `Aura-Studio.bat`** *(prérequis : [Rust / Cargo](https://rustup.rs/) installé pour la première compilation).*
   - Compile automatiquement les binaires Rust optimisés (`target/release/aura-theme.exe` et `aura-theme-daemon.exe`), démarre le daemon silencieux en arrière-plan et ouvre le **Control Center visuel bilingue (FR / EN)** dans votre navigateur.
3. **Quittez complètement Antigravity** *(y compris l’icône dans la barre système près de l’horloge Windows → Quitter)* puis **rouvrez-le**.
4. Votre thème, vos 10 presets, le bouton **Aura Studio** dans la barre latérale et votre **compagnon 3D** apparaissent immédiatement !

### macOS & Linux
```bash
git clone https://github.com/vendettaboy237-commits/aura-studio-antigravity.git
cd aura-studio-antigravity
chmod +x scripts/install-unix.sh
./scripts/install-unix.sh install
```

---

## Plugin officiel Antigravity inclus / Included Official Plugin

Vous voulez les **10 thèmes WCAG AA** et leurs fonds d’écran animés de façon **100 % native** (sans daemon ni port CDP, entièrement immunisée aux mises à jour) ?

Copiez le dossier `official-plugin/aura-studio-themes/` dans votre dossier de plugins Antigravity :
- **Windows :** `%USERPROFILE%\.gemini\config\plugins\aura-studio-themes\`
- **macOS / Linux :** `~/.gemini/config/plugins/aura-studio-themes/`

Puis ouvrez **Plugins → Aura Studio Themes → Themes → Apply** (ou **Settings → Appearance → Preset**).

---

## Catalogue des 10 thèmes / 10-Theme Catalog

Tous les thèmes ont été audités mathématiquement au-dessus des seuils **WCAG AA** (`fg/bg ≥ 15:1`, boutons `≥ 5.0:1`, commentaires de code `≥ 5.0:1`) avec adaptation automatique de la couleur d’encre (`contrastInk`) et filtres **Tous / Sombre / Clair**.

| Thème | Mode | Palette & Ambiance | Décor |
| :--- | :---: | :--- | :--- |
| **Aura Nebula** | Sombre | Cyan `#38bdf8` & Violet `#a855f7` • Verre dépoli pro | Image HD |
| **Cyber Tokyo** | Sombre | Rose néon `#fb7185` & Teal `#2dd4bf` • Nuit pluvieuse | Image HD |
| **Sakura Kyoto** | Sombre | Rose `#f472b6` & Or `#fbbf24` • Crépuscule japonais | SVG animé |
| **Emerald Forest** | Sombre | Émeraude `#34d399` & Menthe `#2dd4bf` • Forêt bioluminescente | SVG animé |
| **Solaris Gold** | Sombre | Obsidienne & Or champagne `#fbbf24` • Luxe exécutif | SVG animé |
| **Synthwave Horizon** | Sombre | Magenta `#e879f9` & Cyan laser `#22d3ee` • Rétro-futuriste | SVG animé |
| **Obsidian Pure** | Sombre | Lavande `#a78bfa` & Émeraude • Zéro texture GPU | Pur CSS |
| **Atelier Soleil** | Clair | Ambre `#b45309` & Bleu `#0284c7` • Verre architectural | Image HD |
| **Arctic Frost** | Clair | Bleu cobalt `#0369a1` & Indigo `#4338ca` • Minimalisme nordique | Image HD |
| **Matcha Zen** | Clair | Vert matcha `#15803d` & Bois ambré • Salon de thé japonais | SVG animé |

> Importez aussi vos propres **images (PNG/JPG/WebP)**, **vidéos en boucle (MP4/WebM)** et **sons de fin de tâche (MP3/WAV/OGG)** par simple glisser-déposer !

---

## Compagnon 3D WebGL v2 / Interactive 3D Companion v2

Un vrai compagnon **3D raymarché en temps réel (SDF WebGL, zéro dépendance externe)** directement flottant dans Antigravity et prévisualisable en direct dans le Control Center :

- **3 espèces 3D :** 🐱 **Chat**, 🐶 **Chien Shiba** et 🦊 **Renard Cosmique**
- **5 pelages :** Crème, Shiba Doré, Renard Roux, Minuit, Aura Bleu
- **4 accessoires 3D portables :** Aucun, **👑 Couronne dorée**, **🕶️ Cyber Visière lumineuse**, **✨ Halo Aura**
- **Interactions vivantes :**
  - Suit votre curseur en 3D et cligne naturellement des yeux
  - **Clic gauche :** caresses, cœurs/étincelles et petit son synthétisé WebAudio
  - **Glisser-déposer :** placez-le où vous voulez (position mémorisée)
  - **Clic droit :** menu rapide (**🍖 Friandise**, **✨ Pirouette 360°**, **😴 Sieste / Réveil**, **⚙️ Personnaliser**)
  - **Réactivité clavier & IA :** tapote des pattes quand vous écrivez, célèbre automatiquement chaque tâche terminée par l’IA, et s’endort doucement (`zZz`) après 45 s d’inactivité.

---

## Architecture & Sécurité / Architecture & Security

```mermaid
flowchart LR
    U["Aura-Studio.bat / CLI"] --> D["aura-theme-daemon (Rust)"]
    D --> H["Local HTTP Server\n127.0.0.1:47829\nX-Aura-Token + Strict CORS"]
    H --> C["Control Center UI\n/studio?token=... (FR/EN)"]
    H --> M["Lazy Assets & Modules\n/assets/* /user_media/* /engine/*"]
    D --> CDP["CDP WebSocket\nHot-Reload Injection"]
    CDP --> AGY["Antigravity UI\nCore + Studio + Boot HUD + 3D Pet"]
```

### Engagements Performance & Sécurité
- **Zéro modification des binaires d’Antigravity :** aucune altération des fichiers d’installation officiels ; désinstallation 100 % propre.
- **Authentification par jeton de session (`X-Aura-Token`) :** jeton aléatoire généré à chaque démarrage du daemon pour protéger `/studio`, `/api/*`, `/upload`, `/delete_media` et `/user_media_list`.
- **CORS local strict :** aucune politique `*` sur les routes d’API ; seules les origines locales (`127.0.0.1`, `localhost`, `vscode-file://`, `app://`) sont autorisées.
- **Liste blanche stricte des uploads :** seules les extensions image, vidéo et audio validées sont acceptées (avec déduplication MD5 en streaming 64 Ko).
- **120 FPS garanti :** **0 sélecteur `:has()`** et **0 `backdrop-filter: blur()` live** (verre dépoli pré-calculé sur canvas hors écran).

Consultez [SECURITY.md](SECURITY.md) pour le modèle de menace complet.

---

## Commandes CLI & Développement / CLI & Development

```bash
# Exécuter toute la suite de tests (17 tests unitaires + intégration)
cargo test

# Compiler les binaires optimisés Release
cargo build --release

# Recompiler dist/theme_payload.js et lister les 10 presets
./target/release/aura-theme build
./target/release/aura-theme themes

# Lancer le mode développeur avec auto-rebuild à chaud
./target/release/aura-theme install --watch-themes

# Vérifier l'état du daemon, la RAM et la santé des sélecteurs CDP
./target/release/aura-theme status
./target/release/aura-theme verify
```

Pour créer ou personnaliser vos propres thèmes dans `themes/themes.json`, consultez [references/theme-schema.md](references/theme-schema.md) et [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Réparation après mise à jour & Désinstallation

- **Après une mise à jour officielle d’Antigravity :** cliquez sur **« Réparer après mise à jour »** dans le Control Center (ou lancez `aura-theme repair`).
- **Désinstallation propre :** cliquez sur **« Désinstaller »** dans le Control Center (ou lancez `aura-theme uninstall`) pour arrêter le daemon, retirer le démarrage automatique et restaurer l’interface par défaut.

---

## Crédits & Licence / Credits & License

- **Création, design, moteur 3D WebGL, catalogue WCAG AA & durcissement sécurité :** **Vendetta 237** ([@vendettaboy237-commits](https://github.com/vendettaboy237-commits))
- **Inspiration architecturale initiale :** projet open source MIT [`antigravity-custom-theme-mod`](https://github.com/furinamikuvn/antigravity-custom-theme-mod)
- **Licence :** [MIT License](LICENSE) — libre d’utilisation, de modification et de partage.
