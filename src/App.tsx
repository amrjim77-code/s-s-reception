import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowDown, CalendarPlus, ExternalLink, MapPin, RotateCcw } from 'lucide-react';
import {
  downloadEventIcs,
  STORY_CHAPTERS,
  WEDDING_COUPLE,
  WEDDING_EVENTS,
} from './data/weddingData';
import { ambientAudio } from './utils/ambientAudio';
import { EnvelopeExperience } from './components/EnvelopeExperience';
import { CountdownBand } from './components/CountdownBand';
import { LocationSection } from './components/LocationSection';
import {
  ArchOutline,
  GeometricLatticeBackdrop,
  GlowingStars,
  GoldDivider,
  MonogramMark,
  StarMedallion,
  SweepingCornerArcs,
} from './components/Ornaments';

export default function App() {
  const [envelopeVisible, setEnvelopeVisible] = useState(true);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [isAudible, setIsAudible] = useState(false);

  useEffect(() => {
    if (envelopeVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeVisible]);

  useEffect(() => {
    let unlocked = false;
    const tryStart = async () => {
      if (unlocked) return;
      const started = await ambientAudio.tryAutoStart();
      if (started) {
        unlocked = true;
        setIsAudible(true);
        window.removeEventListener('pointerdown', onFirstGesture);
        window.removeEventListener('keydown', onFirstGesture);
      }
    };
    const onFirstGesture = () => {
      void tryStart();
    };

    void tryStart();
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      ambientAudio.dispose();
    };
  }, []);

  const handleStartAudio = useCallback(() => {
    if (!ambientAudio.getIsAudible()) {
      ambientAudio.start();
      setIsAudible(true);
    }
  }, []);

  const handleToggleAudio = useCallback(() => {
    const audible = ambientAudio.toggle();
    setIsAudible(audible);
  }, []);

  const handleRevealComplete = useCallback(() => {
    setEnvelopeVisible(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEnvelopeKey((k) => k + 1);
    setEnvelopeVisible(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen paper-cream text-[#2b0910]">
        {/* Signature Interactive 3D Envelope Opening Stage */}
        <AnimatePresence>
          {envelopeVisible && (
            <EnvelopeExperience
              key={envelopeKey}
              onRevealComplete={handleRevealComplete}
              onStartAudio={handleStartAudio}
              isAudible={isAudible}
              onToggleAudio={handleToggleAudio}
            />
          )}
        </AnimatePresence>

        <main aria-hidden={envelopeVisible}>
          {/* 1. HERO SECTION — Imperial Burgundy Wine Silk with Sweeping Gold Foil Arcs */}
          <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden wine-sanctuary px-6 pt-24 pb-20 text-center text-[#f8ebd4]">
            {/* Seamless Islamic geometric pattern */}
            <div className="pointer-events-none absolute inset-0 islamic-pattern-bg" aria-hidden="true" />

            {/* Glowing champagne-gold stars */}
            <GlowingStars count={24} />

            {/* Intersecting champagne-gold sweeping corner arcs inspired by the royal theme */}
            <SweepingCornerArcs
              className="absolute inset-0 h-full w-full opacity-90"
              strokeColor="#ebd3a2"
            />

            {/* Subtle rotating architectural Islamic star geometry */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
                className="h-[min(125vw,760px)] w-[min(125vw,760px)] opacity-55"
              >
                <GeometricLatticeBackdrop className="h-full w-full" strokeColor="#ebd3a2" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: envelopeVisible ? 0 : 1, y: envelopeVisible ? 14 : 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-w-3xl flex-col items-center"
            >
              <p className="font-serif italic text-xl sm:text-2xl tracking-[0.04em] text-[#ebd3a2]">
                {WEDDING_COUPLE.verseArabic}
              </p>

              <MonogramMark className="mt-5 h-12 w-12 text-[#ebd3a2]" />

              <p className="mt-6 text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#e3c89c]">
                With the Blessings of Almighty Allah &amp; Our Families
              </p>

              <p className="mt-4 max-w-lg font-serif italic text-lg sm:text-xl text-[#f8ebd4]/85 leading-relaxed">
                We cordially invite you to celebrate the Walima Reception of
              </p>

              <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.02em] leading-[1.1] text-[#fcf3e3] text-balance">
                {WEDDING_COUPLE.bride}
                <span className="block font-serif italic text-[#c9a464] my-2 text-2xl sm:text-3xl">&amp;</span>
                {WEDDING_COUPLE.groom}
              </h1>

              <GoldDivider tone="light" className="mt-7" />

              <p className="mt-6 text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#ebd3a2] tabular-nums">
                4th January
                <span className="mx-3 text-[#c9a464]" aria-hidden="true">
                  ·
                </span>
                {WEDDING_COUPLE.locationShort}
              </p>
            </motion.div>

            {/* Quiet scroll indicator */}
            <a
              href="#invitation"
              aria-label="Scroll to the invitation"
              className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-[#ebd3a2] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
            >
              <span className="text-[10px] font-medium tracking-[0.26em] uppercase">Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </section>

          {/* 2. THE INVITATION SECTION — Warm Cream Parchment Letter Card */}
          <section id="invitation" className="relative paper-cream px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-3xl border border-[#5b1220]/30 px-7 py-16 sm:px-14 sm:py-20 text-center paper-card-cream overflow-hidden shadow-[0_24px_60px_-28px_rgba(43,9,16,0.28)]"
              >
                <div
                  className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-[#8c6931]/25"
                  aria-hidden="true"
                />

                <StarMedallion className="mx-auto h-7 w-7 text-[#5b1220]" />

                <p className="mt-5 text-[11px] font-medium tracking-[0.28em] uppercase text-[#8c6931]">
                  The Invitation
                </p>

                <blockquote className="mt-7 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#2b0910] text-balance">
                  &ldquo;{WEDDING_COUPLE.verseQuote}&rdquo;
                </blockquote>
                <p className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[#8c6931]">
                  {WEDDING_COUPLE.verseSource}
                </p>

                <GoldDivider tone="wine" className="my-10" />

                <p className="mx-auto max-w-lg text-sm sm:text-base leading-relaxed text-[#65353d]">
                  With the blessings of Almighty Allah and the love and support of our families,
                  we cordially invite you to celebrate the Walima Reception of{' '}
                  <span className="font-medium text-[#2b0910]">{WEDDING_COUPLE.bride}</span> and{' '}
                  <span className="font-medium text-[#2b0910]">{WEDDING_COUPLE.groom}</span>.
                </p>

                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 pt-8 border-t border-[#5b1220]/20">
                  <div>
                    <p className="font-serif italic text-sm text-[#8c6931]">
                      {WEDDING_COUPLE.brideFamily.prefix}
                    </p>
                    <p className="mt-1.5 font-serif text-2xl tracking-[0.04em] text-[#2b0910]">
                      {WEDDING_COUPLE.brideFamily.names}
                    </p>
                  </div>

                  <div>
                    <p className="font-serif italic text-sm text-[#8c6931]">
                      {WEDDING_COUPLE.groomFamily.prefix}
                    </p>
                    <p className="mt-1.5 font-serif text-2xl tracking-[0.04em] text-[#2b0910]">
                      {WEDDING_COUPLE.groomFamily.names}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 3. LIVE COUNTDOWN BAND — Velvet Wine */}
          <CountdownBand />

          {/* 4. WEDDING EVENTS SECTION — Cream Parchment with Burgundy Foil Cards */}
          <section id="events" className="relative paper-cream px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-6xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#8c6931]">
                  Order of Celebrations
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#2b0910] text-balance">
                  Wedding Events
                </h2>
                <GoldDivider tone="wine" className="mt-6" />
              </div>

              <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 items-stretch">
                {WEDDING_EVENTS.map((event, idx) => (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex flex-col justify-between border border-[#5b1220]/30 bg-[#fcf3e3] p-8 sm:p-11 lg:p-12 shadow-[0_18px_46px_-26px_rgba(43,9,16,0.22)]"
                  >
                    <div
                      className="pointer-events-none absolute inset-2.5 border border-[#8c6931]/22"
                      aria-hidden="true"
                    />

                    <div className="relative">
                      <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#8c6931]">
                        {event.index}. {event.subtitle}
                      </p>

                      <h3 className="mt-3 font-serif text-4xl font-light text-[#2b0910]">
                        {event.title}
                      </h3>

                      <div className="my-7 h-px w-full bg-[#5b1220]/20" aria-hidden="true" />

                      <dl className="space-y-5">
                        <div>
                          <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                            Date
                          </dt>
                          <dd className="mt-1 font-serif text-2xl text-[#2b0910] tabular-nums">
                            {event.dayName}, {event.dateLabel}
                          </dd>
                        </div>

                        <div>
                          <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                            Time
                          </dt>
                          <dd className="mt-1 font-serif text-xl text-[#2b0910] tabular-nums">
                            {event.timeLabel}
                          </dd>
                        </div>

                        <div>
                          <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                            Venue
                          </dt>
                          <dd className="mt-1 font-serif text-2xl text-[#2b0910]">
                            {event.venue}
                          </dd>
                          <dd className="mt-1.5 flex items-start gap-2 text-sm text-[#65353d]">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#8c6931]"
                              aria-hidden="true"
                            />
                            <span>{event.address}</span>
                          </dd>
                        </div>
                      </dl>

                      <p className="mt-6 font-serif italic text-base text-[#65353d] leading-relaxed">
                        {event.note}
                      </p>
                    </div>

                    <div className="relative mt-9 flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#5b1220]/18">
                      <a
                        href={event.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 bg-[#3d0a14] px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#f8ebd4] transition-colors hover:bg-[#53101e] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220]"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadEventIcs(event)}
                        className="inline-flex items-center justify-center gap-2 border border-[#5b1220]/40 px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#2b0910] transition-colors hover:border-[#3d0a14] hover:bg-[#f1e0c4]/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220]"
                      >
                        <CalendarPlus className="h-3.5 w-3.5 text-[#8c6931]" aria-hidden="true" />
                        <span>Save Date</span>
                      </button>
                    </div>
                  </motion.article>
                ))}

                {/* Venue photograph complementing the Walima Reception card */}
                <motion.figure
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col justify-between border border-[#5b1220]/30 bg-[#fcf3e3] p-4 sm:p-5 shadow-[0_18px_46px_-26px_rgba(43,9,16,0.22)]"
                >
                  <div
                    className="pointer-events-none absolute inset-2.5 border border-[#8c6931]/22"
                    aria-hidden="true"
                  />
                  <div className="relative flex-1 overflow-hidden border border-[#5b1220]/20 bg-[#f1e0c4] min-h-[300px]">
                    <img
                      src="/assets/chittagong-club-pool.jpg"
                      alt="Aerial view of Chittagong Club Swimming Pool in Chattogram"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="relative pt-4 pb-1 px-1 text-center">
                    <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                      The Venue
                    </p>
                    <p className="mt-1 font-serif text-xl sm:text-2xl font-light text-[#2b0910]">
                      Chittagong Club Swimming Pool
                    </p>
                    <p className="mt-0.5 font-serif italic text-sm text-[#65353d]">
                      Chittagong Club Ltd., Chattogram
                    </p>
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </section>

          {/* 5. OUR STORY SECTION — Deep Imperial Wine Band */}
          <section id="story" className="relative overflow-hidden wine-sanctuary px-6 py-24 sm:py-32 text-[#f8ebd4]">
            <div className="pointer-events-none absolute inset-0 islamic-pattern-bg" aria-hidden="true" />
            <GlowingStars count={14} />
            <SweepingCornerArcs
              className="absolute inset-0 h-full w-full opacity-55"
              strokeColor="#ebd3a2"
            />
            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 flex flex-col">
                  <div className="relative h-full min-h-[380px] overflow-hidden border border-[#ebd3a2]/40 bg-[#24050b] p-2">
                    <img
                      src={WEDDING_COUPLE.referenceImage}
                      alt="Sajida Anowara Susmitha and Sabikul Islam"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-3 font-serif italic text-xs text-[#e3c89c]/80">
                    Sajida Anowara Susmitha &amp; Sabikul Islam — Together with the blessings of Allah.
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center">
                  <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#ebd3a2]">
                    Our Story
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#fcf3e3] text-balance">
                    Written With Patience &amp; Grace
                  </h2>
                  <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#f8ebd4]/80">
                    Every union begins as a quiet blessing. Here are the chapters that brought us to this celebration.
                  </p>

                  <ol className="mt-10 divide-y divide-[#ebd3a2]/25 border-t border-b border-[#ebd3a2]/25">
                    {STORY_CHAPTERS.map((chapter, idx) => (
                      <motion.li
                        key={chapter.number}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-6"
                      >
                        <div className="sm:col-span-3">
                          <span className="block text-[11px] font-medium tracking-[0.24em] uppercase text-[#ebd3a2] tabular-nums">
                            {chapter.number} · {chapter.year}
                          </span>
                        </div>
                        <div className="sm:col-span-9">
                          <h3 className="font-serif text-2xl font-normal text-[#fcf3e3]">
                            {chapter.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#e3c89c]/85">
                            {chapter.body}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* 6. LOCATION & EMBEDDED MAPS SECTION */}
          <LocationSection />
        </main>

        {/* 7. CLOSING SANCTUARY & FOOTER — Velvet Oxblood with Champagne Gold */}
        <footer className="relative overflow-hidden bg-[#22040a] px-6 py-24 sm:py-28 text-center text-[#f8ebd4]">
          <div className="pointer-events-none absolute inset-0 islamic-pattern-bg" aria-hidden="true" />
          <GlowingStars count={16} />
          <SweepingCornerArcs
            className="absolute inset-0 h-full w-full opacity-55"
            strokeColor="#ebd3a2"
          />

          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center opacity-35"
            aria-hidden="true"
          >
            <ArchOutline className="h-[460px] w-[340px] text-[#ebd3a2]/40" />
          </div>

          <div
            className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#ebd3a2]/22"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <MonogramMark className="mx-auto h-12 w-12 text-[#ebd3a2]" />
            <p className="mt-6 text-[11px] font-medium tracking-[0.28em] uppercase text-[#ebd3a2]">
              With Gratitude
            </p>
            <p className="mt-5 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#f8ebd4]/90 text-balance">
              Your gracious presence and blessings will make this celebration even more special.
            </p>

            <GoldDivider tone="light" className="my-9" />

            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#ebd3a2]/85 mb-3">
              With love, The Families of
            </p>
            <p className="font-serif text-3xl sm:text-4xl font-light tracking-[0.04em] text-[#fcf3e3]">
              {WEDDING_COUPLE.bride}{' '}
              <span className="font-serif italic text-[#c9a464] mx-1">&amp;</span>{' '}
              {WEDDING_COUPLE.groom}
            </p>
            <p className="mt-3 text-[11px] tracking-[0.28em] uppercase text-[#ebd3a2]/85 tabular-nums">
              4th January · {WEDDING_COUPLE.locationShort}
            </p>

            <div className="mt-10 flex items-center justify-center">
              <button
                type="button"
                onClick={handleReplayEnvelope}
                className="inline-flex items-center gap-2 border border-[#ebd3a2]/45 px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:bg-[#3b0a14] hover:text-[#ebd3a2] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Envelope</span>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
