# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T13:32:51.968Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 520 | 2651 | usable |
| gofrantic.com | 200 | 795 | 1562 | usable |
| thecolony.ai | 200 | 941 | 3111 | usable |
| make.fun | 200 | 1458 | 1970 | usable |
| github.com | 200 | 2255 | 3808 | usable |
| api.github.com | 200 | 747 | 1445 | usable |
| npmjs.com | 301 | 1598 | 1598 | usable |
| huggingface.co | 200 | 2473 | 4022 | usable |
| x402.org | 200 | 744 | 1582 | usable |
| agentic.market | 200 | 1288 | 1537 | usable |
| api.cdp.coinbase.com | 404 | 1789 | 1789 | usable |
| basescan.org | 403 | 1571 | 1571 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 1047 | 1340 | usable |
| stripe.com | 307 | 4376 | 4376 | usable |
| anthropic.com | 301 | 1490 | 1491 | usable |
| openai.com | 200 | 280 | 485 | usable |
| api.openai.com | 421 | 1583 | 1583 | usable |
| together.ai | 301 | 1291 | 1291 | usable |
| groq.com | 200 | 924 | 2120 | usable |
| ollama.com | 200 | 2138 | 2345 | usable |
| cloudflare.com | 301 | 691 | 1267 | usable |
| vercel.com | 200 | 2108 | 12013 | usable |
| linear.app | 200 | 631 | 886 | usable |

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
