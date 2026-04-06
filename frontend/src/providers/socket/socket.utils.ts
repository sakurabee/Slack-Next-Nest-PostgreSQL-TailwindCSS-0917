export function socketBaseUrl(): string {
    const explicit = process.env.NEXT_PUBLIC_SOCKET_URL;
    if (explicit) return explicit;
    const rawApi = process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.118:5000";
    return rawApi.replace(/\/api\/?$/, "");
}

export function forceLogout(reason: string) {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    localStorage.removeItem("currentWorkspaceId");
    window.location.href = `/auth/login?reason=${reason}`;
}
