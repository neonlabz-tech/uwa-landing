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
/** Not in the header menu: reached from the home page and the footer. */
export const galleryNav: { href: string; label: T } = { href: "/gallery", label: { ta: "படத்தொகுப்பு", en: "Gallery" } };

const meta = [
  { slug: "thai-pongal", kind: "pongal" }, { slug: "diwali", kind: "lamp" },
  { slug: "karuththadal", kind: "speech" }, { slug: "malai-thendral", kind: "music" },
  { slug: "faculty-debate", kind: "debate" }, { slug: "common-meeting", kind: "meeting" },
  { slug: "murugan-kovil-poojai", kind: "temple" }, { slug: "new-year-traditional-home", kind: "home" },
  { slug: "badulla-school-seminars", kind: "school" }, { slug: "career-guidance-seminar", kind: "online" },
  { slug: "enm-trophy-food-stall", kind: "food" }, { slug: "church-poojai", kind: "church" },
];
export const allEvents = events.map((e, i) => ({ ...e, ...meta[i], img: `/images/events/${meta[i].slug}.jpg`, n: i + 1 }));
export type EventItem = (typeof allEvents)[number];

/** Events grouped by category, in the order the categories first appear. Used by the header dropdown. */
export const eventGroups = allEvents.reduce<{ tag: T; items: EventItem[] }[]>((g, e) => {
  const hit = g.find((x) => x.tag.en === e.tag.en);
  if (hit) hit.items.push(e); else g.push({ tag: e.tag, items: [e] });
  return g;
}, []);

export const gallery: { src: string; icon: string; caption: T }[] = [
  { src: "/images/gallery/gallery-1.jpg", icon: "🪔", caption: { ta: "தீபாவளி - குழுப் படம்", en: "Diwali - Group Photo" } },
  { src: "/images/gallery/gallery-2.jpg", icon: "🪔", caption: { ta: "தீபாவளி - நடனம்", en: "Diwali - Dance" } },
  { src: "/images/gallery/gallery-3.jpg", icon: "🪔", caption: { ta: "தீபாவளி - அரங்கு நிகழ்ச்சி", en: "Diwali - On Stage" } },
  { src: "/images/gallery/gallery-4.jpg", icon: "🪔", caption: { ta: "தீபாவளி - கோலமும் தீபமும்", en: "Diwali - Kolam & Lamp" } },
  { src: "/images/gallery/gallery-5.jpg", icon: "🪔", caption: { ta: "தீபாவளி - நிகழ்ச்சித் தொகுப்பு", en: "Diwali - Hosts" } },
];

export const pillarStory: T[] = [
  {
    ta: "இயல் என்பது சொல்லும் சிந்தனையும். கருத்தாடல், விவாதசமர் போன்ற நிகழ்வுகள் வழியாக மாணவர்கள் தம் கருத்துகளைத் துணிவுடன் பகிரவும், தமிழ் இலக்கியத்தை நேசிக்கவும் களம் அமைக்கிறோம்.",
    en: "Iyal is the Tamil of words and thought. Through Karuththadal and the Faculty Debate, we give students a stage to share their ideas with confidence and to love Tamil literature.",
  },
  {
    ta: "இசை என்பது உணர்வின் மொழி. மலைத்தென்றல் போன்ற கலை நிகழ்வுகள் வழியாக மாணவர்களின் குரலுக்கும் இசைத் திறமைக்கும் மேடை அமைக்கிறோம்.",
    en: "Isai is the language of feeling. Through Malai Thendral and our other arts events, we give student voices and musical talent a stage.",
  },
  {
    ta: "நாடகம் என்பது நடனமும் அரங்கும் ஒன்றிணையும் கலை. தைப்பொங்கல், தீபாவளி போன்ற விழாக்களில் பாரம்பரிய நடனங்கள் வழியாக நம் மரபை மேடையேற்றுகிறோம்.",
    en: "Naadagam is where dance and stage come together. At Thai Pongal, Diwali and other festivals, traditional dance brings our heritage to life.",
  },
];

