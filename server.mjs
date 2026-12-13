import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { checkProfile, cleanUp, matchJobAd, buildHeadline, suggestHeadlines, certificateProof, scanCv } from "./core/hirevelle-rules.mjs";

const ANNOTATIONS = { readOnlyHint: true, openWorldHint: false, idempotentHint: true, destructiveHint: false };
const PROMISE = "It uses fixed rules, not AI, never invents achievements, and stores nothing.";

const reply = (data, summary) => ({
  content: [{ type: "text", text: summary }],
  structuredContent: data
});

export function createServer() {
  const server = new McpServer({ name: "hirevelle", version: "1.2.1" });

  server.registerTool("check_profile", {
    title: "Check a LinkedIn profile or CV",
    description: `Checks a LinkedIn headline, About section and experience bullets, or a pasted CV, for buzzwords, AI-sounding phrases, a missing role title, missing results, task-style bullets and certificates without proof. Pass the whole profile or CV as "text", or the parts separately. Text that reads as a CV (two of: an email address, a phone number, a standard CV heading) skips the LinkedIn-only headline and About rules. English only. ${PROMISE}`,
    inputSchema: {
      text: z.string().max(20000).optional().describe("The whole profile or CV in one go. For a profile, the first line is read as the headline."),
      headline: z.string().max(400).optional().describe("Headline only. Overrides the headline found in text."),
      about: z.string().max(5000).optional().describe("About section only. Overrides the About found in text."),
      bullets: z.string().max(8000).optional().describe("Experience bullets, one per line. Overrides the bullets found in text.")
    },
    annotations: { ...ANNOTATIONS, title: "Check a LinkedIn profile or CV" }
  }, async args => {
    const r = checkProfile(args);
    const fixes = r.checks.filter(c => !c.ok);
    const summary = r.total
      ? `${r.passed} of ${r.total} checks passed.` + (fixes.length ? " To fix: " + fixes.map(c => `${c.scope}: ${c.title}`).join("; ") + "." : "")
      : "Nothing to check. Paste a headline, About section or bullets.";
    return reply(r, summary);
  });

  server.registerTool("scan_cv", {
    title: "Scan a CV for applicant tracking systems",
    description: `Scans CV text the way applicant tracking software reads it: email and phone in the main text, a name on the first line, plain Experience, Education and Skills headings, job date ranges, word count, symbol-font characters, joined letters, decorative bullets, letter-spaced words and column gaps. Returns the rows to fix and the rows that passed. It gives no score. English only. ${PROMISE}`,
    inputSchema: {
      text: z.string().max(20000).describe("The CV as plain text, copied from the file.")
    },
    annotations: { ...ANNOTATIONS, title: "Scan a CV for applicant tracking systems" }
  }, async args => {
    const r = scanCv(args);
    const oneLine = String(args.text || "").trim().split(/\n+/).length < 3 && r.toFix.some(c => /heading/i.test(c.title));
    const summary = r.toFix.length + r.passed.length
      ? `${r.toFix.length} to fix, ${r.passed.length} looking good.` + (r.toFix.length ? " To fix: " + r.toFix.map(c => c.title).join("; ") + "." : "")
        + (r.passed.length ? " Looking good: " + r.passed.map(c => c.title).join("; ") + "." : "")
        + (oneLine ? " The text came through as one line, so headings could not be read on lines of their own. Paste the CV with its line breaks to check them." : "")
      : "Nothing to scan. Paste the CV text.";
    return reply(r, summary);
  });

  server.registerTool("clean_up_text", {
    title: "Clean up buzzwords and AI phrases",
    description: `Swaps clichés for plain words and removes filler from a headline, About section or bullets. It only removes or swaps words; it never adds anything. ${PROMISE}`,
    inputSchema: {
      text: z.string().max(10000).describe("The text to clean up."),
      isHeadline: z.boolean().optional().describe("True when the text is a headline, so empty segments like \"Team player\" are dropped.")
    },
    annotations: { ...ANNOTATIONS, title: "Clean up buzzwords and AI phrases" }
  }, async args => {
    const r = cleanUp(args);
    return reply(r, r.changes.length ? `${r.changes.length} change${r.changes.length > 1 ? "s" : ""}: ${r.changes.join("; ")}.\n\n${r.text}` : "Nothing to clean up.");
  });

  server.registerTool("match_job_ad", {
    title: "Compare a profile with a job ad",
    description: `Lists the skills and acronyms a job ad asks for that the profile or CV never mentions, and the ones it already covers. Works from a fixed skills list, so it can miss terms. Only add a missing term if it is true. ${PROMISE}`,
    inputSchema: {
      jobAd: z.string().max(15000).describe("The full job ad, including requirements."),
      profileText: z.string().max(20000).describe("The profile or CV text to compare.")
    },
    annotations: { ...ANNOTATIONS, title: "Compare a profile with a job ad" }
  }, async args => {
    const r = matchJobAd(args);
    const summary = `${r.missing.length} missing, ${r.present.length} already covered.` +
      (r.missing.length ? ` Missing: ${r.missing.map(m => m.term).join(", ")}.` : "") + " " + r.notes.join(" ");
    return reply(r, summary);
  });

  server.registerTool("build_headline", {
    title: "Build a headline from three parts",
    description: `Joins what you do, what you know and what changes because of you into one headline, then checks it. It uses only the words given. ${PROMISE}`,
    inputSchema: {
      role: z.string().max(80).describe("The role, e.g. Staff Nurse."),
      toolOrField: z.string().max(80).optional().describe("A tool, method, setting or field, e.g. NHS acute medicine."),
      outcome: z.string().max(140).optional().describe("What changes because of you, in plain words. Use a number only if it is true.")
    },
    annotations: { ...ANNOTATIONS, title: "Build a headline from three parts" }
  }, async args => {
    const r = buildHeadline(args);
    const fixes = r.checks.filter(c => !c.ok);
    return reply(r, r.headline ? `${r.headline}\n(${r.length} characters${r.overLimit ? ", over LinkedIn's 220 limit" : ""}${fixes.length ? "; to fix: " + fixes.map(c => c.title).join("; ") : ""})` : "Give at least a role.");
  });

  server.registerTool("suggest_headlines", {
    title: "Suggest headlines from a profile",
    description: `Takes a current headline or a whole profile and returns up to four ready headlines: proof first, certificates first, search terms first and a short one. It only reorders and trims the words given, swaps clichés for plain words, drops buzzword parts and the employer name, and checks each result. ${PROMISE}`,
    inputSchema: {
      text: z.string().max(20000).describe("The current headline, or the whole profile with the headline on the first line.")
    },
    annotations: { ...ANNOTATIONS, title: "Suggest headlines from a profile" }
  }, async args => {
    const r = suggestHeadlines(args);
    return reply(r, r.suggestions.length
      ? r.suggestions.map(s => `${s.label}: ${s.headline} (${s.length} characters${s.toFix ? `, ${s.toFix} to fix` : ""})`).join("\n") + "\n" + r.note
      : r.note);
  });

  server.registerTool("certificate_proof", {
    title: "Turn a certificate into proof",
    description: `Formats a certificate for LinkedIn's Licenses & certifications section and turns what was built or changed with it into an experience bullet. Warns when the text describes studying rather than doing. ${PROMISE}`,
    inputSchema: {
      certificateName: z.string().max(200).describe("The certificate's exact name, as the issuer writes it."),
      issuer: z.string().max(120).optional().describe("Who issued it."),
      whatYouBuilt: z.string().max(400).optional().describe("What was built or changed using it."),
      result: z.string().max(300).optional().describe("The result, only if it can be backed up.")
    },
    annotations: { ...ANNOTATIONS, title: "Turn a certificate into proof" }
  }, async args => {
    const r = certificateProof(args);
    return reply(r, [r.licenseEntry && `Licenses & certifications: ${r.licenseEntry}`, r.bullet && `Bullet: ${r.bullet}`, r.warning].filter(Boolean).join("\n") || "Give the certificate name.");
  });

  server.registerPrompt("rewrite_with_proof", {
    title: "Rewrite a profile using only real facts",
    description: "Rewrites a LinkedIn profile or CV from the user's own facts, asks for missing numbers instead of inventing them, then checks the result.",
    argsSchema: {
      profile: z.string().max(20000).describe("The current profile or CV text."),
      targetRole: z.string().optional().describe("The role the user is aiming for.")
    }
  }, ({ profile, targetRole }) => ({
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: [
          "Rewrite my LinkedIn profile (headline, About section and experience bullets)" + (targetRole ? ` for ${targetRole} roles` : "") + ".",
          "Rules:",
          "1. Use only facts I have given you. Never invent an achievement, employer, number or skill.",
          "2. Where a bullet needs a result and I have not given one, ask me for the real number or outcome instead of making one up. List those questions at the end.",
          "3. Use plain words. Avoid buzzwords and AI-sounding phrases.",
          "4. When the draft is ready, call the check_profile tool on it and fix anything it flags that you can fix with my facts.",
          "",
          "My current profile:",
          profile
        ].join("\n")
      }
    }]
  }));

  return server;
}
