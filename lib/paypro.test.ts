import assert from "node:assert/strict";
import { generateKeyPairSync, createSign } from "node:crypto";
import test from "node:test";
import {
  assessPayment,
  basicAuthMatches,
  telegramChannelUrl,
  verifyNotificationSignature,
  viewFromCheckout,
  viewFromGateway,
} from "./paypro.ts";

const paid = {
  status: "successful",
  amount: 2500,
  currency: "BYN",
  description: 'Встреча по теме "Обучения ИИ"',
  test: false,
  type: "payment",
  finished: true,
  paymentStatus: "successful",
};

test("a confirmed 25 BYN payment is paid", () => {
  assert.equal(assessPayment(paid), "paid");
  assert.equal(assessPayment({ ...paid, description: "Бизнес-Бранч 19.12" }), "paid");
});

test("a success flag without the real charge is not paid", () => {
  assert.equal(assessPayment({ ...paid, amount: 17500 }), "failed");
  assert.equal(assessPayment({ ...paid, currency: "USD" }), "failed");
  assert.equal(assessPayment({ ...paid, test: true }), "failed");
  assert.equal(assessPayment({ ...paid, status: "failed" }), "failed");
  assert.equal(assessPayment({ ...paid, status: "successful", finished: false }), "pending");
  assert.equal(assessPayment({ ...paid, description: "Другой товар" }), "failed");
});

test("checkout and gateway payloads use the bank status, not a return query", () => {
  const checkout = viewFromCheckout({
    checkout: {
      status: "successful",
      finished: true,
      test: false,
      transaction_type: "payment",
      order: { amount: 2500, currency: "BYN", description: "Бизнес-Бранч 19.12" },
      gateway_response: { payment: { status: "successful" } },
    },
  });
  assert.equal(assessPayment(checkout ?? {}), "paid");

  const gateway = viewFromGateway({
    transaction: {
      status: "failed",
      amount: 2500,
      currency: "BYN",
      description: "Бизнес-Бранч 19.12",
      test: false,
      type: "payment",
      payment: { status: "failed" },
    },
  });
  assert.equal(assessPayment(gateway ?? {}), "failed");
});

test("notification signature is checked with the shop public key", () => {
  const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const body = '{"transaction":{"status":"successful"}}';
  const signature = createSign("RSA-SHA256").update(body).end().sign(privateKey).toString("base64");
  const pem = publicKey.export({ type: "spki", format: "pem" }).toString();
  assert.equal(verifyNotificationSignature(body, signature, pem), true);
  assert.equal(verifyNotificationSignature(`${body} `, signature, pem), false);
  assert.equal(verifyNotificationSignature(body, signature, "not-a-key"), false);
});

test("shop basic auth must match exactly", () => {
  const header = `Basic ${Buffer.from("shop:secret").toString("base64")}`;
  assert.equal(basicAuthMatches(header, "shop", "secret"), true);
  assert.equal(basicAuthMatches(header, "shop", "other"), false);
  assert.equal(basicAuthMatches("Bearer shop", "shop", "secret"), false);
});

test("only a telegram channel link can receive paid guests", () => {
  const previous = process.env.TELEGRAM_CHANNEL_URL;
  process.env.TELEGRAM_CHANNEL_URL = "https://example.com/channel";
  assert.equal(telegramChannelUrl(), null);
  process.env.TELEGRAM_CHANNEL_URL = "javascript:alert(1)";
  assert.equal(telegramChannelUrl(), null);
  process.env.TELEGRAM_CHANNEL_URL = "https://t.me/metabox_brunch";
  assert.equal(telegramChannelUrl(), "https://t.me/metabox_brunch");
  process.env.TELEGRAM_CHANNEL_URL = previous;
});
