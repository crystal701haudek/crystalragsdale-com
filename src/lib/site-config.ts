/**
 * Central place to fill photos, links, and upcoming events.
 * Leave a photo as null until the real file is ready.
 * Empty photo slots render as finished frames. Unconfirmed links stay hidden.
 */

export type PhotoSlot = {
  /** Public path under /assets, for example "/assets/crystal-teaching.jpg". */
  src: string | null;
  alt: string;
  /** CSS object-position used when the frame crops the photo. */
  position?: string;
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
   * Crystal's confirmed personal profiles.
   * These are her personal Instagram, Facebook, and LinkedIn pages.
   */
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/crystal_l_ragsdale_haudek/" },
    { label: "Facebook", href: "https://www.facebook.com/crystal.ragsdale" },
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
      src: "/assets/community-modern-luxury.jpg",
      alt: "Crystal with community leaders at a Houston event",
      position: "50% 32%",
    },
    /** Wide community banner on the Community & Service page. */
    communityBanner: {
      src: "/assets/community-modern-luxury.jpg",
      alt: "Crystal with community leaders at a Houston event",
      position: "50% 36%",
    },
    teaching: {
      src: "/assets/crystal-mcallen-high-school.jpg",
      alt: "Crystal at McAllen High School",
      position: "50% 18%",
    },
    civicEngagement: {
      src: "/assets/community-i-voted.jpg",
      alt: "Crystal showing an I Voted sticker in the community",
      position: "50% 0%",
    },
    rodeo: {
      src: "/assets/crystal-rodeo-hats.jpg",
      alt: "Crystal at the rodeo",
      position: "50% 12%",
    },
    advocacyPurple: {
      src: "/assets/advocacy-purple-shirts.jpg",
      alt: "Crystal and family standing together in purple pancreatic cancer awareness shirts",
      position: "50% 50%",
    },
    trainingTeam: {
      src: "/assets/crystal-green-portrait.jpg",
      alt: "Crystal Ragsdale-Haudek",
      position: "50% 12%",
    },
    /** Speaking and reading photo on Books & Inspiration. */
    speaking: {
      src: "/assets/crystal-mcallen-library-reading.jpg",
      alt: "Crystal presenting Nati and the Butterfly at McAllen High School",
      position: "50% 28%",
    },
    homeSpeaking: {
      src: "/assets/crystal-seated-portrait.jpg",
      alt: "Crystal Ragsdale-Haudek, smiling, seated in a studio portrait",
      position: "50% 12%",
    },
    familyPainting: {
      src: "/assets/family-handprints-painting.jpg",
      alt: "Crystal and family painting together with her late father",
      position: "50% 18%",
    },
    mcallenSigning: {
      src: "/assets/crystal-mcallen-book-signing.jpg",
      alt: "Crystal signing copies of Nati and the Butterfly at McAllen High School",
      position: "50% 16%",
    },
    mcallenStaffBook: {
      src: "/assets/crystal-mcallen-staff-book.jpg",
      alt: "Crystal with a McAllen High School staff member holding Nati and the Butterfly",
      position: "50% 0%",
    },
    couple: {
      src: "/assets/couple-outdoor-bench.jpg",
      alt: "Crystal and her husband outdoors on a bench",
    },
    hometownClosing: {
      src: "/assets/real-estate-hometown-title-closing.jpg",
      alt: "Crystal with a homebuyer at a Hometown Title closing",
    },
    pastEvent: {
      src: "/assets/crystal-library-book-signing.jpg",
      alt: "Crystal at a past book signing at a library",
      position: "50% 12%",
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
  { href: "/reflections", label: "Reflections" },
  { href: "/business", label: "Business Ventures" },
  { href: "/connect", label: "Connect" },
] as const;
