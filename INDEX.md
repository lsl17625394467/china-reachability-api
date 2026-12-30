# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T18:41:02.913Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 535 | 2079 | usable |
| gofrantic.com | 200 | 765 | 1499 | usable |
| thecolony.ai | 200 | 565 | 1547 | usable |
| make.fun | 200 | 788 | 1223 | usable |
| github.com | 200 | 409 | 9005 | usable |
| api.github.com | 200 | 1280 | 1280 | usable |
| npmjs.com | 301 | 1693 | 1693 | usable |
| huggingface.co | 200 | 1155 | 1416 | usable |
| x402.org | 200 | 560 | 1021 | usable |
| agentic.market | 200 | 1755 | 2069 | usable |
| api.cdp.coinbase.com | 404 | 1204 | 1204 | usable |
| basescan.org | 403 | 3374 | 3378 | usable |
| mainnet.base.org | 405 | 231 | 231 | usable |
| solana.com | 429 | 1084 | 1100 | usable |
| stripe.com | 307 | 441 | 441 | usable |
| anthropic.com | 301 | 655 | 655 | usable |
| openai.com | 200 | 284 | 523 | usable |
| api.openai.com | fail | 12016 | 12016 | connection failed before HTTP |
| together.ai | 301 | 867 | 867 | usable |
| groq.com | 200 | 263 | 327 | usable |
| ollama.com | 200 | 592 | 1041 | usable |
| cloudflare.com | 301 | 463 | 463 | usable |
| vercel.com | 200 | 182 | 351 | usable |
| linear.app | 200 | 602 | 887 | usable |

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
