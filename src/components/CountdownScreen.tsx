import { useEffect, useState } from 'react';
import { CalendarPlus, Download } from 'lucide-react';
import { Language } from '../types/wedding';
import { UI_LABELS, WEDDING_DETAILS } from '../data/weddingDefaults';
import { LotusBlossom } from './FloralMotifs';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

export default function CountdownScreen({
  lang,
  onNotify,
}: {
  lang: Language;
  onNotify: (msg: string) => void;
}) {
  const [time, setTime] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_DETAILS.weddingDateIso)
  );
  const t = UI_LABELS[lang];

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeTimeLeft(WEDDING_DETAILS.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const gcalParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Shubh Vivah: Prathamesh More & Dipti Sadashive',
    dates: '20261227T043000Z/20261227T113000Z',
    details:
      'Haldi Ceremony at 10:00 AM followed by Wedding Ceremony at 12:15 PM. Warmly invited by More & Sadashive Families.',
    location: `${WEDDING_DETAILS.venueFull.en} (${WEDDING_DETAILS.mapsShortUrl})`,
  });
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PrathameshDipti//ShubhVivah//EN',
      'BEGIN:VEVENT',
      'DTSTART:20261227T043000Z',
      'DTEND:20261227T113000Z',
      'SUMMARY:Shubh Vivah — Prathamesh Ajit More & Dipti Sadashive',
      'DESCRIPTION:Haldi 10:00 AM | Wedding 12:15 PM',
      `LOCATION:${WEDDING_DETAILS.venueFull.en}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prathamesh-Dipti-Wedding-2026.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(
      lang === 'mr'
        ? 'कॅलेंडर फाइल (.ics) डाउनलोड झाली!'
        : 'Wedding calendar file (.ics) downloaded!'
    );
  };

  const blocks = [
    { label: t.days, value: time.days },
    { label: t.hours, value: time.hours },
    { label: t.minutes, value: time.minutes },
    { label: t.seconds, value: time.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <div className="glass-emerald royal-paper-pattern rounded-3xl p-6 sm:p-10 lg:p-12 text-center">
        <LotusBlossom className="w-12 h-8 mx-auto mb-2" />
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#065F46] dark:text-[#6EE7B7]">
          {t.countingMoments}
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold gold-foil gold-emboss">
          {t.weddingCountdown}
        </h2>

        {time.arrived ? (
          <p className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#05291E] dark:text-[#F4DC8B]">
            {t.dayArrived}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-6 max-w-2xl mx-auto">
            {blocks.map((item) => (
              <div
                key={item.label}
                className="relative rounded-t-full rounded-b-2xl bg-gradient-to-b from-white via-[#FAFDFA] to-[#ECFDF5] dark:from-[#083E2F] dark:to-[#04241B] border-2 border-[#C59B3B]/60 pt-6 pb-4 sm:pt-8 sm:pb-6 px-2 shadow-sm"
              >
                <div className="font-display text-3xl sm:text-5xl font-bold gold-foil tabular-nums leading-none">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#C59B3B]/30 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#05291E] dark:text-[#A7F3D0]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-glow-gold inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#065F46] via-[#047857] to-[#065F46] text-white text-sm sm:text-base font-semibold border border-[#E8C66A]/75 hover:brightness-110 transition-all whitespace-nowrap"
          >
            <CalendarPlus className="w-5 h-5 text-[#F7E396]" />
            <span>{t.addToGcal}</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white/90 dark:bg-[#063A2B] text-[#065F46] dark:text-[#ECFDF5] border border-[#C59B3B]/50 text-sm font-semibold hover:bg-[#ECFDF5] dark:hover:bg-[#084A37] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#C59B3B]" />
            <span>{t.saveIcs}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
