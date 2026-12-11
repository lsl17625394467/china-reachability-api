# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-11T09:46:51.530Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 759 | 2790 | usable |
| gofrantic.com | 200 | 1987 | 3089 | usable |
| thecolony.ai | 200 | 942 | 2206 | usable |
| make.fun | 200 | 1002 | 1682 | usable |
| github.com | 200 | 776 | 12004 | usable |
| api.github.com | 200 | 320 | 454 | usable |
| npmjs.com | 301 | 1218 | 1218 | usable |
| huggingface.co | 200 | 1236 | 1374 | usable |
| x402.org | 200 | 758 | 1099 | usable |
| agentic.market | 200 | 1222 | 1302 | usable |
| api.cdp.coinbase.com | 404 | 1010 | 1010 | usable |
| basescan.org | 403 | 819 | 1052 | usable |
| mainnet.base.org | 405 | 233 | 233 | usable |
| solana.com | 429 | 1006 | 1006 | usable |
| stripe.com | 307 | 1869 | 1869 | usable |
| anthropic.com | 301 | 486 | 486 | usable |
| openai.com | 200 | 334 | 539 | usable |
| api.openai.com | 421 | 563 | 563 | usable |
| together.ai | 301 | 706 | 706 | usable |
| groq.com | 200 | 1342 | 3766 | usable |
| ollama.com | 200 | 1259 | 1456 | usable |
| cloudflare.com | 301 | 461 | 461 | usable |
| vercel.com | 200 | 4038 | 12007 | usable |
| linear.app | 200 | 1671 | 1942 | usable |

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
