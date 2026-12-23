import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, WEDDING_COUPLE } from '../data/weddingData';
import {
  ArchOutline,
  GeometricLatticeBackdrop,
  GoldDivider,
  MonogramMark,
} from './Ornaments';

const PlateArtwork: React.FC<{ item: GalleryItem; expanded?: boolean }> = ({
  item,
  expanded = false,
}) => {
  if (item.kind === 'art-arch') {
    return (
      <div className="relative flex h-full w-full items-center justify-center wine-sanctuary p-8 overflow-hidden">
        <GeometricLatticeBackdrop
          className="absolute inset-0 h-full w-full opacity-95"
          strokeColor="#ebd3a2"
        />
        <ArchOutline className="absolute inset-5 sm:inset-7 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] sm:h-[calc(100%-3.5rem)] sm:w-[calc(100%-3.5rem)] text-[#ebd3a2]/65" />
        <div className="relative z-10 text-center px-4">
          <p className="font-serif italic text-xl sm:text-2xl text-[#ebd3a2]">
            {WEDDING_COUPLE.verseArabic}
          </p>
          <p className="mt-4 text-[10px] tracking-[0.28em] uppercase text-[#f8ebd4]/75">
            Harmony · Mercy · Devotion
          </p>
        </div>
      </div>
    );
  }

  if (item.kind === 'art-monogram') {
    return (
      <div className="relative flex h-full w-full items-center justify-center paper-card-cream p-8 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-4 border border-[#5b1220]/30"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <MonogramMark
            className={expanded ? 'h-32 w-32 text-[#4a0d19]' : 'h-20 w-20 text-[#4a0d19]'}
          />
          <p className="mt-4 font-serif text-xl sm:text-2xl tracking-[0.06em] text-[#2b0910]">
            {WEDDING_COUPLE.bride} &amp; {WEDDING_COUPLE.groom}
          </p>
          <p className="mt-1.5 text-[10px] tracking-[0.26em] uppercase text-[#8c6931]">
            Chattogram · 2027
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f1e0c4]">
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        style={{
          objectPosition: item.objectPosition || '50% 50%',
          transform: item.scale && item.scale > 1 && !expanded ? `scale(${item.scale})` : undefined,
        }}
      />
    </div>
  );
};

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="relative bg-[#f1e0c4]/85 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#8c6931]">
            Keepsake Collection
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#2b0910] text-balance">
            Moments &amp; Details
          </h2>
          <GoldDivider tone="wine" className="mt-6" />
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#65353d]">
            A curated study of our invitation stationery, wax seal emblem, and sacred geometric motifs.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedIndex(idx)}
              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b1220] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f1e0c4]"
            >
              <div
                className={`relative w-full overflow-hidden border border-[#5b1220]/25 bg-[#fcf3e3] ${item.aspectClass}`}
              >
                <PlateArtwork item={item} />
                <div className="pointer-events-none absolute inset-0 bg-[#24050b]/0 transition-colors duration-300 group-hover:bg-[#24050b]/22" />
                <span className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center border border-[#ebd3a2]/60 bg-[#24050b]/70 text-[#f8ebd4] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#5b1220]/20 pb-3">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#8c6931]">
                    {item.plate}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-normal text-[#2b0910]">
                    {item.title}
                  </h3>
                </div>
              </div>
              <p className="mt-2 font-serif italic text-sm text-[#65353d]">{item.caption}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1e0409]/95 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} preview`}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center border border-[#ebd3a2]/35 text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:text-[#ebd3a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-[#ebd3a2]/35 bg-[#24050b]/75 text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:text-[#ebd3a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-[#ebd3a2]/35 bg-[#24050b]/75 text-[#f8ebd4] transition-colors hover:border-[#ebd3a2] hover:text-[#ebd3a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd3a2]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-4xl flex-col items-center"
            >
              <div className="relative w-full max-w-2xl aspect-[4/3] sm:aspect-[5/4] overflow-hidden border border-[#ebd3a2]/40 bg-[#29060d]">
                {activeItem.kind === 'photo' ? (
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#20040a]"
                    style={{
                      objectPosition: activeItem.objectPosition || '50% 50%',
                    }}
                  />
                ) : (
                  <PlateArtwork item={activeItem} expanded />
                )}
              </div>

              <div className="mt-5 text-center px-4">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#ebd3a2]">
                  {activeItem.plate} · {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-light text-[#f8ebd4]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 font-serif italic text-base text-[#e3c89c]/80 max-w-xl">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
