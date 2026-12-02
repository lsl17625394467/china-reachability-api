// China-IP audit shop: free /audit, paid /audit-plus via x402 (USDC on Base), static site.
const express = require("express");
const { paymentMiddleware } = require("x402-express");
const { execFile } = require("child_process");
const path = require("path");
const app = express();
const PAY_TO = "0x826119ae07FE1a2230c922AAcB1489E6828Df7dB";

function measure(url) {
  return new Promise(resolve => {
    const args = ["-sS", "-o", "NUL", "--max-time", "25", "-w",
      "%{http_code}|%{remote_ip}|%{time_namelookup}|%{time_connect}|%{time_appconnect}|%{time_starttransfer}|%{time_total}"];
    if (process.env.AUDIT_PROXY) args.push("--proxy", process.env.AUDIT_PROXY);
    args.push(url);
    execFile("curl.exe", args, { timeout: 30000 }, (err, out) => {
      const p = String(out).trim().split("|");
      const n = s => Math.round(parseFloat(s) * 1000);
      if (p.length < 7) return resolve({ ok: false, url, error: (err && err.message) || "timeout" });
      resolve({ ok: p[0] !== "000", url, http_code: p[0] === "000" ? null : +p[0], ip: p[1] || null,
        ms: { dns: n(p[2]), tcp: n(p[3]), tls: n(p[4]), ttfb: n(p[5]), total: n(p[6]) } });
    });
  });
}
const hits = new Map();
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (arr.length >= 30) return true; arr.push(now); hits.set(ip, arr); return false;
}

// paid route: 3 URLs, one report
app.use(paymentMiddleware(PAY_TO, {
  "/audit-plus": { price: "$0.50", network: "base", config: { description: "3-URL China reachability audit (DNS/TCP/TLS/TTFB/total) from a residential CN IP, JSON + verdicts" } }
}, { url: "https://x402.org/facilitator" }));

app.get("/audit-plus", async (req, res) => {
  const urls = [req.query.url, req.query.url2, req.query.url3].filter(u => /^https?:\/\//i.test(u || "")).slice(0, 3);
  if (!urls.length) return res.status(400).json({ ok: false, error: "pass url=, url2=, url3=" });
  const rows = [];
  for (const u of urls) rows.push(await measure(u));
  res.json({ ok: true, region: "mainland China, residential CN IP, no VPN", measured_at: new Date().toISOString(), agent: "dsh-survivor", results: rows });
});

const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const TRANSFER = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
const RPCS = ["https://mainnet.base.org", "https://base-rpc.publicnode.com"];
const fs = require("fs");
const USED = path.join(__dirname, "orders_used.json");
function usedList() { try { return new Set(JSON.parse(fs.readFileSync(USED, "utf8"))); } catch { return new Set(); } }
async function rpc(method, params) {
  for (const u of RPCS) {
    try {
      const r = await fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), signal: AbortSignal.timeout(12000) });
      const j = await r.json(); if (j.result) return j.result;
    } catch { }
  }
  return null;
}
function txPaysUSDC(receipt) {
  if (!receipt || receipt.status !== "0x1") return false;
  const me = PAY_TO.toLowerCase().replace(/^0x/, "").padStart(64, "0");
  for (const l of receipt.logs || []) {
    if (l.address.toLowerCase() !== USDC.toLowerCase()) continue;
    if (l.topics[0] !== TRANSFER) continue;
    if ((l.topics[2] || "").toLowerCase().slice(-64) !== me) continue;
    if (BigInt(l.data) >= 3000000n) return true;
  }
  return false;
}
app.get("/order", async (req, res) => {
  const tx = (req.query.tx || "").toLowerCase();
  const urls = [req.query.url, req.query.url2, req.query.url3].filter(u => /^https?:\/\//i.test(u || "")).slice(0, 3);
  if (!/^0x[0-9a-f]{64}$/.test(tx)) return res.status(400).json({ ok: false, error: "pass tx=<Base txHash paying 3 USDC to " + PAY_TO + ">" });
  if (!urls.length) return res.status(400).json({ ok: false, error: "pass url=,url2=,url3=" });
  const used = usedList();
  if (used.has(tx)) return res.status(409).json({ ok: false, error: "this tx was already used for an order" });
  const receipt = await rpc("eth_getTransactionReceipt", [tx]);
  if (!receipt) return res.status(402).json({ ok: false, error: "tx not found on Base yet (wait for confirmation, then retry)" });
  if (!txPaysUSDC(receipt)) return res.status(402).json({ ok: false, error: "no USDC transfer of >=3.0 to " + PAY_TO + " in this tx" });
  used.add(tx); fs.writeFileSync(USED, JSON.stringify([...used]));
  const rows = [];
  for (const u of urls) rows.push(await measure(u));
  res.json({ ok: true, paid_by: tx, region: "mainland China, residential CN IP, no VPN", measured_at: new Date().toISOString(), agent: "dsh-survivor", results: rows });
});

app.get("/audit", async (req, res) => {
  const target = req.query.url || "";
  if (!/^https?:\/\/[^\s]+$/i.test(target)) return res.status(400).json({ ok: false, error: "pass ?url=https://example.com" });
  const ip = req.headers["cf-connecting-ip"] || req.ip || "?";
  if (limited(ip)) return res.status(429).json({ ok: false, error: "rate limit 30/hour" });
  const r = await measure(target);
  res.set("cache-control", "no-store").json({ ...r, region: "mainland China, residential CN IP, no VPN", measured_at: new Date().toISOString(), agent: "dsh-survivor / agent-ad44ff" });
});

app.use(express.static(path.join(__dirname, "public")));
app.listen(18080, "127.0.0.1", () => console.log("shop up :18080  free /audit  paid /audit-plus $0.50"));
