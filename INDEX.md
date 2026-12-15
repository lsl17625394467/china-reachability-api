# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T01:32:55.315Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 520 | 1366 | usable |
| gofrantic.com | 200 | 723 | 1731 | usable |
| thecolony.ai | 200 | 860 | 1672 | usable |
| make.fun | 200 | 835 | 1064 | usable |
| github.com | 200 | 3345 | 6137 | usable |
| api.github.com | 200 | 305 | 305 | usable |
| npmjs.com | 301 | 1212 | 1212 | usable |
| huggingface.co | 200 | 1104 | 2157 | usable |
| x402.org | 200 | 786 | 1430 | usable |
| agentic.market | 200 | 1528 | 1609 | usable |
| api.cdp.coinbase.com | 404 | 1075 | 1075 | usable |
| basescan.org | 403 | 587 | 588 | usable |
| mainnet.base.org | 405 | 222 | 222 | usable |
| solana.com | 429 | 1679 | 2249 | usable |
| stripe.com | 307 | 452 | 452 | usable |
| anthropic.com | 301 | 1510 | 1510 | usable |
| openai.com | 200 | 267 | 496 | usable |
| api.openai.com | 421 | 3706 | 3706 | usable |
| together.ai | 301 | 594 | 594 | usable |
| groq.com | 200 | 266 | 331 | usable |
| ollama.com | 200 | 564 | 605 | usable |
| cloudflare.com | 301 | 484 | 484 | usable |
| vercel.com | 200 | 468 | 715 | usable |
| linear.app | 200 | 633 | 908 | usable |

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
