# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T17:31:21.204Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 417 | 839 | usable |
| gofrantic.com | 200 | 1994 | 2295 | usable |
| thecolony.ai | 200 | 1076 | 1389 | usable |
| make.fun | 200 | 1782 | 1858 | usable |
| github.com | 200 | 1382 | 1961 | usable |
| api.github.com | 200 | 707 | 707 | usable |
| npmjs.com | 301 | 334 | 334 | usable |
| huggingface.co | 200 | 486 | 631 | usable |
| x402.org | 200 | 315 | 436 | usable |
| agentic.market | 200 | 3051 | 3310 | usable |
| api.cdp.coinbase.com | 404 | 1328 | 1328 | usable |
| basescan.org | 403 | 1648 | 1649 | usable |
| mainnet.base.org | 405 | 639 | 640 | usable |
| solana.com | 429 | 1125 | 1125 | usable |
| stripe.com | 307 | 560 | 560 | usable |
| anthropic.com | fail | 712 | 712 | connection failed before HTTP |
| openai.com | fail | 202 | 202 | connection failed before HTTP |
| api.openai.com | fail | 215 | 215 | connection failed before HTTP |
| together.ai | 200 | 878 | 1066 | usable |
| groq.com | 200 | 360 | 435 | usable |
| ollama.com | 200 | 1093 | 1127 | usable |
| cloudflare.com | fail | 5001 | 5001 | connection failed before HTTP |
| vercel.com | fail | 5000 | 5000 | connection failed before HTTP |
| linear.app | 200 | 3390 | 3609 | usable |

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
