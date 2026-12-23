# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T12:20:35.024Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 563 | 2287 | usable |
| gofrantic.com | 200 | 1522 | 2777 | usable |
| thecolony.ai | 200 | 1462 | 2391 | usable |
| make.fun | 200 | 795 | 2010 | usable |
| github.com | 200 | 342 | 12009 | usable |
| api.github.com | 200 | 3254 | 3254 | usable |
| npmjs.com | 301 | 496 | 496 | usable |
| huggingface.co | 200 | 4516 | 5768 | usable |
| x402.org | 200 | 1113 | 1417 | usable |
| agentic.market | 200 | 1524 | 1623 | usable |
| api.cdp.coinbase.com | 404 | 3284 | 3284 | usable |
| basescan.org | 403 | 958 | 959 | usable |
| mainnet.base.org | 405 | 229 | 229 | usable |
| solana.com | 429 | 3052 | 4027 | usable |
| stripe.com | 307 | 2475 | 2475 | usable |
| anthropic.com | 301 | 480 | 480 | usable |
| openai.com | 200 | 279 | 491 | usable |
| api.openai.com | 421 | 2376 | 2376 | usable |
| together.ai | 301 | 622 | 622 | usable |
| groq.com | 200 | 755 | 1265 | usable |
| ollama.com | 200 | 924 | 1734 | usable |
| cloudflare.com | 301 | 850 | 850 | usable |
| vercel.com | 200 | 663 | 12009 | usable |
| linear.app | 200 | 658 | 936 | usable |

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
