export type Lang = "ta" | "en";
type T = { ta: string; en: string };

export const links = {
  facebookMPK: "https://www.facebook.com/UWUMPK/",
  youtube: "https://www.youtube.com/@MPKUWU",
};

export const ui = {
  nav: {
    home: { ta: "முகப்பு", en: "Home" },
    about: { ta: "எங்களைப் பற்றி", en: "About" },
    events: { ta: "நிகழ்வுகள்", en: "Events" },
    meetings: { ta: "பொதுக்கூட்டம்", en: "Meetings" },
    connect: { ta: "தொடர்புக்கு", en: "Connect" },
  } as Record<string, T>,
  hero: {
    org: { ta: "முத்தமிழ் பண்பாட்டுக் கழகம்", en: "Muthamil Panpaattuk Kazhagam" },
    uni: { ta: "இலங்கை ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்", en: "Uva Wellassa University of Sri Lanka" },
    tag: { ta: "இயல் • இசை • நாடகம்", en: "Iyal • Isai • Naadagam - Literature, Music & Dance" },
    cta1: { ta: "நிகழ்வுகளைப் பார்க்க", en: "Explore Events" },
    cta2: { ta: "எங்களுடன் இணைய", en: "Join Us" },
  },
  about: {
    title: { ta: "எங்களைப் பற்றி", en: "About Us" },
    body: {
      ta: "முத்தமிழ் பண்பாட்டுக் கழகம் ஊவா வெல்லஸ்ஸ பல்கலைக்கழகத் தமிழ் மாணவர்களின் பண்பாட்டு அமைப்பாகும். இயல், இசை, நாடகம் என்னும் முத்தமிழின் வழி நம் பாரம்பரியத்தையும் பண்பாட்டையும் பேணி, முதலாம் ஆண்டு முதல் நான்காம் ஆண்டு வரையிலான மாணவர்களை ஒன்றிணைக்கிறோம்.",
      en: "Muthamil Panpaattuk Kazhagam is the Tamil cultural society of Uva Wellassa University. Through the three branches of Tamil - literature, music and drama - we preserve our heritage and bring together students from first to fourth year.",
    },
    pillars: [
      { ta: "இயல்", en: "Iyal · Literature", d: { ta: "கருத்தாடல், வாதசமர், எழுத்து", en: "Discussions, debates and writing" } },
      { ta: "இசை", en: "Isai · Music", d: { ta: "மலைத்தென்றல் மற்றும் கலை நிகழ்வுகள்", en: "Malai Thendral and musical showcases" } },
      { ta: "நாடகம்", en: "Naadagam · Dance & Drama", d: { ta: "பாரம்பரிய நடனம், அரங்கு", en: "Traditional dance and stage arts" } },
    ] as { ta: string; en: string; d: T }[],
  },
  events: { title: { ta: "எங்கள் நிகழ்வுகள்", en: "Our Events" }, sub: { ta: "ஆண்டு முழுவதும் நடைபெறும் நிகழ்வுகள்", en: "What we do through the year" } },
  meetings: {
    title: { ta: "பொதுக்கூட்டம்", en: "Common Meeting" },
    body: {
      ta: "ஒவ்வோர் ஆண்டின் தொடக்கத்திலும் முதலாம் ஆண்டு முதல் நான்காம் ஆண்டு வரையுள்ள அனைத்து உறுப்பினர்களும் கூடும் பொதுக்கூட்டம் நடைபெறும்.",
      en: "At the start of each year, members from first to fourth year gather for the Common Meeting.",
    },
    points: [
      { ta: "முக்கிய முடிவுகளை எடுத்தல்", en: "Making decisions" },
      { ta: "புதிய முயற்சிகளைத் தொடங்குதல்", en: "Launching new things" },
      { ta: "ஆண்டுக்கான நிகழ்வுகளைத் திட்டமிடுதல்", en: "Scheduling the year's events" },
    ] as T[],
  },
  connect: {
    title: { ta: "எங்களுடன் இணையுங்கள்", en: "Stay Connected" },
    body: { ta: "எங்கள் சமூக ஊடகங்களில் புதிய அறிவிப்புகளைப் பெறுங்கள்.", en: "Follow us for the latest announcements and highlights." },
    fbMT: { ta: "மலைத்தென்றல் முகநூல்", en: "Malai Thendral Facebook" },
    yt: { ta: "யூடியூப் அலைவரிசை", en: "YouTube Channel" },
  },
  footer: { ta: "© முத்தமிழ் பண்பாட்டுக் கழகம் - ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்", en: "© Muthamil Panpaattuk Kazhagam - Uva Wellassa University" },
};

export const stats: { n: number; label: T }[] = [
  { n: 4, label: { ta: "முத்தமிழ் தூண்கள்", en: "Pillars of Muthamil" } },
  { n: 4, label: { ta: "ஆண்டு மாணவர் குழுக்கள்", en: "Student year groups" } },
  { n: 12, label: { ta: "ஆண்டு நிகழ்வுகள்", en: "Events & activities" } },
];

export const slides: { word: T; line: T; bg: string }[] = [
  { word: { ta: "இயல்", en: "Iyal" }, line: { ta: "சொல்லும் சிந்தனையும் வளரட்டும்", en: "Where words and thought grow" }, bg: "linear-gradient(160deg,#f4b41a 0%,#b3121a 45%,#4a0610 100%)" },
  { word: { ta: "இசை", en: "Isai" }, line: { ta: "மலையில் தவழும் தென்றலாய்", en: "Music like a breeze over the hills" }, bg: "linear-gradient(160deg,#e8891a 0%,#9b1020 45%,#3a0510 100%)" },
  { word: { ta: "நாடகம்", en: "Naadagam" }, line: { ta: "நடனமும் அரங்கும் ஒன்றாய்", en: "Dance and stage as one" }, bg: "linear-gradient(160deg,#ffd45a 0%,#a31621 45%,#2e0509 100%)" },
];

