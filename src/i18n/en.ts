/**
 * English copy of the main page - the source language and the type every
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

/** The hero has exactly eight endings. */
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
    body: ['Many screen time apps make you open them just to check how much time is left. Mujø shows it where you already look: Lock Screen widgets, Home Screen widgets, even a badge on the app icon with the minutes remaining. You can see how much time you have left, and how much you\'ve already used, without even unlocking your phone.'],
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

// novaJAR (website.pages, section "novaJAR - English", verbatim). The first
// block ("novaJAR" + intro) is the card's heading and lead; the rest are rows.
const novajarFeatures: Feature[] = [
  {
    title: 'An early-bird app, ready to test',
    body: ['The Slovak edition of Bible in a Year (Biblia za rok) took 5th place in the Podcast of the Year 2026 ranking, in the Favorite of the Year category. We had the privilege of building its app, which will be released for both iOS and Android. For now you can try it on TestFlight as an early bird. If you do, we\'d love to hear how it went.'],
  },
  {
    title: 'Spring in colors',
    body: ['We designed the app from scratch and had complete creative freedom, for which we\'re very grateful. A designer couldn\'t ask for more. We wanted to create something iconic that\'s tied to the brand. Spring is when the world returns in new colors after winter: everything blooms, grows and turns vivid. So the app had to be colorful too. From a UX point of view that\'s a challenge, because too many colors can easily confuse people.'],
  },
  {
    title: 'Color with a purpose',
    body: ['The first version of the app combines the podcast with an e-book reader. The podcast retells the Bible period by period, following the Bible Timeline created by Jeff Cavins. To keep the colors from being mere decoration, we gave them a job: each period has its own color, and the app\'s components switch to that color while you play an episode. Whether you\'re in the settings or reading a novaJAR e-book while listening, you always know which period you\'re in. You can see the design in the phone demo on this page.'],
  },
  {
    title: 'Simple enough for everyone',
    body: ['In all our work we aim for the simplest design possible, one that children and seniors can use too. Everything has to be obvious and clever, so we iterate with testers until we\'re convinced we\'ve done everything we can. This project is no exception, and your feedback would mean a lot to us.'],
  },
];

export const en = {
  meta: {
    title: 'Aikari Studio - software, apps and websites',
    description: 'Aikari is a studio built on love for the craft and a refusal to settle for average. Software, apps and websites with a human touch.',
    /** Open Graph locale. */
    ogLocale: 'en_US',
    /** Alt text of the share image (og:image). */
    ogImageAlt: 'Aikari Studio: a black zebra in a bottle on an orange background',
  },
  /** Language switcher (EN / SK). */
  lang: { label: 'Language' },
  hero: {
    brand: 'Aikari Studio',
    ja: '愛 Ai - love · 怒り Ikari - anger',
    we: 'We',
    endings,
  },
  studio: {
    bar: 'Studio',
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
    bar: 'Our work',
    headlineRun: ['Most screen time apps count up.', 'Mujø counts down.'] as Pair,
    headlineDone: ['When your time runs out.', ' You remain in control.'] as Pair,
    /** The phone mock-up shows the real app UI (Mujø NotificationDelivery.swift). */
    phone: {
      remaining: 'Remaining',
      notiApp: 'Mujø',
      notiNow: 'now',
      notiTitle: 'Nothing remains.',
      notiBody: 'You\'ve reached the time you chose for today.',
    },
    appIconAlt: 'Mujø app icon',
    appSub: 'Screen time awareness',
    /** Official Apple badge (Apple Marketing Tools); label is its alt text. */
    store: { badge: '/img/app-store-badge-en.svg', label: 'Download on the App Store' },
    /** Button to the open source repo, built like the badge (not an Apple asset). */
    github: { pre: 'View on', name: 'GitHub', label: 'View the Mujø source code on GitHub' },
    /** PLACEHOLDER: status labels are not in the approved copy (README ch. 8, Q1). */
    status: {
      run: 'Simple. No blocks. No streaks. No scores to chase.',
      read: 'Reading - Simple. No blocks. No streaks. No scores to chase.',
      done: 'Time’s up. Nothing locked. Just awareness, not restriction.',
    },
    features,
    widgetAlt: 'Mujø Home Screen widget showing 1:30 remaining',
    badgeAlt: 'Mujø app icon with a badge showing 90 minutes',
    lockAlt: 'Mujø Lock Screen widget showing 2:30 remaining under the clock',
  },
  novajar: {
    /** HUD bar of the pinned background: section label and the platforms. */
    bar: 'Our work',
    platforms: 'iOS + Android',
    /** Background headline, before the card (phrases of the novaJAR copy). */
    headlineRun: ['novaJAR wants to spark', 'a longing for something new.'] as Pair,
    /** After the card ("spring has come"), from "a fresh bloom, a fresh start, fresh hope". */
    headlineDone: ['A fresh bloom, a fresh start,', 'fresh hope.'] as Pair,
    /** Subtitle of the app row (the app is the Slovak "Biblia za rok"). */
    appSub: 'Bible in a Year app',
    award: '5th podcast of the year 2026 in Slovakia',
    /** TestFlight button (not an Apple badge: Apple has none for TestFlight). */
    testflight: { pre: 'Try it on', name: 'TestFlight', soon: 'Soon' },
    zoom: { open: 'Enlarge app screens', close: 'Close', prev: 'Previous screen', next: 'Next screen', tap: 'Tap to enlarge' },
    lead: 'novaJAR is a Slovak publishing house that makes room for books, video and the Slovak version of Bible in a Year, the podcast made famous by Fr. Mike Schmitz. Through everything it publishes, novaJAR wants to spark a longing for something new: a fresh bloom, a fresh start, fresh hope. That is where the name comes from. "Jar" is Slovak for spring, so novaJAR means "new spring".',
    features: novajarFeatures,
  },
  footer: {
    ja: '愛 love + 怒り anger',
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
    hero: { label: 'Top', aria: 'Go to top' },
    studio: { label: 'Studio', aria: 'Go to Studio' },
    mujo: { label: 'Mujø', aria: 'Go to Mujø' },
    novajar: { label: 'novaJAR', aria: 'Go to novaJAR' },
    footer: { label: 'Footer', aria: 'Go to Footer' },
  },
};

/** Shape every locale must have: a missing or extra key fails type checking. */
export type Dict = typeof en;
