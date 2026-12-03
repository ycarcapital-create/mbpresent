import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { confirmPayment } from "@/lib/confirm-payment";
import { leadCookieName } from "@/lib/lead-cookie";
import { isPaymentToken, isTransactionUid, telegramChannelUrl } from "@/lib/paypro";
import { reportLead } from "@/lib/report-lead";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  const uid = url.searchParams.get("uid") ?? "";
  const safeToken = isPaymentToken(token) ? token : "";
  const safeUid = isTransactionUid(uid) ? uid : "";
  const fallbackFailed = url.searchParams.get("fallback") === "failed";

  let outcome = safeToken || safeUid ? await confirmPayment({ token: safeToken, uid: safeUid }) : "pending";
  if (fallbackFailed && outcome !== "paid") outcome = "failed";

  if (outcome === "pending") {
    const wait = new URL("/payment/success", url.origin);
    wait.searchParams.set("wait", "1");
    if (safeToken) wait.searchParams.set("token", safeToken);
    if (safeUid) wait.searchParams.set("uid", safeUid);
    return NextResponse.redirect(wait);
  }

  if (await reportLead(request, outcome)) {
    const jar = await cookies();
    jar.delete(leadCookieName);
  }

  if (outcome === "paid") {
    const channel = telegramChannelUrl();
    if (channel) return NextResponse.redirect(channel);
    return NextResponse.redirect(new URL("/payment/success?done=paid", url.origin));
  }

  return NextResponse.redirect(new URL("/payment/failed?done=1", url.origin));
}
