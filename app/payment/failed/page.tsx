import type { Metadata } from "next";
import { FailedCopy } from "@/components/payment-pending";

export const metadata: Metadata = {
  title: "Оплата не прошла",
  robots: { index: false, follow: false },
};

export default function PaymentFailedPage() {
  return <FailedCopy />;
}
