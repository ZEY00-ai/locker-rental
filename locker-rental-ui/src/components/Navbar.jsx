export default function Navbar({ activeCount }) {
  return (
    <header className="navbar glass">
      <a href="#top" className="brand">Loker<span>Kaca</span></a>
      <nav aria-label="Navigasi utama">
        <a href="#loker">Loker</a>
        <a href="#sewaku">
          Sewaku {activeCount > 0 && <b className="badge">{activeCount}</b>}
        </a>
      </nav>
    </header>
  );
}