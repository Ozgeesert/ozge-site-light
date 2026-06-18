import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Lang, LocalizedContent } from '../types';
import { content } from '../data/content';

const STORAGE_KEY = 'ozge-lang';

interface LanguageValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  c: LocalizedContent;
}

const LanguageContext = createContext<LanguageValue | null>(null);

function detectInitial(): Lang {
  if (typeof window === 'undefined') return 'tr';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'tr' || saved === 'en') return saved;
  // Default to Turkish for Turkish-language browsers, English otherwise.
  return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitial);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(
    () => setLangState((prev) => (prev === 'tr' ? 'en' : 'tr')),
    [],
  );

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, toggle, c: content[lang] }),
    [lang, setLang, toggle],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider');
  return ctx;
}
