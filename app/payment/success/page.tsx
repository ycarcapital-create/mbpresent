import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FailedCopy, PaidWithoutChannel, PaymentPending } from "@/components/payment-pending";
import { firstQueryValue, isPaymentToken, isTransactionUid } from "@/lib/paypro";

export const instant = false;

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
  const params = await searchParams;
  if (firstQueryValue(params.done) === "paid") return <PaidWithoutChannel />;

  const tokenValue = firstQueryValue(params.token);
  const uidValue = firstQueryValue(params.uid);
  const token = isPaymentToken(tokenValue) ? tokenValue : "";
  const uid = isTransactionUid(uidValue) ? uidValue : "";

  if (firstQueryValue(params.wait) === "1") {
    return <PaymentPending token={token} uid={uid} />;
  }

  if (token || uid) {
    const query = new URLSearchParams();
    if (token) query.set("token", token);
    if (uid) query.set("uid", uid);
    redirect(`/api/payment/finish?${query.toString()}`);
  }

  return <FailedCopy />;
}
