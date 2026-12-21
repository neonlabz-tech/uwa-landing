# Muthamil Panpaattuk Kazhagam – UWU Website (முத்தமிழ் பண்பாட்டுக் கழகம்)

Next.js 14 (App Router) · TypeScript · Framer Motion · Tamil / English toggle

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages
`/` Home · `/about` · `/events` (+ `/events/<slug>` for each event) · `/meetings` · `/gallery`

## Replacing placeholder images with your real photos
Every picture slot shows traditional artwork until a file exists at its path. Just drop a JPG with the exact name — no code change needed.

| Where | File path |
|---|---|
| Event photos | `public/images/events/<slug>.jpg` (thai-pongal, diwali, karuththadal, malai-thendral, faculty-debate, common-meeting, murugan-kovil-poojai, new-year-traditional-home, badulla-school-seminars, career-guidance-seminar, enm-trophy-food-stall, church-poojai) |
| Gallery | `public/images/gallery/gallery-N.jpg` — list each photo and its caption in `gallery` in `lib/site.ts` |
| About page | `public/images/about.jpg` |
| Meetings page | `public/images/meeting.jpg` |

## Edit text
All Tamil/English text: `lib/content.ts` (events, stats, hero slides, links) and `lib/site.ts` (navigation, page text, gallery captions).