export const events: { icon: string; title: T; desc: T; tag: T }[] = [
  { icon: "🌾", title: { ta: "தைப்பொங்கல்", en: "Thai Pongal" }, tag: { ta: "பண்டிகை", en: "Festival" },
    desc: { ta: "ஜனவரியில் நடைபெறும் ஆண்டின் முதல் நிகழ்வு; தமிழர் அறுவடைத் திருநாள் கொண்டாட்டம்.", en: "The first event of the year, held in January, celebrating the Tamil harvest festival." } },
  { icon: "🪔", title: { ta: "தீபாவளி", en: "Diwali" }, tag: { ta: "பண்டிகை", en: "Festival" },
    desc: { ta: "ஒளித் திருநாளை மாணவர்களுடன் இணைந்து கொண்டாடுகிறோம்.", en: "The festival of lights, celebrated together with our students." } },
  { icon: "💬", title: { ta: "கருத்தாடல்", en: "Karuththadal" }, tag: { ta: "இயல்", en: "Literature" },
    desc: { ta: "கருத்துப் பரிமாற்றத்திற்கும் சிந்தனை வளர்ச்சிக்குமான அரங்கு.", en: "A forum for exchanging ideas and nurturing thought." } },
  { icon: "🎶", title: { ta: "மலைத்தென்றல்", en: "Malai Thendral" }, tag: { ta: "இசை", en: "Music" },
    desc: { ta: "எங்கள் கலை, இசை நிகழ்வு - மாணவர் திறமைகளின் மேடை.", en: "Our flagship arts and music event - a stage for student talent." } },
  { icon: "🎤", title: { ta: "ஆசிரியர் வாதசமர்", en: "Faculty Debate (Vaatha Samar)" }, tag: { ta: "இயல்", en: "Literature" },
    desc: { ta: "பீட மாணவர்களுக்கிடையிலான விவாதப் போட்டி.", en: "A lively debate contest between faculties." } },
  { icon: "🤝", title: { ta: "பொதுக்கூட்டம்", en: "Common Meeting" }, tag: { ta: "நிர்வாகம்", en: "Governance" },
    desc: { ta: "முடிவெடுத்தல், புதிய முயற்சிகளை அறிமுகப்படுத்துதல்.", en: "Decision-making and launching new initiatives." } },
  { icon: "🛕", title: { ta: "முருகன் கோவில் பூசை", en: "Murugan Kovil Poojai" }, tag: { ta: "சமயம்", en: "Religious" },
    desc: { ta: "கோவில் திருவிழாவில் கழகம் சார்பில் நடத்தப்படும் பூசை.", en: "A pooja offered by the society during the temple festival." } },
  { icon: "🏡", title: { ta: "சித்திரை புத்தாண்டு - தமிழ் பாரம்பரிய இல்லம்", en: "New Year (Sinhala & Tamil) - Traditional Tamil Home Stall" }, tag: { ta: "பண்பாடு", en: "Culture" },
    desc: { ta: "புத்தாண்டு விழாவை கழகம் ஏற்பாடு செய்வதில்லை; ஆனால் தமிழர் பாரம்பரிய இல்லத்தை அமைத்து பலகாரங்களுடன் விருந்தினரை வரவேற்கிறோம்.", en: "The society does not organise the New Year event, but prepares a traditional Tamil home stall and welcomes guests with sweets and snacks." } },
  { icon: "🏫", title: { ta: "பதுளைப் பாடசாலைக் கருத்தரங்குகள்", en: "Seminars - Badulla Schools" }, tag: { ta: "சமூகப் பணி", en: "Outreach" },
    desc: { ta: "பதுளை பாடசாலை மாணவர்களுக்கான கல்விக் கருத்தரங்குகள்.", en: "Educational seminars for school students in Badulla." } },
  { icon: "🎓", title: { ta: "தொழில் வழிகாட்டல் கருத்தரங்கு (இணையவழி)", en: "Career Guidance Seminar (Online)" }, tag: { ta: "சமூகப் பணி", en: "Outreach" },
    desc: { ta: "பல்கலைக்கழகத்திற்குப் புதிதாக நுழையும் மாணவர்களுக்கான இணையவழி வழிகாட்டல்.", en: "Online guidance for students entering university." } },
  { icon: "🍲", title: { ta: "ENM கிண்ணம் - உணவு அரங்கு", en: "ENM Trophy - Food Stall" }, tag: { ta: "பண்பாடு", en: "Culture" },
    desc: { ta: "ENM கிண்ண நிகழ்வில் பாரம்பரிய உணவு அரங்கு.", en: "A traditional food stall at the ENM Trophy event." } },
  { icon: "⛪", title: { ta: "திருப்பள்ளி - தேவாலயப் பூசை", en: "Thiruppalli - Church Poojai" }, tag: { ta: "திட்டமிடல்", en: "Planned" },
    desc: { ta: "கோவில் பூசையுடன் தேவாலயப் பூசையையும் சேர்த்து அனைத்து மதத்தினரையும் அரவணைக்கும் முயற்சி.", en: "A planned addition alongside the temple pooja, so every faith community among our members is included." } },
];
