# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T14:33:06.329Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1315 | 4571 | usable |
| gofrantic.com | 200 | 748 | 1969 | usable |
| thecolony.ai | 200 | 995 | 2184 | usable |
| make.fun | 200 | 1871 | 2611 | usable |
| github.com | 200 | 2634 | 7351 | usable |
| api.github.com | 200 | 411 | 411 | usable |
| npmjs.com | 301 | 1386 | 1386 | usable |
| huggingface.co | 200 | 3347 | 4780 | usable |
| x402.org | 200 | 1558 | 2146 | usable |
| agentic.market | 200 | 1757 | 1854 | usable |
| api.cdp.coinbase.com | 404 | 6507 | 6507 | usable |
| basescan.org | 403 | 972 | 973 | usable |
| mainnet.base.org | 405 | 360 | 360 | usable |
| solana.com | 429 | 1714 | 2582 | usable |
| stripe.com | 307 | 3413 | 3413 | usable |
| anthropic.com | 301 | 494 | 494 | usable |
| openai.com | 200 | 289 | 543 | usable |
| api.openai.com | 421 | 2388 | 2388 | usable |
| together.ai | 301 | 3151 | 3151 | usable |
| groq.com | 200 | 1166 | 3607 | usable |
| ollama.com | 200 | 735 | 1151 | usable |
| cloudflare.com | 301 | 650 | 651 | usable |
| vercel.com | 200 | 696 | 12014 | usable |
| linear.app | 200 | 950 | 1255 | usable |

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
