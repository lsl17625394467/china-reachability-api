# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T05:31:10.892Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1984 | 6692 | usable |
| gofrantic.com | 200 | 1598 | 2813 | usable |
| thecolony.ai | 200 | 2096 | 4382 | usable |
| make.fun | 200 | 2039 | 2728 | usable |
| github.com | 200 | 2634 | 5899 | usable |
| api.github.com | 200 | 2657 | 2657 | usable |
| npmjs.com | 301 | 1348 | 1348 | usable |
| huggingface.co | 200 | 1263 | 1721 | usable |
| x402.org | 200 | 1343 | 1738 | usable |
| agentic.market | 200 | 1834 | 2601 | usable |
| api.cdp.coinbase.com | 404 | 2631 | 2631 | usable |
| basescan.org | 403 | 975 | 995 | usable |
| mainnet.base.org | 405 | 1161 | 1161 | usable |
| solana.com | 429 | 1566 | 1862 | usable |
| stripe.com | 307 | 1895 | 1895 | usable |
| anthropic.com | fail | 1084 | 1084 | connection failed before HTTP |
| openai.com | fail | 1529 | 1529 | connection failed before HTTP |
| api.openai.com | fail | 755 | 755 | connection failed before HTTP |
| together.ai | 301 | 1279 | 1279 | usable |
| groq.com | 200 | 988 | 1383 | usable |
| ollama.com | 200 | 1419 | 1665 | usable |
| cloudflare.com | 301 | 979 | 980 | usable |
| vercel.com | 200 | 1269 | 4125 | usable |
| linear.app | 200 | 1538 | 4947 | usable |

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
