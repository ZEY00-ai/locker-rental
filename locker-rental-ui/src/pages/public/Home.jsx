import { Link } from "react-router-dom";
import { motion } from "motion/react";
import useFetch from "../../hooks/useFetch";

const STEPS = [
  ["Pilih lokasi", "Cari titik locker terdekat."],
  ["Booking", "Masuk, pilih ukuran dan durasi."],
  ["Bayar & simpan", "Selesaikan pembayaran, lalu titip barang."],
];
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Home() {
  const { data } = useFetch("/locations");
  const free = data?.reduce((sum, l) => sum + l.free_count, 0);

  return (
    <>
      <motion.section
        className="hero" initial="hidden" animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.h1 variants={item}>Titip barangmu, <em>jalan lebih ringan.</em></motion.h1>
        <motion.p variants={item}>
          {free === undefined ? "Sewa locker per jam." : `${free} locker kosong siap disewa.`}
        </motion.p>
        <motion.div variants={item} className="hero-actions">
          <Link to="/loker" className="button">Cari locker</Link>
          <Link to="/lokasi" className="button ghost">Lihat lokasi</Link>
        </motion.div>
      </motion.section>

      <motion.ol
        className="steps glass" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
      >
        {STEPS.map(([title, text]) => (
          <motion.li key={title} variants={item}>
            <h2>{title}</h2>
            <p>{text}</p>
          </motion.li>
        ))}
      </motion.ol>
    </>
  );
}