export const t = {
  readMore: { ta: "மேலும் அறிய", en: "Read more" },
  viewAll: { ta: "அனைத்தையும் காண்க", en: "View all" },
  back: { ta: "← நிகழ்வுகளுக்குத் திரும்ப", en: "← Back to events" },
  related: { ta: "மேலும் நிகழ்வுகள்", en: "More events" },
  all: { ta: "அனைத்தும்", en: "All" },
  allEvents: { ta: "அனைத்து நிகழ்வுகள்", en: "All events" },
  tagLabels: {
    Festival: { ta: "பண்டிகை", en: "Festival" },
  } as Record<string, T>,
  home: {
    introTitle: { ta: "முத்தமிழின் வழி ஒன்றிணைவோம்", en: "United through Muthamil" },
    eventsTitle: { ta: "சிறப்பு நிகழ்வுகள்", en: "Featured Events" },
    galleryTitle: { ta: "நினைவுகளின் தொகுப்பு", en: "Moments & Memories" },
    ctaTitle: { ta: "தமிழ் பண்பாட்டில் இணைய வாருங்கள்", en: "Come, be part of Tamil culture" },
    ctaBody: { ta: "எங்கள் நிகழ்வுகளிலும் பொதுக்கூட்டத்திலும் பங்கேற்று, நம் மரபை அடுத்த தலைமுறைக்குக் கொண்டு செல்வோம்.", en: "Take part in our events and meetings, and carry our heritage to the next generation." },
  },
  about: {
    sub: { ta: "நம் பாரம்பரியம், நம் பெருமை", en: "Our heritage, our pride" },
    storyTitle: { ta: "எங்கள் கதை", en: "Our Story" },
    story: {
      ta: "ஊவா வெல்லஸ்ஸ பல்கலைக்கழகத்தில் கல்வி கற்கும் தமிழ் மாணவர்கள் தம் மொழி, கலை, பண்பாட்டை ஒன்றாகக் கொண்டாடவும் பேணவும் உருவானதே முத்தமிழ் பண்பாட்டுக் கழகம். தைப்பொங்கல், தீபாவளி முதல் கருத்தாடல், மலைத்தென்றல் வரை ஆண்டு முழுவதும் பல நிகழ்வுகளை நடத்துகிறோம்.",
      en: "Muthamil Panpaattuk Kazhagam was formed so that Tamil students at Uva Wellassa University could celebrate and preserve their language, arts and culture together. From Thai Pongal and Diwali to Karuththadal and Malai Thendral, we hold events throughout the year.",
    },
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
    sub: { ta: "முடிவுகளும் புதிய தொடக்கங்களும்", en: "Decisions and new beginnings" },
    stepsTitle: { ta: "பொதுக்கூட்டத்தில் என்ன நடக்கும்?", en: "What happens at the meeting?" },
    who: { ta: "யார் கலந்துகொள்ளலாம்?", en: "Who attends?" },
    whoBody: { ta: "முதலாம் ஆண்டு முதல் நான்காம் ஆண்டு வரையுள்ள அனைத்து உறுப்பினர்களும்.", en: "All members from first year to fourth year." },
    when: { ta: "எப்போது?", en: "When?" },
    whenBody: { ta: "ஒவ்வோர் ஆண்டின் தொடக்கத்திலும் கூட்டம் நடைபெறும்.", en: "At the beginning of every year." },
  },
  gallery: { sub: { ta: "எங்கள் நிகழ்வுகளின் நினைவுகள்", en: "Memories from our events" } },
  contact: {
    sub: { ta: "எங்களுடன் தொடர்பில் இருங்கள்", en: "Stay in touch with us" },
    body: { ta: "புதிய அறிவிப்புகளையும் நிகழ்வுகளையும் எங்கள் சமூக ஊடகங்களில் பாருங்கள்.", en: "Find announcements and event highlights on our social channels." },
    fbMPK: { ta: "முகநூல் பக்கம்", en: "Facebook Page" },
    fbMT: { ta: "மலைத்தென்றல் முகநூல்", en: "Malai Thendral Facebook" },
    yt: { ta: "யூடியூப் அலைவரிசை", en: "YouTube Channel" },
    mail: { ta: "மின்னஞ்சல்", en: "Email" },
    follow: { ta: "பின்தொடர்க", en: "Follow" },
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
  hero: {
    tag: { ta: "இயல் • இசை • நாடகம்", en: "Iyal • Isai • Naadagam" },
    cta1: { ta: "நிகழ்வுகள்", en: "Our Events" }, cta2: { ta: "எங்களைப் பற்றி", en: "About Us" },
  },
};
