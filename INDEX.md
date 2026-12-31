# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T23:41:02.369Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 567 | 1029 | usable |
| gofrantic.com | 200 | 803 | 1083 | usable |
| thecolony.ai | 200 | 702 | 1129 | usable |
| make.fun | 200 | 768 | 938 | usable |
| github.com | 200 | 694 | 977 | usable |
| api.github.com | 200 | 356 | 356 | usable |
| npmjs.com | 301 | 474 | 475 | usable |
| huggingface.co | 200 | 1198 | 1369 | usable |
| x402.org | 200 | 698 | 859 | usable |
| agentic.market | 200 | 1619 | 1713 | usable |
| api.cdp.coinbase.com | 404 | 718 | 718 | usable |
| basescan.org | 403 | 613 | 614 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 656 | 711 | usable |
| stripe.com | 307 | 445 | 445 | usable |
| anthropic.com | 301 | 465 | 465 | usable |
| openai.com | 200 | 292 | 532 | usable |
| api.openai.com | fail | 12013 | 12013 | connection failed before HTTP |
| together.ai | 301 | 616 | 616 | usable |
| groq.com | 200 | 262 | 327 | usable |
| ollama.com | 200 | 657 | 976 | usable |
| cloudflare.com | 301 | 468 | 469 | usable |
| vercel.com | 200 | 178 | 341 | usable |
| linear.app | 200 | 888 | 1190 | usable |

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
