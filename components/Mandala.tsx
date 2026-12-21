"use client";
import { motion } from "framer-motion";

// Decorative rotating mandala built from SVG petals
export default function Mandala({ size = 900, opacity = 0.18 }: { size?: number; opacity?: number }) {
  const petals = Array.from({ length: 16 });
  const ring = Array.from({ length: 32 });
  return (
    <motion.svg
      viewBox="-200 -200 400 400" width={size} height={size} aria-hidden
      style={{ opacity, position: "absolute" }}
      animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
    >
      <g fill="none" stroke="#f3c969" strokeWidth="1.2">
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / petals.length) * i})`}>
            <path d="M0 -60 C 30 -110, 30 -150, 0 -190 C -30 -150, -30 -110, 0 -60 Z" />
            <path d="M0 -80 C 14 -110, 14 -135, 0 -160 C -14 -135, -14 -110, 0 -80 Z" />
          </g>
        ))}
        {ring.map((_, i) => (
          <circle key={i} r="2.2" cx="0" cy="-48" transform={`rotate(${(360 / ring.length) * i})`} fill="#f3c969" />
        ))}
        <circle r="40" /><circle r="55" strokeDasharray="3 5" />
      </g>
    </motion.svg>
  );
}
