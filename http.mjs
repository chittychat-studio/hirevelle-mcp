#!/usr/bin/env node
import { createServer as createNodeServer } from "node:http";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.mjs";

export const BODY_LIMIT = 200 * 1024;
export const BATCH_LIMIT = 5;

const asset = name => readFileSync(new URL(`./public/${name}`, import.meta.url));
const STATIC = {
  "/favicon.ico": { type: "image/x-icon", body: asset("favicon.ico") },
  "/icon-192.png": { type: "image/png", body: asset("icon-192.png") },
  "/": {
    type: "text/html; charset=utf-8",
    body: Buffer.from(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Hirevelle MCP server</title><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/icon-192.png"></head><body><p>Hirevelle MCP server. Connect at /mcp. Website: <a href="https://hirevelle.cardzo.co.in/">hirevelle.cardzo.co.in</a></p></body></html>`)
  }
};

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
    let url;
    try { url = new URL(req.url, "http://localhost"); } catch { rpcError(res, 400, -32600, "Bad request"); return; }
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.includes(origin)) { rpcError(res, 403, -32600, "Origin not allowed."); return; }
    if (origin) {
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
      res.end(JSON.stringify({ ok: true, name: "hirevelle", tools: 7 }));
      return;
    }
    if (url.pathname === "/.well-known/openai-apps-challenge" && req.method === "GET") {
      const token = process.env.OPENAI_APPS_CHALLENGE;
      if (!token) { res.writeHead(404, { "Content-Type": "text/plain" }); res.end("Not found"); return; }
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(token);
      return;
    }
    const file = STATIC[url.pathname];
    if (file && (req.method === "GET" || req.method === "HEAD")) {
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.writeHead(200, { "Content-Type": file.type, "Content-Length": file.body.length });
      res.end(req.method === "HEAD" ? undefined : file.body);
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
    if (Array.isArray(body) && body.length > BATCH_LIMIT) { rpcError(res, 400, -32600, "Too many requests in one batch."); return; }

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
