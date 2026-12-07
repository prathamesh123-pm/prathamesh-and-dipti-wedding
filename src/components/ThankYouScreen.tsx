import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { Language } from '../types/wedding';
import { UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';
import { LotusBlossom, LuxuryMandala, WhiteRoseCluster } from './FloralMotifs';

export default function ThankYouScreen({
  lang,
  onReplayCover,
}: {
  lang: Language;
  onReplayCover: () => void;
}) {
  const [fadingOut, setFadingOut] = useState(false);
  const t = UI_LABELS[lang];

  const handleCloseBook = () => {
    setFadingOut(true);
    window.setTimeout(() => {
      setFadingOut(false);
      onReplayCover();
    }, 900);
  };

  return (
    <section
      id="thank-you"
      className="relative z-10 py-10 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center"
    >
      <motion.div
        animate={{ opacity: fadingOut ? 0 : 1, scale: fadingOut ? 0.97 : 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="glass-emerald royal-paper-pattern relative rounded-3xl p-8 sm:p-14 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
          <LuxuryMandala className="w-96 h-96 animate-float-slow" />
        </div>

        <WhiteRoseCluster className="w-20 h-20 absolute -top-4 -left-4 pointer-events-none" />
        <WhiteRoseCluster className="w-20 h-20 absolute -top-4 -right-4 rotate-90 pointer-events-none" />
        <WhiteRoseCluster className="w-20 h-20 absolute -bottom-4 -left-4 -rotate-90 pointer-events-none" />
        <WhiteRoseCluster className="w-20 h-20 absolute -bottom-4 -right-4 rotate-180 pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <LotusBlossom className="w-16 h-11 mx-auto mb-4" />

          <p className="font-display text-xl sm:text-2xl font-bold gold-foil">
            {WEDDING_DETAILS.sanskritHeader}
          </p>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold gold-foil gold-emboss leading-tight text-balance">
            {t.thankYouTitle}
          </h2>

          <p className="mt-5 text-sm sm:text-base font-medium text-[#05291E] dark:text-[#ECFDF5] leading-relaxed">
            {t.thankYouBody}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 font-display text-lg sm:text-2xl font-bold text-[#05291E] dark:text-[#F4DC8B]">
            <span>{WEDDING_DETAILS.weddingDate[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{WEDDING_DETAILS.venueFull[lang]}</span>
          </div>

          <div className="mt-8 no-print">
            <button
              type="button"
              onClick={handleCloseBook}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-white/90 dark:bg-[#063A2B] border border-[#C59B3B]/60 text-[#065F46] dark:text-[#F4DC8B] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.replayBook}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
