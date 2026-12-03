import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { assessPayment, type PaymentView } from "@/lib/paypro";

const filePath = path.join(process.cwd(), "data", "payments.ndjson");

type StoredPayment = {
  token: string;
  uid: string;
  outcome: "paid" | "failed";
  at: string;
};

const memory = new Map<string, StoredPayment>();
let loaded = false;
let writeChain: Promise<void> = Promise.resolve();

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await readFile(filePath, "utf8");
    for (const line of raw.split("\n")) {
      if (!line.trim()) continue;
      const parsed = JSON.parse(line) as StoredPayment;
      remember(parsed);
    }
  } catch {
    loaded = true;
  }
}

function remember(record: StoredPayment) {
  if (record.token) memory.set(`token:${record.token.toLowerCase()}`, record);
  if (record.uid) memory.set(`uid:${record.uid.toLowerCase()}`, record);
}

export async function rememberPayment(keys: { token: string; uid: string }, view: PaymentView) {
  const outcome = assessPayment(view);
  if (outcome === "pending") return outcome;
  const record: StoredPayment = {
    token: keys.token,
    uid: keys.uid,
    outcome,
    at: new Date().toISOString(),
  };
  remember(record);
  const run = writeChain.then(async () => {
    await mkdir(path.dirname(filePath), { recursive: true });
    await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
  });
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  await run;
  return outcome;
}

export async function recallPayment(keys: { token: string; uid: string }) {
  await load();
  const token = keys.token.toLowerCase();
  const uid = keys.uid.toLowerCase();
  return memory.get(`token:${token}`) ?? memory.get(`uid:${uid}`) ?? null;
}
