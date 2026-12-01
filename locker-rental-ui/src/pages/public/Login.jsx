import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./AuthPages.css";

export default function Login() {
  const { login } = useAuth();
  const { state } = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setFailure("");
    setBusy(true);
    try {
      await login({ email, password });
    } catch (error) {
      setErrors(error.errors ?? {});
      setFailure(error.message || "Gagal masuk. Periksa kembali data Anda.");
      setBusy(false);
    }
  }

  return (
    <div className="lokabox-auth">
      <div aria-hidden="true" className="lba-backdrop">
        <div className="lba-orb lba-orb-1" />
        <div className="lba-orb lba-orb-2" />
        <div className="lba-orb lba-orb-3" />
      </div>

      <header className="lba-header">
        <Link to="/" className="lba-brand">
          <span className="lba-brand-icon" aria-hidden="true">
            <span className="material-symbols-outlined">lock_open_right</span>
          </span>
          <span className="lba-brand-text">
            <span className="lba-brand-title">LokaBox</span>
            <span className="lba-brand-sub">Smart Locker</span>
          </span>
        </Link>

        <Link to="/" className="lba-back-link">
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
          <span>Kembali ke Beranda</span>
        </Link>
      </header>

      <main className="lba-main">
        <div className="lba-card">
          <div className="lba-card-head">
            <h1 className="lba-title">Masuk ke Akun</h1>
            <p className="lba-subtitle">
              Akses kode QR, pantau durasi sewa aktif, dan buka locker Anda lebih cepat.
            </p>
          </div>

          <form className="lba-form" onSubmit={handleSubmit}>
            {failure && (
              <div className="lba-alert" role="alert">
                <span className="material-symbols-outlined" aria-hidden="true">
                  error
                </span>
                <span>{failure}</span>
              </div>
            )}

            <label className="lba-field">
              <span className="lba-label">Email</span>
              <div className="lba-input-wrap">
                <span className="lba-input-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">mail</span>
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="lba-input"
                />
              </div>
              {errors.email && (
                <small className="lba-field-error" role="alert">
                  {errors.email[0]}
                </small>
              )}
            </label>

            <div className="lba-field">
              <label htmlFor="login-password" className="lba-label">
                Kata sandi
              </label>
              <div className="lba-input-wrap">
                <span className="lba-input-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">lock</span>
                </span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  aria-invalid={Boolean(errors.password)}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="lba-input lba-input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="lba-eye-btn"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
              {errors.password && (
                <small className="lba-field-error" role="alert">
                  {errors.password[0]}
                </small>
              )}
            </div>

            <button type="submit" disabled={busy} className="lba-btn-primary">
              {busy ? "Memproses..." : "Masuk ke LokaBox"}
            </button>
          </form>

          <div className="lba-divider">
            <span className="lba-divider-line" />
            <span className="lba-divider-text">atau</span>
            <span className="lba-divider-line" />
          </div>

          <p className="lba-switch-text">
            Belum punya akun LokaBox?{" "}
            <Link to="/register" state={state} className="lba-link">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </main>

      <footer className="lba-footer">
        <span className="lba-helper">© 2026 LokaBox Smart Locker</span>
        <span className="lba-mono-sm">halo@lokabox.id</span>
      </footer>
    </div>
  );
}
