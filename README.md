# Hirevelle MCP server

Check a LinkedIn profile or CV for buzzwords, AI-sounding phrases and missing results, scan a CV for what applicant tracking software may misread, and compare it with a job ad. The checks are fixed rules, not an AI model: the same text always gets the same result, every flag says why, and nothing is ever invented.

This is the server behind the free tools on [hirevelle.cardzo.co.in](https://hirevelle.cardzo.co.in/), packaged for Claude, ChatGPT and any other MCP client.

## Use it

Hosted, no sign-in:

```
https://mcp.hirevelle.cardzo.co.in/mcp
```

- **Claude:** listed in the Claude connectors directory as Hirevelle. You can also add it under Settings, Connectors, Add custom connector, with the URL above.
- **ChatGPT:** add a custom MCP server, paste the URL and choose no authentication.
- **Claude Code:** `claude mcp add --transport http hirevelle https://mcp.hirevelle.cardzo.co.in/mcp`
- **Gemini CLI:** `gemini extensions install https://github.com/chittychat-studio/hirevelle-mcp`. This repository is a Gemini CLI extension: `gemini-extension.json` connects to the hosted server, and `GEMINI.md` tells the model how to use the tools without inventing anything.

It is listed in the official MCP registry as `in.co.cardzo.hirevelle/mcp`.

## Tools

Every tool is read-only (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`).

| Tool | What it does |
|---|---|
| `check_profile` | Checks a headline, About section and experience bullets, or a whole CV, for buzzwords, AI-sounding phrases, a missing role title, missing results, task-style bullets and certificates without proof. |
| `scan_cv` | Scans CV text for what applicant tracking software may misread: contact details, a title on the first line, plain headings, job date ranges, word count, symbol-font characters, ligatures, decorative bullets and column gaps. It gives no score. |
| `clean_up_text` | Swaps cliches for plain words and removes filler. It only removes or swaps words; it never adds anything. |
| `match_job_ad` | Lists the terms in a job ad that the profile doesn't mention, so you can add the ones that are true. |
| `build_headline` | Builds a headline from three parts: your role, your field or tool, and one real result. |
| `suggest_headlines` | Suggests up to four headlines from a current headline or a whole profile, by reordering and trimming the words given. |
| `certificate_proof` | Turns a course certificate into a line of proof: what you built or did with it. |

There is also one prompt, `rewrite_with_proof`, which asks the model to rewrite a profile using only facts the user gave.

The tools work in English only.

## Privacy

The HTTP server is stateless. Each request gets a new server instance that is closed when the response ends. It writes no logs of request bodies and stores nothing.

## Run it yourself

Needs Node.js 22 or later.

```
npm ci
npm test
npm run stdio      # stdio transport, for Claude Desktop and Claude Code
npm start          # Streamable HTTP on PORT (default 8787), path /mcp
```

`ALLOWED_ORIGINS` (comma-separated) sets which browser origins may call the HTTP server. It defaults to `https://chatgpt.com,https://claude.ai`.

`npm run bundle` builds a single-file stdio server in `dist/` with esbuild.

## Licence

MIT. See [LICENSE](LICENSE). Hirevelle is run by Cardzo Entertainment. Questions: hello@cardzo.co.in
