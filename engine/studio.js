window.__AGY_LAZY_STUDIO__ = function(ctx) {
  const {
    THEMES,
    THEME_KEYS,
    DEFAULT_THEME_KEY,
    STORAGE_THEME,
    STORAGE_BUBBLE,
    STORAGE_INPUT,
    STORAGE_DIMMING,
    STORAGE_WP_ENABLED,
    STORAGE_WP_MODE,
    STORAGE_CUSTOM_WP,
    STORAGE_CUSTOM_VIDEO,
    STORAGE_TASK_VOICE_ENABLED,
    STORAGE_TASK_VOICE_VOL,
    STORAGE_CUSTOM_GREETINGS,
    STORAGE_USER_AVATAR,
    STORAGE_AGENT_AVATAR,
    STORAGE_GLASS_BLUR,
    STORAGE_AVATAR_SIZE,
    STORAGE_AVATAR_RADIUS,
    STORAGE_BOOT_INTRO,
    STORAGE_SKETCH_REVEAL,
    STORAGE_TAWA_GREETING,
    STORAGE_OPERATOR_NAME,
    STORAGE_LANG,
    STORAGE_ACCENT,
    STORAGE_PET_ENABLED,
    STORAGE_PET_TYPE,
    STORAGE_PET_COAT,
    STORAGE_PET_SIZE,
    STORAGE_PET_ACC,
    CHECK_SVG,
    withAccentOverride,
    contrastInk,
    escapeHtml,
    canonicalMediaKey,
    isSameMediaUrl,
    deriveMediaName,
    getMediaLibrary,
    upsertSavedMedia,
    removeSavedMediaFromStore,
    normalizeGreetingLines,
    getState,
    resolveMediaUrl,
    sanitizeCssUrl,
    applyTheme,
    syncEmptyGreeting,
    playOneShotTaskAudio,
    playRandomTaskVoice,
    mountBootSequence,
    triggerSketchBloomReveal,
  } = ctx;

  const I18N = {
    fr: {
      title: 'Aura Theme Studio',
      subtitle: 'Personnalisation temps réel • 120 FPS • par Vendetta 237',
      tabs: { themes: 'Thèmes & Médias', style: 'Style & Chat', exp: 'Expérience', system: 'Système' },
      backdrop: 'Fond actif',
      dim: 'Assombrir',
      blur: 'Flou verre',
      modeImg: 'Images',
      modeVid: 'Vidéos live',
      dropTitle: 'Glissez une image ou vidéo ici, ou cliquez pour importer',
      dropSub: 'PNG, JPG, WebP (optimisé auto), MP4, WebM — stocké localement',
      galleryImgTitle: 'Galerie de Thèmes & Images',
      galleryVidTitle: 'Fonds Vidéo Animés',
      filterAll: 'Tous',
      filterDark: 'Sombre',
      filterLight: 'Clair',
      galleryImgSub: '10 thèmes Aura Studio (sombres, clairs et animés) + vos médias importés.',
      galleryVidSub: 'Vidéos MP4 / WebM en streaming local sécurisé 64 Ko.',
      emptyVideo: 'Aucune vidéo importée pour l’instant. Déposez un fichier .mp4 ou .webm dans la zone ci-dessus !',
      savedImg: 'Image importée',
      savedVid: 'Vidéo importée',
      tagImg: 'IMAGE',
      tagVid: 'VIDÉO',
      delTip: 'Supprimer de la bibliothèque',
      accentTitle: 'Couleur d’accent personnalisée',
      accentSub: 'Teinte instantanément les bordures, lueurs et boutons du thème actif.',
      accentReset: 'Couleur du preset',
      avatarsTitle: 'Avatars du Chat',
      avatarsSub: 'Badges Utilisateur & Agent IA (compression WebP automatique).',
      userBtn: 'Utilisateur',
      agentBtn: 'Agent IA',
      size: 'Taille',
      radius: 'Arrondi',
      bubbleTitle: 'Style de Bulle Utilisateur',
      bubbleSub: 'Mixez librement le cadre de bulle indépendamment du fond d’écran.',
      bubbleSample: 'Bonjour Aura ✨',
      composerTitle: 'Style de la Zone de Saisie',
      composerSub: 'Personnalisez l’encadrement du champ de prompt.',
      composerHint: 'Demandez n’importe quoi...',
      composerSend: 'Envoyer →',
      inputStyles: {
        sync: { label: 'Cadre Synchronisé', desc: 'Suit les bordures et l’ornement SVG du thème actif' },
        double_gold: { label: 'Double Bordure Or Ambré', desc: 'Liseré métallique chaud avec finition filigrane' },
        glass: { label: 'Cristal Translucide', desc: 'Laisse davantage transparaître le fond d’écran' },
        minimal: { label: 'Minimal Épuré', desc: 'Cadre discret sans ornement supérieur' }
      },
      bootTitle: 'Écran de démarrage (Boot HUD)',
      petTitle: 'Compagnon 3D Interactif (WebGL)',
      petSub: 'Suit ton curseur, réagit à ta frappe, dort (zZz) au repos • Clic droit pour friandises & pirouette 360°.',
      petCat: '🐱 Chat 3D',
      petDog: '🐶 Chien 3D',
      petFox: '🦊 Renard 3D',
      petCoatLbl: 'Pelage',
      petAccLbl: 'Accessoire 3D',
      petSizeLbl: 'Taille 3D',
      petCoats: { cream: 'Crème', shiba: 'Shiba Doré', fox: 'Roux', night: 'Minuit', cosmic: 'Aura Bleu' },
      petAccs: { none: 'Aucun', crown: '👑 Couronne', visor: '🕶️ Visière', halo: '✨ Halo' },
      bootSub: 'Intro cinématique au lancement d’Antigravity.',
      operatorLbl: 'Nom d’opérateur',
      replayBoot: 'Rejouer Boot HUD',
      sketchTitle: 'Révélation Esquisse → Couleur',
      sketchSub: 'Animation fluide au changement de fond d’écran.',
      replayReveal: 'Rejouer Révélation',
      greetingTitle: 'Messages d’accueil personnalisés',
      greetingSub: 'Une phrase par ligne, affichée aléatoirement dans les nouveaux chats.',
      greetingPlaceholder: 'Prêt à construire quelque chose d’extraordinaire ?\nQuelle idée donnons-nous vie aujourd’hui ?',
      fillTemplates: 'Exemples FR',
      clearAll: 'Effacer',
      saveBtn: 'Enregistrer',
      soundTitle: 'Son de fin de tâche',
      soundSub: 'Carillon cristallin intégré par défaut, ou vos propres fichiers audio.',
      testSound: 'Tester',
      addSound: 'Ajouter Audio',
      volume: 'Volume',
      noAudio: 'Aucun fichier importé — le carillon cristallin intégré est actif.',
      langTitle: 'Langue de l’interface / Language',
      langSub: 'Bascule instantanément le Studio et le Boot HUD en Français ou Anglais.',
      cfgTitle: 'Sauvegarde & Partage (JSON)',
      cfgSub: 'Exportez votre configuration en 1 clic ou importez un profil existant.',
      exportBtn: 'Exporter JSON',
      copiedBtn: 'Copié ✓',
      importBtn: 'Importer JSON',
      applyJson: 'Appliquer JSON',
      resetTitle: 'Réinitialisation',
      resetSub: 'Restaure les réglages Aura Studio par défaut (vos médias importés sont conservés).',
      resetBtn: 'Réinitialiser tout',
      tipTitle: 'Mise à jour Antigravity & Control Center',
      tipSub: 'Double-cliquez sur Aura-Studio.bat à tout moment pour ouvrir le panneau visuel, réparer après une mise à jour officielle ou désinstaller en 1 clic.',
      uploadingVid: 'Import de la vidéo en cours...',
      uploadingImg: 'Optimisation et import de l’image...',
      dupVid: 'Vidéo déjà en bibliothèque sélectionnée !',
      savedVidMsg: 'Vidéo enregistrée et appliquée !',
      dupImg: 'Image déjà en bibliothèque sélectionnée !',
      savedImgMsg: 'Image enregistrée et appliquée !',
      savedGreeting: 'Enregistré ✓',
      clearedGreeting: 'Messages effacés',
      templates: [
        'Prêt à bâtir quelque chose d’extraordinaire ?',
        'Quelle idée transformons-nous en code aujourd’hui ?',
        'Aura Studio est prêt — à toi de jouer.'
      ]
    },
    en: {
      title: 'Aura Theme Studio',
      subtitle: 'Real-time workspace styling • 120 FPS • by Vendetta 237',
      tabs: { themes: 'Themes & Media', style: 'Style & Chat', exp: 'Experience', system: 'System' },
      backdrop: 'Backdrop',
      dim: 'Dimming',
      blur: 'Glass blur',
      modeImg: 'Images',
      modeVid: 'Live Video',
      dropTitle: 'Drop an image or video here, or click to upload',
      dropSub: 'PNG, JPG, WebP (auto-optimized), MP4, WebM — stored locally',
      galleryImgTitle: 'Theme Presets & Images',
      galleryVidTitle: 'Live Animated Videos',
      filterAll: 'All',
      filterDark: 'Dark',
      filterLight: 'Light',
      galleryImgSub: '10 curated Aura Studio themes (dark, light & animated) plus your uploads.',
      galleryVidSub: 'Local 64 KiB Range-streamed MP4 / WebM live backdrops.',
      emptyVideo: 'No videos uploaded yet. Drop an .mp4 or .webm file into the zone above!',
      savedImg: 'Uploaded image',
      savedVid: 'Uploaded video',
      tagImg: 'IMAGE',
      tagVid: 'VIDEO',
      delTip: 'Delete from library',
      accentTitle: 'Custom Accent Color',
      accentSub: 'Instantly tints borders, ambient glows, and buttons on any preset.',
      accentReset: 'Preset default',
      avatarsTitle: 'Chat Avatars',
      avatarsSub: 'User & AI Agent badges rendered beside messages (auto WebP).',
      userBtn: 'User',
      agentBtn: 'AI Agent',
      size: 'Size',
      radius: 'Radius',
      bubbleTitle: 'User Chat Bubble',
      bubbleSub: 'Mix and match any bubble frame independently from your wallpaper.',
      bubbleSample: 'Hello Aura ✨',
      composerTitle: 'Composer Frame Style',
      composerSub: 'Customize the prompt box frame without touching shortcuts.',
      composerHint: 'Ask anything, @ to mention...',
      composerSend: 'Send →',
      inputStyles: {
        sync: { label: 'Synced Frame', desc: 'Follows active theme borders & SVG ornament' },
        double_gold: { label: 'Amber Gold Double', desc: 'Warm metallic double border with subtle glow' },
        glass: { label: 'Crystal Glass', desc: 'Lets more of your artwork shine through' },
        minimal: { label: 'Minimal Clean', desc: 'Sleek border without decorative top ornament' }
      },
      bootTitle: 'Startup Screen (Boot HUD)',
      petTitle: 'Interactive 3D Companion (WebGL)',
      petSub: 'Tracks your cursor, reacts to typing, naps (zZz) when idle • Right-click for treats & 360° spin.',
      petCat: '🐱 3D Cat',
      petDog: '🐶 3D Dog',
      petFox: '🦊 3D Fox',
      petCoatLbl: 'Coat',
      petAccLbl: '3D Accessory',
      petSizeLbl: '3D Size',
      petCoats: { cream: 'Cream', shiba: 'Golden Shiba', fox: 'Autumn Fox', night: 'Midnight', cosmic: 'Aura Blue' },
      petAccs: { none: 'None', crown: '👑 Crown', visor: '🕶️ Visor', halo: '✨ Halo' },
      bootSub: 'Cinematic HUD intro when launching Antigravity.',
      operatorLbl: 'Operator name',
      replayBoot: 'Replay Boot HUD',
      sketchTitle: 'Sketch → Color Reveal',
      sketchSub: 'Smooth line-art bloom transition when changing wallpapers.',
      replayReveal: 'Replay Reveal',
      greetingTitle: 'Custom Empty-Chat Greetings',
      greetingSub: 'One phrase per line, picked randomly on new chats.',
      greetingPlaceholder: 'Ready to build something extraordinary?\nWhat are we shipping today?',
      fillTemplates: 'EN Samples',
      clearAll: 'Clear',
      saveBtn: 'Save',
      soundTitle: 'Task Completion Sound',
      soundSub: 'Built-in crystalline chime by default, or upload custom audio clips.',
      testSound: 'Test',
      addSound: 'Add Audio',
      volume: 'Volume',
      noAudio: 'No custom files — built-in crystalline chime is active.',
      langTitle: 'Interface Language / Langue',
      langSub: 'Instantly switches Studio and Boot HUD between English and French.',
      cfgTitle: 'Backup & Share (JSON)',
      cfgSub: 'Copy your setup in 1 click or import a shared theme profile.',
      exportBtn: 'Export JSON',
      copiedBtn: 'Copied ✓',
      importBtn: 'Import JSON',
      applyJson: 'Apply JSON',
      resetTitle: 'Reset Defaults',
      resetSub: 'Restores default Aura Studio settings (uploaded media stays safe).',
      resetBtn: 'Reset all',
      tipTitle: 'Antigravity Updates & Control Center',
      tipSub: 'Double-click Aura-Studio.bat anytime to open the visual Control Center, repair after an official update, or uninstall in 1 click.',
      uploadingVid: 'Uploading video...',
      uploadingImg: 'Optimizing & uploading image...',
      dupVid: 'Selected existing video from library!',
      savedVidMsg: 'Video saved & applied!',
      dupImg: 'Selected existing image from library!',
      savedImgMsg: 'Image saved & applied!',
      savedGreeting: 'Saved ✓',
      clearedGreeting: 'Greetings cleared',
      templates: [
        'Ready to craft something remarkable?',
        'What are we building today?',
        'Aura Studio online — let’s ship.'
      ]
    }
  };

  const ACCENT_SWATCHES = ['#38bdf8', '#a855f7', '#fb7185', '#2dd4bf', '#f59e0b', '#34d399'];

  function authHeaders(extra = {}) {
    const h = Object.assign({}, extra);
    if (window.__AGY_MEDIA_TOKEN__) {
      h['X-Aura-Token'] = String(window.__AGY_MEDIA_TOKEN__);
    }
    return h;
  }

  function compressAvatarFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 192;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const c2d = canvas.getContext('2d');
          const natW = img.naturalWidth || size;
          const natH = img.naturalHeight || size;
          const side = Math.min(natW, natH);
          const sx = Math.max(0, Math.floor((natW - side) / 2));
          const sy = Math.max(0, Math.floor((natH - side) / 2));
          c2d.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          const out = canvas.toDataURL('image/webp', 0.88);
          callback(out && out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/png'));
        } catch (e) {
          callback(String(reader.result || ''));
        }
      };
      img.onerror = () => callback(String(reader.result || ''));
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  function compressWallpaperImageFile(file, maxDim = 2560) {
    if (!file || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
      return Promise.resolve(file);
    }
    const lowerName = String(file.name || '').toLowerCase();
    const lowerType = String(file.type || '').toLowerCase();
    if (lowerType === 'image/gif' || lowerType === 'image/svg+xml' || /\.(gif|svg)$/i.test(lowerName)) {
      return Promise.resolve(file);
    }
    return new Promise((resolve) => {
      const objUrl = URL.createObjectURL(file);
      const img = new Image();
      const cleanup = () => { try { URL.revokeObjectURL(objUrl); } catch (e) {} };
      img.onload = () => {
        try {
          const natW = img.naturalWidth || 0;
          const natH = img.naturalHeight || 0;
          const longest = Math.max(natW, natH);
          if (!longest || (longest <= maxDim && file.size <= 1.5 * 1024 * 1024)) {
            cleanup();
            resolve(file);
            return;
          }
          const scale = longest > maxDim ? (maxDim / longest) : 1;
          const targetW = Math.max(1, Math.round(natW * scale));
          const targetH = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const c2d = canvas.getContext('2d');
          if (!c2d) {
            cleanup();
            resolve(file);
            return;
          }
          c2d.drawImage(img, 0, 0, targetW, targetH);
          cleanup();
          if (typeof canvas.toBlob === 'function') {
            canvas.toBlob((blob) => {
              canvas.width = 0;
              canvas.height = 0;
              if (blob && blob.size > 0 && (longest > maxDim || blob.size < file.size)) {
                const base = String(file.name || 'wallpaper').replace(/\.[^.]+$/, '');
                resolve(new File([blob], `${base}.webp`, { type: 'image/webp' }));
              } else {
                resolve(file);
              }
            }, 'image/webp', 0.88);
          } else {
            canvas.width = 0;
            canvas.height = 0;
            resolve(file);
          }
        } catch (e) {
          cleanup();
          resolve(file);
        }
      };
      img.onerror = () => { cleanup(); resolve(file); };
      img.src = objUrl;
    });
  }

  async function uploadMediaToServer(file, fallbackName) {
    const base = window.__AGY_MEDIA_BASE_URL__ ? String(window.__AGY_MEDIA_BASE_URL__).replace(/\/+$/, '') : '';
    if (!base) return null;
    try {
      const resp = await fetch(`${base}/upload?name=${encodeURIComponent(file.name || fallbackName)}`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': file.type || 'application/octet-stream' }),
        body: file
      });
      if (resp.ok) {
        const info = await resp.json();
        if (info && info.url) return info;
      }
    } catch (err) {}
    return null;
  }

  function openCustomThemeModal() {
    let backdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'agy-custom-theme-modal-backdrop';
      backdrop.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 28px;
        background: rgba(2, 5, 12, 0.76);
      `;
      backdrop.innerHTML = `<div id="agy-custom-theme-modal-dialog" style="background: rgba(9, 13, 24, 0.98); border: 1px solid rgba(56, 189, 248, 0.34); border-radius: 20px; width: 100%; max-width: 940px; height: 86vh; max-height: 840px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 28px 80px rgba(0, 0, 0, 0.92), 0 0 40px rgba(56, 189, 248, 0.16); font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;"></div>`;
      document.body.appendChild(backdrop);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.style.display = 'none';
      });
      if (window.__AGY_MODAL_AC__) {
        try { window.__AGY_MODAL_AC__.abort(); } catch (e) {}
      }
      window.__AGY_MODAL_AC__ = new AbortController();
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.style.display !== 'none') {
          backdrop.style.display = 'none';
        }
      }, { signal: window.__AGY_MODAL_AC__.signal });
    }

    backdrop.style.display = 'flex';
    const dialog = backdrop.querySelector('#agy-custom-theme-modal-dialog');
    let activeTab = window.__AGY_STUDIO_TAB__ || 'themes';
    let themeFilter = 'all';
    let statusBanner = '';

    function closeHostModalsForPreview() {
      backdrop.style.display = 'none';
      const settingsBox = document.querySelector('.settings-modal-container');
      if (settingsBox) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }));
      }
    }

    function triggerRevealOnReady(kind) {
      if (!getState().sketchReveal) return;
      if (kind === 'video') {
        const vidEl = document.getElementById('agy-live-bg-video');
        if (vidEl) {
          const onReady = () => triggerSketchBloomReveal(false);
          if (vidEl.readyState >= 2) onReady();
          else vidEl.addEventListener('loadeddata', onReady, { once: true });
        }
      } else {
        const imgEl = document.getElementById('agy-live-bg-img');
        if (imgEl) {
          const onReady = () => triggerSketchBloomReveal(false);
          if (imgEl.complete) onReady();
          else imgEl.addEventListener('load', onReady, { once: true });
        }
      }
    }

    async function handleMediaFile(file) {
      if (!file) return;
      const st0 = getState();
      const t = I18N[st0.lang === 'en' ? 'en' : 'fr'];
      const isVideo = (file.type && file.type.startsWith('video/')) || /\.(mp4|webm|mov|m4v)$/i.test(file.name || '');
      const kind = isVideo ? 'video' : 'image';
      statusBanner = isVideo ? t.uploadingVid : t.uploadingImg;
      renderAll();

      const preparedFile = isVideo ? file : await compressWallpaperImageFile(file, 2560);
      const uploaded = await uploadMediaToServer(preparedFile, isVideo ? 'custom.mp4' : 'custom.webp');
      let mediaUrl = uploaded && uploaded.url ? uploaded.url : '';
      const displayName = (uploaded && uploaded.name) || preparedFile.name || (isVideo ? t.savedVid : t.savedImg);

      if (!mediaUrl) {
        if (isVideo) {
          mediaUrl = URL.createObjectURL(preparedFile);
        } else {
          mediaUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => resolve('');
            reader.readAsDataURL(preparedFile);
          });
        }
      }
      if (!mediaUrl) {
        statusBanner = '';
        renderAll();
        return;
      }

      const nextList = upsertSavedMedia(kind, { url: mediaUrl, name: displayName, addedAt: Date.now() });
      if (isVideo) {
        applyTheme({ wpMode: 'video', customVideo: mediaUrl, savedVideos: nextList, wpEnabled: true });
        statusBanner = uploaded && uploaded.duplicate ? t.dupVid : t.savedVidMsg;
      } else {
        applyTheme({ wpMode: 'image', customWp: mediaUrl, savedImages: nextList, wpEnabled: true });
        statusBanner = uploaded && uploaded.duplicate ? t.dupImg : t.savedImgMsg;
      }
      renderAll();
      triggerRevealOnReady(kind);
    }

    async function deleteSavedMediaItem(kind, targetUrl) {
      const isVideo = kind === 'video';
      const isAudio = kind === 'audio';
      const base = window.__AGY_MEDIA_BASE_URL__ ? String(window.__AGY_MEDIA_BASE_URL__).replace(/\/+$/, '') : '';
      if (base && canonicalMediaKey(targetUrl).startsWith('user_media/')) {
        try {
          const resp = await fetch(`${base}/delete_media`, {
            method: 'POST',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({ url: targetUrl })
          });
          if (resp.ok) {
            const info = await resp.json();
            if (info && info.media) window.__AGY_USER_MEDIA__ = info.media;
          }
        } catch (err) {}
      }
      const nextList = removeSavedMediaFromStore(kind, targetUrl);
      const curSt = getState();
      const patch = isVideo ? { savedVideos: nextList } : (isAudio ? { taskVoices: nextList } : { savedImages: nextList });
      if (isVideo && isSameMediaUrl(curSt.customVideo, targetUrl)) patch.customVideo = '';
      else if (!isVideo && !isAudio && isSameMediaUrl(curSt.customWp, targetUrl)) patch.customWp = '';
      applyTheme(patch);
      renderAll();
    }

    function renderAll() {
      const st = getState();
      const lang = st.lang === 'en' ? 'en' : 'fr';
      const t = I18N[lang];
      const baseMain = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
      const mainTheme = withAccentOverride(baseMain, st.accentOverride);
      const priInk = typeof contrastInk === 'function' ? contrastInk(mainTheme.primary) : '#050812';
      const effUserAv = st.userAvatar === 'none' ? '' : (st.userAvatar || baseMain.userAvatar || '');
      const effAgentAv = st.agentAvatar === 'none' ? '' : (st.agentAvatar || baseMain.agentAvatar || '');

      const tabOrder = ['themes', 'style', 'exp', 'system'];
      const tabBarHtml = tabOrder.map((tabId) => {
        const isAct = activeTab === tabId;
        return `<button type="button" class="aura-tab-btn" data-tab="${tabId}" style="padding: 9px 16px; border: none; border-bottom: 2px solid ${isAct ? mainTheme.primary : 'transparent'}; background: ${isAct ? 'rgba(255,255,255,0.06)' : 'transparent'}; color: ${isAct ? '#ffffff' : '#94a3b8'}; font-size: 13px; font-weight: ${isAct ? '600' : '500'}; border-radius: 8px 8px 0 0; cursor: pointer; transition: all 0.15s ease;">${t.tabs[tabId]}</button>`;
      }).join('');

      let bodyHtml = '';
      if (activeTab === 'themes') {
        const isVideoTab = st.wpMode === 'video';
        const builtInKeys = THEME_KEYS.filter((name) => {
          const th = THEMES[name] || {};
          const isLive = Boolean(th.wallpaperVideo || th.mediaType === 'video');
          if (isVideoTab ? !isLive : isLive) return false;
          if (!isVideoTab && themeFilter === 'dark' && th.isLight) return false;
          if (!isVideoTab && themeFilter === 'light' && !th.isLight) return false;
          return true;
        });
        const savedItems = getMediaLibrary(isVideoTab ? 'video' : 'image');
        const totalCount = builtInKeys.length + (themeFilter === 'all' || isVideoTab ? savedItems.length : 0);

        const builtInHtml = builtInKeys.map((name) => {
          const th = THEMES[name];
          const activeCustom = isVideoTab ? st.customVideo : st.customWp;
          const isSelected = name === st.themeName && !activeCustom;
          const wpThumb = resolveMediaUrl(th.wallpaper);
          const thumbBg = wpThumb
            ? `linear-gradient(180deg, rgba(6,10,20,0.06) 0%, rgba(6,10,20,0.82) 100%), url('${sanitizeCssUrl(wpThumb)}')`
            : (th.pureBg || th.bg);
          return `
            <div class="agy-preset-card" data-name="${escapeHtml(name)}" style="border-radius: 14px; border: ${isSelected ? `1.8px solid ${mainTheme.primary}` : '1px solid rgba(255,255,255,0.12)'}; background: rgba(12, 17, 30, 0.90); overflow: hidden; cursor: pointer; display: flex; flex-direction: column; box-shadow: ${isSelected ? `0 0 22px ${mainTheme.glow}` : 'none'}; transition: all 0.18s ease;">
              <div style="height: 102px; width: 100%; background-image: ${thumbBg}; background-size: cover; background-position: ${th.bgPosition || 'center'}; position: relative; display: flex; align-items: flex-end; justify-content: space-between; padding: 10px 12px;">
                <span style="font-size: 13.5px; font-weight: 700; color: #ffffff; padding: 3px 9px; border-radius: 8px; background: rgba(6, 10, 20, 0.72); border: 1px solid rgba(255,255,255,0.12);">${escapeHtml(name)}</span>
                <span style="font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; background: ${th.isLight ? 'rgba(255,255,255,0.92)' : 'rgba(8,12,24,0.82)'}; border: 1px solid ${th.isLight ? 'rgba(15,23,42,0.20)' : 'rgba(255,255,255,0.22)'}; color: ${th.isLight ? '#0f172a' : '#f8fafc'};">${th.isLight ? 'LIGHT' : 'DARK'}</span>
              </div>
              <div style="padding: 11px 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                <span style="font-size: 12px; color: #cbd5e1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(th.concept || '')}</span>
                <div style="flex-shrink:0;">${isSelected ? CHECK_SVG : ''}</div>
              </div>
            </div>
          `;
        }).join('');

        const savedHtml = savedItems.map((item) => {
          const resolvedUrl = resolveMediaUrl(item.url);
          const isSelected = isVideoTab ? isSameMediaUrl(st.customVideo, item.url) : isSameMediaUrl(st.customWp, item.url);
          const displayName = item.name || deriveMediaName(item.url, isVideoTab ? t.savedVid : t.savedImg);
          const previewInner = isVideoTab
            ? `<video class="agy-saved-vid-thumb" src="${escapeHtml(resolvedUrl)}#t=0.5" muted loop playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;"></video><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.12),rgba(10,14,24,0.86));pointer-events:none;"></div><span style="position:absolute;top:8px;left:10px;z-index:3;font-size:10px;font-weight:600;padding:2px 7px;border-radius:999px;background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.4);color:#bae6fd;">${t.tagVid}</span>`
            : `<div style="position:absolute;inset:0;background-image:linear-gradient(180deg,rgba(0,0,0,0.12),rgba(10,14,24,0.86)),url('${sanitizeCssUrl(resolvedUrl)}');background-size:cover;background-position:center;pointer-events:none;"></div><span style="position:absolute;top:8px;left:10px;z-index:3;font-size:10px;font-weight:600;padding:2px 7px;border-radius:999px;background:rgba(15,23,42,0.8);border:1px solid rgba(251,191,36,0.4);color:#fde68a;">${t.tagImg}</span>`;
          return `
            <div class="agy-saved-media-card" data-url="${escapeHtml(item.url)}" data-kind="${isVideoTab ? 'video' : 'image'}" style="border-radius: 14px; border: ${isSelected ? `1.8px solid ${mainTheme.primary}` : '1px solid rgba(255,255,255,0.10)'}; background: rgba(12, 17, 30, 0.88); overflow: hidden; cursor: pointer; display: flex; flex-direction: column;">
              <div style="height: 100px; width: 100%; position: relative; display: flex; align-items: flex-end; padding: 10px 14px; background: rgba(15, 20, 34, 0.9);">
                ${previewInner}
                <button type="button" class="agy-saved-delete-btn" data-url="${escapeHtml(item.url)}" title="${t.delTip}" style="position:absolute;top:8px;right:8px;z-index:4;width:26px;height:26px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:rgba(10,12,18,0.78);color:#fca5a5;display:flex;align-items:center;justify-content:center;cursor:pointer;">✕</button>
                <span style="position:relative;z-index:3;font-size:13px;font-weight:600;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,0.85);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${escapeHtml(displayName)}</span>
              </div>
              <div style="padding: 11px 14px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 12px; color: #94a3b8;">${isVideoTab ? t.savedVid : t.savedImg}</span>
                <div>${isSelected ? CHECK_SVG : ''}</div>
              </div>
            </div>
          `;
        }).join('');

        bodyHtml = `
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 14px; border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); margin-bottom: 16px;">
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 7px; font-size: 13px; color: #f8fafc; font-weight: 500; cursor: pointer;">
                <input id="agy-wp-toggle" type="checkbox" ${st.wpEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                ${t.backdrop}
              </label>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: #cbd5e1;">
                ${t.dim}
                <input id="agy-dim-slider" type="range" min="15" max="92" value="${st.dimming}" style="width: 104px; cursor: pointer; accent-color: ${mainTheme.primary};" />
                <span id="agy-dim-val" style="min-width: 34px; text-align: right; color: #94a3b8;">${st.dimming}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: #cbd5e1;">
                ${t.blur}
                <input id="agy-blur-slider" type="range" min="0" max="16" value="${st.glassBlur}" style="width: 84px; cursor: pointer; accent-color: ${mainTheme.primary};" />
                <span id="agy-blur-val" style="min-width: 32px; text-align: right; color: #94a3b8;">${st.glassBlur}px</span>
              </label>
            </div>
            <div style="display: inline-flex; border-radius: 9px; overflow: hidden; border: 1px solid ${mainTheme.borderColor}; background: rgba(0,0,0,0.32);">
              <button id="agy-mode-image" type="button" style="padding: 6px 13px; font-size: 12px; cursor: pointer; border: none; background: ${!isVideoTab ? mainTheme.primary : 'transparent'}; color: ${!isVideoTab ? priInk : '#cbd5e1'}; font-weight: 600;">${t.modeImg}</button>
              <button id="agy-mode-video" type="button" style="padding: 6px 13px; font-size: 12px; cursor: pointer; border: none; background: ${isVideoTab ? mainTheme.primary : 'transparent'}; color: ${isVideoTab ? priInk : '#cbd5e1'}; font-weight: 600;">${t.modeVid}</button>
            </div>
          </div>

          <label id="aura-dropzone" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 14px; border-radius: 14px; border: 1.5px dashed ${mainTheme.borderColor}; background: rgba(15, 23, 42, 0.42); cursor: pointer; margin-bottom: 16px; text-align: center; transition: border-color 0.15s ease, background 0.15s ease;">
            <div style="font-size: 13px; font-weight: 600; color: #f8fafc;">${t.dropTitle}</div>
            <div style="font-size: 11.5px; color: #cbd5e1;">${statusBanner || t.dropSub}</div>
            <input id="agy-wp-upload" type="file" accept="image/*,video/mp4,video/webm,video/quicktime,video/*" style="display: none;" />
          </label>

          <div style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 15px; font-weight: 600; color: #ffffff;">${isVideoTab ? t.galleryVidTitle : t.galleryImgTitle} (${totalCount})</div>
              <div style="font-size: 12px; color: #cbd5e1;">${isVideoTab ? t.galleryVidSub : t.galleryImgSub}</div>
            </div>
            ${!isVideoTab ? `
            <div style="display: inline-flex; gap: 5px;">
              ${[['all', t.filterAll], ['dark', t.filterDark], ['light', t.filterLight]].map(([fk, fl]) => `<button type="button" class="aura-cat-filter" data-filter="${fk}" style="padding: 5px 11px; border-radius: 8px; border: 1px solid ${themeFilter === fk ? mainTheme.primary : 'rgba(255,255,255,0.16)'}; background: ${themeFilter === fk ? mainTheme.primary : 'rgba(255,255,255,0.06)'}; color: ${themeFilter === fk ? priInk : '#e2e8f0'}; font-size: 11.5px; font-weight: 600; cursor: pointer;">${fl}</button>`).join('')}
            </div>` : ''}
          </div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;">
            ${builtInHtml}
            ${(themeFilter === 'all' || isVideoTab) ? savedHtml : ''}
            ${isVideoTab && totalCount === 0 ? `<div style="grid-column: 1 / -1; padding: 20px; border-radius: 12px; border: 1px dashed rgba(148,163,184,0.28); color: #cbd5e1; font-size: 12.5px; text-align: center;">${t.emptyVideo}</div>` : ''}
          </div>
        `;
      } else if (activeTab === 'style') {
        const swatchesHtml = ACCENT_SWATCHES.map((hex) => {
          const isSel = st.accentOverride.toLowerCase() === hex.toLowerCase();
          return `<button type="button" class="aura-swatch-btn" data-hex="${hex}" title="${hex}" style="width: 28px; height: 28px; border-radius: 999px; background: ${hex}; border: ${isSel ? '2.5px solid #ffffff' : '1.5px solid rgba(255,255,255,0.25)'}; cursor: pointer; box-shadow: ${isSel ? `0 0 12px ${hex}` : 'none'};"></button>`;
        }).join('');

        bodyHtml = `
          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 20px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.accentTitle}</div>
              <div style="font-size: 12px; color: #94a3b8;">${t.accentSub}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              ${swatchesHtml}
              <input id="aura-accent-picker" type="color" value="${mainTheme.primary}" style="width: 30px; height: 30px; border: none; background: transparent; cursor: pointer;" />
              <button id="aura-accent-reset" type="button" style="padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); color: #cbd5e1; font-size: 11.5px; cursor: pointer;">${t.accentReset}</button>
            </div>
          </div>

          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 20px; margin-bottom: 22px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.avatarsTitle}</div>
                <div style="font-size: 12px; color: #94a3b8;">${t.avatarsSub}</div>
              </div>
              <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <div id="agy-user-av-preview" style="width: 34px; height: 34px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.primary}; background: rgba(255,255,255,0.06) ${effUserAv ? `url('${resolveMediaUrl(effUserAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #94a3b8;">${effUserAv ? '' : 'U'}</div>
                  <label style="padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid ${mainTheme.borderColor}; color: #f8fafc; font-size: 12px; cursor: pointer;">${t.userBtn}<input id="agy-user-av-upload" type="file" accept="image/*" style="display:none;" /></label>
                  <button id="agy-user-av-clear" type="button" style="padding: 5px 8px; border-radius: 8px; background: transparent; border: 1px solid rgba(255,255,255,0.14); color: #94a3b8; font-size: 11.5px; cursor: pointer;">Off</button>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <div id="agy-agent-av-preview" style="width: 34px; height: 34px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.secondary || mainTheme.primary}; background: rgba(255,255,255,0.06) ${effAgentAv ? `url('${resolveMediaUrl(effAgentAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #94a3b8;">${effAgentAv ? '' : 'AI'}</div>
                  <label style="padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid ${mainTheme.borderColor}; color: #f8fafc; font-size: 12px; cursor: pointer;">${t.agentBtn}<input id="agy-agent-av-upload" type="file" accept="image/*" style="display:none;" /></label>
                  <button id="agy-agent-av-clear" type="button" style="padding: 5px 8px; border-radius: 8px; background: transparent; border: 1px solid rgba(255,255,255,0.14); color: #94a3b8; font-size: 11.5px; cursor: pointer;">Off</button>
                </div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 22px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08);">
              <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #94a3b8;">${t.size}<input id="agy-av-size" type="range" min="22" max="52" value="${st.avatarSize}" style="width: 100px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-av-size-val">${st.avatarSize}px</span></label>
              <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #94a3b8;">${t.radius}<input id="agy-av-rad" type="range" min="0" max="50" value="${st.avatarRadius}" style="width: 100px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-av-rad-val">${st.avatarRadius}%</span></label>
            </div>
          </div>

          <div style="margin-bottom: 22px;">
            <div style="font-size: 14.5px; font-weight: 600; color: #fff; margin-bottom: 3px;">${t.bubbleTitle}</div>
            <div style="font-size: 12px; color: #94a3b8; margin-bottom: 12px;">${t.bubbleSub}</div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
              ${THEME_KEYS.map((name) => {
                const th = withAccentOverride(THEMES[name], st.accentOverride);
                const isSel = name === st.bubbleName;
                return `
                  <div class="agy-bubble-card" data-name="${escapeHtml(name)}" style="border-radius: 13px; border: ${isSel ? `1.6px solid ${mainTheme.primary}` : '1px solid rgba(255,255,255,0.10)'}; background: ${isSel ? 'rgba(24, 38, 68, 0.72)' : 'rgba(12, 16, 28, 0.82)'}; padding: 20px 16px 14px; cursor: pointer; display: flex; flex-direction: column; gap: 12px;">
                    <div style="display: flex; justify-content: center;">
                      <div style="width: 196px; height: 44px; padding: 1.2px; border-radius: 12px; background: ${th.frameBg}; box-shadow: 0 4px 14px rgba(0,0,0,0.45), 0 0 10px ${th.glow};">
                        <div style="width: 100%; height: 100%; background: ${th.bg}; border-radius: 11px; display: flex; align-items: center; padding: 0 16px;">
                          <span style="font-size: 13px; font-weight: 500; color: ${th.textColor};">${t.bubbleSample}</span>
                        </div>
                      </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <span style="font-size: 13px; font-weight: 500; color: #e2e8f0;">${escapeHtml(name)}</span>
                      <div>${isSel ? CHECK_SVG : ''}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div>
            <div style="font-size: 14.5px; font-weight: 600; color: #fff; margin-bottom: 3px;">${t.composerTitle}</div>
            <div style="font-size: 12px; color: #94a3b8; margin-bottom: 12px;">${t.composerSub}</div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
              ${Object.entries(t.inputStyles).map(([key, item]) => {
                const isSel = key === st.inputStyle;
                return `
                  <div class="agy-input-card" data-style="${key}" style="border-radius: 13px; border: ${isSel ? `1.6px solid ${mainTheme.primary}` : '1px solid rgba(255,255,255,0.10)'}; background: ${isSel ? 'rgba(24, 38, 68, 0.72)' : 'rgba(12, 16, 28, 0.82)'}; padding: 15px 16px; cursor: pointer; display: flex; flex-direction: column; gap: 11px;">
                    <div style="padding: 1.5px; border-radius: 10px; background: ${key === 'double_gold' ? 'linear-gradient(135deg,#f59e0b,#fbbf24)' : mainTheme.frameBg};">
                      <div style="background: ${key === 'glass' ? mainTheme.inputGlassBg : mainTheme.inputCardBg}; border-radius: 9px; padding: 8px 12px; font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                        <span>${t.composerHint}</span>
                        <span style="color: ${mainTheme.primary}; font-size: 11px;">${t.composerSend}</span>
                      </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 13px; font-weight: 600; color: #e2e8f0;">${item.label}</div>
                        <div style="font-size: 11.5px; color: #94a3b8;">${item.desc}</div>
                      </div>
                      <div>${isSel ? CHECK_SVG : ''}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else if (activeTab === 'exp') {
        const voices = getMediaLibrary('audio');
        const voicesHtml = voices.length === 0
          ? `<div style="font-size: 12px; color: #64748b; padding: 6px 2px;">${t.noAudio}</div>`
          : voices.map((v, idx) => `
              <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.03);">
                <span style="font-size:11px;color:${mainTheme.primary};">#${idx + 1}</span>
                <span style="flex:1;font-size:12px;color:#e2e8f0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(v.name)}</span>
                <button type="button" class="agy-tv-play-btn" data-url="${escapeHtml(v.url)}" style="padding:3px 7px;border-radius:6px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);color:#e2e8f0;font-size:11px;cursor:pointer;">▶</button>
                <button type="button" class="agy-tv-del-btn" data-url="${escapeHtml(v.url)}" style="padding:3px 7px;border-radius:6px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.3);color:#fca5a5;font-size:11px;cursor:pointer;">✕</button>
              </div>
            `).join('');

        bodyHtml = `
          <div style="border: 1px solid ${mainTheme.borderColor}; background: linear-gradient(135deg, rgba(16, 26, 48, 0.84), rgba(14, 18, 36, 0.78)); border-radius: 14px; padding: 16px 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px;">
              <div>
                <div style="font-size: 14.5px; font-weight: 700; color: #f8fafc;">${t.petTitle}</div>
                <div style="font-size: 12px; color: #94a3b8;">${t.petSub}</div>
              </div>
              <input id="agy-pet-toggle" type="checkbox" ${st.petEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; transform: scale(1.2); cursor: pointer;" />
            </div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
              <div style="display: inline-flex; border-radius: 9px; overflow: hidden; border: 1px solid ${mainTheme.borderColor}; background: rgba(0,0,0,0.32);">
                <button type="button" class="aura-pet-type" data-pet="cat" style="padding: 6px 12px; border: none; cursor: pointer; font-size: 12px; font-weight: 600; background: ${st.petType === 'cat' ? mainTheme.primary : 'transparent'}; color: ${st.petType === 'cat' ? priInk : '#e2e8f0'};">${t.petCat}</button>
                <button type="button" class="aura-pet-type" data-pet="dog" style="padding: 6px 12px; border: none; cursor: pointer; font-size: 12px; font-weight: 600; background: ${st.petType === 'dog' ? mainTheme.primary : 'transparent'}; color: ${st.petType === 'dog' ? priInk : '#e2e8f0'};">${t.petDog}</button>
                <button type="button" class="aura-pet-type" data-pet="fox" style="padding: 6px 12px; border: none; cursor: pointer; font-size: 12px; font-weight: 600; background: ${st.petType === 'fox' ? mainTheme.primary : 'transparent'}; color: ${st.petType === 'fox' ? priInk : '#e2e8f0'};">${t.petFox}</button>
              </div>
              <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #cbd5e1;">
                ${t.petSizeLbl}
                <input id="agy-pet-size" type="range" min="100" max="200" value="${st.petSize}" style="width: 92px; accent-color: ${mainTheme.primary}; cursor: pointer;" />
                <span id="agy-pet-size-val">${st.petSize}px</span>
              </label>
            </div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08);">
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <span style="font-size: 11.5px; color: #cbd5e1;">${t.petCoatLbl} :</span>
                ${Object.entries(t.petCoats).map(([ck, cl]) => `<button type="button" class="aura-pet-coat" data-coat="${ck}" style="padding: 4px 9px; border-radius: 7px; border: 1px solid ${st.petCoat === ck ? mainTheme.primary : 'rgba(255,255,255,0.16)'}; background: ${st.petCoat === ck ? mainTheme.primary : 'rgba(255,255,255,0.06)'}; color: ${st.petCoat === ck ? priInk : '#e2e8f0'}; font-size: 11.5px; font-weight: 600; cursor: pointer;">${cl}</button>`).join('')}
              </div>
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <span style="font-size: 11.5px; color: #cbd5e1;">${t.petAccLbl} :</span>
                ${Object.entries(t.petAccs).map(([ak, al]) => `<button type="button" class="aura-pet-acc" data-acc="${ak}" style="padding: 4px 9px; border-radius: 7px; border: 1px solid ${st.petAcc === ak ? mainTheme.primary : 'rgba(255,255,255,0.16)'}; background: ${st.petAcc === ak ? mainTheme.primary : 'rgba(255,255,255,0.06)'}; color: ${st.petAcc === ak ? priInk : '#e2e8f0'}; font-size: 11.5px; font-weight: 600; cursor: pointer;">${al}</button>`).join('')}
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 16px;">
            <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.bootTitle}</div>
                  <div style="font-size: 11.5px; color: #94a3b8;">${t.bootSub}</div>
                </div>
                <input id="agy-boot-toggle" type="checkbox" ${st.bootIntro ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; transform: scale(1.15); cursor: pointer;" />
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 12px; color: #94a3b8; white-space: nowrap;">${t.operatorLbl} :</span>
                <input id="agy-operator-input" type="text" maxlength="24" value="${escapeHtml(st.operatorName || 'OPERATOR')}" style="flex: 1; background: rgba(0,0,0,0.36); color: #f8fafc; border: 1px solid ${mainTheme.borderColor}; border-radius: 7px; padding: 6px 9px; font-size: 12px;" />
              </div>
              <button id="agy-replay-boot-btn" type="button" style="align-self: flex-start; padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid ${mainTheme.borderColor}; color: #e2e8f0; font-size: 12px; cursor: pointer;">${t.replayBoot}</button>
            </div>

            <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.sketchTitle}</div>
                  <div style="font-size: 11.5px; color: #94a3b8;">${t.sketchSub}</div>
                </div>
                <input id="agy-sketch-toggle" type="checkbox" ${st.sketchReveal ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; transform: scale(1.15); cursor: pointer;" />
              </div>
              <button id="agy-replay-reveal-btn" type="button" style="align-self: flex-start; padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid ${mainTheme.borderColor}; color: #e2e8f0; font-size: 12px; cursor: pointer;">${t.replayReveal}</button>
            </div>
          </div>

          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 18px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.greetingTitle}</div>
                <div style="font-size: 11.5px; color: #94a3b8;">${t.greetingSub}</div>
              </div>
              <div style="display: flex; align-items: center; gap: 10px;">
                <span id="agy-greeting-msg" style="font-size: 11.5px; color: ${mainTheme.primary};"></span>
                <input id="agy-greeting-toggle" type="checkbox" ${st.tawaGreeting ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; transform: scale(1.15); cursor: pointer;" />
              </div>
            </div>
            <textarea id="agy-greeting-lines" rows="3" placeholder="${t.greetingPlaceholder}" style="width: 100%; box-sizing: border-box; background: rgba(0,0,0,0.38); color: #f8fafc; border: 1px solid ${mainTheme.borderColor}; border-radius: 8px; padding: 9px 11px; font-size: 12.5px; line-height: 1.5; resize: vertical;">${escapeHtml((st.customGreetings || []).join('\n'))}</textarea>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <button id="agy-greeting-tpl" type="button" style="padding: 5px 11px; border-radius: 8px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.14); color: #cbd5e1; font-size: 11.5px; cursor: pointer;">${t.fillTemplates}</button>
              <div style="display: flex; gap: 8px;">
                <button id="agy-greeting-reset" type="button" style="padding: 5px 11px; border-radius: 8px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14); color: #cbd5e1; font-size: 11.5px; cursor: pointer;">${t.clearAll}</button>
                <button id="agy-greeting-save" type="button" style="padding: 5px 14px; border-radius: 8px; background: ${mainTheme.primary}; color: ${priInk}; font-weight: 600; font-size: 12px; border: none; cursor: pointer;">${t.saveBtn}</button>
              </div>
            </div>
          </div>

          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.soundTitle}</div>
                <div style="font-size: 11.5px; color: #94a3b8;">${t.soundSub}</div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <input id="agy-task-voice-toggle" type="checkbox" ${st.taskVoiceEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; transform: scale(1.15); cursor: pointer;" />
                <button id="agy-task-voice-test" type="button" style="padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); color: #e2e8f0; font-size: 12px; cursor: pointer;">${t.testSound}</button>
                <label style="padding: 5px 11px; border-radius: 8px; background: ${mainTheme.primary}; color: ${priInk}; font-weight: 600; font-size: 12px; cursor: pointer;">${t.addSound}<input id="agy-task-voice-upload" type="file" multiple accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac" style="display:none;" /></label>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 12px; color: #94a3b8;">${t.volume}</span>
              <input id="agy-task-voice-vol" type="range" min="0" max="100" value="${st.taskVoiceVol}" style="flex: 1; accent-color: ${mainTheme.primary}; cursor: pointer;" />
              <span id="agy-task-voice-vol-val" style="min-width: 36px; text-align: right; font-size: 12px; color: #cbd5e1;">${st.taskVoiceVol}%</span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 6px; max-height: 130px; overflow-y: auto;">${voicesHtml}</div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 20px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.langTitle}</div>
              <div style="font-size: 12px; color: #94a3b8;">${t.langSub}</div>
            </div>
            <div style="display: inline-flex; border-radius: 9px; overflow: hidden; border: 1px solid ${mainTheme.borderColor};">
              <button type="button" class="aura-lang-opt" data-lang="fr" style="padding: 7px 14px; border: none; cursor: pointer; font-size: 12.5px; font-weight: 600; background: ${lang === 'fr' ? mainTheme.primary : 'rgba(255,255,255,0.05)'}; color: ${lang === 'fr' ? priInk : '#e2e8f0'};">Français</button>
              <button type="button" class="aura-lang-opt" data-lang="en" style="padding: 7px 14px; border: none; cursor: pointer; font-size: 12.5px; font-weight: 600; background: ${lang === 'en' ? mainTheme.primary : 'rgba(255,255,255,0.05)'}; color: ${lang === 'en' ? priInk : '#e2e8f0'};">English</button>
            </div>
          </div>

          <div style="border: 1px solid ${mainTheme.borderColor}; background: rgba(14, 21, 38, 0.72); border-radius: 14px; padding: 16px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: #f8fafc;">${t.cfgTitle}</div>
                <div style="font-size: 12px; color: #94a3b8;">${t.cfgSub}</div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button id="agy-export-btn" type="button" style="padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); color: #f8fafc; font-size: 12px; cursor: pointer;">${t.exportBtn}</button>
                <button id="agy-import-toggle" type="button" style="padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); color: #f8fafc; font-size: 12px; cursor: pointer;">${t.importBtn}</button>
              </div>
            </div>
            <div id="agy-import-box" style="display: none; flex-direction: column; gap: 8px;">
              <textarea id="agy-import-text" rows="4" placeholder='{"themeName":"Aura Nebula","lang":"fr",...}' style="width: 100%; box-sizing: border-box; background: rgba(0,0,0,0.38); color: #f8fafc; border: 1px solid ${mainTheme.borderColor}; border-radius: 8px; padding: 8px 10px; font-family: monospace; font-size: 12px;"></textarea>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span id="agy-import-msg" style="font-size: 12px; color: #fca5a5;"></span>
                <button id="agy-import-apply" type="button" style="padding: 6px 14px; border-radius: 8px; background: ${mainTheme.primary}; color: ${priInk}; font-weight: 600; font-size: 12px; border: none; cursor: pointer;">${t.applyJson}</button>
              </div>
            </div>
          </div>

          <div style="border: 1px solid rgba(239, 68, 68, 0.32); background: rgba(30, 14, 20, 0.55); border-radius: 14px; padding: 16px 20px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: #fecaca;">${t.resetTitle}</div>
              <div style="font-size: 12px; color: #fca5a5; opacity: 0.85;">${t.resetSub}</div>
            </div>
            <button id="agy-reset-btn" type="button" style="padding: 7px 14px; border-radius: 8px; background: rgba(239, 68, 68, 0.22); border: 1px solid rgba(239, 68, 68, 0.45); color: #fecaca; font-weight: 600; font-size: 12px; cursor: pointer;">${t.resetBtn}</button>
          </div>

          <div style="border: 1px solid rgba(56, 189, 248, 0.22); background: rgba(12, 22, 38, 0.55); border-radius: 14px; padding: 15px 18px;">
            <div style="font-size: 13px; font-weight: 600; color: #7dd3fc; margin-bottom: 3px;">${t.tipTitle}</div>
            <div style="font-size: 12px; color: #94a3b8; line-height: 1.5;">${t.tipSub}</div>
          </div>
        `;
      }

      dialog.style.borderColor = mainTheme.borderColor;
      dialog.innerHTML = `
        <div id="agy-custom-theme-modal-header" style="display: flex; justify-content: space-between; align-items: center; padding: 16px 24px 12px; background: ${mainTheme.modalHeaderBg || 'rgba(15, 22, 42, 0.92)'};">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, ${mainTheme.primary}, ${mainTheme.secondary || '#a855f7'}); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 18px ${mainTheme.glow};">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050812" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
            </div>
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 16px; font-weight: 700; color: #f8fafc;">${t.title}</span>
                <span id="agy-custom-theme-badge" style="font-size: 11px; padding: 2px 8px; border-radius: 999px; background: ${mainTheme.glow}; color: ${mainTheme.primary}; border: 1px solid ${mainTheme.borderColor}; font-weight: 600;">${escapeHtml(st.themeName)}</span>
              </div>
              <div style="font-size: 11.5px; color: #94a3b8;">${t.subtitle}</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="display: inline-flex; border-radius: 8px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); background: rgba(0,0,0,0.3);">
              <button type="button" class="aura-hdr-lang" data-lang="fr" style="padding: 4px 9px; border: none; cursor: pointer; font-size: 11px; font-weight: 700; background: ${lang === 'fr' ? mainTheme.primary : 'transparent'}; color: ${lang === 'fr' ? priInk : '#cbd5e1'};">FR</button>
              <button type="button" class="aura-hdr-lang" data-lang="en" style="padding: 4px 9px; border: none; cursor: pointer; font-size: 11px; font-weight: 700; background: ${lang === 'en' ? mainTheme.primary : 'transparent'}; color: ${lang === 'en' ? priInk : '#cbd5e1'};">EN</button>
            </div>
            <button id="agy-theme-modal-close-btn" type="button" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #cbd5e1; cursor: pointer; width: 32px; height: 32px; border-radius: 9px; font-size: 15px;">✕</button>
          </div>
        </div>
        <div style="display: flex; gap: 6px; padding: 0 24px; border-bottom: 1px solid rgba(255,255,255,0.08); background: rgba(12, 18, 34, 0.75);">
          ${tabBarHtml}
        </div>
        <div id="agy-theme-modal-body" style="flex: 1; overflow-y: auto; padding: 22px 28px 34px; color: #f8fafc;">
          ${bodyHtml}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 9px 24px; border-top: 1px solid rgba(255,255,255,0.08); background: rgba(7, 10, 20, 0.88); font-size: 11px; color: #94a3b8;">
          <span>Aura Studio v2.1 • Crafted by <strong style="color: ${mainTheme.primary};">Vendetta 237</strong></span>
          <span>Open Source MIT • FR / EN</span>
        </div>
      `;

      dialog.querySelector('#agy-theme-modal-close-btn').addEventListener('click', () => {
        backdrop.style.display = 'none';
      });
      dialog.querySelectorAll('.aura-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.tab || 'themes';
          window.__AGY_STUDIO_TAB__ = activeTab;
          renderAll();
        });
      });
      dialog.querySelectorAll('.aura-hdr-lang, .aura-lang-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyTheme({ lang: btn.dataset.lang === 'en' ? 'en' : 'fr' });
          renderAll();
        });
      });

      if (activeTab === 'themes') {
        const wpToggle = dialog.querySelector('#agy-wp-toggle');
        if (wpToggle) wpToggle.addEventListener('change', (e) => applyTheme({ wpEnabled: e.target.checked }));
        const dimSlider = dialog.querySelector('#agy-dim-slider');
        const dimVal = dialog.querySelector('#agy-dim-val');
        if (dimSlider) dimSlider.addEventListener('input', (e) => {
          const v = parseInt(e.target.value, 10);
          if (dimVal) dimVal.textContent = v + '%';
          applyTheme({ dimming: v }, { debounceSave: true });
        });
        const blurSlider = dialog.querySelector('#agy-blur-slider');
        const blurVal = dialog.querySelector('#agy-blur-val');
        if (blurSlider) blurSlider.addEventListener('input', (e) => {
          const v = parseInt(e.target.value, 10);
          if (blurVal) blurVal.textContent = v + 'px';
          applyTheme({ glassBlur: v }, { debounceSave: true });
        });
        const modeImg = dialog.querySelector('#agy-mode-image');
        const modeVid = dialog.querySelector('#agy-mode-video');
        if (modeImg) modeImg.addEventListener('click', () => { applyTheme({ wpMode: 'image', wpEnabled: true }); statusBanner = ''; renderAll(); });
        if (modeVid) modeVid.addEventListener('click', () => { applyTheme({ wpMode: 'video', wpEnabled: true }); statusBanner = ''; renderAll(); });

        const wpUpload = dialog.querySelector('#agy-wp-upload');
        if (wpUpload) wpUpload.addEventListener('change', (e) => {
          const f = e.target.files && e.target.files[0];
          wpUpload.value = '';
          if (f) handleMediaFile(f);
        });
        const dropzone = dialog.querySelector('#aura-dropzone');
        if (dropzone) {
          dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.style.background = 'rgba(56,189,248,0.12)'; });
          dropzone.addEventListener('dragleave', () => { dropzone.style.background = 'rgba(15,23,42,0.42)'; });
          dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.style.background = 'rgba(15,23,42,0.42)';
            const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) handleMediaFile(f);
          });
        }
        dialog.querySelectorAll('.aura-cat-filter').forEach((fb) => {
          fb.addEventListener('click', () => { themeFilter = fb.dataset.filter || 'all'; renderAll(); });
        });
        dialog.querySelectorAll('.agy-preset-card').forEach((card) => {
          card.addEventListener('click', () => {
            const name = card.dataset.name;
            const isVid = st.wpMode === 'video';
            applyTheme(isVid
              ? { themeName: name, bubbleName: name, customVideo: '', wpMode: 'video', wpEnabled: true }
              : { themeName: name, bubbleName: name, customWp: '', wpMode: 'image', wpEnabled: true });
            statusBanner = '';
            renderAll();
          });
        });
        dialog.querySelectorAll('.agy-saved-media-card').forEach((card) => {
          const vidThumb = card.querySelector('.agy-saved-vid-thumb');
          if (vidThumb) {
            card.addEventListener('mouseenter', () => vidThumb.play().catch(() => {}));
            card.addEventListener('mouseleave', () => vidThumb.pause());
          }
          card.addEventListener('click', () => {
            const url = card.dataset.url || '';
            const kind = card.dataset.kind || 'image';
            if (!url) return;
            applyTheme(kind === 'video' ? { wpMode: 'video', customVideo: url, wpEnabled: true } : { wpMode: 'image', customWp: url, wpEnabled: true });
            renderAll();
            triggerRevealOnReady(kind);
          });
        });
        dialog.querySelectorAll('.agy-saved-delete-btn').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (btn.dataset.url) deleteSavedMediaItem(st.wpMode === 'video' ? 'video' : 'image', btn.dataset.url);
          });
        });
      } else if (activeTab === 'style') {
        dialog.querySelectorAll('.aura-swatch-btn').forEach((b) => {
          b.addEventListener('click', () => { applyTheme({ accentOverride: b.dataset.hex || '' }); renderAll(); });
        });
        const accentPicker = dialog.querySelector('#aura-accent-picker');
        if (accentPicker) accentPicker.addEventListener('input', (e) => {
          applyTheme({ accentOverride: e.target.value }, { debounceSave: true });
        });
        const accentReset = dialog.querySelector('#aura-accent-reset');
        if (accentReset) accentReset.addEventListener('click', () => { applyTheme({ accentOverride: '' }); renderAll(); });

        const uUp = dialog.querySelector('#agy-user-av-upload');
        const uClr = dialog.querySelector('#agy-user-av-clear');
        const aUp = dialog.querySelector('#agy-agent-av-upload');
        const aClr = dialog.querySelector('#agy-agent-av-clear');
        if (uUp) uUp.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) compressAvatarFile(f, (d) => { applyTheme({ userAvatar: d }); renderAll(); }); });
        if (uClr) uClr.addEventListener('click', () => { applyTheme({ userAvatar: 'none' }); renderAll(); });
        if (aUp) aUp.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) compressAvatarFile(f, (d) => { applyTheme({ agentAvatar: d }); renderAll(); }); });
        if (aClr) aClr.addEventListener('click', () => { applyTheme({ agentAvatar: 'none' }); renderAll(); });

        const avSz = dialog.querySelector('#agy-av-size');
        const avSzV = dialog.querySelector('#agy-av-size-val');
        if (avSz) avSz.addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); if (avSzV) avSzV.textContent = v + 'px'; applyTheme({ avatarSize: v }, { debounceSave: true }); });
        const avRd = dialog.querySelector('#agy-av-rad');
        const avRdV = dialog.querySelector('#agy-av-rad-val');
        if (avRd) avRd.addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); if (avRdV) avRdV.textContent = v + '%'; applyTheme({ avatarRadius: v }, { debounceSave: true }); });

        dialog.querySelectorAll('.agy-bubble-card').forEach((card) => {
          card.addEventListener('click', () => { applyTheme({ bubbleName: card.dataset.name }); renderAll(); });
        });
        dialog.querySelectorAll('.agy-input-card').forEach((card) => {
          card.addEventListener('click', () => { applyTheme({ inputStyle: card.dataset.style }); renderAll(); });
        });
      } else if (activeTab === 'exp') {
        const petT = dialog.querySelector('#agy-pet-toggle');
        if (petT) petT.addEventListener('change', (e) => { applyTheme({ petEnabled: e.target.checked }); renderAll(); });
        dialog.querySelectorAll('.aura-pet-type').forEach((b) => {
          b.addEventListener('click', () => {
            const pt = (b.dataset.pet === 'dog' || b.dataset.pet === 'fox') ? b.dataset.pet : 'cat';
            const defCoat = pt === 'dog' ? 'shiba' : (pt === 'fox' ? 'fox' : 'cream');
            applyTheme({ petType: pt, petCoat: defCoat, petEnabled: true });
            renderAll();
          });
        });
        dialog.querySelectorAll('.aura-pet-coat').forEach((b) => {
          b.addEventListener('click', () => { applyTheme({ petCoat: b.dataset.coat || 'cream', petEnabled: true }); renderAll(); });
        });
        dialog.querySelectorAll('.aura-pet-acc').forEach((b) => {
          b.addEventListener('click', () => { applyTheme({ petAcc: b.dataset.acc || 'none', petEnabled: true }); renderAll(); });
        });
        const petSz = dialog.querySelector('#agy-pet-size');
        const petSzV = dialog.querySelector('#agy-pet-size-val');
        if (petSz) petSz.addEventListener('input', (e) => {
          const v = parseInt(e.target.value, 10);
          if (petSzV) petSzV.textContent = v + 'px';
          applyTheme({ petSize: v }, { debounceSave: true });
        });

        const bootT = dialog.querySelector('#agy-boot-toggle');
        if (bootT) bootT.addEventListener('change', (e) => applyTheme({ bootIntro: e.target.checked }));
        const opIn = dialog.querySelector('#agy-operator-input');
        if (opIn) opIn.addEventListener('input', (e) => applyTheme({ operatorName: e.target.value.trim() || 'OPERATOR' }, { debounceSave: true }));
        const repBoot = dialog.querySelector('#agy-replay-boot-btn');
        if (repBoot) repBoot.addEventListener('click', () => { closeHostModalsForPreview(); mountBootSequence(true); });

        const skT = dialog.querySelector('#agy-sketch-toggle');
        if (skT) skT.addEventListener('change', (e) => applyTheme({ sketchReveal: e.target.checked }));
        const repRev = dialog.querySelector('#agy-replay-reveal-btn');
        if (repRev) repRev.addEventListener('click', () => { closeHostModalsForPreview(); setTimeout(() => triggerSketchBloomReveal(false), 120); });

        const grT = dialog.querySelector('#agy-greeting-toggle');
        if (grT) grT.addEventListener('change', (e) => applyTheme({ tawaGreeting: e.target.checked }));
        const grLines = dialog.querySelector('#agy-greeting-lines');
        const grMsg = dialog.querySelector('#agy-greeting-msg');
        const grTpl = dialog.querySelector('#agy-greeting-tpl');
        if (grTpl && grLines) grTpl.addEventListener('click', () => { grLines.value = t.templates.join('\n'); });
        const grSave = dialog.querySelector('#agy-greeting-save');
        if (grSave && grLines) grSave.addEventListener('click', () => {
          const lines = normalizeGreetingLines(grLines.value.split(/\r?\n/));
          applyTheme({ customGreetings: lines, tawaGreeting: true });
          window.__AGY_GREETING_NEED_FRESH__ = true;
          syncEmptyGreeting();
          if (grMsg) { grMsg.textContent = t.savedGreeting; setTimeout(() => { grMsg.textContent = ''; }, 1800); }
        });
        const grClr = dialog.querySelector('#agy-greeting-reset');
        if (grClr && grLines) grClr.addEventListener('click', () => {
          grLines.value = '';
          applyTheme({ customGreetings: [] });
          window.__AGY_GREETING_NEED_FRESH__ = true;
          syncEmptyGreeting();
          if (grMsg) { grMsg.textContent = t.clearedGreeting; setTimeout(() => { grMsg.textContent = ''; }, 1800); }
        });

        const tvT = dialog.querySelector('#agy-task-voice-toggle');
        if (tvT) tvT.addEventListener('change', (e) => applyTheme({ taskVoiceEnabled: e.target.checked }));
        const tvVol = dialog.querySelector('#agy-task-voice-vol');
        const tvVolVal = dialog.querySelector('#agy-task-voice-vol-val');
        if (tvVol) tvVol.addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); if (tvVolVal) tvVolVal.textContent = v + '%'; applyTheme({ taskVoiceVol: v }, { debounceSave: true }); });
        const tvTest = dialog.querySelector('#agy-task-voice-test');
        if (tvTest) tvTest.addEventListener('click', () => playRandomTaskVoice(true));
        const tvUp = dialog.querySelector('#agy-task-voice-upload');
        if (tvUp) tvUp.addEventListener('change', async (e) => {
          const files = Array.from((e.target && e.target.files) || []);
          let nextVoices = getMediaLibrary('audio');
          for (const file of files) {
            const uploaded = await uploadMediaToServer(file, 'task_sound.mp3');
            let mediaUrl = uploaded && uploaded.url ? uploaded.url : '';
            const displayName = (uploaded && uploaded.name) || file.name || 'Audio';
            if (!mediaUrl) {
              mediaUrl = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = () => resolve(String(reader.result || ''));
                reader.onerror = () => resolve('');
                reader.readAsDataURL(file);
              });
            }
            if (mediaUrl) nextVoices = upsertSavedMedia('audio', { url: mediaUrl, name: displayName, addedAt: Date.now() });
          }
          tvUp.value = '';
          applyTheme({ taskVoices: nextVoices, taskVoiceEnabled: true });
          renderAll();
        });
        dialog.querySelectorAll('.agy-tv-play-btn').forEach((btn) => {
          btn.addEventListener('click', () => { if (btn.dataset.url) playOneShotTaskAudio(btn.dataset.url, getState().taskVoiceVol); });
        });
        dialog.querySelectorAll('.agy-tv-del-btn').forEach((btn) => {
          btn.addEventListener('click', () => { if (btn.dataset.url) deleteSavedMediaItem('audio', btn.dataset.url); });
        });
      } else {
        const expBtn = dialog.querySelector('#agy-export-btn');
        const impToggle = dialog.querySelector('#agy-import-toggle');
        const impBox = dialog.querySelector('#agy-import-box');
        const impText = dialog.querySelector('#agy-import-text');
        const impApply = dialog.querySelector('#agy-import-apply');
        const impMsg = dialog.querySelector('#agy-import-msg');
        if (expBtn) expBtn.addEventListener('click', () => {
          const json = JSON.stringify(getState(), null, 2);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(json).then(() => {
              expBtn.textContent = t.copiedBtn;
              setTimeout(() => { expBtn.textContent = t.exportBtn; }, 1600);
            }).catch(() => { if (impBox && impText) { impBox.style.display = 'flex'; impText.value = json; } });
          } else if (impBox && impText) { impBox.style.display = 'flex'; impText.value = json; }
        });
        if (impToggle && impBox) impToggle.addEventListener('click', () => { impBox.style.display = impBox.style.display === 'none' ? 'flex' : 'none'; });
        if (impApply && impText) impApply.addEventListener('click', () => {
          try {
            const parsed = JSON.parse(impText.value.trim());
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Object required');
            const keys = ['themeName','bubbleName','inputStyle','dimming','wpEnabled','wpMode','customWp','customVideo','savedImages','savedVideos','taskVoices','taskVoiceEnabled','taskVoiceVol','customGreetings','operatorName','lang','accentOverride','petEnabled','petType','petCoat','petSize','petAcc','userAvatar','agentAvatar','glassBlur','avatarSize','avatarRadius','bootIntro','sketchReveal','tawaGreeting'];
            const allowed = {};
            keys.forEach((k) => { if (parsed[k] !== undefined) allowed[k] = parsed[k]; });
            applyTheme(allowed);
            renderAll();
          } catch (err) {
            if (impMsg) impMsg.textContent = 'JSON error: ' + err.message;
          }
        });
        const rstBtn = dialog.querySelector('#agy-reset-btn');
        if (rstBtn) rstBtn.addEventListener('click', () => {
          [STORAGE_CUSTOM_WP,STORAGE_CUSTOM_VIDEO,STORAGE_WP_MODE,STORAGE_USER_AVATAR,STORAGE_AGENT_AVATAR,STORAGE_GLASS_BLUR,STORAGE_AVATAR_SIZE,STORAGE_AVATAR_RADIUS,STORAGE_THEME,STORAGE_BUBBLE,STORAGE_INPUT,STORAGE_DIMMING,STORAGE_WP_ENABLED,STORAGE_BOOT_INTRO,STORAGE_SKETCH_REVEAL,STORAGE_TAWA_GREETING,STORAGE_TASK_VOICE_ENABLED,STORAGE_TASK_VOICE_VOL,STORAGE_CUSTOM_GREETINGS,STORAGE_OPERATOR_NAME,STORAGE_ACCENT,STORAGE_PET_ENABLED,STORAGE_PET_TYPE,STORAGE_PET_COAT,STORAGE_PET_SIZE,STORAGE_PET_ACC].forEach((k) => { if (k) localStorage.removeItem(k); });
          applyTheme({
            themeName: DEFAULT_THEME_KEY, bubbleName: DEFAULT_THEME_KEY, inputStyle: 'sync',
            dimming: 62, wpEnabled: true, wpMode: 'image', customWp: '', customVideo: '',
            taskVoiceEnabled: true, taskVoiceVol: 80, customGreetings: [], operatorName: 'OPERATOR',
            accentOverride: '', petEnabled: true, petType: 'cat', petCoat: 'cream', petSize: 148, petAcc: 'none', userAvatar: '', agentAvatar: '', glassBlur: 4, avatarSize: 32,
            avatarRadius: 50, bootIntro: true, sketchReveal: true, tawaGreeting: true
          });
          renderAll();
        });
      }
    }

    renderAll();

    (async () => {
      const base = window.__AGY_MEDIA_BASE_URL__ ? String(window.__AGY_MEDIA_BASE_URL__).replace(/\/+$/, '') : '';
      if (!base) return;
      try {
        const resp = await fetch(`${base}/user_media_list`, { headers: authHeaders() });
        if (!resp.ok) return;
        const info = await resp.json();
        if (info && info.ok) {
          window.__AGY_USER_MEDIA__ = {
            images: Array.isArray(info.images) ? info.images : [],
            videos: Array.isArray(info.videos) ? info.videos : [],
            audios: Array.isArray(info.audios) ? info.audios : []
          };
          if (document.body.contains(dialog)) renderAll();
        }
      } catch (err) {}
    })();
  }

  return openCustomThemeModal();
};
