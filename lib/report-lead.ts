import { leadFromCookieHeader } from "@/lib/lead-cookie";
import { notifyPayment } from "@/lib/registrations-store";

export async function reportLead(request: Request, outcome: "paid" | "failed") {
  const lead = leadFromCookieHeader(request.headers.get("cookie"));
  if (!lead) return false;
  try {
    const result = await notifyPayment(
      { ...lead, createdAt: new Date().toISOString() },
      outcome,
    );
    return result === "sent";
  } catch (error) {
    console.error("payment telegram failed", error instanceof Error ? error.name : "error");
    return false;
  }
}
