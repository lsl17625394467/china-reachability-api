# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-29T13:41:25.527Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 755 | 2929 | usable |
| gofrantic.com | 200 | 1019 | 1659 | usable |
| thecolony.ai | 200 | 654 | 1368 | usable |
| make.fun | 200 | 753 | 1894 | usable |
| github.com | 200 | 1548 | 12012 | usable |
| api.github.com | 200 | 2713 | 2713 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | fail | 12005 | 12005 | connection failed before HTTP |
| x402.org | 200 | 732 | 2089 | usable |
| agentic.market | 200 | 2620 | 2763 | usable |
| api.cdp.coinbase.com | 404 | 1676 | 1676 | usable |
| basescan.org | 403 | 584 | 585 | usable |
| mainnet.base.org | 405 | 226 | 227 | usable |
| solana.com | 429 | 2239 | 2881 | usable |
| stripe.com | 307 | 463 | 463 | usable |
| anthropic.com | 301 | 474 | 474 | usable |
| openai.com | 200 | 286 | 497 | usable |
| api.openai.com | 421 | 3283 | 3283 | usable |
| together.ai | fail | 30 | 30 | connection failed before HTTP |
| groq.com | 200 | 517 | 581 | usable |
| ollama.com | 200 | 643 | 1957 | usable |
| cloudflare.com | 301 | 487 | 487 | usable |
| vercel.com | 200 | 184 | 357 | usable |
| linear.app | 200 | 824 | 1116 | usable |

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
