# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T01:20:40.035Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 697 | 2170 | usable |
| gofrantic.com | 200 | 745 | 1162 | usable |
| thecolony.ai | 200 | 544 | 1074 | usable |
| make.fun | 200 | 830 | 1096 | usable |
| github.com | 200 | 2392 | 4614 | usable |
| api.github.com | 200 | 276 | 276 | usable |
| npmjs.com | 301 | 507 | 507 | usable |
| huggingface.co | 200 | 2370 | 3933 | usable |
| x402.org | 200 | 546 | 709 | usable |
| agentic.market | 200 | 2397 | 2725 | usable |
| api.cdp.coinbase.com | 404 | 2691 | 2691 | usable |
| basescan.org | 403 | 718 | 720 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | 429 | 2449 | 3609 | usable |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 714 | 714 | usable |
| openai.com | 200 | 293 | 505 | usable |
| api.openai.com | 421 | 2161 | 2161 | usable |
| together.ai | 200 | 4626 | 6590 | usable |
| groq.com | 200 | 262 | 325 | usable |
| ollama.com | 200 | 661 | 1035 | usable |
| cloudflare.com | 301 | 475 | 475 | usable |
| vercel.com | 200 | 186 | 354 | usable |
| linear.app | 200 | 779 | 1077 | usable |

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
