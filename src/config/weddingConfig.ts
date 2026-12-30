export interface CelebrationEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel?: string;
  venue: string;
  description: string;
  fanColor: string;
  fanAccent: string;
  enabled: boolean;
}

export const weddingConfig = {
  bride: {
    fullName: 'Mustary Rahman Prottasha',
    shortName: 'Prottasha',
    parents: {
      father: 'Mizanoor Rahman Khondaker',
      mother: 'Ruby Akhter',
    },
  },
  groom: {
    fullName: 'Mossadequl Jahid',
    shortName: 'Jahid',
    parents: {
      father: 'Md Hafez Ahmed',
      mother: 'Rehena Begum',
    },
  },
  date: {
    iso: '2027-01-08T00:00:00',
    display: '08 January 2027',
    dayOfWeek: 'Friday',
    monthYear: 'January 2027',
    dayNumber: 8,
    year: 2027,
    monthIndex: 0, // January (0-indexed)
  },
  venue: {
    name: 'Food Fantasy and Conversation Hall',
    location: 'Khayeshar, Brahmanbaria, Bangladesh',
    shortLocation: 'Khayeshar, Brahmanbaria',
    /**
     * Replace with your verified Google Maps share URL when ready.
     * Example: 'https://maps.app.goo.gl/...'
     */
    googleMapsUrl: '',
  },
  invitation: {
    bismillahNote: 'With the blessings of Almighty Allah',
    greeting: 'Dearest Family and Friends,',
    message:
      'With grateful hearts and the blessings of Almighty Allah, Mizanoor Rahman Khondaker and Ruby Akhter warmly invite you to share in the joy as we celebrate the wedding ceremony of our beloved daughter, as two souls begin a timeless journey together.',
    closingLead: 'With love and blessings,',
    closingSignoff: 'We look forward to celebrating with you',
  },
  celebrations: [
    {
      id: 'wedding-ceremony',
      title: 'Wedding Ceremony',
      dateLabel: 'Friday, 08 January 2027',
      timeLabel: '', // Editable: add exact ceremony timing when finalized
      venue: 'Food Fantasy and Conversation Hall',
      description:
        'An evening of heartfelt prayers, timeless vows, and joyous celebration in Khayeshar, Brahmanbaria.',
      fanColor: '#9c4c76',
      fanAccent: '#e2a8be',
      enabled: true,
    },
  ] as CelebrationEvent[],
  attire: {
    heading: 'What to wear',
    note: 'Your gracious presence is our greatest joy. Festive traditional or formal attire in soft pastels, blush, lavender, ivory, or champagne tones is warmly welcomed.',
    swatches: [
      { name: 'Blush Pink', hex: '#e9c6cf' },
      { name: 'Dusty Rose', hex: '#c88c9b' },
      { name: 'Soft Lavender', hex: '#d8cde6' },
      { name: 'Champagne Gold', hex: '#d8be8b' },
      { name: 'Warm Ivory', hex: '#f8f2ea' },
    ],
  },
  rsvp: {
    /**
     * Optional: Set a Formspree, Google Apps Script, or backend endpoint URL
     * to actually submit RSVP responses. When empty, RSVP operates in local preview mode.
     */
    endpointUrl: '',
  },
} as const;
