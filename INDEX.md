# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-26T08:20:37.194Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 533 | 3549 | usable |
| gofrantic.com | 200 | 1913 | 2998 | usable |
| thecolony.ai | 200 | 871 | 2284 | usable |
| make.fun | 200 | 792 | 1236 | usable |
| github.com | 200 | 455 | 11599 | usable |
| api.github.com | 200 | 406 | 406 | usable |
| npmjs.com | 301 | 482 | 482 | usable |
| huggingface.co | 200 | 2088 | 8847 | usable |
| x402.org | 200 | 967 | 1544 | usable |
| agentic.market | 200 | 1264 | 1585 | usable |
| api.cdp.coinbase.com | 404 | 3532 | 3532 | usable |
| basescan.org | 403 | 875 | 876 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 1894 | 2346 | usable |
| stripe.com | 307 | 1182 | 1182 | usable |
| anthropic.com | 301 | 499 | 1122 | usable |
| openai.com | 200 | 288 | 503 | usable |
| api.openai.com | 421 | 2952 | 2952 | usable |
| together.ai | 301 | 795 | 795 | usable |
| groq.com | 200 | 1720 | 6165 | usable |
| ollama.com | 200 | 599 | 1435 | usable |
| cloudflare.com | 301 | 2544 | 2544 | usable |
| vercel.com | 200 | 233 | 425 | usable |
| linear.app | 200 | 948 | 1208 | usable |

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
