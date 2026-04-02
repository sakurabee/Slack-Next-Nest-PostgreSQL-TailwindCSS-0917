"use client";

import { createContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type User = {
  id: string | number;
  email: string;
  name?: string;
  display_name?: string | null;
  avatar?: string | null;
  status?: string | null;
  is_admin?: boolean;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  /** Merge into session user and persist `localStorage.user` (e.g. status from menu). */
  setSessionUser: (partial: Partial<User>) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  const hydrateFromAccessToken = () => {
    const accessToken = localStorage.getItem("accessToken");
    const storedUser = localStorage.getItem("user");
    if (accessToken && storedUser) {
      try {
        setUser(JSON.parse(storedUser) as User);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  };

  // Fetch user from token
  const fetchUser = async (token: string) => {
    try {
      const res = await fetch("/api/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      setUser(data.user);
      // Persist so hydrateFromAccessToken works on next load
      try { localStorage.setItem("user", JSON.stringify(data.user)); } catch { /* ignore */ }
    } catch (err) {
      console.error(err);
      // Only clear session on explicit 401 — not on network errors
    } finally {
      setLoading(false);
    }
  };
  // Login function
  const login = async (token: string) => {
    localStorage.setItem("accessToken", token);
    await fetchUser(token);
  };
  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setUser(null);
  };

  const setSessionUser = (partial: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem("user", JSON.stringify(next));
      } catch {
        /* ignore quota */
      }
      return next;
    });
  };

  // On mount: check token
  useEffect(() => {
    if (hydrateFromAccessToken()) {
      setLoading(false);
      return;
    }

    const token = localStorage.getItem("accessToken");
    if (token) {
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  // Login/register store accessToken + user in localStorage but do not call AuthContext;
  // re-hydrate on navigation so sender_id is available for sockets.
  useEffect(() => {
    if (!user) {
      hydrateFromAccessToken();
    }
  }, [pathname, user]);

  return (

    <AuthContext.Provider value={{ user, loading, login, logout, setSessionUser }}>
      {children}
    </AuthContext.Provider>

  );
};

