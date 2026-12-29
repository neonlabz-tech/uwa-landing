export type Lang = "ta" | "en";
type T = { ta: string; en: string };

export const links = {
  facebookMPK: "https://www.facebook.com/UWUMPK/",
  youtube: "https://www.youtube.com/@MPKUWU",
};

export const ui = {
  about: {
    pillars: [
      { ta: "இயல்", en: "Iyal · Literature", d: { ta: "கருத்தாடல், விவாதசமர், எழுத்து", en: "Discussions, debates and writing" } },
      { ta: "இசை", en: "Isai · Music", d: { ta: "மலைத்தென்றல் மற்றும் கலை நிகழ்வுகள்", en: "Malai Thendral and musical showcases" } },
      { ta: "நாடகம்", en: "Naadagam · Dance & Drama", d: { ta: "பாரம்பரிய நடனம், அரங்கு", en: "Traditional dance and stage arts" } },
    ] as { ta: string; en: string; d: T }[],
  },
  meetings: {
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
};

export const stats: { n: number; label: T }[] = [
  { n: 3, label: { ta: "முத்தமிழ் தூண்கள்", en: "Pillars of Muthamil" } },
  { n: 4, label: { ta: "ஆண்டு மாணவர் குழுக்கள்", en: "Student year groups" } },
  { n: 12, label: { ta: "ஆண்டு நிகழ்வுகள்", en: "Events & activities" } },
];

// desc = short text (cards + intro); long = optional full text on the event page (each new line starts a new line on the page)
export const events: { title: T; desc: T; long?: T }[] = [
  { title: { ta: "தைப்பொங்கல்", en: "Thai Pongal" },
    desc: { ta: "ஜனவரியில் நடைபெறும் ஆண்டின் முதல் நிகழ்வு; தமிழர் அறுவடைத் திருநாள் கொண்டாட்டம்.", en: "The first event of the year, held in January, celebrating the Tamil harvest festival." },
    long: { ta: `உழவர்களின் உழைப்புக்கு நன்றி சொல்லும் திருநாள்,
புதுப்பானை பொங்கலிட்டுக் கதிரவனை வணங்கும் நன்னாள்.
பல்கலைக்கழக வளாகத்தில் பாரம்பரிய முறைப்படி பொங்கலிட்டு, கலாச்சார விளையாட்டுகள் மற்றும் கலை நிகழ்வுகளுடன் மாணவர்கள் ஒன்றிணைந்து கொண்டாடும் தமிழர் திருநாள் இது.`,
      en: `A day to thank farmers for their labour,
a day to cook pongal in a new pot and honour the sun.
Students come together on campus to cook pongal the traditional way and celebrate this Tamil festival with cultural games and arts performances.` } },
  { title: { ta: "தீபாவளி", en: "Diwali" },
    desc: { ta: "ஒளித் திருநாளை மாணவர்களுடன் இணைந்து கொண்டாடுகிறோம்.", en: "The festival of lights, celebrated together with our students." },
    long: { ta: `அகந்தை இருள் அகற்றி அறத்தின் ஒளியேற்றும் திருவிழா,
சுடர்விடும் அகல் விளக்குகளால் வளாகம் மிளிரும் ஒளிவிழா.
பல்கலைக்கழக நண்பர்களுடன் புத்தாடை புனைந்து, அறுசுவை இனிப்புகளைப் பரிமாறி, கல்விச் சூழலுக்கு அப்பால் அன்பையும் களிப்பையும் பகிர்ந்துகொள்ளும் தீபத் திருநாள்.`,
      en: `A festival that clears the darkness of pride and lights the lamp of virtue,
when the campus glows with clay lamps.
Dressed in new clothes, university friends exchange sweets and share affection and joy beyond their studies.` } },
  { title: { ta: "கருத்தாடல்", en: "Karuththadal" },
    desc: { ta: "பல்கலைக்கழக அணிகள் மோதும் மாபெரும் விவாதச்சமர்.", en: "A grand debate contest between university teams." },
    long: { ta: `கருத்துக்களால் கணை தொடுத்து கருத்தாடல் எனும் மேடையில் பல்கலைக்கழக அணிகள் வாதங்களால் மோதி இறுதிச்சுற்றை எதிர்கொண்டு சொல்லாட்சியில் வல்லமை காட்டும் மாபெரும் விவாதச்சமர்`,
      en: `Firing ideas like arrows, university teams clash with their arguments on the Karuththadal stage, face the final round and show their mastery of words in this grand debate.` } },
  { title: { ta: "மலைத்தென்றல்", en: "Malai Thendral" },
    desc: { ta: "கார்த்திகை மாதத்தில் நடைபெறும் எங்கள் மாபெரும் கலை விழா.", en: "Our grand arts festival, held in the Tamil month of Karthigai." },
    long: { ta: `ஊவா மாகாணத்தின் உயர மலையிலே மோதிய குளிர் காற்றினதும் ஊவா வெல்லஸ்ஸ பல்கலைக்கழகத்தின் தமிழ் மாணவர்களின் சிந்தனையில் உதித்த கலை விருந்துகளினதும் பிரதிபலிப்பாக வருடம் தோறும் கார்த்திகை மாதம் கலைகட்டும் மாபெரும் கலை திருவிழா மலைத்தென்றல்`,
      en: `Malai Thendral is the grand arts festival that comes alive every year in the month of Karthigai. It reflects the cool breeze that meets the high hills of Uva Province, and the feast of arts born in the minds of the Tamil students of Uva Wellassa University.` } },
  { title: { ta: "அரங்க ஆற்றுகை", en: "Theatre Performance" },
    desc: { ta: "கலை, உணர்வு, சிந்தனை மூன்றும் ஒரே மேடையில் சங்கமிக்கும் நாடகக் கலை.", en: "Drama that brings art, emotion and thought together on one stage." },
    long: { ta: `கலை, உணர்வு, சிந்தனை ஆகிய மூன்றையும் ஒரே மேடையில் சங்கமிக்கச் செய்யும் உயிரோட்டமிக்க கலைவடிவமே நாடகம். கதாபாத்திரங்களின் வழியே வாழ்வின் பல்வேறு பரிமாணங்களையும் சமூகச் சிந்தனைகளையும் வெளிப்படுத்தி, பார்வையாளர்களின் மனங்களில் புதிய அனுபவங்களையும் எண்ணங்களையும் விதைக்கும் சிறப்புமிக்க நிகழ்த்துக்கலையே அரங்க ஆற்றுகை...`,
      en: `Drama is the living art form that brings art, emotion and thought together on one stage. Through its characters it reveals the many dimensions of life and the concerns of society. Theatre is the special performing art that plants new experiences and ideas in the minds of its audience.` } },
  { title: { ta: "விவாதசமர்", en: "Faculty Debate (Vivaatha Samar)" },
    desc: { ta: "பீடங்களுக்கிடையிலான விவாதப் போட்டி.", en: "A lively debate contest between faculties." },
    long: { ta: `பல்கலைக்கழகப் பீடங்களுக்கு இடையே நிகழும் அறிவுசார் சொற்போர்,
மாணவர்களின் நாவன்மையையும் தர்க்கக் கூர்மையையும் பறைசாற்றும் களம்.
விரிவுரை மண்டபங்களில் பல்வேறு பீடங்களைச் சேர்ந்த மாணவர்கள் சமகாலச் சிந்தனைகளை அனல் பறக்க முன்வைத்து, சிறந்த பேச்சாளர்களை அடையாளம் காணும் மாபெரும் மேடை.`,
      en: `A battle of words and ideas between the university's faculties,
an arena for students' eloquence and sharp reasoning.
In the lecture halls, students from different faculties argue contemporary ideas with fire, on a grand stage that reveals the best speakers.` } },
  { title: { ta: "பொதுக்கூட்டம்", en: "Common Meeting" },
    desc: { ta: "முடிவெடுத்தல், புதிய முயற்சிகளை அறிமுகப்படுத்துதல்.", en: "Decision-making and launching new initiatives." } },
  { title: { ta: "முருகன் கோவில் பூசை", en: "Murugan Kovil Poojai" },
    desc: { ta: "கோவில் திருவிழாவில் கழகம் சார்பில் நடத்தப்படும் பூசை.", en: "A pooja offered by the society during the temple festival." } },
  { title: { ta: "சித்திரை புத்தாண்டு - தமிழ் பாரம்பரிய இல்லம்", en: "New Year (Sinhala & Tamil) - Traditional Tamil Home Stall" },
    desc: { ta: "தமிழர் பாரம்பரிய இல்லத்தை அமைத்து பலகாரங்களுடன் விருந்தினரை வரவேற்கிறோம்.", en: "We set up a traditional Tamil home and welcome guests with sweets and snacks." },
    long: { ta: `பசுமை போர்த்திய பதுளை மண்ணில், மரபும் சகோதரத்துவமும் ஒருங்கே இணைய, புத்தொளி பரப்பிப் பிறந்த சித்திரைப் புத்தாண்டை ஊவா வெல்லஸ்ஸ பல்கலைக்கழக முத்தமிழ் பண்பாட்டுக் கழகத்தின் ஏற்பாட்டில் அனைவரும் பேதமின்றி இணைந்து மகிழ்ச்சியுடன் கொண்டாடினர். மண்மணம் மாறா பாரம்பரிய விளையாட்டுகள், கலைநயமிக்க நிகழ்வுகள் மற்றும் அறுசுவை விருந்துடன் உள்ளங்களின் ஒருமைப்பாட்டையும் நல்லிணக்கத்தையும் பறைசாற்றும் இனிய சங்கமமாக இந்நிகழ்வு மலர்ந்தது.`,
      en: `In the green hills of Badulla, where tradition and fellowship meet, everyone joined without distinction to celebrate the Sinhala and Tamil New Year, organised by Muthamil Panpaattuk Kazhagam of Uva Wellassa University. With traditional games, artistic performances and a festive meal, the event became a warm gathering of unity and harmony.` } },
  { title: { ta: "பதுளைப் பாடசாலைக் கருத்தரங்குகள்", en: "Seminars - Badulla Schools" },
    desc: { ta: "பதுளை பாடசாலை மாணவர்களுக்கான கல்விக் கருத்தரங்குகள்.", en: "Educational seminars for school students in Badulla." } },
  { title: { ta: "தொழில் வழிகாட்டல் கருத்தரங்கு (இணையவழி)", en: "Career Guidance Seminar (Online)" },
    desc: { ta: "பல்கலைக்கழகத்திற்குப் புதிதாக நுழையும் மாணவர்களுக்கான இணையவழி வழிகாட்டல்.", en: "Online guidance for students entering university." } },
  { title: { ta: "ஆலயத் திருவிழா", en: "Church Feast" },
    desc: { ta: "அனைத்து மதத்தினரையும் அரவணைக்கும் வகையில் நடைபெறும் தேவாலய வழிபாடு.", en: "A church service that helps include every faith community among our members." },
    long: { ta: `இறைவனின் ஆசியோடு மாணவர்கள் இணைந்து கொண்டாடும் புனிதத் திருநாள்,
உள்ளங்களில் தெய்வீக நம்பிக்கையையும் பக்தியையும் விதைக்கும் நன்னாள்.
பக்தி பூர்வமான சிறப்பு வழிபாடுகள் மற்றும் நற்கருணை ஆராதனைகளோடு இறைவனைப் போற்றி, சக மாணவர்களிடையே அன்பையும் ஒற்றுமையையும் பெருக்கும் அருள் விழா.`,
      en: `A holy day that students celebrate together with God's blessing,
a day that plants faith and devotion in every heart.
With special prayers and Eucharistic adoration, students praise God and grow in love and unity with one another.` } },
];
