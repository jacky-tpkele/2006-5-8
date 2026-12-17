"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";
import { useLeadSubmission } from "../useLeadSubmission";
import type { Copy } from "./copy";
import { lineToText, track, type Line } from "./model";
import s from "./configurator.module.css";

type Props = { lines: Line[]; help: boolean; t: Copy; source: string; onSent: () => void };

export function ContactPanel({ lines, help, t, source, onSent }: Props) {
  const intent = help ? "support" : "quote";
  const { status, reference, send, invalidate, clearStatus } = useLeadSubmission({ surface: "configurator", intent });
  const sending = status === "sending";
  const [chips, setChips] = useState<string[]>([]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      invalidate();
      return;
    }
    const f = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const contact = [
      f.company && `Company: ${f.company}`,
      f.country && `Country: ${f.country}`,
      f.phone && `Phone/WhatsApp: ${f.phone}`,
    ].filter(Boolean);
    const body = help
      ? [chips.length ? `Interested in: ${chips.join(", ")}` : "", f.message || ""].filter(Boolean).join("\n\n")
      : lines.map(lineToText).join("\n\n") + (f.message ? `\n\nMessage: ${f.message}` : "");
    const message = `${body}\n\n---\n${contact.join("\n")}\nSource: Box configurator (${source})`;
    const subject = help
      ? "Distribution box inquiry (configurator help)"
      : `Distribution box configuration: ${lines.length} item${lines.length > 1 ? "s" : ""}`;

    const confirmed = await send({ name: f.name, email: f.email, product: "Distribution Box Configurator", subject, message });
    if (!confirmed) return;
    onSent();
    try {
      track("configurator_submit", { mode: help ? "help" : "config", items: lines.length, source });
    } catch {
      // An analytics error must not prompt the buyer to resubmit a confirmed inquiry.
    }
  }

  const waMessage = "Hello TPKELE, I need a distribution box quotation." + (reference ? ` (ID ${reference})` : "");
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMessage)}`;
  const fallbackMail = `mailto:${site.email}${reference ? "?subject=" + encodeURIComponent("TPKELE ID " + reference) : ""}`;

  return (
    <form className={s.contact} data-configurator="" data-inquiry-intent={intent} onSubmit={submit} onInput={clearStatus} aria-busy={sending} noValidate>
      <h3>{help ? t.helpTitle : t.contactTitle}</h3>
      <p className={s.hint}>{help ? t.helpLead : t.contactLead}</p>

      {help ? (
        <div className={s.presets}>
          {t.helpChips.map((c) => (
            <button type="button" key={c} disabled={sending} className={chips.includes(c) ? s.active : ""} onClick={() => setChips(chips.includes(c) ? chips.filter((x) => x !== c) : [...chips, c])}>{c}</button>
          ))}
        </div>
      ) : null}

      <div className={s.fieldRow}>
        <label className={s.field}><span>{t.name} *</span><input name="name" autoComplete="name" readOnly={sending} required /></label>
        <label className={s.field}><span>{t.email} *</span><input name="email" type="email" autoComplete="email" readOnly={sending} required /></label>
      </div>
      <div className={s.fieldRow}>
        <label className={s.field}><span>{t.company}</span><input name="company" autoComplete="organization" readOnly={sending} /></label>
        <label className={s.field}><span>{t.country}</span><input name="country" autoComplete="country-name" readOnly={sending} /></label>
      </div>
      <label className={s.field}><span>{t.phone}</span><input name="phone" type="tel" autoComplete="tel" readOnly={sending} /></label>
      <label className={s.field}>
        <span>{t.message}</span>
        <textarea name="message" rows={help ? 4 : 2} maxLength={2000} readOnly={sending} placeholder={help ? t.helpMsgPh : ""} />
      </label>

      {/* Upload reserved: needs a storage backend before it can be enabled. */}
      <div className={s.dropzone} aria-disabled="true">
        <span className={s.dropIcon}>⇪</span>
        <span><strong>{t.upload}</strong><small>{t.uploadSoon}</small></span>
      </div>

      {status === "invalid" ? <p role="alert" className={s.warn}>{t.required}</p> : null}
      {status === "error" && (
        <p role="alert" className={s.warn}>
          {t.fail}: <a href={fallbackMail}>{site.email}</a>
          {reference && <small style={{ overflowWrap: "anywhere" }}> ID {reference}</small>}
        </p>
      )}

      <div className={s.contactActions}>
        <button type="submit" className={`${s.primaryBtn} ${s.big}`} disabled={sending}>
          {sending ? t.sending : t.submit}
        </button>
        <a className={s.ghostBtn} href={wa} target="_blank" rel="noreferrer">{t.whatsapp}</a>
      </div>
    </form>
  );
}
