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
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setLoading(false);
      return;
    }
    // Hydrate immediately from localStorage for fast render
    hydrateFromAccessToken();
    // Then fetch fresh user data from backend to get latest avatar/display_name
    const storedUser = localStorage.getItem("user");
    let userId: number | null = null;
    try {
      userId = storedUser ? JSON.parse(storedUser)?.id : null;
    } catch { }

    if (userId) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.118:5000/api"}/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => r.ok ? r.json() : null)
        .then((data) => {
          if (data?.id) {
            const fresh = {
              id: data.id,
              email: data.email,
              name: data.name,
              display_name: data.display_name ?? null,
              avatar: data.avatar ?? null,
              status: data.status ?? null,
              is_admin: data.is_admin ?? false,
            };
            setUser(fresh);
            try { localStorage.setItem("user", JSON.stringify(fresh)); } catch { }
          }
        })
        .catch(() => { })
        .finally(() => setLoading(false));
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

