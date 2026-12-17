# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T15:32:58.346Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 730 | 3719 | usable |
| gofrantic.com | 200 | 893 | 1680 | usable |
| thecolony.ai | 200 | 1591 | 2873 | usable |
| make.fun | 200 | 1015 | 1812 | usable |
| github.com | 200 | 434 | 12012 | usable |
| api.github.com | 200 | 330 | 330 | usable |
| npmjs.com | 301 | 460 | 460 | usable |
| huggingface.co | 200 | 1430 | 2457 | usable |
| x402.org | 200 | 970 | 1498 | usable |
| agentic.market | 200 | 2150 | 2660 | usable |
| api.cdp.coinbase.com | 404 | 2468 | 2468 | usable |
| basescan.org | 403 | 2112 | 2936 | usable |
| mainnet.base.org | 405 | 249 | 249 | usable |
| solana.com | 429 | 4484 | 4731 | usable |
| stripe.com | 307 | 432 | 432 | usable |
| anthropic.com | 301 | 458 | 458 | usable |
| openai.com | 200 | 338 | 566 | usable |
| api.openai.com | 421 | 1104 | 1104 | usable |
| together.ai | 200 | 3208 | 5038 | usable |
| groq.com | 200 | 268 | 332 | usable |
| ollama.com | 200 | 1675 | 1823 | usable |
| cloudflare.com | 301 | 1089 | 1089 | usable |
| vercel.com | 200 | 256 | 506 | usable |
| linear.app | 200 | 1032 | 1999 | usable |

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
