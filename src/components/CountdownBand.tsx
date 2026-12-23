import React, { useEffect, useState } from 'react';
import { WEDDING_EVENTS } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

interface CountdownState {
  targetTitle: string;
  targetDateLabel: string;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isConcluded: boolean;
}

function computeCountdown(): CountdownState {
  const now = Date.now();
  const upcoming = WEDDING_EVENTS.find((ev) => new Date(ev.isoStart).getTime() > now);

  if (!upcoming) {
    return {
      targetTitle: 'Alhamdulillah — Celebration Underway',
      targetDateLabel: 'Thank you for sharing our joy',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isConcluded: true,
    };
  }

  const diff = Math.max(0, new Date(upcoming.isoStart).getTime() - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    targetTitle: upcoming.title,
    targetDateLabel: `${upcoming.dayName}, ${upcoming.dateLabel} · ${upcoming.venue}`,
    days,
    hours,
    minutes,
    seconds,
    isConcluded: false,
  };
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export const CountdownBand: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: pad2(countdown.hours) },
    { label: 'Minutes', value: pad2(countdown.minutes) },
    { label: 'Seconds', value: pad2(countdown.seconds) },
  ];

  return (
    <section
      aria-label="Countdown to next wedding event"
      className="relative overflow-hidden bg-[#24050b] px-6 py-20 sm:py-24 text-[#f8ebd4]"
    >
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#ebd3a2]/22"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#ebd3a2]">
          {countdown.isConcluded ? 'Blessed Union' : `Counting Down To · ${countdown.targetTitle}`}
        </p>
        <p className="mt-2 font-serif italic text-lg text-[#e3c89c]/80">
          {countdown.targetDateLabel}
        </p>

        <GoldDivider tone="light" className="my-8" />

        {!countdown.isConcluded && (
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ebd3a2]/25">
            {units.map((unit) => (
              <div key={unit.label} className="py-5 sm:py-2 px-4">
                <span className="block font-serif text-5xl sm:text-6xl font-light tracking-[0.04em] text-[#fcf3e3] tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-2 block text-[10px] font-medium tracking-[0.28em] uppercase text-[#ebd3a2]/85">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
