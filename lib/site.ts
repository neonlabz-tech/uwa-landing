import { events, Lang } from "./content";
export type { Lang };
export type T = { ta: string; en: string };

export const org = {
  name: { ta: "முத்தமிழ் பண்பாட்டுக் கழகம்", en: "Muthamil Panpaattuk Kazhagam" } as T,
  uni: { ta: "இலங்கை ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்", en: "Uva Wellassa University of Sri Lanka" } as T,
};

export const nav: { href: string; label: T }[] = [
  { href: "/", label: { ta: "முகப்பு", en: "Home" } },
  { href: "/about", label: { ta: "வரலாறு", en: "History" } },
  { href: "/events", label: { ta: "நிகழ்வுகள்", en: "Events" } },
  { href: "/contact", label: { ta: "தொடர்பு", en: "Contact" } },
];

/** Same order as `events` in content.ts. `photos` = how many extra photos the event has (/images/events/<slug>-1.jpg, -2.jpg ...); without it the event has no photos yet and shows a drawing. `pos` = which part of the main photo to keep when it is cropped. */
const meta: { slug: string; kind: string; photos?: number; pos?: string }[] = [
  { slug: "thai-pongal", kind: "pongal", photos: 6, pos: "85% 50%" }, { slug: "diwali", kind: "lamp", photos: 6 },
  { slug: "karuththadal", kind: "speech", photos: 6 }, { slug: "malai-thendral", kind: "music", photos: 6 },
  { slug: "theatre-performance", kind: "drama", photos: 6 },
  { slug: "faculty-debate", kind: "debate", photos: 6 }, { slug: "common-meeting", kind: "meeting", photos: 6 },
  { slug: "murugan-kovil-poojai", kind: "temple", photos: 5 }, { slug: "new-year-traditional-home", kind: "home" },
  { slug: "badulla-school-seminars", kind: "school" }, { slug: "career-guidance-seminar", kind: "online" },
  { slug: "church-poojai", kind: "church" },
];
export const allEvents = events.map((e, i) => ({ ...e, ...meta[i], img: meta[i].photos ? `/images/events/${meta[i].slug}.jpg` : undefined, n: i + 1 }));
export type EventItem = (typeof allEvents)[number];

/** Sliding photos on the home page. */
export const gallery: { src: string; caption: T; pos?: string }[] = [
  { src: "/images/events/thai-pongal.jpg", caption: { ta: "தைப்பொங்கல் - நடனம்", en: "Thai Pongal - Dance" }, pos: "85% 50%" },
  { src: "/images/events/diwali.jpg", caption: { ta: "தீபாவளி - நடனம்", en: "Diwali - Dance" } },
  { src: "/images/events/theatre-performance-1.jpg", caption: { ta: "அரங்க ஆற்றுகை - கதாபாத்திரங்கள்", en: "Theatre - The Characters" } },
  { src: "/images/events/malai-thendral.jpg", caption: { ta: "மலைத்தென்றல் - நடனக் குழு", en: "Malai Thendral - Dance Team" } },
  { src: "/images/events/karuththadal.jpg", caption: { ta: "கருத்தாடல் - வெற்றிக் கிண்ணம்", en: "Karuththadal - The Trophy" } },
  { src: "/images/events/thai-pongal-2.jpg", caption: { ta: "தைப்பொங்கல் - விளையாட்டு", en: "Thai Pongal - Games" }, pos: "70% 50%" },
  { src: "/images/events/murugan-kovil-poojai-2.jpg", caption: { ta: "முருகன் கோவில் பூசை", en: "Murugan Kovil Poojai" } },
  { src: "/images/events/faculty-debate-1.jpg", caption: { ta: "விவாதசமர் - வெற்றிக் கிண்ணங்கள்", en: "Faculty Debate - Trophies" }, pos: "20% 50%" },
  { src: "/images/events/theatre-performance.jpg", caption: { ta: "அரங்க ஆற்றுகை - மேடையில்", en: "Theatre - On Stage" } },
  { src: "/images/events/diwali-4.jpg", caption: { ta: "தீபாவளி - பாடல்", en: "Diwali - Singing" } },
  { src: "/images/events/common-meeting-2.jpg", caption: { ta: "பொதுக்கூட்டம் - விளக்கேற்றல்", en: "Common Meeting - Lighting the Lamp" }, pos: "70% 50%" },
  { src: "/images/events/malai-thendral-1.jpg", caption: { ta: "மலைத்தென்றல் - மேடை நடனம்", en: "Malai Thendral - Stage Dance" } },
];

/** Malai Thendral banners on the History page, oldest first. Picture n = /images/malai-thendral/n.jpg (w, h = its size). */
export const malaiYears: { label: T; w: number; h: number }[] = [
  { label: { ta: "2014", en: "2014" }, w: 708, h: 1000 },
  { label: { ta: "2014", en: "2014" }, w: 1754, h: 760 },
  { label: { ta: "2015", en: "2015" }, w: 1838, h: 733 },
  { label: { ta: "2015", en: "2015" }, w: 2053, h: 760 },
  { label: { ta: "2016", en: "2016" }, w: 2053, h: 760 },
  { label: { ta: "2016", en: "2016" }, w: 2053, h: 760 },
  { label: { ta: "2017", en: "2017" }, w: 2098, h: 760 },
  { label: { ta: "2017", en: "2017" }, w: 1979, h: 760 },
  { label: { ta: "2018", en: "2018" }, w: 2053, h: 760 },
  { label: { ta: "2019", en: "2019" }, w: 2053, h: 760 },
  { label: { ta: "2019", en: "2019" }, w: 1600, h: 568 },
  { label: { ta: "2023", en: "2023" }, w: 1600, h: 880 },
  { label: { ta: "2024", en: "2024" }, w: 1548, h: 800 },
];

