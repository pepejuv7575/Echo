// Stockage local sur le téléphone (localStorage de la WebView, persistant)

const SETTINGS_KEY = 'harmo.settings.v1';
const SONGS_KEY = 'harmo.userSongs.v1';

export const DEFAULT_SETTINGS = {
  key: 'C',
  naming: 'fr', // 'fr' (Do Ré Mi) ou 'en' (C D E)
  drawStyle: 'minus', // 'minus' (-4) ou 'paren' ((4))
  volume: 0.8,
  metronomeSound: true,
  playMelody: false,
  countIn: true,
  showNoteNames: true
};

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

export function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...safeGet(SETTINGS_KEY, {}) };
}

export function saveSettings(s) {
  safeSet(SETTINGS_KEY, s);
}

export function loadUserSongs() {
  const list = safeGet(SONGS_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function saveUserSongs(list) {
  return safeSet(SONGS_KEY, list);
}
