# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T20:20:22.926Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 543 | 1094 | usable |
| gofrantic.com | 200 | 2521 | 2785 | usable |
| thecolony.ai | 200 | 706 | 1157 | usable |
| make.fun | 200 | 950 | 1154 | usable |
| github.com | 200 | 348 | 12016 | usable |
| api.github.com | 200 | 287 | 287 | usable |
| npmjs.com | 301 | 487 | 487 | usable |
| huggingface.co | 200 | 997 | 1251 | usable |
| x402.org | 200 | 727 | 888 | usable |
| agentic.market | 200 | 3192 | 3515 | usable |
| api.cdp.coinbase.com | 404 | 1065 | 1065 | usable |
| basescan.org | 403 | 534 | 535 | usable |
| mainnet.base.org | 405 | 243 | 243 | usable |
| solana.com | 429 | 1065 | 1076 | usable |
| stripe.com | 307 | 446 | 446 | usable |
| anthropic.com | 301 | 519 | 519 | usable |
| openai.com | 200 | 266 | 473 | usable |
| api.openai.com | 421 | 984 | 985 | usable |
| together.ai | 200 | 2109 | 2853 | usable |
| groq.com | 200 | 258 | 323 | usable |
| ollama.com | 200 | 548 | 792 | usable |
| cloudflare.com | 301 | 489 | 489 | usable |
| vercel.com | 200 | 390 | 646 | usable |
| linear.app | 200 | 904 | 1195 | usable |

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
