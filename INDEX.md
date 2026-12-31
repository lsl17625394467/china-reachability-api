# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T14:41:28.596Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 559 | 2336 | usable |
| gofrantic.com | 200 | 860 | 1855 | usable |
| thecolony.ai | 200 | 753 | 3860 | usable |
| make.fun | 200 | 981 | 1799 | usable |
| github.com | 200 | 292 | 12014 | usable |
| api.github.com | 200 | 440 | 440 | usable |
| npmjs.com | 301 | 1125 | 1125 | usable |
| huggingface.co | 200 | 1705 | 9773 | usable |
| x402.org | 200 | 566 | 1177 | usable |
| agentic.market | 200 | 1524 | 1618 | usable |
| api.cdp.coinbase.com | 404 | 2188 | 2188 | usable |
| basescan.org | 403 | 687 | 947 | usable |
| mainnet.base.org | 405 | 234 | 235 | usable |
| solana.com | fail | 12003 | 12003 | connection failed before HTTP |
| stripe.com | 307 | 1341 | 1341 | usable |
| anthropic.com | 301 | 491 | 1545 | usable |
| openai.com | 200 | 294 | 612 | usable |
| api.openai.com | fail | 12013 | 12013 | connection failed before HTTP |
| together.ai | 200 | 2598 | 14078 | usable |
| groq.com | 200 | 1126 | 3902 | usable |
| ollama.com | 200 | 585 | 859 | usable |
| cloudflare.com | 301 | 497 | 497 | usable |
| vercel.com | 200 | 180 | 347 | usable |
| linear.app | 200 | 680 | 973 | usable |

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
