import { createContext, useContext, useState } from "react";
import api from "./api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("js_user");
    return saved ? JSON.parse(saved) : null;
  });

  function saveSession(data) {
    localStorage.setItem("js_token", data.token);
    localStorage.setItem("js_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function login(email, password) {
    const res = await api.post("/api/auth/login", { email, password });
    saveSession(res.data);
    return res.data.user;
  }

  async function register(fullName, email, password, phone, wardNumber, address) {
    const res = await api.post("/api/auth/register", { fullName, email, password, phone, wardNumber, address });
    saveSession(res.data);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem("js_token");
    localStorage.removeItem("js_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function homePathFor(role) {
  if (role === "Admin") return "/admin";
  if (role === "Staff") return "/staff";
  return "/app";
}
