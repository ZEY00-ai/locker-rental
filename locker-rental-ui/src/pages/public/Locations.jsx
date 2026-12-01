import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Status from "../../components/Status";

export default function Locations() {
  const locations = useFetch("/locations");

  return (
    <section className="glass section">
      <h1>Lokasi locker</h1>
      <Status {...locations} onRetry={locations.reload} />
      {locations.data?.length === 0 && <p className="empty">Belum ada lokasi.</p>}
      <ul className="list">
        {locations.data?.map((l) => (
          <li key={l.id}>
            <div>
              <h2>{l.name}</h2>
              <p>{l.address}</p>
            </div>
            <span className="time">{l.free_count} kosong</span>
            <Link to={`/loker?lokasi=${l.id}`} className="button">Lihat locker</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}