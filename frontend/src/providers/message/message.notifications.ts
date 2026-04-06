export function fireDesktopNotification(title: string, body: string, targetUrl?: string) {
    if (typeof window === "undefined") return;
    if (Notification.permission !== "granted") return;
    const n = new Notification(title, { body, icon: "/auth/slack_rgb.png" });
    if (targetUrl) {
        n.onclick = () => {
            window.focus();
            window.dispatchEvent(new CustomEvent("notification-navigate", { detail: { url: targetUrl } }));
            n.close();
        };
    }
}

export function requestNotificationPermission() {
    if (typeof window === "undefined") return;
    if (Notification.permission === "default") Notification.requestPermission();
}
