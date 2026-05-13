import { useState, useEffect } from 'react';
import { es } from '../data/content.es.js';
import { en } from '../data/content.en.js';

const STORAGE_KEY = 'odv2-lang';
const CONTENT_MAP = { es, en };

function getInitialLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    // localStorage not available
  }
  // Fallback: try navigator language
  if (typeof navigator !== 'undefined') {
    const nav = navigator.language || '';
    if (nav.startsWith('es')) return 'es';
  }
  return 'es';
}

export function useLang() {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // localStorage not available
    }
  }, [lang]);

  const content = CONTENT_MAP[lang];
  const toggleLang = (l) => setLang(l);

  return { lang, content, toggleLang };
}
