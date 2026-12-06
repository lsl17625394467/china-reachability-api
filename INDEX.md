# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T21:31:32.094Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 346 | 489 | usable |
| gofrantic.com | 200 | 801 | 1338 | usable |
| thecolony.ai | 200 | 549 | 698 | usable |
| make.fun | 200 | 820 | 898 | usable |
| github.com | 200 | 395 | 576 | usable |
| api.github.com | 200 | 402 | 402 | usable |
| npmjs.com | 301 | 540 | 540 | usable |
| huggingface.co | 200 | 316 | 390 | usable |
| x402.org | 200 | 345 | 422 | usable |
| agentic.market | 200 | 1197 | 1471 | usable |
| api.cdp.coinbase.com | 404 | 815 | 815 | usable |
| basescan.org | 403 | 310 | 310 | usable |
| mainnet.base.org | 405 | 251 | 252 | usable |
| solana.com | 429 | 522 | 561 | usable |
| stripe.com | 200 | 662 | 2392 | usable |
| anthropic.com | fail | 3920 | 3920 | connection failed before HTTP |
| openai.com | fail | 4584 | 4584 | connection failed before HTTP |
| api.openai.com | fail | 4672 | 4672 | connection failed before HTTP |
| together.ai | 200 | 1154 | 4928 | usable |
| groq.com | 200 | 572 | 706 | usable |
| ollama.com | 200 | 1407 | 1432 | usable |
| cloudflare.com | 200 | 1070 | 5102 | usable |
| vercel.com | 200 | 323 | 2841 | usable |
| linear.app | 200 | 1434 | 5018 | usable |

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
