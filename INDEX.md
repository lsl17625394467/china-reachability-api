# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T11:31:07.779Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1013 | 3503 | usable |
| gofrantic.com | 200 | 1822 | 3283 | usable |
| thecolony.ai | 200 | 1285 | 2429 | usable |
| make.fun | 200 | 1171 | 1776 | usable |
| github.com | 200 | 1313 | 3316 | usable |
| api.github.com | 403 | 3389 | 3389 | usable |
| npmjs.com | 301 | 1006 | 1006 | usable |
| huggingface.co | 200 | 1229 | 1872 | usable |
| x402.org | 200 | 1285 | 1980 | usable |
| agentic.market | 200 | 2470 | 3554 | usable |
| api.cdp.coinbase.com | 404 | 1763 | 1763 | usable |
| basescan.org | 403 | 1996 | 2713 | usable |
| mainnet.base.org | 405 | 1160 | 1160 | usable |
| solana.com | 429 | 961 | 1251 | usable |
| stripe.com | 307 | 1710 | 1710 | usable |
| anthropic.com | fail | 1315 | 1315 | connection failed before HTTP |
| openai.com | fail | 1020 | 1020 | connection failed before HTTP |
| api.openai.com | fail | 2324 | 2324 | connection failed before HTTP |
| together.ai | 301 | 1277 | 1277 | usable |
| groq.com | 200 | 1203 | 2033 | usable |
| ollama.com | 200 | 1480 | 1661 | usable |
| cloudflare.com | 301 | 1632 | 1632 | usable |
| vercel.com | 200 | 1224 | 3821 | usable |
| linear.app | 200 | 2510 | 12021 | usable |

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
