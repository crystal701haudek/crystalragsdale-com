# crystalragsdale.com

Production site for Crystal Ragsdale-Haudek.

## Fill photos later

Edit `src/lib/site-config.ts`. Set a photo `src` to a file placed in `public/assets/`. Leave `src` as `null` to keep the finished empty frame.

| Config key | Where it appears | What to send |
| --- | --- | --- |
| `homeCommunity` | Home, Community & Service row | Wide community photo |
| `communityBanner` | Community & Service banner | Wide community photo |
| `teaching` | Community & Service, Education | Crystal teaching |
| `rodeo` | Community & Service, Volunteerism | Crystal volunteering with the Houston Livestock Show and Rodeo |
| `trainingTeam` | Confident Communication | Crystal training a team |
| `speaking` | Books & Inspiration | Crystal speaking. The denim portrait stays until this is replaced. |

Do not add generated or substitute photographs.

The family video is `/assets/promise-from-gpa.mp4`, with poster `/assets/promise-from-gpa.jpg`. It does not autoplay.

The footer copyright year updates automatically from the current date.

## Links

- Choosing Texas Real Estate Group: `choosingTexasUrl`
- Choosing Texas social profiles: `choosingTexasSocial` on the Business Ventures page only
- More Than The Mic website button links to `moreThanTheMicUrl` while `moreThanTheMicLive` is true. More Than The Mic social links stay hidden until those pages exist.
- Crystal's professional LinkedIn is in `socialLinks` and appears in the footer and on Connect. Personal Instagram and Facebook stay off that list until she confirms them.

## Forms

Booking, contact, and email signup submissions are stored in the site database. A success message appears only after the submission is stored. Crystal reviews them at `/inbox`. The inbox password is `INBOX_PASSWORD`.

If `RESEND_API_KEY` is set, the site also emails each inquiry to Crystal@communicatewithcrystal.com and sends the subscriber an unsubscribe link. Subscribers can also unsubscribe at `/unsubscribe` with the email they used.

## Local run

```bash
npm install
env -u DATABASE_URL INBOX_PASSWORD=local-only npm run dev
```
