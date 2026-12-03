# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T17:31:04.809Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1027 | 2915 | usable |
| gofrantic.com | 200 | 2341 | 2914 | usable |
| thecolony.ai | 200 | 1196 | 2005 | usable |
| make.fun | 200 | 1327 | 1564 | usable |
| github.com | 200 | 1085 | 2078 | usable |
| api.github.com | 200 | 1030 | 1033 | usable |
| npmjs.com | 301 | 944 | 944 | usable |
| huggingface.co | 200 | 1024 | 1715 | usable |
| x402.org | 200 | 958 | 1552 | usable |
| agentic.market | 200 | 1947 | 2396 | usable |
| api.cdp.coinbase.com | 404 | 1196 | 1196 | usable |
| basescan.org | 403 | 986 | 1223 | usable |
| mainnet.base.org | 405 | 1261 | 1261 | usable |
| solana.com | 429 | 1074 | 1113 | usable |
| stripe.com | 307 | 1257 | 1257 | usable |
| anthropic.com | fail | 779 | 779 | connection failed before HTTP |
| openai.com | fail | 736 | 736 | connection failed before HTTP |
| api.openai.com | fail | 769 | 769 | connection failed before HTTP |
| together.ai | 301 | 2478 | 2478 | usable |
| groq.com | 200 | 998 | 1328 | usable |
| ollama.com | 200 | 1193 | 1246 | usable |
| cloudflare.com | 301 | 997 | 997 | usable |
| vercel.com | 200 | 999 | 2108 | usable |
| linear.app | 200 | 2382 | 4323 | usable |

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
