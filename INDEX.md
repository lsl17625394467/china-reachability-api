# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T17:32:54.084Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 505 | 1951 | usable |
| gofrantic.com | 200 | 1045 | 2450 | usable |
| thecolony.ai | 200 | 1872 | 4217 | usable |
| make.fun | 200 | 2108 | 3024 | usable |
| github.com | 200 | 818 | 12010 | usable |
| api.github.com | 200 | 5726 | 5809 | usable |
| npmjs.com | 301 | 476 | 476 | usable |
| huggingface.co | 200 | 3130 | 4261 | usable |
| x402.org | 200 | 1334 | 1806 | usable |
| agentic.market | 200 | 1453 | 1528 | usable |
| api.cdp.coinbase.com | 404 | 3591 | 3591 | usable |
| basescan.org | 403 | 746 | 1000 | usable |
| mainnet.base.org | 405 | 243 | 243 | usable |
| solana.com | 429 | 2283 | 2563 | usable |
| stripe.com | 307 | 1765 | 1765 | usable |
| anthropic.com | 301 | 1061 | 1240 | usable |
| openai.com | 200 | 284 | 510 | usable |
| api.openai.com | 421 | 2957 | 2957 | usable |
| together.ai | 301 | 648 | 648 | usable |
| groq.com | 200 | 1975 | 2645 | usable |
| ollama.com | 200 | 566 | 608 | usable |
| cloudflare.com | 301 | 472 | 473 | usable |
| vercel.com | 200 | 1115 | 12010 | usable |
| linear.app | 200 | 615 | 877 | usable |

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
