# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T05:31:07.514Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1305 | 1950 | usable |
| gofrantic.com | 200 | 1509 | 2010 | usable |
| thecolony.ai | 200 | 1193 | 1593 | usable |
| make.fun | 200 | 1185 | 1535 | usable |
| github.com | 200 | 2342 | 3497 | usable |
| api.github.com | 200 | 1019 | 1019 | usable |
| npmjs.com | 301 | 1030 | 1030 | usable |
| huggingface.co | 200 | 969 | 1924 | usable |
| x402.org | 200 | 2442 | 2736 | usable |
| agentic.market | 200 | 2747 | 3027 | usable |
| api.cdp.coinbase.com | 404 | 2804 | 2804 | usable |
| basescan.org | 403 | 1077 | 1083 | usable |
| mainnet.base.org | 405 | 2017 | 2017 | usable |
| solana.com | 429 | 1827 | 1827 | usable |
| stripe.com | 307 | 963 | 963 | usable |
| anthropic.com | fail | 1054 | 1054 | connection failed before HTTP |
| openai.com | fail | 700 | 700 | connection failed before HTTP |
| api.openai.com | fail | 1801 | 1801 | connection failed before HTTP |
| together.ai | 301 | 3506 | 3506 | usable |
| groq.com | 200 | 807 | 1026 | usable |
| ollama.com | 200 | 1142 | 1224 | usable |
| cloudflare.com | 301 | 1179 | 1179 | usable |
| vercel.com | 200 | 744 | 1868 | usable |
| linear.app | 200 | 2280 | 4445 | usable |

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
