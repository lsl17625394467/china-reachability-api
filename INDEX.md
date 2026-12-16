# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T05:33:17.780Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 642 | 2539 | usable |
| gofrantic.com | 200 | 2736 | 3251 | usable |
| thecolony.ai | 200 | 856 | 2734 | usable |
| make.fun | 200 | 865 | 1572 | usable |
| github.com | 200 | 392 | 12005 | usable |
| api.github.com | 200 | 1381 | 1382 | usable |
| npmjs.com | 301 | 491 | 491 | usable |
| huggingface.co | 200 | 3210 | 5435 | usable |
| x402.org | 200 | 1558 | 2065 | usable |
| agentic.market | 200 | 2644 | 2740 | usable |
| api.cdp.coinbase.com | 404 | 5587 | 5587 | usable |
| basescan.org | 403 | 659 | 660 | usable |
| mainnet.base.org | 405 | 262 | 262 | usable |
| solana.com | 429 | 3086 | 4882 | usable |
| stripe.com | 307 | 3282 | 3282 | usable |
| anthropic.com | 301 | 505 | 505 | usable |
| openai.com | 200 | 300 | 549 | usable |
| api.openai.com | fail | 12005 | 12005 | connection failed before HTTP |
| together.ai | fail | 118 | 118 | connection failed before HTTP |
| groq.com | 200 | 4462 | 7525 | usable |
| ollama.com | 200 | 547 | 1118 | usable |
| cloudflare.com | 301 | 1040 | 1040 | usable |
| vercel.com | 200 | 1213 | 12008 | usable |
| linear.app | 200 | 987 | 1265 | usable |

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
