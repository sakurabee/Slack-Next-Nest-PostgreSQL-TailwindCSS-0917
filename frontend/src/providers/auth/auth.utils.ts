import { User } from "./auth.types";

export function hydrateFromStorage(): User | null {
    const accessToken = localStorage.getItem("accessToken");
    const storedUser = localStorage.getItem("user");
    if (!accessToken || !storedUser) return null;
    try {
        return JSON.parse(storedUser) as User;
    } catch {
        return null;
    }
}

export function persistUser(user: User) {
    try {
        localStorage.setItem("user", JSON.stringify(user));
    } catch { /* ignore quota */ }
}

export function clearSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
}

export async function fetchUserFromApi(token: string): Promise<User | null> {
    const res = await fetch("/api/", {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch user");
    const data = await res.json();
    return data.user as User;
}

export async function fetchFreshUser(userId: number, token: string): Promise<User | null> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.122:5000/api";
    const r = await fetch(`${apiUrl}/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!r.ok) return null;
    const data = await r.json();
    if (!data?.id) return null;
    return {
        id: data.id, email: data.email, name: data.name,
        display_name: data.display_name ?? null, avatar: data.avatar ?? null,
        status: data.status ?? null, is_admin: data.is_admin ?? false,
    };
}
