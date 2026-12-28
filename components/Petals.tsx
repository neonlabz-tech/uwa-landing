const P = [
  [6, 0, 11, 14], [14, 3, 14, 10], [22, 6, 12, 16], [31, 1, 16, 12], [40, 8, 13, 18], [48, 4, 15, 11],
  [57, 9, 12, 15], [65, 2, 17, 13], [73, 7, 11, 17], [81, 5, 14, 12], [89, 10, 13, 16], [95, 3, 15, 10],
];
export default function Petals() {
  return (
    <div className="petals" aria-hidden>
      {P.map(([l, d, du, s], i) => (
        <span key={i} className={i % 3 === 0 ? "jasmine" : "marigold"} style={{ left: `${l}%`, animationDelay: `-${d}s`, animationDuration: `${du}s`, width: s, height: s }} />
      ))}
    </div>
  );
}
