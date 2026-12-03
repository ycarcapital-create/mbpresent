import { createVerify, timingSafeEqual } from "node:crypto";

export const paymentUrl =
  "https://checkout.paypro.by/v2/confirm_order/prd_0461542b77e6b088/228";

export const expectedAmount = 2500;
export const expectedCurrency = "BYN";

const tokenPattern = /^[a-f0-9]{32,128}$/i;
const uidPattern = /^[0-9]{1,12}-[a-f0-9]{6,40}$/i;

export type PaymentView = {
  status?: unknown;
  amount?: unknown;
  currency?: unknown;
  description?: unknown;
  test?: unknown;
  type?: unknown;
  finished?: unknown;
  expired?: unknown;
  paymentStatus?: unknown;
};

export type ConfirmOutcome = "paid" | "failed" | "pending";

export function firstQueryValue(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === "string" ? raw.trim() : "";
}

export function isPaymentToken(value: string) {
  return tokenPattern.test(value);
}

export function isTransactionUid(value: string) {
  return uidPattern.test(value);
}

export function telegramChannelUrl() {
  const raw = process.env.TELEGRAM_CHANNEL_URL?.trim() ?? "";
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (host !== "t.me" && host !== "telegram.me") return null;
    if (url.pathname === "/" || url.pathname === "") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function amountMatches(value: unknown) {
  if (typeof value === "number") return value === expectedAmount;
  if (typeof value === "string" && value.trim() !== "") return Number(value) === expectedAmount;
  return false;
}

function textOf(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function assessPayment(view: PaymentView): ConfirmOutcome {
  const status = textOf(view.status);
  const paymentStatus = textOf(view.paymentStatus);
  const failedStatuses = new Set(["failed", "error", "expired", "declined", "deleted"]);

  if (view.expired === true || failedStatuses.has(status) || failedStatuses.has(paymentStatus)) {
    return "failed";
  }

  if (status !== "successful") return "pending";
  if (paymentStatus && paymentStatus !== "successful") return "pending";
  if (view.finished === false) return "pending";
  if (view.test === true) return "failed";
  if (!amountMatches(view.amount)) return "failed";
  if (textOf(view.currency) !== expectedCurrency.toLowerCase()) return "failed";

  const type = textOf(view.type);
  if (type && type !== "payment") return "failed";

  const description = textOf(view.description);
  const aboutEvent =
    !description ||
    ["бранч", "19.12", "обучен", "metabox", "нейросет"].some((part) => description.includes(part));
  if (!aboutEvent) return "failed";

  return "paid";
}

export function viewFromCheckout(payload: unknown): PaymentView | null {
  const root = asRecord(payload);
  const checkout = asRecord(root?.checkout) ?? root;
  if (!checkout) return null;
  const order = asRecord(checkout.order);
  const gateway = asRecord(checkout.gateway_response);
  const payment = asRecord(gateway?.payment) ?? asRecord(gateway?.authorization);
  return {
    status: checkout.status,
    amount: order?.amount,
    currency: order?.currency,
    description: order?.description,
    test: checkout.test,
    type: checkout.transaction_type,
    finished: checkout.finished,
    expired: checkout.expired,
    paymentStatus: payment?.status,
  };
}

export function viewFromGateway(payload: unknown): PaymentView | null {
  const root = asRecord(payload);
  if (!root) return null;
  const list = Array.isArray(root.transactions) ? root.transactions : null;
  const transaction =
    asRecord(root.transaction) ?? asRecord(list?.[0]) ?? (root.uid ? root : null);
  if (!transaction) return null;
  const payment = asRecord(transaction.payment);
  return {
    status: transaction.status,
    amount: transaction.amount,
    currency: transaction.currency,
    description: transaction.description,
    test: transaction.test,
    type: transaction.type,
    finished: true,
    expired: false,
    paymentStatus: payment?.status,
  };
}

export function viewFromNotification(payload: unknown): PaymentView | null {
  const root = asRecord(payload);
  if (!root) return null;
  if (root.transaction || root.transactions || root.uid) return viewFromGateway(payload);
  return viewFromCheckout(payload);
}

export function notificationKeys(payload: unknown) {
  const root = asRecord(payload);
  const transaction = asRecord(root?.transaction);
  const token = textOf(root?.token) || textOf(transaction?.token);
  const uid = textOf(transaction?.uid) || textOf(root?.uid);
  return {
    token: isPaymentToken(token) ? token : "",
    uid: isTransactionUid(uid) ? uid : "",
  };
}

export function publicKeyPem(value: string) {
  const trimmed = value.trim().replace(/\\n/g, "\n");
  if (trimmed.includes("BEGIN PUBLIC KEY") || trimmed.includes("BEGIN RSA PUBLIC KEY")) {
    return trimmed;
  }
  const body = trimmed.replace(/\s+/g, "");
  const lines = body.match(/.{1,64}/g)?.join("\n") ?? body;
  return `-----BEGIN PUBLIC KEY-----\n${lines}\n-----END PUBLIC KEY-----\n`;
}

export function verifyNotificationSignature(rawBody: string, signature: string, publicKey: string) {
  if (!rawBody || !signature.trim() || !publicKey.trim()) return false;
  try {
    const verifier = createVerify("RSA-SHA256");
    verifier.update(rawBody);
    verifier.end();
    return verifier.verify(publicKeyPem(publicKey), signature.trim(), "base64");
  } catch {
    return false;
  }
}

export function basicAuthMatches(header: string | null, shopId: string, secret: string) {
  if (!header || !shopId || !secret) return false;
  const match = /^Basic\s+([A-Za-z0-9+/=]+)$/i.exec(header.trim());
  if (!match) return false;
  let decoded = "";
  try {
    decoded = Buffer.from(match[1], "base64").toString("utf8");
  } catch {
    return false;
  }
  const splitAt = decoded.indexOf(":");
  if (splitAt <= 0) return false;
  return safeEqual(decoded.slice(0, splitAt), shopId) && safeEqual(decoded.slice(splitAt + 1), secret);
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
