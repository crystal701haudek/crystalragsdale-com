export type BlogPost = {
  slug: string;
  title: string;
  byline: string;
  date: string;
  dateIso: string;
  excerpt: string[];
  paragraphs: string[];
  image: {
    src: string;
    alt: string;
    position: string;
  };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "betting-on-me",
    title: "New Year. New Beginnings. This Time, I’m Betting on Me.",
    byline: "By Crystal Ragsdale-Haudek",
    date: "December 28, 2026",
    dateIso: "2026-12-28",
    excerpt: [
      "About two months ago, I stepped away from the traditional 9-to-5 world I had known for nearly three decades. I started working at 16, and even when I owned a business, I always had a full-time job working for someone else. This time, I was going to do something different.",
      "I was going to bet on me.",
    ],
    image: {
      src: "/assets/crystal-counter-blazer.jpg",
      alt: "Crystal Ragsdale-Haudek",
      position: "50% 18%",
    },
    paragraphs: [
      "About two months ago, I stepped away from the traditional 9-to-5 world I had known for nearly three decades. I started working at 16, and even when I owned a business, I always had a full-time job working for someone else. This time, I was going to do something different.",
      "I was going to bet on me.",
      "When my dad was about the age I am now, he came over to my house and announced something I will never forget.",
      "“Crystal, I quit my job today.”",
      "My dad had spent much of his life in the grocery and retail industry, including many years with H-E-B. Like me, he had been working since he was 16. At the time, we were building homes in the Rio Grande Valley through our construction business, and Dad saw something in what we were doing that inspired him.",
      "“I’m getting my real estate license, and I’m going to come work for you,” he told me.",
      "I looked at him, completely shocked, and said, “But Dad, I’m not hiring!”",
      "Without hesitation, he responded, “That’s OK. I’m going to sell, and you can pay me commission.”",
      "And that’s exactly what he did. He built a second career in real estate and spent the rest of his working life doing something he loved.",
      "My dad passed away from pancreatic cancer in 2020 at just 64 years old. I have always felt that he was shortchanged on time. Since losing him, I have often found myself asking a question that has become increasingly difficult to ignore.",
      "What am I waiting for?",
      "For nearly three decades, I poured my ideas, creativity, personality, experience and passion into helping other people build successful businesses. I coached, sold, developed talent, built brands and created opportunities. And I loved so much of what I did.",
      "But after spending three years asking for a raise that never came, I started asking myself a different question. What would happen if I invested that same energy in myself?",
      "So, in September of 2026, I made a decision. By November 1, I was officially beginning a new chapter.",
      "Let’s put real estate at the forefront. Let’s build my own advertising agency. Let’s grow my teaching, public speaking and professional training. Let’s write another book.",
      "Let’s do for me what I’ve spent so many years doing for others.",
      "Am I scared? Hell yeah.",
      "Do I look at my savings account and wince? Absolutely.",
      "Have I applied for jobs and reached out to the professional community that has been my comfort zone for nearly 30 years? You bet I have.",
      "Am I trusting God that the decision I made was the right one? You better believe it.",
      "I pray every day, often more than once. And something interesting happens when I stop waiting for opportunities and start pursuing them. The people who are following up with me are often the very people I have taken the initiative to reach out to.",
      "I have real estate transactions underway. I have meetings scheduled for More Than The Mic, my advertising agency. I have opportunities to teach, inspire and develop others through Confident Communication with Crystal. And I am excited for the day when Nati and the Butterfly is no longer my only children’s book, but the first in a series.",
      "For all of that, I am incredibly grateful.",
      "I want my family to be proud of me. More importantly, I want my children to see what it looks like to take a chance on yourself, even when the outcome isn’t guaranteed. When my time on this earth is done, I want them to pick up where I left off, keep going and go even further than I did.",
      "As we welcome 2027, I hope someone reading this feels inspired to pursue something they’ve been putting off. Prepare for it. Save for it. Pray about it. And when the time is right, have the courage to give yourself a chance.",
      "Maybe I should have taken this leap 20 years ago. But I’m taking it now. And if things don’t go exactly as planned, I still have the experience, confidence and knowledge that took me nearly three decades to earn. No one can take that away from me.",
      "So, if you’re looking for your next home, considering an investment property, exploring ways to grow your business, or simply wondering what else this girl has up her sleeve, reach out. Let’s have a conversation.",
      "I’m pursuing my own dreams now, and I’m just as passionate about helping others pursue theirs.",
      "Here’s to 2027. To faith, new beginnings and the courage to believe in what we bring to the table.",
      "This year, I’m betting on me.",
      "You don’t have to bet on me. But you can count on me.",
    ],
  },
];

export function getPublishedPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
}

export function getLatestPost(): BlogPost | undefined {
  return getPublishedPosts()[0];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
