import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { FailedCopy, PaidWithoutChannel, PaymentPending } from "@/components/payment-pending";
import { confirmPayment } from "@/lib/confirm-payment";
import { firstQueryValue, isPaymentToken, isTransactionUid, telegramChannelUrl } from "@/lib/paypro";

export const metadata: Metadata = {
  title: "Оплата бизнес-бранча",
  robots: { index: false, follow: false },
};

type Search = Record<string, string | string[] | undefined>;

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  await connection();
  const params = await searchParams;
  const tokenValue = firstQueryValue(params.token);
  const uidValue = firstQueryValue(params.uid);
  const token = isPaymentToken(tokenValue) ? tokenValue : "";
  const uid = isTransactionUid(uidValue) ? uidValue : "";
  const outcome = await confirmPayment({ token, uid });

  if (outcome === "paid") {
    const channel = telegramChannelUrl();
    if (channel) redirect(channel);
    return <PaidWithoutChannel />;
  }

  if (outcome === "failed") return <FailedCopy />;

  return <PaymentPending token={token} uid={uid} />;
}
