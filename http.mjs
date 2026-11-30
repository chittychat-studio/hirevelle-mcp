#!/usr/bin/env node
import { createServer as createNodeServer } from "node:http";
import { pathToFileURL } from "node:url";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.mjs";

export const BODY_LIMIT = 200 * 1024;

const rpcError = (res, status, code, message) => {
  if (res.headersSent) return;
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ jsonrpc: "2.0", error: { code, message }, id: null }));
};

const readBody = req => new Promise((resolve, reject) => {
  let size = 0, tooBig = false; const chunks = [];
  req.on("data", c => {
    size += c.length;
    if (size > BODY_LIMIT) {
      tooBig = true; chunks.length = 0;
      if (size > BODY_LIMIT * 10) req.destroy();
      return;
    }
    chunks.push(c);
  });
  req.on("end", () => (tooBig ? reject(Object.assign(new Error("too large"), { status: 413 })) : resolve(Buffer.concat(chunks).toString("utf8"))));
  req.on("error", reject);
});

export function createHttpServer({ allowedOrigins = (process.env.ALLOWED_ORIGINS || "https://chatgpt.com,https://claude.ai").split(",").map(s => s.trim()).filter(Boolean) } = {}) {
  return createNodeServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const origin = req.headers.origin;
    if (origin && allowedOrigins.includes(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID");
      res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
    }
    res.setHeader("Cache-Control", "no-store");

    if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }
    if (url.pathname === "/health" && req.method === "GET") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, name: "hirevelle", tools: 5 }));
      return;
    }
    if (url.pathname === "/.well-known/openai-apps-challenge" && req.method === "GET") {
      const token = process.env.OPENAI_APPS_CHALLENGE;
      if (!token) { res.writeHead(404, { "Content-Type": "text/plain" }); res.end("Not found"); return; }
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(token);
      return;
    }
    if (url.pathname !== "/mcp") { rpcError(res, 404, -32601, "Not found"); return; }
    if (req.method !== "POST") { res.setHeader("Allow", "POST"); rpcError(res, 405, -32000, "Method not allowed."); return; }

    let body;
    try {
      const raw = await readBody(req);
      body = raw ? JSON.parse(raw) : undefined;
    } catch (e) {
      if (e && e.status === 413) { rpcError(res, 413, -32600, "Request body too large."); return; }
      rpcError(res, 400, -32700, "Parse error");
      return;
    }

    const server = createServer();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on("close", () => { transport.close(); server.close(); });
    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch {
      rpcError(res, 500, -32603, "Internal server error");
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 8787;
  createHttpServer().listen(port, () => process.stdout.write(`hirevelle MCP listening on :${port}/mcp\n`));
}
