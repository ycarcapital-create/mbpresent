import type { Metadata } from "next";
import { connection } from "next/server";
import { FailedCopy } from "@/components/payment-pending";

export const metadata: Metadata = {
  title: "Оплата не прошла",
  robots: { index: false, follow: false },
};

export default async function PaymentFailedPage() {
  await connection();
  return <FailedCopy />;
}
