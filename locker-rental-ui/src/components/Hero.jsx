import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

function Counter({ value }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: reduce ? 0 : 1,
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <strong>{shown}</strong>;
}

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Hero({ freeCount }) {
  return (
    <motion.section
      id="top" className="hero"
      initial="hidden" animate="show"
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
    >
      <motion.h1 variants={item}>
        Titip barangmu, <em>jalan lebih ringan.</em>
      </motion.h1>
      <motion.p variants={item}>
        Sewa loker per jam di stasiun, mal, dan kampus.
      </motion.p>
      <motion.div variants={item} className="hero-actions">
        <a href="#loker" className="button">Cari loker</a>
        <div className="glass stat">
          <Counter value={freeCount} />
          <span>loker kosong di lokasi ini</span>
        </div>
      </motion.div>
    </motion.section>
  );
}