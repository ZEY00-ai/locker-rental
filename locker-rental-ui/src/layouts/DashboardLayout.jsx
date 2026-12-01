import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Menu from "../components/Menu";
import { useAuth } from "../auth/AuthContext";

export default function DashboardLayout({ base, menu }) {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setBusy(true);
    setError("");
    try {
      await logout();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="dash">
      <aside className="glass sidebar">
        <Link to="/" className="brand">Loker<span>Kaca</span></Link>
        <Menu label="Menu dashboard">
          {menu.map((m) => (
            <NavLink key={m.path} to={m.path ? `${base}/${m.path}` : base} end={!m.path}>
              {m.label}
            </NavLink>
          ))}
          <button type="button" className="button ghost" onClick={handleLogout} disabled={busy}>
            Logout
          </button>
        </Menu>
      </aside>
      <main className="dash-main">
        <p className="who">Masuk sebagai <b>{user.name}</b></p>
        {error && <p className="alert" role="alert">{error}</p>}
        <Outlet />
      </main>
    </div>
  );
}