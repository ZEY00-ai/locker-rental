import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function Menu({ label, children }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button
        type="button" className="button ghost menu-toggle"
        aria-expanded={open} onClick={() => setOpen((o) => !o)}
      >
        {open ? "Tutup" : "Menu"}
      </button>
      <nav className={open ? "menu open" : "menu"} aria-label={label}>{children}</nav>
    </>
  );
}