# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T23:31:08.506Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 553 | 5602 | usable |
| gofrantic.com | 200 | 752 | 2455 | usable |
| thecolony.ai | 200 | 498 | 3801 | usable |
| make.fun | 200 | 723 | 1803 | usable |
| github.com | 200 | 785 | 6795 | usable |
| api.github.com | 200 | 582 | 582 | usable |
| npmjs.com | 301 | 399 | 399 | usable |
| huggingface.co | 200 | 687 | 2270 | usable |
| x402.org | 200 | 706 | 1614 | usable |
| agentic.market | 200 | 1270 | 2415 | usable |
| api.cdp.coinbase.com | 404 | 940 | 940 | usable |
| basescan.org | 403 | 464 | 465 | usable |
| mainnet.base.org | 405 | 612 | 612 | usable |
| solana.com | 429 | 489 | 596 | usable |
| stripe.com | 307 | 666 | 666 | usable |
| anthropic.com | fail | 265 | 265 | connection failed before HTTP |
| openai.com | fail | 258 | 258 | connection failed before HTTP |
| api.openai.com | fail | 272 | 272 | connection failed before HTTP |
| together.ai | 301 | 1663 | 1663 | usable |
| groq.com | 200 | 700 | 1488 | usable |
| ollama.com | 200 | 720 | 892 | usable |
| cloudflare.com | 301 | 379 | 379 | usable |
| vercel.com | 200 | 515 | 6642 | usable |
| linear.app | 200 | 1113 | 11911 | usable |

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
