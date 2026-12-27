# Security Policy — Aura Studio (by Vendetta 237)

## Modèle de sécurité / Security Architecture

Aura Studio a été conçu pour personnaliser l’interface d’Antigravity **sans jamais modifier les binaires de l’application** tout en réduisant strictement la surface d’attaque locale :

- **Loopback uniquement (`127.0.0.1`) :** le serveur média et le Control Center n’écoutent jamais sur `0.0.0.0` ni sur une interface réseau externe.
- **Jeton de session CSPRNG (`X-Aura-Token`) :** un jeton aléatoire de 32 caractères hexadécimaux est généré à chaque démarrage du daemon et vérifié en temps constant (`constant_time_eq`) sur `/studio`, `/api/*`, `/upload`, `/delete_media` et `/user_media_list`.
- **CORS strict :** aucune origine générique `*` sur les routes d’API ; seules les origines locales (`127.0.0.1`, `localhost`, `vscode-file://`, `app://`, `file://`) sont acceptées.
- **Protection contre le path traversal :** tous les chemins servis sous `/assets/*`, `/user_media/*` et `/engine/*` sont canonicalisés et vérifiés contre la racine autorisée (`resolve_safe_subpath`).
- **Liste blanche des extensions d’upload :** seuls les formats image (`png`, `jpg`, `jpeg`, `webp`, `gif`, `svg`, `bmp`), vidéo (`mp4`, `webm`, `mov`, `m4v`) et audio (`mp3`, `ogg`, `wav`, `m4a`, `aac`, `flac`) sont autorisés (limite 100 Mo).
- **Hygiène Git :** `runtime.json` (contenant le jeton de session actif), `theme_config.json`, `daemon.log` et `themes/user_media/*` sont exclus par `.gitignore`.

## Note sur le débogage distant local (CDP)
Le mode **Mod complet** utilise le drapeau `--remote-debugging-port` sur l’interface locale pour injecter le moteur CSS/JS sans patcher Antigravity. Si vous préférez ne pas activer de port CDP local, utilisez le **Plugin Officiel** fourni dans `official-plugin/aura-studio-themes/`, qui offre les 10 thèmes WCAG AA et leurs fonds d’écran animés de manière 100 % native.

## Signaler une vulnérabilité / Reporting a Vulnerability

Si vous découvrez une faille de sécurité :
1. **N’ouvrez pas** d’issue publique contenant un exploit actif.
2. Utilisez l’onglet **Security → Report a vulnerability** sur le dépôt GitHub [`vendettaboy237-commits/aura-studio-antigravity`](https://github.com/vendettaboy237-commits/aura-studio-antigravity/security) ou contactez le mainteneur (**Vendetta 237**) en privé.
3. Décrivez les étapes de reproduction et l’impact potentiel ; une correction sera publiée en priorité.
