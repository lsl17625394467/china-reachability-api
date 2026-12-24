# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T16:20:37.712Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 537 | 3048 | usable |
| gofrantic.com | 200 | 931 | 2656 | usable |
| thecolony.ai | 200 | 739 | 3410 | usable |
| make.fun | 200 | 1369 | 1942 | usable |
| github.com | 200 | 3082 | 7458 | usable |
| api.github.com | 200 | 1105 | 1106 | usable |
| npmjs.com | 301 | 1153 | 1154 | usable |
| huggingface.co | 200 | 2501 | 3427 | usable |
| x402.org | 200 | 1217 | 1526 | usable |
| agentic.market | 200 | 2204 | 2517 | usable |
| api.cdp.coinbase.com | 404 | 2423 | 2423 | usable |
| basescan.org | 403 | 510 | 511 | usable |
| mainnet.base.org | 405 | 235 | 235 | usable |
| solana.com | 429 | 2790 | 2994 | usable |
| stripe.com | 307 | 895 | 895 | usable |
| anthropic.com | 301 | 1653 | 2288 | usable |
| openai.com | 200 | 627 | 1660 | usable |
| api.openai.com | 421 | 3288 | 3288 | usable |
| together.ai | 301 | 1254 | 1255 | usable |
| groq.com | 200 | 759 | 1542 | usable |
| ollama.com | 200 | 896 | 1129 | usable |
| cloudflare.com | 301 | 469 | 469 | usable |
| vercel.com | 200 | 172 | 359 | usable |
| linear.app | 200 | 1664 | 1987 | usable |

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
