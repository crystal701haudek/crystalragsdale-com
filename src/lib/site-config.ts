/**
 * Central place to fill photos, links, and upcoming events.
 * Leave a photo as null until the real file is ready.
 * Empty photo slots render as finished frames. Unconfirmed links stay hidden.
 */

export type PhotoSlot = {
  /** Public path under /assets, for example "/assets/crystal-teaching.jpg". */
  src: string | null;
  alt: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type UpcomingEvent = {
  date: string;
  location: string;
  description: string;
};

export const siteConfig = {
  displayName: "Crystal Ragsdale-Haudek",
  bookAuthor: "Crystal Lu Ragsdale",
  domain: "crystalragsdale.com",
  publicEmail: "Crystal@communicatewithcrystal.com",
  choosingTexasUrl: "https://www.choosingtexasrealestate.com/",

  /**
   * More Than The Mic website. Crystal asked for this button to be shown now,
   * including while morethanthemic.com is still being finished.
   * More Than The Mic social links stay hidden until those pages exist.
   */
  moreThanTheMicUrl: "https://morethanthemic.com",
  moreThanTheMicLive: true,

  /**
   * Crystal's confirmed professional profiles.
   * Personal Instagram and Facebook stay off this list until she confirms them.
   */
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/crystal-ragsdale-haudek-720222113" },
  ] as SocialLink[],

  /** Choosing Texas Real Estate Group profiles, listed on choosingtexasrealestate.com. */
  choosingTexasSocial: [
    { label: "Instagram", href: "https://www.instagram.com/choosingtexasrealestate/" },
    { label: "TikTok", href: "https://www.tiktok.com/@choosingtexasregroup" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC1E6w76EJaDn5I15GYzTZ_g" },
  ] as SocialLink[],

  familyVideoSrc: "/assets/promise-from-gpa.mp4",
  familyVideoPoster: "/assets/promise-from-gpa.jpg",

  photos: {
    homeHero: {
      src: "/assets/crystal-outdoor-bench.jpg",
      alt: "Crystal Ragsdale-Haudek",
    },
    aboutFamily: {
      src: "/assets/family-portrait.jpg",
      alt: "Crystal and her family",
    },
    homeAbout: {
      src: "/assets/family-portrait.jpg",
      alt: "Crystal with her family",
    },
    /** Wide community photo for the Home Community & Service row. */
    homeCommunity: {
      src: null,
      alt: "Crystal with her community",
    },
    /** Wide community banner on the Community & Service page. */
    communityBanner: {
      src: null,
      alt: "Crystal at a community event",
    },
    teaching: {
      src: null,
      alt: "Crystal teaching",
    },
    rodeo: {
      src: null,
      alt: "Crystal volunteering with the Houston Livestock Show and Rodeo",
    },
    trainingTeam: {
      src: null,
      alt: "Crystal training a team",
    },
    /**
     * Speaking photo on Books & Inspiration.
     * The denim portrait stays until a speaking photograph replaces it.
     */
    speaking: {
      src: "/assets/crystal-denim.jpg",
      alt: "Crystal Ragsdale-Haudek",
    },
    homeSpeaking: {
      src: "/assets/crystal-denim.jpg",
      alt: "Crystal Ragsdale-Haudek",
    },
    couple: {
      src: "/assets/couple-outdoor-bench.jpg",
      alt: "Crystal and her husband outdoors on a bench",
    },
    pastEvent: {
      src: "/assets/crystal-library-book-signing.jpg",
      alt: "Crystal at a past book signing at a library",
    },
  } satisfies Record<string, PhotoSlot>,

  upcomingEvents: [] as UpcomingEvent[],
  upcomingEventsFallback:
    "New events are coming soon. Join the email list to be the first to hear about them.",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Crystal" },
  { href: "/confident-communication", label: "Confident Communication" },
  { href: "/books", label: "Books & Inspiration" },
  { href: "/community", label: "Community & Service" },
  { href: "/business", label: "Business Ventures" },
  { href: "/connect", label: "Connect" },
] as const;
