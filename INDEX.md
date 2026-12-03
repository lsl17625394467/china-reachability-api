# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T12:31:11.033Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1136 | 3118 | usable |
| gofrantic.com | 200 | 2908 | 4059 | usable |
| thecolony.ai | 200 | 2220 | 3209 | usable |
| make.fun | 200 | 1545 | 1774 | usable |
| github.com | 200 | 1144 | 2462 | usable |
| api.github.com | 200 | 1005 | 1005 | usable |
| npmjs.com | 301 | 682 | 682 | usable |
| huggingface.co | 200 | 1727 | 2593 | usable |
| x402.org | 200 | 1160 | 1857 | usable |
| agentic.market | 200 | 1934 | 2189 | usable |
| api.cdp.coinbase.com | 404 | 1189 | 1189 | usable |
| basescan.org | 403 | 2154 | 2154 | usable |
| mainnet.base.org | 405 | 558 | 558 | usable |
| solana.com | 429 | 814 | 894 | usable |
| stripe.com | 307 | 1731 | 1731 | usable |
| anthropic.com | fail | 587 | 587 | connection failed before HTTP |
| openai.com | fail | 1022 | 1022 | connection failed before HTTP |
| api.openai.com | fail | 808 | 808 | connection failed before HTTP |
| together.ai | 301 | 1327 | 1327 | usable |
| groq.com | 200 | 1074 | 1256 | usable |
| ollama.com | 200 | 1054 | 1060 | usable |
| cloudflare.com | 301 | 1310 | 1310 | usable |
| vercel.com | 200 | 1340 | 3273 | usable |
| linear.app | 200 | 3551 | 4436 | usable |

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
