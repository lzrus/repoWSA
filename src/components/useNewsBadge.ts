import { useCallback, useEffect, useState } from 'react';
import { NEWS } from '../data/newsData';

const STORAGE_KEY = 'wsa-news-seen';
const EVENT = 'wsa-news-seen';

// Signature des nouveautés actuelles : change dès qu'une nouveauté est publiée
const NEW_IDS = NEWS.filter(n => n.isNew).map(n => n.id);
const SIGNATURE = NEW_IDS.join('|');

const readSeen = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === SIGNATURE;
  } catch {
    return false;
  }
};

/** Nombre de nouveautés non vues (0 une fois la section consultée). */
export const useNewsBadge = () => {
  const [seen, setSeen] = useState<boolean>(() => readSeen());

  useEffect(() => {
    const sync = () => setSeen(readSeen());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const markSeen = useCallback(() => {
    if (!NEW_IDS.length) return;
    try {
      localStorage.setItem(STORAGE_KEY, SIGNATURE);
    } catch { /* stockage indisponible */ }
    setSeen(true);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { count: seen ? 0 : NEW_IDS.length, markSeen };
};
