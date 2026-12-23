import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_EVENTS } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

export const LocationSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<'nikkah' | 'walima'>('walima');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeVenue = WEDDING_EVENTS.find((ev) => ev.id === selectedId) ?? WEDDING_EVENTS[0];

  const handleCopyAddress = async () => {
    const fullText = `${activeVenue.venue}, ${activeVenue.address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(activeVenue.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="location" className="relative paper-cream px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#8c6931]">
            Venues &amp; Directions
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#2b0910] text-balance">
            Finding Our Celebration
          </h2>
          <GoldDivider tone="wine" className="mt-6" />
        </div>

        {/* Venue switcher controls (shown when multiple venues exist) */}
        {WEDDING_EVENTS.length > 1 && (
          <div className="mt-12 flex justify-center">
            <div
              className="inline-flex border border-[#5b1220]/30 bg-[#fcf3e3] p-1"
              role="tablist"
              aria-label="Select wedding venue"
            >
              {WEDDING_EVENTS.map((ev) => {
                const isSelected = ev.id === selectedId;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(ev.id)}
                    className={`px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220] ${
                      isSelected
                        ? 'bg-[#3d0a14] text-[#f8ebd4]'
                        : 'text-[#65353d] hover:text-[#2b0910]'
                    }`}
                  >
                    {ev.title} · {ev.venue}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Balanced split layout: map + editorial venue details */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#5b1220]/28 bg-[#fcf3e3]">
          <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] bg-[#f1e0c4]">
            <iframe
              key={activeVenue.id}
              title={`${activeVenue.venue} Google Map`}
              src={activeVenue.mapsEmbedUrl}
              className="h-full w-full min-h-[340px] sm:min-h-[420px] border-0 sepia-[12%] contrast-[1.03]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-[#5b1220]/20">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#8c6931]">
                {activeVenue.index}. {activeVenue.title}
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#2b0910]">
                {activeVenue.venue}
              </h3>

              <dl className="mt-7 space-y-5 border-t border-[#5b1220]/18 pt-6 text-sm">
                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                    Date &amp; Time
                  </dt>
                  <dd className="mt-1 font-serif text-xl text-[#2b0910] tabular-nums">
                    {activeVenue.dayName}, {activeVenue.dateLabel} · {activeVenue.timeLabel}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                    Address
                  </dt>
                  <dd className="mt-1 flex items-start gap-2.5 text-[#65353d] leading-relaxed">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8c6931]" aria-hidden="true" />
                    <span>{activeVenue.address}</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                    Notes
                  </dt>
                  <dd className="mt-1 font-serif italic text-base text-[#65353d]">
                    {activeVenue.note}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#5b1220]/18">
              <a
                href={activeVenue.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#3d0a14] px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#f8ebd4] transition-colors hover:bg-[#53101e] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 border border-[#5b1220]/40 px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#2b0910] transition-colors hover:border-[#3d0a14] hover:bg-[#f1e0c4]/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220]"
              >
                {copiedId === activeVenue.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#8c6931]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8c6931]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
