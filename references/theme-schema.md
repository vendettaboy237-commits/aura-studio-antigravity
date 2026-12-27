# Guide de Personnalisation — `themes/themes.json` (Aura Studio by Vendetta 237)

Ce fichier décrit comment ajouter ou modifier vos propres thèmes dans `themes/themes.json`.  
Après chaque modification, lancez `.\target\release\aura-theme.exe build` (ou activez le mode dev avec `scripts\aura-cli-menu.bat` → option `[7]`) pour recharger automatiquement à chaud.

## Structure d’un preset

Chaque clé de premier niveau dans `themes/themes.json` est le nom affiché dans **Aura Theme Studio** et le **Control Center** (ex. `"Aura Nebula"`).

| Clé | Type | Rôle |
| :--- | :--- | :--- |
| `concept` | string | Sous-titre descriptif affiché sur la carte du thème |
| `category` | `"dark"` \| `"light"` | Catégorie utilisée pour les filtres du catalogue |
| `isLight` | boolean | Mettre `true` pour un thème clair (texte sombre `#0f172a` et contrôles adaptés) |
| `primary` / `secondary` | couleur hex | Couleurs d’accent principales (focus, boutons, dégradés ; contraste texte auto-calculé via `contrastInk`) |
| `glow` / `secondaryGlow` | `rgba(...)` | Lueur ambiante derrière les bulles et le champ de saisie |
| `bg` / `frameBg` | CSS background | Fond et bordure dégradée des bulles utilisateur |
| `textColor` | couleur hex | Couleur du texte dans les bulles utilisateur |
| `uiTextColor` / `uiMutedColor` | couleur hex | Couleurs de texte principales et secondaires (sidebar, réponses IA, zone de saisie) |
| `overlayRgb` | `"R, G, B"` | Teinte de voile sombre/clair appliquée sur le fond d’écran |
| `wallpaper` | string | Chemin relatif (`"assets/mon_fond.jpg"` ou `"assets/scene.svg"` animé servi en Lazy HTTP) ou `""` pour pur CSS |
| `wallpaperVideo` | string | Optionnel : chemin relatif vers une vidéo `.mp4`/`.webm` en boucle |
| `mediaType` | `"image"` \| `"video"` | Mode par défaut du preset |
| `pureBg` | CSS background | Dégradé pur CSS utilisé lorsque `wallpaper` est vide (`""`) |
| `sidebarBg` / `headerBg` | `rgba(...)` | Teinte de la barre latérale et de l’en-tête (verre dépoli pré-calculé) |
| `aiCardBg` / `aiCardBorder` | `rgba(...)` | Fond et bordure des réponses de l’agent IA |
| `unifiedGlass` | boolean | Active le panneau en L unifié (sidebar + barre supérieure) |
| `isOrnament` | boolean | Active les ornements SVG (`sticker` et `cornerSvg`) |
| `sticker` / `cornerSvg` | string | Chemin vers un fichier `.svg` dans `themes/assets/` (compilé en inline) |
| `userAvatar` / `agentAvatar` | string | Avatar par défaut dans `themes/assets/` (modifiable aussi depuis le Studio) |

## Personnalisation sans toucher au code

Lancez **`Aura-Studio.bat`** (ou ouvrez **Aura Studio** dans la barre latérale d’Antigravity) pour personnaliser en direct :
1. **Catalogue & Médias :** 10 thèmes (Sombre / Clair + filtres), import d’images ou de vidéos `.mp4`/`.webm`, assombrissement et flou verre dépoli.
2. **Style & Chat :** couleur d’accent live (contraste WCAG automatique), avatars, bulles et cadre de saisie.
3. **Expérience & Compagnon 3D v2 :** Chat / Chien Shiba / Renard 3D, 5 pelages, 3 accessoires 3D (Couronne, Visière, Halo), Boot HUD, Esquisse → Couleur, messages d’accueil et sons de fin de tâche.
4. **Système :** bascule FR / EN instantanée, Export / Import JSON, Réparation post-mise à jour et Réinitialisation.
