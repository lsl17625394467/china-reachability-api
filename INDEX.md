# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T20:31:06.834Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 341 | 6419 | usable |
| gofrantic.com | 200 | 674 | 2607 | usable |
| thecolony.ai | 200 | 1320 | 4768 | usable |
| make.fun | 200 | 1095 | 2032 | usable |
| github.com | 200 | 643 | 7284 | usable |
| api.github.com | 200 | 588 | 588 | usable |
| npmjs.com | 301 | 403 | 403 | usable |
| huggingface.co | 200 | 740 | 1249 | usable |
| x402.org | 200 | 422 | 683 | usable |
| agentic.market | 200 | 1420 | 1867 | usable |
| api.cdp.coinbase.com | 404 | 679 | 679 | usable |
| basescan.org | 403 | 449 | 449 | usable |
| mainnet.base.org | 405 | 385 | 385 | usable |
| solana.com | 429 | 396 | 526 | usable |
| stripe.com | 307 | 736 | 736 | usable |
| anthropic.com | fail | 308 | 308 | connection failed before HTTP |
| openai.com | fail | 356 | 356 | connection failed before HTTP |
| api.openai.com | fail | 352 | 352 | connection failed before HTTP |
| together.ai | 301 | 696 | 696 | usable |
| groq.com | 200 | 460 | 951 | usable |
| ollama.com | 200 | 670 | 796 | usable |
| cloudflare.com | 301 | 402 | 402 | usable |
| vercel.com | 200 | 689 | 9339 | usable |
| linear.app | 200 | 662 | 12009 | usable |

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
