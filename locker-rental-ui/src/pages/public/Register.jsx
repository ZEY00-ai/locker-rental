import { Link, useLocation } from "react-router-dom";
import AuthForm from "../../components/AuthForm";
import { useAuth } from "../../auth/AuthContext";

const FIELDS = [
  { name: "name", label: "Nama", autoComplete: "name", maxLength: 60 },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Nomor HP", type: "tel", autoComplete: "tel" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8 },
  { name: "password_confirmation", label: "Ulangi password", type: "password", autoComplete: "new-password", minLength: 8 },
];

export default function Register() {
  const { register } = useAuth();
  const { state } = useLocation();
  return (
    <AuthForm
      title="Register" submitLabel="Buat akun" fields={FIELDS} onSubmit={register}
      footer={<>Sudah punya akun? <Link to="/login" state={state}>Login</Link></>}
    />
  );
}