import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SIZES, DURATIONS, rupiah } from "../data/lockers";

export default function BookingModal({ locker, onConfirm, onClose }) {
  const dialog = useRef(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const size = SIZES[locker.size];

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  const close = () => dialog.current.close();

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const cleanPhone = phone.replace(/[\s-]/g, "");
    const next = {};
    if (name.trim().length < 2) next.name = "Isi nama minimal 2 huruf.";
    if (!/^(\+62|0)8\d{7,11}$/.test(cleanPhone)) next.phone = "Gunakan format 08xx atau +628xx.";
    setErrors(next);
    setFailure("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await onConfirm({
        locker_id: locker.id,
        name: name.trim(),
        phone: cleanPhone,
        hours: duration.hours,
      });
      setDone(true);
    } catch (error) {
      setErrors({ name: error.errors?.name?.[0], phone: error.errors?.phone?.[0] });
      setFailure(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog} className="modal" aria-labelledby="modal-title"
      onClose={onClose}
      onCancel={(e) => busy && e.preventDefault()}
    >
      <motion.div
        className="glass modal-body"
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
      >
        {done ? (
          <>
            <h2 id="modal-title">Loker {locker.code} berhasil disewa</h2>
            <p>Sewa selama {duration.label} sudah tercatat. Lihat di bagian Sewaku.</p>
            <button type="button" className="button" onClick={close}>Selesai</button>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="modal-title">Sewa loker {locker.code}</h2>
            <p>{size.label}: {size.fits}</p>

            <label className="field">
              Nama
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                autoComplete="name" maxLength={60} aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small role="alert">{errors.name}</small>}
            </label>

            <label className="field">
              Nomor HP
              <input
                type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel" maxLength={18} aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <small role="alert">{errors.phone}</small>}
            </label>

            <fieldset disabled={busy}>
              <legend>Durasi</legend>
              <div className="durations">
                {DURATIONS.map((d) => (
                  <label key={d.hours} className="chip">
                    <input
                      type="radio" name="duration"
                      checked={duration.hours === d.hours}
                      onChange={() => setDuration(d)}
                    />
                    <span>{d.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <output className="total">
              Perkiraan total <strong>{rupiah(size.rate * duration.units)}</strong>
            </output>
            {failure && <p className="alert" role="alert">{failure}</p>}

            <div className="actions">
              <button type="button" className="button ghost" onClick={close} disabled={busy}>
                Batal
              </button>
              <button type="submit" className="button" disabled={busy}>
                {busy ? "Memproses..." : "Konfirmasi sewa"}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </dialog>
  );
}