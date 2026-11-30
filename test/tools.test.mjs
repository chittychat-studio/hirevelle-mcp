import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../server.mjs";
import * as R from "../core/hirevelle-rules.mjs";

const connect = async () => {
  const [a, b] = InMemoryTransport.createLinkedPair();
  const server = createServer();
  await server.connect(a);
  const client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(b);
  return { client, server };
};

test("lists exactly the five tools with explicit boolean annotations", async () => {
  const { client } = await connect();
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(t => t.name).sort(), ["build_headline", "certificate_proof", "check_profile", "clean_up_text", "match_job_ad"]);
  for (const t of tools) {
    assert.equal(t.annotations.readOnlyHint, true, t.name);
    assert.equal(t.annotations.destructiveHint, false, t.name);
    assert.equal(t.annotations.openWorldHint, false, t.name);
    assert.equal(t.annotations.idempotentHint, true, t.name);
    assert.match(t.description, /fixed rules, not AI, never invents achievements, and stores nothing/, t.name);
    assert.equal(t.inputSchema.type, "object", t.name);
  }
  await client.close();
});

test("check_profile matches the core module, for one-box text and separate parts", async () => {
  const { client } = await connect();
  const text = "Business Analyst at Company X | Passionate about technology | Team player\n\nI am a passionate and results-driven analyst. I leverage data.\n\n- Responsible for requirements\n- Cut misrouted tickets by 40%";
  const r1 = await client.callTool({ name: "check_profile", arguments: { text } });
  assert.deepEqual(r1.structuredContent, R.checkProfile({ text }));
  assert.match(r1.content[0].text, /checks passed/);
  const r2 = await client.callTool({ name: "check_profile", arguments: { headline: "Staff Nurse · NHS acute medicine" } });
  assert.deepEqual(r2.structuredContent, R.checkProfile({ headline: "Staff Nurse · NHS acute medicine" }));
  const r3 = await client.callTool({ name: "check_profile", arguments: {} });
  assert.equal(r3.structuredContent.total, 0);
  await client.close();
});

test("clean_up_text, match_job_ad, build_headline and certificate_proof match the core module", async () => {
  const { client } = await connect();
  const cases = [
    ["clean_up_text", { text: "I leverage seamless delivery — always learning", isHeadline: false }, R.cleanUp],
    ["match_job_ad", { jobAd: "Data Analyst. SQL and Python required. Tableau or Power BI.", profileText: "SQL and Power BI analyst" }, R.matchJobAd],
    ["build_headline", { role: "Electrician", toolOrField: "Domestic rewires and EV chargers", outcome: "Jobs signed off first time" }, R.buildHeadline],
    ["certificate_proof", { certificateName: "Google AI Essentials", issuer: "Google", whatYouBuilt: "built a rota planner prompt", result: "cut planning time by half" }, R.certificateProof],
    ["certificate_proof", { certificateName: "AI Fundamentals", whatYouBuilt: "watched the videos" }, R.certificateProof]
  ];
  for (const [name, args, fn] of cases) {
    const r = await client.callTool({ name, arguments: args });
    assert.deepEqual(r.structuredContent, fn(args), name);
    assert.ok(r.content[0].text.length > 0, name);
  }
  const warn = await client.callTool({ name: "certificate_proof", arguments: { certificateName: "AI Fundamentals", whatYouBuilt: "watched the videos" } });
  assert.match(warn.structuredContent.warning, /describes studying/);
  await client.close();
});

test("rewrite_with_proof prompt forbids invented facts and calls check_profile", async () => {
  const { client } = await connect();
  const { prompts } = await client.listPrompts();
  assert.ok(prompts.some(p => p.name === "rewrite_with_proof"));
  const p = await client.getPrompt({ name: "rewrite_with_proof", arguments: { profile: "Nurse", targetRole: "Ward Manager" } });
  const text = p.messages[0].content.text;
  assert.match(text, /Never invent/);
  assert.match(text, /check_profile/);
  assert.match(text, /Ward Manager/);
  await client.close();
});

test("rejects oversized tool input through schema limits", async () => {
  const { client } = await connect();
  const r = await client.callTool({ name: "check_profile", arguments: { headline: "x".repeat(401) } });
  assert.equal(r.isError, true);
  await client.close();
});
