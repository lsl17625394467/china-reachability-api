# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T09:31:13.602Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 320 | 464 | usable |
| gofrantic.com | 200 | 570 | 688 | usable |
| thecolony.ai | 200 | 431 | 580 | usable |
| make.fun | 200 | 574 | 647 | usable |
| github.com | 200 | 403 | 586 | usable |
| api.github.com | 200 | 439 | 439 | usable |
| npmjs.com | 301 | 305 | 305 | usable |
| huggingface.co | 200 | 375 | 452 | usable |
| x402.org | 200 | 406 | 517 | usable |
| agentic.market | 200 | 1223 | 1328 | usable |
| api.cdp.coinbase.com | 404 | 1160 | 1160 | usable |
| basescan.org | 403 | 315 | 316 | usable |
| mainnet.base.org | 405 | 265 | 265 | usable |
| solana.com | 429 | 306 | 342 | usable |
| stripe.com | 307 | 575 | 575 | usable |
| anthropic.com | fail | 207 | 207 | connection failed before HTTP |
| openai.com | fail | 212 | 212 | connection failed before HTTP |
| api.openai.com | fail | 209 | 209 | connection failed before HTTP |
| together.ai | 200 | 1894 | 2081 | usable |
| groq.com | 200 | 506 | 580 | usable |
| ollama.com | 200 | 1141 | 1177 | usable |
| cloudflare.com | 200 | 747 | 964 | usable |
| vercel.com | 200 | 293 | 478 | usable |
| linear.app | 200 | 642 | 865 | usable |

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
