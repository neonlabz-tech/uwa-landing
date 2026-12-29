/** Drawing shown for an event until its real photo is added at /public/images/events/<slug>.jpg. One drawing per kind of event. */
const bg: Record<string, [string, string]> = {
  pongal: ["#f7c65a", "#d9691e"], lamp: ["#f3a63a", "#8c1420"], speech: ["#f6e2b0", "#d8a24a"], music: ["#f2b8a0", "#b3352c"],
  debate: ["#f0d9c0", "#b8683a"], meeting: ["#dfe6c8", "#7c9a5c"], temple: ["#f9d58a", "#c2452a"], home: ["#e4e3b4", "#a98a3c"],
  drama: ["#f3c08a", "#9c1f2c"],
  school: ["#d3e2e6", "#5d8b98"], online: ["#dcd8ec", "#7a6da6"], food: ["#fbd9a0", "#c9772f"], church: ["#e6dcec", "#8a6b9c"],
};
const D = "#5e0b15", G = "#ffe6a3";

function Person({ x, y, s = 1, f = D }: { x: number; y: number; s?: number; f?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill={f}><circle cx="0" cy="-34" r="11" /><path d="M-20 10 C-20 -14 -12 -20 0 -20 C12 -20 20 -14 20 10 Z" /></g>;
}

function Drawing({ kind }: { kind: string }) {
  switch (kind) {
    case "pongal": return (<>
      <circle cx="160" cy="70" r="40" fill={G} /><g stroke={G} strokeWidth="5" strokeLinecap="round">{[...Array(12)].map((_, i) => <path key={i} d="M160 20 V8" transform={`rotate(${i * 30} 160 70)`} />)}</g>
      <path d="M122 100 C90 124 104 172 140 178 H180 C216 172 230 124 198 100 Z" fill={D} /><rect x="116" y="92" width="88" height="13" rx="6" fill={D} />
      <path d="M124 92 C120 74 140 76 144 82 C150 68 172 68 176 82 C182 74 202 76 196 92 Z" fill="#fff" /><path d="M112 134 H208" stroke={G} strokeWidth="4" strokeDasharray="8 6" />
      <g stroke="#3f6b35" strokeWidth="7" strokeLinecap="round" fill="none"><path d="M62 180 V50 M62 60 C48 44 36 48 28 56 M62 60 C74 42 88 44 94 54" /><path d="M258 180 V50 M258 60 C244 44 232 48 226 56 M258 60 C270 42 284 44 292 54" /></g></>);
    case "speech": return (<>
      <path d="M50 40 H190 A14 14 0 0 1 204 54 V104 A14 14 0 0 1 190 118 H104 L76 142 V118 H50 A14 14 0 0 1 36 104 V54 A14 14 0 0 1 50 40 Z" fill={D} />
      <g stroke={G} strokeWidth="6" strokeLinecap="round"><path d="M62 66 H178" /><path d="M62 90 H142" /></g>
      <path d="M150 86 H270 A14 14 0 0 1 284 100 V142 A14 14 0 0 1 270 156 H252 V178 L226 156 H150 A14 14 0 0 1 136 142 V100 A14 14 0 0 1 150 86 Z" fill="#fff8e6" stroke={D} strokeWidth="4" />
      <g fill={D}><circle cx="182" cy="121" r="7" /><circle cx="210" cy="121" r="7" /><circle cx="238" cy="121" r="7" /></g></>);
    case "debate": return (<>
      <Person x={84} y={102} s={1.25} /><Person x={236} y={102} s={1.25} f="#1f4a4a" />
      <path d="M46 112 H122 L114 182 H54 Z" fill="#fff8e6" stroke={D} strokeWidth="4" /><path d="M198 112 H274 L266 182 H206 Z" fill="#fff8e6" stroke="#1f4a4a" strokeWidth="4" />
      <g strokeWidth="5" strokeLinecap="round" fill="none"><path d="M124 62 Q140 74 124 88 M136 50 Q160 74 136 100" stroke={D} /><path d="M196 62 Q180 74 196 88 M184 50 Q160 74 184 100" stroke="#1f4a4a" /></g></>);
    case "music": return (<>
      <circle cx="96" cy="128" r="40" fill={D} /><circle cx="96" cy="128" r="11" fill={G} /><path d="M122 104 L250 38 L257 52 L134 122 Z" fill={D} /><circle cx="236" cy="70" r="22" fill={D} />
      <g stroke={G} strokeWidth="2.5"><path d="M98 126 L250 44" /><path d="M102 132 L253 49" /></g><g stroke={D} strokeWidth="6" strokeLinecap="round"><path d="M172 72 V58" /><path d="M190 62 V48" /><path d="M208 53 V39" /></g>
      <g fill="#fff8e6"><ellipse cx="198" cy="150" rx="11" ry="8" /><rect x="204" y="106" width="5" height="44" /><path d="M204 106 Q226 112 222 130 Q218 118 204 118 Z" /><ellipse cx="252" cy="166" rx="11" ry="8" /><rect x="258" y="122" width="5" height="44" /><path d="M258 122 Q280 128 276 146 Q272 134 258 134 Z" /></g></>);
    case "meeting": return (<>
      <Person x={160} y={78} s={1.2} /><Person x={92} y={98} /><Person x={228} y={98} /><ellipse cx="160" cy="138" rx="116" ry="32" fill="#fff8e6" stroke={D} strokeWidth="4" />
      <Person x={62} y={170} s={1.1} f="#33502a" /><Person x={128} y={186} s={1.1} f="#33502a" /><Person x={194} y={186} s={1.1} f="#33502a" /><Person x={260} y={170} s={1.1} f="#33502a" /></>);
    case "temple": return (<>
      <g fill={D}><path d="M104 180 L116 128 H204 L216 180 Z" /><path d="M118 122 L126 92 H194 L202 122 Z" /><path d="M128 86 L134 62 H186 L192 86 Z" /><path d="M136 56 Q160 34 184 56 Z" /></g>
      <g stroke={D} strokeWidth="5" strokeLinecap="round"><path d="M146 42 V30" /><path d="M160 38 V22" /><path d="M174 42 V30" /></g>
      <path d="M146 180 V152 Q160 138 174 152 V180 Z" fill={G} /><g fill={G}><rect x="153" y="100" width="14" height="16" rx="7" /><rect x="154" y="68" width="12" height="13" rx="6" /></g>
      <path d="M262 180 V70" stroke={D} strokeWidth="6" strokeLinecap="round" /><path d="M262 28 C244 50 248 72 262 80 C276 72 280 50 262 28 Z" fill="#fff8e6" stroke={D} strokeWidth="4" /></>);
    case "home": return (<>
      <path d="M52 104 L160 34 L268 104 Z" fill="#8a4b1f" /><g stroke="#6b3713" strokeWidth="3"><path d="M160 34 L112 104 M160 34 L160 104 M160 34 L208 104 M160 34 L78 104 M160 34 L242 104" /></g>
      <rect x="78" y="104" width="164" height="74" fill="#fff3d6" /><rect x="140" y="118" width="40" height="60" fill={D} /><rect x="94" y="122" width="28" height="26" fill="#8a4b1f" /><rect x="198" y="122" width="28" height="26" fill="#8a4b1f" />
      <path d="M78 108 q10 18 20 0 q10 18 20 0 q10 18 20 0 q10 18 20 0 q10 18 20 0 q10 18 20 0 q10 18 20 0 q11 18 24 0" fill="#3f6b35" /><path d="M52 181 H268" stroke={D} strokeWidth="6" strokeLinecap="round" /></>);
    case "school": return (<>
      <rect x="66" y="30" width="188" height="92" rx="6" fill="#23453a" stroke="#8a4b1f" strokeWidth="7" /><text x="160" y="92" textAnchor="middle" fontSize="42" fill="#fff" fontWeight="700">அ ஆ இ</text>
      <Person x={92} y={180} s={1.05} /><Person x={160} y={180} s={1.05} /><Person x={228} y={180} s={1.05} /></>);
    case "drama": return (<>
      <path d="M48 34 H168 V100 C168 142 140 166 108 178 C76 166 48 142 48 100 Z" fill={D} /><g fill={G}><circle cx="84" cy="82" r="9" /><circle cx="132" cy="82" r="9" /><path d="M78 112 H138 C134 138 82 138 78 112 Z" /></g>
      <path d="M182 60 H278 V112 C278 148 256 168 230 180 C204 168 182 148 182 112 Z" fill="#fff8e6" stroke={D} strokeWidth="5" /><g fill={D}><circle cx="211" cy="102" r="7" /><circle cx="249" cy="102" r="7" /></g><path d="M208 144 Q230 122 252 144" stroke={D} strokeWidth="6" strokeLinecap="round" fill="none" /></>);
    case "online": return (<>
      <rect x="78" y="34" width="164" height="106" rx="9" fill="#fff" stroke={D} strokeWidth="7" /><path d="M56 150 H264 L276 172 H44 Z" fill={D} />
      <Person x={160} y={122} s={1.35} f="#5d4f8c" /><path d="M160 46 L202 62 L160 78 L118 62 Z" fill={D} /><path d="M202 62 V86" stroke={D} strokeWidth="4" /></>);
    case "food": return (<>
      <path d="M60 114 H260 C256 160 220 180 160 180 C100 180 64 160 60 114 Z" fill={D} /><path d="M72 114 C84 78 116 86 126 94 C140 66 184 66 196 94 C208 82 240 82 248 114 Z" fill="#fff8e6" />
      <g fill="#c2452a"><circle cx="120" cy="104" r="8" /><circle cx="162" cy="92" r="8" /><circle cx="206" cy="104" r="8" /></g><g stroke="#fff8e6" strokeWidth="6" strokeLinecap="round" fill="none"><path d="M124 64 q-10 -14 0 -26 q8 -10 0 -20" /><path d="M160 58 q-10 -14 0 -26 q8 -10 0 -18" /><path d="M196 64 q-10 -14 0 -26 q8 -10 0 -20" /></g></>);
    case "church": return (<>
      <path d="M124 180 V92 L160 56 L196 92 V180 Z" fill={D} /><path d="M66 180 V122 H124 V180 Z M196 180 V122 H254 V180 Z" fill="#7a1c2c" /><path d="M160 54 V16 M146 30 H174" stroke={D} strokeWidth="7" strokeLinecap="round" />
      <path d="M146 180 V148 Q160 132 174 148 V180 Z" fill={G} /><circle cx="160" cy="104" r="12" fill={G} /><g fill={G}><path d="M86 164 V146 Q95 136 104 146 V164 Z" /><path d="M216 164 V146 Q225 136 234 146 V164 Z" /></g></>);
    default: return (<>
      <path d="M70 128 C96 128 224 128 250 128 C240 166 200 180 160 180 C120 180 80 166 70 128 Z" fill={D} /><path d="M160 40 C136 78 140 108 160 122 C180 108 184 78 160 40 Z" fill="#fff3b0" /></>);
  }
}

export default function EventArt({ kind }: { kind: string }) {
  const [a, b] = bg[kind] ?? bg.lamp;
  const id = `ea-${kind}`;
  return (
    <svg className="ev-art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="300"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect x="-200" y="-400" width="720" height="1000" fill={`url(#${id})`} />
      <Drawing kind={kind} />
    </svg>
  );
}
