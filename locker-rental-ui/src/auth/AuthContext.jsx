import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = sedang dicek

  useEffect(() => {
    api("/me").then(setUser).catch(() => setUser(null));
  }, []);

  async function authenticate(path, body) {
    await api(path, { method: "POST", body });
    setUser(await api("/me"));
  }

  const value = {
    user,
    login: (body) => authenticate("/login", body),
    register: (body) => authenticate("/register", body),
    async logout() {
      await api("/logout", { method: "POST" });
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}