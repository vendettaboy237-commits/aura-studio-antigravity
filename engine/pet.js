window.__AGY_LAZY_PET__ = function(ctx) {
  const { getState, THEMES, DEFAULT_THEME_KEY, withAccentOverride } = ctx;

  const COATS = {
    cream:  { main: [0.95, 0.91, 0.84], belly: [0.99, 0.97, 0.93], ear: [0.96, 0.68, 0.72] },
    shiba:  { main: [0.88, 0.56, 0.27], belly: [0.98, 0.94, 0.87], ear: [0.94, 0.70, 0.66] },
    fox:    { main: [0.92, 0.40, 0.16], belly: [0.99, 0.96, 0.92], ear: [0.16, 0.13, 0.16] },
    night:  { main: [0.16, 0.19, 0.28], belly: [0.34, 0.39, 0.52], ear: [0.85, 0.52, 0.68] },
    cosmic: { main: [0.32, 0.56, 0.88], belly: [0.86, 0.92, 0.99], ear: [0.76, 0.58, 0.96] }
  };

  function hexToVec3(hex) {
    const m = String(hex || '').trim().match(/^#([0-9a-f]{6})$/i);
    if (!m) return [0.22, 0.74, 0.97];
    const n = parseInt(m[1], 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function playPetChirp(petType, vol = 0.05) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const t0 = ac.currentTime;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = petType === 'dog' ? 'triangle' : 'sine';
      if (petType === 'dog') {
        osc.frequency.setValueAtTime(340, t0);
        osc.frequency.exponentialRampToValueAtTime(540, t0 + 0.05);
        osc.frequency.exponentialRampToValueAtTime(280, t0 + 0.15);
      } else if (petType === 'fox') {
        osc.frequency.setValueAtTime(760, t0);
        osc.frequency.exponentialRampToValueAtTime(1180, t0 + 0.07);
        osc.frequency.exponentialRampToValueAtTime(880, t0 + 0.18);
      } else {
        osc.frequency.setValueAtTime(620, t0);
        osc.frequency.exponentialRampToValueAtTime(920, t0 + 0.09);
        osc.frequency.exponentialRampToValueAtTime(760, t0 + 0.20);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + 0.24);
      setTimeout(() => { try { ac.close(); } catch (e) {} }, 400);
    } catch (e) {}
  }

  function cleanupPet() {
    if (window.__AGY_PET_RAF__) {
      cancelAnimationFrame(window.__AGY_PET_RAF__);
      window.__AGY_PET_RAF__ = 0;
    }
    if (window.__AGY_PET_AC__) {
      try { window.__AGY_PET_AC__.abort(); } catch (e) {}
      window.__AGY_PET_AC__ = null;
    }
    const old = document.getElementById('agy-3d-pet-dock');
    if (old) old.remove();
    const st = document.getElementById('agy-3d-pet-style');
    if (st) st.remove();
  }

  const state0 = getState();
  if (!state0.petEnabled) {
    cleanupPet();
    return;
  }

  let dock = document.getElementById('agy-3d-pet-dock');
  if (dock && window.__AGY_PET_LIVE__) {
    window.__AGY_PET_SYNC__ && window.__AGY_PET_SYNC__();
    return;
  }
  cleanupPet();

  const style = document.createElement('style');
  style.id = 'agy-3d-pet-style';
  style.textContent = `
    #agy-3d-pet-dock {
      position: fixed;
      right: 22px;
      bottom: 84px;
      z-index: 9990;
      user-select: none;
      touch-action: none;
      cursor: grab;
      display: flex;
      flex-direction: column;
      align-items: center;
      pointer-events: auto;
    }
    #agy-3d-pet-dock:active { cursor: grabbing; }
    #agy-3d-pet-canvas {
      display: block;
      background: transparent;
      filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.44));
    }
    #agy-3d-pet-bubble {
      position: absolute;
      top: -14px;
      left: 50%;
      transform: translateX(-50%) translateY(6px);
      padding: 4px 11px;
      border-radius: 999px;
      background: rgba(9, 13, 24, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.50);
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.22s ease, transform 0.22s ease;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);
    }
    #agy-3d-pet-bubble.show {
      opacity: 1;
      transform: translateX(-50%) translateY(-5px);
    }
    #agy-3d-pet-menu {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%) translateY(-6px);
      display: none;
      gap: 4px;
      padding: 5px 6px;
      border-radius: 12px;
      background: rgba(9, 13, 24, 0.95);
      border: 1px solid rgba(148, 163, 184, 0.28);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
      z-index: 9995;
      font-family: system-ui, -apple-system, sans-serif;
    }
    #agy-3d-pet-menu.open { display: flex; }
    #agy-3d-pet-menu button {
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 600;
      padding: 5px 8px;
      border-radius: 8px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.14s ease, border-color 0.14s ease;
    }
    #agy-3d-pet-menu button:hover {
      background: rgba(56, 189, 248, 0.24);
      border-color: rgba(56, 189, 248, 0.6);
    }
    .agy-pet-heart {
      position: absolute;
      pointer-events: none;
      font-size: 15px;
      animation: agyPetHeartFloat 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes agyPetHeartFloat {
      0% { opacity: 0; transform: translate(-50%, 0) scale(0.5); }
      20% { opacity: 1; transform: translate(-50%, -14px) scale(1.1); }
      100% { opacity: 0; transform: translate(-50%, -56px) scale(0.85); }
    }
  `;
  document.head.appendChild(style);

  dock = document.createElement('div');
  dock.id = 'agy-3d-pet-dock';
  dock.innerHTML = `
    <div id="agy-3d-pet-menu">
      <button type="button" data-act="feed">🍖</button>
      <button type="button" data-act="trick">✨</button>
      <button type="button" data-act="sleep">😴</button>
      <button type="button" data-act="studio">⚙️</button>
    </div>
    <div id="agy-3d-pet-bubble"></div>
    <canvas id="agy-3d-pet-canvas"></canvas>
  `;
  document.body.appendChild(dock);

  const menuEl = dock.querySelector('#agy-3d-pet-menu');
  const bubble = dock.querySelector('#agy-3d-pet-bubble');
  const canvas = dock.querySelector('#agy-3d-pet-canvas');

  function syncMenuLabels() {
    const isEn = getState().lang === 'en';
    const bFeed = menuEl.querySelector('[data-act="feed"]');
    const bTrick = menuEl.querySelector('[data-act="trick"]');
    const bSleep = menuEl.querySelector('[data-act="sleep"]');
    const bStudio = menuEl.querySelector('[data-act="studio"]');
    if (bFeed) bFeed.title = isEn ? 'Give treat' : 'Donner une friandise';
    if (bTrick) bTrick.title = isEn ? '360° Spin Trick' : 'Pirouette 360°';
    if (bSleep) bSleep.title = isEn ? 'Sleep / Wake' : 'Sieste / Réveiller';
    if (bStudio) bStudio.title = isEn ? 'Customize Pet' : 'Personnaliser';
  }
  syncMenuLabels();

  let savedPos = null;
  try { savedPos = JSON.parse(localStorage.getItem('agy_pet_pos_v3') || 'null'); } catch (e) {}
  if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
    dock.style.right = 'auto';
    dock.style.bottom = 'auto';
    dock.style.left = Math.max(8, Math.min(window.innerWidth - 110, savedPos.left)) + 'px';
    dock.style.top = Math.max(8, Math.min(window.innerHeight - 110, savedPos.top)) + 'px';
  }

  const VS = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FS = `
    precision highp float;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uType;
    uniform float uAccType;
    uniform float uBlink;
    uniform float uHappy;
    uniform float uSleep;
    uniform float uSpin;
    uniform float uTyping;
    uniform float uWorking;
    uniform vec2 uLook;
    uniform vec3 uMainCol;
    uniform vec3 uBellyCol;
    uniform vec3 uEarCol;
    uniform vec3 uAccent;

    mat2 rot2(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float sdSphere(vec3 p, float r) { return length(p) - r; }

    float sdEllipsoid(vec3 p, vec3 r) {
      float k0 = length(p / r);
      float k1 = length(p / (r * r));
      return k0 * (k0 - 1.0) / max(k1, 0.0001);
    }

    float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a, ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
      return length(pa - ba * h) - r;
    }

    float sdTorus(vec3 p, vec2 t) {
      vec2 q = vec2(length(p.xz) - t.x, p.y);
      return length(q) - t.y;
    }

    float sdRoundBox(vec3 p, vec3 b, float r) {
      vec3 q = abs(p) - b;
      return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
    }

    float sdRoundCone(vec3 p, float r1, float r2, float h) {
      vec2 q = vec2(length(p.xz), p.y);
      float b = (r1 - r2) / h;
      float a = sqrt(max(1.0 - b * b, 0.0001));
      float k = dot(q, vec2(-b, a));
      if (k < 0.0) return length(q) - r1;
      if (k > a * h) return length(q - vec2(0.0, h)) - r2;
      return dot(q, vec2(a, b)) - r1;
    }

    vec2 opU(vec2 a, vec2 b) { return (a.x < b.x) ? a : b; }

    vec2 mapPet(vec3 p) {
      float spinJump = sin(uSpin * 3.1415926) * 0.22;
      float bounce = mix(
        sin(uTime * (2.6 + uWorking * 3.0 + uTyping * 5.0)) * (0.018 + uWorking * 0.015 + uTyping * 0.014) + uHappy * abs(sin(uTime * 11.0)) * 0.11,
        sin(uTime * 1.1) * 0.012 - 0.05,
        uSleep
      ) + spinJump;
      vec3 q = p - vec3(0.0, bounce, 0.0);
      q.xz *= rot2(uSpin * 6.2831853);

      float breath = 1.0 + sin(uTime * mix(2.4, 1.1, uSleep)) * mix(0.024, 0.036, uSleep);
      vec3 bp = q - vec3(0.0, -0.38, -0.04);
      bp.xz /= breath;
      float torso = sdEllipsoid(bp, vec3(0.34, 0.38, 0.31));

      // Front paws + gentle typing paw tap + back haunches
      vec3 sp = vec3(abs(q.x), q.y, q.z);
      float pawTap = uTyping * sin(uTime * 18.0 + sign(q.x) * 1.6) * 0.035;
      float paw = sdCapsule(sp, vec3(0.15, -0.58 + pawTap, 0.14), vec3(0.16, -0.71 + pawTap, 0.25), 0.095);
      float haunch = sdEllipsoid(sp - vec3(0.24, -0.58, -0.07), vec3(0.15, 0.16, 0.18));
      float body = smin(torso, haunch, 0.09);
      body = smin(body, paw, 0.06);

      // Animated 3D tail (0 = cat, 1 = shiba, 2 = fox)
      float wagSpeed = mix(2.6 + uHappy * 9.0 + uWorking * 5.0, 0.9, uSleep);
      float wag = sin(uTime * wagSpeed) * mix(0.18 + uHappy * 0.22 + uWorking * 0.10, 0.06, uSleep);
      float tailD;
      bool isFoxTailTip = false;
      if (uType < 0.5) {
        vec3 tp = q - vec3(0.20, -0.56, -0.26);
        tp.xy *= rot2(-0.35 + wag);
        float t1 = sdCapsule(tp, vec3(0.0), vec3(0.22, 0.34, -0.06), 0.062);
        float t2 = sdCapsule(tp, vec3(0.22, 0.34, -0.06), vec3(0.14, 0.58, 0.02), 0.052);
        tailD = smin(t1, t2, 0.08);
      } else if (uType < 1.5) {
        vec3 tp = q - vec3(0.0, -0.45, -0.34);
        tp.xz *= rot2(wag * 1.4);
        float t1 = sdCapsule(tp, vec3(0.0, -0.04, 0.06), vec3(0.0, 0.22, -0.10), 0.088);
        float t2 = sdSphere(tp - vec3(0.0, 0.27, 0.02), 0.092);
        tailD = smin(t1, t2, 0.07);
      } else {
        // Fox big fluffy arched tail with white tip
        vec3 tp = q - vec3(0.22, -0.56, -0.24);
        tp.xy *= rot2(-0.28 + wag);
        float t1 = sdCapsule(tp, vec3(0.0), vec3(0.28, 0.26, -0.08), 0.11);
        float t2 = sdEllipsoid(tp - vec3(0.32, 0.44, -0.02), vec3(0.13, 0.22, 0.13));
        tailD = smin(t1, t2, 0.09);
        isFoxTailTip = (tp.y > 0.43 && tailD < 0.04);
      }
      body = smin(body, tailD, 0.06);

      // Collar + glowing Aura charm
      float collar = sdTorus(q - vec3(0.0, -0.10, 0.02), vec2(0.24, 0.036));
      float charm = sdSphere(q - vec3(0.0, -0.16, 0.27), 0.052);

      // Head pivot with 3D mouse look + sleep droop
      vec3 hp = q - vec3(0.0, mix(0.14, 0.09, uSleep), 0.05);
      hp.xz *= rot2(-uLook.x * 0.45 * (1.0 - uSleep));
      hp.yz *= rot2(mix(uLook.y * 0.32 - uHappy * 0.08, 0.34, uSleep));

      float head = sdEllipsoid(hp, (uType > 1.5) ? vec3(0.43, 0.36, 0.39) : vec3(0.45, 0.38, 0.40));
      vec3 hsp = vec3(abs(hp.x), hp.y, hp.z);
      float cheek = sdEllipsoid(hsp - vec3(0.24, -0.08, 0.16), vec3(0.20, 0.16, 0.18));
      head = smin(head, cheek, 0.10);

      // Snout & Nose
      float snout;
      float nose;
      float tongue = 10.0;
      if (uType < 0.5) {
        snout = sdEllipsoid(hp - vec3(0.0, -0.07, 0.35), vec3(0.14, 0.10, 0.11));
        nose = sdEllipsoid(hp - vec3(0.0, -0.03, 0.45), vec3(0.048, 0.036, 0.038));
      } else if (uType < 1.5) {
        snout = sdEllipsoid(hp - vec3(0.0, -0.08, 0.38), vec3(0.17, 0.125, 0.19));
        nose = sdEllipsoid(hp - vec3(0.0, -0.02, 0.55), vec3(0.064, 0.046, 0.048));
        if (uHappy > 0.08) {
          tongue = sdEllipsoid(hp - vec3(0.0, -0.17, 0.48), vec3(0.055, 0.06 * clamp(uHappy * 1.4, 0.2, 1.0), 0.04));
        }
      } else {
        // Fox sleek pointed snout
        snout = sdEllipsoid(hp - vec3(0.0, -0.08, 0.41), vec3(0.145, 0.105, 0.24));
        nose = sdEllipsoid(hp - vec3(0.0, -0.04, 0.63), vec3(0.052, 0.038, 0.042));
      }
      head = smin(head, snout, 0.07);

      // Ears
      vec3 ep = hsp - vec3((uType > 1.5) ? 0.27 : 0.26, 0.24, 0.0);
      float earPerk = uTyping * 0.06 + uWorking * 0.08 + uHappy * 0.08;
      float earTilt = (uType < 0.5) ? (-0.28 - earPerk) : ((uType < 1.5) ? (-0.36 - earPerk) : (-0.24 - earPerk));
      ep.xy *= rot2(earTilt);
      float earOuter = (uType < 0.5)
        ? sdRoundCone(ep, 0.135, 0.032, 0.30)
        : ((uType < 1.5) ? sdRoundCone(ep, 0.145, 0.048, 0.26) : sdRoundCone(ep, 0.14, 0.025, 0.38));
      float earInner = sdEllipsoid(ep - vec3(0.0, 0.14, 0.08), vec3(0.070, 0.12, 0.045));
      head = smin(head, earOuter, 0.055);

      float furBody = smin(body, head, 0.08);
      float furMat = 1.0;
      bool isBelly = (q.z > 0.16 && q.y < -0.16 && q.y > -0.68 && abs(q.x) < 0.22);
      bool isDogMuzzle = (uType >= 0.5 && uType < 1.5 && hp.z > 0.25 && hp.y < -0.01 && abs(hp.x) < 0.28);
      bool isDogBrows = (uType >= 0.5 && uType < 1.5 && hp.z > 0.31 && abs(abs(hp.x) - 0.14) < 0.055 && abs(hp.y - 0.17) < 0.032);
      bool isCatMuzzle = (uType < 0.5 && hp.z > 0.32 && hp.y < -0.03 && abs(hp.x) < 0.16);
      bool isFoxCheeks = (uType > 1.5 && hp.y < -0.04 && hp.z > 0.12);
      bool isFoxEarTip = (uType > 1.5 && ep.y > 0.25 && earOuter < 0.02);
      if (isBelly || isDogMuzzle || isDogBrows || isCatMuzzle || isFoxCheeks || isFoxTailTip) {
        furMat = 2.0;
      }
      if (isFoxEarTip) {
        furMat = 3.0;
      }

      vec2 res = vec2(furBody, furMat);
      if (earInner < furBody + 0.012 && ep.z > 0.035 && ep.y > 0.04 && ep.y < 0.25) {
        res = vec2(min(furBody, earInner), (uType > 1.5) ? 2.0 : 3.0);
      }

      // Glossy Eyes (closed in sleep or curved happy squint)
      vec3 eyePos = (uType < 0.5) ? vec3(0.175, 0.045, 0.345) : vec3(0.175, 0.065, 0.335);
      float eyeScaleY = mix(1.0, 0.16, clamp(uBlink + uHappy * 0.78 + uSleep * 0.92, 0.0, 1.0));
      vec3 epp = hsp - eyePos;
      epp.y /= eyeScaleY;
      float eyes = sdEllipsoid(epp, vec3(0.068, 0.072, 0.052));

      res = opU(res, vec2(eyes, 4.0));
      res = opU(res, vec2(nose, (uType < 0.5) ? 3.0 : 4.0));
      res = opU(res, vec2(collar, 5.0));
      res = opU(res, vec2(charm, 6.0));
      if (tongue < 5.0) res = opU(res, vec2(tongue, 7.0));

      // 3D Wearable Accessories (1 = Crown, 2 = Cyber Visor, 3 = Aura Halo)
      if (uAccType > 0.5 && uAccType < 1.5) {
        vec3 cp = hp - vec3(0.0, 0.40, 0.02);
        float cBase = sdTorus(cp, vec2(0.145, 0.032));
        float p1 = sdRoundCone(cp - vec3(0.0, 0.01, 0.13), 0.042, 0.012, 0.13);
        float p2 = sdRoundCone(vec3(abs(cp.x), cp.y, cp.z) - vec3(0.12, 0.01, 0.05), 0.038, 0.012, 0.11);
        float crown = smin(cBase, min(p1, p2), 0.02);
        float gem = sdSphere(cp - vec3(0.0, 0.04, 0.16), 0.026);
        res = opU(res, vec2(crown, 6.0));
        res = opU(res, vec2(gem, 5.0));
      } else if (uAccType > 1.5 && uAccType < 2.5) {
        vec3 vp = hp - vec3(0.0, 0.06, 0.36);
        float visor = sdRoundBox(vp, vec3(0.24, 0.068, 0.05), 0.03);
        res = opU(res, vec2(visor, 8.0));
      } else if (uAccType > 2.5) {
        vec3 hlp = hp - vec3(0.0, 0.58 + sin(uTime * 3.0) * 0.025, 0.0);
        float halo = sdTorus(hlp, vec2(0.23, 0.024));
        res = opU(res, vec2(halo, 8.0));
      }

      return res;
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.0025, -0.0025);
      return normalize(
        e.xyy * mapPet(p + e.xyy).x +
        e.yyx * mapPet(p + e.yyx).x +
        e.yxy * mapPet(p + e.yxy).x +
        e.xxx * mapPet(p + e.xxx).x
      );
    }

    float calcAO(vec3 pos, vec3 nor) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 4; i++) {
        float h = 0.03 + 0.11 * float(i) / 3.0;
        float d = mapPet(pos + h * nor).x;
        occ += (h - d) * sca;
        sca *= 0.85;
      }
      return clamp(1.0 - 1.8 * occ, 0.2, 1.0);
    }

    void main() {
      vec2 uv = (vUv - 0.5) * 2.0;
      vec3 ro = vec3(0.0, -0.02, 3.22);
      vec3 rd = normalize(vec3(uv, -2.55));

      float t = 0.0;
      float hitMat = -1.0;
      for (int i = 0; i < 64; i++) {
        vec3 p = ro + rd * t;
        vec2 h = mapPet(p);
        if (h.x < 0.002) {
          hitMat = h.y;
          break;
        }
        t += h.x;
        if (t > 6.2) break;
      }

      if (hitMat < 0.0) {
        vec2 shUv = (uv - vec2(0.0, -0.62)) / vec2(0.46, 0.14);
        float sh = exp(-dot(shUv, shUv) * 2.4) * 0.42;
        if (sh < 0.01) discard;
        gl_FragColor = vec4(0.02, 0.04, 0.09, sh);
        return;
      }

      vec3 pos = ro + rd * t;
      vec3 nor = calcNormal(pos);
      float ao = calcAO(pos, nor);

      vec3 albedo = uMainCol;
      float specPow = 18.0;
      float specAmt = 0.12;
      float emissive = 0.0;
      if (hitMat > 1.5 && hitMat < 2.5) {
        albedo = uBellyCol;
      } else if (hitMat > 2.5 && hitMat < 3.5) {
        albedo = uEarCol;
      } else if (hitMat > 3.5 && hitMat < 4.5) {
        albedo = vec3(0.05, 0.06, 0.10);
        specPow = 96.0;
        specAmt = 0.95;
      } else if (hitMat > 4.5 && hitMat < 5.5) {
        albedo = uAccent;
        specPow = 36.0;
        specAmt = 0.45;
      } else if (hitMat > 5.5 && hitMat < 6.5) {
        albedo = vec3(0.98, 0.80, 0.28);
        specPow = 72.0;
        specAmt = 0.90;
      } else if (hitMat > 6.5 && hitMat < 7.5) {
        albedo = vec3(0.97, 0.48, 0.56);
        specPow = 28.0;
        specAmt = 0.35;
      } else if (hitMat > 7.5) {
        albedo = mix(uAccent, vec3(1.0), 0.25);
        specPow = 96.0;
        specAmt = 0.95;
        emissive = 0.45;
      }

      vec3 keyDir = normalize(vec3(0.55, 0.80, 0.72));
      vec3 fillDir = normalize(vec3(-0.75, 0.25, 0.50));
      float diff = max(dot(nor, keyDir), 0.0);
      float fill = max(dot(nor, fillDir), 0.0) * 0.35;
      vec3 halfVec = normalize(keyDir - rd);
      float spec = pow(max(dot(nor, halfVec), 0.0), specPow) * specAmt;
      float rim = pow(1.0 - max(dot(nor, -rd), 0.0), 3.0);

      vec3 col = albedo * (0.38 + diff * 0.72 + fill) * ao + albedo * emissive;
      col += vec3(1.0) * spec;
      col += uAccent * rim * (0.34 + uWorking * 0.35 + uHappy * 0.28);

      if (uHappy > 0.05 && hitMat < 2.5) {
        float blush = smoothstep(0.18, 0.05, length(vec2(abs(pos.x) - 0.23, pos.y - 0.11))) * step(0.15, pos.z);
        col = mix(col, vec3(0.98, 0.52, 0.64), blush * uHappy * 0.55);
      }

      col = pow(clamp(col, 0.0, 1.0), vec3(0.92));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  let prog = null;
  let locs = {};

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  if (gl) {
    const vs = compileShader(gl.VERTEX_SHADER, VS);
    const fs = compileShader(gl.FRAGMENT_SHADER, FS);
    if (vs && fs) {
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        ['uTime','uType','uAccType','uBlink','uHappy','uSleep','uSpin','uTyping','uWorking','uLook','uMainCol','uBellyCol','uEarCol','uAccent'].forEach((k) => {
          locs[k] = gl.getUniformLocation(prog, k);
        });
      } else {
        prog = null;
      }
    }
  }

  let curSize = 148;
  function syncCanvasSize() {
    const st = getState();
    const s = Math.max(96, Math.min(220, parseInt(st.petSize || 148, 10)));
    curSize = s;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = s + 'px';
    canvas.style.height = s + 'px';
    canvas.width = Math.round(s * dpr);
    canvas.height = Math.round(s * dpr);
    if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
    syncMenuLabels();
  }
  syncCanvasSize();

  const ac = new AbortController();
  window.__AGY_PET_AC__ = ac;

  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let lookX = 0, lookY = 0;
  let happyEnergy = 0;
  let spinProgress = 0;
  let typingEnergy = 0;
  let manualSleep = false;
  let sleepAmt = 0;
  let lastActivityAt = performance.now();
  let lastZzzAt = 0;
  let nextBlinkAt = performance.now() + 2600;
  let blinkUntil = 0;
  let bubbleTimer = 0;

  function wakeUp() {
    lastActivityAt = performance.now();
    manualSleep = false;
  }

  function showBubble(msg) {
    if (!bubble) return;
    bubble.textContent = msg;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 2200);
  }

  function spawnParticles(glyphs, count = 3) {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'agy-pet-heart';
      sp.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      sp.style.left = (34 + Math.random() * 32) + '%';
      sp.style.top = (14 + Math.random() * 20) + '%';
      dock.appendChild(sp);
      setTimeout(() => sp.remove(), 1150);
    }
  }

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    lastActivityAt = performance.now();
  }, { passive: true, signal: ac.signal });

  window.addEventListener('keydown', () => {
    lastActivityAt = performance.now();
    typingEnergy = 1.0;
    if (manualSleep) manualSleep = false;
  }, { passive: true, signal: ac.signal });

  dock.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    menuEl.classList.toggle('open');
  }, { signal: ac.signal });

  document.addEventListener('pointerdown', (e) => {
    if (!dock.contains(e.target)) menuEl.classList.remove('open');
  }, { signal: ac.signal });

  menuEl.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const act = btn.dataset.act;
      const st = getState();
      const isEn = st.lang === 'en';
      menuEl.classList.remove('open');
      if (act === 'feed') {
        wakeUp();
        happyEnergy = 1.0;
        spinProgress = 0.01;
        spawnParticles(['🍖', '✨', '💛', '🐾'], 5);
        playPetChirp(st.petType, Math.max(0.015, (st.taskVoiceVol / 100) * 0.07));
        showBubble(isEn ? 'Yummy! Thank you ✨' : 'Miam ! Merci ✨');
      } else if (act === 'trick') {
        wakeUp();
        happyEnergy = 1.0;
        spinProgress = 0.01;
        spawnParticles(['⭐', '✨', '💫'], 6);
        playPetChirp(st.petType, Math.max(0.015, (st.taskVoiceVol / 100) * 0.07));
        showBubble(isEn ? '360° Spin! ⭐' : 'Pirouette 360° ! ⭐');
      } else if (act === 'sleep') {
        manualSleep = !manualSleep;
        if (manualSleep) {
          showBubble(isEn ? 'Nap time... zZz' : 'Petite sieste... zZz');
        } else {
          wakeUp();
          happyEnergy = 0.6;
          showBubble(isEn ? 'Awake & ready! ✨' : 'Réveillé et prêt ! ✨');
        }
      } else if (act === 'studio') {
        window.__AGY_STUDIO_TAB__ = 'exp';
        if (typeof window.__ANTIGRAVITY_OPEN_THEME_MODAL__ === 'function') {
          window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
        }
      }
    });
  });

  let dragging = false;
  let moved = false;
  let dragOx = 0, dragOy = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    moved = false;
    const r = dock.getBoundingClientRect();
    dragOx = e.clientX - r.left;
    dragOy = e.clientY - r.top;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  }, { signal: ac.signal });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const nx = Math.max(4, Math.min(window.innerWidth - curSize - 4, e.clientX - dragOx));
    const ny = Math.max(4, Math.min(window.innerHeight - curSize - 4, e.clientY - dragOy));
    if (Math.abs(nx - dock.getBoundingClientRect().left) > 3 || Math.abs(ny - dock.getBoundingClientRect().top) > 3) {
      moved = true;
    }
    dock.style.right = 'auto';
    dock.style.bottom = 'auto';
    dock.style.left = nx + 'px';
    dock.style.top = ny + 'px';
  }, { signal: ac.signal });

  canvas.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      const r = dock.getBoundingClientRect();
      try { localStorage.setItem('agy_pet_pos_v3', JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch (err) {}
    } else {
      const st = getState();
      const isEn = st.lang === 'en';
      wakeUp();
      happyEnergy = 1.0;
      spawnParticles(['✨', '💙', '💜', '🐾'], 4);
      playPetChirp(st.petType, Math.max(0.01, (st.taskVoiceVol / 100) * 0.06));
      const lines = st.petType === 'dog'
        ? (isEn ? ['Woof! Ready to code!', 'Good boy mode ✨', 'Right-click for treats!'] : ['Wouf ! Prêt à coder !', 'Trop content ✨', 'Clic droit pour friandises !'])
        : (st.petType === 'fox'
          ? (isEn ? ['Yip! Cosmic Fox ✨', 'Clever code ahead!', 'Right-click for tricks!'] : ['Renard cosmique ✨', 'Génie du code !', 'Clic droit pour pirouette !'])
          : (isEn ? ['Purr~ ✨', 'Meow! Keep shipping!', 'Right-click for treats!'] : ['Ronron~ ✨', 'Miaou ! Trop bien !', 'Clic droit pour friandises !']));
      showBubble(lines[Math.floor(Math.random() * lines.length)]);
    }
  }, { signal: ac.signal });

  window.__AGY_PET_SYNC__ = () => {
    const st = getState();
    if (!st.petEnabled) {
      cleanupPet();
      window.__AGY_PET_LIVE__ = false;
      return;
    }
    syncCanvasSize();
  };
  window.__AGY_PET_CELEBRATE__ = () => {
    const st = getState();
    if (!st.petEnabled) return;
    wakeUp();
    happyEnergy = 1.0;
    spinProgress = 0.01;
    spawnParticles(['✨', '🎉', '⭐', '🐾'], 6);
    showBubble(st.lang === 'en' ? 'Task done! ✨' : 'Tâche terminée ! ✨');
  };
  window.__AGY_PET_CLEANUP__ = cleanupPet;
  window.__AGY_PET_LIVE__ = true;

  const tStart = performance.now();
  function renderLoop(now) {
    if (!document.body.contains(dock)) {
      window.__AGY_PET_LIVE__ = false;
      return;
    }
    const st = getState();
    if (!st.petEnabled) {
      cleanupPet();
      window.__AGY_PET_LIVE__ = false;
      return;
    }
    if (!document.hidden && gl && prog) {
      const elapsed = (now - tStart) * 0.001;
      const r = dock.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.45;
      const targetLx = Math.max(-1, Math.min(1, (mouseX - cx) / 360));
      const targetLy = Math.max(-1, Math.min(1, (mouseY - cy) / 300));
      lookX += (targetLx - lookX) * 0.12;
      lookY += (targetLy - lookY) * 0.12;

      happyEnergy = Math.max(0, happyEnergy - 0.014);
      typingEnergy = Math.max(0, typingEnergy - 0.04);
      if (spinProgress > 0) {
        spinProgress += 0.028;
        if (spinProgress >= 1.0) spinProgress = 0;
      }

      const isWorking = document.querySelector('[data-testid="input-cancel-button"]') ? 1.0 : 0.0;
      if (isWorking > 0.5) {
        lastActivityAt = now;
        manualSleep = false;
      }
      const wantSleep = manualSleep || (now - lastActivityAt > 45000);
      sleepAmt += ((wantSleep ? 1.0 : 0.0) - sleepAmt) * 0.04;
      if (sleepAmt > 0.85 && now - lastZzzAt > 2600) {
        lastZzzAt = now;
        spawnParticles(['z', 'Z'], 1);
      }

      if (now > nextBlinkAt) {
        blinkUntil = now + 150;
        nextBlinkAt = now + 2600 + Math.random() * 3400;
      }
      const blinkVal = now < blinkUntil ? 1.0 : 0.0;

      const baseTh = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
      const effTh = withAccentOverride(baseTh, st.accentOverride);
      const accent = hexToVec3(effTh.primary || '#38bdf8');
      const pTypeNum = st.petType === 'dog' ? 1.0 : (st.petType === 'fox' ? 2.0 : 0.0);
      const accNum = st.petAcc === 'crown' ? 1.0 : (st.petAcc === 'visor' ? 2.0 : (st.petAcc === 'halo' ? 3.0 : 0.0));
      const defaultCoat = st.petType === 'dog' ? 'shiba' : (st.petType === 'fox' ? 'fox' : 'cream');
      const coat = COATS[st.petCoat] || COATS[defaultCoat];

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform1f(locs.uTime, elapsed);
      gl.uniform1f(locs.uType, pTypeNum);
      gl.uniform1f(locs.uAccType, accNum);
      gl.uniform1f(locs.uBlink, blinkVal);
      gl.uniform1f(locs.uHappy, happyEnergy);
      gl.uniform1f(locs.uSleep, sleepAmt);
      gl.uniform1f(locs.uSpin, spinProgress);
      gl.uniform1f(locs.uTyping, typingEnergy);
      gl.uniform1f(locs.uWorking, isWorking);
      gl.uniform2f(locs.uLook, lookX, lookY);
      gl.uniform3fv(locs.uMainCol, coat.main);
      gl.uniform3fv(locs.uBellyCol, coat.belly);
      gl.uniform3fv(locs.uEarCol, coat.ear);
      gl.uniform3fv(locs.uAccent, accent);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    window.__AGY_PET_RAF__ = requestAnimationFrame(renderLoop);
  }
  window.__AGY_PET_RAF__ = requestAnimationFrame(renderLoop);
};
