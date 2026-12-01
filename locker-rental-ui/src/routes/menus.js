export const USER_MENU = [
  { path: "", label: "Dashboard" },
  { path: "cari", label: "Cari locker" },
  { path: "pembayaran", label: "Pembayaran" },
  { path: "aktif", label: "Sedang disewa" },
  { path: "riwayat", label: "Riwayat" },
  { path: "profil", label: "Profil akun" },
];

export const ADMIN_MENU = [
  { path: "", label: "Dashboard" },
  { path: "pengguna", label: "Pengguna" },
  { path: "lokasi", label: "Lokasi" },
  { path: "locker", label: "Locker" },
  { path: "penyewaan", label: "Penyewaan" },
  { path: "pembayaran", label: "Pembayaran" },
  { path: "laporan", label: "Laporan transaksi" },
  { path: "profil", label: "Profil akun" },
];

export const homeFor = (role) => (role === "admin" ? "/admin" : "/dashboard");