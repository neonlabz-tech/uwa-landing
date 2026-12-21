"use client";
import { motion, Variants } from "framer-motion";

/** Animated kolam-style divider that draws itself on scroll */
export default function Kolam({ light = false }: { light?: boolean }) {
  const c = light ? "#ffe08a" : "#a31621";
  const draw = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 1.6, ease: "easeInOut" } } } as unknown as Variants;
  return (
    <motion.svg className="kolam" viewBox="0 0 400 40" initial="hidden" whileInView="show" viewport={{ once: true }} aria-hidden>
      <g fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
        <motion.path variants={draw} d="M10 20 H150" />
        <motion.path variants={draw} d="M250 20 H390" />
        <motion.path variants={draw} d="M200 4 C 222 4, 232 20, 200 20 C 168 20, 178 4, 200 4 Z" />
        <motion.path variants={draw} d="M200 36 C 222 36, 232 20, 200 20 C 168 20, 178 36, 200 36 Z" />
        <motion.path variants={draw} d="M164 20 C 164 8, 178 8, 178 20 M222 20 C 222 32, 236 32, 236 20" />
      </g>
      <g fill={c}>{[30, 60, 90, 120, 280, 310, 340, 370].map((x) => <circle key={x} cx={x} cy="12" r="2" />)}</g>
    </motion.svg>
  );
}
