# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T17:20:24.133Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 626 | 4395 | usable |
| gofrantic.com | 200 | 1336 | 2603 | usable |
| thecolony.ai | 200 | 848 | 2226 | usable |
| make.fun | 200 | 1013 | 3309 | usable |
| github.com | 200 | 1093 | 1914 | usable |
| api.github.com | 200 | 715 | 715 | usable |
| npmjs.com | 301 | 732 | 732 | usable |
| huggingface.co | 200 | 1323 | 2259 | usable |
| x402.org | 200 | 1030 | 1493 | usable |
| agentic.market | 200 | 2023 | 2124 | usable |
| api.cdp.coinbase.com | 404 | 1813 | 1813 | usable |
| basescan.org | 403 | 646 | 646 | usable |
| mainnet.base.org | 405 | 220 | 221 | usable |
| solana.com | 429 | 960 | 961 | usable |
| stripe.com | 307 | 441 | 441 | usable |
| anthropic.com | 301 | 486 | 1053 | usable |
| openai.com | 200 | 287 | 501 | usable |
| api.openai.com | 421 | 1518 | 1518 | usable |
| together.ai | 301 | 625 | 625 | usable |
| groq.com | 200 | 275 | 340 | usable |
| ollama.com | 200 | 3895 | 4480 | usable |
| cloudflare.com | 301 | 690 | 690 | usable |
| vercel.com | 200 | 488 | 745 | usable |
| linear.app | 200 | 667 | 983 | usable |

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
