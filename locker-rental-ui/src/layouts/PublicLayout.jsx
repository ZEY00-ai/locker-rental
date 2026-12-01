import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import Menu from "../components/Menu";
import { useAuth } from "../auth/AuthContext";
import { homeFor } from "../routes/menus";

export default function PublicLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  return (
    <>
      <header className="navbar glass">
        <Link to="/" className="brand">Loker<span>Kaca</span></Link>
        <Menu label="Navigasi utama">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/lokasi">Lokasi</NavLink>
          <NavLink to="/loker">Locker tersedia</NavLink>
          {user ? (
            <NavLink to={homeFor(user.role)}>Dashboard</NavLink>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </Menu>
      </header>
      <motion.main
        key={pathname} className="container page"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      >
        <Outlet />
      </motion.main>
    </>
  );
}