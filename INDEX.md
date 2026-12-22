# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T18:20:19.657Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 513 | 1154 | usable |
| gofrantic.com | 200 | 764 | 1295 | usable |
| thecolony.ai | 200 | 536 | 863 | usable |
| make.fun | 200 | 781 | 1173 | usable |
| github.com | 200 | 452 | 5610 | usable |
| api.github.com | 200 | 497 | 497 | usable |
| npmjs.com | 301 | 498 | 498 | usable |
| huggingface.co | 200 | 966 | 1224 | usable |
| x402.org | 200 | 1023 | 1629 | usable |
| agentic.market | 200 | 2572 | 2668 | usable |
| api.cdp.coinbase.com | 404 | 1011 | 1011 | usable |
| basescan.org | 403 | 558 | 560 | usable |
| mainnet.base.org | 405 | 254 | 254 | usable |
| solana.com | 429 | 897 | 898 | usable |
| stripe.com | 307 | 858 | 858 | usable |
| anthropic.com | 301 | 472 | 472 | usable |
| openai.com | 200 | 496 | 704 | usable |
| api.openai.com | 421 | 894 | 894 | usable |
| together.ai | 301 | 706 | 706 | usable |
| groq.com | 200 | 1019 | 1730 | usable |
| ollama.com | 200 | 676 | 813 | usable |
| cloudflare.com | 301 | 508 | 508 | usable |
| vercel.com | 200 | 765 | 3057 | usable |
| linear.app | 200 | 899 | 1210 | usable |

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
