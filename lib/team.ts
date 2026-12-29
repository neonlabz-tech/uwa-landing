import type { T } from "./site";

/** Executive committee shown on the home page. For a new year: change `year`, the names, and the photos in /public/images/team
 *  (l1.webp ... = office bearers, cut out without background; m1.webp ... = committee members). */
export const team = {
  year: "2025/2026",
  title: { ta: "செயற்குழு", en: "Executive Committee" } as T,
  intro: {
    ta: "பார் போற்றும் தமிழை நானிலமும் பரப்பி நம் பல்கலைக்கழகம்தனில் தமிழின் தனித்துவத்தை பேணி முத்தமிழ் வளர்க்க வரும் - எம் கழகத்தின் 2025/2026 ம் ஆண்டிற்கான புதிய செயற்குழு",
    en: "The new executive committee of our society for 2025/2026: here to carry the Tamil the world admires to every land, to protect its uniqueness in our university, and to help the three Tamils grow.",
  } as T,
  membersTitle: { ta: "செயற்குழு உறுப்பினர்கள்", en: "Committee Members" } as T,
};

export const leaders: { role: T; name: T; note?: T }[] = [
  { role: { ta: "பெரும் பொருளாளர்", en: "Senior Treasurer" }, name: { ta: "திரு. மா.ரூபவதனன்", en: "Mr. M. Rubavathanan" }, note: { ta: "சிரேஷ்ட விரிவுரையாளர்", en: "Senior Lecturer" } },
  { role: { ta: "தலைவர்", en: "President" }, name: { ta: "த.திருக்குமரன்", en: "T. Thirukkumaran" } },
  { role: { ta: "செயலாளர்", en: "Secretary" }, name: { ta: "சா.சரவணபிரியன்", en: "S. Saravanapiriyan" } },
  { role: { ta: "துணைத் தலைவர்", en: "Vice President" }, name: { ta: "ப.தர்சிகா", en: "P. Tharsika" } },
  { role: { ta: "இணைச் செயலாளர்", en: "Joint Secretary" }, name: { ta: "லோ.ஜனூஜா", en: "L. Januja" } },
  { role: { ta: "இளம் பொருளாளர்", en: "Junior Treasurer" }, name: { ta: "யூ.துஷான் யூட்ஸ்", en: "U. Thushan Jude" } },
  { role: { ta: "இதழாசிரியர்", en: "Editor" }, name: { ta: "பா.ஸஜிந்தன்", en: "P. Sajinthan" } },
];

export const members: T[] = [
  { ta: "அ.ஜதுஷனா", en: "A. Jathushana" }, { ta: "அ.சிவதீவன்", en: "A. Sivatheevan" }, { ta: "ரா.சர்னிஜா", en: "R. Sarnija" },
  { ta: "ம.யதுசன்", en: "M. Yathusan" }, { ta: "க.வினேஜா", en: "K. Vineja" }, { ta: "தீ.ஜீவதர்சன்", en: "T. Jeevatharsan" },
  { ta: "யோ.விஷ்ணு", en: "Y. Vishnu" }, { ta: "யோ.சங்கீதா", en: "Y. Sangeetha" }, { ta: "வ.ஜீவமுரளி", en: "V. Jeevamurali" },
  { ta: "வே.மித்ரா", en: "V. Mithra" }, { ta: "இ.அன்ரனி லக்ஷன்", en: "I. Antony Lakshan" }, { ta: "கி.பிரணவி", en: "K. Piranavi" },
  { ta: "ச.சஜிந்தன்", en: "S. Sajinthan" }, { ta: "க.டிவன்யா ஹிமாத்ரி", en: "K. Divanya Himathri" }, { ta: "து.தனுஸ்யன்", en: "T. Thanusyan" },
];
