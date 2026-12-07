# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T01:31:13.082Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 570 | 757 | usable |
| gofrantic.com | 200 | 602 | 912 | usable |
| thecolony.ai | 200 | 499 | 634 | usable |
| make.fun | 200 | 484 | 562 | usable |
| github.com | 200 | 370 | 550 | usable |
| api.github.com | 200 | 362 | 362 | usable |
| npmjs.com | 301 | 323 | 323 | usable |
| huggingface.co | 200 | 1406 | 1534 | usable |
| x402.org | 200 | 384 | 483 | usable |
| agentic.market | 200 | 1415 | 1547 | usable |
| api.cdp.coinbase.com | 404 | 576 | 576 | usable |
| basescan.org | 403 | 578 | 585 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 281 | 313 | usable |
| stripe.com | 307 | 810 | 810 | usable |
| anthropic.com | fail | 194 | 194 | connection failed before HTTP |
| openai.com | fail | 207 | 207 | connection failed before HTTP |
| api.openai.com | fail | 203 | 203 | connection failed before HTTP |
| together.ai | 301 | 568 | 569 | usable |
| groq.com | 200 | 562 | 635 | usable |
| ollama.com | 200 | 960 | 975 | usable |
| cloudflare.com | 301 | 524 | 525 | usable |
| vercel.com | 200 | 577 | 893 | usable |
| linear.app | 200 | 4009 | 4821 | usable |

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
