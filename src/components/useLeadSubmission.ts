"use client";

import { useRef, useState } from "react";
import { parseLead, type Lead } from "@/lib/lead";
import { trackInquiry, type InquirySource } from "@/lib/inquiry-analytics";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

export function useLeadSubmission(source: InquirySource) {
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const pending = useRef(false);
  const previous = useRef<{ body: string; key?: string } | null>(null);

  async function send(input: Lead): Promise<boolean> {
    // A second submit can arrive before React renders the disabled button.
    if (pending.current) return false;
    const lead = parseLead(input);
    if (!lead) {
      setStatus("invalid");
      return false;
    }
    pending.current = true;
    setStatus("sending");
    const finishTracking = trackInquiry("inquiry_submit", source, lead.product);
    let confirmed = false;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20_000);
    try {
      // Retain only the last failed attempt in this mounted form, never in browser storage.
      const body = JSON.stringify(lead);
      if (previous.current?.body !== body) {
        previous.current = { body, key: globalThis.crypto?.randomUUID?.() };
      }
      const { key } = previous.current;
      setReference(key ?? "");
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(key && { "Idempotency-Key": key }),
        },
        body,
        signal: controller.signal,
        redirect: "error",
      });
      const result = await response.json();
      confirmed = response.ok && result?.ok === true;
      if (confirmed) previous.current = null;
      else if (!key && typeof result?.reference === "string") {
        previous.current.key = result.reference;
        setReference(result.reference);
      }
      setStatus(confirmed ? "success" : "error");
      return confirmed;
    } catch {
      setStatus("error");
      return false;
    } finally {
      window.clearTimeout(timer);
      pending.current = false;
      finishTracking?.(confirmed);
    }
  }

  return {
    status,
    reference: status === "error" ? reference : "",
    send,
    invalidate: () => { if (!pending.current) setStatus("invalid"); },
    clearStatus: () => { if (!pending.current) setStatus("idle"); },
  };
}
