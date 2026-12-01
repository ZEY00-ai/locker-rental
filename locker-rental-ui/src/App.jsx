import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Background from "./components/Background";
import { AuthProvider } from "./auth/AuthContext";
import { RequireRole, GuestOnly } from "./auth/guards";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/public/Home";
import Locations from "./pages/public/Locations";
import Lockers from "./pages/public/Lockers";
import LockerDetail from "./pages/public/LockerDetail";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import Placeholder from "./pages/Placeholder";
import { USER_MENU, ADMIN_MENU } from "./routes/menus";

const dashboard = (role, base, menu) => (
  <Route element={<RequireRole role={role} />}>
    <Route path={base} element={<DashboardLayout base={base} menu={menu} />}>
      {menu.map((m) =>
        m.path ? (
          <Route key={m.path} path={m.path} element={<Placeholder title={m.label} />} />
        ) : (
          <Route key="index" index element={<Placeholder title={m.label} />} />
        )
      )}
      {role === "user" && (
        <>
          <Route path="locker/:id" element={<Placeholder title="Detail locker" />} />
          <Route path="booking/:id" element={<Placeholder title="Booking locker" />} />
        </>
      )}
      <Route path="*" element={<Placeholder title="Halaman tidak ditemukan" notFound />} />
    </Route>
  </Route>
);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <Background />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="lokasi" element={<Locations />} />
              <Route path="loker" element={<Lockers />} />
              <Route path="loker/:id" element={<LockerDetail />} />
              <Route element={<GuestOnly />}>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
              </Route>
              <Route path="*" element={<Placeholder title="Halaman tidak ditemukan" notFound />} />
            </Route>
            {dashboard("user", "/dashboard", USER_MENU)}
            {dashboard("admin", "/admin", ADMIN_MENU)}
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}