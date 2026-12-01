import { forwardRef } from "react";
import { motion } from "motion/react";
import { SIZES } from "../data/lockers";

const STATUS = { free: "Kosong", taken: "Terisi", mine: "Milikmu" };

const LockerDoor = forwardRef(function LockerDoor({ locker, onSelect }, ref) {
  const free = locker.status === "free";
  return (
    <motion.li
      ref={ref} layout
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <motion.button
        type="button"
        className={`door door-${locker.size} is-${locker.status}`}
        disabled={!free}
        onClick={() => onSelect(locker)}
        whileHover={free ? { rotateY: -14, y: -4 } : undefined}
        whileTap={free ? { scale: 0.96 } : undefined}
        aria-label={`Loker ${locker.code}, ${SIZES[locker.size].label}, ${STATUS[locker.status]}`}
      >
        <span className="door-code">{locker.code}</span>
        <span className="door-handle" />
        <span className="door-status">{STATUS[locker.status]}</span>
      </motion.button>
    </motion.li>
  );
});

export default LockerDoor;