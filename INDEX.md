# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T16:33:05.306Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 753 | 2428 | usable |
| gofrantic.com | 200 | 1021 | 2181 | usable |
| thecolony.ai | 200 | 2461 | 6208 | usable |
| make.fun | 200 | 1285 | 1752 | usable |
| github.com | 200 | 274 | 12016 | usable |
| api.github.com | 200 | 534 | 1178 | usable |
| npmjs.com | 301 | 471 | 471 | usable |
| huggingface.co | 200 | 3581 | 5347 | usable |
| x402.org | 200 | 1446 | 2365 | usable |
| agentic.market | 200 | 2694 | 2907 | usable |
| api.cdp.coinbase.com | 404 | 2160 | 2160 | usable |
| basescan.org | 403 | 1280 | 2780 | usable |
| mainnet.base.org | 405 | 789 | 789 | usable |
| solana.com | 429 | 3161 | 3525 | usable |
| stripe.com | 307 | 1097 | 1097 | usable |
| anthropic.com | 301 | 2057 | 2058 | usable |
| openai.com | 200 | 840 | 3975 | usable |
| api.openai.com | 421 | 2131 | 2131 | usable |
| together.ai | 200 | 4891 | 11476 | usable |
| groq.com | 200 | 1347 | 2144 | usable |
| ollama.com | 200 | 893 | 935 | usable |
| cloudflare.com | 301 | 733 | 733 | usable |
| vercel.com | 200 | 1694 | 12001 | usable |
| linear.app | 200 | 2089 | 4194 | usable |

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
