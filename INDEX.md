# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T23:32:50.212Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 534 | 1014 | usable |
| gofrantic.com | 200 | 933 | 1260 | usable |
| thecolony.ai | 200 | 585 | 957 | usable |
| make.fun | 200 | 697 | 877 | usable |
| github.com | 200 | 281 | 693 | usable |
| api.github.com | 200 | 345 | 345 | usable |
| npmjs.com | 301 | 473 | 473 | usable |
| huggingface.co | 200 | 1521 | 2055 | usable |
| x402.org | 200 | 751 | 910 | usable |
| agentic.market | 200 | 1926 | 2023 | usable |
| api.cdp.coinbase.com | 404 | 1430 | 1430 | usable |
| basescan.org | 403 | 765 | 766 | usable |
| mainnet.base.org | 405 | 228 | 229 | usable |
| solana.com | 429 | 1320 | 1350 | usable |
| stripe.com | 307 | 433 | 433 | usable |
| anthropic.com | 301 | 479 | 479 | usable |
| openai.com | 200 | 310 | 522 | usable |
| api.openai.com | 421 | 1475 | 1475 | usable |
| together.ai | 301 | 608 | 608 | usable |
| groq.com | 200 | 283 | 349 | usable |
| ollama.com | 200 | 713 | 947 | usable |
| cloudflare.com | 301 | 475 | 475 | usable |
| vercel.com | 200 | 273 | 530 | usable |
| linear.app | 200 | 750 | 1044 | usable |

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
