import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, ChevronDown } from 'lucide-react';
import { Language } from '../types/wedding';
import { UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';
import { LotusBlossom } from './FloralMotifs';

export default function RoyalScrollScreen({ lang }: { lang: Language }) {
  const [unrolled, setUnrolled] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const startYRef = useRef<number | null>(null);
  const t = UI_LABELS[lang];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startYRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null) return;
    const delta = e.clientY - startYRef.current;
    if (!unrolled) {
      const clamped = Math.max(0, Math.min(72, delta));
      setPullOffset(clamped);
      if (clamped >= 42) {
        setUnrolled(true);
        setPullOffset(0);
        startYRef.current = null;
      }
    }
  };

  const handlePointerUp = () => {
    if (startYRef.current !== null && pullOffset < 10) {
      setUnrolled((prev) => !prev);
    }
    startYRef.current = null;
    setPullOffset(0);
  };

  return (
    <section
      id="save-the-date"
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto text-center"
    >
      <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
        {t.royalProclamation}
      </p>
      <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold gold-foil gold-emboss">
        {t.saveTheDate}
      </h2>
      <p className="mt-2 text-sm sm:text-base font-medium text-[#05291E] dark:text-[#ECFDF5]">
        {unrolled ? t.scrollUnrolled : t.scrollPullHint}
      </p>

      <div className="mt-8 relative mx-auto max-w-xl">
        <div className="relative z-20 flex items-center justify-between">
          <div className="w-3 h-5 rounded-l-full bg-[#8A6314]" />
          <div className="w-5 h-10 rounded-full bg-gradient-to-b from-[#FFF4C2] via-[#D4AF37] to-[#8A6314] shadow-md border border-[#FFF8D6]/60" />
          <div className="flex-1 h-7 bg-gradient-to-b from-[#FFF8D6] via-[#D4AF37] to-[#8A6314] shadow-lg flex items-center justify-center border-y border-[#8A6314]/50">
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#05241B]">
              {t.scrollHeader}
            </span>
          </div>
          <div className="w-5 h-10 rounded-full bg-gradient-to-b from-[#FFF4C2] via-[#D4AF37] to-[#8A6314] shadow-md border border-[#FFF8D6]/60" />
          <div className="w-3 h-5 rounded-r-full bg-[#8A6314]" />
        </div>

        <motion.div
          animate={{
            height: unrolled ? 'auto' : 76 + pullOffset * 0.65,
          }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-6 overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FFFFFF] to-[#F3FAF6] dark:from-[#073326] dark:via-[#05281E] dark:to-[#042018] border-x-4 border-double border-[#C59B3B]/80 shadow-2xl"
        >
          {!unrolled ? (
            <div className="py-4 px-4 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#C59B3B]/60" />
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F7E396] to-[#B88928] border border-[#FFF8D6] shadow flex items-center justify-center font-display text-sm font-bold text-[#05241B]">
                P&amp;D
              </span>
              <span className="h-[1px] w-10 bg-[#C59B3B]/60" />
            </div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="px-6 py-8 sm:px-10 sm:py-10 space-y-6"
              >
                <LotusBlossom className="w-14 h-9 mx-auto" />

                <div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
                    {t.auspiciousDate}
                  </p>
                  <p className="mt-1.5 font-display text-3xl sm:text-4xl font-bold gold-foil flex items-center justify-center gap-2.5">
                    <Calendar className="w-6 h-6 text-[#9A6C12] dark:text-[#F4DC8B] shrink-0" />
                    <span>{WEDDING_DETAILS.weddingDate[lang]}</span>
                  </p>
                </div>

                <div className="w-28 h-[1px] mx-auto bg-gradient-to-r from-transparent via-[#C59B3B] to-transparent" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                  <div className="p-4 rounded-2xl bg-[#F4FBF7] dark:bg-[#063A2B] border border-[#C59B3B]/50">
                    <Clock className="w-5 h-5 mx-auto text-[#9A6C12] dark:text-[#F4DC8B] mb-1.5" />
                    <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#A7F3D0]">
                      {t.sacredPheras}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#05291E] dark:text-[#F7E396] tabular-nums">
                      {WEDDING_DETAILS.pherasTime[lang]}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F4FBF7] dark:bg-[#063A2B] border border-[#C59B3B]/50">
                    <MapPin className="w-5 h-5 mx-auto text-[#9A6C12] dark:text-[#F4DC8B] mb-1.5" />
                    <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#A7F3D0]">
                      {t.weddingVenue}
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-[#05291E] dark:text-[#F7E396]">
                      {WEDDING_DETAILS.venueName[lang]}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#064E3B] dark:text-[#D1FAE5]">
                      {WEDDING_DETAILS.venueCity[lang]}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>

        <div className="relative z-20 flex items-center justify-between">
          <div className="w-3 h-5 rounded-l-full bg-[#8A6314]" />
          <div className="w-5 h-10 rounded-full bg-gradient-to-b from-[#FFF4C2] via-[#D4AF37] to-[#8A6314] shadow-md border border-[#FFF8D6]/60" />
          <div className="flex-1 h-7 bg-gradient-to-b from-[#FFF8D6] via-[#D4AF37] to-[#8A6314] shadow-lg border-y border-[#8A6314]/50" />
          <div className="w-5 h-10 rounded-full bg-gradient-to-b from-[#FFF4C2] via-[#D4AF37] to-[#8A6314] shadow-md border border-[#FFF8D6]/60" />
          <div className="w-3 h-5 rounded-r-full bg-[#8A6314]" />
        </div>

        <div className="relative z-20 flex flex-col items-center">
          <div
            role="button"
            tabIndex={0}
            aria-label={unrolled ? t.rollUpTassel : t.pullTassel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setUnrolled((prev) => !prev);
              }
            }}
            style={{
              transform: `translateY(${pullOffset}px)`,
            }}
            className="touch-none select-none cursor-grab active:cursor-grabbing flex flex-col items-center group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B3B] rounded-xl px-4 pb-2"
          >
            <div className="w-1.5 h-8 bg-gradient-to-b from-[#9A6F1C] to-[#E8C66A]" />
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFF4C2] via-[#D4AF37] to-[#8A6314] border border-[#FFF8D6] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
              <ChevronDown
                className={`w-4 h-4 text-[#05241B] transition-transform duration-500 ${
                  unrolled ? 'rotate-180' : 'animate-bounce'
                }`}
              />
            </div>
            <div className="flex gap-0.5 mt-0.5">
              <span className="w-1 h-7 rounded-b-full bg-gradient-to-b from-[#D4AF37] to-[#065F46]" />
              <span className="w-1 h-8 rounded-b-full bg-gradient-to-b from-[#F7E396] to-[#047857]" />
              <span className="w-1 h-7 rounded-b-full bg-gradient-to-b from-[#D4AF37] to-[#065F46]" />
            </div>

            <span className="mt-2 text-xs font-semibold text-[#065F46] dark:text-[#F4DC8B] bg-white/85 dark:bg-[#063A2B]/85 px-3.5 py-1.5 rounded-xl border border-[#C59B3B]/45 shadow-sm">
              {unrolled ? t.rollUpTassel : t.pullTassel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
