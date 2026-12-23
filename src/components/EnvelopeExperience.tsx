import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_COUPLE } from '../data/weddingData';
import {
  GlowingStars,
  GoldDivider,
  MonogramMark,
  SilkFeather,
  WaxSealMonogram,
} from './Ornaments';

type StagePhase = 'closed' | 'seal' | 'flap' | 'emerge' | 'present' | 'expand' | 'done';

interface EnvelopeExperienceProps {
  onRevealComplete: () => void;
  onStartAudio: () => void;
  isAudible: boolean;
  onToggleAudio: () => void;
  isOpenReplay?: boolean;
}

const MOTES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  top: `${22 + ((i * 23) % 68)}%`,
  size: i % 3 === 0 ? 3.5 : 2,
  duration: `${9 + (i % 6) * 2.2}s`,
  delay: `${(i % 7) * 1.1}s`,
}));

export const EnvelopeExperience: React.FC<EnvelopeExperienceProps> = ({
  onRevealComplete,
  onStartAudio,
  isAudible,
  onToggleAudio,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<StagePhase>('closed');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const timersRef = useRef<number[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    onStartAudio();

    if (prefersReducedMotion) {
      setPhase('expand');
      schedule(() => {
        setPhase('done');
        onRevealComplete();
      }, 380);
      return;
    }

    setTilt({ rx: 0, ry: 0 });
    setPhase('seal');

    // Choreographed physical envelope sequence:
    // 1) Break wax seal -> 2) Hinge open top flap -> 3) Slide card out -> 4) Present card -> 5) Expand to hero
    schedule(() => setPhase('flap'), 450);
    schedule(() => setPhase('emerge'), 1300);
    schedule(() => setPhase('present'), 2450);
    schedule(() => setPhase('expand'), 3250);
    schedule(() => {
      setPhase('done');
      onRevealComplete();
    }, 4150);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'closed' || prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const handlePointerLeave = () => {
    if (phase === 'closed') {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  const flapOpen =
    phase === 'flap' ||
    phase === 'emerge' ||
    phase === 'present' ||
    phase === 'expand' ||
    phase === 'done';
  const sealBroken = phase !== 'closed';
  const cardEmerged =
    phase === 'emerge' || phase === 'present' || phase === 'expand' || phase === 'done';
  const cardPresented = phase === 'present' || phase === 'expand' || phase === 'done';
  const cardExpanding = phase === 'expand' || phase === 'done';

  // Card transform values for continuous physical motion
  const cardMotion = useMemo(() => {
    if (cardExpanding) {
      return {
        y: '-38%',
        scale: 1.24,
        rotateX: 0,
        opacity: 0,
      };
    }
    if (cardPresented) {
      return {
        y: '-38%',
        scale: 1.12,
        rotateX: 0,
        opacity: 1,
      };
    }
    if (cardEmerged) {
      return {
        y: '-92%',
        scale: 1.03,
        rotateX: -1.5,
        opacity: 1,
      };
    }
    return {
      y: '2%',
      scale: 0.96,
      rotateX: 0,
      opacity: 1,
    };
  }, [cardExpanding, cardPresented, cardEmerged]);

  return (
    <motion.div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'done' ? 0 : 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden silk-backdrop select-none"
      style={{ pointerEvents: phase === 'done' ? 'none' : 'auto' }}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Wedding Invitation Envelope"
    >
      {/* Seamless Islamic geometric pattern overlay */}
      <div className="pointer-events-none absolute inset-0 islamic-pattern-bg" aria-hidden="true" />

      {/* Subtle soft spotlight vignette matching editorial wine silk lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(235,205,165,0.08) 0%, rgba(42,5,13,0.28) 58%, rgba(16,2,5,0.68) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Glowing champagne-gold stars & floating motes */}
      <GlowingStars count={34} />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {MOTES.map((mote) => (
          <span
            key={mote.id}
            className="animate-mote absolute rounded-full bg-[#ebd3a2]"
            style={
              {
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                opacity: 0,
                '--mote-dur': mote.duration,
                '--mote-delay': mote.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Subtle corner audio toggle */}
      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={isAudible ? 'Mute ambient music' : 'Play ambient music'}
        className="absolute top-6 right-6 z-[70] flex items-center gap-2 border border-[#ebd3a2]/35 bg-[#24050b]/55 px-3.5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#f8ebd4] backdrop-blur-sm transition-colors hover:border-[#ebd3a2] hover:bg-[#3b0a14]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
      >
        {isAudible ? (
          <>
            <Volume2 className="h-3.5 w-3.5 text-[#ebd3a2]" aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#e3c89c]/80" aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap">Sound Off</span>
          </>
        )}
      </button>

      {/* Top instruction above envelope */}
      <motion.div
        animate={{
          opacity: phase === 'closed' || phase === 'seal' ? 1 : 0,
          y: phase === 'closed' ? 0 : -14,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-8 sm:mb-10 text-center px-6"
      >
        <p className="font-serif italic text-xl sm:text-2xl tracking-[0.04em] text-[#ebd3a2]">
          {WEDDING_COUPLE.verseArabic}
        </p>
        <p className="mt-2 text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#f8ebd4]/85">
          You Are Cordially Invited
        </p>
      </motion.div>

      {/* Centerpiece 3D Imperial Burgundy Envelope Stage */}
      <div
        className="relative z-20 flex items-center justify-center w-full"
        style={{ perspective: '1800px' }}
      >
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation envelope"
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          animate={{
            rotateX: phase === 'closed' ? tilt.rx : 0,
            rotateY: phase === 'closed' ? tilt.ry : 0,
            y: cardEmerged ? '34%' : '0%',
            scale: cardEmerged ? 0.93 : 1,
          }}
          transition={{
            rotateX: { duration: 0.35, ease: 'easeOut' },
            rotateY: { duration: 0.35, ease: 'easeOut' },
            y: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`relative w-[min(90vw,540px)] aspect-[1.46/1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#3b0a14] ${
            phase === 'closed' ? 'cursor-pointer animate-float-slow' : 'cursor-default'
          }`}
          style={{ perspective: '1800px' }}
        >
          {/* Ambient soft table shadow underneath the physical envelope */}
          <motion.div
            animate={{ opacity: cardPresented ? 0 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pointer-events-none absolute -bottom-7 left-[6%] right-[6%] h-12 rounded-[100%]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(16,2,5,0.65) 0%, rgba(16,2,5,0.28) 52%, transparent 78%)',
              filter: 'blur(12px)',
            }}
            aria-hidden="true"
          />

          {/* 1. Envelope back chamber (deep oxblood with gold-foil geometric liner) */}
          <motion.div
            animate={{ opacity: cardPresented ? 0 : 1, y: cardPresented ? 24 : 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0 overflow-hidden shadow-[0_32px_68px_-16px_rgba(14,2,5,0.72)]"
            style={{
              backgroundColor: '#24050b',
              borderRadius: '2px',
            }}
          >
            <div className="envelope-liner absolute inset-[2px] opacity-95" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 22px 38px rgba(8,1,3,0.65)',
              }}
            />
          </motion.div>

          {/* 2. Physical warm cream-parchment inner invitation card (sliding out!) */}
          <motion.div
            animate={cardMotion}
            transition={{
              duration:
                phase === 'emerge' ? 1.1 : phase === 'present' ? 0.78 : phase === 'expand' ? 0.7 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-[4.5%] top-[6%] bottom-[5%] z-20 flex flex-col items-center justify-between paper-card-cream border border-[#c9a464]/65 px-6 py-5 sm:px-9 sm:py-7 text-center shadow-[0_22px_48px_-12px_rgba(18,3,7,0.6)]"
            style={{
              transformOrigin: 'center center',
            }}
          >
            {/* Crisp wine & gold double hairline frame inside the card */}
            <div
              className="pointer-events-none absolute inset-[6px] sm:inset-[9px] border border-[#5b1220]/30"
              aria-hidden="true"
            />
            <MonogramMark className="h-9 w-9 sm:h-11 sm:w-11 text-[#4a0d19]" />
            <div className="my-auto py-1">
              <p className="text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#8c6931]">
                Walima Reception
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-[26px] font-light tracking-[0.02em] leading-tight text-[#2b0910]">
                {WEDDING_COUPLE.bride}{' '}
                <span className="font-serif italic text-[#8c6931] mx-1">&amp;</span>{' '}
                {WEDDING_COUPLE.groom}
              </p>
              <GoldDivider tone="wine" className="mt-2.5 sm:mt-3 scale-75" />
              <p className="mt-2 font-serif italic text-xs sm:text-sm text-[#65353d]">
                4th January · {WEDDING_COUPLE.locationShort}
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 pt-2 border-t border-[#5b1220]/20 text-[9px] sm:text-[10px] text-[#65353d]">
              <div>
                <p className="uppercase tracking-[0.18em] text-[#8c6931]">Date</p>
                <p className="mt-0.5 font-serif text-xs sm:text-sm text-[#2b0910]">4th January</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.18em] text-[#8c6931]">Venue</p>
                <p className="mt-0.5 font-serif text-xs sm:text-sm text-[#2b0910]">Chittagong Club</p>
              </div>
            </div>
          </motion.div>

          {/* 3. Front Envelope Pocket Flaps (matte imperial burgundy with champagne-gold hairline creases) */}
          <motion.div
            animate={{ opacity: cardPresented ? 0 : 1, y: cardPresented ? 24 : 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
            style={{ borderRadius: '2px' }}
          >
            {/* Left fold */}
            <div
              className="absolute inset-0 paper-burgundy"
              style={{
                clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                filter: 'brightness(0.96)',
              }}
            />
            {/* Right fold */}
            <div
              className="absolute inset-0 paper-burgundy"
              style={{
                clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                filter: 'brightness(0.86)',
              }}
            />
            {/* Bottom triangular front pocket */}
            <div
              className="absolute inset-0 paper-burgundy"
              style={{
                clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
                filter: 'brightness(1.04)',
              }}
            />
            {/* Fine champagne-gold edge bevel creases */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 540 370"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="370" x2="270" y2="162" stroke="#ebd3a2" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="540" y1="370" x2="270" y2="162" stroke="#ebd3a2" strokeOpacity="0.22" strokeWidth="1" />
              <line x1="0" y1="0" x2="270" y2="195" stroke="#180206" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="540" y1="0" x2="270" y2="195" stroke="#180206" strokeOpacity="0.55" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* 4. Top Hinged Triangular Flap (real 3D rotateX flip!) */}
          <motion.div
            animate={{
              rotateX: flapOpen ? 180 : 0,
              opacity: cardPresented ? 0 : 1,
              y: cardPresented ? 24 : 0,
            }}
            transition={{
              rotateX: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            }}
            className={`pointer-events-none absolute inset-x-0 top-0 h-[62%] preserve-3d ${
              cardEmerged ? 'z-10' : 'z-40'
            }`}
            style={{
              transformOrigin: 'top center',
            }}
          >
            {/* Outer matte burgundy flap face with gold-foil trim */}
            <div
              className="backface-hidden absolute inset-0 paper-burgundy"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
                filter: 'drop-shadow(0 8px 14px rgba(14,2,5,0.45)) brightness(1.08)',
              }}
            >
              <svg
                className="h-full w-full"
                viewBox="0 0 540 230"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 2 L270 223 L536 2"
                  stroke="#ebd3a2"
                  strokeOpacity="0.48"
                  strokeWidth="1.1"
                />
                <path
                  d="M22 6 L270 206 L518 6"
                  stroke="#ebd3a2"
                  strokeOpacity="0.2"
                  strokeWidth="0.7"
                />
              </svg>
            </div>

            {/* Inner liner face (visible once rotated upward!) */}
            <div
              className="backface-hidden absolute inset-0 envelope-liner"
              style={{
                clipPath: 'polygon(0 100%, 100% 100%, 50% 2%)',
                transform: 'rotateX(180deg)',
              }}
            >
              <svg
                className="h-full w-full"
                viewBox="0 0 540 230"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M14 226 L270 16 L526 226"
                  stroke="#ebd3a2"
                  strokeOpacity="0.48"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </motion.div>

          {/* 5. Delicate Cream Silk Feather tucked underneath the Champagne-Gold Wax Seal */}
          <motion.div
            animate={
              sealBroken
                ? { x: 26, y: 18, rotate: 16, opacity: 0 }
                : { x: 0, y: 0, rotate: -14, opacity: 0.96 }
            }
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-[45] left-[51%] top-[43%] -translate-y-1/2"
          >
            <SilkFeather className="h-14 w-24 sm:h-16 sm:w-28" />
          </motion.div>

          {/* 6. Luminous Champagne-Gold Foil Wax Seal (İ | B) */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[59%] z-50 -translate-x-1/2 -translate-y-1/2"
            animate={
              sealBroken
                ? { scale: 1.16, opacity: 0, y: '-95%', filter: 'blur(6px)' }
                : { scale: 1, opacity: 1, y: '-50%', filter: 'blur(0px)' }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-16 w-16 sm:h-[74px] sm:w-[74px]">
              <div className="wax-seal-surface absolute inset-0 rounded-[48%_52%_46%_54%/51%_47%_53%_49%]">
                <WaxSealMonogram className="h-full w-full p-1" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* 7. Seamlessly Expanding Fullscreen Invitation Sanctuary morphing straight into the Hero! */}
      {cardExpanding && (
        <motion.div
          initial={{
            scale: 0.94,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center wine-sanctuary px-6 text-center shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 islamic-pattern-bg" aria-hidden="true" />
          <GlowingStars count={34} />
          <div
            className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#ebd3a2]/28"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0.85, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p className="font-serif italic text-xl sm:text-2xl text-[#ebd3a2]">
              {WEDDING_COUPLE.verseArabic}
            </p>
            <MonogramMark className="mt-5 h-12 w-12 text-[#ebd3a2]" />
            <h1 className="mt-6 font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.02em] text-[#f8ebd4] max-w-3xl text-balance">
              {WEDDING_COUPLE.bride}
              <span className="block font-serif italic text-[#c9a464] my-1.5 text-2xl sm:text-4xl">&amp;</span>
              {WEDDING_COUPLE.groom}
            </h1>
            <GoldDivider tone="light" className="mt-6" />
            <p className="mt-5 text-xs sm:text-sm tracking-[0.26em] uppercase text-[#e3c89c]">
              {WEDDING_COUPLE.dateRange} · {WEDDING_COUPLE.locationShort}
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* Bottom tap prompt */}
      <motion.div
        animate={{
          opacity: phase === 'closed' ? 1 : 0,
          y: phase === 'closed' ? 0 : 12,
        }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mt-9 sm:mt-11 text-center"
      >
        <button
          type="button"
          onClick={handleOpen}
          className="animate-shimmer-breath inline-flex items-center gap-3 border-b border-[#ebd3a2]/65 pb-1.5 text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:text-[#ebd3a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
        >
          <span>Tap to Open</span>
        </button>
      </motion.div>
    </motion.div>
  );
};
