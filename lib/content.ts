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
      { ta: "இயல்", en: "Iyal · Literature", d: { ta: "கருத்தாடல், விவாதசமர், எழுத்து", en: "Discussions, debates and writing" } },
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
  { n: 3, label: { ta: "முத்தமிழ் தூண்கள்", en: "Pillars of Muthamil" } },
  { n: 4, label: { ta: "ஆண்டு மாணவர் குழுக்கள்", en: "Student year groups" } },
  { n: 12, label: { ta: "ஆண்டு நிகழ்வுகள்", en: "Events & activities" } },
];

export const slides: { word: T; line: T; bg: string }[] = [
  { word: { ta: "இயல்", en: "Iyal" }, line: { ta: "சொல்லும் சிந்தனையும் வளரட்டும்", en: "Where words and thought grow" }, bg: "linear-gradient(160deg,#f4b41a 0%,#b3121a 45%,#4a0610 100%)" },
  { word: { ta: "இசை", en: "Isai" }, line: { ta: "மலையில் தவழும் தென்றலாய்", en: "Music like a breeze over the hills" }, bg: "linear-gradient(160deg,#e8891a 0%,#9b1020 45%,#3a0510 100%)" },
  { word: { ta: "நாடகம்", en: "Naadagam" }, line: { ta: "நடனமும் அரங்கும் ஒன்றாய்", en: "Dance and stage as one" }, bg: "linear-gradient(160deg,#ffd45a 0%,#a31621 45%,#2e0509 100%)" },
];

