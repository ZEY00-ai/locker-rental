import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Status from "./Status";
import { rupiah } from "../data/lockers";

function remaining(ms) {
  if (ms <= 0) return "Waktu habis";
  const minutes = Math.ceil(ms / 60000);
  return `${Math.floor(minutes / 60)}j ${minutes % 60}m lagi`;
}

export default function ActiveRentals({ rentals, loading, error, onRetry, onEnd }) {
  const [now, setNow] = useState(Date.now);
  const [busyId, setBusyId] = useState(null);
  const [failure, setFailure] = useState("");

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(timer);
  }, [rentals]);

  async function handleEnd(rental) {
    if (!window.confirm(`Akhiri sewa loker ${rental.code}? Pastikan barang sudah diambil.`)) return;
    setBusyId(rental.id);
    setFailure("");
    try {
      await onEnd(rental.id);
    } catch (e) {
      setFailure(e.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section id="sewaku" className="glass section">
      <h2>Sewaku</h2>
      <Status loading={loading} error={error} onRetry={onRetry} />
      {failure && <p className="alert" role="alert">{failure}</p>}
      {rentals?.length === 0 && (
        <p className="empty">Belum ada sewa aktif. <a href="#loker">Pilih loker</a>.</p>
      )}
      <ul className="rentals">
        <AnimatePresence>
          {(rentals ?? []).map((r) => {
            const left = Date.parse(r.ends_at) - now;
            return (
              <motion.li
                key={r.id} layout
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
              >
                <b>{r.code}</b>
                <span>{r.location_name}<small>{rupiah(r.total)}</small></span>
                <span className={left <= 0 ? "time late" : "time"}>{remaining(left)}</span>
                <button
                  type="button" className="button ghost"
                  disabled={busyId !== null} onClick={() => handleEnd(r)}
                >
                  {busyId === r.id ? "Memproses..." : "Akhiri"}
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </section>
  );
}