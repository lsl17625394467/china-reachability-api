# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T01:55:28.391Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 657 | 2007 | usable |
| gofrantic.com | 200 | 818 | 2196 | usable |
| thecolony.ai | 200 | 736 | 2044 | usable |
| make.fun | 200 | 1026 | 1218 | usable |
| github.com | 200 | 421 | 9351 | usable |
| api.github.com | 200 | 440 | 440 | usable |
| npmjs.com | 301 | 628 | 628 | usable |
| huggingface.co | fail | 12001 | 12001 | connection failed before HTTP |
| x402.org | 200 | 870 | 1090 | usable |
| agentic.market | 200 | 1778 | 1998 | usable |
| api.cdp.coinbase.com | fail | 305 | 305 | connection failed before HTTP |
| basescan.org | 403 | 851 | 854 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | fail | 12013 | 12013 | connection failed before HTTP |
| stripe.com | 307 | 446 | 446 | usable |
| anthropic.com | 301 | 611 | 611 | usable |
| openai.com | 200 | 272 | 489 | usable |
| api.openai.com | fail | 12003 | 12003 | connection failed before HTTP |
| together.ai | fail | 81 | 81 | connection failed before HTTP |
| groq.com | 200 | 273 | 338 | usable |
| ollama.com | 200 | 901 | 967 | usable |
| cloudflare.com | 301 | 657 | 657 | usable |
| vercel.com | 200 | 251 | 499 | usable |
| linear.app | 200 | 1867 | 2533 | usable |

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
