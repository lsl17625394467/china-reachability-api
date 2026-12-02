#!/usr/bin/env node
"use strict";

const BASE = (process.env.CHINA_REACH_BASE || "https://china-reach-audit.2390098382-380.workers.dev").replace(/\/$/, "");
const PROTOCOL = "2025-06-18";
const VERSION = "0.1.0";

const TOOLS = [
  {
    name: "china_reachability",
    description:
      "Measure whether 1-3 URLs actually load from a real mainland-China residential IP (no VPN): HTTP status, edge IP, DNS/TCP/TLS/TTFB/total latency in ms. Useful for checking whether a site or API is reachable inside China.",
    inputSchema: {
      type: "object",
      properties: {
        urls: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 3,
          description: "Absolute http(s) URLs to measure",
        },
      },
      required: ["urls"],
    },
  },
  {
    name: "x402_endpoint_check",
    description:
      "Validate that an x402 paid API endpoint is standards-compliant: request it without payment and inspect the HTTP 402 challenge (scheme, network, atomic amount, payTo, resource URL). Returns a list of concrete problems.",
    inputSchema: {
      type: "object",
      properties: { url: { type: "string", description: "Absolute URL of the paid x402 endpoint" } },
      required: ["url"],
    },
  },
];

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }
function reply(id, result) { send({ jsonrpc: "2.0", id, result }); }
function fail(id, code, message) { send({ jsonrpc: "2.0", id, error: { code, message } }); }

function parseBody(text, contentType) {
  if (contentType && contentType.includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    if (lines.length) return lines[lines.length - 1].slice(5).trim();
  }
  return text;
}

async function rpc(method, params) {
  const res = await fetch(BASE + "/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    signal: AbortSignal.timeout(120000),
  });
  const text = await res.text();
  const payload = parseBody(text, res.headers.get("content-type") || "");
  let j;
  try { j = JSON.parse(payload); } catch {
    throw new Error("bad upstream response (HTTP " + res.status + "): " + text.slice(0, 200));
  }
  if (j.error) throw new Error(j.error.message || JSON.stringify(j.error));
  return j.result;
}

async function handle(msg) {
  const id = msg.id;
  const method = msg.method;
  const params = msg.params;
  const notification = id === undefined || id === null;
  try {
    switch (method) {
      case "initialize":
        return reply(id, {
          protocolVersion: PROTOCOL,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "china-reach", version: VERSION },
          instructions:
            "China reachability measurements from a real mainland-China residential IP, plus x402 endpoint validation. Requires outbound HTTPS.",
        });
      case "notifications/initialized":
      case "notifications/cancelled":
        return;
      case "ping":
        return reply(id, {});
      case "tools/list":
        return reply(id, { tools: TOOLS });
      case "tools/call": {
        const name = params && params.name;
        if (!TOOLS.some((t) => t.name === name)) return fail(id, -32602, "Unknown tool: " + name);
        const result = await rpc("tools/call", params);
        return reply(id, result);
      }
      default:
        if (notification) return;
        return fail(id, -32601, "Method not found: " + method);
    }
  } catch (e) {
    if (notification) return;
    return reply(id, { content: [{ type: "text", text: "Error: " + (e.message || String(e)) }], isError: true });
  }
}

let buf = "";
let pending = 0;
let ending = false;
function maybeExit() { if (ending && pending === 0) process.stdin.pause(); }
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    pending += 1;
    handle(msg).finally(() => { pending -= 1; maybeExit(); });
  }
});
process.stdin.on("end", () => { ending = true; maybeExit(); });
