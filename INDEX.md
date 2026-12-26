# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-26T06:20:57.148Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2169 | 4417 | usable |
| gofrantic.com | 200 | 1039 | 3019 | usable |
| thecolony.ai | 200 | 2100 | 5640 | usable |
| make.fun | 200 | 2071 | 3131 | usable |
| github.com | 200 | 267 | 12007 | usable |
| api.github.com | 200 | 417 | 500 | usable |
| npmjs.com | 301 | 485 | 485 | usable |
| huggingface.co | 200 | 3824 | 12885 | usable |
| x402.org | 200 | 978 | 1454 | usable |
| agentic.market | 200 | 1594 | 1692 | usable |
| api.cdp.coinbase.com | 404 | 2946 | 2946 | usable |
| basescan.org | 403 | 575 | 576 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 4169 | 4767 | usable |
| stripe.com | 307 | 435 | 435 | usable |
| anthropic.com | 301 | 466 | 466 | usable |
| openai.com | 200 | 290 | 532 | usable |
| api.openai.com | 421 | 1851 | 1851 | usable |
| together.ai | fail | 16 | 16 | connection failed before HTTP |
| groq.com | 200 | 289 | 354 | usable |
| ollama.com | 200 | 737 | 938 | usable |
| cloudflare.com | 301 | 484 | 484 | usable |
| vercel.com | 200 | 177 | 356 | usable |
| linear.app | 200 | 1776 | 2058 | usable |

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
