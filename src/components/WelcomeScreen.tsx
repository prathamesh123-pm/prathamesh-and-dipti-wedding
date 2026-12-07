import { motion } from 'motion/react';
import { Language } from '../types/wedding';
import { ASSETS, UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';
import {
  HangingGarland,
  LotusBlossom,
  WhiteRoseCluster,
} from './FloralMotifs';

export default function WelcomeScreen({ lang }: { lang: Language }) {
  const t = UI_LABELS[lang];

  return (
    <section
      id="welcome"
      className="relative z-10 pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="glass-emerald royal-paper-pattern relative rounded-3xl overflow-hidden"
      >
        <div className="relative z-10 w-full pointer-events-none">
          <HangingGarland className="w-full h-14 sm:h-16" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 lg:px-12 pb-10 sm:pb-14 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center text-center">
            <p className="font-display text-2xl sm:text-3xl font-bold gold-foil tracking-wide">
              {WEDDING_DETAILS.sanskritHeader}
            </p>
            <p className="mt-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#047857] dark:text-[#6EE7B7]">
              {t.withBlessings}
            </p>

            <div className="relative mt-6 mx-auto w-full max-w-xl rounded-t-[190px] rounded-b-3xl border-2 border-[#C59B3B]/80 bg-white/95 dark:bg-[#05291E]/92 p-1.5 shadow-[0_18px_45px_-16px_rgba(6,78,59,0.18)]">
              <div className="relative rounded-t-[182px] rounded-b-2xl border border-[#065F46]/25 dark:border-[#E8C66A]/35 px-5 sm:px-9 pt-12 pb-8">
                <WhiteRoseCluster className="w-20 h-20 sm:w-24 sm:h-24 absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none" />
                <WhiteRoseCluster className="w-16 h-16 absolute -bottom-4 -left-4 pointer-events-none opacity-90" />
                <WhiteRoseCluster className="w-16 h-16 absolute -bottom-4 -right-4 rotate-180 pointer-events-none opacity-90" />

                <div className="pt-2">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
                    {t.groom}
                  </p>
                  <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold gold-foil tracking-wide text-balance">
                    {WEDDING_DETAILS.groomName[lang]}
                  </h1>
                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#05291E] dark:text-[#F0FDF4] leading-relaxed">
                    {WEDDING_DETAILS.groomParentsLine1[lang]}
                    <br />
                    {WEDDING_DETAILS.groomParentsLine2[lang]}
                  </p>

                  <div className="my-5 flex items-center justify-center gap-3">
                    <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#C59B3B]" />
                    <LotusBlossom className="w-12 h-8 shrink-0" />
                    <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#C59B3B]" />
                  </div>

                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
                    {t.bride}
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-5xl font-bold gold-foil tracking-wide text-balance">
                    {WEDDING_DETAILS.brideName[lang]}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#05291E] dark:text-[#F0FDF4] leading-relaxed">
                    {WEDDING_DETAILS.brideParentsLine1[lang]}
                    <br />
                    {WEDDING_DETAILS.brideParentsLine2[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-[420px] rounded-t-[170px] rounded-b-3xl overflow-hidden border-2 border-[#C59B3B]/80 shadow-xl bg-[#EAF7F3] dark:bg-[#05291E]">
              <img
                src={ASSETS.coupleIllustration}
                alt={`${WEDDING_DETAILS.groomName[lang]} & ${WEDDING_DETAILS.brideName[lang]}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031A14]/85 via-[#031A14]/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-center text-white">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F7E396]">
                  {WEDDING_DETAILS.weddingDate[lang]}
                </p>
                <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white">
                  {WEDDING_DETAILS.venueFull[lang]}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/95 dark:bg-[#052B20]/95 border border-[#C59B3B]/55 p-5 sm:p-6 text-center">
              <p className="font-display italic text-lg sm:text-xl font-semibold text-[#05291E] dark:text-[#ECFDF5] leading-relaxed">
                {t.welcomeQuote}
              </p>
              <div className="mt-3 pt-3 border-t border-[#C59B3B]/30 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#7A5306] dark:text-[#F4DC8B]">
                <span>
                  {t.haldiPrefix}: {WEDDING_DETAILS.haldiTime[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.pherasPrefix}: {WEDDING_DETAILS.pherasTime[lang]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
