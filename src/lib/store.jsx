import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadSettings, saveSettings, loadUserSongs, saveUserSongs } from './storage.js';
import { setVolume } from './audio.js';
import { SONGS } from '../data/songs.js';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings);
  const [userSongs, setUserSongs] = useState(loadUserSongs);

  useEffect(() => {
    saveSettings(settings);
    setVolume(settings.volume);
  }, [settings]);

  useEffect(() => {
    saveUserSongs(userSongs);
  }, [userSongs]);

  const updateSettings = useCallback((patch) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const allSongs = useMemo(
    () => [...userSongs.map((s) => ({ ...s, user: true })), ...SONGS],
    [userSongs]
  );

  const getSong = useCallback((id) => allSongs.find((s) => s.id === id) || null, [allSongs]);

  const saveSong = useCallback((song) => {
    setUserSongs((list) => {
      const clean = { ...song };
      delete clean.user;
      const i = list.findIndex((s) => s.id === clean.id);
      if (i >= 0) {
        const copy = [...list];
        copy[i] = clean;
        return copy;
      }
      return [clean, ...list];
    });
  }, []);

  const deleteSong = useCallback((id) => {
    setUserSongs((list) => list.filter((s) => s.id !== id));
  }, []);

  const importSongs = useCallback((songs) => {
    setUserSongs((list) => {
      const ids = new Set(list.map((s) => s.id));
      const fresh = songs
        .filter((s) => s && typeof s.title === 'string' && typeof s.tab === 'string')
        .map((s) => (ids.has(s.id) || !s.id ? { ...s, id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7) } : s));
      return [...fresh, ...list];
    });
  }, []);

  const value = {
    settings,
    updateSettings,
    userSongs,
    allSongs,
    getSong,
    saveSong,
    deleteSong,
    importSongs
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
