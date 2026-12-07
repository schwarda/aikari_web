/**
 * English copy of the main page — the source language and the type every
 * other locale must match (see sk.ts). Copy: website.pages (README appendix A),
 * verbatim, with the app name written "Mujø".
 */

/** One line of the hand-set Studio heading (README ch. 7). */
export interface HeadLine {
  /** Text of the line (rendered upper-case). */
  t: string;
  /** Left indent in vw: the staggered left / right rhythm of the heading. */
  indent: number;
  /** Japanese mark set after the line (愛 next to love, 怒り next to the refusal). */
  ja?: string;
  /** Struck-through word at the end of the line ("average."). */
  strike?: string;
}

export interface Feature {
  title: string;
  body: string[];
  /** Shows the widget + badge images under the text. */
  media?: boolean;
}

/** The hero has exactly eight endings ("Ending 01 / 08"). */
export type Eight = [string, string, string, string, string, string, string, string];

/** A two-line headline (line 1, line 2). */
export type Pair = [string, string];

const endings: Eight = [
  'build great apps that help',
  'design to stand out',
  'create amazing websites',
  'philosophise about what is right',
  'are obsessed with improvement',
  'sweat the details',
  'are constantly improving',
  'are humans',
];

// Heading = first sentence of the Studio copy, split as in the approved design.
const desktopLines: HeadLine[] = [
  { t: 'Aikari is a studio', indent: 0 },
  { t: 'built on love for', indent: 14.6, ja: '愛 Ai' },
  { t: 'the craft and a', indent: 4.2 },
  { t: 'refusal to settle', indent: 11.8, ja: '怒り Ikari' },
  { t: 'for', indent: 27.8, strike: 'average.' },
];
const mobileLines: HeadLine[] = [
  { t: 'Aikari is a', indent: 0 },
  { t: 'studio built', indent: 11.3 },
  { t: 'on love for', indent: 3.1, ja: '愛' },
  { t: 'the craft and', indent: 7.7 },
  { t: 'a refusal to', indent: 0, ja: '怒り' },
  { t: 'settle for', indent: 14.4 },
  { t: '', indent: 5.1, strike: 'average.' },
];

const features: Feature[] = [
  {
    title: 'A countdown with a clear finish line',
    body: ['Most screen time apps count up. Mujø counts down. Each day starts with the time you\'ve set for the apps you choose, and you watch it shrink. Endless feeds are built with no natural place to stop. A countdown gives you one. When it hits zero, you know exactly where the line is. Counting up has no end: there\'s always room for "just five more minutes”. A countdown gives you a clear finish line, and a clear finish line is much easier to respect.'],
  },
  {
    title: 'You choose which apps and websites count',
    body: ['Your phone is also your work tool, your map and your bank, and that time shouldn\'t count against you. With Mujø, you pick exactly which apps and websites are tracked: social media, games, video, whatever you want to cut back on. Everything else stays out of the count, so your limit covers only the screen time you actually want to reduce.'],
  },
  {
    title: 'An app limit that doesn\'t lock you out',
    body: [
      'You\'re halfway through a long message to a friend when the app locks. By the time you get back in, the message is gone, not even saved as a draft. We\'ve been there, and we never want Mujø to do that to you.',
      'Lockouts have another catch. Many screen time apps offer a "15 more minutes" button when you hit your limit, and once you tap it, nothing reminds you again. Researchers at the University of Michigan point out that this is exactly when people lose track of the limit and stay on their phones longer than they meant to.',
      'Mujø doesn\'t lock anything. When your time is up, you get a notification, finish what you were doing, and put the phone down. Forgot to send something? Just open the app. No unlock screens, no passcodes, no being asked to explain yourself. You\'re an adult, and your phone has no business asking why you want to open an app.',
    ],
  },
  {
    title: 'Custom screen time reminders, as many as you want',
    body: [
      'You\'re deep in research when your app blocker announces you have 5 minutes left. That\'s not enough to finish and too late to plan around, so you end up fighting your own phone just to keep working.',
      'In Mujø, you set your own reminders, as many as you like: at 10% of your limit, 25%, a third, halfway. Whatever helps you plan. You\'ll always hear about it in time to wrap up on your own terms.',
    ],
  },
  {
    title: 'Screen time widgets: see your time without unlocking',
    body: ['Many screen time apps make you open them just to check how much time is left. Mujø shows it where you already look: Lock Screen widgets, Home Screen widgets, and a badge on the app icon with the minutes remaining. You can see how much time you have left, and how much you\'ve already used, without even unlocking your phone.'],
    media: true,
  },
  {
    title: 'No account. No subscription. Pay once.',
    body: [
      'You know the drill. You download an app, create an account, sit through onboarding, and then hit a paywall. From there you either pay every month or put up with a stripped-down free version.',
      'Mujø skips all of it: no sign-up, no profile, no monthly fee. A subscription just to manage your screen time? No thanks. You pay once, less than a cup of coffee, and unlike coffee, you won\'t have to buy it again tomorrow.',
    ],
  },
  {
    title: 'Private by design: your data never leaves your phone',
    body: ['Your screen time data says a lot about you. That\'s why we built Mujø to run entirely on your device and send nothing to any server, ours or anyone else\'s. We had ideas for more features, but none of them were worth trading away your privacy.'],
  },
  {
    title: 'Screen Time across all your Apple devices, still no account',
    body: ['Mujø can track screen time across all your Apple devices through your Apple ID, with no extra profile and no third-party servers. Just turn on Share Across Devices in Screen Time settings on each device you want included.'],
  },
];

