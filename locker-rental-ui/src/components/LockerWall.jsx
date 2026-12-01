import { motion, AnimatePresence } from "motion/react";
import LockerDoor from "./LockerDoor";

export default function LockerWall({ lockers, onSelect }) {
  if (lockers.length === 0) {
    return <p className="empty">Tidak ada loker yang cocok. Coba ukuran atau lokasi lain.</p>;
  }
  return (
    <motion.ul
      className="wall" initial="hidden" animate="show"
      variants={{ show: { transition: { staggerChildren: 0.03 } } }}
    >
      <AnimatePresence mode="popLayout">
        {lockers.map((locker) => (
          <LockerDoor key={locker.id} locker={locker} onSelect={onSelect} />
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}