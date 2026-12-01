import { Link, useLocation } from "react-router-dom";
import AuthForm from "../../components/AuthForm";
import { useAuth } from "../../auth/AuthContext";

const FIELDS = [
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
];

export default function Login() {
  const { login } = useAuth();
  const { state } = useLocation();
  return (
    <AuthForm
      title="Login" submitLabel="Masuk" fields={FIELDS} onSubmit={login}
      footer={<>Belum punya akun? <Link to="/register" state={state}>Register</Link></>}
    />
  );
}