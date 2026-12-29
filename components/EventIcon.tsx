/** Small line icon for an event, used in the menus. One icon per kind of event. */
const paths: Record<string, string> = {
  pongal: "M5 10h14M6 10c-2 4-.5 10 3 10h6c3.500 0 5-6 3-10M8 10c0-2 1.500-3 4-3s4 1 4 3M12 4V2M8 5L7 3.500M16 5l1-1.500",
  lamp: "M3 14h18c-1 4-4.500 6-9 6s-8-2-9-6zM12 11c-2-1.500-2-4 0-7 2 3 2 5.500 0 7z",
  speech: "M4 4h11a1 1 0 011 1v7a1 1 0 01-1 1H8l-4 3V5M19 9h1a1 1 0 011 1v10l-3-2.500h-6a1 1 0 01-1-1",
  music: "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z",
  debate: "M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5.500 11a6.500 6.500 0 0013 0M12 17.500V21M8.500 21h7",
  meeting: "M12 11a3 3 0 100-6 3 3 0 000 6zM6.500 19c0-3 2.300-5 5.500-5s5.500 2 5.500 5M5 11.500a2.200 2.200 0 110-4.400M19 11.500a2.200 2.200 0 100-4.400M2 17c0-1.800 1-3 2.700-3.300M22 17c0-1.800-1-3-2.700-3.300",
  temple: "M4 21h16M6 21l1-6h10l1 6M8 15l1-5h6l1 5M10 10l.7-4h2.600l.7 4M12 6V3M10.500 21v-3h3v3",
  home: "M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-5.500h4V20",
  school: "M12 6.500C10 5 7 4.500 3.500 4.800v13.700c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.700",
  drama: "M3 5c3 1.200 6 1.200 9 0v6c0 3.500-2 5.500-4.500 6.500C5 16.500 3 14.500 3 11zM5.500 9h1M8.500 9h1M5.800 12.500c1 1 2.400 1 3.400 0M12 9.500c3 1.200 6 1.200 9 0v5c0 3.500-2 5.500-4.500 6.500-1.700-.7-3.100-1.800-3.900-3.400M15 13.500h1M18 13.500h1M15 18c1-1 2.200-1 3.200 0",
  online: "M4 5h16v11H4zM2 20h20M10.500 8.500v4l3.500-2z",
  church: "M12 2v5M10 4h4M6.500 21V12L12 7.500l5.500 4.500v9M3 21h18M10.500 21v-4a1.500 1.500 0 013 0v4",
};

export default function EventIcon({ kind }: { kind: string }) {
  return (
    <svg className="ev-ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[kind] ?? paths.lamp} />
    </svg>
  );
}
