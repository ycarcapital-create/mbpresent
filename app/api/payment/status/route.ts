import { confirmPayment } from "@/lib/confirm-payment";
import { clearLeadCookie } from "@/lib/lead-cookie";
import { firstQueryValue, isPaymentToken, isTransactionUid, telegramChannelUrl } from "@/lib/paypro";
import { reportLead } from "@/lib/report-lead";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 30;

function limited(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function GET(request: Request) {
  if (limited(request)) {
    return Response.json({ state: "pending" }, { status: 429 });
  }

  const url = new URL(request.url);
  const token = firstQueryValue(url.searchParams.get("token") ?? undefined);
  const uid = firstQueryValue(url.searchParams.get("uid") ?? undefined);
  if (!isPaymentToken(token) && !isTransactionUid(uid)) {
    return Response.json({ state: "failed" });
  }

  const outcome = await confirmPayment({ token, uid });
  const response =
    outcome === "paid"
      ? Response.json({
          state: "paid",
          redirect: telegramChannelUrl(),
        })
      : Response.json({ state: outcome });

  if ((outcome === "paid" || outcome === "failed") && (await reportLead(request, outcome))) {
    response.headers.append("Set-Cookie", clearLeadCookie());
  }
  return response;
}
