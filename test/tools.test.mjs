import test from "node:test";
import assert from "node:assert/strict";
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

test("lists exactly the seven tools with explicit boolean annotations", async () => {
  const { client } = await connect();
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(t => t.name).sort(), ["build_headline", "certificate_proof", "check_profile", "clean_up_text", "match_job_ad", "scan_cv", "suggest_headlines"]);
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

test("check_profile reads a CV with the CV rules: no headline or About checks", async () => {
  const { client } = await connect();
  const text = "Priya Nair\nManchester | priya.nair@example.com | 07700 900123\n\nProfile\nI am a passionate business analyst with six years on ServiceNow projects.\n\nWork experience\n- Responsible for gathering requirements\n- Cut misrouted tickets by 40%";
  const r = await client.callTool({ name: "check_profile", arguments: { text } });
  assert.deepEqual(r.structuredContent, R.checkProfile({ text }));
  assert.equal(r.structuredContent.cv, true);
  assert.equal(r.structuredContent.parsed.headline, "");
  const scopes = r.structuredContent.checks.map(c => c.scope);
  assert.ok(scopes.includes("Summary") && scopes.includes("Bullets"), scopes.join());
  assert.ok(!scopes.includes("Headline") && !scopes.includes("About"), scopes.join());
  await client.close();
});

test("scan_cv returns the rows to fix and the rows passed, with no score", async () => {
  const { client } = await connect();
  const cv = "Priya Nair\nManchester | 07700 900123\n\nWork experience\nBusiness Analyst, Northfield Insurance, Mar 2021 - Present\n- Ran UAT in the o\uFB03ce \uF0E0\n\nEducation\nBSc, 2015 - 2018\n\nSkills\nJira";
  const r = await client.callTool({ name: "scan_cv", arguments: { text: cv } });
  assert.deepEqual(r.structuredContent, R.scanCv({ text: cv }));
  assert.deepEqual(Object.keys(r.structuredContent), ["toFix", "passed"]);
  const titles = r.structuredContent.toFix.map(x => x.title);
  assert.ok(titles.includes("No email address in the text"), titles.join());
  assert.ok(titles.includes("1 unreadable character"), titles.join());
  assert.ok(titles.some(t => t.startsWith("1 joined letter pair")), titles.join());
  assert.ok(r.structuredContent.toFix.every(x => x.ok === false) && r.structuredContent.passed.every(x => x.ok === true));
  assert.ok(r.structuredContent.passed.some(x => x.title === "Phone number found"));
  assert.doesNotMatch(JSON.stringify(r.structuredContent) + r.content[0].text, /score|\d+\s?%|out of \d/i);
  assert.match(r.content[0].text, /to fix, \d+ looking good/);
  const blank = await client.callTool({ name: "scan_cv", arguments: { text: "  " } });
  assert.deepEqual(blank.structuredContent, { toFix: [], passed: [] });
  await client.close();
});

test("clean_up_text, match_job_ad, build_headline, suggest_headlines and certificate_proof match the core module", async () => {
  const { client } = await connect();
  const cases = [
    ["clean_up_text", { text: "I leverage seamless delivery — always learning", isHeadline: false }, R.cleanUp],
    ["match_job_ad", { jobAd: "Data Analyst. SQL and Python required. Tableau or Power BI.", profileText: "SQL and Power BI analyst" }, R.matchJobAd],
    ["build_headline", { role: "Electrician", toolOrField: "Domestic rewires and EV chargers", outcome: "Jobs signed off first time" }, R.buildHeadline],
    ["suggest_headlines", { text: "Scrum Master & Project Manager | PSM I | 14 yrs IT across Telecom, Banking & Media | Leading 3 Agile teams (ServiceNow, AWS, Salesforce) | Legacy-to-cloud migrations | AI-augmented delivery (4XAnthropic certified)" }, R.suggestHeadlines],
    ["suggest_headlines", { text: "Staff Nurse" }, R.suggestHeadlines],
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

test("suggest_headlines only reorders the words given and every suggestion passes the checks", async () => {
  const { client } = await connect();
  const text = "Sales Executive at Company X | Passionate about customers | Team player\n\nI am a passionate and results-driven sales professional with 9 years of experience in Salesforce and HubSpot.\n\nExperience\nSales Executive, Company X\n- Responsible for managing key accounts\n- Won back 12 lapsed accounts in 2024";
  const r = await client.callTool({ name: "suggest_headlines", arguments: { text } });
  const words = s => s.toLowerCase().match(/[a-z0-9&+#']+/g) || [];
  const list = r.structuredContent.suggestions;
  assert.ok(list.length >= 2);
  for (const s of list) {
    assert.ok(s.headline.startsWith("Sales Executive | "), s.headline);
    assert.ok(words(s.headline).every(w => words(text).includes(w)), s.headline);
    assert.doesNotMatch(s.headline, /passionate|team player|company x/i);
    assert.equal(s.toFix, 0);
    assert.equal(s.length, s.headline.length);
    assert.ok(s.length <= 220);
  }
  const none = await client.callTool({ name: "suggest_headlines", arguments: { text: "Passionate about technology and people" } });
  assert.deepEqual(none.structuredContent.suggestions, []);
  assert.match(none.structuredContent.note, /No job title found/);
  const blank = await client.callTool({ name: "suggest_headlines", arguments: { text: "  " } });
  assert.deepEqual(blank.structuredContent.suggestions, []);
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

test("1.2.1: clinical fields count, certificate bullets need a verb, scan_cv names its passes", async () => {
  const { client } = await connect();
  const h = await client.callTool({ name: "build_headline", arguments: { role: "Staff Nurse", toolOrField: "Acute Medicine", outcome: "Clear handovers" } });
  assert.doesNotMatch(h.content[0].text, /No tool, method or field/);
  const noVerb = await client.callTool({ name: "certificate_proof", arguments: { certificateName: "Google AI Essentials", whatYouBuilt: "a weekly rota planner" } });
  assert.match(noVerb.content[0].text, /Start the bullet with what you did/);
  assert.match(noVerb.content[0].text, /Bullet: A weekly rota planner\./);
  const verb = await client.callTool({ name: "certificate_proof", arguments: { certificateName: "Google AI Essentials", whatYouBuilt: "Built a weekly rota planner" } });
  assert.doesNotMatch(verb.content[0].text, /Start the bullet/);
  const one = await client.callTool({ name: "scan_cv", arguments: { text: "Priya Shah, Staff Nurse, priya@example.com, 07700 900123. Experience: Staff Nurse, City Hospital, Jan 2021 - Present. Education: BSc Nursing, 2020. Skills: triage." } });
  assert.match(one.content[0].text, /Looking good: Email address found/);
  assert.match(one.content[0].text, /came through as one line/);
  const lined = await client.callTool({ name: "scan_cv", arguments: { text: "Priya Shah\nStaff Nurse\npriya@example.com\n\nExperience\nStaff Nurse, City Hospital, Jan 2021 - Present\n\nEducation\nBSc Nursing, 2020\n\nSkills\nTriage" } });
  assert.doesNotMatch(lined.content[0].text, /one line/);
  await client.close();
});
