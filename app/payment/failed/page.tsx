import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FailedCopy } from "@/components/payment-pending";
import { firstQueryValue, isPaymentToken, isTransactionUid } from "@/lib/paypro";

export const instant = false;

export const metadata: Metadata = {
  title: "Оплата не прошла",
  robots: { index: false, follow: false },
};

type Search = Record<string, string | string[] | undefined>;

export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  if (firstQueryValue(params.done) === "1") return <FailedCopy />;

  const tokenValue = firstQueryValue(params.token);
  const uidValue = firstQueryValue(params.uid);
  const token = isPaymentToken(tokenValue) ? tokenValue : "";
  const uid = isTransactionUid(uidValue) ? uidValue : "";
  const query = new URLSearchParams({ fallback: "failed" });
  if (token) query.set("token", token);
  if (uid) query.set("uid", uid);
  redirect(`/api/payment/finish?${query.toString()}`);
}
