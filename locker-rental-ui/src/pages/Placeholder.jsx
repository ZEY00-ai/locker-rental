import { Link } from "react-router-dom";

export default function Placeholder({ title, notFound }) {
  return (
    <section className="glass section">
      <h1>{title}</h1>
      {/* TODO: halaman Penyewa dan Admin dibuat di tahap berikutnya */}
      <p className="empty">
        {notFound ? "Alamat ini tidak tersedia." : "Halaman ini dibuat di tahap berikutnya."}
      </p>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}