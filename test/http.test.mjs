import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { createHttpServer, BODY_LIMIT } from "../http.mjs";
import * as R from "../core/hirevelle-rules.mjs";

const start = opts => new Promise(resolve => {
  const srv = createHttpServer(opts);
  srv.listen(0, "127.0.0.1", () => resolve({ srv, base: `http://127.0.0.1:${srv.address().port}` }));
});
const stop = srv => new Promise(r => srv.close(r));

test("initialize, tools/list and tools/call over Streamable HTTP", async () => {
  const { srv, base } = await start();
  const client = new Client({ name: "http-test", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(base + "/mcp")));
  const { tools } = await client.listTools();
  assert.equal(tools.length, 7);
  const args = { text: "Retail Supervisor · Stock, rotas and tills · I plan shifts so busy days run smoothly" };
  const r = await client.callTool({ name: "check_profile", arguments: args });
  assert.deepEqual(r.structuredContent, R.checkProfile(args));
  await client.close();
  await stop(srv);
});

test("request bodies over 200 KB get 413", async () => {
  const { srv, base } = await start();
  const big = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "check_profile", arguments: { text: "a".repeat(BODY_LIMIT + 10) } } });
  const res = await fetch(base + "/mcp", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" }, body: big });
  assert.equal(res.status, 413);
  await stop(srv);
});

test("GET and DELETE on /mcp return 405; /health is 200; unknown paths 404", async () => {
  const { srv, base } = await start();
  assert.equal((await fetch(base + "/mcp")).status, 405);
  assert.equal((await fetch(base + "/mcp", { method: "DELETE" })).status, 405);
  const h = await fetch(base + "/health");
  assert.equal(h.status, 200);
  assert.equal((await h.json()).ok, true);
  assert.equal((await fetch(base + "/nope")).status, 404);
  await stop(srv);
});

test("CORS echoes allowed origins only, and preflight is 204", async () => {
  const { srv, base } = await start({ allowedOrigins: ["https://chatgpt.com", "https://claude.ai"] });
  const ok = await fetch(base + "/mcp", { method: "OPTIONS", headers: { Origin: "https://chatgpt.com", "Access-Control-Request-Method": "POST" } });
  assert.equal(ok.status, 204);
  assert.equal(ok.headers.get("access-control-allow-origin"), "https://chatgpt.com");
  const bad = await fetch(base + "/health", { headers: { Origin: "https://evil.example" } });
  assert.equal(bad.headers.get("access-control-allow-origin"), null);
  await stop(srv);
});

test("a disallowed Origin gets 403 on every method; no Origin still works", async () => {
  const { srv, base } = await start({ allowedOrigins: ["https://chatgpt.com"] });
  const evil = { Origin: "https://evil.example" };
  const call = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" });
  const json = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
  const post = await fetch(base + "/mcp", { method: "POST", headers: { ...json, ...evil }, body: call });
  assert.equal(post.status, 403);
  assert.equal((await post.json()).error.message, "Origin not allowed.");
  assert.equal(post.headers.get("access-control-allow-origin"), null);
  const pre = await fetch(base + "/mcp", { method: "OPTIONS", headers: { ...evil, "Access-Control-Request-Method": "POST" } });
  assert.equal(pre.status, 403);
  assert.equal((await fetch(base + "/health", { headers: evil })).status, 403);
  assert.equal((await fetch(base + "/health")).status, 200);
  const allowed = await fetch(base + "/mcp", { method: "POST", headers: { ...json, Origin: "https://chatgpt.com" }, body: call });
  assert.notEqual(allowed.status, 403);
  const none = await fetch(base + "/mcp", { method: "POST", headers: json, body: call });
  assert.notEqual(none.status, 403);
  await stop(srv);
});

test("OpenAI apps challenge is served as text/plain from env, 404 when unset", async () => {
  const prev = process.env.OPENAI_APPS_CHALLENGE;
  const { srv, base } = await start();
  delete process.env.OPENAI_APPS_CHALLENGE;
  assert.equal((await fetch(base + "/.well-known/openai-apps-challenge")).status, 404);
  process.env.OPENAI_APPS_CHALLENGE = "challenge-token-123";
  const r = await fetch(base + "/.well-known/openai-apps-challenge");
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type"), /^text\/plain/);
  assert.equal(await r.text(), "challenge-token-123");
  if (prev === undefined) delete process.env.OPENAI_APPS_CHALLENGE; else process.env.OPENAI_APPS_CHALLENGE = prev;
  await stop(srv);
});

test("serves the Hirevelle favicon, icon and a home page that links them", async () => {
  const { srv, base } = await start();
  const ico = await fetch(base + "/favicon.ico");
  assert.equal(ico.status, 200);
  assert.equal(ico.headers.get("content-type"), "image/x-icon");
  assert.ok((await ico.arrayBuffer()).byteLength > 1000);
  const png = await fetch(base + "/icon-192.png");
  assert.equal(png.status, 200);
  assert.equal(png.headers.get("content-type"), "image/png");
  const home = await fetch(base + "/");
  assert.equal(home.status, 200);
  assert.match(await home.text(), /rel="icon" href="\/favicon.ico"/);
  assert.equal((await fetch(base + "/favicon.ico", { method: "POST" })).status, 404);
  await stop(srv);
});
