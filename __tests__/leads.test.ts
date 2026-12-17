import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { POST } from "@/app/api/leads/route";

const lead = {
  name: "Test", email: "buyer@example.invalid", product: "AC MCB",
  subject: "Quotation", message: "Test only",
};
const request = (body = JSON.stringify(lead)) =>
  new Request("https://example.invalid/api/leads", { method: "POST", body });
const crm = jest.fn<typeof fetch>();

describe("website inquiry handoff", () => {
  beforeEach(() => {
    crm.mockReset().mockRejectedValue(new Error("No fixture"));
    jest.spyOn(globalThis, "fetch").mockImplementation(crm);
    jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => { jest.restoreAllMocks(); });

  it.each([
    "{", "null", "[]", JSON.stringify({ ...lead, name: "  " }),
    JSON.stringify({ ...lead, email: "invalid@" }),
    JSON.stringify({ ...lead, subject: 7 }),
    JSON.stringify({ ...lead, message: " " }),
    JSON.stringify({ ...lead, product: ["AC"] }),
  ])("rejects malformed input without forwarding it (%#)", async (input) => {
    const response = await POST(request(input));
    expect(response.status).toBe(400);
    expect(crm).not.toHaveBeenCalled();
  });

  it.each([
    new Response(null, { status: 201 }),
    new Response(null, { status: 202 }),
    new Response(null, { status: 204 }),
    new Response("OK"),
    Response.json({ ok: true }),
    Response.json({ success: true, status: "new" }, { status: 201 }),
    Response.json({ id: "example" }),
  ])("accepts a confirmed webhook response and forwards only the five lead fields (%#)", async (receipt) => {
    crm.mockResolvedValueOnce(receipt);
    const response = await POST(request(JSON.stringify({ ...lead, name: " Test ", extra: 1 })));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true, reference: expect.any(String) });
    expect(crm).toHaveBeenCalledTimes(1);
    const [, options] = crm.mock.calls[0];
    expect(options?.redirect).toBe("error");
    expect(JSON.parse(String(options?.body))).toEqual(lead);
  });

  it.each([
    new Response(null, { status: 200 }),
    new Response("  ", { headers: { "Content-Type": "text/html" } }),
    Response.json({ ok: true }, { status: 500 }),
    Response.json({ ok: false }),
    Response.json({ success: false }),
    Response.json({ ok: true, error: "rejected" }),
    Response.json({ ok: true, errors: ["rejected"] }),
    Response.json({ ok: true, status: "failed" }),
    Response.json({ status: "rejected" }),
    new Response("false"),
    new Response("<html>Login</html>"),
    new Response('{"ok":'),
  ])("does not report a failed or unrecognised receipt as success (%#)", async (receipt) => {
    crm.mockResolvedValueOnce(receipt);
    const response = await POST(request());
    expect(response.status).toBe(502);
    expect(await response.json()).toMatchObject({ ok: false });
  });

  it("does not retry a network failure or log private error details", async () => {
    crm.mockRejectedValueOnce(new Error(lead.email));
    const response = await POST(request());
    expect(response.status).toBe(502);
    expect(crm).toHaveBeenCalledTimes(1);
    expect(await response.text()).not.toContain(lead.email);
    expect(console.error).toHaveBeenCalledWith("CRM inquiry request failed", expect.stringMatching(/^[a-f0-9-]{36}$/));
  });

  it("passes through an anonymous attempt ID for reconciliation", async () => {
    const inquiry = request();
    const reference = "25fdb282-d896-4730-806b-d398dba217b6";
    inquiry.headers.set("Idempotency-Key", reference);
    crm.mockResolvedValueOnce(Response.json({ success: false }));
    const response = await POST(inquiry);
    expect(crm.mock.calls[0][1]?.headers).toMatchObject({ "Idempotency-Key": reference });
    expect(await response.json()).toMatchObject({ ok: false, reference });
    expect(console.error).toHaveBeenCalledWith("CRM did not confirm inquiry", reference, 200);
  });

  it("replaces an invalid ID instead of logging the supplied value", async () => {
    const inquiry = request();
    inquiry.headers.set("Idempotency-Key", lead.email);
    const result = await (await POST(inquiry)).json();
    expect(result.reference).toMatch(/^[a-f0-9-]{36}$/);
    expect(console.error).toHaveBeenCalledWith("CRM inquiry request failed", result.reference);
  });

  it("forwards the timeout signal and reports a timeout", async () => {
    const controller = new AbortController();
    jest.spyOn(AbortSignal, "timeout").mockReturnValue(controller.signal);
    crm.mockImplementationOnce(async (_, options) => {
      controller.abort();
      options?.signal?.throwIfAborted();
      return Response.json({ ok: true });
    });
    const response = await POST(request());
    expect(response.status).toBe(504);
    expect(await response.json()).toMatchObject({ ok: false });
  });
});
