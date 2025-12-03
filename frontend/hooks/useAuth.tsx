"use client";
import { createContext, useContext, useEffect, useState } from "react";
import API, { setAuthToken } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    const t = localStorage.getItem("token");
    const u = localStorage.getItem("user");

    if (t) {
      setToken(t);
      setAuthToken(t);
    }
    if (u && u !== "undefined" && u !== "null") {
      try {
        setUser(JSON.parse(u));
      } catch {
        // bad value in storage; reset
        localStorage.removeItem("user");
      }
    }
    setReady(true);
  }, []);

  async function login(email: string, password: string) {
    const res = await API.post("/auth/login", { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setAuthToken(res.data.token);
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthToken(undefined);
    try {
      queryClient.clear();
    } catch {}
    if (typeof window !== "undefined") {
      // Fallback hard navigation to ensure UI updates across routes
      window.location.assign("/login");
    }
  }

  return (
    <AuthContext.Provider value={{ user, token, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
