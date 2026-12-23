import React, { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { WEDDING_COUPLE } from '../data/weddingData';

interface WeddingHeaderProps {
  isAudible: boolean;
  onToggleAudio: () => void;
  onReplayEnvelope: () => void;
}

const NAV_LINKS = [
  { label: 'Invitation', href: '#invitation' },
  { label: 'Events', href: '#events' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export const WeddingHeader: React.FC<WeddingHeaderProps> = ({
  isAudible,
  onToggleAudio,
  onReplayEnvelope,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#ebd3a2]/25 bg-[#26050c]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl tracking-[0.14em] text-[#f8ebd4] transition-colors hover:text-[#ebd3a2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
        >
          {WEDDING_COUPLE.initialsLeft} &amp; {WEDDING_COUPLE.initialsRight}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#e3c89c]/85 transition-colors hover:text-[#f8ebd4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Audio action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isAudible ? 'Mute ambient music' : 'Play ambient music'}
            className="inline-flex items-center gap-2 border border-[#ebd3a2]/40 px-3.5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:bg-[#4a0d19]/65 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
          >
            {isAudible ? (
              <Volume2 className="h-3.5 w-3.5 text-[#ebd3a2]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#e3c89c]/80" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isAudible ? 'Mute' : 'Music'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex md:hidden items-center justify-center p-2 text-[#f8ebd4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="border-t border-[#ebd3a2]/20 bg-[#26050c] px-6 py-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f8ebd4] border-b border-[#ebd3a2]/15"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReplayEnvelope();
              }}
              className="mt-2 py-2.5 text-left text-xs font-medium tracking-[0.22em] uppercase text-[#ebd3a2]"
            >
              Replay Envelope
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
