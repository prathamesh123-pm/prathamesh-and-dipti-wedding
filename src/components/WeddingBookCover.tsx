import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Language } from '../types/wedding';
import { UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';
import {
  GaneshaGoldMotif,
  LotusBlossom,
  LuxuryMandala,
  WhiteRoseCluster,
} from './FloralMotifs';

interface WeddingBookCoverProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenComplete: () => void;
}

export default function WeddingBookCover({
  lang,
  onChangeLang,
  onOpenComplete,
}: WeddingBookCoverProps) {
  const [opening, setOpening] = useState(false);
  const t = UI_LABELS[lang];

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpenComplete();
    }, 1150);
  };

  return (
    <section
      aria-label="Wedding Invitation Book Cover"
      className="relative z-10 min-h-[calc(100svh-3.25rem)] flex flex-col items-center justify-center px-4 py-8 overflow-hidden"
    >
      {/* Subtle Rotating Mandala Halo Behind Book */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35">
        <LuxuryMandala className="w-[460px] h-[460px] sm:w-[640px] sm:h-[640px] animate-float-slow" />
      </div>

      {/* Prominent Bilingual Selector Pill-Free Segmented Bar */}
      <div className="relative z-20 mb-5 inline-flex items-center gap-1 p-1 rounded-xl bg-white/85 dark:bg-[#063A2B]/90 border border-[#C59B3B]/45 shadow-sm">
        <button
          type="button"
          onClick={() => onChangeLang('mr')}
          className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            lang === 'mr'
              ? 'bg-[#065F46] text-white shadow-sm'
              : 'text-[#065F46] dark:text-[#D1FAE5] hover:bg-[#ECFDF5] dark:hover:bg-[#084A37]'
          }`}
        >
          मराठी
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            lang === 'en'
              ? 'bg-[#065F46] text-white shadow-sm'
              : 'text-[#065F46] dark:text-[#D1FAE5] hover:bg-[#ECFDF5] dark:hover:bg-[#084A37]'
          }`}
        >
          English
        </button>
      </div>

      <div className="book-perspective relative w-full max-w-[380px] sm:max-w-[430px]">
        {/* Satin Emerald & Gold Bookmark Ribbon Peeking Bottom */}
        <div
          className={`absolute -bottom-6 right-12 w-7 h-12 bg-gradient-to-b from-[#065F46] to-[#047857] border-x border-[#E8C66A]/70 shadow-lg transition-opacity duration-500 ${
            opening ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
          aria-hidden="true"
        />

        {/* Gilded Page Stack Edge on Right */}
        <div
          className="book-page-edges absolute top-2 bottom-2 -right-2.5 w-4 rounded-r-2xl border-y border-r border-[#C59B3B]/70 shadow-lg"
          aria-hidden="true"
        />

        {/* Inner Ivory Flyleaf Revealed as Cover Swings Open */}
        <div
          className="absolute inset-0 rounded-r-3xl rounded-l-lg bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF7] to-[#E6F7EE] border-2 border-[#C59B3B]/75 shadow-2xl flex flex-col items-center justify-center p-8 text-center"
          aria-hidden="true"
        >
          <LotusBlossom className="w-16 h-12 mb-3" />
          <p className="font-display text-2xl sm:text-3xl font-bold gold-foil">
            {WEDDING_DETAILS.sanskritHeader}
          </p>
          <p className="mt-3 text-sm font-medium text-[#065F46] tracking-wide">
            {t.bookOpening}
          </p>
        </div>

        {/* 3D Embossed White & Gold Book Cover */}
        <button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          className={`book-cover-3d ${
            opening ? 'is-open' : ''
          } royal-paper-pattern relative w-full text-center rounded-r-3xl rounded-l-lg bg-gradient-to-br from-[#FFFFFF] via-[#FAFDFB] to-[#EDF8F2] dark:from-[#083326] dark:via-[#06291F] dark:to-[#041F17] p-5 sm:p-8 border-2 border-[#C59B3B]/85 shadow-[0_32px_75px_-16px_rgba(6,78,59,0.34),inset_0_2px_0_rgba(255,255,255,0.95)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B3B] group`}
        >
          {/* Stitched Royal Spine */}
          <div
            className="absolute left-0 top-0 bottom-0 w-5 sm:w-6 rounded-l-lg bg-gradient-to-r from-[#065F46]/15 via-[#C59B3B]/25 to-transparent border-r border-[#C59B3B]/45 flex flex-col justify-evenly py-10"
            aria-hidden="true"
          >
            <span className="block h-1.5 w-full bg-gradient-to-r from-[#8A6314] via-[#F7E396] to-[#C59B3B]" />
            <span className="block h-1.5 w-full bg-gradient-to-r from-[#8A6314] via-[#F7E396] to-[#C59B3B]" />
            <span className="block h-1.5 w-full bg-gradient-to-r from-[#8A6314] via-[#F7E396] to-[#C59B3B]" />
          </div>

          {/* Double Filigree Frame */}
          <div className="relative ml-2 rounded-2xl border-2 border-[#C59B3B]/70 p-1.5 bg-white/40 dark:bg-[#05241B]/45">
            <div className="relative rounded-xl border border-[#065F46]/25 dark:border-[#E8C66A]/35 px-4 py-6 sm:px-7 sm:py-8 bg-white/75 dark:bg-[#05241B]/75 shadow-[inset_0_0_32px_rgba(197,155,59,0.12)]">
              <WhiteRoseCluster className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-5 -left-5 pointer-events-none" />
              <WhiteRoseCluster className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-5 -right-5 rotate-90 pointer-events-none" />
              <WhiteRoseCluster className="w-16 h-16 sm:w-20 sm:h-20 absolute -bottom-5 -left-5 -rotate-90 pointer-events-none" />
              <WhiteRoseCluster className="w-16 h-16 sm:w-20 sm:h-20 absolute -bottom-5 -right-5 rotate-180 pointer-events-none" />

              <div className="flex flex-col items-center">
                <div className="relative mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#C59B3B]/45 bg-gradient-to-b from-white to-[#F2FAF5] dark:from-[#07382A] dark:to-[#04241B] shadow-inner flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                    <GaneshaGoldMotif className="w-20 h-20 sm:w-24 sm:h-24" />
                  </div>
                </div>

                <p className="font-display text-2xl sm:text-3xl font-bold gold-foil tracking-wide">
                  {WEDDING_DETAILS.sanskritHeader}
                </p>

                <div className="my-3.5 flex items-center justify-center gap-2.5">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C59B3B]" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#C59B3B]" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C59B3B]" />
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-bold gold-foil leading-tight text-balance">
                  {t.brand}
                </h1>

                <p className="mt-2.5 text-sm sm:text-base font-bold tracking-[0.12em] uppercase text-[#05291E] dark:text-[#A7F3D0]">
                  {WEDDING_DETAILS.weddingDate[lang]}
                </p>

                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#064E3B] dark:text-[#D1FAE5]">
                  {WEDDING_DETAILS.venueFull[lang]}
                </p>

                <div className="mt-7 inline-flex items-center gap-2.5 min-h-[46px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#065F46] via-[#047857] to-[#065F46] text-white text-sm font-bold border border-[#E8C66A]/65 shadow-lg shadow-[#065F46]/25 group-hover:brightness-110 transition-all whitespace-nowrap">
                  <BookOpen className="w-4 h-4 text-[#F7E396]" />
                  <span>{t.tapBook}</span>
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}
