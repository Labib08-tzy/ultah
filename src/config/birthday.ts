/**
 * ============================================================
 *  MAIN CONFIG  -  change names, dates and messages here
 * ============================================================
 * No database, no password, no backend: everything is static.
 * Other content files:
 *   src/config/letter.ts     the long personal letter
 *   src/config/memories.ts   photos + captions + stories
 *   src/config/playlist.ts   songs
 */
export const birthday = {
  siteTitle: 'A Special Gift',

  /** Her nickname, shown under "Happy Birthday" */
  recipientName: 'Elyn',
  /** Full name, shown small on the greeting card */
  recipientFullName: 'Berlyn Tiara Hapsari',
  /** Your name */
  senderName: 'ur love',
  /** Her birthday, ISO "YYYY-MM-DD". Drives the calendar page ("The Day"). */
  birthdayDate: '2026-12-20',
  /** Short message on the birthday card and the calendar */
  birthdayMessage: 'Happy birthday, Elyn. Today is all about you.',
  calendarCaption: 'the date we get to celebrate you',

  texts: {
    loadingCaption: 'Something beautiful is being prepared',
    envelopeTitle: 'Press The Envelope',
    envelopeHint: 'tap to start',
    birthdayHint: 'Tap her. Tap the cake.',
    menuTitle: 'Choose The Surprise',
    menuSubtitle: 'A little world made just for you.',
    memoriesTitle: 'Our Memories',
    memoriesSub: 'A few pages from our little story',
    memoriesSpecialDate: '20 Desember',
    memoriesDateNote: 'A special date written in gold — forever close to our hearts.',
    theDayTitle: 'The Day',
    playlistTitle: 'Our Special Songs',
    playlistSub: 'Songs that sound like us',
    giftHint: 'Tap the gift',
    bouquetLine: 'These memories are for you.',
    letterHint: 'Press the letter',
    feedbackTitle: "Now It's Your Turn",
    feedbackSubtitle: 'Tell me what you feel.',
    /** Short reactions in the speech bubble when she is tapped */
    reactions: ['Hehe, thank you!', 'You are so sweet!', 'Aww, my heart!', 'Best day ever!', 'I love you too!'],
    closingTitle: 'Happy Birthday',
    /** Final message, one paragraph per entry */
    closingMessage: [
      'Thank you for being the best part of my every day.',
      'I hope this year holds all the roses you deserve.',
      'Happy birthday, my love.',
    ],
    replay: 'Replay Our Little Story',
  },

  feedback: {
    /**
     * Your WhatsApp number in international format WITHOUT "+" or spaces,
     * e.g. "628123456789". Leave empty to let her pick the chat herself.
     * Nothing is stored on a server: WhatsApp simply opens with her message ready.
     */
    whatsappNumber: '6283174951210',
    maxLength: 2000,
  },

  /** Where the chibi artwork lives. Replace the files to change them. */
  chibi: {
    boy: '/assets/characters/layer-boy.webp',
    girl: '/assets/characters/layer-girl.webp',
    arm: '/assets/characters/layer-arm.webp',
    faceBlink: '/assets/characters/face-blink.webp',
    faceHappy: '/assets/characters/face-happy.webp',
    roses: '/assets/flowers/roses-corner.webp',
  },
}

export type BirthdayConfig = typeof birthday
