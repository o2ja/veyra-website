import assert from "node:assert/strict";
import handler, { escapeHtml, validate } from "../api/demo-request.ts";

const good = { firstName: "Ana", company: "Acme", role: "CFO", email: "ana@acme.com", agreements: "10 – 50", message: "hi\nthere" };
assert.equal(validate(good).ok, true);
assert.equal(validate({ ...good, email: "nope" }).ok, false);
assert.equal(validate({ ...good, firstName: "" }).ok, false);
assert.equal(validate({ ...good, company: "A\r\nBcc: x@y.z" }).ok, false);
assert.equal(validate({ ...good, agreements: "999" }).ok, false);
assert.equal(validate({ ...good, role: "x".repeat(81) }).ok, false);
assert.equal(validate({ ...good, firstName: 5 }).ok, false);
assert.equal(validate(null).ok, false);
assert.equal(escapeHtml(`<img src=x onerror="a('b')">&`), "&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;");
assert.equal(validate({ ...good, email: "a@b.co,evil@x.io" }).ok, false);

const call = async (req: Record<string, unknown>) => {
  const out: { code: number; body?: unknown } = { code: 0 };
  const res = {
    status(c: number) { out.code = c; return res; },
    json(b: unknown) { out.body = b; },
    end() {},
    setHeader() {},
  };
  await handler({ headers: {}, ...req } as never, res);
  return out.code;
};
const json = { "content-type": "application/json", host: "veyrarecover.com" };
delete process.env.RESEND_API_KEY;
assert.equal(await call({ method: "GET" }), 405);
assert.equal(await call({ method: "OPTIONS" }), 204);
assert.equal(await call({ method: "POST", headers: { ...json, origin: "https://evil.example" }, body: good }), 403);
assert.equal(await call({ method: "POST", headers: { host: "x" }, body: good }), 415);
assert.equal(await call({ method: "POST", headers: json, body: { ...good, message: "x".repeat(13000) } }), 413);
assert.equal(await call({ method: "POST", headers: json, body: { ...good, company_website: "spam" } }), 200);
assert.equal(await call({ method: "POST", headers: json, body: { ...good, email: "bad" } }), 400);
assert.equal(await call({ method: "POST", headers: { ...json, origin: "https://veyrarecover.com" }, body: good }), 500);
console.log("api checks passed");