export const en = {
  meta: {
    title: 'Aikari Studio',
    description: 'Aikari is a studio built on love for the craft and a refusal to settle for average. Software, apps and websites with a human touch.',
    /** Open Graph locale. */
    ogLocale: 'en_US',
  },
  /** Language switcher (EN / SK). */
  lang: { label: 'Language' },
  hero: {
    brand: 'Aikari Studio',
    ja: '愛 Ai — calm · 怒り Ikari — anger',
    count: '01 / 04',
    we: 'We',
    endings,
    /** "Ending 01 / 08" — the number is filled in by the script. */
    endingLabel: 'Ending',
  },
  studio: {
    bar: 'Studio',
    count: '02 / 04',
    /** Full heading sentence for screen readers (the visual lines are aria-hidden). */
    heading: 'Aikari is a studio built on love for the craft and a refusal to settle for average.',
    desktopLines,
    mobileLines,
    lead: 'Everything we create has a human touch, because we care about quality and put a piece of ourselves into it.',
    paragraphs: [
      'We make software, apps and websites that help people, and we love making them. It\'s our passion. We design and build every detail with care, so you can see and feel the human touch and effort behind it.',
      'We also know how much uncertainty the job market is currently causing, as artificial intelligence is changing everything so quickly. We support human effort and help people integrate artificial intelligence into their work, because those who don\'t learn to work with it properly risk falling behind. People help people.',
    ],
    more: 'More about our philosophy >',
    soon: 'Soon',
  },
  mujo: {
    bar: 'Highlights',
    count: '03 / 04',
    headlineRun: ['Most screen time apps count up.', 'Mujø counts down.'] as Pair,
    headlineDone: ['When it hits zero, you know', 'exactly where the line is.'] as Pair,
    /** The phone mock-up shows the real app UI (Mujø NotificationDelivery.swift). */
    phone: {
      remaining: 'REMAINING',
      notiApp: 'Mujø',
      notiNow: 'now',
      notiTitle: 'Nothing remains.',
      notiBody: 'You\'ve reached the time you chose for today.',
    },
    appIconAlt: 'Mujø app icon',
    appSub: 'Highlights · iPhone',
    /** Official Apple badge (Apple Marketing Tools); label is its alt text. */
    store: { badge: '/img/app-store-badge-en.svg', label: 'Download on the App Store' },
    /** PLACEHOLDER: status labels are not in the approved copy (README ch. 8, Q1). */
    status: {
      run: 'Counting down',
      read: 'Reading — time keeps shrinking',
      done: 'Time’s up · nothing locked · put the phone down',
    },
    cardBar: 'Highlights — Mujø',
    features,
    widgetAlt: 'Mujø Home Screen widget showing 1:30 remaining',
    badgeAlt: 'Mujø app icon with a badge showing 90 minutes',
  },
  footer: {
    ja: '愛 calm + 怒り anger',
    cols: { studio: 'Studio', apps: 'Apps', help: 'Help', legal: 'Legal' },
    home: 'Home',
    philosophy: 'Philosophy · soon',
    support: 'Support',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
  },
  /** "Not enough room" screen (NoRoom.astro): the only text shown when the window is too small. */
  noRoom: {
    lines: ['Not enough room,', 'so we graze.'] as Pair,
  },
  nav: {
    label: 'Scenes',
    hero: { label: '01 Hero', aria: 'Go to Hero' },
    studio: { label: '02 Studio', aria: 'Go to Studio' },
    mujo: { label: '03 Mujø', aria: 'Go to Mujø' },
    card: { label: '— card', aria: 'Go to card' },
    timesup: { label: '— time’s up', aria: 'Go to time’s up' },
    footer: { label: '04 Footer', aria: 'Go to Footer' },
  },
};

/** Shape every locale must have: a missing or extra key fails type checking. */
export type Dict = typeof en;
