# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T08:31:06.803Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1458 | 2646 | usable |
| gofrantic.com | 200 | 1371 | 1885 | usable |
| thecolony.ai | 200 | 1336 | 1948 | usable |
| make.fun | 200 | 1119 | 1267 | usable |
| github.com | 200 | 1338 | 2257 | usable |
| api.github.com | 200 | 1745 | 1850 | usable |
| npmjs.com | 301 | 3430 | 3430 | usable |
| huggingface.co | 200 | 886 | 1098 | usable |
| x402.org | 200 | 897 | 1535 | usable |
| agentic.market | 200 | 1997 | 2358 | usable |
| api.cdp.coinbase.com | 404 | 1545 | 1545 | usable |
| basescan.org | 403 | 1601 | 1601 | usable |
| mainnet.base.org | 405 | 1377 | 1377 | usable |
| solana.com | 429 | 965 | 1384 | usable |
| stripe.com | 307 | 1254 | 1254 | usable |
| anthropic.com | fail | 998 | 998 | connection failed before HTTP |
| openai.com | fail | 2049 | 2049 | connection failed before HTTP |
| api.openai.com | fail | 1218 | 1218 | connection failed before HTTP |
| together.ai | 301 | 2859 | 2859 | usable |
| groq.com | 200 | 1639 | 2100 | usable |
| ollama.com | 200 | 2523 | 2540 | usable |
| cloudflare.com | 301 | 1469 | 1469 | usable |
| vercel.com | 200 | 1027 | 2528 | usable |
| linear.app | 200 | 1880 | 3706 | usable |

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
