export type Lead = { name: string; email: string; product: string; subject: string; message: string };

/** Both forms and the API use the same validation and send exactly these CRM fields. */
export function parseLead(input: unknown): Lead | null {
  if (!input || typeof input !== "object") return null;
  const { name, email, product = "", subject, message } = input as Record<string, unknown>;
  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof product !== "string" ||
    typeof subject !== "string" || !subject.trim() ||
    typeof message !== "string" || !message.trim()
  ) return null;

  return {
    name: name.trim(),
    email: email.trim(),
    product: product.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };
}
