# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T11:33:17.213Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 722 | 2552 | usable |
| gofrantic.com | 200 | 991 | 1505 | usable |
| thecolony.ai | 200 | 1649 | 3008 | usable |
| make.fun | 200 | 712 | 1108 | usable |
| github.com | 200 | 1859 | 6590 | usable |
| api.github.com | 200 | 1479 | 1479 | usable |
| npmjs.com | 301 | 1108 | 1108 | usable |
| huggingface.co | 200 | 5000 | 8154 | usable |
| x402.org | 200 | 806 | 1267 | usable |
| agentic.market | 200 | 1562 | 1657 | usable |
| api.cdp.coinbase.com | 404 | 2630 | 2630 | usable |
| basescan.org | 403 | 1078 | 1079 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 3726 | 4185 | usable |
| stripe.com | 307 | 429 | 429 | usable |
| anthropic.com | 301 | 702 | 703 | usable |
| openai.com | 200 | 283 | 524 | usable |
| api.openai.com | 421 | 1475 | 1475 | usable |
| together.ai | 200 | 4365 | 9739 | usable |
| groq.com | 200 | 290 | 356 | usable |
| ollama.com | 200 | 808 | 1227 | usable |
| cloudflare.com | 301 | 681 | 681 | usable |
| vercel.com | 200 | 286 | 543 | usable |
| linear.app | 200 | 811 | 1096 | usable |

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
