import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./AuthPages.css";

export default function Register() {
  const { register } = useAuth();
  const { state } = useLocation();

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (field) => (e) =>
    setValues((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setFailure("");
    setBusy(true);
    try {
      await register(values);
    } catch (error) {
      setErrors(error.errors ?? {});
      setFailure(error.message || "Gagal membuat akun. Periksa kembali data Anda.");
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
            <h1 className="lba-title">Buat Akun Baru</h1>
            <p className="lba-subtitle">
              Daftar dalam 1 menit untuk menyewa smart locker di berbagai titik hub tanpa antre.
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
              <span className="lba-label">Nama lengkap</span>
              <div className="lba-input-wrap">
                <span className="lba-input-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">person</span>
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={60}
                  autoComplete="name"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={update("name")}
                  placeholder="Nama sesuai KTP / profil"
                  className="lba-input"
                />
              </div>
              {errors.name && (
                <small className="lba-field-error" role="alert">
                  {errors.name[0]}
                </small>
              )}
            </label>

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
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={update("email")}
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
              <label className="lba-field">
                <span className="lba-label">Nomor WhatsApp</span>
                <div className="lba-input-wrap">
                  <span className="lba-input-icon" aria-hidden="true">
                    <span className="material-symbols-outlined">call</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={update("phone")}
                    placeholder="0812-3456-7890"
                    className="lba-input"
                  />
                </div>
              </label>
              {errors.phone ? (
                <small className="lba-field-error" role="alert">
                  {errors.phone[0]}
                </small>
              ) : (
                <span className="lba-helper">
                  Digunakan untuk mengirim PIN darurat &amp; notifikasi durasi sewa.
                </span>
              )}
            </div>

            <div className="lba-field">
              <label htmlFor="register-password" className="lba-label">
                Kata sandi
              </label>
              <div className="lba-input-wrap">
                <span className="lba-input-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">lock</span>
                </span>
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={values.password}
                  aria-invalid={Boolean(errors.password)}
                  onChange={update("password")}
                  placeholder="Minimal 8 karakter"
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

            <div className="lba-field">
              <label htmlFor="register-password-confirm" className="lba-label">
                Ulangi kata sandi
              </label>
              <div className="lba-input-wrap">
                <span className="lba-input-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">lock_reset</span>
                </span>
                <input
                  id="register-password-confirm"
                  type={showConfirm ? "text" : "password"}
                  name="password_confirmation"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={values.password_confirmation}
                  aria-invalid={Boolean(errors.password_confirmation)}
                  onChange={update("password_confirmation")}
                  placeholder="Ketik ulang kata sandi"
                  className="lba-input lba-input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((s) => !s)}
                  aria-label={
                    showConfirm
                      ? "Sembunyikan konfirmasi kata sandi"
                      : "Tampilkan konfirmasi kata sandi"
                  }
                  className="lba-eye-btn"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {showConfirm ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
              {errors.password_confirmation && (
                <small className="lba-field-error" role="alert">
                  {errors.password_confirmation[0]}
                </small>
              )}
            </div>

            <label className="lba-checkbox-label">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="lba-checkbox"
              />
              <span className="lba-subtitle">
                Saya menyetujui syarat layanan dan kebijakan privasi LokaBox.
              </span>
            </label>

            <button type="submit" disabled={busy} className="lba-btn-primary">
              {busy ? "Memproses..." : "Buat Akun LokaBox"}
            </button>
          </form>

          <div className="lba-divider">
            <span className="lba-divider-line" />
            <span className="lba-divider-text">atau</span>
            <span className="lba-divider-line" />
          </div>

          <p className="lba-switch-text">
            Sudah memiliki akun?{" "}
            <Link to="/login" state={state} className="lba-link">
              Masuk di sini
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
