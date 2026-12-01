import fs from "fs";
import path from "path";

export interface StoredEnquiryData {
  source: "homepage-capsule" | "contact-form" | string;
  email: string;
  fullName?: string;
  brandName?: string;
  phone?: string;
  industry?: string;
  serviceRequired?: string;
  packageSelection?: string;
  budget?: string;
  description?: string;
}

export interface StoredEnquiryRecord {
  id: string;
  source: string;
  createdAt: string;
  status: "stored" | "delivered";
  deliveryMethods: string[];
  data: StoredEnquiryData;
}

export interface DestinationConfigStatus {
  durableStorageConfigured: boolean;
  webhookConfigured: boolean;
  emailServiceConfigured: boolean;
  activeDeliveryDestinations: string[];
  missingDestinations: string[];
}

const STORAGE_DIR = process.env.ENQUIRY_STORAGE_DIR || path.join(process.cwd(), ".data");
const STORAGE_FILE = process.env.ENQUIRY_STORAGE_FILE || path.join(STORAGE_DIR, "enquiries.jsonl");

/**
 * Returns non-sensitive configuration audit of delivery/storage destinations (no filesystem paths exposed).
 */
export function getDestinationConfigStatus(): DestinationConfigStatus {
  const hasWebhook = Boolean(process.env.ENQUIRY_WEBHOOK_URL && process.env.ENQUIRY_WEBHOOK_URL.trim());
  const hasEmail = Boolean(
    (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim()) ||
    (process.env.SMTP_HOST && process.env.SMTP_HOST.trim())
  );

  const active: string[] = ["private-durable-ledger"];
  const missing: string[] = [];

  if (hasWebhook) active.push("external-webhook");
  else missing.push("ENQUIRY_WEBHOOK_URL (HTTP POST destination for CRM integration)");

  if (hasEmail) active.push("transactional-email");
  else missing.push("RESEND_API_KEY / SMTP_HOST (Direct email dispatch to creative team)");

  return {
    durableStorageConfigured: true,
    webhookConfigured: hasWebhook,
    emailServiceConfigured: hasEmail,
    activeDeliveryDestinations: active,
    missingDestinations: missing,
  };
}

/**
 * Persists an enquiry to confirmed private durable file storage and optional remote delivery.
 * Throws an Error if storage fails, ensuring callers never return success on unconfirmed storage.
 */
export async function persistEnquiry(
  data: StoredEnquiryData,
  options?: { simulateFailure?: boolean }
): Promise<StoredEnquiryRecord> {
  if (options?.simulateFailure) {
    throw new Error("Simulated durable storage write failure.");
  }

  const id = `enq_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
  const timestamp = new Date().toISOString();
  const deliveryMethods: string[] = ["private-durable-ledger"];

  // 1. Ensure private directory exists with owner-only permissions (0o700)
  await fs.promises.mkdir(STORAGE_DIR, { recursive: true, mode: 0o700 });

  const record: StoredEnquiryRecord = {
    id,
    source: data.source || "contact-form",
    createdAt: timestamp,
    status: "stored",
    deliveryMethods,
    data: {
      source: data.source,
      email: data.email,
      fullName: data.fullName,
      brandName: data.brandName,
      phone: data.phone,
      industry: data.industry,
      serviceRequired: data.serviceRequired,
      packageSelection: data.packageSelection,
      budget: data.budget,
      description: data.description,
    },
  };

  // 2. Write to durable file ledger (owner read/write only: 0o600) with explicit sync flush
  const jsonLine = JSON.stringify(record) + "\n";
  const fileHandle = await fs.promises.open(STORAGE_FILE, "a", 0o600);
  try {
    await fileHandle.write(jsonLine);
    await fileHandle.sync(); // Force write to physical storage medium
  } finally {
    await fileHandle.close();
  }

  // 3. Remote Webhook Delivery if configured
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (webhookRes.ok) {
        deliveryMethods.push("external-webhook");
      }
    } catch {
      // Remote delivery failure does not emit PII to logs
      console.warn("[KODE Enquiry] Optional webhook delivery failed; record safely stored in ledger.", {
        id: record.id,
      });
    }
  }

  // 4. SANITIZED AUDIT TELEMETRY (STRICTLY ZERO PII / NO PERSONAL DATA LOGGED)
  console.log("[KODE Enquiry Stored]", {
    id: record.id,
    source: record.source,
    createdAt: record.createdAt,
    hasPackage: Boolean(data.packageSelection),
    hasBudget: Boolean(data.budget),
    deliveryMethods,
    status: record.status,
  });

  return record;
}

/**
 * Private backend readback: verifies an enquiry exists in private durable storage by ID.
 */
export async function getEnquiryById(id: string): Promise<StoredEnquiryRecord | null> {
  if (!fs.existsSync(STORAGE_FILE)) {
    return null;
  }

  const content = await fs.promises.readFile(STORAGE_FILE, "utf-8");
  const lines = content.split("\n").filter((line) => line.trim().length > 0);

  for (let i = lines.length - 1; i >= 0; i--) {
    try {
      const record = JSON.parse(lines[i]) as StoredEnquiryRecord;
      if (record.id === id) {
        return record;
      }
    } catch {
      // ignore malformed lines
    }
  }

  return null;
}
