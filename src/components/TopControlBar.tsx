import { Languages, Moon, Sun } from 'lucide-react';
import { Language, ThemeMode } from '../types/wedding';
import { UI_LABELS } from '../data/weddingDefaults';

interface TopControlBarProps {
  lang: Language;
  theme: ThemeMode;
  bookOpened: boolean;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export default function TopControlBar({
  lang,
  theme,
  bookOpened,
  onChangeLang,
  onToggleTheme,
}: TopControlBarProps) {
  const t = UI_LABELS[lang];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-13 px-3 sm:px-8 bg-white/80 dark:bg-[#042018]/85 backdrop-blur-xl border-b border-[#C59B3B]/30 flex items-center justify-between gap-4 no-print">
      {/* Zone 1: Brand Wordmark */}
      <a
        href="#welcome"
        className="font-display text-base sm:text-xl font-bold gold-foil whitespace-nowrap shrink-0"
      >
        {t.brand}
      </a>

      {/* Zone 2: Clean Single-Line Nav Links */}
      {bookOpened ? (
        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide text-[#065F46] dark:text-[#D1FAE5]"
        >
          <a
            href="#save-the-date"
            className="hover:text-[#9A6F1C] dark:hover:text-[#F4DC8B] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navSaveDate}
          </a>
          <a
            href="#festivities"
            className="hover:text-[#9A6F1C] dark:hover:text-[#F4DC8B] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navFestivities}
          </a>
          <a
            href="#how-to-reach"
            className="hover:text-[#9A6F1C] dark:hover:text-[#F4DC8B] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navVenue}
          </a>
        </nav>
      ) : (
        <div className="hidden md:block" />
      )}

      {/* Zone 3: Language Switcher + Theme Toggle */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onChangeLang(lang === 'mr' ? 'en' : 'mr')}
          aria-label={lang === 'mr' ? 'Switch to English' : 'मराठी भाषेत पहा'}
          className="min-h-[40px] px-3 rounded-xl bg-white/95 dark:bg-[#07382A] border border-[#C59B3B]/50 text-[#065F46] dark:text-[#F4DC8B] flex items-center gap-1.5 text-xs font-semibold cursor-pointer hover:bg-[#ECFDF5] dark:hover:bg-[#094735] transition-colors whitespace-nowrap shrink-0"
        >
          <Languages className="w-3.5 h-3.5 text-[#C59B3B]" />
          <span>{lang === 'mr' ? 'English' : 'मराठी'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark'
              ? 'Switch to Daylight Garden theme'
              : 'Switch to Evening Garden theme'
          }
          className="min-h-[40px] px-3 rounded-xl bg-[#ECFDF5] dark:bg-[#07382A] border border-[#C59B3B]/45 text-[#065F46] dark:text-[#F4DC8B] flex items-center gap-1.5 text-xs font-semibold cursor-pointer hover:brightness-95 transition-all whitespace-nowrap shrink-0"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.daylight}</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.evening}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
