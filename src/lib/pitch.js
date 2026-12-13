// =============================================================
//  Détection de hauteur locale (aucun serveur)
//  - Spectre : FFT de l'AnalyserNode (Web Audio)
//  - Hauteur précise : algorithme YIN sur le signal temporel
// =============================================================

export function rms(buf) {
  let s = 0;
  for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
  return Math.sqrt(s / buf.length);
}

/**
 * Renvoie la fréquence fondamentale (Hz) ou null.
 */
export function detectPitch(buf, sampleRate, minFreq = 140, maxFreq = 3300, threshold = 0.12) {
  if (rms(buf) < 0.008) return null;

  const tauMin = Math.max(2, Math.floor(sampleRate / maxFreq));
  const tauMax = Math.min(Math.floor(sampleRate / minFreq), Math.floor(buf.length / 2));
  const W = buf.length - tauMax;
  if (W < 256) return null;

  const d = new Float32Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0;
    for (let i = 0; i < W; i++) {
      const diff = buf[i] - buf[i + tau];
      sum += diff * diff;
    }
    d[tau] = sum;
  }

  // différence moyenne normalisée cumulée
  const cmnd = new Float32Array(tauMax + 1);
  cmnd[0] = 1;
  let running = 0;
  for (let tau = 1; tau <= tauMax; tau++) {
    running += d[tau];
    cmnd[tau] = running > 0 ? (d[tau] * tau) / running : 1;
  }

  let tauEst = -1;
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (cmnd[tau] < threshold) {
      while (tau + 1 <= tauMax && cmnd[tau + 1] < cmnd[tau]) tau++;
      tauEst = tau;
      break;
    }
  }
  if (tauEst === -1) {
    let best = 1;
    let bestTau = -1;
    for (let tau = tauMin; tau <= tauMax; tau++) {
      if (cmnd[tau] < best) { best = cmnd[tau]; bestTau = tau; }
    }
    if (best > 0.3) return null;
    tauEst = bestTau;
  }

  // interpolation parabolique
  let better = tauEst;
  if (tauEst > 1 && tauEst < tauMax) {
    const s0 = cmnd[tauEst - 1];
    const s1 = cmnd[tauEst];
    const s2 = cmnd[tauEst + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (denom !== 0) better = tauEst + (s2 - s0) / denom;
  }
  const f = sampleRate / better;
  if (f < minFreq || f > maxFreq) return null;
  return f;
}
