window.__AGY_LAZY_BOOT__ = function(ctx, forceReplay = false) {
  const {
    BOOT_ASSETS,
    getState,
    resolveMediaUrl,
    sanitizeCssUrl,
    clearBootTimers,
    stopBootAudio,
    teardownBootOverlay,
    scheduleRevealWhenReady,
  } = ctx;

  const I18N = {
    fr: {
      aria: 'Séquence de démarrage Aura Studio',
      subLine: 'MOTEUR ANTIGRAVITY • ÉDITION PRO',
      skip: 'PASSER ▸',
      caption: 'ESPACE DE TRAVAIL ANTIGRAVITY',
      initTitle: 'INITIALISATION SESSION',
      initSub: 'ESPACE DE TRAVAIL SÉCURISÉ',
      opLabel: 'OPÉRATEUR',
      themeLabel: 'THÈME ACTIF',
      engineLabel: 'MOTEUR',
      confirmBtn: 'ACTIVER LA SESSION',
      hint: 'Appuyez sur Entrée / Espace ou Échap pour passer',
      verifiedTitle: 'ACCÈS VÉRIFIÉ',
      verifiedSub: 'SYNCHRONISATION TERMINÉE',
      welcomeEyebrow: 'BIENVENUE DANS',
      readySuffix: 'PRÊT À CRÉER',
      secureBadge: 'SESSION SÉCURISÉE',
      steps: [
        ['[ 01 / 04 ] INITIALISATION', 'CHARGEMENT DU MOTEUR AURA', 18],
        ['[ 02 / 04 ] IDENTIFICATION', 'EN ATTENTE DE CONFIRMATION', 48],
        ['[ 03 / 04 ] VÉRIFICATION', 'ACCÈS APPROUVÉ • 120 FPS', 82],
        ['[ 04 / 04 ] BIENVENUE', 'SESSION ACTIVE', 100]
      ]
    },
    en: {
      aria: 'Aura Studio Boot Sequence',
      subLine: 'ANTIGRAVITY ENGINE • PRO EDITION',
      skip: 'SKIP ▸',
      caption: 'ANTIGRAVITY WORKSPACE',
      initTitle: 'SESSION INITIALIZATION',
      initSub: 'SECURED WORKSPACE LINK',
      opLabel: 'OPERATOR',
      themeLabel: 'ACTIVE THEME',
      engineLabel: 'ENGINE',
      confirmBtn: 'ACTIVATE SESSION',
      hint: 'Press Enter / Space to continue or Esc to skip',
      verifiedTitle: 'ACCESS VERIFIED',
      verifiedSub: 'SYNCHRONIZATION COMPLETE',
      welcomeEyebrow: 'WELCOME TO',
      readySuffix: 'READY TO BUILD',
      secureBadge: 'SECURED SESSION',
      steps: [
        ['[ 01 / 04 ] INITIALIZING', 'LOADING AURA ENGINE', 18],
        ['[ 02 / 04 ] IDENTITY', 'AWAITING OPERATOR CONFIRMATION', 48],
        ['[ 03 / 04 ] VERIFYING', 'CLEARANCE GRANTED • 120 FPS', 82],
        ['[ 04 / 04 ] WELCOME', 'SESSION ACTIVE', 100]
      ]
    }
  };

  function mountBootSequence(forceReplay = false) {
    const st = getState();
    if (!forceReplay && (!st.bootIntro || window.__AGY_BOOT_PLAYED__)) {
      return;
    }
    teardownBootOverlay();

    const t = I18N[st.lang === 'en' ? 'en' : 'fr'];
    const accent = st.accentOverride || '#38bdf8';
    const accentInk = typeof ctx.contrastInk === 'function' ? ctx.contrastInk(accent) : '#050812';
    const operatorName = String(st.operatorName || 'OPERATOR').trim().toUpperCase().slice(0, 24) || 'OPERATOR';
    const starfieldUrl = sanitizeCssUrl(resolveMediaUrl(BOOT_ASSETS.starfieldBg || 'assets/starfield-boot-bg.jpg'));
    const logoUrl = resolveMediaUrl(BOOT_ASSETS.auraLogo || BOOT_ASSETS.agyColorIcon || 'assets/aura_logo.jpg');

    const bootStyle = document.createElement('style');
    bootStyle.id = 'agy-boot-styles';
    bootStyle.textContent = `
      #agy-boot-overlay {
        position: fixed;
        inset: 0;
        z-index: 2147483000;
        background: #04060d;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 24px 32px;
        font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Mono', Consolas, monospace;
        color: #f1f5f9;
        overflow: hidden;
        transition: background-color 0.55s ease, opacity 0.6s ease;
        user-select: none;
      }
      #agy-boot-overlay.hud-mode { background: #050812; }
      #agy-boot-overlay.done { opacity: 0; pointer-events: none; }
      #agy-boot-overlay.done.instant { display: none; transition: none; }

      #agy-boot-overlay .agy-boot-starfield {
        position: absolute;
        inset: -8px;
        z-index: 0;
        background: url("${starfieldUrl}") center center / cover no-repeat;
        filter: blur(1.2px) brightness(0.55) contrast(1.1);
        opacity: 0;
        transition: opacity 0.8s ease;
        pointer-events: none;
      }
      #agy-boot-overlay.hud-mode .agy-boot-starfield { opacity: 0.56; }
      #agy-boot-overlay .agy-boot-vignette {
        position: absolute;
        inset: 0;
        z-index: 0;
        background: radial-gradient(circle at 50% 48%, rgba(56,189,248,0.08) 0%, rgba(4,6,14,0.82) 72%, rgba(2,4,10,0.96) 100%);
        opacity: 0;
        transition: opacity 0.8s ease;
        pointer-events: none;
      }
      #agy-boot-overlay.hud-mode .agy-boot-vignette { opacity: 1; }
      #agy-boot-overlay .agy-splash-sheen {
        position: absolute;
        inset: -30%;
        z-index: 3;
        pointer-events: none;
        transform: translateX(-85%);
        background: linear-gradient(112deg, transparent 38%, rgba(56,189,248,0.08) 48%, rgba(255,255,255,0.16) 50%, rgba(168,85,247,0.08) 52%, transparent 62%);
      }
      #agy-boot-overlay .agy-splash-sheen.run { animation: agyDiagSheen 1.1s cubic-bezier(0.25,0.1,0.25,1) forwards; }
      @keyframes agyDiagSheen { from { transform: translateX(-85%); } to { transform: translateX(85%); } }

      #agy-boot-overlay .agy-hud-scanline {
        position: absolute; left: 0; right: 0; height: 42px; z-index: 4; pointer-events: none; opacity: 0;
        background: linear-gradient(180deg, transparent, rgba(56,189,248,0.12), transparent);
      }
      #agy-boot-overlay .agy-hud-scanline.sweep { animation: agyHudScan 0.75s ease-out forwards; }
      @keyframes agyHudScan {
        0% { top: 8%; opacity: 0; }
        25% { opacity: 1; }
        100% { top: 92%; opacity: 0; }
      }

      #agy-flash-curtain {
        position: fixed;
        inset: 0;
        z-index: 2147483001;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(circle at 50% 50%, rgba(224,242,254,0.85) 0%, rgba(56,189,248,0.38) 48%, rgba(168,85,247,0.22) 100%);
      }
      #agy-flash-curtain.burst { animation: agyFlashBurst 0.9s cubic-bezier(0.22,1,0.36,1) forwards; }
      @keyframes agyFlashBurst { 0% { opacity: 0; } 26% { opacity: 0.72; } 100% { opacity: 0; } }

      #agy-boot-overlay .agy-boot-header,
      #agy-boot-overlay .agy-boot-footer {
        position: relative; z-index: 5; display: flex; justify-content: space-between;
        font-size: 10.5px; letter-spacing: 0.14em; color: #94a3b8; opacity: 0; transition: opacity 0.45s ease;
      }
      #agy-boot-overlay .agy-boot-header { align-items: flex-start; }
      #agy-boot-overlay .agy-boot-footer { align-items: center; padding-bottom: 18px; }
      #agy-boot-overlay.hud-mode .agy-boot-header,
      #agy-boot-overlay.hud-mode .agy-boot-footer { opacity: 1; }

      #agy-boot-overlay .agy-boot-brand { display: flex; flex-direction: column; gap: 3px; }
      #agy-boot-overlay .agy-boot-brand strong {
        font-size: 14px; color: #f8fafc; letter-spacing: 0.18em;
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; font-weight: 700;
      }
      #agy-boot-overlay .agy-boot-brand .sub-line { font-size: 9px; color: #64748b; letter-spacing: 0.24em; }
      #agy-boot-overlay .agy-boot-rev { margin-top: 8px; font-size: 9.5px; color: #64748b; display: flex; align-items: center; gap: 8px; }
      #agy-boot-overlay .agy-boot-rev .accent { color: ${accent}; }

      #agy-boot-overlay .agy-boot-skip {
        cursor: pointer; background: rgba(255,255,255,0.04); border: 1px solid rgba(148,163,184,0.28); border-radius: 7px;
        color: #cbd5e1; padding: 5px 13px; font-family: inherit; font-size: 10.5px; letter-spacing: 0.16em; transition: all 0.15s ease;
      }
      #agy-boot-overlay .agy-boot-skip:hover { color: #ffffff; border-color: ${accent}; background: rgba(56,189,248,0.16); }

      #agy-boot-overlay .agy-boot-stage-wrap {
        position: relative; z-index: 5; flex: 1; display: flex; align-items: center; justify-content: center;
      }
      #agy-boot-overlay .agy-boot-stage {
        display: none; flex-direction: column; align-items: center; text-align: center; max-width: 560px; width: 100%;
      }
      #agy-boot-overlay .agy-boot-stage.active { display: flex; }

      #agy-boot-overlay .agy-stagger-char {
        display: inline-block; opacity: 0; transform: translateY(2px); filter: blur(1.5px);
        animation: agyCharFadeIn 0.2s cubic-bezier(0.22,1,0.36,1) forwards;
      }
      #agy-boot-overlay .agy-stagger-space { display: inline-block; width: 0.32em; }
      @keyframes agyCharFadeIn { to { opacity: 1; transform: translateY(0); filter: blur(0); } }
      #agy-boot-overlay .wipe-out { opacity: 0; transition: opacity 0.22s ease; }
      #agy-boot-overlay .stage-fade-out { opacity: 0 !important; transform: scale(1.05); transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.22,1,0.36,1); }
      #agy-boot-overlay .agy-welcome-reveal { opacity: 0; transform: translateY(6px); animation: agyWelcomeIn 0.42s cubic-bezier(0.22,1,0.36,1) forwards; }
      @keyframes agyWelcomeIn { to { opacity: 1; transform: translateY(0); } }

      #agy-boot-overlay .agy-splash-logo {
        width: 82px; height: 82px; object-fit: cover; border-radius: 20px; margin-bottom: 18px; opacity: 0;
        border: 1px solid rgba(56,189,248,0.45); box-shadow: 0 0 36px rgba(56,189,248,0.28);
        animation: agySplashFade 1.85s ease forwards;
      }
      #agy-boot-overlay .agy-splash-wordmark {
        font-family: 'Segoe UI', system-ui, sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 0.42em;
        color: #ffffff; margin-bottom: 6px; opacity: 0; animation: agySplashFade 1.85s ease 0.1s forwards;
      }
      #agy-boot-overlay .agy-splash-caption {
        font-size: 9.5px; letter-spacing: 0.34em; color: ${accent}; opacity: 0; animation: agySplashFade 1.85s ease 0.18s forwards;
      }
      @keyframes agySplashFade {
        0% { opacity: 0; transform: scale(0.94); }
        24% { opacity: 1; transform: scale(1); }
        78% { opacity: 1; }
        100% { opacity: 0; }
      }

      #agy-boot-overlay .agy-hud-card {
        background: rgba(10, 15, 28, 0.76); border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 18px; padding: 30px 36px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        display: flex; flex-direction: column; align-items: center; min-width: 360px;
      }
      #agy-boot-overlay .agy-hud-title {
        font-family: 'Segoe UI', system-ui, sans-serif; font-size: 22px; font-weight: 600; letter-spacing: 0.18em; color: #f8fafc;
      }
      #agy-boot-overlay .agy-hud-subtitle { font-size: 10px; letter-spacing: 0.34em; color: ${accent}; margin-bottom: 22px; }
      #agy-boot-overlay .agy-hud-btn {
        position: relative; overflow: hidden; cursor: pointer; background: rgba(56,189,248,0.08);
        border: 1px solid ${accent}; border-radius: 9px; color: #f8fafc; padding: 11px 30px;
        font-family: inherit; font-size: 11px; font-weight: 600; letter-spacing: 0.2em; transition: all 0.2s ease;
      }
      #agy-boot-overlay .agy-hud-btn::before {
        content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, ${accent}, #a855f7);
        transform: scaleX(0); transform-origin: left center; transition: transform 0.26s cubic-bezier(0.22,1,0.36,1); z-index: 0;
      }
      #agy-boot-overlay .agy-hud-btn span { position: relative; z-index: 1; }
      #agy-boot-overlay .agy-hud-btn:hover::before,
      #agy-boot-overlay .agy-hud-btn.triggered::before { transform: scaleX(1); }
      #agy-boot-overlay .agy-hud-btn:hover,
      #agy-boot-overlay .agy-hud-btn.triggered { color: ${accentInk}; }
      #agy-boot-overlay .agy-hud-hint { margin-top: 14px; font-size: 9.5px; color: #64748b; letter-spacing: 0.12em; }

      #agy-boot-overlay .agy-id-table { width: 300px; padding: 8px 0; margin-bottom: 20px; display: flex; flex-direction: column; gap: 9px; font-size: 10.5px; }
      #agy-boot-overlay .agy-id-row { display: flex; justify-content: space-between; align-items: center; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,0.12); }
      #agy-boot-overlay .agy-id-row span:first-child { color: #64748b; letter-spacing: 0.14em; }
      #agy-boot-overlay .agy-id-row span:last-child { color: #f8fafc; font-weight: 600; letter-spacing: 0.14em; }

      #agy-boot-overlay .agy-verify-ring-stage { position: relative; width: 320px; height: 320px; display: flex; align-items: center; justify-content: center; }
      #agy-boot-overlay .agy-arc-svg { position: absolute; inset: 0; width: 100%; height: 100%; animation: agySpinCW 3.8s linear infinite; }
      #agy-boot-overlay .agy-arc-svg-inner { position: absolute; inset: 26px; width: calc(100% - 52px); height: calc(100% - 52px); animation: agySpinCCW 5s linear infinite; }
      @keyframes agySpinCW { to { transform: rotate(360deg); } }
      @keyframes agySpinCCW { to { transform: rotate(-360deg); } }

      #agy-boot-overlay .agy-welcome-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.28em; color: #94a3b8; margin-bottom: 10px; }
      #agy-boot-overlay .agy-welcome-solid-box {
        background: linear-gradient(90deg, ${accent}, #a855f7); color: ${accentInk}; padding: 6px 24px; border-radius: 8px;
        font-family: 'Segoe UI', system-ui, sans-serif; font-size: 17px; font-weight: 800; letter-spacing: 0.2em;
        margin-bottom: 20px; box-shadow: 0 0 32px rgba(56,189,248,0.30);
      }
      #agy-boot-overlay .agy-welcome-flare-wrap img {
        width: 58px; height: 58px; border-radius: 15px; object-fit: cover; margin-bottom: 12px;
        border: 1px solid rgba(56,189,248,0.45); box-shadow: 0 0 24px rgba(168,85,247,0.32);
      }

      #agy-boot-overlay .agy-bottom-progress-track {
        position: absolute; left: 50%; transform: translateX(-50%); width: 33.33vw; max-width: 440px;
        bottom: 4px; height: 2px; background: rgba(148,163,184,0.16);
      }
      #agy-boot-overlay .agy-bottom-progress-bar { width: 0%; height: 100%; background: linear-gradient(90deg, ${accent}, #a855f7); transition: width 0.45s cubic-bezier(0.22,1,0.36,1); }
      #agy-boot-overlay .agy-eq-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 11px; margin-right: 10px; }
      #agy-boot-overlay .agy-eq-bars span { width: 2px; background: ${accent}; animation: agyEqPulse 0.9s ease-in-out infinite alternate; }
      #agy-boot-overlay .agy-eq-bars span:nth-child(2) { animation-delay: 0.2s; background: #a855f7; }
      #agy-boot-overlay .agy-eq-bars span:nth-child(3) { animation-delay: 0.4s; }
      @keyframes agyEqPulse { from { height: 3px; opacity: 0.45; } to { height: 11px; opacity: 1; } }
    `;
    document.head.appendChild(bootStyle);

    const flashCurtain = document.createElement('div');
    flashCurtain.id = 'agy-flash-curtain';
    document.body.appendChild(flashCurtain);

    const overlay = document.createElement('section');
    overlay.id = 'agy-boot-overlay';
    overlay.setAttribute('aria-label', t.aria);
    overlay.innerHTML = `
      <div class="agy-boot-starfield"></div>
      <div class="agy-boot-vignette"></div>
      <div class="agy-splash-sheen" id="agy-splash-sheen"></div>
      <div class="agy-hud-scanline" id="agy-hud-scanline"></div>

      <header class="agy-boot-header">
        <div class="agy-boot-brand">
          <strong>AURA STUDIO</strong>
          <span class="sub-line">${t.subLine}</span>
          <div class="agy-boot-rev">
            <span>V2.0</span>
            <span>•</span>
            <span class="accent" id="agy-hud-clock">SESSION 00:00:00</span>
          </div>
        </div>
        <button class="agy-boot-skip" id="agy-boot-skip" type="button">${t.skip}</button>
      </header>

      <div class="agy-boot-stage-wrap">
        <div class="agy-boot-stage active" id="agy-stage-0">
          <img class="agy-splash-logo" src="${logoUrl}" alt="Aura Studio" />
          <div class="agy-splash-wordmark">AURA STUDIO</div>
          <div class="agy-splash-caption">${t.caption}</div>
        </div>

        <div class="agy-boot-stage" id="agy-stage-1">
          <div class="agy-hud-card">
            <div style="margin-bottom:6px"><span class="agy-hud-title" data-stagger="18">${t.initTitle}</span></div>
            <div class="agy-hud-subtitle" data-stagger="10">${t.initSub}</div>
            <div class="agy-id-table">
              <div class="agy-id-row"><span>${t.opLabel}</span><span>${operatorName}</span></div>
              <div class="agy-id-row"><span>${t.themeLabel}</span><span>${String(st.themeName || 'AURA NEBULA').toUpperCase()}</span></div>
              <div class="agy-id-row"><span>${t.engineLabel}</span><span>RUST • 120 FPS</span></div>
            </div>
            <button class="agy-hud-btn" id="agy-btn-confirm" type="button">
              <span>${t.confirmBtn}</span>
            </button>
            <div class="agy-hud-hint">${t.hint}</div>
          </div>
        </div>

        <div class="agy-boot-stage" id="agy-stage-2">
          <div class="agy-verify-ring-stage">
            <svg class="agy-arc-svg" viewBox="0 0 320 320">
              <defs>
                <linearGradient id="auraRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="${accent}"/>
                  <stop offset="100%" stop-color="#a855f7"/>
                </linearGradient>
              </defs>
              <circle cx="160" cy="160" r="144" fill="none" stroke="url(#auraRingGrad)" stroke-width="3" stroke-dasharray="420 140 160 220" stroke-linecap="round" />
              <circle cx="160" cy="16" r="4.5" fill="#7dd3fc" />
            </svg>
            <svg class="agy-arc-svg-inner" viewBox="0 0 264 264">
              <circle cx="132" cy="132" r="120" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1" stroke-dasharray="6 10" />
            </svg>
            <div>
              <div class="agy-hud-title" data-stagger="18" style="font-size:17px;letter-spacing:0.12em;margin-bottom:6px">${t.verifiedTitle}</div>
              <div class="agy-hud-subtitle" data-stagger="10" style="margin-bottom:0;font-size:9px;letter-spacing:0.24em">${t.verifiedSub}</div>
            </div>
          </div>
        </div>

        <div class="agy-boot-stage" id="agy-stage-3">
          <div class="agy-welcome-eyebrow" data-stagger="20">${t.welcomeEyebrow}</div>
          <div class="agy-welcome-solid-box agy-welcome-reveal" style="animation-delay:180ms">ANTIGRAVITY</div>
          <div class="agy-welcome-flare-wrap agy-welcome-reveal" style="animation-delay:280ms">
            <img src="${logoUrl}" alt="Aura Studio" />
          </div>
          <div class="agy-hud-hint agy-welcome-reveal" style="color:#cbd5e1;letter-spacing:0.2em;animation-delay:360ms">${operatorName} • ${t.readySuffix}</div>
        </div>
      </div>

      <footer class="agy-boot-footer">
        <div style="display:flex;align-items:center">
          <div class="agy-eq-bars"><span></span><span></span><span></span></div>
          <span id="agy-boot-step-label">${t.steps[0][0]}</span>
        </div>
        <span id="agy-boot-status-bottom">${t.steps[0][1]}</span>
        <span>${t.secureBadge}</span>
        <div class="agy-bottom-progress-track">
          <div class="agy-bottom-progress-bar" id="agy-bottom-progress"></div>
        </div>
      </footer>
    `;
    document.body.appendChild(overlay);

    const splashSheen = document.getElementById('agy-splash-sheen');
    const hudScanline = document.getElementById('agy-hud-scanline');
    const stepLabel = document.getElementById('agy-boot-step-label');
    const statusBottom = document.getElementById('agy-boot-status-bottom');
    const bottomProgress = document.getElementById('agy-bottom-progress');
    const hudClock = document.getElementById('agy-hud-clock');

    let currentStage = 0;
    let bootActx = null;
    const bootStartMs = performance.now();

    function playChime(notes = [523.25, 659.25], vol = 0.04) {
      try {
        bootActx = bootActx || new (window.AudioContext || window.webkitAudioContext)();
        if (bootActx.state === 'suspended') bootActx.resume();
        notes.forEach((freq, idx) => {
          const osc = bootActx.createOscillator();
          const g = bootActx.createGain();
          const t0 = bootActx.currentTime + idx * 0.065;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
          osc.connect(g);
          g.connect(bootActx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.32);
        });
      } catch (e) {}
    }

    function triggerScanline() {
      hudScanline.classList.remove('sweep');
      void hudScanline.offsetWidth;
      hudScanline.classList.add('sweep');
    }

    function applyCharStagger(el, stepMs = 18, baseDelayMs = 0) {
      if (!el) return;
      const raw = el.dataset.rawText || el.textContent.trim();
      el.dataset.rawText = raw;
      el.innerHTML = '';
      Array.from(raw).forEach((ch, idx) => {
        if (ch === ' ') {
          const sp = document.createElement('span');
          sp.className = 'agy-stagger-space';
          el.appendChild(sp);
        } else {
          const span = document.createElement('span');
          span.className = 'agy-stagger-char';
          span.textContent = ch;
          span.style.animationDelay = `${baseDelayMs + idx * stepMs}ms`;
          el.appendChild(span);
        }
      });
    }

    function showStage(idx, withCharAnim = true) {
      currentStage = idx;
      const ids = ['agy-stage-0', 'agy-stage-1', 'agy-stage-2', 'agy-stage-3'];
      const targetId = ids[idx];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('wipe-out', 'stage-fade-out');
        el.classList.toggle('active', id === targetId);
      });
      if (withCharAnim && idx > 0) {
        const activeEl = document.getElementById(targetId);
        if (activeEl) {
          activeEl.querySelectorAll('[data-stagger]').forEach((el, tIdx) => {
            applyCharStagger(el, parseInt(el.getAttribute('data-stagger') || '18', 10), tIdx * 70);
          });
        }
      }
      stepLabel.textContent = t.steps[idx][0];
      statusBottom.textContent = t.steps[idx][1];
      bottomProgress.style.width = `${t.steps[idx][2]}%`;
    }

    function finishBoot(instant = false) {
      clearBootTimers();
      window.__AGY_BOOT_FINISHED__ = true;
      if (instant) {
        stopBootAudio();
        overlay.classList.add('done', 'instant');
        scheduleRevealWhenReady(false);
        return;
      }
      flashCurtain.classList.remove('burst');
      void flashCurtain.offsetWidth;
      flashCurtain.classList.add('burst');
      window.__AGY_BOOT_TIMERS__.push(
        setTimeout(() => {
          overlay.classList.add('done');
          scheduleRevealWhenReady(false);
          window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
            overlay.style.display = 'none';
          }, 620));
        }, 240)
      );
    }

    window.__AGY_BOOT_CLOCK__ = setInterval(() => {
      const sec = Math.floor((performance.now() - bootStartMs) / 1000);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      hudClock.textContent = `SESSION 00:${mm}:${ss}`;
    }, 250);

    showStage(0, false);
    window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
      splashSheen.classList.remove('run');
      void splashSheen.offsetWidth;
      splashSheen.classList.add('run');
    }, 750));

    window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
      overlay.classList.add('hud-mode');
      showStage(1, true);
      triggerScanline();
    }, 1850));

    document.getElementById('agy-btn-confirm').addEventListener('click', (e) => {
      if (currentStage !== 1) return;
      e.currentTarget.classList.add('triggered');
      playChime([523.25, 659.25, 783.99], 0.045);
      const st1 = document.getElementById('agy-stage-1');
      window.__AGY_BOOT_TIMERS__.push(setTimeout(() => st1 && st1.classList.add('wipe-out'), 180));
      window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
        showStage(2, true);
        triggerScanline();
      }, 420));
      window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
        const st2 = document.getElementById('agy-stage-2');
        if (st2) st2.classList.add('stage-fade-out');
      }, 1350));
      window.__AGY_BOOT_TIMERS__.push(setTimeout(() => {
        showStage(3, true);
        playChime([659.25, 880, 1046.5], 0.04);
      }, 1800));
      window.__AGY_BOOT_TIMERS__.push(setTimeout(() => finishBoot(false), 3250));
    });

    document.getElementById('agy-boot-skip').addEventListener('click', () => finishBoot(true));

    window.__AGY_BOOT_KEYDOWN__ = (e) => {
      if (overlay.classList.contains('done')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        if (currentStage === 1) {
          e.preventDefault();
          e.stopPropagation();
          const btn = document.getElementById('agy-btn-confirm');
          if (btn) btn.click();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        finishBoot(true);
      }
    };
    window.addEventListener('keydown', window.__AGY_BOOT_KEYDOWN__, true);
    window.__AGY_BOOT_PLAYED__ = true;
  }
  return mountBootSequence(forceReplay);
};
