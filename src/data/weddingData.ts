export interface WeddingEvent {
  id: 'nikkah' | 'walima';
  index: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  dayName: string;
  timeLabel: string;
  /** ISO timestamp with Bangladesh Standard Time (+06:00) for accurate live countdown */
  isoStart: string;
  isoEnd: string;
  venue: string;
  address: string;
  note: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
}

export interface StoryChapter {
  number: string;
  year: string;
  title: string;
  body: string;
}

export interface GalleryItem {
  id: string;
  plate: string;
  title: string;
  caption: string;
  kind: 'photo' | 'art-monogram' | 'art-arch';
  src?: string;
  alt: string;
  /** CSS object-position for authentic macro details from the keepsake photo */
  objectPosition?: string;
  scale?: number;
  aspectClass: string;
}

export const WEDDING_COUPLE = {
  bride: 'Sajida Anowara Susmitha',
  groom: 'Sabikul Islam',
  initialsLeft: 'S',
  initialsRight: 'S',
  dateRange: '4 January 2027',
  locationShort: 'Chittagong Club Swimming Pool',
  referenceImage: '/assets/our-story.jpg',
  brideFamily: {
    prefix: 'With the love & blessings of the family of',
    names: 'Sajida Anowara Susmitha',
  },
  groomFamily: {
    prefix: 'With the love & blessings of the family of',
    names: 'Sabikul Islam',
  },
  verseArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  verseQuote:
    'And among His signs is this, that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.',
  verseSource: 'Surah Ar-Rum · 30:21',
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'walima',
    index: '01',
    title: 'Walima Reception',
    subtitle: 'Evening Banquet & Celebration',
    dateLabel: '4 January 2027',
    dayName: 'Monday',
    timeLabel: '8:00 PM Onwards',
    isoStart: '2027-01-04T20:00:00+06:00',
    isoEnd: '2027-01-04T23:00:00+06:00',
    venue: 'Chittagong Club Swimming Pool',
    address: 'Chittagong Club Ltd., S.S. Khaled Road, Chattogram',
    note: 'Your gracious presence and blessings will make this celebration even more special.',
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Chittagong+Club+Limited+Chattogram+Bangladesh',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Chittagong+Club+Limited+Chattogram+Bangladesh&output=embed',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: '01',
    year: 'First Chapter',
    title: 'Written by Allah',
    body: 'With the blessings of Almighty Allah and the love and support of our families, two paths were brought together in grace and gratitude.',
  },
  {
    number: '02',
    year: 'Two Families',
    title: 'United in Warmth',
    body: 'What began as shared values and mutual respect soon united our families around one table—bound by prayer, kindness, and affection.',
  },
  {
    number: '03',
    year: 'The Promise',
    title: 'A Shared Horizon',
    body: 'Guided by faith and the du’as of our loved ones, we look forward to building a home filled with peace, patience, and mercy.',
  },
  {
    number: '04',
    year: '4 January 2027',
    title: 'Walima Reception',
    body: 'We warmly welcome you to Chittagong Club Swimming Pool to share in our joy and bless our new beginning together.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suite-full',
    plate: 'Plate I',
    title: 'The Invitation Suite',
    caption: 'Cotton-linen envelope and calligraphy card resting on champagne silk.',
    kind: 'photo',
    src: '/assets/aistudio/image_d4298817.png',
    alt: 'Sajida Anowara Susmitha and Sabikul Islam luxury ivory linen wedding invitation card and wax-sealed envelope',
    objectPosition: '50% 48%',
    scale: 1,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'wax-seal',
    plate: 'Plate II',
    title: 'The Antique Bronze Seal',
    caption: 'Hand-stamped S | S monogram wax seal finished with a delicate silk feather.',
    kind: 'photo',
    src: '/assets/aistudio/image_d4298817.png',
    alt: 'Close-up of the antique bronze wax seal and cream feather on ivory envelope',
    objectPosition: '42% 28%',
    scale: 1.95,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'arch-study',
    plate: 'Plate III',
    title: 'Sacred Geometry Study',
    caption: 'Eight-point Islamic star lattice rendered in champagne gold foil on royal burgundy.',
    kind: 'art-arch',
    alt: 'Minimalist Islamic geometric arch and eight-point star motif in champagne gold on royal burgundy',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'calligraphy-detail',
    plate: 'Plate IV',
    title: 'Calligraphy & Linen Grain',
    caption: 'Fine calligraphic names and woven cotton texture chosen for the keepsake card.',
    kind: 'photo',
    src: '/assets/aistudio/image_d4298817.png',
    alt: 'Macro view of the calligraphy names on the ivory textured wedding invitation card',
    objectPosition: '69% 41%',
    scale: 1.85,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'monogram-plate',
    plate: 'Plate V',
    title: 'The Monogram',
    caption: 'Bespoke crest representing the union of the families of Sajida & Sabikul.',
    kind: 'art-monogram',
    alt: 'Calligraphic monogram study on warm parchment paper with fine gold border',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'events-layout',
    plate: 'Plate VI',
    title: 'Reception Typography',
    caption: 'Balanced serif hierarchy honoring both families and the Walima Reception.',
    kind: 'photo',
    src: '/assets/aistudio/image_d4298817.png',
    alt: 'Detail of the family names and Walima Reception schedule printed on the invitation card',
    objectPosition: '48% 72%',
    scale: 1.75,
    aspectClass: 'aspect-[4/5]',
  },
];

function formatIcsDate(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function downloadEventIcs(event: WeddingEvent): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sajida and Sabikul Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-2027@sajidasabikul.wedding`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(event.isoStart)}`,
    `DTEND:${formatIcsDate(event.isoEnd)}`,
    `SUMMARY:Sajida Anowara Susmitha & Sabikul Islam — ${event.title}`,
    `LOCATION:${event.venue}, ${event.address}`,
    `DESCRIPTION:${event.note} Directions: ${event.mapsDirectionsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Sajida-Sabikul-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