// desc = short text (cards + intro); long = optional full text on the event page (each new line starts a new line on the page)
export const events: { icon: string; title: T; desc: T; tag: T; long?: T }[] = [
  { icon: "🌾", title: { ta: "தைப்பொங்கல்", en: "Thai Pongal" }, tag: { ta: "பண்டிகை", en: "Festival" },
    desc: { ta: "ஜனவரியில் நடைபெறும் ஆண்டின் முதல் நிகழ்வு; தமிழர் அறுவடைத் திருநாள் கொண்டாட்டம்.", en: "The first event of the year, held in January, celebrating the Tamil harvest festival." },
    long: { ta: `உழவர்களின் உழைப்புக்கு நன்றி சொல்லும் திருநாள்,
புதுப்பானை பொங்கலிட்டுக் கதிரவனை வணங்கும் நன்னாள்.
பல்கலைக்கழக வளாகத்தில் பாரம்பரிய முறைப்படி பொங்கலிட்டு, கலாச்சார விளையாட்டுகள் மற்றும் கலை நிகழ்வுகளுடன் மாணவர்கள் ஒன்றிணைந்து கொண்டாடும் தமிழர் திருநாள் இது.`,
      en: `A day to thank farmers for their labour,
a day to cook pongal in a new pot and honour the sun.
Students come together on campus to cook pongal the traditional way and celebrate this Tamil festival with cultural games and arts performances.` } },
  { icon: "🪔", title: { ta: "தீபாவளி", en: "Diwali" }, tag: { ta: "பண்டிகை", en: "Festival" },
    desc: { ta: "ஒளித் திருநாளை மாணவர்களுடன் இணைந்து கொண்டாடுகிறோம்.", en: "The festival of lights, celebrated together with our students." },
    long: { ta: `அகந்தை இருள் அகற்றி அறத்தின் ஒளியேற்றும் திருவிழா,
சுடர்விடும் அகல் விளக்குகளால் வளாகம் மிளிரும் ஒளிவிழா.
பல்கலைக்கழக நண்பர்களுடன் புத்தாடை புனைந்து, அறுசுவை இனிப்புகளைப் பரிமாறி, கல்விச் சூழலுக்கு அப்பால் அன்பையும் களிப்பையும் பகிர்ந்துகொள்ளும் தீபத் திருநாள்.`,
      en: `A festival that clears the darkness of pride and lights the lamp of virtue,
when the campus glows with clay lamps.
Dressed in new clothes, university friends exchange sweets and share affection and joy beyond their studies.` } },
  { icon: "💬", title: { ta: "கருத்தாடல்", en: "Karuththadal" }, tag: { ta: "இயல்", en: "Literature" },
    desc: { ta: "கருத்துப் பரிமாற்றத்திற்கும் சிந்தனை வளர்ச்சிக்குமான அரங்கு.", en: "A forum for exchanging ideas and nurturing thought." } },
  { icon: "🎶", title: { ta: "மலைத்தென்றல்", en: "Malai Thendral" }, tag: { ta: "இசை", en: "Music" },
    desc: { ta: "எங்கள் கலை, இசை நிகழ்வு - மாணவர் திறமைகளின் மேடை.", en: "Our flagship arts and music event - a stage for student talent." } },
  { icon: "🎤", title: { ta: "விவாதசமர்", en: "Faculty Debate (Vivaatha Samar)" }, tag: { ta: "இயல்", en: "Literature" },
    desc: { ta: "பீடங்களுக்கிடையிலான விவாதப் போட்டி.", en: "A lively debate contest between faculties." },
    long: { ta: `பல்கலைக்கழகப் பீடங்களுக்கு இடையே நிகழும் அறிவுசார் சொற்போர்,
மாணவர்களின் நாவன்மையையும் தர்க்கக் கூர்மையையும் பறைசாற்றும் களம்.
விரிவுரை மண்டபங்களில் பல்வேறு பீடங்களைச் சேர்ந்த மாணவர்கள் சமகாலச் சிந்தனைகளை அனல் பறக்க முன்வைத்து, சிறந்த பேச்சாளர்களை அடையாளம் காணும் மாபெரும் மேடை.`,
      en: `A battle of words and ideas between the university's faculties,
an arena for students' eloquence and sharp reasoning.
In the lecture halls, students from different faculties argue contemporary ideas with fire, on a grand stage that reveals the best speakers.` } },
  { icon: "🤝", title: { ta: "பொதுக்கூட்டம்", en: "Common Meeting" }, tag: { ta: "நிர்வாகம்", en: "Governance" },
    desc: { ta: "முடிவெடுத்தல், புதிய முயற்சிகளை அறிமுகப்படுத்துதல்.", en: "Decision-making and launching new initiatives." } },
  { icon: "🛕", title: { ta: "முருகன் கோவில் பூசை", en: "Murugan Kovil Poojai" }, tag: { ta: "சமயம்", en: "Religious" },
    desc: { ta: "கோவில் திருவிழாவில் கழகம் சார்பில் நடத்தப்படும் பூசை.", en: "A pooja offered by the society during the temple festival." } },
  { icon: "🏡", title: { ta: "சித்திரை புத்தாண்டு - தமிழ் பாரம்பரிய இல்லம்", en: "New Year (Sinhala & Tamil) - Traditional Tamil Home Stall" }, tag: { ta: "பண்பாடு", en: "Culture" },
    desc: { ta: "புத்தாண்டு விழாவை கழகம் ஏற்பாடு செய்வதில்லை; ஆனால் தமிழர் பாரம்பரிய இல்லத்தை அமைத்து பலகாரங்களுடன் விருந்தினரை வரவேற்கிறோம்.", en: "The society does not organise the New Year event, but prepares a traditional Tamil home stall and welcomes guests with sweets and snacks." },
    long: { ta: `பசுமை போர்த்திய பதுளை மண்ணில், மரபும் சகோதரத்துவமும் ஒருங்கே இணைய, புத்தொளி பரப்பிப் பிறந்த சித்திரைப் புத்தாண்டை ஊவா வெல்லஸ்ஸ பல்கலைக்கழக முத்தமிழ் பண்பாட்டுக் கழகத்தின் பங்களிப்புடன் அனைவரும் பேதமின்றி இணைந்து மகிழ்ச்சியுடன் கொண்டாடினர். மண்மணம் மாறா பாரம்பரிய விளையாட்டுகள், கலைநயமிக்க நிகழ்வுகள் மற்றும் அறுசுவை விருந்துடன் உள்ளங்களின் ஒருமைப்பாட்டையும் நல்லிணக்கத்தையும் பறைசாற்றும் இனிய சங்கமமாக இந்நிகழ்வு மலர்ந்தது.`,
      en: `In the green hills of Badulla, where tradition and fellowship meet, everyone joined without distinction to celebrate the Sinhala and Tamil New Year, with the contribution of Muthamil Panpaattuk Kazhagam of Uva Wellassa University. With traditional games, artistic performances and a festive meal, the event became a warm gathering of unity and harmony.` } },
  { icon: "🏫", title: { ta: "பதுளைப் பாடசாலைக் கருத்தரங்குகள்", en: "Seminars - Badulla Schools" }, tag: { ta: "சமூகப் பணி", en: "Outreach" },
    desc: { ta: "பதுளை பாடசாலை மாணவர்களுக்கான கல்விக் கருத்தரங்குகள்.", en: "Educational seminars for school students in Badulla." } },
  { icon: "🎓", title: { ta: "தொழில் வழிகாட்டல் கருத்தரங்கு (இணையவழி)", en: "Career Guidance Seminar (Online)" }, tag: { ta: "சமூகப் பணி", en: "Outreach" },
    desc: { ta: "பல்கலைக்கழகத்திற்குப் புதிதாக நுழையும் மாணவர்களுக்கான இணையவழி வழிகாட்டல்.", en: "Online guidance for students entering university." } },
  { icon: "🍲", title: { ta: "ENM கிண்ணம் - உணவு அரங்கு", en: "ENM Trophy - Food Stall" }, tag: { ta: "பண்பாடு", en: "Culture" },
    desc: { ta: "ENM கிண்ண நிகழ்வில் பாரம்பரிய உணவு அரங்கு.", en: "A traditional food stall at the ENM Trophy event." } },
  { icon: "⛪", title: { ta: "ஆலயத் திருவிழா", en: "Church Feast" }, tag: { ta: "சமயம்", en: "Religious" },
    desc: { ta: "அனைத்து மதத்தினரையும் அரவணைக்கும் வகையில் நடைபெறும் தேவாலய வழிபாடு.", en: "A church service that helps include every faith community among our members." },
    long: { ta: `இறைவனின் ஆசியோடு மாணவர்கள் இணைந்து கொண்டாடும் புனிதத் திருநாள்,
உள்ளங்களில் தெய்வீக நம்பிக்கையையும் பக்தியையும் விதைக்கும் நன்னாள்.
பக்தி பூர்வமான சிறப்பு வழிபாடுகள் மற்றும் நற்கருணை ஆராதனைகளோடு இறைவனைப் போற்றி, சக மாணவர்களிடையே அன்பையும் ஒற்றுமையையும் பெருக்கும் அருள் விழா.`,
      en: `A holy day that students celebrate together with God's blessing,
a day that plants faith and devotion in every heart.
With special prayers and Eucharistic adoration, students praise God and grow in love and unity with one another.` } },
];
