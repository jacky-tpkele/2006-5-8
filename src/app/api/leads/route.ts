import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { parseLead } from "@/lib/lead";

export const dynamic = "force-dynamic";

const CRM_URL = "https://crm.tpkele.com/api/website-inquiry";

async function acceptedByCrm(response: Response): Promise<boolean> {
  if (!response.ok || response.redirected) return false;
  const text = (await response.text()).trim();
  // Require a receipt for a generic 200. Created, Accepted and No Content
  // may explicitly acknowledge the webhook with no response body.
  if (!text) return [201, 202, 204].includes(response.status) && !response.headers.get("content-type")?.includes("json");
  if (/^(ok|success|accepted)$/i.test(text)) return true;
  let receipt: unknown;
  try {
    receipt = JSON.parse(text);
  } catch {
    return false;
  }
  if (receipt === true) return true;
  if (!receipt || typeof receipt !== "object" || Array.isArray(receipt)) return false;
  const data = receipt as Record<string, unknown>;
  const flags = [data.ok, data.success, data.accepted].map((flag) => String(flag).trim());
  const status = String(data.status ?? "").trim().toLowerCase();
  const errors = data.errors;
  if (data.error || (errors && (typeof errors !== "object" || Object.keys(errors).length))) return false;
  if (flags.some((flag) => /^(false|0|no)$/i.test(flag))) return false;
  if (/^[45]\d\d$/.test(String(data.code))) return false;
  if (/^(error|fail|failed|failure|rejected|invalid|denied|declined|blocked|[45]\d\d)$/.test(status)) return false;
  return flags.some((flag) => /^(true|1)$/i.test(flag)) ||
    /^(ok|success|accepted|created|received|2\d\d)$/.test(status) ||
    !!(data.id || data.leadId || data.inquiryId || data.inquiry_id);
}

export async function POST(request: Request) {
  const lead = parseLead(await request.json().catch(() => null));
  if (!lead) {
    return NextResponse.json({ ok: false, error: "Invalid lead payload" }, { status: 400 });
  }

  // Only relay anonymous UUIDs. Deduplication across retries depends on the CRM.
  const key = request.headers.get("Idempotency-Key");
  const reference = key && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(key) ? key : randomUUID();
  const signal = AbortSignal.timeout(10_000);
  try {
    const crmResponse = await fetch(CRM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": reference },
      body: JSON.stringify(lead),
      redirect: "error",
      signal,
    });

    if (await acceptedByCrm(crmResponse)) {
      return NextResponse.json({ ok: true, reference });
    }
    console.error("CRM did not confirm inquiry", reference, crmResponse.status);
  } catch {
    console.error(signal.aborted ? "CRM inquiry timed out" : "CRM inquiry request failed", reference);
  }

  return NextResponse.json(
    { ok: false, error: "Could not confirm inquiry", reference },
    { status: signal.aborted ? 504 : 502 },
  );
}
