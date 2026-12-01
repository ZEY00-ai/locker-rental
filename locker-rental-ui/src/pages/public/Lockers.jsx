import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Status from "../../components/Status";
import Filters from "../../components/Filters";
import LockerWall from "../../components/LockerWall";

export default function Lockers() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [size, setSize] = useState("all");
  const [onlyFree, setOnlyFree] = useState(true);

  const locations = useFetch("/locations");
  const wanted = Number(params.get("lokasi"));
  const locationId =
    locations.data?.find((l) => l.id === wanted)?.id ?? locations.data?.[0]?.id;
  const lockers = useFetch(locationId ? `/locations/${locationId}/lockers` : null);

  const visible = lockers.data?.filter(
    (l) => (size === "all" || l.size === size) && (!onlyFree || l.status === "free")
  );

  return (
    <section className="glass section">
      <h1>Locker tersedia</h1>
      <Status {...locations} onRetry={locations.reload} />
      {locations.data?.length === 0 && <p className="empty">Belum ada lokasi.</p>}
      {locationId && (
        <>
          <Filters
            locations={locations.data}
            location={locationId} onLocation={(id) => setParams({ lokasi: id })}
            size={size} onSize={setSize}
            onlyFree={onlyFree} onOnlyFree={setOnlyFree}
          />
          <Status {...lockers} onRetry={lockers.reload} />
          {visible && (
            <LockerWall
              key={locationId} lockers={visible}
              onSelect={(l) => navigate(`/loker/${l.id}`)}
            />
          )}
        </>
      )}
    </section>
  );
}