"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { paymentUrl } from "@/lib/paypro";
import type { FieldErrors } from "@/lib/registration";

const fieldClass = "h-12 rounded-2xl px-4 text-base md:text-base";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [telegram, setTelegram] = useState("");
  const [interest, setInterest] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "done") {
      successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, telegram, interest, consent, website }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Проверьте поля и отправьте заявку ещё раз");
        setStatus("error");
        return;
      }

      setStatus("done");
    } catch {
      setMessage("Сеть не ответила. Проверьте соединение и попробуйте ещё раз.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div ref={successRef} className="rounded-[28px] border border-border bg-card p-6 md:p-8" role="status">
        <p className="font-heading text-3xl text-foreground">Заявка принята</p>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Осталось оплатить 25 BYN. После успешной оплаты банк вернёт вас на сайт, и только тогда
          откроется Telegram-канал с площадкой и временем.
        </p>
        <a
          href={paymentUrl}
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0d1117] px-6 text-base font-medium text-white"
        >
          Оплатить 25 BYN
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] border border-border bg-card p-6 md:p-8" noValidate>
      <div className="grid gap-5">
        <Field label="ФИО" htmlFor="name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Имя и фамилия"
            aria-invalid={Boolean(errors.name)}
            className={fieldClass}
            required
          />
        </Field>
        <Field label="Номер телефона" htmlFor="phone" error={errors.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+375 29 000 00 00"
            aria-invalid={Boolean(errors.phone)}
            className={fieldClass}
            required
          />
        </Field>
        <Field label="Юзернейм Telegram" htmlFor="telegram" error={errors.telegram}>
          <Input
            id="telegram"
            name="telegram"
            autoComplete="off"
            value={telegram}
            onChange={(event) => setTelegram(event.target.value)}
            placeholder="@username"
            aria-invalid={Boolean(errors.telegram)}
            className={fieldClass}
            required
          />
        </Field>
        <Field label="Расскажите о своём интересе к ИИ" htmlFor="interest" error={errors.interest}>
          <Textarea
            id="interest"
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            placeholder="Например: хочу собирать визуал для клиентов и понять, с какого продукта начать"
            aria-invalid={Boolean(errors.interest)}
            className="min-h-32 rounded-2xl px-4 py-3 text-base md:text-base"
            required
          />
        </Field>
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Сайт</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <div>
          <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1 size-4 accent-foreground"
              required
            />
            <span>Соглашаюсь, что организаторы напишут мне в Telegram по этой заявке.</span>
          </label>
          {errors.consent ? <p className="mt-2 text-sm text-destructive">{errors.consent}</p> : null}
        </div>
        {message ? (
          <p className="text-sm text-destructive" role="alert">
            {message}
          </p>
        ) : null}
        <Button type="submit" disabled={status === "sending"} className="h-12 rounded-full text-base">
          {status === "sending" ? "Отправляем…" : "Перейти к оплате 25 BYN"}
        </Button>
        <p className="text-sm leading-6 text-muted-foreground">
          Сначала заявка, затем оплата на странице PayPro. Канал откроется только после
          подтверждённой оплаты.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
