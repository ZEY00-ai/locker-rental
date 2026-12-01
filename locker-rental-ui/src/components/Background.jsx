import { motion, useReducedMotion } from "motion/react";

const ORBS = [
  { className: "orb orb-lime", x: [0, 60, 0], y: [0, 40, 0], duration: 18 },
  { className: "orb orb-coral", x: [0, -50, 0], y: [0, 70, 0], duration: 22 },
  { className: "orb orb-sky", x: [0, 40, 0], y: [0, -60, 0], duration: 26 },
];

export default function Background() {
  const reduce = useReducedMotion();
  return (
    <div className="background" aria-hidden="true">
      {ORBS.map((o) => (
        <motion.div
          key={o.className}
          className={o.className}
          animate={reduce ? undefined : { x: o.x, y: o.y }}
          transition={{ duration: o.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}