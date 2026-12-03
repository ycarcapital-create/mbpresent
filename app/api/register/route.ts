import { validateRegistration, type RegistrationInput } from "@/lib/registration";
import { notifyTelegram, saveRegistration } from "@/lib/registrations-store";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 8;

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  if (limited(clientKey(request))) {
    return Response.json(
      { ok: false, message: "Слишком много попыток. Подождите несколько минут и отправьте заявку ещё раз." },
      { status: 429 },
    );
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return Response.json({ ok: false, message: "Не удалось прочитать заявку" }, { status: 400 });
  }

  if (raw.length > 20_000) {
    return Response.json({ ok: false, message: "Заявка слишком длинная" }, { status: 413 });
  }

  let body: RegistrationInput;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("not an object");
    }
    body = parsed;
  } catch {
    return Response.json({ ok: false, message: "Не удалось прочитать заявку" }, { status: 400 });
  }

  const result = validateRegistration(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 400 });
  }
  if (result.honeypot) {
    return Response.json({ ok: true, notified: false });
  }

  const record = {
    ...result.value,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  let saved = false;
  try {
    await saveRegistration(record);
    saved = true;
  } catch (error) {
    console.error("registration save failed", error instanceof Error ? error.name : "error");
  }

  let notified: "sent" | "skipped" | "failed" = "skipped";
  try {
    notified = await notifyTelegram(record);
  } catch (error) {
    notified = "failed";
    console.error("telegram notify failed", error instanceof Error ? error.message : "error");
  }

  if (!saved && notified !== "sent") {
    return Response.json(
      {
        ok: false,
        message: "Не удалось отправить заявку. Напишите на info@mbstart.com — запишем вас вручную.",
      },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, notified: notified === "sent" });
}
