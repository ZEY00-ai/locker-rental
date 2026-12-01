import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { homeFor } from "../routes/menus";

const Checking = () => <p className="empty container" role="status">Memeriksa sesi...</p>;

export function RequireRole({ role }) {
  const { user } = useAuth();
  const location = useLocation();
  if (user === undefined) return <Checking />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <Navigate to={homeFor(user.role)} replace />;
  return <Outlet />;
}

export function GuestOnly() {
  const { user } = useAuth();
  const { state } = useLocation();
  if (user === undefined) return <Checking />;
  if (!user) return <Outlet />;
  const home = homeFor(user.role);
  const from = state?.from?.startsWith(home) ? state.from : home;
  return <Navigate to={from} replace />;
}