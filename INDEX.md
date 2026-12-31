# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T08:41:03.886Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 858 | 3146 | usable |
| gofrantic.com | 200 | 1473 | 2319 | usable |
| thecolony.ai | 200 | 952 | 3535 | usable |
| make.fun | 200 | 843 | 1551 | usable |
| github.com | 200 | 479 | 12004 | usable |
| api.github.com | 200 | 332 | 745 | usable |
| npmjs.com | 301 | 557 | 557 | usable |
| huggingface.co | 200 | 759 | 1011 | usable |
| x402.org | 200 | 769 | 1344 | usable |
| agentic.market | 200 | 1681 | 1771 | usable |
| api.cdp.coinbase.com | 404 | 3255 | 3255 | usable |
| basescan.org | 403 | 660 | 904 | usable |
| mainnet.base.org | 405 | 242 | 242 | usable |
| solana.com | 429 | 1158 | 1184 | usable |
| stripe.com | 307 | 829 | 829 | usable |
| anthropic.com | 301 | 679 | 679 | usable |
| openai.com | 200 | 294 | 504 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 301 | 616 | 616 | usable |
| groq.com | 200 | 1506 | 2124 | usable |
| ollama.com | 200 | 890 | 1467 | usable |
| cloudflare.com | 301 | 636 | 1623 | usable |
| vercel.com | 200 | 174 | 338 | usable |
| linear.app | 200 | 625 | 904 | usable |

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
