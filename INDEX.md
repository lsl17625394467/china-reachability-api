# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-02T20:55:28.318Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 741 | 1450 | usable |
| gofrantic.com | 200 | 921 | 1214 | usable |
| thecolony.ai | 200 | 634 | 1006 | usable |
| make.fun | 200 | 765 | 959 | usable |
| github.com | 200 | 335 | 12002 | usable |
| api.github.com | 200 | 294 | 295 | usable |
| npmjs.com | 301 | 641 | 641 | usable |
| huggingface.co | fail | 12013 | 12013 | connection failed before HTTP |
| x402.org | 200 | 747 | 959 | usable |
| agentic.market | 200 | 1208 | 1286 | usable |
| api.cdp.coinbase.com | fail | 12008 | 12008 | connection failed before HTTP |
| basescan.org | 403 | 661 | 662 | usable |
| mainnet.base.org | 405 | 212 | 212 | usable |
| solana.com | fail | 12002 | 12002 | connection failed before HTTP |
| stripe.com | 307 | 431 | 431 | usable |
| anthropic.com | 301 | 606 | 606 | usable |
| openai.com | 200 | 276 | 490 | usable |
| api.openai.com | fail | 12011 | 12011 | connection failed before HTTP |
| together.ai | 301 | 597 | 597 | usable |
| groq.com | 200 | 249 | 312 | usable |
| ollama.com | fail | 20 | 20 | connection failed before HTTP |
| cloudflare.com | 301 | 565 | 566 | usable |
| vercel.com | 200 | 261 | 509 | usable |
| linear.app | 200 | 647 | 984 | usable |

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
