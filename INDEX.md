# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T08:31:07.955Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1122 | 5725 | usable |
| gofrantic.com | 200 | 1275 | 2743 | usable |
| thecolony.ai | 200 | 1359 | 3919 | usable |
| make.fun | 200 | 2131 | 3289 | usable |
| github.com | 200 | 1581 | 7116 | usable |
| api.github.com | 200 | 1071 | 1071 | usable |
| npmjs.com | 301 | 1352 | 1352 | usable |
| huggingface.co | 200 | 1568 | 3349 | usable |
| x402.org | 200 | 1170 | 2205 | usable |
| agentic.market | 200 | 2240 | 3240 | usable |
| api.cdp.coinbase.com | 404 | 1372 | 1372 | usable |
| basescan.org | 403 | 1204 | 1208 | usable |
| mainnet.base.org | 405 | 1262 | 1262 | usable |
| solana.com | 429 | 1052 | 1113 | usable |
| stripe.com | 307 | 1346 | 1346 | usable |
| anthropic.com | 301 | 2366 | 2367 | usable |
| openai.com | 200 | 1491 | 6140 | usable |
| api.openai.com | 421 | 1116 | 1116 | usable |
| together.ai | 301 | 1486 | 1486 | usable |
| groq.com | 200 | 1601 | 2642 | usable |
| ollama.com | 200 | 1382 | 1790 | usable |
| cloudflare.com | 301 | 2189 | 2189 | usable |
| vercel.com | 200 | 1511 | 7395 | usable |
| linear.app | 200 | 1784 | 11987 | usable |

## What this means for agent infrastructure

- Endpoints that resolve to non-CN IPs and are not firewalled tend to connect in 0.2–1.5 s; the ones listed as `fail` never completed DNS/TCP/TLS from China.
- A site "working in the US" says nothing about China: the same host can be 300 ms from Frankfurt and unreachable from Shenzhen.

## Need your own endpoint checked?

- Free (status code only): `GET https://china-reach-audit.2390098382-380.workers.dev/audit?url=<url>`
- Paid, full timings, x402 on Base, $0.10–$0.50: `GET /audit-plus-basic-1`, `/audit-plus-pro-3`, `/audit-plus-max-5` (USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, payTo `0x826119ae07FE1a2230c922AAcB1489E6828Df7dB`).
- Manual: send USDC (Base) and call `/order?tx=<hash>&url=...`.
- MCP: `POST https://china-reach-audit.2390098382-380.workers.dev/mcp` (tools: `china_reachability`, `x402_endpoint_check`).

## Reproduce

```bash
npx @agentcash/discovery china-reach-audit.2390098382-380.workers.dev -v
curl -s "https://china-reach-audit.2390098382-380.workers.dev/audit?url=https://openrouter.ai"
```
