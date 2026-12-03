import {
  assessPayment,
  basicAuthMatches,
  isPaymentToken,
  isTransactionUid,
  verifyNotificationSignature,
  viewFromCheckout,
  viewFromGateway,
  type ConfirmOutcome,
  type PaymentView,
} from "@/lib/paypro";
import { recallPayment } from "@/lib/paypro-store";

const checkoutHost = "https://checkout.paypro.by";
const gatewayHost = "https://gateway.paypro.by";

function credentials() {
  const shopId = process.env.PAYPRO_SHOP_ID?.trim() ?? "";
  const secret = process.env.PAYPRO_SECRET_KEY?.trim() ?? "";
  if (!shopId || !secret) return null;
  return { shopId, secret };
}

async function readJson(url: string, shopId: string, secret: string) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}`,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (response.status === 404) return null;
  if (!response.ok) return undefined;
  return (await response.json()) as unknown;
}

export async function queryPayPro(keys: { token: string; uid: string }): Promise<PaymentView | null | undefined> {
  const auth = credentials();
  if (!auth) return undefined;

  try {
    if (isPaymentToken(keys.token)) {
      const payload = await readJson(
        `${checkoutHost}/ctp/api/checkouts/${keys.token}`,
        auth.shopId,
        auth.secret,
      );
      if (payload) return viewFromCheckout(payload);
      if (payload === undefined) return undefined;
    }
    if (isTransactionUid(keys.uid)) {
      const payload = await readJson(
        `${gatewayHost}/transactions/${keys.uid}`,
        auth.shopId,
        auth.secret,
      );
      if (payload) return viewFromGateway(payload);
      if (payload === undefined) return undefined;
    }
  } catch (error) {
    console.error("paypro status query failed", error instanceof Error ? error.name : "error");
    return undefined;
  }

  return null;
}

export async function confirmPayment(keys: { token: string; uid: string }): Promise<ConfirmOutcome> {
  const token = isPaymentToken(keys.token) ? keys.token : "";
  const uid = isTransactionUid(keys.uid) ? keys.uid : "";
  if (!token && !uid) return "failed";

  const remote = await queryPayPro({ token, uid });
  if (remote) {
    const outcome = assessPayment(remote);
    if (outcome !== "pending") return outcome;
  }

  const stored = await recallPayment({ token, uid });
  if (stored) return stored.outcome;
  if (remote === null && !stored) return "pending";
  return "pending";
}

export function webhookIsAuthentic(request: Request, rawBody: string) {
  const publicKey = process.env.PAYPRO_PUBLIC_KEY?.trim() ?? "";
  const signature = request.headers.get("content-signature") ?? "";
  if (publicKey) return verifyNotificationSignature(rawBody, signature, publicKey);

  const shopId = process.env.PAYPRO_SHOP_ID?.trim() ?? "";
  const secret = process.env.PAYPRO_SECRET_KEY?.trim() ?? "";
  if (!shopId || !secret) return false;
  return basicAuthMatches(request.headers.get("authorization"), shopId, secret);
}

