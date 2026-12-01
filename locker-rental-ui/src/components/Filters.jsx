import { motion } from "motion/react";
import { SIZES } from "../data/lockers";

const OPTIONS = [["all", "Semua"], ...Object.entries(SIZES).map(([k, v]) => [k, v.label])];

export default function Filters({
  locations, location, onLocation, size, onSize, onlyFree, onOnlyFree,
}) {
  return (
    <div className="filters">
      <label className="field">
        Lokasi
        <select value={location} onChange={(e) => onLocation(Number(e.target.value))}>
          {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </label>

      <div className="segmented" role="group" aria-label="Ukuran loker">
        {OPTIONS.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={size === key} onClick={() => onSize(key)}>
            {size === key && <motion.span layoutId="pill" className="pill" />}
            <span className="segment-text">{label}</span>
          </button>
        ))}
      </div>

      <label className="check">
        <input type="checkbox" checked={onlyFree} onChange={(e) => onOnlyFree(e.target.checked)} />
        Hanya yang kosong
      </label>
    </div>
  );
}