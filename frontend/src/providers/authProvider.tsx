"use client";

import { createContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { User, AuthContextType } from "./auth/auth.types";
import { hydrateFromStorage, persistUser, clearSession, fetchUserFromApi, fetchFreshUser } from "./auth/auth.utils";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  const login = async (token: string) => {
    localStorage.setItem("accessToken", token);
    try {
      const fetched = await fetchUserFromApi(token);
      if (fetched) { setUser(fetched); persistUser(fetched); }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const logout = () => { clearSession(); setUser(null); };

  const setSessionUser = (partial: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      persistUser(next);
      return next;
    });
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) { setLoading(false); return; }
    const hydrated = hydrateFromStorage();
    if (hydrated) setUser(hydrated);
    const userId = hydrated?.id ? Number(hydrated.id) : null;
    if (!userId) { setLoading(false); return; }
    fetchFreshUser(userId, token)
      .then((fresh) => { if (fresh) { setUser(fresh); persistUser(fresh); } })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) {
      const hydrated = hydrateFromStorage();
      if (hydrated) setUser(hydrated);
    }
  }, [pathname, user]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setSessionUser }}>
      {children}
    </AuthContext.Provider>
  );
};
