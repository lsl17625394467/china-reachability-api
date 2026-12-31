# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T05:41:09.978Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 698 | 1575 | usable |
| gofrantic.com | 200 | 731 | 1089 | usable |
| thecolony.ai | 200 | 640 | 1413 | usable |
| make.fun | 200 | 802 | 1271 | usable |
| github.com | 200 | 309 | 6083 | usable |
| api.github.com | 200 | 362 | 363 | usable |
| npmjs.com | 301 | 486 | 487 | usable |
| huggingface.co | 200 | 585 | 912 | usable |
| x402.org | 200 | 745 | 1100 | usable |
| agentic.market | 200 | 1554 | 1876 | usable |
| api.cdp.coinbase.com | 404 | 1899 | 1899 | usable |
| basescan.org | 403 | 940 | 940 | usable |
| mainnet.base.org | 405 | 247 | 247 | usable |
| solana.com | fail | 12014 | 12014 | connection failed before HTTP |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 492 | 492 | usable |
| openai.com | 200 | 292 | 510 | usable |
| api.openai.com | fail | 12006 | 12006 | connection failed before HTTP |
| together.ai | 301 | 655 | 655 | usable |
| groq.com | 200 | 359 | 423 | usable |
| ollama.com | 200 | 557 | 879 | usable |
| cloudflare.com | 301 | 489 | 489 | usable |
| vercel.com | 200 | 183 | 355 | usable |
| linear.app | 200 | 939 | 1235 | usable |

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
