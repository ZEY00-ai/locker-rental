import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Status from "../../components/Status";
import { useAuth } from "../../auth/AuthContext";
import { SIZES, rupiah } from "../../data/lockers";

export default function LockerDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const locker = useFetch(`/lockers/${encodeURIComponent(id)}`);
  const data = locker.data;

  if (!data) {
    return (
      <>
        <Status {...locker} onRetry={locker.reload} />
        <Link to="/loker">Kembali ke daftar locker</Link>
      </>
    );
  }

  const size = SIZES[data.size];
  const booking = `/dashboard/booking/${data.id}`;

  return (
    <section className="glass section detail">
      <h1>Locker {data.code}</h1>
      <dl>
        <dt>Lokasi</dt><dd>{data.location.name}, {data.location.address}</dd>
        <dt>Ukuran</dt><dd>{size.label} ({size.fits})</dd>
        <dt>Tarif</dt><dd>{rupiah(size.rate)} per jam</dd>
        <dt>Status</dt><dd>{data.status === "free" ? "Kosong" : "Terisi"}</dd>
      </dl>
      <div className="hero-actions">
        {data.status === "free" && !user && (
          <Link to="/login" state={{ from: booking }} className="button">Login untuk booking</Link>
        )}
        {data.status === "free" && user?.role === "user" && (
          <Link to={booking} className="button">Booking locker</Link>
        )}
        <Link to={`/loker?lokasi=${data.location.id}`} className="button ghost">Kembali</Link>
      </div>
    </section>
  );
}