export const t = {
  readMore: { ta: "மேலும் அறிய", en: "Read more" },
  viewAll: { ta: "அனைத்தையும் காண்க", en: "View all" },
  back: { ta: "← நிகழ்வுகளுக்குத் திரும்ப", en: "← Back to events" },
  photos: { ta: "படத்தொகுப்பு", en: "Photos" },
  related: { ta: "மேலும் நிகழ்வுகள்", en: "More events" },
  seeFacebook: { ta: "எங்கள் முகநூல் பக்கத்தில் பாருங்கள்", en: "See us on our Facebook page" },
  allEvents: { ta: "அனைத்து நிகழ்வுகள்", en: "All events" },
  home: {
    introTitle: { ta: "முத்தமிழின் வழி ஒன்றிணைவோம்", en: "United through Muthamil" },
    eventsTitle: { ta: "சிறப்பு நிகழ்வுகள்", en: "Featured Events" },
    galleryTitle: { ta: "நினைவுகளின் தொகுப்பு", en: "Moments & Memories" },
    ctaTitle: { ta: "தமிழ் பண்பாட்டில் இணைய வாருங்கள்", en: "Come, be part of Tamil culture" },
    ctaBody: { ta: "எங்கள் நிகழ்வுகளிலும் பொதுக்கூட்டத்திலும் பங்கேற்று, நம் மரபை அடுத்த தலைமுறைக்குக் கொண்டு செல்வோம்.", en: "Take part in our events and meetings, and carry our heritage to the next generation." },
  },
  about: {
    yearsTitle: { ta: "மலைத்தென்றல் பயணம்", en: "Malai Thendral Through the Years" },
    pillarsTitle: { ta: "முத்தமிழ்", en: "The Three Tamils" },
    valuesTitle: { ta: "எங்கள் நோக்கங்கள்", en: "What We Stand For" },
    values: [
      { ta: "தமிழ் மொழி, இலக்கியத்தை வளர்த்தல்", en: "Nurturing the Tamil language and literature" },
      { ta: "பாரம்பரிய கலைகளையும் விழாக்களையும் பேணுதல்", en: "Preserving traditional arts and festivals" },
      { ta: "அனைத்து ஆண்டு மாணவர்களையும் ஒன்றிணைத்தல்", en: "Uniting students of every academic year" },
      { ta: "பாடசாலை மாணவர்களுக்கு வழிகாட்டுதல்", en: "Guiding school students through seminars" },
    ] as T[],
  },
  events: { sub: { ta: "ஆண்டு முழுவதும் நடைபெறும் நிகழ்வுகள்", en: "What we do through the year" } },
  meetings: {
    stepsTitle: { ta: "பொதுக்கூட்டத்தில் என்ன நடக்கும்?", en: "What happens at the meeting?" },
    who: { ta: "யார் கலந்துகொள்ளலாம்?", en: "Who attends?" },
    whoBody: { ta: "முதலாம் ஆண்டு முதல் நான்காம் ஆண்டு வரையுள்ள அனைத்து உறுப்பினர்களும்.", en: "All members from first year to fourth year." },
    when: { ta: "எப்போது?", en: "When?" },
    whenBody: { ta: "ஒவ்வோர் ஆண்டின் தொடக்கத்திலும் கூட்டம் நடைபெறும்.", en: "At the beginning of every year." },
  },
  contact: {
    sub: { ta: "எங்களை தொடர்பு கொள்ளுங்கள்", en: "Contact us" },
    body: { ta: "புதிய அறிவிப்புகளையும் நிகழ்வுகளையும் எங்கள் சமூக ஊடகங்களில் பாருங்கள்.", en: "Find announcements and event highlights on our social channels." },
    fbMPK: { ta: "முகநூல் பக்கம்", en: "Facebook Page" },
    yt: { ta: "யூடியூப் அலைவரிசை", en: "YouTube Channel" },
    mail: { ta: "மின்னஞ்சல்", en: "Email" },
    place: { ta: "முகவரி", en: "Address" },
    address: { ta: "ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம், பசறை வீதி, பதுளை", en: "Uva Wellassa University, Passara Road, Badulla" },
    form: {
      title: { ta: "எங்களுக்கு எழுதுங்கள்", en: "Write to us" },
      name: { ta: "பெயர்", en: "Name" },
      email: { ta: "மின்னஞ்சல் முகவரி", en: "Email address" },
      subject: { ta: "தலைப்பு", en: "Subject" },
      message: { ta: "செய்தி", en: "Message" },
      send: { ta: "மின்னஞ்சலில் திற", en: "Open in email" },
      note: { ta: "உங்கள் மின்னஞ்சல் செயலியில் செய்தி திறக்கும்; அங்கிருந்து அனுப்புங்கள்.", en: "Your message opens in your email app; send it from there." },
      done: { ta: "மின்னஞ்சல் செயலி திறக்கவில்லையா? நேரடியாக எழுதுங்கள்:", en: "Email app did not open? Write to us directly:" },
    },
  },
  footer: { ta: "© முத்தமிழ் பண்பாட்டுக் கழகம் - ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்", en: "© Muthamil Panpaattuk Kazhagam - Uva Wellassa University" },
};
