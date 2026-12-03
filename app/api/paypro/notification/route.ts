import { notificationKeys, viewFromNotification } from "@/lib/paypro";
import { rememberPayment } from "@/lib/paypro-store";
import { webhookIsAuthentic } from "@/lib/confirm-payment";

export async function POST(request: Request) {
  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return new Response("bad request", { status: 400 });
  }

  if (raw.length > 100_000) return new Response("too large", { status: 413 });
  if (!webhookIsAuthentic(request, raw)) return new Response("unauthorized", { status: 401 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response("bad request", { status: 400 });
  }

  const view = viewFromNotification(body);
  const keys = notificationKeys(body);
  if (view && (keys.token || keys.uid)) {
    try {
      await rememberPayment(keys, view);
    } catch (error) {
      console.error("payment record failed", error instanceof Error ? error.name : "error");
      return new Response("retry", { status: 500 });
    }
  }

  return new Response("ok");
}
