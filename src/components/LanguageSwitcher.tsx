import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { FLAGS } from './Flags';

// Langues proposées (codes Google Traduction). Le site est rédigé en français.
const LANGUAGES = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh-CN', label: '中文', short: '中文' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'es', label: 'Español', short: 'ES' }
];

const getCurrentLang = (): string => {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  return match ? decodeURIComponent(match[1]) : 'fr';
};

const LANG_EVENT = 'wsa-lang-change';

const clearCookies = () => {
  const host = window.location.hostname;
  const expire = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = `googtrans=; ${expire}; path=/`;
  document.cookie = `googtrans=; ${expire}; path=/; domain=${host}`;
  document.cookie = `googtrans=; ${expire}; path=/; domain=.${host}`;
};

// Attend que le menu caché de Google Traduction soit prêt
const waitForCombo = (timeout = 5000): Promise<HTMLSelectElement | null> =>
  new Promise(resolve => {
    const start = Date.now();
    const check = () => {
      const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (combo && combo.options.length > 0) return resolve(combo);
      if (Date.now() - start > timeout) return resolve(null);
      setTimeout(check, 100);
    };
    check();
  });

const selectInCombo = (combo: HTMLSelectElement, value: string) => {
  combo.value = value;
  combo.dispatchEvent(new Event('change'));
};

// Retour au texte original (français) sans rechargement
const restoreOriginal = (combo: HTMLSelectElement | null) => {
  clearCookies();
  // Bouton « Afficher l'original » de la barre Google (masquée)
  const frames = document.querySelectorAll<HTMLIFrameElement>('iframe.skiptranslate, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd, .goog-te-banner-frame');
  for (const frame of Array.from(frames)) {
    try {
      const btn = frame.contentDocument?.querySelector<HTMLElement>('[id$=".restore"]');
      if (btn) { btn.click(); return; }
    } catch { /* iframe inaccessible */ }
  }
  if (combo) selectInCombo(combo, 'fr');
};

const setLang = async (code: string) => {
  const combo = await waitForCombo();
  if (code === 'fr') {
    restoreOriginal(combo);
  } else if (combo) {
    selectInCombo(combo, code);
  } else {
    // Script Google indisponible : repli sur le cookie + rechargement
    clearCookies();
    document.cookie = `googtrans=/fr/${code}; path=/`;
    window.location.reload();
    return;
  }
  window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: code }));
};

interface LanguageSwitcherProps {
  variant?: 'desktop' | 'mobile';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'desktop' }) => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('fr');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(getCurrentLang());
    // Synchronise les sélecteurs (ordinateur / mobile)
    const onLang = (e: Event) => setCurrent((e as CustomEvent<string>).detail);
    window.addEventListener(LANG_EVENT, onLang);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener(LANG_EVENT, onLang);
    };
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === current) ?? LANGUAGES[0];
  const CurrentFlag = FLAGS[currentLang.code];

  if (variant === 'mobile') {
    return (
      <div className="flex flex-wrap gap-2 px-3 pt-2" translate="no">
        {LANGUAGES.map(lang => (
          <button
            key={lang.code}
            onClick={() => lang.code !== current && setLang(lang.code)}
            className={`btn-cta px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
              lang.code === current
                ? 'bg-[#29245B] text-white border-[#29245B]'
                : 'bg-white text-slate-700 border-slate-300 hover:border-[#29245B]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {React.createElement(FLAGS[lang.code], { className: 'w-4 h-auto' })}
              {lang.label}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative notranslate" translate="no">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choisir la langue"
        className="btn-cta flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-sm font-semibold text-[#29245B] border border-slate-300 hover:border-[#29245B] rounded-[16px] transition-colors cursor-pointer"
      >
        <CurrentFlag className="w-5 h-auto" />
        <span className="hidden sm:inline">{currentLang.short}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-50"
        >
          {LANGUAGES.map(lang => (
            <li key={lang.code}>
              <button
                role="option"
                aria-selected={lang.code === current}
                onClick={() => {
                  setOpen(false);
                  if (lang.code !== current) setLang(lang.code);
                }}
                className={`dropdown-item w-full flex items-center justify-between px-4 py-2 text-sm text-left cursor-pointer transition-colors ${
                  lang.code === current
                    ? 'bg-[#FFE600]/30 text-[#29245B] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#29245B]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {React.createElement(FLAGS[lang.code], { className: 'w-6 h-auto' })}
                  <span>{lang.label}</span>
                </span>
                {lang.code === current && <Check className="w-4 h-4 text-[#00A6D6]" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
