import { MapPin, Navigation } from 'lucide-react';
import { Language } from '../types/wedding';
import { ASSETS, UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';

export default function HowToReachScreen({ lang }: { lang: Language }) {
  const t = UI_LABELS[lang];
  const embedQuery = encodeURIComponent(WEDDING_DETAILS.mapsEmbedQuery);
  const embedUrl = `https://www.google.com/maps?q=${embedQuery}&output=embed`;

  return (
    <section
      id="how-to-reach"
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-8">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
          {t.venueDirectionsKicker}
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold gold-foil gold-emboss">
          {t.howToReach}
        </h2>
        <p className="mt-2 text-sm sm:text-base font-medium text-[#05291E] dark:text-[#ECFDF5]">
          {t.reachSubtitle}
        </p>
      </div>

      <div className="glass-emerald royal-paper-pattern rounded-3xl overflow-hidden p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="rounded-t-[110px] rounded-b-2xl overflow-hidden border-2 border-[#C59B3B]/60 mb-5 h-52 bg-[#ECFDF5] dark:bg-[#05291E] shadow-md">
                <img
                  src={ASSETS.venueGardenPavilion}
                  alt="Sai Mangal Karyalay wedding pavilion"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#065F46] to-[#047857] text-[#F7E396] flex items-center justify-center shrink-0 border border-[#E8C66A]/60 shadow-sm">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold gold-foil">
                    {WEDDING_DETAILS.venueName[lang]}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-[#05291E] dark:text-[#ECFDF5] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#9A6C12] dark:text-[#F4DC8B] shrink-0" />
                    <span>{WEDDING_DETAILS.venueCity[lang]}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={WEDDING_DETAILS.mapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#065F46] to-[#047857] text-white text-sm font-semibold border border-[#E8C66A]/70 hover:brightness-110 transition-all whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#F7E396]" />
                <span>{t.directionsBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border-2 border-[#C59B3B]/55 bg-[#EAF7F3] dark:bg-[#05291E] shadow-md">
            <iframe
              title="Sai Mangal Karyalay, Burungwadi Map"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
