export default function Gopuram({ fill = "rgba(60,5,12,.55)" }: { fill?: string }) {
  const tiers = Array.from({ length: 7 });
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <g fill={fill}>
        <rect x="40" y="170" width="220" height="30" />
        {tiers.map((_, i) => {
          const w = 200 - i * 24, x = 150 - w / 2, y = 150 - i * 20;
          return (
            <g key={i}>
              <rect x={x} y={y} width={w} height="18" />
              <rect x={x - 6} y={y + 16} width={w + 12} height="4" />
            </g>
          );
        })}
        <path d="M138 16 Q150 -4 162 16 Z" />
        <circle cx="150" cy="6" r="4" />
      </g>
      <g fill="rgba(255,214,120,.55)">
        {tiers.map((_, i) => <rect key={i} x="146" y={154 - i * 20} width="8" height="10" rx="3" />)}
      </g>
    </svg>
  );
}
