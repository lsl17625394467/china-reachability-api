# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T05:31:07.287Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1508 | 4282 | usable |
| gofrantic.com | 200 | 2557 | 3622 | usable |
| thecolony.ai | 200 | 2528 | 4446 | usable |
| make.fun | 200 | 1653 | 2091 | usable |
| github.com | 200 | 2511 | 7056 | usable |
| api.github.com | 200 | 2392 | 2396 | usable |
| npmjs.com | 301 | 1198 | 1198 | usable |
| huggingface.co | 200 | 611 | 802 | usable |
| x402.org | 200 | 2117 | 2994 | usable |
| agentic.market | 200 | 2362 | 5033 | usable |
| api.cdp.coinbase.com | 404 | 2244 | 2244 | usable |
| basescan.org | 403 | 1262 | 1283 | usable |
| mainnet.base.org | 405 | 1867 | 1867 | usable |
| solana.com | 429 | 1239 | 1421 | usable |
| stripe.com | 307 | 2527 | 2527 | usable |
| anthropic.com | fail | 1185 | 1185 | connection failed before HTTP |
| openai.com | fail | 2920 | 2920 | connection failed before HTTP |
| api.openai.com | fail | 1209 | 1209 | connection failed before HTTP |
| together.ai | 301 | 2734 | 2734 | usable |
| groq.com | 200 | 2541 | 3145 | usable |
| ollama.com | 200 | 2391 | 2465 | usable |
| cloudflare.com | 301 | 2119 | 2119 | usable |
| vercel.com | 200 | 4771 | 7911 | usable |
| linear.app | 200 | 2278 | 8810 | usable |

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
