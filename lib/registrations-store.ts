import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { escapeTelegram, type Registration } from "@/lib/registration";

const filePath = path.join(process.cwd(), "data", "registrations.ndjson");

let writeChain: Promise<void> = Promise.resolve();

export type StoredRegistration = Registration & {
  id: string;
  createdAt: string;
};

export function saveRegistration(record: StoredRegistration) {
  const run = writeChain.then(async () => {
    await mkdir(path.dirname(filePath), { recursive: true });
    await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
  });
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function notifyTelegram(record: StoredRegistration) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return "skipped" as const;
  }

  const text = [
    "<b>Новая заявка на бизнес-бранч METABOX</b>",
    "",
    `<b>ФИО:</b> ${escapeTelegram(record.name)}`,
    `<b>Телефон:</b> ${escapeTelegram(record.phone)}`,
    `<b>Telegram:</b> ${record.telegram ? `@${escapeTelegram(record.telegram)}` : "не указан"}`,
    `<b>Интерес к ИИ:</b> ${record.interest ? escapeTelegram(record.interest) : "не указан"}`,
    `<b>Время:</b> ${escapeTelegram(record.createdAt)}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Telegram responded with ${response.status}`);
  }

  return "sent" as const;
}
