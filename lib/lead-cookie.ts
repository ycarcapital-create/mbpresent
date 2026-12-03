import { createHmac, timingSafeEqual } from "node:crypto";
import type { Registration } from "@/lib/registration";

export const leadCookieName = "mb_lead";

export type Lead = Registration & { id: string };

function secret() {
  return process.env.PAYPRO_SECRET_KEY || process.env.TELEGRAM_BOT_TOKEN || "mb-local";
}

function sign(body: string) {
  return createHmac("sha256", secret()).update(body).digest("base64url");
}

export function sealLead(lead: Lead) {
  const body = Buffer.from(JSON.stringify(lead), "utf8").toString("base64url");
  return `${body}.${sign(body)}`;
}

export function openLead(value: string | undefined | null): Lead | null {
  if (!value) return null;
  const splitAt = value.lastIndexOf(".");
  if (splitAt <= 0) return null;
  const body = value.slice(0, splitAt);
  const signature = value.slice(splitAt + 1);
  const expected = sign(body);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Partial<Lead>;
    if (!parsed.id || !parsed.name || !parsed.phone) return null;
    return {
      id: parsed.id,
      name: parsed.name,
      phone: parsed.phone,
      telegram: parsed.telegram ?? "",
      interest: parsed.interest ?? "",
    };
  } catch {
    return null;
  }
}

export function leadFromCookieHeader(header: string | null) {
  if (!header) return null;
  const part = header
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${leadCookieName}=`));
  if (!part) return null;
  return openLead(decodeURIComponent(part.slice(leadCookieName.length + 1)));
}

export function clearLeadCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${leadCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}
