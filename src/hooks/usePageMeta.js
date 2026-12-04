import { useEffect } from 'react';

export function usePageMeta({ title, lang = 'en', isBangla = false }) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;

    if (isBangla) {
      document.body.className = 'bg-surface text-on-surface antialiased lang-bn';
    } else {
      document.body.className = 'bg-surface text-on-surface font-body antialiased';
    }
  }, [title, lang, isBangla]);
}
