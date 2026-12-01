import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import useFetch from "../../hooks/useFetch";
import { SIZES, rupiah } from "../../data/lockers";
import { homeFor } from "../../routes/menus";
import heroFallback from "../../assets/hero.png";
import "./Home.css";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrCGpVJzmhJ7qbv2_RMmhxuQYAnjFRp6V0RMAzbdh912LmkzbSLmNtjsNk2Tx1P5A_SEwHT2WtMeL5AYLv-oJHY7hjiga5SM-i8hEm8oBo5pEd63v0pleMuAfC3VzvAuoEp5YfZpQXuh0yVUqK2aCGFB3U2homFvdFkicnVHabsi2tOwkQF13k9CyDJat5f8MM2Fa3PTURXhvnTASQzo3h84qr_QTaaXStcsU9OlgEdTAfdLFsnHv808_tC2qg";

const SIZE_SPECS = [
  {
    key: "S",
    title: "Locker Kecil (S)",
    dimensions: "32 × 38 × 45 cm",
    description: "Ideal untuk tas selempang, helm, tas laptop 15 inci, dokumen, atau paket kurir.",
    badge: "Ringkas",
    featured: false,
  },
  {
    key: "M",
    title: "Locker Sedang (M)",
    dimensions: "42 × 48 × 55 cm",
    description: "Muat tas ransel, tas laptop besar, helm full-face, atau perlengkapan harian.",
    badge: "Paling Populer",
    featured: true,
  },
  {
    key: "L",
    title: "Locker Besar (L)",
    dimensions: "52 × 60 × 80 cm",
    description: "Dirancang untuk koper kabin hingga 24 inci, tas travel, atau perlengkapan kamera.",
    badge: "Kapasitas Ekstra",
    featured: false,
  },
];

const EXAMPLE_HUBS = [
  {
    id: "gambir",
    name: "Stasiun Gambir — Pintu Selatan",
    address: "Area Lobi Keberangkatan, dekat Loket Tiket",
    category: "transit",
    hours: "Buka 24 Jam · Ukuran S, M, L",
    distance: "0.4 km",
    badgeText: "Contoh: 24 unit",
  },
  {
    id: "bundaran-hi",
    name: "MRT Bundaran HI — Concourse B1",
    address: "Dekat Pintu Keluar B arah Plaza Indonesia",
    category: "transit",
    hours: "05.00 – 24.00 · Ukuran S, M",
    distance: "1.1 km",
    badgeText: "Contoh: 16 unit",
  },
  {
    id: "grand-indonesia",
    name: "Grand Indonesia — West Mall L2",
    address: "Koridor Eskalator Utara, sebelah Concierge",
    category: "mall",
    hours: "10.00 – 22.00 · Ukuran S, M, L",
    distance: "1.4 km",
    badgeText: "Contoh: 11 unit",
  },
  {
    id: "pacific-place",
    name: "GoWork Pacific Place — SCBD",
    address: "Lobi Utama Lantai 1, samping Resepsionis",
    category: "coworking",
    hours: "Buka 24 Jam · Ukuran S, M",
    distance: "3.2 km",
    badgeText: "Contoh: 9 unit",
  },
];

const HUB_CATEGORIES = [
  { id: "all", label: "Semua" },
  { id: "transit", label: "Stasiun & Transit" },
  { id: "mall", label: "Pusat Belanja" },
  { id: "coworking", label: "Coworking" },
];

