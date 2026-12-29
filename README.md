# Muthamil Panpaattuk Kazhagam – UWU Website (முத்தமிழ் பண்பாட்டுக் கழகம்)

Next.js 16 (App Router) · TypeScript · Framer Motion · Tamil / English

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages
`/` Home · `/about` History · `/events` (+ `/events/<slug>` for each event) · `/contact`

Old links `/gallery` and `/meetings` go to the Events pages (see `next.config.mjs`).

## Where to change things
| What | File |
|---|---|
| Event names and texts, social links | `lib/content.ts` |
| Menu, page texts, sliding home photos, event list | `lib/site.ts` |
| History texts | `lib/history.ts` |
| Committee names | `lib/team.ts` |
| Colours and layout | `app/globals.css` |

## Pictures (`public/images`)
| Folder | Used for |
|---|---|
| `hero/` | Home banner: `banner-desktop.webp`, `banner-mobile.webp` |
| `events/` | `<slug>.jpg` = main photo, `<slug>-1.jpg`, `-2.jpg` ... = more photos |
| `malai-thendral/` | Year banners on the History page (1 = oldest) |
| `history/` | The two logos on the History page |
| `team/` | Committee photos (`l` = leaders, `m` = members) |
| `pillars/` | Iyal, Isai, Naadagam drawings |
| `contact/`, `footer/`, `patterns/`, `bg/` | Contact page art, footer photo, mandalas and rings, textures |

**Add photos to an event that has none:** put `<slug>.jpg` and `<slug>-1.jpg`, `<slug>-2.jpg` ... in `events/`, then add `photos: 2` (the number of extra photos) to that event in `meta` in `lib/site.ts`.
