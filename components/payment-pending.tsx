"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { paymentUrl } from "@/lib/paypro";

export function PaymentPending({ token, uid }: { token: string; uid: string }) {
  const [phase, setPhase] = useState<"waiting" | "paid" | "failed" | "unconfirmed">("waiting");

  useEffect(() => {
    let stopped = false;
    let attempts = 0;

    async function check() {
      attempts += 1;
      try {
        const params = new URLSearchParams();
        if (token) params.set("token", token);
        if (uid) params.set("uid", uid);
        const response = await fetch(`/api/payment/status?${params.toString()}`, { cache: "no-store" });
        const data = (await response.json()) as { state?: string; redirect?: string | null };
        if (stopped) return;
        if (data.state === "paid" && data.redirect) {
          window.location.assign(data.redirect);
          return;
        }
        if (data.state === "paid") {
          setPhase("paid");
          return;
        }
        if (data.state === "failed") {
          setPhase("failed");
          return;
        }
      } catch {
        if (stopped) return;
      }
      if (attempts >= 8) {
        setPhase("unconfirmed");
        return;
      }
      window.setTimeout(() => {
        if (!stopped) void check();
      }, 2000);
    }

    void check();
    return () => {
      stopped = true;
    };
  }, [token, uid]);

  if (phase === "paid") {
    return (
      <PaymentShell title="Оплата подтверждена">
        <p>
          Банк подтвердил оплату 25 BYN. Ссылка на Telegram-канал ещё не подключена: обновите
          эту страницу чуть позже, канал откроется сам.
        </p>
      </PaymentShell>
    );
  }

  if (phase === "failed") {
    return <FailedCopy />;
  }

  if (phase === "unconfirmed") {
    return (
      <PaymentShell title="Оплата ещё не подтверждена">
        <p>
          PayPro не подтвердил успешную оплату, поэтому канал не открывается. Если деньги
          списались, подождите минуту и обновите страницу. Без подтверждения банка ссылка на
          канал не выдаётся.
        </p>
        <PayAgain />
      </PaymentShell>
    );
  }

  return (
    <PaymentShell title="Проверяем оплату">
      <p>Сверяем платёж с PayPro. Канал откроется только если банк подтвердил оплату 25 BYN.</p>
    </PaymentShell>
  );
}

export function FailedCopy() {
  return (
    <PaymentShell title="Оплата не прошла">
      <p>
        Банк не подтвердил оплату, деньги за место не считаются принятыми. Можно попробовать
        ещё раз. Telegram-канал после неудачной оплаты не открывается.
      </p>
      <PayAgain />
    </PaymentShell>
  );
}

export function PaidWithoutChannel() {
  return (
    <PaymentShell title="Оплата подтверждена">
      <p>
        Банк подтвердил оплату 25 BYN. Ссылка на Telegram-канал ещё не подключена: обновите
        эту страницу чуть позже, канал откроется сам.
      </p>
    </PaymentShell>
  );
}

function PayAgain() {
  return (
    <div className="mt-6 flex flex-col gap-3">
      <a
        href={paymentUrl}
        className="inline-flex h-12 items-center justify-center rounded-full bg-[#0d1117] px-6 text-base font-medium text-white"
      >
        Повторить оплату 25 BYN
      </a>
      <Link href="/#register" className="text-center text-sm underline underline-offset-4">
        Вернуться к заявке
      </Link>
    </div>
  );
}

function PaymentShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-lg items-center px-4 py-24">
      <section className="w-full rounded-[28px] border border-border bg-card p-6 md:p-8">
        <p className="text-sm text-ice">Бизнес-бранч METABOX</p>
        <h1 className="mt-3 text-3xl">{title}</h1>
        <div className="mt-4 space-y-3 text-base leading-7 text-muted-foreground">{children}</div>
      </section>
    </main>
  );
}
