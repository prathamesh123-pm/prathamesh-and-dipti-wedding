import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { Language } from '../types/wedding';
import { FESTIVITIES, UI_LABELS } from '../data/weddingDefaults';
import { EventIllustration, WhiteRoseCluster } from './FloralMotifs';

export default function FestivitiesCarousel({ lang }: { lang: Language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const t = UI_LABELS[lang];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + FESTIVITIES.length) % FESTIVITIES.length;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  const event = FESTIVITIES[activeIndex];

  return (
    <section
      id="festivities"
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-7">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
          {t.sacredCeremonies}
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold gold-foil gold-emboss">
          {t.weddingFestivities}
        </h2>
        <p className="mt-2 text-sm sm:text-base font-medium text-[#05291E] dark:text-[#ECFDF5]">
          {t.festivitiesHint}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
        {FESTIVITIES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`min-h-[44px] px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-[#065F46] to-[#047857] text-white border border-[#E8C66A]/70 shadow-md'
                  : 'bg-white/95 dark:bg-[#063A2B]/90 text-[#05291E] dark:text-[#D1FAE5] border border-[#C59B3B]/50 hover:bg-[#ECFDF5] dark:hover:bg-[#084A37]'
              }`}
            >
              {item.name[lang]} · {item.time[lang]}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${event.id}-${lang}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 44, scale: 0.99 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -direction * 44, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) goTo(activeIndex + 1);
              else if (info.offset.x > 50) goTo(activeIndex - 1);
            }}
            className="glass-emerald royal-paper-pattern relative rounded-3xl p-6 sm:p-10 cursor-grab active:cursor-grabbing overflow-hidden"
          >
            <WhiteRoseCluster className="w-20 h-20 absolute -top-4 -left-4 pointer-events-none opacity-90" />
            <WhiteRoseCluster className="w-20 h-20 absolute -bottom-4 -right-4 rotate-180 pointer-events-none opacity-90" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-t-[130px] rounded-b-2xl bg-gradient-to-b from-white to-[#ECFDF5] dark:from-[#083A2C] dark:to-[#04241B] border border-[#C59B3B]/55 py-8 px-6 text-center shadow-inner">
                <EventIllustration motif={event.motif} />
                <p className="mt-4 text-xs font-bold tracking-[0.18em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
                  {event.subtitle[lang]}
                </p>
                <p className="mt-1 font-display text-2xl font-bold gold-foil tabular-nums">
                  {event.time[lang]}
                </p>
              </div>

              <div className="lg:col-span-7 text-center lg:text-left">
                <h3 className="font-display text-3xl sm:text-4xl font-bold gold-foil">
                  {event.name[lang]}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-medium text-[#05291E] dark:text-[#ECFDF5] leading-relaxed">
                  {event.description[lang]}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#052B20] border border-[#C59B3B]/45">
                    <Calendar className="w-5 h-5 text-[#9A6C12] dark:text-[#F4DC8B] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#A7F3D0]">
                        {t.dateLabel}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#05291E] dark:text-white">
                        {event.date[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#052B20] border border-[#C59B3B]/45">
                    <Clock className="w-5 h-5 text-[#9A6C12] dark:text-[#F4DC8B] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#A7F3D0]">
                        {t.timeLabel}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#05291E] dark:text-white tabular-nums">
                        {event.time[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="sm:col-span-2 flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#052B20] border border-[#C59B3B]/45">
                    <MapPin className="w-5 h-5 text-[#9A6C12] dark:text-[#F4DC8B] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#A7F3D0]">
                        {t.venueLabel}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#05291E] dark:text-white">
                        {event.venue[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous festivity"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white/90 dark:bg-[#063A2B] border border-[#C59B3B]/50 flex items-center justify-center text-[#065F46] dark:text-[#F4DC8B] hover:bg-[#ECFDF5] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-semibold tabular-nums text-[#065F46] dark:text-[#A7F3D0]">
            0{activeIndex + 1} / 0{FESTIVITIES.length}
          </span>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next festivity"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white/90 dark:bg-[#063A2B] border border-[#C59B3B]/50 flex items-center justify-center text-[#065F46] dark:text-[#F4DC8B] hover:bg-[#ECFDF5] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
