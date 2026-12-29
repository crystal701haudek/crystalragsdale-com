# crystalragsdale.com

Production site for Crystal Ragsdale-Haudek.

## Fill photos later

Edit `src/lib/site-config.ts`. Set a photo `src` to a file placed in `public/assets/`. Leave `src` as `null` to keep the finished empty frame.

| Config key | Where it appears | What to send |
| --- | --- | --- |
| `homeCommunity` | Home, Community & Service row | `/assets/community-modern-luxury.jpg` |
| `communityBanner` | Community & Service banner | `/assets/community-modern-luxury.jpg` |
| `teaching` | Community & Service, Education | `/assets/crystal-mcallen-high-school.jpg` |
| `civicEngagement` | Community & Service, Community | `/assets/community-i-voted.jpg` |
| `rodeo` | Community & Service, Volunteerism | `/assets/crystal-rodeo-hats.jpg` |
| `advocacyPurple` | Community & Service, Advocacy | `/assets/advocacy-purple-shirts.jpg` |
| `trainingTeam` | Confident Communication | `/assets/crystal-green-portrait.jpg` |
| `hometownClosing` | Business Ventures, Choosing Texas | `/assets/real-estate-hometown-title-closing.jpg` |
| `speaking` | Books & Inspiration | `/assets/crystal-mcallen-library-reading.jpg` |
| `homeSpeaking` | Home speaking row | `/assets/crystal-seated-portrait.jpg` |
| `mcallenSigning` | Books & Inspiration, Past events | `/assets/crystal-mcallen-book-signing.jpg` |
| `mcallenStaffBook` | Books & Inspiration, Past events | `/assets/crystal-mcallen-staff-book.jpg` |
| `familyPainting` | About Crystal, family section | `/assets/family-handprints-painting.jpg` |

Do not add generated or substitute photographs.

The family video is `/assets/promise-from-gpa.mp4`, with poster `/assets/promise-from-gpa.jpg`. It does not autoplay.

The footer copyright year updates automatically from the current date.

## Links

- Choosing Texas Real Estate Group: `choosingTexasUrl`
- Choosing Texas social profiles: `choosingTexasSocial` on the Business Ventures page only
- More Than The Mic website button links to `moreThanTheMicUrl` while `moreThanTheMicLive` is true. More Than The Mic social links stay hidden until those pages exist.
- Crystal's personal Instagram, Facebook, and LinkedIn are in `socialLinks`. They appear as icons in the footer and at the bottom of the mobile menu, and as text links on Connect.

## Forms

Booking, contact, and email signup submissions are stored in the site database. A success message appears only after the submission is stored. Crystal reviews them at `/inbox`. The inbox password is `INBOX_PASSWORD`.

If `RESEND_API_KEY` is set, the site also emails each inquiry to Crystal@communicatewithcrystal.com and sends the subscriber an unsubscribe link. Subscribers can also unsubscribe at `/unsubscribe` with the email they used.

## Local run

```bash
npm install
env -u DATABASE_URL INBOX_PASSWORD=local-only npm run dev
```
