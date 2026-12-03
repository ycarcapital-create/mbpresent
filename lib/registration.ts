export type RegistrationInput = {
  name?: unknown;
  phone?: unknown;
  telegram?: unknown;
  interest?: unknown;
  consent?: unknown;
  website?: unknown;
};

export type Registration = {
  name: string;
  phone: string;
  telegram: string;
  interest: string;
};

export type FieldErrors = Partial<
  Record<"name" | "phone" | "telegram" | "interest" | "consent", string>
>;

export function normalizeTelegram(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\/(t\.me|telegram\.me)\//i, "")
    .replace(/^@+/, "")
    .split(/[/?#]/)[0]
    .trim();
}

export function validateRegistration(
  input: RegistrationInput,
):
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: Registration }
  | { ok: false; errors: FieldErrors } {
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: true, honeypot: true };
  }

  const errors: FieldErrors = {};
  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const telegram =
    typeof input.telegram === "string" ? normalizeTelegram(input.telegram) : "";
  const interest =
    typeof input.interest === "string" ? input.interest.trim().replace(/\s+/g, " ") : "";

  const nameParts = name.split(" ").filter(Boolean);
  if (nameParts.length < 2 || name.length > 80 || !/\p{L}/u.test(name)) {
    errors.name = "Напишите имя и фамилию";
  }

  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d][\d\s()-]{6,22}$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Укажите номер телефона";
  }

  if (!/^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(telegram)) {
    errors.telegram = "Укажите юзернейм Telegram, например kirill";
  }

  if (interest.length < 10 || interest.length > 800) {
    errors.interest = "Коротко расскажите об интересе к ИИ — хотя бы пару фраз";
  }

  if (input.consent !== true) {
    errors.consent = "Нужно согласие, чтобы мы написали вам в Telegram";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    honeypot: false,
    value: { name, phone, telegram, interest },
  };
}

export function escapeTelegram(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
