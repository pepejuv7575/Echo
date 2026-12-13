// =============================================================
//  Moteur audio 100 % synthétique (Web Audio API) — aucun MP3
// =============================================================

let ctx = null;
let master = null;
let volume = 0.8;

export function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC({ latencyHint: 'interactive' });
    master = ctx.createGain();
    master.gain.value = volume;
    // léger compresseur pour éviter la saturation
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.ratio.value = 4;
    master.connect(comp);
    comp.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setVolume(v) {
  volume = v;
  if (master) master.gain.value = v;
}

/**
 * Crée une voix "harmonica" : anches simulées (dent de scie + carré),
 * filtre passe-bas, léger vibrato et enveloppe.
 * Retourne { stop(time?), kill() }.
 */
export function startVoice(freq, when = null, velocity = 0.7) {
  const c = getCtx();
  const t0 = when ?? c.currentTime + 0.005;

  const o1 = c.createOscillator();
  o1.type = 'sawtooth';
  o1.frequency.value = freq;
  const o2 = c.createOscillator();
  o2.type = 'square';
  o2.frequency.value = freq * 1.004;
  const o3 = c.createOscillator();
  o3.type = 'triangle';
  o3.frequency.value = freq * 2;

  const g1 = c.createGain(); g1.gain.value = 0.45;
  const g2 = c.createGain(); g2.gain.value = 0.22;
  const g3 = c.createGain(); g3.gain.value = 0.12;

  const filt = c.createBiquadFilter();
  filt.type = 'lowpass';
  filt.frequency.value = Math.min(freq * 4.5, 5000);
  filt.Q.value = 1.4;

  const body = c.createBiquadFilter();
  body.type = 'peaking';
  body.frequency.value = 1200;
  body.gain.value = 4;
  body.Q.value = 1;

  const amp = c.createGain();
  const peak = 0.32 * velocity;
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(peak, t0 + 0.035);
  amp.gain.linearRampToValueAtTime(peak * 0.8, t0 + 0.18);

  // vibrato discret qui arrive progressivement
  const lfo = c.createOscillator();
  lfo.frequency.value = 5.3;
  const lfoGain = c.createGain();
  lfoGain.gain.setValueAtTime(0, t0);
  lfoGain.gain.linearRampToValueAtTime(freq * 0.004, t0 + 0.5);
  lfo.connect(lfoGain);
  lfoGain.connect(o1.frequency);
  lfoGain.connect(o2.frequency);

  o1.connect(g1); o2.connect(g2); o3.connect(g3);
  g1.connect(filt); g2.connect(filt); g3.connect(filt);
  filt.connect(body);
  body.connect(amp);
  amp.connect(master);

  [o1, o2, o3, lfo].forEach((o) => o.start(t0));

  let stopped = false;
  const voice = {
    stop(time) {
      if (stopped) return;
      stopped = true;
      const t = Math.max(time ?? c.currentTime, c.currentTime);
      try {
        if (time == null) {
          amp.gain.cancelScheduledValues(t);
          amp.gain.setValueAtTime(amp.gain.value, t);
        }
        amp.gain.setTargetAtTime(0, t, 0.035);
        [o1, o2, o3, lfo].forEach((o) => o.stop(t + 0.4));
      } catch (e) {
        /* déjà arrêté */
      }
    },
    kill() {
      stopped = true;
      try { amp.disconnect(); } catch (e) { /* ignore */ }
      try { [o1, o2, o3, lfo].forEach((o) => o.stop()); } catch (e) { /* ignore */ }
    }
  };
  return voice;
}

/** Joue une note d'une durée donnée (secondes). */
export function playNote(freq, duration = 0.7, when = null, velocity = 0.7) {
  const c = getCtx();
  const t0 = when ?? c.currentTime + 0.005;
  const v = startVoice(freq, t0, velocity);
  v.stop(t0 + duration);
  return v;
}

/** Clic de métronome (accent = premier temps). */
export function playClick(when = null, accent = false) {
  const c = getCtx();
  const t = when ?? c.currentTime + 0.005;
  const o = c.createOscillator();
  o.type = 'square';
  o.frequency.value = accent ? 1760 : 1100;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.3, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  o.connect(g);
  g.connect(master);
  o.start(t);
  o.stop(t + 0.07);
}
