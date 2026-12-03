export function telegramCommunityUrl() {
  const raw = process.env.TELEGRAM_CHANNEL_URL?.trim() ?? "";
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (host !== "t.me" && host !== "telegram.me") return null;
    if (url.pathname === "/" || url.pathname === "") return null;
    return url.toString();
  } catch {
    return null;
  }
}