const STEPS = [
  {
    title: "Pilih Hub & Ukuran",
    icon: "explore",
    text: "Tentukan titik lokasi terdekat dan ukuran kompartemen sesuai barang bawaan Anda.",
  },
  {
    title: "Bayar & Terima QR",
    icon: "qr_code_2",
    text: "Selesaikan pembayaran non-tunai, lalu dapatkan kode QR serta 6 digit PIN aktif.",
  },
  {
    title: "Buka Kios Instan",
    icon: "sensor_door",
    text: "Pindai kode QR pada layar kios LokaBox dan pintu kompartemen Anda akan terbuka otomatis.",
  },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: apiLocations } = useFetch("/locations");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSizeFilter, setSelectedSizeFilter] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedSizeCard, setSelectedSizeCard] = useState(null);
  const [imgSrc, setImgSrc] = useState(HERO_IMAGE);

  const hasLiveLocations = Array.isArray(apiLocations) && apiLocations.length > 0;
  const totalLiveFree = hasLiveLocations
    ? apiLocations.reduce((sum, loc) => sum + (loc.free_count ?? 0), 0)
    : null;

  const hubs = hasLiveLocations
    ? apiLocations.map((loc) => ({
        id: loc.id,
        name: loc.name,
        address: loc.address,
        category: "all",
        hours: "Tersedia S, M, L",
        distance: "Hub Aktif",
        badgeText: `${loc.free_count ?? 0} kosong`,
      }))
    : EXAMPLE_HUBS;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredHubs = hubs.filter((hub) => {
    const matchCategory =
      hasLiveLocations || activeCategory === "all" || hub.category === activeCategory;
    const matchQuery =
      !normalizedQuery ||
      hub.name.toLowerCase().includes(normalizedQuery) ||
      hub.address.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchQuery;
  });

  const dashboardHome = user ? homeFor(user.role) : "/dashboard";

  function startRental(extraState = {}) {
    const target = user?.role === "admin" ? "/admin" : "/dashboard/cari";
    if (!user) {
      navigate("/login", { state: { from: target, ...extraState } });
      return;
    }
    navigate(target, { state: extraState });
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    startRental({
      query: searchQuery.trim(),
      size: selectedSizeFilter,
    });
  }

  function handleSelectSize(spec) {
    const rateText = rupiah(SIZES[spec.key].rate);
    setSelectedSizeCard({
      key: spec.key,
      label: `${spec.title} — ${rateText}/jam`,
    });
  }

  function handleHubClick(hub) {
    if (hasLiveLocations) {
      if (!user) {
        navigate(`/loker?lokasi=${hub.id}`);
      } else {
        startRental({ locationId: hub.id });
      }
      return;
    }
    startRental({ hubName: hub.name });
  }

  const featuredHub = hubs[0];

  return (
    <div className="lokabox-landing">
      {/* Atmospheric Glassmorphism Backdrop */}
      <div aria-hidden="true" className="lb-backdrop">
        <div className="lb-orb lb-orb-1" />
        <div className="lb-orb lb-orb-2" />
        <div className="lb-orb lb-orb-3" />
      </div>

      {/* Sticky Frosted Glass Header */}
      <header className="lb-header">
        <div className="lb-container lb-header-inner">
          <Link to="/" className="lb-brand">
            <span className="lb-brand-icon" aria-hidden="true">
              <span className="material-symbols-outlined">lock_open_right</span>
            </span>
            <span className="lb-brand-text">
              <span className="lb-brand-title">LokaBox</span>
              <span className="lb-brand-sub">Smart Locker</span>
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="lb-nav-desktop">
            <a href="#lokasi" className="lb-nav-link">
              Lokasi Hub
            </a>
            <a href="#ukuran" className="lb-nav-link">
              Ukuran &amp; Tarif
            </a>
            <a href="#cara-kerja" className="lb-nav-link">
              Cara Kerja
            </a>
          </nav>

          <div className="lb-header-actions">
            <div className="lb-auth-desktop">
              {user ? (
                <Link to={dashboardHome} className="lb-btn-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    dashboard
                  </span>
                  <span>Dashboard</span>
                </Link>
              ) : (
                <>
                  <Link to="/login" className="lb-btn-secondary">
                    Login
                  </Link>
                  <Link to="/register" className="lb-btn-secondary">
                    Daftar
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => startRental()}
              className="lb-btn-primary"
            >
              <span>Sewa Sekarang</span>
            </button>

            <button
              type="button"
              className="lb-menu-btn"
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav aria-label="Navigasi mobile" className="lb-mobile-drawer">
            <a
              href="#lokasi"
              className="lb-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Lokasi Hub
            </a>
            <a
              href="#ukuran"
              className="lb-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Ukuran &amp; Tarif
            </a>
            <a
              href="#cara-kerja"
              className="lb-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cara Kerja
            </a>
            <div className="lb-mobile-actions">
              {user ? (
                <Link
                  to={dashboardHome}
                  className="lb-btn-secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="lb-btn-secondary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="lb-btn-secondary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </header>

      <main className="lb-main">
        {/* Hero Section */}
        <section className="lb-container lb-section">
          <div className="lb-hero-grid">
            <div className="lb-hero-copy">
              <div className="lb-pill-badge">
                <span className="lb-dot-success" role="status" aria-label="Layanan aktif" />
                <span className="lb-label-sm">
                  {hasLiveLocations
                    ? `${apiLocations.length} Lokasi Hub Aktif · ${totalLiveFree} Locker Kosong`
                    : "Layanan Smart Locker 24 Jam di Titik Strategis"}
                </span>
              </div>

              <h1 className="lb-hero-title">
                Simpan barang aman di mana saja, buka dalam hitungan detik.
              </h1>

              <p className="lb-hero-desc">
                Sewa smart locker serbaguna untuk koper, helm, paket kurir, hingga perlengkapan kerja.
                Pesan dari browser dan akses langsung dengan kode QR atau PIN dinamis.
              </p>

              {/* Frosted Glass Search & Quick Filter Bar */}
              <form className="lb-search-form" onSubmit={handleSearchSubmit}>
                <div className="lb-search-grid">
                  <div>
                    <label className="lb-field-label">
                      <span className="lb-label-sm">Lokasi atau stasiun</span>
                      <div className="lb-input-wrap">
                        <span className="lb-input-icon" aria-hidden="true">
                          <span className="material-symbols-outlined">location_on</span>
                        </span>
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Cari Gambir, Bundaran HI, Grand Indonesia..."
                          className="lb-input lb-input-with-icon"
                        />
                      </div>
                    </label>
                  </div>

                  <div>
                    <label className="lb-field-label">
                      <span className="lb-label-sm">Ukuran</span>
                      <select
                        value={selectedSizeFilter}
                        onChange={(e) => setSelectedSizeFilter(e.target.value)}
                        className="lb-select"
                      >
                        <option value="all">Semua (S/M/L)</option>
                        <option value="S">Kecil (S)</option>
                        <option value="M">Sedang (M)</option>
                        <option value="L">Besar (L)</option>
                      </select>
                    </label>
                  </div>

                  <div>
                    <button type="submit" className="lb-btn-primary lb-search-submit">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        search
                      </span>
                      <span>Cari Locker</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Trust Metrics Strip */}
              <div className="lb-metrics-grid">
                <div className="lb-metric-card">
                  <p className="lb-metric-value">S / M / L</p>
                  <p className="lb-label-sm">3 Pilihan Ukuran</p>
                </div>
                <div className="lb-metric-card">
                  <p className="lb-metric-value">{rupiah(SIZES.S.rate)}</p>
                  <p className="lb-label-sm">Mulai per Jam</p>
                </div>
                <div className="lb-metric-card">
                  <p className="lb-metric-value">24/7</p>
                  <p className="lb-label-sm">CCTV &amp; Akses PIN</p>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div>
              <div className="lb-showcase-card">
                <div className="lb-showcase-img-wrap">
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(heroFallback)}
                    alt="Unit smart locker modern LokaBox dengan pintu kaca buram dan aksen lampu LED di atrium stasiun"
                    className="lb-showcase-img"
                  />
                </div>

                <div className="lb-showcase-status">
                  <div className="lb-showcase-status-left">
                    <span className="lb-showcase-pin" aria-hidden="true">
                      <span className="material-symbols-outlined">pin</span>
                    </span>
                    <div>
                      <p className="lb-title-md">{featuredHub.name}</p>
                      <p className="lb-mono-sm">
                        {featuredHub.badgeText} · {featuredHub.distance}
                      </p>
                    </div>
                  </div>
                  <span className="lb-badge-chip">
                    {hasLiveLocations ? "Siap Sewa" : "Contoh Hub"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ukuran & Tarif Section */}
        <section id="ukuran" className="lb-container lb-section">
          <div className="lb-section-header">
            <div>
              <h2 className="lb-headline-lg">Pilih Ukuran Kompartemen</h2>
              <p className="lb-body-lg">
                Tarif transparan per jam tanpa biaya tersembunyi. Pilih ukuran yang sesuai lalu
                lanjutkan ke proses penyewaan.
              </p>
            </div>
            <div className="lb-pill-badge">
              <span className="material-symbols-outlined" aria-hidden="true">
                verified_user
              </span>
              <span className="lb-label-sm">Sistem Kunci QR &amp; PIN Dinamis</span>
            </div>
          </div>

          <div className="lb-sizes-grid">
            {SIZE_SPECS.map((spec) => {
              const rate = SIZES[spec.key].rate;
              return (
                <article
                  key={spec.key}
                  className={`lb-size-card ${spec.featured ? "lb-size-card-featured" : ""}`}
                >
                  <div>
                    <header className="lb-size-card-head">
                      <div>
                        <h3 className="lb-title-lg">{spec.title}</h3>
                        <p className="lb-mono-sm">{spec.dimensions}</p>
                      </div>
                      <span
                        className={`lb-badge-chip ${
                          spec.featured ? "lb-badge-chip-primary" : ""
                        }`}
                      >
                        {spec.badge}
                      </span>
                    </header>

                    <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <p className="lb-price">
                        {rupiah(rate)}
                        <span className="lb-price-unit">/jam</span>
                      </p>
                      <p className="lb-body-md">{spec.description}</p>
                    </div>
                  </div>

                  <footer>
                    <button
                      type="button"
                      onClick={() => handleSelectSize(spec)}
                      className={`lb-size-btn ${
                        spec.featured ? "lb-size-btn-featured" : ""
                      }`}
                    >
                      Pilih Ukuran {spec.key}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>

          {selectedSizeCard && (
            <div className="lb-selection-banner" role="status">
              <div className="lb-selection-left">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p className="lb-body-md">
                  Pilihan aktif: <strong>{selectedSizeCard.label}</strong>. Lanjutkan untuk
                  memilih lokasi dan memulai penyewaan.
                </p>
              </div>
              <div className="lb-selection-actions">
                <a href="#lokasi" className="lb-btn-secondary">
                  Lihat Lokasi Hub
                </a>
                <button
                  type="button"
                  className="lb-btn-primary"
                  onClick={() => startRental({ size: selectedSizeCard.key })}
                >
                  Lanjut Sewa
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Lokasi Hub Populer */}
        <section id="lokasi" className="lb-container lb-section">
          <div className="lb-section-header">
            <div>
              <h2 className="lb-headline-lg">Lokasi Hub Terdekat</h2>
              <p className="lb-body-lg">
                {hasLiveLocations
                  ? "Pilih lokasi hub yang tersedia untuk melihat locker dan memulai penyewaan."
                  : "Contoh lokasi hub LokaBox di area transit, pusat belanja, dan coworking."}
              </p>
            </div>

            {!hasLiveLocations && (
              <div role="tablist" aria-label="Kategori lokasi" className="lb-filter-tabs">
                {HUB_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`lb-filter-chip ${activeCategory === cat.id ? "active" : ""}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredHubs.length === 0 ? (
            <div className="lb-empty-hubs">
              Tidak ada lokasi yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="lb-hub-grid">
              {filteredHubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => handleHubClick(hub)}
                  className="lb-hub-card"
                >
                  <header className="lb-size-card-head" style={{ width: "100%" }}>
                    <div>
                      <h3 className="lb-title-md">{hub.name}</h3>
                      <p className="lb-body-md">{hub.address}</p>
                    </div>
                    <span className="lb-mono-sm" style={{ color: "var(--lb-primary)", flexShrink: 0 }}>
                      {hub.distance}
                    </span>
                  </header>

                  <div className="lb-hub-footer" style={{ width: "100%" }}>
                    <span className="lb-label-sm" style={{ color: "var(--lb-on-surface-variant)" }}>
                      {hub.hours}
                    </span>
                    <span className="lb-badge-chip lb-mono-sm">{hub.badgeText}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Cara Kerja */}
        <section id="cara-kerja" className="lb-container lb-section">
          <div className="lb-steps-shell">
            <div style={{ marginBottom: "32px" }}>
              <h2 className="lb-headline-lg">Tiga Langkah Tanpa Ribet</h2>
              <p className="lb-body-lg">
                Semua proses pemesanan, pembayaran non-tunai, hingga pembukaan pintu berlangsung
                otomatis.
              </p>
            </div>

            <div className="lb-steps-grid">
              {STEPS.map((step) => (
                <article key={step.title} className="lb-step-card">
                  <header className="lb-step-head">
                    <h3 className="lb-title-lg">{step.title}</h3>
                    <span className="material-symbols-outlined lb-step-icon" aria-hidden="true">
                      {step.icon}
                    </span>
                  </header>
                  <p className="lb-body-md">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Frosted Glass Footer */}
      <footer className="lb-footer">
        <div className="lb-container lb-footer-inner">
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span className="lb-title-md">LokaBox Smart Locker</span>
            <span className="lb-body-md">Layanan penitipan &amp; smart locker serbaguna 24 jam.</span>
          </div>

          <div className="lb-footer-links">
            <a href="#lokasi" className="lb-nav-link">
              Daftar Lokasi
            </a>
            <a href="#ukuran" className="lb-nav-link">
              Tarif Sewa
            </a>
            <a href="#cara-kerja" className="lb-nav-link">
              Panduan Akses
            </a>
            <span className="lb-mono-sm" style={{ color: "var(--lb-on-surface-variant)" }}>
              halo@lokabox.id
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
