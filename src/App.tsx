import { useCallback, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { Language, ThemeMode } from './types/wedding';
import NatureEnvironment from './components/NatureEnvironment';
import TopControlBar from './components/TopControlBar';
import WeddingBookCover from './components/WeddingBookCover';
import WelcomeScreen from './components/WelcomeScreen';
import RoyalScrollScreen from './components/RoyalScrollScreen';
import CountdownScreen from './components/CountdownScreen';
import FestivitiesCarousel from './components/FestivitiesCarousel';
import HowToReachScreen from './components/HowToReachScreen';
import ThankYouScreen from './components/ThankYouScreen';

export default function App() {
  const [bookOpened, setBookOpened] = useState(false);
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('prathamesh_dipti_lang');
      return saved === 'mr' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('prathamesh_dipti_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  const handleOpenComplete = () => {
    setBookOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayCover = () => {
    setBookOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-[#0B3B2E] dark:text-[#ECFDF5] transition-colors duration-500">
      <NatureEnvironment theme={theme} />

      <TopControlBar
        lang={lang}
        theme={theme}
        bookOpened={bookOpened}
        onChangeLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)] bg-[#065F46] text-white px-4 py-3 rounded-xl shadow-xl border border-[#E8C66A]/60 flex items-center justify-between gap-3 text-xs sm:text-sm no-print"
        >
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#F7E396] shrink-0" />
            <span>{toastMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            aria-label="Dismiss notification"
            className="p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {!bookOpened ? (
        <main className="pt-13">
          <WeddingBookCover
            lang={lang}
            onChangeLang={setLang}
            onOpenComplete={handleOpenComplete}
          />
        </main>
      ) : (
        <main className="pb-12">
          <WelcomeScreen lang={lang} />
          <RoyalScrollScreen lang={lang} />
          <CountdownScreen lang={lang} onNotify={notify} />
          <FestivitiesCarousel lang={lang} />
          <HowToReachScreen lang={lang} />
          <ThankYouScreen lang={lang} onReplayCover={handleReplayCover} />
        </main>
      )}
    </div>
  );
}
