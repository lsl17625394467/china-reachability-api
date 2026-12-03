# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T19:31:14.618Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1006 | 1758 | usable |
| gofrantic.com | 200 | 1216 | 1659 | usable |
| thecolony.ai | 200 | 964 | 1557 | usable |
| make.fun | 200 | 1154 | 1507 | usable |
| github.com | 200 | 1062 | 1861 | usable |
| api.github.com | 200 | 1020 | 1020 | usable |
| npmjs.com | 301 | 936 | 936 | usable |
| huggingface.co | 200 | 1092 | 1488 | usable |
| x402.org | 200 | 1164 | 1566 | usable |
| agentic.market | 200 | 1916 | 2378 | usable |
| api.cdp.coinbase.com | 404 | 1160 | 1160 | usable |
| basescan.org | 403 | 947 | 948 | usable |
| mainnet.base.org | 405 | 930 | 930 | usable |
| solana.com | 429 | 952 | 1095 | usable |
| stripe.com | 307 | 1255 | 1255 | usable |
| anthropic.com | fail | 741 | 741 | connection failed before HTTP |
| openai.com | fail | 728 | 728 | connection failed before HTTP |
| api.openai.com | fail | 739 | 739 | connection failed before HTTP |
| together.ai | 301 | 1217 | 1217 | usable |
| groq.com | 200 | 1218 | 1546 | usable |
| ollama.com | 200 | 1834 | 2066 | usable |
| cloudflare.com | 200 | 2137 | 3278 | usable |
| vercel.com | 200 | 1007 | 1870 | usable |
| linear.app | 200 | 1474 | 2551 | usable |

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
